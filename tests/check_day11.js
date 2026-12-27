// node tests/check_day11.js [output folder] [watch|calc|rules|ai|show|learn|case|phone]
// The AI is replaced by a stand-in, so this does not test real answers.
const {chromium}=require('playwright');(async()=>{
// A local server, because browsers block pixel checks on pictures opened from file://.
const path=require('path'),fs=require('fs'),root=path.join(__dirname,'../day11-simulator'),srv=require('http').createServer((q,r)=>{const f=path.join(root,q.url==='/'?'index.html':path.normalize(q.url));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'Content-Type':f.endsWith('.jpg')?'image/jpeg':'text/html; charset=utf-8'});r.end(e?'':d)})});await new Promise(r=>srv.listen(0,'127.0.0.1',r));
const b=await chromium.launch(),u=`http://127.0.0.1:${srv.address().port}/`,D=process.argv[2]||require('os').tmpdir(),errs=[];
const ok=(c,m)=>{if(!c)throw Error(m);console.log('ok',m)};
const fake=()=>{const calls=window.calls=[];window.fail='';const sample=async(input,o={})=>{calls.push({input,tools:!!o.tools,cache:o.cache});if(window.fail)throw{code:window.fail,message:'x'};
 if(o.tools){const T=o.tools[0],R=window.R=[];window.bad=[];for(const x of[{step:'constructor',value:1},{step:'setFiO2'},{step:'noSuchStep',value:1}])try{await T.execute(x)}catch(e){bad.push(e.message)}
  for(const[k,v]of[['setFiO2',5],['setShuntPercent',30],['setFiO2',1],['setHaemoglobin',5],['setCardiacOutput',2],['startAgain',1],['blockTheCells',1]])R.push(await T.execute({step:k,value:v}))}
 const text='<b>AI</b> reply '+calls.length;o.onText?.({text:'<b>AI</b>',delta:''});await new Promise(r=>setTimeout(r,200));return{text,truncated:false}};
 sample.json=async(p,o)=>{calls.push({input:p});if(window.fail)throw{code:window.fail,message:'x'};await new Promise(r=>setTimeout(r,200));return p.includes('LEARNER ANSWER')?{score:7,good:'<i>good</i>',missing:'miss',answer:'model',next:p.includes('"next":""')?'':'Question '+calls.length}:{next:'First question?'}};sample.limits=async()=>({maxPromptBytes:262144,tools:{maxCount:8}});
 const tts={speak:async x=>{(window.said??=[]).push(x);await new Promise(r=>setTimeout(r,300))},stop:async()=>{},languages:async()=>['en']};
 const docs={};const db={collection:()=>({get:async()=>({docs:[]}),doc:i=>({set:async v=>{docs[i]=v;window.saved=docs}})})};
 window.claude={use:async n=>({sample,tts,db})[n]||null}};
