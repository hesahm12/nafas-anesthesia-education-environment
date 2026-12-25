const {chromium}=require('playwright');(async()=>{
const b=await chromium.launch(),u=require('url').pathToFileURL(require('path').join(__dirname,'../day1-simulator/'+(process.argv[3]||'index.html'))).href,D=process.argv[2]||require('os').tmpdir(),errs=[];
const mk=async(w,h,cs)=>{const p=await(await b.newContext({viewport:{width:w,height:h},colorScheme:cs})).newPage();p.setDefaultTimeout(5000);p.on('pageerror',e=>errs.push(e.message));await p.goto(u,{waitUntil:'domcontentloaded'});await p.waitForTimeout(800);return p};
let p=await mk(1200,850,'light');await p.screenshot({path:D+'/a.png'});
await p.click('[data-t=fault]');
for(let f=0;f<5;f++){await p.click(`[data-f="${f}"]`);while(await p.$('#ask')){if(f===0)await p.click('[data-i="1"]');await p.click('[data-i="0"]');await p.click('#next')}await p.click('#next')}
console.log('notebook after faults',Object.keys(await p.evaluate(()=>JSON.parse(localStorage['day1-errors']))));
await p.click('[data-t=pic]');const ans=['ambu','cyl','pipe','circuit','lime','apl'];
for(let i=0;i<6;i++){if(i===0){await p.click('[data-p=bag] .b');if(await p.$('#next'))throw Error('wrong part accepted')}
 await p.focus(`[data-p=${ans[i]}]`);await p.keyboard.press('Enter');await p.waitForFunction(()=>document.querySelector('.shot')?.naturalWidth>0);await p.locator('main').screenshot({path:`${D}/pic${i+1}.png`});await p.click('#next')}
const pic=await p.innerText('#panel h2'),v=await p.evaluate(()=>Object.keys(JSON.parse(localStorage['day1-errors'])).filter(k=>k[0]==='v'));
console.log('pictures',pic,v);if(!pic.startsWith('5 ')||v.join()!=='v1')throw Error('picture lesson result');
await p.click('[data-t=find]');for(let i=0;i<16;i++){await p.click('[data-p=ambu]');await p.click('#next')}
console.log('recognition',await p.innerText('#panel h2'));
await p.click('[data-t=check]');for(const c of await p.$$('input'))await c.check();console.log(await p.innerText('#cnt'));
await p.evaluate(()=>{const e=JSON.parse(localStorage['day1-errors']);for(const k in e)e[k].due='2020-01-01';localStorage['day1-errors']=JSON.stringify(e)});
await p.reload({waitUntil:'domcontentloaded'});await p.click('[data-t=book]');await p.click('[data-i="0"]');
console.log('review:',(await p.innerText('#say')).slice(-60),'|',await p.innerText('[data-t=book]'));
p=await mk(390,844,'dark');await p.click('[data-t=fault]');await p.click('[data-f="3"]');await p.waitForTimeout(200);
console.log('scrollWidth at 390:',await p.evaluate(()=>document.documentElement.scrollWidth));
await p.screenshot({path:D+'/b.png',fullPage:true});
await p.waitForTimeout(100);await p.click('[data-t=pic]');await p.screenshot({path:D+'/c.png',fullPage:true});await p.click('[data-p=ambu]');await p.screenshot({path:D+'/d.png',fullPage:true});
const sw=await p.evaluate(()=>document.documentElement.scrollWidth);console.log('pictures scrollWidth at 390:',sw);if(sw>390)throw Error('overflow');
console.log('page errors',errs);if(errs.length)throw Error('page errors');await b.close()})().catch(e=>{console.error(e.message);process.exit(1)})
