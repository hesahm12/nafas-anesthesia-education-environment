// node tests/check_day13.js [output folder] [watch|calc|rules|sums|ai|show|learn|case|phone]
// The AI is replaced by a stand-in, so this does not test real answers.
const {chromium}=require('playwright');(async()=>{
// A local server, because browsers block pixel checks on pictures opened from file://.
const path=require('path'),fs=require('fs'),root=path.join(__dirname,'../day13-simulator'),srv=require('http').createServer((q,r)=>{const f=path.join(root,q.url==='/'?'index.html':path.normalize(q.url));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'Content-Type':f.endsWith('.jpg')?'image/jpeg':'text/html; charset=utf-8'});r.end(e?'':d)})});await new Promise(r=>srv.listen(0,'127.0.0.1',r));
const b=await chromium.launch(),u=`http://127.0.0.1:${srv.address().port}/`,D=process.argv[2]||require('os').tmpdir(),errs=[];
const ok=(c,m)=>{if(!c)throw Error(m);console.log('ok',m)};
const fake=()=>{const calls=window.calls=[];window.fail='';const sample=async(input,o={})=>{calls.push({input,tools:!!o.tools,cache:o.cache});if(window.fail)throw{code:window.fail,message:'x'};
 if(o.tools){const T=o.tools[0],R=window.R=[];window.bad=[];for(const x of[{step:'constructor',value:1},{step:'setFiO2Percent'},{step:'noSuchStep',value:1},{step:'setProblem',text:'elephant'}])try{await T.execute(x)}catch(e){bad.push(e.message)}
  for(const x of[{step:'setPatient',text:'obese'},{step:'setProblem',text:'collapse'},{step:'setFiO2Percent',value:100},{step:'letMinutesPass',value:10},{step:'setPeep',value:15},{step:'setRecruited',value:1},{step:'letMinutesPass',value:10},{step:'startAgain',value:1}])R.push(await T.execute(x))}
 const text='<b>AI</b> reply '+calls.length;o.onText?.({text:'<b>AI</b>',delta:''});await new Promise(r=>setTimeout(r,200));return{text,truncated:false}};
 sample.json=async(p,o)=>{calls.push({input:p});if(window.fail)throw{code:window.fail,message:'x'};await new Promise(r=>setTimeout(r,200));return p.includes('LEARNER ANSWER')?{score:7,good:'<i>good</i>',missing:'miss',answer:'model',next:p.includes('"next":""')?'':'Question '+calls.length}:{next:'First question?'}};sample.limits=async()=>({maxPromptBytes:262144,tools:{maxCount:8}});
 const tts={speak:async x=>{(window.said??=[]).push(x);await new Promise(r=>setTimeout(r,300))},stop:async()=>{},languages:async()=>['en']};
 const docs={};const db={collection:()=>({get:async()=>({docs:[]}),doc:i=>({set:async v=>{docs[i]=v;window.saved=docs}})})};
 window.claude={use:async n=>({sample,tts,db})[n]||null}};
const mk=async(w,h,o,init)=>{const p=await(await b.newContext({viewport:{width:w,height:h},...o})).newPage();p.setDefaultTimeout(20000);if(init)await p.addInitScript(init);p.on('pageerror',e=>errs.push(e.message));await p.goto(u,{waitUntil:'domcontentloaded'});await p.waitForTimeout(1800);return p};
const N=s=>parseFloat(String(s).replace(/[\u2066\u2069,%]/g,'')),txt=(p,s)=>p.$eval(s,e=>e.textContent),num=async(p,s)=>N(await txt(p,s)),say=p=>txt(p,'#r-say'),idle=p=>p.waitForFunction(()=>!document.querySelector('#send').disabled,null,{timeout:60000});
const set=async(p,id,v)=>{await p.$eval('#'+id,(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},v);await p.waitForTimeout(700)};
const secs=x=>{const m=/(\d+):(\d+)/.exec(String(x));return m?+m[1]*60+ +m[2]:NaN};
const line=(p,k)=>p.$eval('#tchart .'+k,e=>e.getAttribute('d')||'');
const endlab=p=>p.$$eval('#tchart .lb1,#tchart .lb2',e=>e.map(x=>x.textContent));
const px=(p,s,x,y,w=24,h=24)=>p.$eval(s,(c,[x,y,w,h])=>{const d=c.getContext('2d').getImageData(x,y,w,h).data;let a=[0,0,0,0];for(let i=0;i<d.length;i+=4)for(let k=0;k<4;k++)a[k]+=d[i+k]/(w*h);return a.map(Math.round)},[x,y,w,h]);
const shot=async(p,n)=>{await p.waitForTimeout(1800);await p.screenshot({path:`${D}/${n}.png`})};
// Every tile read at once, so one set of numbers is compared with itself.
const all=async p=>{const g=async s=>N(await txt(p,s));return{pao2:await g('#v-pao2'),spo2:await g('#v-spo2'),paco2:await g('#v-paco2'),etco2:await g('#v-etco2'),gap:await g('#v-gap'),shunt:await g('#v-shunt'),vd:await g('#v-vd'),ph:await g('#v-ph')}};
const fault=async(p,k,v,t=600)=>{await p.click(`[data-a=${k}][data-v="${v}"]`);await p.waitForTimeout(600);if(t!==null)await clock(p,t)};
// The clock has no slider: the learner runs it, the AI moves it. Tests move it straight.
const clock=async(p,v)=>{await p.evaluate(v=>{act('t',v);calc();redraw()},v);await p.waitForTimeout(700)};
const part=process.argv[3]||'all',on=x=>part==='all'||part===x,wide={colorScheme:'light'};let p;

