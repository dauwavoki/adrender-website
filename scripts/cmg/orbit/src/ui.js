// The AdRender app on the laptop screen, 1440 x 900, drawn on a canvas for any second t.
// Chrome (bars, cards, cockpit) = layers captured from the site's own drawn app; pictures = the ad pack sets.
import { T } from './timeline.js';
const A = window.AD, { clamp01, lerp, prog, EASE } = A, IMG = A.IMG;
const BG = '#161616', out = EASE.standard, pop = EASE.energetic;
export const ASSETS = {}; export let M = null;
const bea = ['bat', 'bpk', 'fra', 'gro', 'hai', 'las', 'mak', 'ski', 'too'];
const dir = id => '/ad-packs/' + (bea.includes(id.slice(0, 3)) ? 'beauty' : 'fashion');
export const TPL = ['jew-6', 'ski-3', 'sho-6', 'bag-4', 'wom-6', 'ski-2', 'str-5', 'bpk-4', 'men-6', 'gro-2', 'kid-3', 'ski-6', 'fra-6', 'too-5', 'bpk-2', 'bag-5', 'ski-4', 'sho-4', 'bpk-6', 'fra-5', 'wom-5', 'bpk-1', 'str-1', 'too-6', 'mak-5', 'jew-4', 'men-2', 'bat-3', 'kid-4', 'gro-4', 'ski-1', 'str-3', 'wom-1', 'hai-2', 'bag-6', 'too-3', 'act-5', 'bat-2', 'fra-2', 'str-2'];
const SERUM = ['ski-3', 'ski-2', 'bpk-4', 'ski-6', 'bpk-2', 'ski-4', 'too-5', 'bpk-6', 'bpk-1'];
const BAGS = ['bag-4', 'bag-1', 'bag-3', 'bag-6', 'bag-2', 'bag-5'], SHOES = ['sho-6', 'sho-2', 'sho-4', 'sho-5', 'sho-3', 'sho-1'], SCENT = ['fra-4', 'fra-3', 'fra-2', 'fra-1', 'fra-6', 'fra-5'];
const CLEAN = ['ski-3', 'ski-2', 'sho-6', 'ski-6', 'bpk-2', 'wom-6', 'kid-4']; // brand names on the pack painted out
export const HD = ['ski-3', 'ski-2', 'bpk-2', 'ski-6', 'tpl-ski-3']; // the full-size (2K) pictures, for the close-ups
export const gl = { pic: false };                                     // true = the 3D screen shows the close-up picture itself, at full size
/** The big picture on the screen at second t: [which one, x, y, width, height] in app pixels, or null. */
export function picAt(t) {
  if (t < T.tpl || t >= T.bags) return null; const k = t < T.mine ? 'tpl-ski-3' : t < T.crazy ? 'ski-3' : ['ski-2', 'bpk-2', 'ski-6'][Math.min(2, Math.floor((t - T.crazy) / ((T.bags - T.crazy) / 3)))];
  const i = IMG['h:' + k]; if (!i) return null; const h = 840, w = h * i.width / i.height; return [k, 520 - w / 2, 30, w, h];
}
export async function loadMeta() {
  M = await fetch('/ads/orbit/ui/meta.json').then(r => r.json());
  const u = n => { ASSETS[n] = '/ads/orbit/ui/' + n + '.webp'; };
  ['foot', 'br_head', 'ov_plat2', 'ov_plat3', 'ov_plat4', 'ov_plat5', 'ov_use0', 'ov_use1', 'ov_staged', 'ck_base', 'ck_closed', 'lb_base', 'lb_rend', 'lb_ready', 'lb_feet', 'det_tpl_panel', 'det_ad_panel', 'det_ad_l'].forEach(u);
  for (const [k, b] of Object.entries(M.ckp)) b.forEach((_, i) => u('ck_' + k + i));
  Object.keys(M.lbp).forEach(k => u('lb_' + k));
  TPL.forEach(id => { ASSETS['t:' + id] = CLEAN.includes(id) ? '/ads/orbit/t/' + id + '.webp' : dir(id) + '/templates/' + id + '.webp'; });
  [...SERUM, ...BAGS, ...SHOES, ...SCENT].forEach(id => { ASSETS['a:' + id] = dir(id) + '/ads/' + id + '.webp'; });
  HD.forEach(id => { ASSETS['h:' + id] = '/ads/orbit/hd/' + id + '.webp'; });
  mixAds(); for (let i = 0; i < 45; i++) { const id = M.ads[FL[i]]; ASSETS['a:' + id] = dir(id) + '/ads/' + id + '.webp'; } ASSETS.logoMark = '/brand/logo/adrender-logo.svg';
}
const im = (g, k, x, y, w, h) => { const i = IMG[k]; if (i) g.drawImage(i, x, y, w, h); };
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const GLOWS = ['#3db8a5', '#f08a3d', '#7b4fd4', '#d6409f', '#4f8df7', '#52ad50', '#e5a33d', '#00b8d9'];
const glowFor = id => { let n = 0; for (const c of id) n = (n * 31 + c.charCodeAt(0)) % 997; return GLOWS[n % 8]; };
function cover(g, i, x, y, w, h) { if (!i) return; const s = Math.max(w / i.width, h / i.height), sw = w / s, sh = h / s; g.drawImage(i, (i.width - sw) / 2, (i.height - sh) / 2, sw, sh, x, y, w, h); }

