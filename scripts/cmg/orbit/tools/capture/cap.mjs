import { createRequire } from 'module'; const SITE=new URL('../../../../../',import.meta.url).pathname, WORK=(process.env.ORBIT_WORK||'/tmp/orbit-work')+'/', require=createRequire(SITE);
const { chromium } = require('playwright'); import fs from 'fs';
const OUT=WORK+'ui/'; fs.mkdirSync(OUT,{recursive:true});
const b = await chromium.launch({ executablePath:process.env.CHROME||'/usr/bin/google-chrome', args:['--no-sandbox'] });
const meta={};
async function page(h,dpr,css){
  const p = await b.newPage({ viewport:{width:1440,height:h}, deviceScaleFactor:dpr });
  p.on('pageerror',e=>console.log('ERR',e.message));
  await p.addInitScript(()=>{ window.__cnt=[63,9,9]; });
  await p.goto('http://127.0.0.1:5199/cap.html'); await p.waitForFunction(()=>window.set);
  await p.addStyleTag({content:`*{animation-duration:0s!important;animation-delay:0s!important;transition:none!important} body,html,.sc,.sc-v2,.sc-window,.sc-app,.sc-viewport,.sc-scroller,.scv2-swap{background:transparent!important;box-shadow:none!important;border-radius:0!important;border-color:transparent!important} .sc-window,.sc-app{height:${h}px!important;--sc-h:${h}px!important} .scv2-mx{visibility:hidden} .cockpit-stack{visibility:hidden} .sc-help-rail{ } `+css});
  await p.waitForTimeout(500);
  return p;
}
const set=(p,s)=>p.evaluate(s=>window.set(eval('('+s+')')),s).then(()=>p.waitForTimeout(350));
const box=(p,sel)=>p.evaluate(sel=>[...document.querySelectorAll(sel)].map(e=>{const r=e.getBoundingClientRect();return [e.dataset.sc||'',+r.x.toFixed(2),+r.y.toFixed(2),+r.width.toFixed(2),+r.height.toFixed(2)]}),sel);
const shot=(p,name,clip)=>p.screenshot({path:OUT+name+'.png',omitBackground:true,clip:clip&&{x:clip[0],y:clip[1],width:clip[2],height:clip[3]}});

