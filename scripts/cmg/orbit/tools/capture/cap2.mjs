import { createRequire } from 'module'; const SITE=new URL('../../../../../',import.meta.url).pathname, WORK=(process.env.ORBIT_WORK||'/tmp/orbit-work')+'/', require=createRequire(SITE);
const { chromium } = require('playwright'); import fs from 'fs';
const OUT=WORK+'ui/'; const b = await chromium.launch({ executablePath:process.env.CHROME||'/usr/bin/google-chrome', args:['--no-sandbox'] });
const m=JSON.parse(fs.readFileSync(OUT+'meta.json'));
const p = await b.newPage({ viewport:{width:1440,height:3560}, deviceScaleFactor:3 });
await p.addInitScript(()=>{ window.__cnt=[63,9,9]; });
await p.goto('http://127.0.0.1:5199/cap.html'); await p.waitForFunction(()=>window.set);
await p.addStyleTag({content:`*{animation-duration:0s!important;transition:none!important} body,html,.sc,.sc-v2,.sc-window,.sc-app,.sc-viewport,.sc-scroller,.scv2-swap,.scv2-tpl,.sc-tpl-media,.sc-sv-card,.sc-sv-media{background:transparent!important;box-shadow:none!important;border-color:transparent!important} .sc-window,.sc-app{height:3560px!important;--sc-h:3560px!important} .sc-dock,.scv2-tpl-foot,.scv2-card-foot{display:none!important} .sc-tpl-media img,.sc-sv-media img,.sc-cover{visibility:hidden!important}`});
const set=(s)=>p.evaluate(s=>window.set(eval('('+s+')')),s).then(()=>p.waitForTimeout(400));
const shot=(name,clip)=>p.screenshot({path:OUT+name+'.png',omitBackground:true,clip:{x:clip[0],y:clip[1],width:clip[2],height:clip[3]}});
await set("{screen:'browse',route:'browse',cockpitOpen:false}");
const plats=await p.evaluate(()=>[...document.querySelectorAll('.scv2-platforms')].map(e=>[e.children.length,(r=>[r.x,r.y,r.width,r.height])(e.getBoundingClientRect())]));
m.plats=plats; const got={}; for(const [n,r] of plats){ if(got[n]) continue; got[n]=1; await shot('ov_plat'+n,[r[0]-1,r[1]-1,116,22]); }
for (const k of [0,1]){ await set(`{hover:'i3',templates:{image:${k},video:0}}`); const u=await p.evaluate(()=>['save','track','use'].map(k=>{const r=document.querySelector(`[data-sc='sc-${k}-i3']`).getBoundingClientRect();return [r.x,r.y,r.width,r.height]})); 
 const x0=u[0][0]-4,y0=Math.min(...u.map(a=>a[1]))-4,x1=u[2][0]+u[2][2]+4,y1=u[2][1]+u[2][3]+4; const c=await p.evaluate(()=>{const r=document.querySelector("[data-sc='sc-card-i3']").getBoundingClientRect();return [r.x,r.y]}); m['over'+k]=[x0-c[0],y0-c[1],x1-x0,y1-y0,u.map(a=>[a[0]-c[0],a[1]-c[1],a[2],a[3]])]; await shot('ov_use'+k,[x0,y0,x1-x0,y1-y0]); }
await set("{screen:'adslib',route:'library',cockpitOpen:false,hover:null,lt:{tab:'ready',cols:5}}");
const s=await p.evaluate(()=>{const r=document.querySelector('.scv2-staged').getBoundingClientRect(),c=document.querySelector('.sc-sv-card').getBoundingClientRect();return [r.x,r.y,r.width,r.height,r.x-c.x,r.y-c.y]}); m.staged=[s[4]-1,s[5]-1,s[2]+2,s[3]+2]; await shot('ov_staged',[s[0]-1,s[1]-1,s[2]+2,s[3]+2]);
fs.writeFileSync(OUT+'meta.json',JSON.stringify(m)); await b.close(); console.log(got,m.over0,m.over1,m.staged,plats.length);
