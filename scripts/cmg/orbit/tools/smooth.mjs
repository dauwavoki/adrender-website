// How smooth is the camera? Prints the biggest sudden change of the picture's movement, for both views.
//   node smooth.mjs        good: "max" under about 8. The first, jumpy version had 100 to 109.
import { createRequire } from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path';
const SITE = new URL('../../../../', import.meta.url).pathname, { chromium } = createRequire(SITE)('playwright'), root = SITE + 'public', mt = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const srv = http.createServer((q, s) => { let f = path.join(root, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith('/')) f += 'index.html'; fs.readFile(f, (e, d) => { s.writeHead(e ? 404 : 200, { 'content-type': mt[path.extname(f)] || 'application/octet-stream' }); s.end(d); }); }).listen(0);
const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (const view of ['desktop', 'phone']) {
  const p = await b.newPage(); await p.goto(`http://127.0.0.1:${srv.address().port}/ads/orbit/?view=${view}&t=0&scale=0.25`); await p.evaluate(() => window.ready);
  console.log(view.padEnd(8), await p.evaluate(() => { const { camera, cuts } = window.ORBIT, W = window.AD.W, acc = [], v = []; let worst = [0, 0];
    for (let i = 2; i < window.TOTAL * 60 - 3; i++) { const t = i / 60; if (cuts.some(c => Math.abs(c - t) < 0.05)) continue; const o = camera(t), a = camera(t - 1 / 60), c = camera(t + 1 / 60), k = W / o.w, m = [(a.u - o.u) * k, (a.v - o.v) * k], n = [(c.u - o.u) * k, (c.v - o.v) * k]; const z = Math.abs(Math.log(a.w * c.w / o.w / o.w)) * W / 2, x = Math.hypot(m[0] + n[0], m[1] + n[1]) + z / 2; acc.push(x); v.push(Math.hypot(n[0] - m[0], n[1] - m[1]) / 2); if (x > worst[0]) worst = [x, t]; }
    const q = (x, k) => +[...x].sort((a, b) => a - b)[Math.floor((x.length - 1) * k)].toFixed(1); return `sudden change (px per frame): 95% under ${q(acc, 0.95)}, max ${q(acc, 1)} at ${worst[1].toFixed(2)} s | speed: 95% under ${q(v, 0.95)}, max ${q(v, 1)}`; }));
}
await b.close(); srv.close();