// a soft glow or shadow of a rounded box: blurred once, then kept (blurring every frame makes playback stutter)
const SPR = {};
function soft(g, x, y, w, h, r, blur, col, a = 1) {
  const p = Math.ceil(blur * 1.6), k = [Math.round(w), Math.round(h), r, blur, col].join('|'); let c = SPR[k];
  if (!c) { c = SPR[k] = document.createElement('canvas'); c.width = Math.ceil(w) + 2 * p; c.height = Math.ceil(h) + 2 * p; const s = c.getContext('2d'); s.shadowColor = col; s.shadowBlur = blur; s.shadowOffsetX = 4000; s.fillStyle = '#000'; s.beginPath(); s.roundRect(p - 4000, p, w, h, r); s.fill(); }
  const o = g.globalAlpha; g.globalAlpha = o * a; g.drawImage(c, x - p, y - p); g.globalAlpha = o;
}

// ---------- pointer ----------
function pointer(g, x, y, press) {
  g.save(); g.translate(x, y); const s = 1.35 * (1 - 0.14 * press); g.scale(s, s); soft(g, 0, 4, 9, 14, 4, 6, 'rgba(0,0,0,.45)');
  g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 17.2); g.lineTo(4.1, 13.4); g.lineTo(6.9, 19.8); g.lineTo(9.7, 18.6); g.lineTo(6.9, 12.4); g.lineTo(12.4, 12.1); g.closePath();
  g.fillStyle = '#0b0b0b'; g.fill(); g.lineWidth = 1.5; g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.stroke(); g.restore();
}
// path of [t, x, y]; eased moves that settle before each stop
function path(pts, t) {
  if (t <= pts[0][0]) return pts[0].slice(1);
  for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const a = pts[i - 1], b = pts[i], d = Math.min(b[0] - a[0], 0.55), k = EASE.inOut(prog(t, b[0] - d, b[0] - Math.min(0.05, d * 0.2))); return [lerp(a[1], b[1], k), lerp(a[2], b[2], k) - Math.sin(k * Math.PI) * Math.min(26, Math.hypot(b[1] - a[1], b[2] - a[2]) * 0.06)]; }
  return pts[pts.length - 1].slice(1);
}
const pressAt = (t, c) => t >= c - 0.05 && t < c + 0.2 ? Math.sin(Math.PI * prog(t, c - 0.05, c + 0.2)) : 0;

