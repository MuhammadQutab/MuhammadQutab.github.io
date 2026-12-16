const fs=require('fs'),assert=require('node:assert/strict')
const router=fs.readFileSync(__dirname+'/route.js','utf8')
const run=new Function('$input',router)
let menu=null
function ask(question){const reply=run({first:()=>({json:{body:{question,menu}}})})[0].json;menu=reply.menu;return reply}
function check(question){const reply=ask(question);return reply.route==='agent'?null:reply.menu?reply.options.length:reply.files[0].title}
const cases=[['send your CV','Muhammad Qutab · CV'],['resume please','Muhammad Qutab · CV'],['please share the résumé PDF','Muhammad Qutab · CV'],['What did he teach according to his CV?',null],['show certificates',6],['the second one','Cybersecurity × AI Workshop'],['certifications',6],['4',3],['second','NYLP · Building AI Products'],['show your certificates',6],['AI',3],['fundamentals','AI For Everyone'],['AWS certificate','AWS Student Community Day'],['GitHub Dev Days certificate','GitHub Dev Days'],['i want your certificates',6],['LearnOBots','STEAM, Computer Science & Entrepreneurship'],['citymate certificate','CityMate AI · Appreciation'],['gen_ii certificate','GEN_II Innovation and Excellence'],['show me your certificates',6],['finance',6],['2','Cybersecurity × AI Workshop'],['what award did CityMate win?',null],['where did he study?',null],['What training did Muhammad complete with LearnOBots and which SOCByte workshop did he attend?',null]];
for(let [q,r] of cases)assert.strictEqual(check(q),r,q)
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

assert.equal(wf.nodes.find(n=>n.name==='Route request').parameters.jsCode,router)
const memory=wf.nodes.find(n=>n.name==='Simple Memory')
const session=new Function('$','$execution','return '+memory.parameters.sessionKey.slice(3,-2))
const key=(sessionId,id)=>session(()=>({first:()=>({json:{body:{sessionId}}})}),{id})
assert.equal(key('a'.repeat(32),1),key('a'.repeat(32),2))
assert.notEqual(key('a'.repeat(32),1),key('b'.repeat(32),1))
assert.notEqual(key(undefined,1),key(undefined,2))
assert.notEqual(key('bad',1),key('bad',2))
console.log('4 session checks passed')