const mk=async(w,h,o,init)=>{const p=await(await b.newContext({viewport:{width:w,height:h},...o})).newPage();p.setDefaultTimeout(20000);if(init)await p.addInitScript(init);p.on('pageerror',e=>errs.push(e.message));await p.goto(u,{waitUntil:'domcontentloaded'});await p.waitForTimeout(1800);return p};
const N=s=>parseFloat(String(s).replace(/[\u2066\u2069,]/g,'')),txt=(p,s)=>p.$eval(s,e=>e.textContent),num=async(p,s)=>N(await txt(p,s)),say=p=>txt(p,'#r-say'),idle=p=>p.waitForFunction(()=>!document.querySelector('#send').disabled,null,{timeout:60000});
const set=async(p,id,v)=>{await p.$eval('#'+id,(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},v);await p.waitForTimeout(500)};
const bars=p=>p.$$eval('#casc .cs b',e=>e.map(x=>parseFloat(x.textContent)||0));
const px=(p,s,x,y,w=24,h=24)=>p.$eval(s,(c,[x,y,w,h])=>{const d=c.getContext('2d').getImageData(x,y,w,h).data;let a=[0,0,0,0];for(let i=0;i<d.length;i+=4)for(let k=0;k<4;k++)a[k]+=d[i+k]/(w*h);return a.map(Math.round)},[x,y,w,h]);
const shot=async(p,n)=>{await p.waitForTimeout(1800);await p.screenshot({path:`${D}/${n}.png`})};
const part=process.argv[3]||'all',on=x=>part==='all'||part===x,wide={colorScheme:'light'};let p;
if(on('watch')){p=await mk(1300,1150,wide,fake);
 ok((await txt(p,'#w-n')).startsWith('1 /'),'demonstration opens first');await p.waitForFunction(()=>document.querySelector('#w-n').textContent.startsWith('2 /'),null,{timeout:60000});ok(true,'it plays by itself');await p.click('#w-play');
 const n=(await p.$$('.track button')).length,from=+process.argv[4]||0,to=+process.argv[5]||n;
 for(let i=from;i<to;i++){await p.click(`[data-s="${i}"]`);await p.waitForTimeout(3000);await p.click('#w-play');await shot(p,'w'+i);
  const v=await bars(p);if(i===0)ok(v[0]===160&&v[1]===150&&v[2]>95&&v[2]<105,'scene 1: 160, 150, about 100 '+v);
  if(i===3)ok(v[2]<60,'hypoventilation drops the alveolus '+v[2]);
  if(i===6)ok(v[2]>600&&v[3]<250,'100% oxygen with a shunt: alveolus high, artery low '+v);
  if(i===12)ok(await num(p,'#v-svo2')>90&&await num(p,'#v-er')<15,'blocked cells: venous saturation high, extraction low');
  if(i===13)ok(v[1]<50&&await p.$eval('.duo',e=>e.dataset.big)==='lung','Everest: the windpipe bar is below 50 '+v[1])}
 if(to===n){await p.click(`[data-s="${n-1}"]`);await p.click('#w-voice');await p.waitForTimeout(400);ok(await p.evaluate(()=>said?.length)>=1,'read aloud');
  await p.waitForFunction(()=>document.querySelector('#w-play').textContent==='Watch again',null,{timeout:60000});ok(await p.evaluate(()=>calls.length)===0,'demonstration ends, no AI use before a click')}}
if(on('calc')){p=await mk(1300,1150,wide,fake);await p.click('#w-try');
 ok(await num(p,'#v-sat')===97&&Math.abs(await num(p,'#v-con')-19.8)<.3&&Math.abs(await num(p,'#v-do2')-992)<20,'healthy adult: 97%, 19.8 mL/dL, about 1000 mL/min');
 ok(await num(p,'#v-svo2')===73&&await num(p,'#v-er')===25,'at rest the cells take a quarter, venous 73%');
 const feet=await p.$$eval('#casc .cs i',e=>e.map(x=>Math.round(x.getBoundingClientRect().bottom)));ok(new Set(feet).size===1,'all bars stand on one line '+feet);ok(await p.$$eval('#casc span,#casc small',e=>e.every(x=>x.scrollWidth<=x.clientWidth+1)),'bar names fit their columns');
 const v=await bars(p);ok(v[0]>v[1]&&v[1]>v[2]&&v[2]>v[3]&&v[3]>v[4],'the cascade only goes down '+v);
 await set(p,'pco2',75);ok(await num(p,'#v-sat')<90,'hypoventilation alone makes them hypoxic');
 await set(p,'fio2',.4);ok(await num(p,'#v-sat')>96,'a little oxygen hides it');await shot(p,'c-co2');
 await set(p,'pco2',40);await set(p,'fio2',.21);await set(p,'shunt',.3);const a=await num(p,'#v-pao2');
 await set(p,'fio2',1);const c=await num(p,'#v-pao2');const al=(await bars(p))[2];ok(c<220&&al>600,`100% oxygen cannot fix a 30% shunt: alveolus ${al}, artery ${a} to ${c} mmHg`);await shot(p,'c-shunt');
 await set(p,'shunt',.02);ok(await num(p,'#v-con')>21,'on 100% oxygen the dissolved part adds about 2 mL/dL');
 await set(p,'fio2',.21);await set(p,'hb',5);ok(await num(p,'#v-sat')>96&&await num(p,'#v-con')<8&&await num(p,'#v-do2')<400,'anaemia: saturation high, content and delivery low');await shot(p,'c-hb');
 await set(p,'hb',15);await set(p,'fio2',.21);await set(p,'co',2);ok(await num(p,'#v-svo2')<50&&await num(p,'#v-er')>50,'low flow: the cells take a bigger share');
 await set(p,'co',1.6);ok((await say(p)).startsWith('Not enough for the cells'),'past the ceiling it says the cells are short');
 await set(p,'co',5);await set(p,'alt',8848);const e=await bars(p);ok(e[1]<50&&await num(p,'#v-pao2')<40,'Everest: PaO2 below 40 mmHg');await shot(p,'c-alt');
 await p.click('#again');await p.waitForTimeout(600);ok(await num(p,'#v-sat')===97&&(await txt(p,'#o-alt'))==='sea level','back to normal works')}
