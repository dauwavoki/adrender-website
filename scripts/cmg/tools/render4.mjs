import { chromium } from 'playwright';
import { spawn } from 'child_process';
import fs from 'fs';
const [slug, out] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 540, height: 960 } });
await p.goto(`http://127.0.0.1:4173/ads/${slug}/index.html?view=phone&t=0`); await p.evaluate(() => window.ready);
await p.waitForTimeout(3000);
const TOTAL = await p.evaluate(() => window.TOTAL), N = Math.round(TOTAL * 30);
const [v0, v1] = await p.evaluate(() => [T[8], T[9]]);
const tmp = out.replace(/\.mp4$/, '.part.mp4');
const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', '30', tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
for (let i = 0; i < N; i++) {
  const t = i / 30;
  if (t >= v0 - 0.05 && t < v1) {   // video clips: let the seek land, then draw again
    await p.evaluate(t => window.renderAt(t), t);
    await p.evaluate(() => Promise.race([Promise.all(VID.map(v => v.seeking ? new Promise(r => v.addEventListener('seeked', r, { once: true })) : 0)), new Promise(r => setTimeout(r, 1500))]));
  }
  const d = await p.evaluate(t => { window.renderAt(t); return document.getElementById('c').toDataURL('image/jpeg', 0.92); }, t);
  if (!ff.stdin.write(Buffer.from(d.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
}
ff.stdin.end(); await new Promise((r, j) => ff.on('close', c => c === 0 ? r() : j(c)));
fs.renameSync(tmp, out); console.log('done', N); await b.close();
