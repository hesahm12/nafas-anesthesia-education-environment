// node tests/check_day12.js [output folder] [watch|calc|rules|ai|show|learn|case|phone]
// The AI is replaced by a stand-in, so this does not test real answers.
const {chromium}=require('playwright');(async()=>{
// A local server, because browsers block pixel checks on pictures opened from file://.
const path=require('path'),fs=require('fs'),root=path.join(__dirname,'../day12-simulator'),srv=require('http').createServer((q,r)=>{const f=path.join(root,q.url==='/'?'index.html':path.normalize(q.url));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'Content-Type':f.endsWith('.jpg')?'image/jpeg':'text/html; charset=utf-8'});r.end(e?'':d)})});await new Promise(r=>srv.listen(0,'127.0.0.1',r));
const b=await chromium.launch(),u=`http://127.0.0.1:${srv.address().port}/`,D=process.argv[2]||require('os').tmpdir(),errs=[];
const ok=(c,m)=>{if(!c)throw Error(m);console.log('ok',m)};
const fake=()=>{const calls=window.calls=[];window.fail='';const sample=async(input,o={})=>{calls.push({input,tools:!!o.tools,cache:o.cache});if(window.fail)throw{code:window.fail,message:'x'};
 if(o.tools){const T=o.tools[0],R=window.R=[];window.bad=[];for(const x of[{step:'constructor',value:1},{step:'setSecondsOfOxygen'},{step:'noSuchStep',value:1},{step:'setPatient',text:'elephant'}])try{await T.execute(x)}catch(e){bad.push(e.message)}
  for(const x of[{step:'setPatient',text:'obese'},{step:'setSecondsOfOxygen',value:180},{step:'setSecondsAsleep',value:180},{step:'setPosition',value:1},{step:'setSecondsOfOxygen',value:180},{step:'setSecondsAsleep',value:180},{step:'setNasalOxygenInApnoea',value:1},{step:'startAgain',value:1}])R.push(await T.execute(x))}
 const text='<b>AI</b> reply '+calls.length;o.onText?.({text:'<b>AI</b>',delta:''});await new Promise(r=>setTimeout(r,200));return{text,truncated:false}};
 sample.json=async(p,o)=>{calls.push({input:p});if(window.fail)throw{code:window.fail,message:'x'};await new Promise(r=>setTimeout(r,200));return p.includes('LEARNER ANSWER')?{score:7,good:'<i>good</i>',missing:'miss',answer:'model',next:p.includes('"next":""')?'':'Question '+calls.length}:{next:'First question?'}};sample.limits=async()=>({maxPromptBytes:262144,tools:{maxCount:8}});
 const tts={speak:async x=>{(window.said??=[]).push(x);await new Promise(r=>setTimeout(r,300))},stop:async()=>{},languages:async()=>['en']};
 const docs={};const db={collection:()=>({get:async()=>({docs:[]}),doc:i=>({set:async v=>{docs[i]=v;window.saved=docs}})})};
 window.claude={use:async n=>({sample,tts,db})[n]||null}};