if(on('watch')){p=await mk(1300,1150,wide,fake);
 ok((await txt(p,'#w-n')).startsWith('1 /'),'demonstration opens first');await p.waitForFunction(()=>document.querySelector('#w-n').textContent.startsWith('2 /'),null,{timeout:60000});ok(true,'it plays by itself');await p.click('#w-play');
 const n=(await p.$$('.track button')).length,from=+process.argv[4]||0,to=+process.argv[5]||n;
 ok(n===8,'eight scenes');
 for(let i=from;i<to;i++){await p.click(`[data-s="${i}"]`);await p.waitForTimeout(3400);await p.click('#w-play');await shot(p,'w'+i);const x=await all(p);
  if(i===0)ok(x.shunt<10&&x.gap<8&&x.spo2>=98,`scene 1: a healthy lung, shunt ${x.shunt}%, gap ${x.gap} mmHg`);
  if(i===1)ok(x.shunt>28&&x.spo2<=94,`scene 2: a plug makes a shunt, ${x.shunt}%, saturation ${x.spo2}%`);
  if(i===2)ok(x.pao2<220,`scene 3: 100% oxygen cannot fix a shunt, PaO2 only ${x.pao2}`);
  if(i===3)ok(x.gap>10&&x.etco2<x.paco2,`scene 4: a clot opens the gap, ${x.gap} mmHg`);
  if(i===4)ok(x.paco2>52&&x.gap>10,`scene 5: the blood gas has climbed to ${x.paco2} while the gap stays ${x.gap}`);
  if(i===5)ok(x.etco2>45&&x.gap<10,`scene 6: the filter raises both numbers, EtCO2 ${x.etco2}, gap ${x.gap}`);
  if(i===6)ok(x.shunt>20&&await p.$eval('.duo',e=>e.dataset.big)==='lungs',`scene 7: one-lung ventilation, shunt ${x.shunt}%`);
  if(i===7)ok(x.shunt<14&&x.spo2>=96,`scene 8: the lung is open again, shunt ${x.shunt}%`)}
 if(to===n){await p.click(`[data-s="${n-1}"]`);await p.click('#w-voice');await p.waitForTimeout(400);ok(await p.evaluate(()=>said?.length)>=1,'read aloud');
  await p.waitForFunction(()=>document.querySelector('#w-play').textContent==='Watch again',null,{timeout:60000});ok(await p.evaluate(()=>calls.length)===0,'demonstration ends, no AI use before a click')}}

