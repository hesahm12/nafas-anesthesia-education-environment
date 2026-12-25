// node tests/check_day3.js [output folder]
const {chromium}=require('playwright');(async()=>{
const b=await chromium.launch(),u=require('url').pathToFileURL(require('path').join(__dirname,'../day3-simulator/index.html')).href,D=process.argv[2]||require('os').tmpdir(),errs=[];
const ok=(c,m)=>{if(!c)throw Error(m);console.log('ok',m)};
const mk=async(w,h,o)=>{const p=await(await b.newContext({viewport:{width:w,height:h},...o})).newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>errs.push(e.message));await p.goto(u,{waitUntil:'domcontentloaded'});await p.waitForTimeout(700);return p};
const set=(p,id,v)=>p.$eval('#'+id,(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},v),txt=(p,s)=>p.innerText(s),num=async(p,s)=>+(await txt(p,s)).replace('%','');
let p=await mk(1300,950,{colorScheme:'light'});await p.screenshot({path:D+'/1.png'});
const dot=()=>p.$eval('#dots',g=>[...g.children].map(c=>c.getAttribute('cx')).join());const d1=await dot();await p.waitForTimeout(400);ok(d1!==await dot(),'gas moves');
await p.click('#run');const d2=await dot();await p.waitForTimeout(300);ok(d2===await dot(),'pause stops it');await p.click('#run');
const seen=[];for(let i=0;i<10;i++){seen.push(await txt(p,'main h2'));await p.click('#next')}ok(new Set(seen).size===10,'ten different parts');
await p.click('[data-p=abs] .b');ok((await txt(p,'main h2')).includes('absorber'),'tap a part on the picture');
await p.click('[data-t=lab]');ok(await num(p,'#r-fi')===0,'normal circuit: no inspired CO2');
await p.click('[data-v=soda]');ok(await num(p,'#r-fi')===9,'finished absorbent raises inspired CO2');await p.waitForTimeout(300);await p.screenshot({path:D+'/2.png',fullPage:true});
await set(p,'fgf',8);ok(await num(p,'#r-fi')===0,'high fresh gas flow washes it out');
await p.click('[data-v=valve]');ok(await num(p,'#r-fi')===8,'high flow does not fix a valve fault');await p.screenshot({path:D+'/3.png'});
await set(p,'lf',1);ok(await num(p,'#r-o2')===33,'1 L/min of 50% oxygen settles at 33%');await set(p,'lf',.5);ok(await num(p,'#r-o2')===0&&(await txt(p,'#r-ot')).startsWith('Dangerous'),'0.5 L/min of 50% is flagged as dangerous');
ok(await txt(p,'#r-kg')==='4.9','Mapleson A breathing alone, 70 kg');await p.click('[data-v=D]');ok(await txt(p,'#r-kg')==='12.3','Mapleson D breathing alone, 70 kg');await p.click('[data-v=c]');ok(await txt(p,'#r-kg')==='4.9','Mapleson D ventilated, 70 kg');
await p.click('[data-t=case]');for(let i=0;i<6;i++){await p.waitForFunction(()=>document.querySelector('img.photo')?.naturalWidth>0);if(i===0)await p.click('[data-i="1"]');await p.click('[data-i="0"]');if(i===1)await p.screenshot({path:D+'/4.png'});await p.click('#next')}
ok((await txt(p,'main h2')).startsWith('5 of 6'),'case score');
await p.evaluate(()=>{const e=JSON.parse(localStorage['day3-errors']);e.c1.due='2020-01-01';localStorage['day3-errors']=JSON.stringify(e)});
await p.reload();await p.click('[data-t=book]');await p.click('[data-i="0"]');await p.click('#next');ok((await txt(p,'main')).includes('Next review'),'notebook review reschedules');
p=await mk(390,844,{colorScheme:'dark',reducedMotion:'reduce'});ok(await txt(p,'#run')==='Play','reduced motion starts paused');
await p.click('#lang');for(const t of['learn','lab','case','book']){await p.click(`[data-t=${t}]`);await p.waitForTimeout(150);ok(await p.evaluate(()=>document.documentElement.scrollWidth)<=390,'Arabic phone width: '+t);if(t!=='book')await p.screenshot({path:D+`/m-${t}.png`,fullPage:true})}
ok(!errs.length,'no page errors '+errs);await b.close()})().catch(e=>{console.error('FAIL',e.message);process.exit(1)})
