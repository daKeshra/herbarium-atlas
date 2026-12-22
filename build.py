import glob,json,re,os,openpyxl,pymupdf
from pathlib import Path
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.decomposition import TruncatedSVD
from sklearn.metrics.pairwise import cosine_similarity
os.chdir(Path(__file__).resolve().parent)
def pdf(pattern):return pymupdf.open(glob.glob('../Documents/Research/essential_oil_research/'+pattern+'*.pdf')[0])
def key(x):return ' '.join(x.lower().split()[:2]).strip(' ,.')
pages={}
for page in pdf('west'):
 t=' '.join(page.get_text().split())
 m=re.search(r'Page \d+ ([A-Za-z]+ [a-z]+).*?Botanical name',t[:190])
 if m:pages[key(m[1])]=page.number+1
plants=[]
for name,fam,common,local,id,num,_ in list(openpyxl.load_workbook('../Documents/Research/essential_oil_research/species_list.xlsx',data_only=True)['cleaned'].values)[1:]:
 name=' '.join(name.split()).strip(' ,')
 countries=[c for c in 'Nigeria|Ghana|Burkina Faso|Mali|Senegal|Niger|Benin|Togo|Cameroon|Guinea|Sierra Leone|Liberia|Gambia'.split('|') if re.search(r'\b'+c+r'\b',str(local),re.I)]
 plants.append(dict(name=name,fam=fam.strip(),common=common or '',local=local or '',id=id,num=num,page=pages.get(key(name)),countries=countries))
vec=TfidfVectorizer(stop_words='english',strip_accents='unicode')
x=vec.fit_transform([f"{a['name']} {a['fam']} {a['fam']} {a['common']} {a['local']}" for a in plants])
model=TruncatedSVD(48,random_state=42)
z=model.fit_transform(x)
sim=cosine_similarity(z)
import numpy as np
index={w:(model.components_[:,j]*vec.idf_[j]).round(5).tolist() for w,j in vec.vocabulary_.items()}
vectors=(z/np.maximum(np.linalg.norm(z,axis=1,keepdims=True),1e-9)).round(5).tolist()
for i,a in enumerate(plants):a['related']=[int(j) for j in sim[i].argsort()[::-1] if i!=j and sim[i,j]>.25][:3]
oils=[]
t=pdf('1-')[2].get_text().split('% Area')[1].split('KI:')[0].splitlines()
t=[s.strip() for s in t if s.strip()]
for i in range(0,len(t),4):
 n,m,k,v=t[i:i+4]
 oils.append([0,n,float(v),'KI '+k])
t=' '.join(pdf('Analysis')[3].get_text().split('Stems')[-1].split())
for n,rt,l,s in re.findall(r'(.+?) (\d+\.\d+) ([-\d.]+) ([-\d.]+)(?: |$)',t):
 for i,v in enumerate([l,s],1):
  if v!='-':oils.append([i,n,float(v),rt+' min'])
print(len(plants),sum(bool(a['page']) for a in plants),[sum(a[0]==i for a in oils) for i in range(3)],[(a['name'],a['num']) for a in plants if not isinstance(a['num'],int)][:4])
assert len(plants)==196 and len(oils)==59
Path('data.js').write_text('const plants='+json.dumps(plants)+',oils='+json.dumps(oils)+',vectors='+json.dumps(vectors)+',terms='+json.dumps(index)+';',encoding='utf8')