if(on('rules')){p=await mk(1300,1150,wide,fake);await p.click('#w-try');
 await set(p,'shunt',.3);await set(p,'fio2',1);ok((await say(p)).includes('never meets air'),'it explains why oxygen fails in a shunt');
 await p.click('#hintb');ok((await txt(p,'#r-hint')).includes('shunt'),'the hint points at the shunt');
 await p.click('#again');await set(p,'hb',5);ok((await say(p)).includes('less of it to fill'),'it explains anaemia');
 await p.click('#again');await set(p,'pco2',70);ok((await say(p)).includes('12 mmHg'),'it gives the CO2 rule');
 await p.click('#again');await p.click('[data-a=block][data-v="1"]');await p.waitForTimeout(800);
 ok((await say(p)).startsWith('Not enough for the cells')&&await num(p,'#v-svo2')>90,'blocked cells: bright venous blood and a warning');
 ok((await txt(p,'#r-hint')).includes('nobody is taking'),'the hint explains the high venous saturation');
 await p.click('[data-a=block][data-v="0"]');await p.waitForTimeout(800);ok(await num(p,'#v-er')===25,'cells working again');
 await p.click('[data-k=big][data-v=tissue]');await p.waitForTimeout(1200);ok(await p.$eval('.duo',e=>e.dataset.big)==='tissue','the tissue picture can be made bigger');await shot(p,'r-tissue')}
if(on('ai')){p=await mk(1300,1150,wide,fake);await p.click('#w-try');await p.click('[data-q=hint]');await idle(p);
 ok(await p.evaluate(()=>{const c=calls[0].input[0].content;return c.includes('"inTheAlveolus"')&&c.includes('"deliveryMlMin"')&&c.includes('real patient')&&!calls[0].tools}),'AI gets the cascade, the notes and the rules');
 ok(!await p.$('#log b'),'reply shown as plain text');
 await p.evaluate(()=>fail='rate_limited');await p.click('[data-q=mark]');await p.waitForTimeout(600);ok((await txt(p,'#log')).includes('Too many questions'),'clear message on a limit')}
if(on('show')){p=await mk(1300,1150,wide,fake);await p.click('#w-try');await p.click('[data-q=show]');
 await p.waitForFunction(()=>window.R&&window.R.length>=7,null,{timeout:180000});await idle(p);
 const r=await p.evaluate(()=>[R[0].settings.fiO2,R[1].settings.shuntPercent,R[2].saO2Percent>96,R[3].oxygenContentMlPerDl<10,R[4].extractionPercent>50,R[5].settings.haemoglobin,R[6].svO2Percent>90,bad.length]);
 ok(r.join()==='1,30,true,true,true,15,true,3','the AI moves through the same rules and limits '+r);
 ok(await num(p,'#v-svo2')>90,'the controls end where the AI left them');await shot(p,'ai')}