const what=process.argv[2]||'all';
if(what==='all'||what==='browse'){
  const p=await page(3560,3,'.sc-dock{display:none!important} .sc-tpl-media .sc-cover,.sc-tpl-media img{visibility:hidden!important} .sc-tpl-media{background:transparent!important}');
  await set(p,"{screen:'browse',route:'browse',cockpitOpen:false}");
  meta.cards=await box(p,'.scv2-tpl'); meta.media=await box(p,'.sc-tpl-media');
  meta.pagebg=await p.evaluate(()=>getComputedStyle(document.querySelector('.sc-v2')).getPropertyValue('--bg-page'));
  await shot(p,'br_head',[0,0,1440,170]);
  await shot(p,'br_grid',[0,0,1440,3560]);
  await set(p,"{hover:'i3'}"); meta.use0=await box(p,"[data-sc='sc-use-i3'],[data-sc='sc-save-i3'],[data-sc='sc-track-i3']");
  const c=meta.cards[2]; await shot(p,'br_hover0',[c[1]-20,c[2]-20,c[3]+40,c[4]+40]);
  await set(p,"{hover:'i3',templates:{image:1,video:0}}"); meta.use1=await box(p,"[data-sc='sc-use-i3'],[data-sc='sc-save-i3'],[data-sc='sc-track-i3']"); await shot(p,'br_hover1',[c[1]-20,c[2]-20,c[3]+40,c[4]+40]);
  await p.close();
}
if(what==='all'||what==='cock'){
  const p=await page(900,3,'.sc-viewport{display:none!important}');
  const st={
   P0:"{cockpitOpen:true,brand:false,product:false,pills:0,sizes:1,templates:{image:0,video:0},x:{skill:'playground',peek:null},pop:null}",
   P1:"{templates:{image:9,video:0}}",
   PM:"{pop:'skills'}", PK:"{x:{peek:'clone'}}",
   C0:"{pop:null,x:{skill:'clone',peek:null}}",
   CB:"{pop:'brand'}", C1:"{pop:null,brand:true}", CP:"{pop:'product'}", C2:"{pop:null,product:true}",
   C3:"{pills:1}",C4:"{pills:2}",C5:"{pills:3}",C6:"{pills:4}",C7:"{pills:5}",
   CR:"{busy:true}", CQ:"{busy:false,lib:{image:{rendering:9,ready:0,seen:false},video:{rendering:0,ready:0,seen:true}}}",
   CY:"{lib:{image:{rendering:0,ready:9,seen:false},video:{rendering:0,ready:0,seen:true}}}"};
  meta.ck={};
  for(const [k,s] of Object.entries(st)){ await set(p,s); await p.mouse.move(5,5); await shot(p,'ck_'+k,[0,420,1440,480]);
    meta.ck[k]=[...(await box(p,"[data-sc='sc-skills'],[data-sc='sc-render'],[data-sc='sc-brand-switch'],[data-sc='sc-product-switch'],[data-sc='sc-brand-row'],[data-sc='sc-product-row'],[data-sc='sc-skill-clone'],[data-sc='sc-stack'],[data-sc='sc-add-tile'],[data-sc='sc-flap-library'],[data-sc='sc-settings']"))];
    const mx=await p.evaluate(()=>[...document.querySelectorAll('.scv2-mx')].map(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return {t:e.innerText,x:r.x,y:r.y,w:r.width,h:r.height,font:c.fontWeight+' '+c.fontSize,lh:c.lineHeight,color:c.color,ls:c.letterSpacing}})); meta.ck[k].push(['mx',mx]); }
  await set(p,"{cockpitOpen:false,x:{skill:'clone',peek:null},lib:{image:{rendering:0,ready:0,seen:true},video:{rendering:0,ready:0,seen:true}}}"); await shot(p,'ck_closed',[0,800,1440,100]);
  await p.close();
}
if(what==='all'||what==='lib'){
  const p=await page(900,3,'.sc-dock{display:none!important} .sc-sv-media img,.sc-sv-media .sc-cover{visibility:hidden!important} .sc-sv-media{background:transparent!important}');
  const heads={Y6a:[72,6,0,'ready'],Y6b:[78,6,0,'ready'],Y6c:[84,6,0,'ready'],R9:[63,0,9,'rendering'],Y9:[63,9,0,'ready'],Y15:[63,15,0,'ready'],Y21:[63,21,0,'ready'],Y27:[63,27,0,'ready'],L1:[142,0,0,'library'],L2:[238,0,0,'library'],L3:[326,0,0,'library'],L4:[412,0,0,'library']};
  for(const [k,v] of Object.entries(heads)){ await p.evaluate(v=>{window.__cnt=v},v); await set(p,`{screen:'adslib',route:'library',cockpitOpen:false,lt:{tab:'${v[3]}',cols:5,starred:${Math.random()>2}},hover:'${k}'}`); await shot(p,'lb_head_'+k,[0,0,1440,122]);
   if(k==='R9'){ meta.rend=await box(p,'.scv2-busy-card'); const c=meta.rend[0]; await shot(p,'lb_rend',[c[1]-2,c[2]-2,c[3]+4,c[4]+4]); meta.spin=await box(p,'.scv2-busy-card .sc-spin'); }
   if(k==='Y9'){ meta.lib=await box(p,'.sc-sv-card'); meta.libm=await box(p,'.sc-sv-media'); }
   meta['tabs_'+k]=await box(p,"[data-sc^='sc-lb-tab-']"); }
  await p.close();
  const q=await page(8200,3,'.sc-dock{display:none!important} .sc-sv-media img,.sc-sv-media .sc-cover{visibility:hidden!important} .sc-sv-media{background:transparent!important}');
  await q.evaluate(()=>{window.__cnt=[63,0,0]}); await set(q,"{screen:'adslib',route:'library',cockpitOpen:false,lt:{tab:'library',cols:5}}");
  // one footer per product, taken from the library tab (index = id), plus the ready look from the ready tab
  const info=await q.evaluate(()=>[...document.querySelectorAll('.sc-sv-card')].map(e=>({id:e.dataset.sc,t:e.querySelector('.scv2-card-title').innerText,r:(r=>[r.x,r.y,r.width,r.height])(e.getBoundingClientRect())})));
  const seen={}; for(const c of info){ if(seen[c.t]) continue; seen[c.t]=c; }
  meta.libcards=info.map(c=>[c.id,c.t]); meta.foots={};
  for(const [t,c] of Object.entries(seen)){ const n='lb_card_'+t.replace(/\W/g,''); meta.foots[t]=n; await q.screenshot({path:OUT+n+'.png',omitBackground:true,clip:{x:c.r[0]-2,y:c.r[1]-2,width:c.r[2]+4,height:c.r[3]+4}}); }
  await set(q,"{lt:{tab:'ready',cols:5}}"); const rc=(await box(q,'.sc-sv-card'))[0]; meta.readycard=rc; await shot(q,'lb_card_ready',[rc[1]-2,rc[2]-2,rc[3]+4,rc[4]+4]);
  await q.close();
}
if(what==='all'||what==='detail'){
  const p=await page(900,2,'.sc-dock{display:none!important}');
  await set(p,"{screen:'browse',route:'browse',cockpitOpen:false,bt:{detail:'i2'}}"); 
  meta.det1=await p.evaluate(()=>[...document.querySelectorAll('img')].filter(i=>i.getBoundingClientRect().height>700).map(i=>{const r=i.getBoundingClientRect();return [r.x,r.y,r.width,r.height,i.src]}));
  await shot(p,'det_tpl',[0,0,1440,900]);
  await set(p,"{bt:{detail:null},screen:'adslib',route:'library',lt:{tab:'library',cols:5,detail:'a1'}}"); 
  meta.det2=await p.evaluate(()=>[...document.querySelectorAll('img')].filter(i=>i.getBoundingClientRect().height>700).map(i=>{const r=i.getBoundingClientRect();return [r.x,r.y,r.width,r.height,i.src]}));
  await shot(p,'det_ad',[0,0,1440,900]);
  await p.close();
}
const mf=OUT+'meta.json'; const old=fs.existsSync(mf)?JSON.parse(fs.readFileSync(mf)):{}; fs.writeFileSync(mf,JSON.stringify({...old,...meta},null,0));
await b.close();
