// node tests/check_day2.js [output folder]
const {chromium}=require('playwright');(async()=>{
const b=await chromium.launch(),u=require('url').pathToFileURL(require('path').join(__dirname,'../day2-simulator/index.html')).href,D=process.argv[2]||require('os').tmpdir(),errs=[];
const ok=(c,m)=>{if(!c)throw Error(m);console.log('ok',m)};
const mk=async(w,h,cs)=>{const p=await(await b.newContext({viewport:{width:w,height:h},colorScheme:cs})).newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>errs.push(e.message));await p.goto(u,{waitUntil:'domcontentloaded'});await p.waitForTimeout(700);return p};
const set=(p,id,v)=>p.$eval('#'+id,(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},v),txt=(p,s)=>p.innerText(s);
let p=await mk(1300,900,'light');await p.screenshot({path:D+'/1.png'});
const seen=[];for(let i=0;i<10;i++){seen.push(await txt(p,'main h2'));if(i===5)await p.screenshot({path:D+'/2.png'});await p.click('#next')}
ok(new Set(seen).size===10,'ten different parts');
await p.click('[data-p=n2o] .b');ok((await txt(p,'main h2')).includes('N2O'),'tap a part on the picture');
await p.click('[data-t=lab]');ok(await txt(p,'#r-l')==='338'&&await txt(p,'#r-m')==='68','half full E cylinder at 5 L/min: 338 L, 68 min');
await set(p,'n2o',30);ok(await txt(p,'#r-g')==='44','N2O gauge steady while liquid remains');await set(p,'n2o',10);ok(await txt(p,'#r-g')==='22','N2O gauge falls at the end');
ok(await txt(p,'#r-p')==='2.0%','right agent delivers the dial setting');
await p.click('[data-k=fill][data-v=iso]');ok(await txt(p,'#r-p')==='3.5%'&&await txt(p,'#r-mac')==='3.0','isoflurane in sevoflurane vaporiser: 3.5%, 3 MAC');await p.screenshot({path:D+'/3.png',fullPage:true});
await p.click('[data-k=vap][data-v=des]');await set(p,'atm',600);ok(await txt(p,'#r-p')==='6.0%'&&(await txt(p,'#r-say')).includes('7.6%'),'desflurane at 600 mmHg keeps 6%, advice 7.6%');
await p.click('[data-t=case]');for(let i=0;i<6;i++){await p.waitForFunction(()=>document.querySelector('img.photo')?.naturalWidth>0);if(i===0)await p.click('[data-i="1"]');await p.click('[data-i="0"]');if(i===3||i===4)await p.screenshot({path:D+`/${i+1}.png`});await p.click('#next')}
ok((await txt(p,'main h2')).startsWith('5 of 6'),'case score');
await p.evaluate(()=>{const e=JSON.parse(localStorage['day2-errors']);e.c1.due='2020-01-01';localStorage['day2-errors']=JSON.stringify(e)});
await p.reload();await p.click('[data-t=book]');await p.click('[data-i="0"]');await p.click('#next');ok((await txt(p,'main')).includes('Next review'),'notebook review reschedules');
p=await mk(390,844,'dark');await p.click('#lang');for(const t of['learn','lab','case','book']){await p.click(`[data-t=${t}]`);await p.waitForTimeout(150);ok(await p.evaluate(()=>document.documentElement.scrollWidth)<=390,'Arabic phone width: '+t);if(t!=='book')await p.screenshot({path:D+`/m-${t}.png`,fullPage:true})}
ok(await p.evaluate(()=>document.documentElement.dir)==='rtl','Arabic is right to left');
ok(!errs.length,'no page errors '+errs);await b.close()})().catch(e=>{console.error('FAIL',e.message);process.exit(1)})