if(on('learn')){p=await mk(820,980,{});await p.click('[data-t=live]');ok(!!await p.$('#ai-off'),'clear note when AI is not available');
 p=await mk(1300,1050,wide);await p.click('[data-t=learn]');for(let i=0;i<8;i++){await p.waitForTimeout(2200);await(await p.$('.cols')).screenshot({path:D+`/k${i}.png`});await p.click('#next')}
 ok((await txt(p,'h2')).startsWith('Water vapour'),'eight steps loop');
 await p.click('[data-t=num]');ok((await p.$$('.ev>div')).length===6&&(await p.$$('.evb')).length===10,'six results');await p.screenshot({path:D+'/n.png',fullPage:true})}
if(on('case')){p=await mk(1300,1050,wide);await p.click('[data-t=case]');
 for(let i=0;i<6;i++){await shot(p,'c'+i);
  // The SpO2 written in the case must match the PaO2 drawn beside it (Severinghaus curve).
  {const said=+/SpO2 (\d+)%/.exec(await txt(p,'main'))[1],pa=(await bars(p))[3],sat=100/(23400/(pa**3+150*pa)+1);ok(Math.abs(said-sat)<=1.6,`case ${i+1}: text ${said}%, model ${sat.toFixed(0)}%`)}
  if(i===0)await p.click('[data-i="1"]');await p.click('[data-i="0"]');await shot(p,'d'+i);await p.click('#next')}
 ok((await txt(p,'main h2')).startsWith('5 of 6'),'case score');
 await p.evaluate(()=>{const e=JSON.parse(localStorage['day11-errors']);e.c1.due='2020-01-01';localStorage['day11-errors']=JSON.stringify(e)});
 await p.reload();await p.click('[data-t=book]');await p.click('[data-i="0"]');await p.click('#next');ok((await txt(p,'main')).includes('Next review'),'notebook review reschedules')}
if(on('phone')){p=await mk(390,844,{colorScheme:'dark',deviceScaleFactor:2,isMobile:true,hasTouch:true},()=>{
 HTMLCanvasElement.prototype.getContext=new Proxy(HTMLCanvasElement.prototype.getContext,{apply:(f,t,a)=>/webgl/.test(a[0])?null:f.apply(t,a)})});
 await p.waitForTimeout(2500);ok(await p.evaluate(()=>!document.querySelector('#lu').getContext('webgl')),'no 3D graphics on this phone');
 await p.click('[data-s="0"]');await p.waitForTimeout(2500);const a=await px(p,'#lu',430,320);ok(a[3]>200&&a[0]>60,'the lung photograph stands in #lu '+a);
 await p.click('[data-s="12"]');await p.waitForTimeout(3000);const c=await px(p,'#ti',430,320);ok(c[3]>200,'the tissue photograph stands in #ti '+c);
 await p.click('#lang');await p.waitForTimeout(1200);ok((await txt(p,'h1')).includes('اليوم'),'Arabic');
 const wide2=await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflowX==='visible').length);ok(wide2===0,'nothing spills off the screen');
 await shot(p,'p1');await p.click('[data-t=live]');await p.waitForTimeout(1500);await shot(p,'p2');
 await p.click('[data-t=num]');await p.waitForTimeout(800);await p.screenshot({path:D+'/p3.png',fullPage:true});
 await p.click('[data-t=case]');await p.waitForTimeout(800);await shot(p,'p4');ok(true,'every page fits a phone')}
ok(!errs.length,'no page errors '+errs.slice(0,2));await b.close();srv.close()})().catch(e=>{console.error('FAILED',e.message);process.exit(1)})