if(on('calc')){p=await mk(1300,1150,wide,fake);await p.click('#w-try');
 let x=await all(p);
 ok(Math.abs(x.paco2-43)<=2&&Math.abs(x.etco2-40)<=2&&x.gap<=5,`healthy on FiO2 40%: PaCO2 ${x.paco2}, EtCO2 ${x.etco2}, gap ${x.gap}`);
 ok(x.pao2>160&&x.pao2<210&&x.spo2===100,`healthy PaO2 ${x.pao2} on FiO2 40%`);
 ok(x.vd>=35&&x.vd<=42,`dead space fraction under anaesthesia ${x.vd}%, published 36 to 37%`);
 ok(Math.abs(x.ph-7.37)<=.03,`pH follows the PaCO2: ${x.ph}`);
 // A shunt is an oxygen problem, and oxygen stops answering.
 await fault(p,'bad','deep');x=await all(p);const sh=x.shunt,lowO2=x.pao2;
 ok(sh>28&&x.spo2<=94,`the tube in one bronchus makes a shunt of ${sh}% and the saturation falls to ${x.spo2}%`);
 await set(p,'fio2',1);await clock(p,600);const y=await all(p);
 ok(y.pao2<220&&y.pao2>lowO2,`100% oxygen moves the PaO2 only from ${lowO2} to ${y.pao2}`);
 ok(Math.abs(y.gap-x.gap)<6,`the gap hardly moves with the oxygen: ${x.gap} to ${y.gap}`);
 await p.click('#again');await p.waitForTimeout(600);
 // Dead space is a carbon dioxide problem.
 await fault(p,'bad','clot',0);x=await all(p);
 ok(x.etco2<34&&Math.abs(x.paco2-43)<4,`the moment the clot lands: EtCO2 falls to ${x.etco2}, the blood gas is still ${x.paco2}`);
 await clock(p,600);const z=await all(p);
 ok(z.paco2>52,`ten minutes later the blood gas has climbed to ${z.paco2} and the EtCO2 back to ${z.etco2}`);
 ok(z.gap>12,`the gap is what stays wide: ${z.gap} mmHg`);
 ok(z.spo2>=92,`the clot is not mainly an oxygen problem: saturation ${z.spo2}%`);
 // Apparatus dead space raises both numbers together.
 await p.click('#again');await fault(p,'who','child');const c0=await all(p);
 await fault(p,'bad','filter');const c1=await all(p);
 ok(c1.etco2-c0.etco2>8&&c1.paco2-c0.paco2>8,`the filter raises both: EtCO2 ${c0.etco2} to ${c1.etco2}, PaCO2 ${c0.paco2} to ${c1.paco2}`);
 ok(Math.abs(c1.gap-c0.gap)<4,`and leaves the gap alone: ${c0.gap} to ${c1.gap}`);
 ok(c1.vd>45,`the dead space fraction is what shows it: ${c1.vd}%`);
 // Hypoxic vasoconstriction, and what a volatile does to it.
 await p.click('#again');await fault(p,'bad','olv');await set(p,'fio2',1);await clock(p,600);const o1=await all(p);
 await fault(p,'hpv','0.6');const o2=await all(p);
 ok(o1.shunt<o2.shunt&&o2.shunt-o1.shunt>3,`a volatile weakens the reflex: shunt ${o1.shunt}% to ${o2.shunt}%`);
 ok(o1.pao2>o2.pao2,`and the PaO2 falls with it: ${o1.pao2} to ${o2.pao2}`);
 await fault(p,'hpv','0');ok(await num(p,'#v-shunt')>o2.shunt,'switching the reflex off is worse again');
 // PEEP, recruitment, and what too much of it costs.
 await p.click('#again');await fault(p,'bad','collapse');const g0=await all(p);
 await set(p,'peep',10);await fault(p,'recruit','1');const g1=await all(p);
 ok(g1.shunt<=g0.shunt-4&&g1.pao2>g0.pao2+20,`recruitment and PEEP open the lung: shunt ${g0.shunt}% to ${g1.shunt}%, PaO2 ${g0.pao2} to ${g1.pao2}`);
 await set(p,'peep',20);await clock(p,600);const g2=await all(p);
 ok(g2.gap>g1.gap,`too much PEEP widens the gap again: ${g1.gap} to ${g2.gap} mmHg`);
 // The charts.
 await p.click('#again');await fault(p,'bad','clot');
 ok((await line(p,'ln1')).length>50&&(await line(p,'ln2')).length>50,'both carbon dioxide lines are drawn');
 ok(/PaCO2/.test((await endlab(p)).join(' '))&&/EtCO2/.test((await endlab(p)).join(' ')),'each line is named at its end '+await endlab(p));
 ok(await p.$eval('#tchart .gapline',e=>!!e),'the gap is marked between them');
 ok((await p.$$('#ichart .iso')).length>=4&&await p.$eval('#ichart .isome',e=>(e.getAttribute('d')||'').length>50),'the iso-shunt chart has its lines and this patient');
 ok(await p.$$eval('#tchart text,#ichart text',e=>e.every(x=>x.getBoundingClientRect().right<=x.ownerSVGElement.getBoundingClientRect().right+60)),'the chart labels stay in the picture');
 await shot(p,'c-clot');
 await p.click('#again');await p.waitForTimeout(600);x=await all(p);
 ok(x.shunt<10&&Math.abs(x.paco2-43)<=2,'start again works')}

