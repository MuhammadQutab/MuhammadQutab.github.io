const fs=require('fs'),assert=require('assert'),vm=require('vm');
let src='const fileCatalog='+fs.readFileSync(__dirname+'/../index.html','utf8').split('const fileCatalog=')[1].split('for(const i of [4,5,7])')[0],c={post:()=>{},console};
vm.createContext(c);vm.runInContext(src+`
let answer;
function offerDocuments(list){docMenu=list;answer=list.length}
function docCard(title){answer=title}
const cvLink='cv',exhibits={},location={protocol:'https:'};
function check(s){answer=null;documentRequest(s);return answer}
`,c);
const cases=[['send your CV','Muhammad Qutab'],['resume please','Muhammad Qutab'],['please share the résumé PDF','Muhammad Qutab'],['What did he teach according to his CV?',null],['show certificates',6],['the second one','Cybersecurity × AI Workshop'],['certifications',6],['4',3],['second','Building AI Products'],['show your certificates',6],['AI',3],['fundamentals','AI For Everyone'],['AWS certificate','AWS Student Community Day'],['GitHub Dev Days certificate','GitHub Dev Days'],['i want your certificates',6],['LearnOBots','STEAM, Computer Science & Entrepreneurship'],['citymate certificate','CityMate AI'],['gen_ii certificate','Innovation and Excellence'],['show me your certificates',6],['finance',6],['2','Cybersecurity × AI Workshop'],['what award did CityMate win?',null],['where did he study?',null],['What training did Muhammad complete with LearnOBots and which SOCByte workshop did he attend?',null]];
for(let [q,r] of cases)assert.strictEqual(c.check(q),r,q)
console.log(cases.length,'checks passed')

const wf = JSON.parse(fs.readFileSync(__dirname+'/workflow.json','utf8'));
const js = fs.readFileSync(__dirname+'/retrieve.js','utf8');
assert.equal(wf.nodes.find(n=>n.name==='Retrieve passages').parameters.jsCode,js);
const retrieve = new Function('$','$input',js);
for(const [question,expected] of [
  ['What did he teach at Eahana?', 'AS Level'],
  ['Which SOCByte workshop?', 'Cybersecurity'],
  ['What is CityMate AI?', 'home services'],
  ['How did Whisper compare?', 'CallRolin']
]){
  const data=retrieve(()=>({first:()=>({json:{body:{question}}})}),
    {all:()=>Array.from({length:13},(_,i)=>({json:{Topic:'Row',Information:String(i)}}))})[0].json;
  assert.equal(data.profile.length,9);
  assert.equal(data.passages.length,3);
  assert(data.passages.some(p=>p.includes(expected)));
}
console.log('4 retrieval checks passed. The workflow and retrieve.js match.');
