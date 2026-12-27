// node tests/check_day4.js [output folder]
const {chromium}=require('playwright');(async()=>{
const b=await chromium.launch(),u=require('url').pathToFileURL(require('path').join(__dirname,'../day4-simulator/index.html')).href,D=process.argv[2]||require('os').tmpdir(),errs=[];
const ok=(c,m)=>{if(!c)throw Error(m);console.log('ok',m)};
const mk=async(w,h,o)=>{const p=await(await b.newContext({viewport:{width:w,height:h},...o})).newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>errs.push(e.message));await p.goto(u,{waitUntil:'domcontentloaded'});await p.waitForTimeout(700);return p};
const set=(p,id,v)=>p.$eval('#'+id,(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},v),txt=(p,s)=>p.$eval(s,e=>e.textContent),num=async(p,s)=>parseFloat(await txt(p,s));
let p=await mk(1300,1050,{colorScheme:'light'});await p.screenshot({path:D+'/1.png'});
const tr=()=>p.$eval('#tC',e=>e.getAttribute('d'));const a=await tr();await p.waitForTimeout(300);ok(a!==await tr(),'trace moves');await p.click('#run');const c=await tr();await p.waitForTimeout(200);ok(c===await tr(),'pause stops it');
// Paused mode shows each event at the same moment.
p=await mk(1300,1050,{colorScheme:'light',reducedMotion:'reduce'});ok(await txt(p,'#run')==='Play','reduced motion starts paused');
const seen={};for(let i=0;i<11;i++){seen[await p.$eval('.seg [aria-pressed=true]',e=>e.dataset.p)]=[await num(p,'#nC'),await txt(p,'#nS'),await txt(p,'#aT')];if(i===3)await p.screenshot({path:D+'/2.png'});await p.click('#next')}
console.log(JSON.stringify(seen));ok(Object.keys(seen).length===11,'eleven patterns');
ok(seen.ok[0]===36&&!seen.ok[2],'normal has no alarm');ok(seen.oes[0]<7.5&&seen.oes[1]==='99','oesophagus: CO2 fades while SpO2 is 99');ok(seen.dis[0]===0&&seen.dis[2].startsWith('NO CO2'),'disconnection alarm');ok(seen.low[0]<25,'sudden fall');ok(seen.ris[0]>45,'steady rise');ok(seen.met[1]==='85','methaemoglobin near 85');
await p.click('[data-t=lab]');ok(await txt(p,'#nS')==='99'&&await num(p,'#nC')===36,'before apnoea');await set(p,'min',2);ok(await txt(p,'#nS')==='99'&&await num(p,'#nC')===0,'preoxygenated at 2 min: CO2 flat, SpO2 99');
await p.click('[data-v=obese]');await set(p,'min',2.7);ok(await txt(p,'#nS')==='90','obese at 2.7 min: 90%');await p.screenshot({path:D+'/3.png',fullPage:true});
await set(p,'pao',60);ok(await num(p,'#r-sp')===91,'PaO2 60 gives about 91%');await set(p,'pao',27);ok(await num(p,'#r-sp')===50,'P50 near 27');await p.click('[data-v=r]');ok(await num(p,'#r-sp')<45,'right shift lowers saturation');
await p.click('[data-t=case]');for(let i=0;i<6;i++){if(i===0)await p.click('[data-i="1"]');await p.click('[data-i="0"]');if(i===4)await p.screenshot({path:D+'/4.png'});await p.click('#next')}
ok((await txt(p,'main h2')).startsWith('5 of 6'),'case score');
await p.evaluate(()=>{const e=JSON.parse(localStorage['day4-errors']);e.c1.due='2020-01-01';localStorage['day4-errors']=JSON.stringify(e)});
await p.reload();await p.click('[data-t=book]');await p.click('[data-i="0"]');await p.click('#next');ok((await txt(p,'main')).includes('Next review'),'notebook review reschedules');
p=await mk(390,844,{colorScheme:'dark',reducedMotion:'reduce'});await p.click('#lang');for(const t of['learn','lab','case','book']){await p.click(`[data-t=${t}]`);await p.waitForTimeout(150);ok(await p.evaluate(()=>document.documentElement.scrollWidth)<=390,'Arabic phone width: '+t);if(t!=='book')await p.screenshot({path:D+`/m-${t}.png`,fullPage:true})}
ok(!errs.length,'no page errors '+errs);await b.close()})().catch(e=>{console.error('FAIL',e.message);process.exit(1)})