// ---------- Browse Templates ----------
const cardOf = id => M.cards[+id.slice(1) - 1];
const push = (t, a, b, d) => d * EASE.inOut(prog(t, a, b));
const c_ = i => T.clicks[i][1];
const PICK = [[T.pick, 0], [c_(0) + 0.1, 0], [c_(1) - 0.1, 330], [c_(1) + 0.12, 330], [c_(1) + 0.75, 770], [c_(5) - 0.05, 770], [c_(6), 1130], [c_(7), 1290], [c_(8), 1610], [T.cock + 0.35, 1965], [99, 1965]];
const line = t => { for (let i = 1; i < PICK.length; i++) if (t <= PICK[i][0]) { const a = PICK[i - 1], b = PICK[i]; return lerp(a[1], b[1], prog(t, a[0], b[0])); } return 1965; };
const W5 = []; for (let i = -12; i <= 12; i++) W5.push([i * 0.02, Math.exp(-(i * i) / 40)]); const W5S = W5.reduce((a, b) => a + b[1], 0);
export const browseScroll = t => t < T.pick ? push(t, 1.5, 2.9, 560) + push(t, 2.2, 3.7, 560) + push(t, 3.0, T.pick + 0.9, 1250) : W5.reduce((a, [d, w]) => a + line(Math.max(T.pick, t + d)) * w, 0) / W5S;
const usePos = (id, y) => { const c = cardOf(id); return [c[1] + 212, c[2] + 303 - y]; };
const count = t => T.clicks.filter(c => t >= c[1] + 0.03).length;

function tplCard(g, i, sy, t) {
  const c = M.cards[i], x = c[1], y = c[2] - sy, id = 'i' + (i + 1); if (y > 900 || y + c[4] < 0) return;
  const w = 264, mh = 327.5, n = M.plats[i][0], click = T.clicks.find(k => k[0] === id), on = t >= T.pick && hoverId(t) === id;
  const col = glowFor(id);
  if (on) soft(g, x, y, w, 404, 12, 26, col);
  g.save(); rr(g, x, y, w, 404.5, 12); g.clip(); g.fillStyle = '#1f1e1d'; g.fillRect(x, y, w, 404.5);
  const z = on ? 1.03 : 1, ti = IMG['t:' + TPL[i]]; g.save(); g.beginPath(); g.rect(x + 1, y + 1, 262, mh); g.clip(); cover(g, ti, x + 1 - 131 * (z - 1), y + 1 - mh / 2 * (z - 1), 262 * z, mh * z); g.restore();
  const f = IMG.foot; g.drawImage(f, (i % 5) * 792 + 3, Math.floor(i / 5) * 234, 786, 231, x + 1, y + 404.5 - 78, 262, 77);
  g.restore();
  im(g, 'ov_plat' + n, x + 8, y + 8, 116, 22);
  g.lineWidth = on ? 2 : 1; g.strokeStyle = on ? col : 'rgba(255,255,255,.08)'; rr(g, x + 0.5, y + 0.5, w - 1, 403.5, 12); g.stroke();
  if (on) { const o = M[count(t) > 0 ? 'over1' : 'over0'], p = click ? pressAt(t, click[1]) : 0, bx = x + o[0], by = y + o[1]; g.save(); const cx = bx + o[2] - 46, cy = by + 20, s = 1 - p * 0.12; g.translate(cx, cy); g.scale(s, s); g.translate(-cx, -cy); im(g, count(t) > 0 ? 'ov_use1' : 'ov_use0', bx, by, o[2], o[3]); g.restore(); }
}
function hoverId(t) { for (let k = 0; k < T.clicks.length; k++) { const c = T.clicks[k], prev = k ? T.clicks[k - 1][1] + 0.12 : T.pick + 0.9; if (t >= Math.max(prev, c[1] - 0.35) && t < c[1] + (k === 8 ? 0.4 : 0.12)) return c[0]; } return null; }
function browse(g, t) {
  const sy = browseScroll(t); for (let i = 0; i < 40; i++) tplCard(g, i, sy, t); im(g, 'br_head', 0, -sy, 1440, 170);
}