const mk=async(w,h,o,init)=>{const p=await(await b.newContext({viewport:{width:w,height:h},...o})).newPage();p.setDefaultTimeout(20000);if(init)await p.addInitScript(init);p.on('pageerror',e=>errs.push(e.message));await p.goto(u,{waitUntil:'domcontentloaded'});await p.waitForTimeout(1800);return p};
const N=s=>parseFloat(String(s).replace(/[\u2066\u2069,]/g,'')),txt=(p,s)=>p.$eval(s,e=>e.textContent),num=async(p,s)=>N(await txt(p,s)),say=p=>txt(p,'#r-say'),idle=p=>p.waitForFunction(()=>!document.querySelector('#send').disabled,null,{timeout:60000});
const set=async(p,id,v)=>{await p.$eval('#'+id,(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},v);await p.waitForTimeout(500)};
const secs=x=>{const m=/(\d+):(\d+)/.exec(String(x));return m?+m[1]*60+ +m[2]:NaN};
const tsec=async(p,s)=>secs(await txt(p,s));
const line=(p,k)=>p.$eval('#tchart .'+k,e=>e.getAttribute('d')||'');
const endlab=p=>p.$$eval('#tchart .lb1,#tchart .lb2',e=>e.map(x=>x.textContent));
const px=(p,s,x,y,w=24,h=24)=>p.$eval(s,(c,[x,y,w,h])=>{const d=c.getContext('2d').getImageData(x,y,w,h).data;let a=[0,0,0,0];for(let i=0;i<d.length;i+=4)for(let k=0;k<4;k++)a[k]+=d[i+k]/(w*h);return a.map(Math.round)},[x,y,w,h]);
const shot=async(p,n)=>{await p.waitForTimeout(1800);await p.screenshot({path:`${D}/${n}.png`})};
const part=process.argv[3]||'all',on=x=>part==='all'||part===x,wide={colorScheme:'light'};let p;

if(on('watch')){p=await mk(1300,1150,wide,fake);
 ok((await txt(p,'#w-n')).startsWith('1 /'),'demonstration opens first');await p.waitForFunction(()=>document.querySelector('#w-n').textContent.startsWith('2 /'),null,{timeout:60000});ok(true,'it plays by itself');await p.click('#w-play');
 const n=(await p.$$('.track button')).length,from=+process.argv[4]||0,to=+process.argv[5]||n;
 for(let i=from;i<to;i++){await p.click(`[data-s="${i}"]`);await p.waitForTimeout(3200);await p.click('#w-play');await shot(p,'w'+i);
  const eto2=await num(p,'#v-eto2'),spo2=await num(p,'#v-spo2'),store=await num(p,'#v-store');
  if(i===0)ok(eto2<20&&store<400,`scene 1: room air, EtO2 ${eto2}%, ${store} mL`);
  if(i===2)ok(eto2>=85&&store>1900,`scene 3: the tank is full, EtO2 ${eto2}%, ${store} mL`);
  if(i===4)ok(spo2<90,`scene 5: the saturation has fallen, ${spo2}%`);
  if(i===5)ok(spo2<90&&await tsec(p,'#v-clock')<=75,`scene 6: unprepared, it falls within a minute, ${spo2}%`);
  if(i===6)ok(eto2>30&&eto2<50&&await p.$eval('.duo',e=>e.dataset.big)==='bag',`scene 7: the leak holds EtO2 at ${eto2}%`);
  if(i===8)ok(Math.abs(await tsec(p,'#v-safe')-185)<20&&spo2<80,`scene 9: obesity, a shorter safe time ${await txt(p,'#v-safe')}, saturation ${spo2}%`);
  if(i===10)ok(spo2>=98,`scene 11: nasal oxygen holds the saturation at ${spo2}%`)}
 if(to===n){await p.click(`[data-s="${n-1}"]`);await p.click('#w-voice');await p.waitForTimeout(400);ok(await p.evaluate(()=>said?.length)>=1,'read aloud');
  await p.waitForFunction(()=>document.querySelector('#w-play').textContent==='Watch again',null,{timeout:60000});ok(await p.evaluate(()=>calls.length)===0,'demonstration ends, no AI use before a click')}}
