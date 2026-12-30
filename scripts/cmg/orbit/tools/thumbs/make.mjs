// YouTube thumbnails from the ad's own 3D scene: desktop 1920 x 1080 and phone (Shorts) 1080 x 1920.
//   ORBIT_TOOLS=<folder with three + esbuild> node make.mjs <out folder>
// LOOKS = where the camera stands (u, v = the point on the app screen it looks at, w = how much of it fits across) and the second t of the ad.
// Words, ads and positions are in thumb.html. The live ad is not touched: this builds its own copy without captions.
import { createRequire } from 'module'; import { execFileSync } from 'child_process'; import fs from 'fs'; import http from 'http'; import os from 'os'; import path from 'path';
const LOOKS = [
  { v: 'd', view: 'desktop', size: [1920, 1080], t: 32.05, look: { u: 20, v: 95, w: 3300, yaw: -4, pitch: 2, roll: -1.5, f: 0 } },
  { v: 'p', view: 'phone', size: [1080, 1920], t: 32.05, look: { u: 720, v: -470, w: 1720, yaw: -5, pitch: 1, roll: -2, f: 0, noblob: true } },
];
const HERE = new URL('.', import.meta.url).pathname, SITE = path.resolve(HERE, '../../../../..') + '/', TOOLS = process.env.ORBIT_TOOLS || '/tmp/orbit-tools', out = path.resolve(process.argv[2] || '.'), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'thumb-'));
fs.mkdirSync(out, { recursive: true }); fs.cpSync(path.resolve(HERE, '../../src'), tmp + '/src', { recursive: true });
let s = fs.readFileSync(tmp + '/src/main.js', 'utf8'); const swap = (a, b) => { if (s.split(a).length !== 2) throw new Error('main.js changed, not found: ' + a); s = s.replace(a, () => b); };
swap('function camera(t) { const c = pathAt(t);', 'function camera(t) { if (window.LOOK) return { ...window.LOOK }; const c = pathAt(t);');
swap('const bt = t - T.space;', 'const bt = window.LOOK && window.LOOK.noblob ? -40 : t - T.space;');
s = s.replace(/function overlay\(t\) \{.*\n/, () => 'function overlay() {}\n'); fs.writeFileSync(tmp + '/src/main.js', s);
execFileSync(TOOLS + '/node_modules/.bin/esbuild', [tmp + '/src/main.js', '--bundle', '--minify', '--format=iife', '--target=es2022', '--outfile=' + tmp + '/orbit.js', '--log-level=error'], { env: { ...process.env, NODE_PATH: TOOLS + '/node_modules' }, stdio: 'inherit' });
const { chromium } = createRequire(SITE)('playwright'), mt = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); let f = u === '/ads/orbit/orbit.js' ? tmp + '/orbit.js' : u === '/thumb.html' ? HERE + 'thumb.html' : u.startsWith('/bg-') ? tmp + u : SITE + 'public' + u; if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': mt[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(0), base = `http://127.0.0.1:${srv.address().port}`;
const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (const j of LOOKS) {
  const p = await b.newPage(); await p.goto(`${base}/ads/orbit/?view=${j.view}&t=1&scale=1`); await p.evaluate(() => window.ready);
  const d = await p.evaluate(j => { window.LOOK = j.look; window.renderAt(j.t + 0.01); window.renderAt(j.t); return document.getElementById('c').toDataURL('image/png'); }, j); fs.writeFileSync(`${tmp}/bg-${j.v}.png`, Buffer.from(d.split(',')[1], 'base64')); await p.close();
  const q = await b.newPage({ viewport: { width: j.size[0], height: j.size[1] } }); await q.goto(`${base}/thumb.html?v=${j.v}`, { waitUntil: 'networkidle' }); await q.evaluate(() => document.fonts.ready); await q.waitForTimeout(300); const file = `${out}/thumbnail-${j.view}.jpg`; await q.screenshot({ path: file, type: 'jpeg', quality: 93 }); console.log(file, Math.round(fs.statSync(file).size / 1024) + ' KB'); await q.close();
}
await b.close(); srv.close(); fs.rmSync(tmp, { recursive: true });
