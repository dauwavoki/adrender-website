import { chromium } from 'playwright';
const [slug, view, ...times] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: view === 'phone' ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 } });
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' || m.type()==='warning') errs.push(m.text()); });
await p.goto(`http://127.0.0.1:8765/ads/${slug}/?view=${view}&t=0`); await p.evaluate(() => window.ready);
for (const t of times) {
  await p.evaluate(t => window.renderAt(t), parseFloat(t));
  const data = await p.evaluate(() => document.getElementById('c').toDataURL('image/jpeg', 0.85));
  (await import('fs')).writeFileSync(`${process.env.LOOK || '/tmp'}/${slug}-${t}.jpg`, Buffer.from(data.split(',')[1], 'base64'));
}
console.log(errs.join('\n') || 'no errors'); await b.close();