// ---------- the cockpit ----------
function matrixText(g, text, x, y, t, t0, size, col, seed, stretch = 1.25) {
  g.font = `400 ${size}px Inter`; g.textBaseline = 'middle'; g.letterSpacing = '0px';
  const n = text.length, total = Math.min(900, 520 + 2 * n) * stretch, ms = (t - t0) * 1000;
  if (t0 == null || ms < 0 || ms > total + 200) { g.fillStyle = col[0]; g.fillText(text, x, y); return; }
  const G = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&*+=<>/\\|', h = (i, k) => { let v = Math.imul(i * 7919 + k * 104729 + seed * 31, 2246822507); v ^= v >>> 13; v = Math.imul(v, 3266489909); v ^= v >>> 16; return (v >>> 0) / 4294967296; };
  const swap = Math.floor(ms / 33); let cx = x;
  for (let i = 0; i < n; i++) { const c = text[i], land = total * (0.7 * i / Math.max(1, n) + 0.3 * h(i, 1)); if (c === ' ') { cx += g.measureText(' ').width; continue; }
    const done = ms >= land, ch = done ? c : G[Math.floor(h(i, swap + 5) * G.length)]; g.fillStyle = !done ? col[1] : ms < land + 190 ? '#fff' : col[0];
    if (done && ms < land + 190) { soft(g, cx + 1, y - 4, 6, 8, 3, 10, 'rgba(180,150,255,.95)', 0.6); g.fillStyle = '#fff'; } g.fillText(ch, cx, y);
    cx += g.measureText(ch).width; }
}
const TXT_PG = 'Type your prompt as you wish. Prompts are auto refined to get better results.', TXT_CL = 'No prompt needed. Pick your options below and press Render. Add notes here if you want.', TXT_OFF = "Brand is off. Your ad will show 'Your brand' with the template's product changed.";
function ckState(t) {
  if (t < T.menu) return count(t) ? 'P1' : 'P0'; if (t < T.peek) return 'PM'; if (t < T.clone) return 'PK'; if (t < T.brandPop) return 'C0'; if (t < T.brand) return 'CB'; if (t < T.prodPop) return 'C1'; if (t < T.product) return 'CP';
  const k = Math.floor((t - T.pills) / 0.09); if (k < 0) return 'C2'; if (k < 4) return ['C3', 'C4', 'C5', 'C6'][k]; if (t < T.render) return 'C7'; if (t < T.render + 0.2) return 'CR'; return 'CQ';
}
let ckC = null, ckK = ''; // the cockpit's layers, put together once per state on one spare canvas
function ckLayer(k) {
  if (!ckC) { ckC = document.createElement('canvas'); ckC.width = 4320; ckC.height = 1440; } if (ckK === k) return ckC; ckK = k; const g = ckC.getContext('2d'); g.clearRect(0, 0, 4320, 1440); g.drawImage(IMG.ck_base, 0, 0);
  if (k !== 'C7') M.ckp[k].forEach((b, i) => { g.clearRect(b[0] * 3, b[1] * 3, b[2] * 3, b[3] * 3); g.drawImage(IMG['ck_' + k + i], b[0] * 3, b[1] * 3); }); return ckC;
}
function cockpit(g, t) {
  const k = ckState(t), n = count(t), ref = M.ck[k], at = s => ref.find(r => r[0] === s);
  g.drawImage(ckLayer(k), 0, 420, 1440, 480);
  // the templates, stacked
  for (let i = 0; i < n; i++) { const kk = pop(prog(t, T.clicks[i][1] + 0.03, T.clicks[i][1] + 0.33)), x = 127 + i * 12, y = 737 - (1 - kk) * 70, s = 0.8 + 0.2 * kk, id = TPL[+T.clicks[i][0].slice(1) - 1];
    if ((k === 'PM' || k === 'PK') && x > 0) { g.save(); g.beginPath(); g.rect(k === 'PK' ? 638 : 289, 400, 1440, 500); g.clip(); }
    g.save(); g.translate(x + 40, y + 40); g.scale(s, s); soft(g, -42, -40, 80, 80, 12, 10, 'rgba(0,0,0,.55)'); rr(g, -40, -40, 80, 80, 12); g.fillStyle = '#222'; g.fill(); g.clip(); cover(g, IMG['t:' + id], -40, -40, 80, 80); g.restore();
    if (k === 'PM' || k === 'PK') g.restore(); }
  if (n && k !== 'PM' && k !== 'PK') { const x = 127 + (n - 1) * 12 + 80 - 15, y = 752; g.fillStyle = '#141413'; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); g.strokeStyle = '#eee'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x - 3, y - 3); g.lineTo(x + 3, y + 3); g.moveTo(x + 3, y - 3); g.lineTo(x - 3, y + 3); g.stroke(); }
  const grey = ['#75716b', '#4c4a46'], lit = ['#e8e6e1', '#8d8a84'], px = n ? 127 + 80 + (n - 1) * 12 + 12 : 139, clone = t >= T.clone;
  g.save(); if (k === 'PM' || k === 'PK') { g.beginPath(); g.rect(k === 'PK' ? 638 : 289, 600, 1440, 226); g.rect(0, 822, 1440, 80); g.clip(); }
  if (k !== 'CB' && k !== 'CP') { matrixText(g, clone ? TXT_CL : TXT_PG, px, 747.5, t, clone ? T.clone : null, 14, grey, 3, 1.45); if (clone && t < T.brand) matrixText(g, TXT_OFF, px, 767.5, t, T.clone + 0.06, 14, grey, 9, 1.45); }
  matrixText(g, clone ? 'Clone' : 'Playground', 119.2, 847.5, t, clone ? T.clone : null, 13, lit, 5, 1.5); g.restore();
  if (k === 'CB' || k === 'CP') { const r = at(k === 'CB' ? 'sc-brand-row' : 'sc-product-row'), c = k === 'CB' ? T.brand : T.product; if (t > c - 0.22) { g.fillStyle = 'rgba(255,255,255,.07)'; rr(g, r[1], r[2], r[3], r[4], 8); g.fill(); } }
  // Render lights up, then gets pressed
  const r = at('sc-render'), p = pressAt(t, T.render);
  if (t > T.product && t < T.render + 0.3) { const pulse = 0.5 + 0.5 * Math.sin((t - T.product) * 9); soft(g, r[1], r[2], r[3], r[4], 9, 30, 'rgba(155,107,242,.9)', Math.min(1, 0.35 + 0.4 * pulse + p * 0.5)); g.save(); g.strokeStyle = 'rgba(190,150,255,.85)'; g.lineWidth = 1.5; rr(g, r[1], r[2], r[3], r[4], 9); g.stroke(); g.restore(); }
  if (p > 0.02) { g.fillStyle = `rgba(20,20,19,${0.28 * p})`; rr(g, r[1], r[2], r[3], r[4], 9); g.fill(); }
}
function browsePointer(g, t) {
  if (t < T.scroll - 0.4) return pointer(g, 760, 420, 0);
  if (t < T.pick) return pointer(g, 840 + 30 * Math.sin(t * 2.1), 430 + 24 * Math.sin(t * 1.7), 0);
  const c = T.clicks.map(([id, s]) => { const p = usePos(id, browseScroll(s)); return [s, p[0], p[1]]; });
  const pts = [[T.pick, 640, 330], ...c, [T.cock + 0.02, 420, 700], [T.menu - 0.02, 122, 850], [T.clone - 0.02, 128, 713], [T.brandPop - 0.02, 214, 711], [T.brand - 0.02, 236, 622], [T.prodPop - 0.02, 322, 711], [T.product - 0.02, 352, 558], [T.pills + 0.5, 900, 772], [T.render - 0.02, 1262, 850], [T.render + 9, 1262, 850]];
  const q = path(pts, t), hits = [...T.clicks.map(k => k[1]), T.menu, T.clone, T.brandPop, T.brand, T.prodPop, T.product, T.render];
  pointer(g, q[0], q[1], Math.max(0, ...hits.map(h => pressAt(t, h))));
}

