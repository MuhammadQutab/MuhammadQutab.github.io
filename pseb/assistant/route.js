// File and menu decisions run here. The page renders only this node's approved choices.
const b=$input.first().json.body||{};
const raw=String(b.question||'').trim().slice(0,500);
const q=raw.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\u0600-\u06ff]+/g,' ').trim();
const root='https://muhammadqutab.github.io/';
const files=[['coursera.webp','AI For Everyone'],['socbyte.webp','Cybersecurity × AI Workshop'],['steam.webp','STEAM, Computer Science & Entrepreneurship'],['innovation.webp','GEN_II Innovation and Excellence'],['aws-community.png','AWS Student Community Day'],['github-dev-days.jpeg','GitHub Dev Days'],['nylp.webp','NYLP · Building AI Products'],['citymate-appreciation.jpeg','CityMate AI · Appreciation'],['CV.pdf','Muhammad Qutab · CV']];
const menus={topics:[['AI fundamentals',0],['Cybersecurity × AI',1],['STEAM & entrepreneurship',2],['AI hackathons','hack'],['AWS community',4],['GitHub Dev Days',5]],hack:[['GEN_II · Innovation',3],['NYLP · AI products',6],['CityMate · Appreciation',7]],ai:[['AI For Everyone',0],['Cybersecurity × AI',1],['AI hackathons','hack']]};
const menu=['topics','hack','ai'].includes(b.menu)?menus[b.menu]:null;
const wants=/\b(send|share|view|download|show|provide|get|give|see|open|attach|want|need|recommend|suggest|link|pdf|bhej\w*|dikha\w*|chahiye|dein)\b/.test(q);
const cert=/\b(certs?|certif\w*|credentials?|badges?)\b|سرٹیفکیٹ/.test(q);
const cv=/\b(cv|c v|resume|curriculum vitae)\b|سی وی/.test(q) && (wants||!/\b(according|mentioned|summarize|summarise|summary|says?|based|describe|listed|from|on|in)\b/.test(q));
function select(){
 if(!raw)return 'empty';
 if(cv&&!cert)return 8;
 const hit=[[/city ?mate|appreciation|public service/,7],[/nylp|building ai|ai products/,6],[/cyber|soc ?byte|security|workshop/,1],[/learn ?o ?bots|steam|entrepreneur|computer science/,2],[/coursera|deep ?learning|ai for (everyone|all)|fundamentals|beginner|basics/,0],[/\baws\b|amazon web|cloud/,4],[/git ?hub|dev days/,5],[/innovation|excellence|gen ?(ii|2)\b/,3]].find(([r])=>r.test(q));
 if(menu&&!cert&&/\b(cancel|contact|career|goals|hobbies|degree|education|university|release|research|award|skills|experience|who|where|why|when|how|what)\b/.test(q))return null;
 if(!cert&&!menu&&!(wants&&hit&&/\b(course|training|workshop|proof|participation|completion)\b/.test(q)))return null;
 if(hit)return hit[1];
 if(/hackathon/.test(q))return 'hack';
 if(/\bai\b|artificial intelligence/.test(q))return 'ai';
 if(menu){const pick=q.match(/\b([1-6]|first|second|third|fourth|fifth|sixth|last|one|two|three|four|five|six)(?:st|nd|rd|th)?\b/)?.[1];const n=Number(pick)||({first:1,second:2,third:3,fourth:4,fifth:5,sixth:6,last:menu.length,one:1,two:2,three:3,four:4,five:5,six:6})[pick];if(menu[n-1])return menu[n-1][1];if(!cert&&q.split(' ').length>5)return null;}
 return 'topics';
}
const id=select();
if(id===null)return [{json:{route:'agent'}}];
const result={route:'document',answer:'Please enter a question.',menu:null,options:[],files:[]};
if(menus[id]){result.answer=id==='hack'?'Which hackathon certificate would you like?':id==='ai'?'Which AI area interests you?':'Which area interests you? Choose a topic or type its number.';result.menu=id;result.options=menus[id].map(x=>x[0]);}
function add(i){const [name,title]=files[i];result.files.push({id:i,title,url:root+'pseb/#file-'+i});}
if(cv&&cert)add(8);
if(typeof id==='number'){result.answer=id===8?'Here’s Muhammad’s CV.':'Here’s the matching certificate. Select the image to enlarge it.';add(id);}
return [{json:result}];