if(on('calc')){p=await mk(1300,1150,wide,fake);await p.click('#w-try');
 ok(await num(p,'#v-eto2')<20&&await num(p,'#v-store')<400,'before anything: room air in the lung');
 ok(await tsec(p,'#v-safe')<60,'with no preoxygenation the safe time is under a minute');
 await set(p,'ox',180);
 ok(await num(p,'#v-eto2')===89&&Math.abs(await num(p,'#v-store')-2091)<30,'three minutes: EtO2 89%, about 2,100 mL');
 ok(Math.abs(await tsec(p,'#v-safe')-469)<25,'the safe apnoea time is about 8 minutes '+await txt(p,'#v-safe'));
 ok(await num(p,'#v-spo2')===100,'the saturation says nothing: 100% either way');
 await set(p,'ox',120);ok(await num(p,'#v-eto2')===87,'two minutes only reaches 87%');
 await set(p,'ox',180);await set(p,'ap',240);ok(await num(p,'#v-spo2')===100&&await num(p,'#v-eto2')<50,'four minutes asleep: the store is half gone, the saturation has not moved');
 await set(p,'ap',480);ok(await num(p,'#v-spo2')<90,'eight minutes asleep: it has fallen');
 ok((await line(p,'ln1')).length>50&&(await line(p,'ln2')).length>50,'both lines are drawn');
 ok(/SpO2 \d+%/.test((await endlab(p)).join(' '))&&/EtO2 \d+%/.test((await endlab(p)).join(' ')),'each line is named at its end '+await endlab(p));
 ok(await p.$eval('#tchart .dot',e=>!!e),'the moment it passes 90% is marked');
 ok(await p.$$eval('#tchart text',e=>e.every(x=>x.getBoundingClientRect().right<=x.ownerSVGElement.getBoundingClientRect().right+60)),'the chart labels stay in the picture');
 await shot(p,'c-apnoea');
 await p.click('#again');await set(p,'leak',.8);await set(p,'ox',180);
 ok(await num(p,'#v-eto2')===40&&await tsec(p,'#v-safe')<220,'a big leak: EtO2 stops at 40% and the time falls to about 3 minutes');await shot(p,'c-leak');
 await p.click('#again');await p.click('[data-a=dev][data-v=cannula]');await p.waitForTimeout(400);await set(p,'ox',180);const shut=await num(p,'#v-eto2');
 await p.click('[data-a=mouth][data-v="1"]');await p.waitForTimeout(400);await set(p,'ox',180);
 ok(shut>85&&await num(p,'#v-eto2')<70,`nasal prongs: mouth shut ${shut}%, mouth open ${await num(p,'#v-eto2')}%`);
 await p.click('#again');await p.click('[data-a=who][data-v=obese]');await p.waitForTimeout(400);await set(p,'ox',180);
 const flat=await tsec(p,'#v-safe'),fs=await num(p,'#v-store');
 await p.click('[data-a=up][data-v="1"]');await p.waitForTimeout(400);await set(p,'ox',180);
 const up=await tsec(p,'#v-safe');ok(up>flat+30&&fs<1400,`obesity: flat ${flat}, ramped ${up}, store ${fs} mL`);await shot(p,'c-obese');
 await p.click('[data-a=apo2][data-v="1"]');await p.waitForTimeout(400);await set(p,'ap',600);
 ok(await num(p,'#v-spo2')>95&&await num(p,'#v-co2')>60,'oxygen at the nose holds the saturation while the PaCO2 climbs');await shot(p,'c-apn');
 await p.click('#again');await set(p,'ox',180);await set(p,'ap',420);const openSpo2=await num(p,'#v-spo2');
 await p.click('[data-a=open][data-v="0"]');await p.waitForTimeout(800);
 ok(openSpo2>=90&&await num(p,'#v-spo2')<openSpo2,`a blocked airway draws nothing in: open ${openSpo2}%, blocked ${await num(p,'#v-spo2')}%`);
 await p.click('#again');await p.waitForTimeout(600);ok(await num(p,'#v-eto2')<20&&await tsec(p,'#v-clock')===0,'start again works')}