// ---------- My Ads Library ----------
const slot = i => [24 + (i % 5) * 280.4, 123 + Math.floor(i / 5) * 487.5];
function head(g, k, k2 = 0) { g.fillStyle = BG; g.fillRect(0, 0, 1440, 118 + k2); im(g, 'lb_base', 0, 0, 1440, 122); const b = M.lbp[k]; if (b) { g.fillStyle = BG; g.fillRect(...b); im(g, 'lb_' + k, ...b); } }
function adCard(g, i, x, y, img, name, o = {}) {
  const w = 270.4, h = 477.5, s = o.s ?? 1; if (y > 900 || y + h < 0 || s <= 0) return;
  g.save(); g.translate(x + w / 2, y + h / 2); g.scale(s, s); g.translate(-w / 2, -h / 2);
  g.save(); rr(g, 0, 0, w, h, 12); g.clip(); im(g, 'lb_ready', -2, -2, 274, 481);
  if (name !== 'Face Serum') { const f = M.lfeet.indexOf(name); g.fillStyle = '#1f1e1d'; g.fillRect(1, 337, w - 2, 34); g.drawImage(IMG.lb_feet, (f % 4) * 816 + 12, Math.floor(f / 4) * 420 + 6, 560, 100, 2, 340.5, 186.7, 33.3); }
  g.save(); g.beginPath(); g.rect(1, 1, 268.4, 335.5); g.clip(); cover(g, IMG['a:' + img], 1, 1, 268.4, 335.5);
  if (o.shine != null && o.shine < 1 && o.shine > 0) { const sx = lerp(-260, 420, o.shine), gr = g.createLinearGradient(sx, 0, sx + 190, 60); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 270, 337); }
  g.restore(); g.restore();
  if (!o.lib) im(g, 'ov_staged', ...M.staged);
  g.lineWidth = 1; g.strokeStyle = 'rgba(255,255,255,.09)'; rr(g, 0.5, 0.5, w - 1, h - 1, 12); g.stroke(); g.restore();
}
function rendering(g, t) {
  for (let i = 0; i < 9; i++) { const [x, y] = slot(i), s = out(prog(t, T.wait - 0.1 + i * 0.02, T.wait + 0.2 + i * 0.02)); g.save(); g.translate(0, (1 - s) * 40); rr(g, x, y, 270.4, 435.5, 12); g.save(); g.clip(); im(g, 'lb_rend', x - 2, y - 2, 274.4, 439.5);
    const sh = ((t * 0.9 + i * 0.13) % 1.4) - 0.2, gr = g.createLinearGradient(x + sh * 330 - 120, y, x + sh * 330 + 60, y + 60); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(170,130,255,.13)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x, y, 270, 337);
    const cx = x + 135.2, cy = y + 168.7; g.fillStyle = '#1f1f1f'; g.fillRect(cx - 14, cy - 14, 28, 28); g.restore(); g.strokeStyle = '#a7a39c'; g.lineWidth = 2; g.lineCap = 'round'; g.beginPath(); g.arc(cx, cy, 10, t * 7, t * 7 + 4.9); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 1; rr(g, x + .5, y + .5, 269.4, 434.5, 12); g.stroke(); g.restore(); }
  head(g, 'R9'); im(g, 'ck_closed', 0, 800, 1440, 100);
}
function batch(g, t, t0, list, name, k, stag = 0.035) {
  list.forEach((id, i) => { const a = t0 + i * stag, s = pop(prog(t, a, a + 0.3)); const [x, y] = slot(i); adCard(g, i, x, y, id, name, { s: s ? 0.82 + 0.18 * s : 0, shine: prog(t, a + 0.12, a + 0.7) }); });
  head(g, k); im(g, 'ck_closed', 0, 800, 1440, 100);
}
function detail(g, t) {
  g.fillStyle = '#171717'; g.fillRect(0, 0, 1440, 900); const p = picAt(t); if (!p) return; const [k, x, y, w, h] = p;
  im(g, k === 'tpl-ski-3' ? 'det_tpl_panel' : 'det_ad_panel', 1000, 0, 440, 900); soft(g, x, y, w, h, 10, 30, 'rgba(0,0,0,.5)'); rr(g, x, y, w, h, 10); g.fillStyle = '#111'; g.fill();
  if (!gl.pic) { g.save(); rr(g, x, y, w, h, 10); g.clip(); cover(g, IMG['h:' + k], x, y, w, h); g.restore(); } im(g, 'det_ad_l', 0, 370, 60, 50);
}
const FL = []; function mixAds() { const seq = []; let s = 11; for (let r = 0; r < 4; r++) for (let i = 0; i < 81; i++) if (!/^(ski-[15]|bpk-[35]|too-[12346])$/.test(M.ads[i])) seq.push(i); for (let i = seq.length - 1; i > 0; i--) { s = (s * 16807) % 2147483647; const j = s % (i + 1);[seq[i], seq[j]] = [seq[j], seq[i]]; } for (const x of seq) if (!FL.slice(-9).includes(x)) FL.push(x); }
const PN = { bag: 'Origami Bag', sho: 'Orbit Sneakers', fra: 'Afterglow Perfume', wom: 'Cobalt Gown', jew: 'Impossible Pendant', gro: 'The Edge Trimmer', mak: 'Color Stick', bat: 'Swirl Body Wash', kid: 'Dino Set', men: 'Varsity Jacket', str: 'Wave Tee', hai: 'Hair Mist', las: 'Twist Mascara', act: 'Stripe Leggings', ski: 'Face Serum', too: 'Face Serum', bpk: 'Face Serum', swi: 'Wave Swimsuit' };
export const floodY = t => { const k = prog(t, T.flood, T.space + 0.4); return 2700 * EASE.inOut(prog(k, 0, 0.94)) + 60 * prog(t, T.space, T.end); };
function flood(g, t) {
  const o = floodY(t), r0 = Math.max(0, Math.floor((o - 123 - 480) / 487.5));
  for (let r = r0; r < r0 + 4; r++) for (let c = 0; c < 5; c++) { const i = r * 5 + c, a = FL[i % 45], [x, y] = slot(i); adCard(g, i, x, y - o, M.ads[a], PN[M.ads[a].slice(0, 3)], { lib: true }); }
  const p = prog(t, T.flood, T.space - 0.4); head(g, p < 0.22 ? 'L1' : p < 0.45 ? 'L2' : p < 0.7 ? 'L3' : 'L4'); im(g, 'ck_closed', 0, 800, 1440, 100);
}
// ---------- last screen ----------
function endCard(g, t) {
  g.fillStyle = '#100f12'; g.fillRect(0, 0, 1440, 900); const k = i => out(prog(t, T.end + i * 0.09, T.end + 0.5 + i * 0.09));
  const gl = g.createRadialGradient(720, 330, 40, 720, 330, 620); gl.addColorStop(0, 'rgba(123,79,212,.34)'); gl.addColorStop(0.5, 'rgba(214,64,159,.10)'); gl.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gl; g.fillRect(0, 0, 1440, 900);
  const L = IMG.logoMark, s = pop(prog(t, T.end - 0.05, T.end + 0.4)), h = 250 * s; if (L && s > 0) { const w = h * (L.width / L.height || 1.04); g.drawImage(L, 720 - w / 2, 270 - h / 2, w, h); }
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'; const line = (tx, y, size, wt, col, i) => { g.save(); g.beginPath(); g.rect(0, y - size * 1.05, 1440, size * 1.4); g.clip(); g.font = `${wt} ${size}px Inter`; g.letterSpacing = `${-0.03 * size}px`; g.fillStyle = col; g.fillText(tx, 720, y + (1 - k(i)) * size * 1.4); g.restore(); };
  line('adrender.app', 545, 124, 700, '#ffffff', 1);
  const b = pop(prog(t, T.end + 0.35, T.end + 0.75)); if (b > 0) { g.save(); g.translate(720, 660); g.scale(b, b); const gr = g.createLinearGradient(-170, 0, 170, 0); gr.addColorStop(0, '#7b5cf0'); gr.addColorStop(0.55, '#c04aa8'); gr.addColorStop(1, '#f08a3d'); g.fillStyle = gr; rr(g, -170, -44, 340, 88, 44); g.fill(); g.fillStyle = '#fff'; g.font = '700 38px Inter'; g.letterSpacing = '-1px'; g.fillText('Start free', 0, 13); g.restore(); }
  line('Free to start. No credit card needed.', 785, 32, 500, '#b9b5ad', 4); g.textAlign = 'left';
}

