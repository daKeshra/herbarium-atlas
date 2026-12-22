const $=id=>document.getElementById(id),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),norm=x=>String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('α','alpha').replaceAll('β','beta').replaceAll('γ','gamma').replaceAll('δ','delta'),unique=a=>[...new Set(a)].sort(),families=unique(plants.map(a=>a.fam)),countries=unique(plants.flatMap(a=>a.countries)),parts=['Curcuma longa · Fresh rhizome','Crassocephalum crepidioides · Leaves','Crassocephalum crepidioides · Stems'],doi=i=>i?'10.5539/ijc.v4n2p34':'10.1016/j.toxrep.2017.07.001',cite=i=>'<a target="_blank" rel="noopener" href="https://doi.org/'+doi(i)+'">'+(i?'Owokotomo et al. (2012)':'Oyemitan et al. (2017)')+' · Table 1 ↗</a>',btn=(s,fn,on=false)=>'<button class="'+(on?'on':'')+'" onclick="'+fn+'">'+esc(s)+'</button>',opts=a=>a.map(x=>'<option>'+esc(x)+'</option>').join(''),sorted=oils.slice().sort((a,b)=>b[2]-a[2]),bar=(label,v,max)=>'<div class=bar><span>'+esc(label)+'</span><b>'+v+'</b></div><i style="width:'+100*parseFloat(v)/max+'%"></i>'
$('stats').textContent=plants.length+' catalogue entries　 /　 '+families.length+' family labels　 /　 '+oils.length+' measurements'
function tab(t=0,id=0){
$('tabs').innerHTML=['Plant library','Oil chemistry','Geography','Ask the atlas','Sources'].map((s,i)=>btn(s,'tab('+i+')',i===t)).join('')
let v=$('view')
if(!t){v.innerHTML='<div class=row><input type=search id=q placeholder="Scientific, local or common name" aria-label="Plant name"><select id=f aria-label=Family>'+opts(['All families',...families])+'</select><select id=c aria-label=Country>'+opts(['All countries',...countries])+'</select></div><p id=count></p><div class=grid><aside id=list></aside><article id=detail></article></div>';for(let k of ['q','f','c'])$(k).oninput=()=>library();library(id)}
if(t===1){v.innerHTML='<small>Southwestern Nigeria · Two studies</small><h2>Essential oil profiles</h2><div class=row><input id=q type=search aria-label=Compound placeholder="Try thymol or alpha-pinene"><select aria-label="Plant part" id=f>'+opts(['All samples',...parts])+'</select></div><div id=charts></div>'; $('q').oninput=$('f').oninput=chem;chem()}
if(t===2){let a=countries.map(c=>[c,plants.filter(x=>x.countries.includes(c)).length]).sort((a,b)=>b[1]-a[1]);v.innerHTML='<h2>Where names are recorded</h2><p>Catalogue entries mentioning each country in the local-name field. A plant can appear in several countries. Coverage is limited to recognized country labels. These counts do not describe native ranges.</p>'+a.map(([c,n])=>bar(c,n,a[0][1])+btn('Explore '+c,'country('+countries.indexOf(c)+')')).join('<br>')+'<article>Both chemical studies sampled plants in southwestern Nigeria. '+cite(0)+' · '+cite(1)+'</article>'}
if(t===3){v.innerHTML='<small>Source lookup · Experimental</small><h2>Ask the atlas</h2><p>Ask about a plant, family or measured compound. Answers use catalogue and table entries only.</p><form class=row><input required id=q aria-label=Question placeholder="Which sample contains thymol?"><button class=on>Search</button></form><p>'+['Which sample contains thymol?','What is the family of Acacia nilotica?','What is in turmeric?'].map((s,i)=>btn(s,'example(this)')).join(' ')+'</p><div id=answer aria-live=polite></div>';v.querySelector('form').onsubmit=e=>{e.preventDefault();ask()}}
if(t===4)v.innerHTML='<h2>Evidence & methods</h2><h3>Primary measurements</h3>'+cite(0)+'<p>Fresh turmeric rhizome oil, PDF page 3. Relative peak area with Kovats index (KI). Two unidentified peaks retained.</p>'+cite(1)+'<p>Leaf and stem oils, PDF page 4. Percentage composition with retention time. Repeated names are separate peaks. Dashes are omitted. Values are transcribed as printed, without normalization.</p><h3>Catalogue & reference matches</h3><p>species_list.xlsx · cleaned sheet, indexed by record ID. Names may be truncated or outdated. Counts reflect database entries. The West African Health Organization’s West African Herbal Pharmacopoeia is indexed by exact two-word name matches to monograph headings. Page numbers count from the PDF cover.</p><h3>How search works</h3><p>Questions use keyword matching, AI-ranked catalogue suggestions and fixed answer templates. A 48-component latent semantic model trained on names, families and local labels suggests related records. Similarity may reflect shared language or geography. It cannot establish therapeutic equivalence.</p><p>Unverified reference lists and treatment claims are excluded. No clinical evidence assessment is provided.</p>'
}
function country(i){tab();$('c').value=countries[i];library()}
function library(id){
let a=plants.filter(x=>(!$('f').selectedIndex||x.fam===$('f').value)&&(!$('c').selectedIndex||x.countries.includes($('c').value))&&norm([x.name,x.common,x.local,x.id].join(' ')).includes(norm($('q').value.trim())))
let x=a.includes(plants[id])?plants[id]:a[0]
$('count').textContent=a.length+' entries · Country filter uses local-name mentions'
$('list').innerHTML=a.map(y=>btn(y.name,'library('+plants.indexOf(y)+')',x===y)).join('')
$('detail').innerHTML=x?'<small>'+esc(x.id)+' · '+esc(x.fam)+'</small><h2>'+esc(x.name)+'</h2><b>Common names</b><p>'+esc(x.common||'Unlisted')+'</p><b>Local names</b><p>'+esc(x.local||'Unlisted')+'</p><p>'+x.num+' compounds listed in catalogue</p><p>'+(x.page?'WAHO · Herbal Pharmacopoeia, PDF p. '+x.page:'Catalogue only · no matched monograph')+'</p><small>Related records · AI similarity</small><p>'+x.related.map(i=>btn(plants[i].name,'tab(0,'+i+')')).join(' ')+'</p>':'No matches. Try a shorter name or clear a filter.'
let el=$('list').querySelector('.on');if(el)$('list').scrollTop=el.offsetTop-$('list').offsetTop
}
function chem(){
$('charts').innerHTML=parts.map((s,i)=>{let a=sorted.filter(r=>r[0]===i&&norm(r[1]).includes(norm($('q').value.trim())));return a.length&&(!$('f').selectedIndex||$('f').selectedIndex===i+1)?'<article><h3>'+s+'</h3>'+cite(i)+'<p>'+a.length+' peaks · '+(i?'composition':'peak area')+' · bars scaled to 100%</p>'+a.map(r=>bar(r[1]+' · '+r[3],r[2]+'%',100)).join('')+'</article>':''}).join('')||'No measured peaks match.'
}
function example(b){$('q').value=b.textContent;ask()}
function suggest(q){
let words=q.split(/\W+/).filter(w=>w.length>2&&Object.hasOwn(terms,w))
if(!words.length)return ''
let query=Array.from({length:48},(_,i)=>words.reduce((s,w)=>s+terms[w][i],0))
let rank=vectors.map((v,i)=>[i,v.reduce((s,n,k)=>s+n*query[k],0)/Math.hypot(...query)]).filter(x=>x[1]>.35).sort((a,b)=>b[1]-a[1])
return rank.length?'<p>AI suggestions based on catalogue wording. Check each record for relevance.</p>'+rank.slice(0,4).map(([i])=>btn(plants[i].name+' · '+plants[i].id,'tab(0,'+i+')')).join(' '):''
}
function ask(){
let q=norm($('q').value).replace(/[^a-z0-9-]+/g,' ').trim(),out=$('answer'),has=s=>(' '+q+' ').includes(' '+norm(s)+' ')
if(/cure|dose|dosage|treat|safe|pregnan|benefit|prevent|remedy|remedies|medication|contraindicat|effective|drink|ingest|heal|disease|cancer|malaria|diabet|pain/.test(q)){out.textContent='This collection cannot establish treatment, safety or dosage. Consult a qualified clinician for medical guidance.';return}
let hits=sorted.filter(r=>has(norm(r[1]).replace(/[^a-z0-9-]+/g,' ').trim())),matches=plants.filter(x=>has(x.name.split(' ').slice(0,2).join(' '))||has(x.fam)||x.common.split(/[,;]/).some(s=>s.trim().length>3&&has(s.trim())))
let scope=has('turmeric')||has('curcuma longa')?[0]:has('crassocephalum crepidioides')?[1,2]:[]
if(scope.length&&!hits.length&&/contain|presence|does|has |include/.test(q)&&!/(which|what) (compounds|chemicals|components)/.test(q)){out.textContent='No exact compound identified. Check Oil chemistry for reported peaks.';return}
if(scope.length)hits=(hits.length?hits:sorted).filter(r=>scope.includes(r[0]))
out.innerHTML=hits.slice(0,6).map(([i,n,v,k])=>'<article>'+parts[i]+' · '+esc(n)+' · '+v+'% '+(i?'composition':'area')+' ('+k+')<br>'+cite(i)+'</article>').join('')+matches.slice(0,6).map(x=>'<article>'+btn(x.name,'tab(0,'+plants.indexOf(x)+')')+' · Family '+esc(x.fam)+' · Catalogue '+esc(x.id)+'</article>').join('')||suggest(q)||'No supported match. Try an exact scientific name or compound.'
if(hits.length>6||matches.length>6)out.insertAdjacentHTML('afterbegin','Showing up to six matches per source. Peaks are ranked by percentage.')
}
tab()