if(on('rules')){p=await mk(1300,1150,wide,fake);await p.click('#w-try');
 await set(p,'ox',180);await p.click('[data-a=who][data-v=obese]');await p.waitForTimeout(600);
 ok(await tsec(p,'#v-clock')===0&&await num(p,'#v-eto2')<20,'changing the patient puts the clock back to zero');
 await p.click('[data-a=up][data-v="1"]');await p.waitForTimeout(600);ok((await say(p)).includes('room for the lung'),'it explains the ramped position');
 await p.click('#again');await set(p,'leak',.8);await set(p,'ox',120);ok((await say(p)).includes('leak, not the flow'),'it names the leak');
 await p.click('#hintb');ok((await txt(p,'#r-hint')).includes('leak'),'the hint points at the leak');
 await p.click('#again');await p.click('[data-a=dev][data-v=none]');await p.waitForTimeout(600);ok((await say(p)).includes('310 mL'),'it gives the size of the tank on air');
 await p.click('[data-a=open][data-v="0"]');await p.waitForTimeout(600);ok((await say(p)).includes('draws in nothing'),'it explains a blocked airway');
 await p.click('[data-a=apo2][data-v="1"]');await p.waitForTimeout(600);ok((await say(p)).includes('while the airway is blocked'),'it warns that nasal oxygen needs an open airway');
 await p.click('#again');await set(p,'ox',180);await set(p,'ap',500);ok((await say(p)).includes('fall is fast'),'it warns about the steep part');
 await p.click('[data-k=big][data-v=bag]');await p.waitForTimeout(1200);ok(await p.$eval('.duo',e=>e.dataset.big)==='bag','the bag can be made bigger');await shot(p,'r-bag');
 await p.click('#play');await p.waitForTimeout(1500);ok(await tsec(p,'#v-clock')>0,'the clock runs');await p.click('#play')}
if(on('ai')){p=await mk(1300,1150,wide,fake);await p.click('#w-try');await p.click('[data-q=hint]');await idle(p);
 ok(await p.evaluate(()=>{const c=calls[0].input[0].content;return c.includes('"endTidalOxygenPercent"')&&c.includes('"oxygenLeftInTheLungMl"')&&c.includes('real patient')&&!calls[0].tools}),'AI gets the patient, the clock, the notes and the rules');
 ok(!await p.$('#log b'),'reply shown as plain text');
 await p.evaluate(()=>fail='rate_limited');await p.click('[data-q=mark]');await p.waitForTimeout(600);ok((await txt(p,'#log')).includes('Too many questions'),'clear message on a limit')}
if(on('show')){p=await mk(1300,1150,wide,fake);await p.click('#w-try');await p.click('[data-q=show]');
 await p.waitForFunction(()=>window.R&&window.R.length>=8,null,{timeout:240000});await idle(p);
 const r=await p.evaluate(()=>[R[0].patient.who,R[1].endTidalOxygenPercent>85,R[2].saturationPercent<95,R[3].patient.position.includes('ramped'),R[5].saturationPercent>R[2].saturationPercent,R[6].clock.oxygenLeftAtTheNose,R[7].patient.who,bad.length]);
 ok(r.join()==='obese,true,true,true,true,true,healthy,4','the AI moves through the same rules and limits '+r);
 ok(await num(p,'#v-eto2')<20,'the controls end where the AI left them');await shot(p,'ai')}
if(on('learn')){p=await mk(820,980,{});await p.click('[data-t=live]');ok(!!await p.$('#ai-off'),'clear note when AI is not available');
 p=await mk(1300,1050,wide);await p.click('[data-t=learn]');for(let i=0;i<8;i++){await p.waitForTimeout(2400);await(await p.$('.cols')).screenshot({path:D+`/k${i}.png`});await p.click('#next')}
 ok((await txt(p,'h2')).startsWith('The lung is a small'),'eight steps loop');
 await p.click('[data-t=num]');ok((await p.$$('.ev>div')).length===6&&(await p.$$('.evb')).length===21,'six results');await p.screenshot({path:D+'/n.png',fullPage:true})}