/** Draws the screen. g is already scaled so that 1 unit = 1 app pixel; g.__sx = canvas pixels per app pixel (for blurs). */
export function drawUI(g, t) {
  g.fillStyle = BG; g.fillRect(0, 0, 1440, 900); g.imageSmoothingQuality = 'high'; g.textAlign = 'left';
  if (t < T.wait) { browse(g, t); cockpit(g, t); browsePointer(g, t); return; }
  if (t < T.boom) { rendering(g, t); return; }
  if (t < T.tpl) { batch(g, t, T.boom, SERUM, 'Face Serum', 'Y9', 0.014); return; }
  if (t < T.bags) { detail(g, t); return; }
  if (t < T.shoes) { batch(g, t, T.bags + 0.3, BAGS, 'Origami Bag', 'Y6a', 0.13); return; }
  if (t < T.perfume) { batch(g, t, T.shoes + 0.02, SHOES, 'Orbit Sneakers', 'Y6b', 0.045); return; }
  if (t < T.flood) { batch(g, t, T.perfume + 0.02, SCENT, 'Afterglow Perfume', 'Y6c', 0.045); return; }
  if (t < T.end) { flood(g, t); return; }
  endCard(g, t);
}
/** Rough light of the screen (r, g, b 0..1), for the glow on the keyboard. */
export function glow(t) {
  if (t < T.wait) return [0.42, 0.37, 0.34]; if (t < T.boom) return [0.16, 0.15, 0.17]; if (t < T.tpl) { const f = Math.exp(-(t - T.boom) * 6); return [0.55 + f, 0.45 + f, 0.62 + f]; }
  if (t < T.mine) return [0.55, 0.47, 0.44]; if (t < T.crazy) return [0.56, 0.42, 0.46]; if (t < T.bags) return [0.6, 0.5, 0.68]; if (t < T.shoes) return [0.55, 0.38, 0.28]; if (t < T.perfume) return [0.36, 0.32, 0.46]; if (t < T.flood) return [0.5, 0.32, 0.26]; if (t < T.end) return [0.5, 0.42, 0.45]; return [0.22, 0.15, 0.3];
}

/** How far the page slides during one frame, and the band of the screen it slides in (parts of the screen height). */
export function smear(t) {
  const f = t < T.wait ? browseScroll : t >= T.flood && t < T.end ? floodY : null; if (!f || Math.abs(t - T.pick) < 0.02) return [0, 0, 1];
  const v = Math.max(0, Math.abs(f(t + 1 / 120) - f(t - 1 / 120)) - 26) * 0.4 / 900; // only when it really flies; slower pages stay sharp
  return f === browseScroll ? [v, 0, 638 / 900] : [v, 119 / 900, 800 / 900];
}