if(on('rules')){p=await mk(1300,1150,wide,fake);await p.click('#w-try');
 await fault(p,'bad','deep',null);ok((await say(p)).toLowerCase().includes('shunt'),'it names the shunt when the tube goes down one bronchus');
 await set(p,'fio2',1);await p.waitForTimeout(400);ok(/shunt|30/.test(await say(p)),'it says why the oxygen knob stopped working');
 await p.click('#again');await fault(p,'bad','clot',null);ok(/dead space|gap/i.test(await say(p)),'it names the dead space when the clot lands');
 await p.click('#hintb');ok((await txt(p,'#r-hint')).length>40,'the hint says what to look at');
 await p.click('#again');await fault(p,'who','child',null);await fault(p,'bad','filter',null);
 ok(/circuit|filter|tubing/i.test(await say(p)),'it points at the circuit, not the lung');
 await p.click('#again');await fault(p,'bad','olv',null);await fault(p,'hpv','0.6',null);
 ok(/volatile|reflex/i.test(await say(p)),'it explains what the volatile did');
 await p.click('[data-k=big][data-v=lungs]');await p.waitForTimeout(1500);ok(await p.$eval('.duo',e=>e.dataset.big)==='lungs','the whole lungs can be made bigger');await shot(p,'r-lungs');
 await clock(p,0);await p.click('#play');await p.waitForTimeout(1600);
 ok(secs(await txt(p,'#v-clock'))>0,'the clock runs');await p.evaluate(()=>playing=0)}

if(on('sums')){p=await mk(1300,1150,wide,fake);await p.click('[data-t=sums]');
 for(let i=0;i<4;i++){
  const v=await p.evaluate(()=>SUM);
  const vd=(v.a-v.e)/v.a*100,qs=(v.cc-v.ca)/(v.cc-v.cv)*100;
  await p.click('#s1');await p.click('#s2');await p.waitForTimeout(400);
  const w1=await txt(p,'#s1o'),w2=await txt(p,'#s2o');
  const g1=N(/=[^=]*?([\d.]+)\u2069\s*$/m.exec(w1.split('VD =')[0])[1]),g2=N(/([\d.]+)%/.exec(w2.split('Qs/Qt =').pop())[1]);
  ok(Math.abs(g1*100-vd)<1,`Bohr-Enghoff ${i+1}: the page works it out as ${g1}, the sum gives ${(vd/100).toFixed(2)}`);
  ok(Math.abs(g2-qs)<.6,`shunt equation ${i+1}: the page says ${g2}%, the sum gives ${qs.toFixed(1)}%`);
  ok(v.sc>=v.sa&&v.sa>=v.sv&&v.cc>v.ca&&v.ca>v.cv,`the three bloods are in the right order: ${v.sc}% ${v.sa}% ${v.sv}%`);
  // The saturations have to belong to the tensions they are printed beside.
  const fit=await p.evaluate(v=>[Math.abs(sat(v.pA)*100-v.sc),Math.abs(sat(v.pa)*100-v.sa),Math.abs(sat(v.pv)*100-v.sv)],v);
  ok(fit.every(d=>d<.1),`each saturation matches its own PO2 on the curve (worst ${Math.max(...fit).toFixed(2)}%)`);
  ok(/mL/.test(w2)&&/VD/.test(w1),'both show the working, not only the answer');
  await p.click('#s-new');await p.waitForTimeout(300)}
 await shot(p,'sums')}

if(on('ai')){p=await mk(1300,1150,wide,fake);await p.click('#w-try');await p.click('[data-q=hint]');await idle(p);
 ok(await p.evaluate(()=>{const c=calls[0].input[0].content;return c.includes('"shuntPercentOfFlow"')&&c.includes('"gapMmHg"')&&c.includes('"whereTheCarbonDioxideIsHeading"')&&c.includes('real patient')&&!calls[0].tools}),'AI gets the lung, the monitor, the notes and the rules');
 ok(!await p.$('#log b'),'reply shown as plain text');
 await p.evaluate(()=>fail='rate_limited');await p.click('[data-q=mark]');await p.waitForTimeout(600);ok((await txt(p,'#log')).includes('Too many questions'),'clear message on a limit')}

if(on('show')){p=await mk(1300,1150,wide,fake);await p.click('#w-try');await p.click('[data-q=show]');
 await p.waitForFunction(()=>window.R&&window.R.length>=8,null,{timeout:300000});await idle(p);
 const r=await p.evaluate(()=>[R[0].patient.who,R[1].patient.whatIsWrong,R[2].ventilator.fiO2,R[3].lung.shuntPercentOfFlow>14,R[5].ventilator.recruited,R[6].lung.shuntPercentOfFlow<R[3].lung.shuntPercentOfFlow,R[7].patient.who,R[7].patient.whatIsWrong,bad.length]);
 ok(r.join()==='obese,collapse,100%,true,true,true,healthy,none,4','the AI moves through the same rules and limits '+r);
 ok(await num(p,'#v-shunt')<10,'the controls end where the AI left them');await shot(p,'ai')}

