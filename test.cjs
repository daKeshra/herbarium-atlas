const fs=require('fs'),assert=require('assert'),nodes={}
const document={getElementById:id=>nodes[id]??={value:'',selectedIndex:0,querySelector:()=>({}),insertAdjacentHTML(){}}}
eval(fs.readFileSync('data.js','utf8')+'\n'+fs.readFileSync('app.js','utf8')+`
assert.equal(plants.length,196)
assert.equal(oils.length,59)
assert($('detail').innerHTML.includes('PDF p. 14'))
$('q').value='Bagawura';library();assert($('detail').innerHTML.includes('Acacia nilotica'))
$('q').value='';tab(1);assert($('charts').innerHTML.includes('43.93%'))
tab(2);assert($('view').innerHTML.includes('Nigeria'))
tab(3)
for(let [question,match] of [['Which sample contains thymol?','43.93%'],['What is the family of Acacia nilotica?','Mimosaceae'],['What is in turmeric?','35.9%'],['Does turmeric contain thymol?','No supported'],['Can turmeric cure malaria?','cannot establish'],['zzzzz','No supported'],['Bagawura','AI suggestions']]){
 $('q').value=question;ask();assert($('answer').innerHTML.includes(match)||$('answer').textContent?.includes(match),question)
}
tab(4);assert($('view').innerHTML.includes('10.5539'))
console.log('Checks passed')
`)
