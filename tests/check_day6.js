// node tests/check_day6.js [output folder]
const {chromium}=require('playwright');(async()=>{
// A local server, because browsers block pixel checks on pictures opened from file://.
const path=require('path'),fs=require('fs'),root=path.join(__dirname,'../day6-simulator'),srv=require('http').createServer((q,r)=>{const f=path.join(root,q.url==='/'?'index.html':path.normalize(q.url));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'Content-Type':f.endsWith('.jpg')?'image/jpeg':'text/html; charset=utf-8'});r.end(e?'':d)})});await new Promise(r=>srv.listen(0,'127.0.0.1',r));
const b=await chromium.launch(),u=`http://127.0.0.1:${srv.address().port}/`,D=process.argv[2]||require('os').tmpdir(),errs=[];
const ok=(c,m)=>{if(!c)throw Error(m);console.log('ok',m)};
const mk=async(w,h,o,init)=>{const p=await(await b.newContext({viewport:{width:w,height:h},...o})).newPage();p.setDefaultTimeout(15000);if(init)await p.addInitScript(init);p.on('pageerror',e=>errs.push(e.message));await p.goto(u,{waitUntil:'domcontentloaded'});await p.waitForTimeout(1500);return p};
const set=(p,id,v)=>p.$eval('#'+id,(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},v),txt=(p,s)=>p.$eval(s,e=>e.textContent),num=async(p,s)=>parseFloat(await txt(p,s));
// Average red, green and blue in a box of the drawn model.
const px=(p,x,y)=>p.$eval('#cv',(c,[x,y])=>{const d=c.getContext('2d').getImageData(x,y,20,20).data;let a=[0,0,0];for(let i=0;i<d.length;i+=4)for(let k=0;k<3;k++)a[k]+=d[i+k]/400;return a.map(Math.round)},[x,y]);
let p=await mk(1300,1000,{colorScheme:'light'});await p.screenshot({path:D+'/1.png'});
const throat=await px(p,420,400);ok(throat[0]>1.6*throat[1],'throat is visible in class I '+throat);
await set(p,'cls',4);await p.waitForTimeout(1500);const tongue=await px(p,420,400);ok(Math.abs(tongue[1]-throat[1])>40,'tongue hides the throat in class IV '+tongue);ok((await txt(p,'#r-cls')).startsWith('Class IV')&&!(await txt(p,'#ov')).includes('Uvula'),'class IV text and names');
await set(p,'gap',2);ok((await txt(p,'#r-cls')).includes('under 3 cm'),'small opening warning');await p.waitForTimeout(1200);await p.screenshot({path:D+'/gap.png'});
await p.mouse.move(250,420);await p.waitForTimeout(1200);
await p.click('[data-k=quiz][data-v="1"]');await p.waitForTimeout(500);for(let i=0;i<3;i++){await p.click(`[data-m="${i+1}"]`);await p.click('#again')}ok(/of 3$/.test(await txt(p,'#qn')),'quiz counts');
await p.click('[data-t=learn]');for(let i=0;i<8;i++){await p.waitForTimeout(1000);await(await p.$('.cols')).screenshot({path:D+`/k${i}.png`});await p.click('#next')}ok((await txt(p,'h2')).startsWith('Ask'),'eight checks loop');
await p.click('[data-t=lab]');ok((await txt(p,'#r-ts')).includes('not fully extended'),'half-extended neck warning');await set(p,'ext',32);const n=await num(p,'#r-tmd');ok(n>6.5&&n<8,'normal distance '+n);await set(p,'chin',-2.6);ok(await num(p,'#r-tmd')<6,'small jaw is short');await p.waitForTimeout(1500);
ok(await num(p,'#r-miss')===16&&await num(p,'#r-false')===76,'lip bite numbers');await p.click('[data-v=gap]');ok(await num(p,'#r-miss')===39,'mouth opening misses 39 of 50');await p.waitForTimeout(1200);await p.screenshot({path:D+'/3.png',fullPage:true});
await p.click('[data-t=case]');for(let i=0;i<6;i++){await p.waitForTimeout(1000);if(i===0)await p.click('[data-i="1"]');await p.click('[data-i="0"]');await p.waitForTimeout(900);await p.screenshot({path:D+`/c${i}.png`});await p.click('#next')}
ok((await txt(p,'main h2')).startsWith('5 of 6'),'case score');
await p.evaluate(()=>{const e=JSON.parse(localStorage['day6-errors']);e.c1.due='2020-01-01';localStorage['day6-errors']=JSON.stringify(e)});
await p.reload();await p.click('[data-t=book]');await p.click('[data-i="0"]');await p.click('#next');ok((await txt(p,'main')).includes('Next review'),'notebook review reschedules');
p=await mk(800,900,{},()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return k==='webgl'?null:g.call(this,k,...a)}});const f=await px(p,420,400);ok(f[0]>1.6*f[1],'works without 3D graphics');await p.screenshot({path:D+'/nogl.png'});
p=await mk(390,844,{colorScheme:'dark'});await p.click('#lang');for(const t of['look','learn','lab','case','book']){await p.click(`[data-t=${t}]`);await p.waitForTimeout(1300);ok(await p.evaluate(()=>document.documentElement.scrollWidth)<=390,'Arabic phone width: '+t);if(t!=='book')await p.screenshot({path:D+`/m-${t}.png`,fullPage:true})}
ok(!errs.length,'no page errors '+errs);await b.close();srv.close()})().catch(e=>{console.error('FAIL',e.message);process.exit(1)})