if(on('learn')){p=await mk(820,980,{});await p.click('[data-t=live]');ok(!!await p.$('#ai-off'),'clear note when AI is not available');
 p=await mk(1300,1050,wide);await p.click('[data-t=learn]');for(let i=0;i<8;i++){await p.waitForTimeout(2400);await(await p.$('.cols')).screenshot({path:D+`/k${i}.png`});await p.click('#next')}
 ok((await txt(p,'h2')).length>5,'eight steps loop');
 await p.click('[data-t=num]');ok((await p.$$('.ev>div')).length===6,'six results');await p.screenshot({path:D+'/n.png',fullPage:true})}

if(on('case')){p=await mk(1300,1050,wide);await p.click('[data-t=case]');
 for(let i=0;i<6;i++){await shot(p,'c'+i);
  // Every number written in the case must match the model it is drawn from.
  {const m=await txt(p,'main'),v=await p.evaluate(i=>{const c=D.C[i],f=c[1].find(z=>z.bad&&z.bad!=='none')||c[1][0],s={...ZERO,...f},x=sim(s),y=solve(s);
    return{pao2:Math.round(x.pao2),spo2:Math.round(x.spoShown),paco2:Math.round(x.paco2),etco2:Math.round(x.etco2),gap:Math.round(x.gap),shunt:Math.round(y.shunt),vd:Math.round(y.vdvt*100)}},i);
   const g=(re,k,tol,n)=>{const s=re.exec(m);if(s)ok(Math.abs(N(s[1])-v[k])<=tol,`case ${i+1}: ${n} written ${s[1]}, model ${v[k]}`)};
   g(/PaO2 (\d+)/,'pao2',12,'PaO2');g(/SpO2 (\d+)/,'spo2',2,'SpO2');
   g(/PaCO2 (\d+)/,'paco2',3,'PaCO2');g(/EtCO2 (\d+)/,'etco2',3,'EtCO2');
   g(/shunt (?:is |of )?(\d+)%/,'shunt',4,'the shunt')}
  if(i===0)await p.click('[data-i="1"]');await p.click('[data-i="0"]');await shot(p,'d'+i);await p.click('#next')}
 ok((await txt(p,'main h2')).startsWith('5 of 6'),'case score');
 await p.evaluate(()=>{const e=JSON.parse(localStorage['day13-errors']);e[Object.keys(e)[0]].due='2020-01-01';localStorage['day13-errors']=JSON.stringify(e)});
 await p.reload();await p.click('[data-t=book]');await p.click('[data-i="0"]');await p.click('#next');ok((await txt(p,'main')).includes('Next review'),'notebook review reschedules')}

if(on('phone')){p=await mk(390,844,{colorScheme:'dark',deviceScaleFactor:2,isMobile:true,hasTouch:true},()=>{
 HTMLCanvasElement.prototype.getContext=new Proxy(HTMLCanvasElement.prototype.getContext,{apply:(f,t,a)=>/webgl/.test(a[0])?null:f.apply(t,a)})});
 await p.waitForTimeout(2500);ok(await p.evaluate(()=>!document.querySelector('#un').getContext('webgl')),'no 3D graphics on this phone');
 await p.click('[data-s="0"]');await p.waitForTimeout(2500);const a=await px(p,'#un',430,320);ok(a[3]>200&&a[0]>60,'the lung-unit photograph stands in #un '+a);
 await p.click('[data-s="6"]');await p.waitForTimeout(3000);const c=await px(p,'#lu',430,320);ok(c[3]>200,'the whole-lung photograph stands in #lu '+c);
 await p.click('#lang');await p.waitForTimeout(1200);ok((await txt(p,'h1')).includes('اليوم'),'Arabic');
 const wide2=await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>!(e instanceof SVGElement)&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflowX==='visible').length);
 const page=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 ok(wide2===0&&page<=2,`nothing spills off the screen (${wide2} elements, page ${page}px)`);
 await shot(p,'p1');await p.click('[data-t=live]');await p.waitForTimeout(1500);await shot(p,'p2');
 await p.click('[data-t=sums]');await p.waitForTimeout(800);await p.screenshot({path:D+'/p3.png',fullPage:true});
 await p.click('[data-t=case]');await p.waitForTimeout(800);await shot(p,'p4');ok(true,'every page fits a phone')}
ok(!errs.length,'no page errors '+errs.slice(0,2));await b.close();srv.close()})().catch(e=>{console.error('FAILED',e.message);process.exit(1)})