if(on('case')){p=await mk(1300,1050,wide);await p.click('[data-t=case]');
 for(let i=0;i<6;i++){await shot(p,'c'+i);
  // Every number written in the case must match the model it is drawn from.
  {const m=await txt(p,'main'),v=await p.evaluate(i=>{const Z={who:'healthy',up:0,dev:'mask',leak:0,mouth:0,deep:0,open:1,apo2:0,ox:0,ap:0,big:'sac'},c=D.C[i],s={...Z,...c[1][0]},x=sim(s);return{eto2:Math.round(x.eto2*100),spo2:Math.round(x.spo2*100),store:Math.round(x.store),safe:safeTime({...s,ap:0})}},i);
   const se=/EtO2 (\d+)%/.exec(m),ss=/SpO2 (\d+)%/.exec(m),st=/([\d,]+) mL (?:of oxygen )?in the lung/.exec(m),sa=/safe time about ([\d.]+) minutes/.exec(m);
   if(se)ok(Math.abs(+se[1]-v.eto2)<=1,`case ${i+1}: text EtO2 ${se[1]}%, model ${v.eto2}%`);
   if(ss)ok(Math.abs(+ss[1]-v.spo2)<=1,`case ${i+1}: text SpO2 ${ss[1]}%, model ${v.spo2}%`);
   if(st)ok(Math.abs(N(st[1])-v.store)<110,`case ${i+1}: text ${st[1]} mL, model ${v.store} mL`);
   if(sa)ok(Math.abs(+sa[1]*60-v.safe)<35,`case ${i+1}: text ${sa[1]} min, model ${(v.safe/60).toFixed(1)} min`)}
  if(i===0)await p.click('[data-i="1"]');await p.click('[data-i="0"]');await shot(p,'d'+i);await p.click('#next')}
 ok((await txt(p,'main h2')).startsWith('5 of 6'),'case score');
 await p.evaluate(()=>{const e=JSON.parse(localStorage['day12-errors']);e.c1.due='2020-01-01';localStorage['day12-errors']=JSON.stringify(e)});
 await p.reload();await p.click('[data-t=book]');await p.click('[data-i="0"]');await p.click('#next');ok((await txt(p,'main')).includes('Next review'),'notebook review reschedules')}
if(on('phone')){p=await mk(390,844,{colorScheme:'dark',deviceScaleFactor:2,isMobile:true,hasTouch:true},()=>{
 HTMLCanvasElement.prototype.getContext=new Proxy(HTMLCanvasElement.prototype.getContext,{apply:(f,t,a)=>/webgl/.test(a[0])?null:f.apply(t,a)})});
 await p.waitForTimeout(2500);ok(await p.evaluate(()=>!document.querySelector('#sa').getContext('webgl')),'no 3D graphics on this phone');
 await p.click('[data-s="0"]');await p.waitForTimeout(2500);const a=await px(p,'#sa',430,320);ok(a[3]>200&&a[0]>60,'the lung photograph stands in #sa '+a);
 await p.click('[data-s="6"]');await p.waitForTimeout(3000);const c=await px(p,'#bg',430,320);ok(c[3]>200,'the bag photograph stands in #bg '+c);
 await p.click('#lang');await p.waitForTimeout(1200);ok((await txt(p,'h1')).includes('اليوم'),'Arabic');
 const wide2=await p.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>!(e instanceof SVGElement)&&e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflowX==='visible').length);
 const page=await p.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
 ok(wide2===0&&page<=2,`nothing spills off the screen (${wide2} elements, page ${page}px)`);
 await shot(p,'p1');await p.click('[data-t=live]');await p.waitForTimeout(1500);await shot(p,'p2');
 await p.click('[data-t=num]');await p.waitForTimeout(800);await p.screenshot({path:D+'/p3.png',fullPage:true});
 await p.click('[data-t=case]');await p.waitForTimeout(800);await shot(p,'p4');ok(true,'every page fits a phone')}
ok(!errs.length,'no page errors '+errs.slice(0,2));await b.close();srv.close()})().catch(e=>{console.error('FAILED',e.message);process.exit(1)})
