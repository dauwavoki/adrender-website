// Draws single frames of the ad to JPGs, without a graphics card (slow: 2 to 6 seconds a frame).
//   node frames.mjs <desktop|phone> <scale 0.5 or 1> <out folder> <second> [second ...]      SAFE=1 in front shows what TikTok and Reels cover (phone)
import { createRequire } from 'module'; const SITE=new URL('../../../../',import.meta.url).pathname, require=createRequire(SITE);
const { chromium } = require('playwright'); import fs from 'fs'; import http from 'http'; import path from 'path';
const [view,scale,out,...times]=process.argv.slice(2);
const root=SITE+'public', chrome=process.env.CHROME||'/usr/bin/google-chrome'; const mt={'.html':'text/html','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg'};
const srv=http.createServer((q,s)=>{ let f=path.join(root,decodeURIComponent(q.url.split('?')[0])); if(f.endsWith('/'))f+='index.html'; fs.readFile(f,(e,d)=>{ if(e){s.writeHead(404);s.end();return;} s.writeHead(200,{'content-type':mt[path.extname(f)]||'application/octet-stream'}); s.end(d);}); }).listen(0); const port=srv.address().port;
const b = await chromium.launch({ executablePath:chrome, args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: view==='phone'?{width:540,height:960}:{width:960,height:540} });
p.on('pageerror',e=>console.log('ERR',e.message)); p.on('console',m=>{ if(['error','warning'].includes(m.type())&&!/GPU stall|swiftshader/i.test(m.text())) console.log(m.type(),m.text().slice(0,900)); });
await p.goto(`http://127.0.0.1:${port}/ads/orbit/?view=${view}&t=${times[0]}&scale=${scale}${process.env.SAFE?'&safe=1':''}`); await p.evaluate(()=>window.ready);
fs.mkdirSync(out,{recursive:true});
for(const t of times){ const s=Date.now(); await p.evaluate(t=>window.renderAt(t),+t); const d=await p.evaluate(()=>document.getElementById('c').toDataURL('image/jpeg',.88)); fs.writeFileSync(`${out}/${view}-${(+t).toFixed(2).padStart(5,'0')}.jpg`,Buffer.from(d.split(',')[1],'base64')); if(process.env.V) console.log(t,Date.now()-s,'ms'); }
await b.close(); srv.close();
