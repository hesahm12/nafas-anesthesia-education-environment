// node tests/check_day7.js [output folder] [live|learn|case|phone]
const {chromium}=require('playwright');(async()=>{
// A local server, because browsers block pixel checks on pictures opened from file://.
const path=require('path'),fs=require('fs'),root=path.join(__dirname,'../day7-simulator'),srv=require('http').createServer((q,r)=>{const f=path.join(root,q.url==='/'?'index.html':path.normalize(q.url));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'Content-Type':f.endsWith('.jpg')?'image/jpeg':'text/html; charset=utf-8'});r.end(e?'':d)})});await new Promise(r=>srv.listen(0,'127.0.0.1',r));
const b=await chromium.launch(),u=`http://127.0.0.1:${srv.address().port}/`,D=process.argv[2]||require('os').tmpdir(),errs=[];
const ok=(c,m)=>{if(!c)throw Error(m);console.log('ok',m)};
const mk=async(w,h,o,init)=>{const p=await(await b.newContext({viewport:{width:w,height:h},...o})).newPage();p.setDefaultTimeout(20000);if(init)await p.addInitScript(init);p.on('pageerror',e=>errs.push(e.message));await p.goto(u,{waitUntil:'domcontentloaded'});await p.waitForTimeout(2500);return p};
const set=(p,id,v)=>p.$eval('#'+id,(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},v),txt=(p,s)=>p.$eval(s,e=>e.textContent),num=async(p,s)=>parseFloat(await txt(p,s)),say=p=>txt(p,'#r-say');
const px=(p,s,x,y,w=20,h=20)=>p.$eval(s,(c,[x,y,w,h])=>{const d=c.getContext('2d').getImageData(x,y,w,h).data;let a=[0,0,0,0];for(let i=0;i<d.length;i+=4)for(let k=0;k<4;k++)a[k]+=d[i+k]/(w*h);return a.map(Math.round)},[x,y,w,h]);
const shot=async(p,n)=>{await p.waitForTimeout(3000);await p.screenshot({path:`${D}/${n}.png`})};
const part=process.argv[3]||'all',on=x=>part==='all'||part===x,wide={colorScheme:'light'};let p;
if(on('live')){p=await mk(1300,1000,wide);
ok((await say(p)).startsWith('Blocked')&&await num(p,'#r-vt')===0,'flat head is blocked');await shot(p,'1');
await set(p,'tilt',22);await set(p,'jaw',.9);const v=await num(p,'#r-vt');ok(v>=420&&v<=560&&(await say(p)).startsWith('Goal'),'tilt and jaw lift reach the goal '+v);await shot(p,'2');
ok((await px(p,'#fx',0,0,960,720))[3]>=0&&(await px(p,'#mon',14,40,560,100))[0]>8,'CO2 wave is drawn');
await set(p,'p',32);ok((await say(p)).includes('stomach'),'high pressure warns');await p.waitForTimeout(6500);ok(await num(p,'#r-gas')>100,'stomach fills');await shot(p,'3');
await p.click('[data-v=beard]');await set(p,'p',15);ok((await say(p)).startsWith('Leak')&&await num(p,'#r-gas')===0,'beard leaks, stomach reset');await p.click('[data-k=grip][data-v="2"]');ok((await say(p)).startsWith('Goal'),'two hands fix the leak');
await p.click('[data-v=obese]');await set(p,'jaw',0);await set(p,'tilt',10);await p.click('[data-k=grip][data-v="1"]');ok(await num(p,'#r-vt')===0,'obese patient blocks');await set(p,'p',0);await p.waitForTimeout(14000);ok(await num(p,'#r-sp')<92,'SpO2 falls late without breaths');
await p.click('[data-k=opa]');ok((await txt(p,'[data-k=opa]')).startsWith('Remove'),'oral airway button');await p.click('[data-k=cut]');await shot(p,'4');await p.click('#run');ok(await txt(p,'#run')==='Play','pause');await p.click('#run');
}
if(on('learn')){p=await mk(1300,1000,wide);await p.click('[data-t=learn]');for(let i=0;i<8;i++){await p.waitForTimeout(3200);await(await p.$('.cols')).screenshot({path:D+`/k${i}.png`});await p.click('#next')}ok((await txt(p,'h2')).startsWith('Position'),'eight steps loop');
await p.click('[data-t=num]');ok((await p.$$('.evb')).length===12,'six results');await p.screenshot({path:D+'/n.png',fullPage:true});
}
if(on('case')){p=await mk(1300,1000,wide);await p.click('[data-t=case]');for(let i=0;i<6;i++){await shot(p,'c'+i);if(i===0)await p.click('[data-i="1"]');await p.click('[data-i="0"]');await shot(p,'d'+i);await p.click('#next')}
ok((await txt(p,'main h2')).startsWith('5 of 6'),'case score');
await p.evaluate(()=>{const e=JSON.parse(localStorage['day7-errors']);e.c1.due='2020-01-01';localStorage['day7-errors']=JSON.stringify(e)});
await p.reload();await p.click('[data-t=book]');await p.click('[data-i="0"]');await p.click('#next');ok((await txt(p,'main')).includes('Next review'),'notebook review reschedules');
}
if(on('phone')){p=await mk(800,900,{},()=>{const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return k==='webgl'?null:g.call(this,k,...a)}});const f=await px(p,'#cv',250,400);ok(f[0]>90&&f[3]===255,'works without 3D graphics '+f);
p=await mk(390,844,{colorScheme:'dark',reducedMotion:'reduce'});await p.click('#lang');for(const t of['live','learn','num','case','book']){await p.click(`[data-t=${t}]`);await p.waitForTimeout(3000);ok(await p.evaluate(()=>document.documentElement.scrollWidth)<=390,'Arabic phone width: '+t);if(t!=='book')await p.screenshot({path:D+`/m-${t}.png`,fullPage:true})}
}
ok(!errs.length,'no page errors '+errs);await b.close();srv.close()})().catch(e=>{console.error('FAIL',e.message);process.exit(1)})
