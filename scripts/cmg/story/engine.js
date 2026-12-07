
// ================= story ads: a cover-art collage, zoom into one panel, then a short story that sells AdRender =================
// Needs from the head: V (this version), TL (timeline), assets. Characters: girl() (GS), guy(), palm(), carRear(), glowText().
const DARK = '#1A0B2E', NEON = '#FF4FA0', SUN = ['#FFE66D', '#FF9A62', '#FF4FA0'];
const HITS = [TL.title, TL.s3 + 1.0, TL.boom, TL.end + 0.5];
function shake(t) { let a = 0; HITS.forEach(h => { const d = t - h; if (d >= 0 && d < 0.35) a = Math.max(a, 1 - d / 0.35); }); return a; }
function poly(pts) { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); }
function bbox(pts) { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)]; }
function vgrad(y0, y1, cols) { const gr = g.createLinearGradient(0, y0, 0, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; }

// ---------- comic caption box (Titan One, hard shadow) ----------
function cap(text, x, y, k, o = {}) {
  if (k <= 0) return; const size = o.size || 64, lines = text.split('\n'), lh = size * 1.18;
  g.save(); g.translate(x, y); g.rotate(o.rot ?? -0.03); g.scale(k, k); g.font = `400 ${size}px Titan`;
  const w = Math.max(...lines.map(l => g.measureText(l).width)) + size * 0.9, h = lines.length * lh + size * 0.55;
  g.fillStyle = DARK; g.fillRect(-w / 2 + 12, -h / 2 + 14, w, h); g.fillStyle = o.fill || '#FFE14D'; g.fillRect(-w / 2, -h / 2, w, h);
  g.lineWidth = 7; g.strokeStyle = DARK; g.strokeRect(-w / 2, -h / 2, w, h);
  g.fillStyle = o.color || DARK; g.textAlign = 'center'; lines.forEach((l, i) => g.fillText(l, 0, -h / 2 + size * 0.28 + lh * (i + 0.8) - lh * 0.08));
  g.restore();
}
const popAt = (t, a, d = 0.28) => POP(prog(t, a, a + d));

// ---------- panel scenes (draw into a box 0..w, 0..h) ----------
function skyPalms(w, h, cols, n = 2) {
  g.fillStyle = vgrad(0, h, cols); g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,240,200,.85)'; g.beginPath(); g.arc(w * 0.72, h * 0.3, Math.min(w, h) * 0.17, 0, Math.PI * 2); g.fill();
  if (n > 0) { palm(w * 0.08, h * 1.02, h / 900, 1); if (n > 1) palm(w * 0.95, h * 1.05, h / 760, -1); }
}
function pGirl(w, h, t, st = {}, gs = GS_MIA) {
  skyPalms(w, h, ['#FFB4D0', '#FF8FB8', '#FFB36B']);
  Object.assign(GS, gs); const s = h / 1500;
  girl(w / 2, h * 0.36, s, Object.assign({ open: 0.08, smile: 0.8, blink: (t * 0.4 % 1) < 0.04 ? 1 : 0, wide: 0, brow: 0.2, look: 0.2, tilt: -0.04 }, st));
}
function pGuy(w, h, t, st = {}) {
  skyPalms(w, h, ['#6B3FA0', '#C2367F', '#FF9A62']);
  guy(w / 2, h * 0.43, h / 1550, Object.assign({ open: 0.06, smile: 0.7, blink: (t * 0.33 % 1) < 0.04 ? 1 : 0, wide: 0, brow: 0.3, look: -0.2, tilt: 0.04 }, st));
}
function boat(x, y, s, t) {   // speedboat, nose to the right, with a white wake
  g.save(); g.translate(x, y + Math.sin(t * 6) * 4 * s); g.rotate(-0.12); g.scale(s, s);
  g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.moveTo(-160, 30); g.lineTo(-560, -10); g.lineTo(-560, 120); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-160, 30); g.lineTo(-520, 160); g.lineTo(-420, 190); g.closePath(); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(-220, -40); g.lineTo(220, -40); g.quadraticCurveTo(330, -30, 360, 10); g.lineTo(240, 70); g.lineTo(-200, 70); g.closePath(); g.fill();
  g.fillStyle = '#5B2A86'; g.beginPath(); g.moveTo(-210, 10); g.lineTo(300, 10); g.lineTo(270, 34); g.lineTo(-205, 34); g.closePath(); g.fill();
  g.fillStyle = NEON; g.fillRect(-200, 44, 420, 12);
  g.fillStyle = 'rgba(160,230,255,.85)'; g.beginPath(); g.moveTo(-20, -40); g.lineTo(60, -100); g.lineTo(110, -100); g.lineTo(80, -40); g.fill();
  g.fillStyle = '#1B1424'; g.beginPath(); g.arc(-60, -78, 26, 0, Math.PI * 2); g.fill(); g.fillStyle = '#FFC83D'; g.fillRect(-84, -56, 50, 20);
  g.restore();
}
function pBoat(w, h, t) {
  g.fillStyle = vgrad(0, h * 0.42, ['#9EE6F0', '#FFD3B0']); g.fillRect(0, 0, w, h * 0.42);
  g.fillStyle = '#7FA8C9'; [[0.05, 60], [0.2, 90], [0.32, 50], [0.62, 110], [0.8, 70]].forEach(([fx, hh]) => g.fillRect(w * fx, h * 0.42 - hh * h / 900, w * 0.1, hh * h / 900));
  g.fillStyle = vgrad(h * 0.42, h, ['#3FD0D4', '#1E8FB0']); g.fillRect(0, h * 0.42, w, h);
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(3, w / 140); for (let i = 0; i < 9; i++) { const y = h * (0.47 + i * 0.06), x = ((i * 97 - t * 60) % w + w) % w; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w * 0.18, y); g.stroke(); }
  boat(w * 0.56, h * 0.66, w / 1100, t);
}
function pBike(w, h, t) {
  g.fillStyle = vgrad(0, h, ['#C9B6F2', '#F7C6D9']); g.fillRect(0, 0, w, h);
  g.fillStyle = '#7FD1C7'; g.fillRect(0, h * 0.42, w * 0.7, h * 0.36); g.fillStyle = '#5FB3AA'; for (let i = 0; i < 4; i++) g.fillRect(w * (0.05 + i * 0.17), h * 0.48, w * 0.1, h * 0.08);
  g.fillStyle = '#4A3A6E'; g.fillRect(0, h * 0.78, w, h);
  g.save(); g.translate(w * 0.45, h * 0.8); g.rotate(-0.42); const s = w / 700; g.scale(s, s);
  [[-200, 0], [210, 0]].forEach(([x]) => { g.fillStyle = '#121018'; g.beginPath(); g.arc(x, 0, 95, 0, Math.PI * 2); g.fill(); g.fillStyle = '#B9B4CC'; g.beginPath(); g.arc(x, 0, 45, 0, Math.PI * 2); g.fill(); });
  g.fillStyle = NEON; g.beginPath(); g.moveTo(-200, -20); g.lineTo(-60, -150); g.lineTo(140, -170); g.lineTo(230, -60); g.lineTo(60, -40); g.closePath(); g.fill();
  g.fillStyle = '#FFFFFF'; g.fillRect(-40, -130, 150, 18);
  g.fillStyle = '#2EC4C0'; g.beginPath(); g.moveTo(-60, -150); g.lineTo(-20, -330); g.lineTo(70, -320); g.lineTo(40, -150); g.fill();
  g.fillStyle = '#1B1424'; g.beginPath(); g.arc(20, -380, 62, 0, Math.PI * 2); g.fill(); g.fillStyle = '#9EE6F0'; g.fillRect(30, -400, 50, 24);
  g.strokeStyle = '#2EC4C0'; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(30, -290); g.lineTo(170, -200); g.stroke();
  g.restore();
}
function pFlamingo(w, h, t) {
  g.fillStyle = vgrad(0, h, ['#A8F0E8', '#5FD3DD', '#2BA6C9']); g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = Math.max(3, w / 160); for (let i = 0; i < 8; i++) { const y = h * (0.1 + i * 0.12); g.beginPath(); g.moveTo(w * ((i * 0.37) % 0.6), y); g.lineTo(w * ((i * 0.37) % 0.6) + w * 0.3, y); g.stroke(); }
  const s = w / 600, f = Math.sin(t * 9) * 0.35; g.save(); g.translate(w * 0.5, h * 0.55); g.rotate(-0.3); g.scale(s, s);
  g.fillStyle = '#FF7FB0'; g.beginPath(); g.ellipse(0, 0, 120, 60, 0, 0, Math.PI * 2); g.fill();
  [[-1, f], [1, -f]].forEach(([sd, a]) => { g.save(); g.rotate(a * sd); g.beginPath(); g.moveTo(-40, -10); g.quadraticCurveTo(-20, -200 * sd, 160, -230 * sd); g.quadraticCurveTo(60, -60 * sd, 60, 0); g.fillStyle = '#FF5E9C'; g.fill(); g.restore(); });
  g.strokeStyle = '#FF7FB0'; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.moveTo(100, -10); g.quadraticCurveTo(220, -20, 300, 40); g.stroke();
  g.fillStyle = '#FF7FB0'; g.beginPath(); g.arc(310, 45, 30, 0, Math.PI * 2); g.fill(); g.fillStyle = DARK; g.beginPath(); g.moveTo(330, 50); g.lineTo(380, 80); g.lineTo(330, 70); g.fill();
  g.strokeStyle = '#E8508C'; g.lineWidth = 10; g.beginPath(); g.moveTo(-110, 20); g.lineTo(-330, 60); g.moveTo(-110, 30); g.lineTo(-330, 90); g.stroke();
  g.restore();
}
function pStore(w, h, t) {
  g.fillStyle = vgrad(0, h, ['#FFD9B0', '#FFB38A']); g.fillRect(0, 0, w, h);
  g.fillStyle = '#7A3E9D'; g.fillRect(0, h * 0.06, w, h * 0.12);
  g.save(); g.font = `400 ${w * 0.16}px Dafoe`; g.textAlign = 'center'; g.shadowColor = NEON; g.shadowBlur = 30; g.fillStyle = '#FFD1EC'; g.fillText('Palm Bay', w / 2, h * 0.15); g.restore();
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#FFFFFF' : NEON; g.fillRect(i * w / 8, h * 0.2, w / 8, h * 0.07); }
  g.fillStyle = '#9EE6F0'; g.fillRect(w * 0.08, h * 0.32, w * 0.84, h * 0.4); g.fillStyle = DARK; g.fillRect(w * 0.08, h * 0.72, w * 0.84, h * 0.03);
  g.save(); g.font = `400 ${w * 0.13}px Titan`; g.textAlign = 'center'; g.shadowColor = '#22D3EE'; g.shadowBlur = 24; g.fillStyle = '#E8FFFF'; g.fillText('OPEN', w / 2, h * 0.86); g.restore();
}
function pCar(w, h, t) {
  g.fillStyle = vgrad(0, h, ['#B9A2E8', '#F2B8D8']); g.fillRect(0, 0, w, h);
  g.fillStyle = '#E8E2F4'; g.fillRect(w * 0.1, h * 0.12, w * 0.5, h * 0.5); g.fillStyle = '#7FD1C7'; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) g.fillRect(w * (0.15 + c * 0.15), h * (0.16 + r * 0.1), w * 0.09, h * 0.06);
  palm(w * 0.85, h * 0.72, h / 950, -1); g.fillStyle = '#4A3A6E'; g.fillRect(0, h * 0.72, w, h);
  const s = w / 1000; g.save(); g.translate(w * 0.5, h * 0.78); g.scale(s, s);
  g.fillStyle = '#FFC83D'; g.beginPath(); g.moveTo(-460, 20); g.lineTo(-430, -60); g.lineTo(-120, -110); g.lineTo(60, -190); g.lineTo(260, -120); g.lineTo(460, -70); g.lineTo(470, 20); g.closePath(); g.fill();
  g.fillStyle = 'rgba(40,30,60,.85)'; g.beginPath(); g.moveTo(-80, -112); g.lineTo(60, -175); g.lineTo(200, -120); g.closePath(); g.fill();
  g.fillStyle = '#FFE9A8'; g.beginPath(); g.moveTo(60, -180); g.lineTo(150, -420); g.lineTo(200, -400); g.lineTo(110, -150); g.fill();
  [-270, 300].forEach(x => { g.fillStyle = '#121018'; g.beginPath(); g.arc(x, 20, 90, 0, Math.PI * 2); g.fill(); g.fillStyle = '#8F7BD0'; g.beginPath(); g.arc(x, 20, 50, 0, Math.PI * 2); g.fill(); });
  g.restore();
}
function pPhone(w, h, t) {
  g.fillStyle = vgrad(0, h, ['#FFE3A3', '#FF9AC5']); g.fillRect(0, 0, w, h);
  const pw = w * 0.56, ph = pw * 1.9, px = w * 0.24, py = h * 0.12;
  g.save(); g.translate(px + pw / 2, py + ph / 2); g.rotate(0.1); g.translate(-(px + pw / 2), -(py + ph / 2));
  g.fillStyle = DARK; rr(px, py, pw, ph, pw * 0.12); g.fill(); drawCover(g, IMG.a4, px + pw * 0.06, py + pw * 0.1, pw * 0.88, ph - pw * 0.2, pw * 0.06);
  g.fillStyle = '#E9B48E'; g.beginPath(); g.ellipse(px + pw * 0.1, py + ph * 0.7, pw * 0.22, pw * 0.42, 0.3, 0, Math.PI * 2); g.fill();
  g.restore();
}
function pRoad(w, h, t) {
  g.save(); g.scale(w / W, h / 1300); sunsetSky(700); g.fillStyle = '#5B2A86'; g.fillRect(-80, 700, W + 160, 700);
  g.fillStyle = '#2A2236'; g.beginPath(); g.moveTo(520, 700); g.lineTo(560, 700); g.lineTo(1300, 1300); g.lineTo(-220, 1300); g.fill();
  carRear(540, 1110, 0.8, t, 0); g.restore();
}

// ---------- the collage ----------
const PANELS = {
  boat: [[40, 60], [370, 60], [370, 525], [40, 545]],
  flamingo: [[390, 60], [710, 60], [710, 485], [390, 500]],
  bike: [[730, 60], [1040, 60], [1040, 545], [730, 560]],
  girl: [[40, 565], [370, 545], [370, 1325], [40, 1345]],
  store: [[390, 520], [710, 505], [710, 1335], [390, 1345]],
  guy: [[730, 580], [1040, 565], [1040, 1295], [730, 1320]],
  car: [[40, 1365], [370, 1345], [370, 1860], [40, 1860]],
  phone: [[390, 1365], [710, 1355], [710, 1860], [390, 1860]],
  road: [[730, 1340], [1040, 1315], [1040, 1860], [730, 1860]],
};
const DRAW = { boat: pBoat, flamingo: pFlamingo, bike: pBike, girl: pGirl, store: pStore, guy: pGuy, car: pCar, phone: pPhone, road: pRoad };
const ORDER = ['girl', 'flamingo', 'guy', 'boat', 'phone', 'bike', 'car', 'road', 'store'];
function panel(name, t, k, adIdx) {
  const pts = PANELS[name], [x, y, w, h] = bbox(pts); if (k <= 0) return;
  g.save(); g.translate(x + w / 2, y + h / 2); g.scale(k, k); g.translate(-(x + w / 2), -(y + h / 2));
  poly(pts); g.save(); g.clip(); g.translate(x, y);
  if (adIdx != null) drawCover(g, IMG['a' + adIdx], 0, 0, w, h, 0); else DRAW[name](w, h, t);
  g.restore(); g.lineWidth = 14; g.strokeStyle = DARK; poly(pts); g.stroke(); g.restore();
}
function bigA(k) {   // our A, flat with a sunset-to-blue fill and a thick dark edge (stands in the middle like a cover mark)
  if (k <= 0) return; g.save(); g.translate(540, 900); g.scale(k, k); g.translate(-540, -900);
  const outer = [[540, 455], [920, 1335], [160, 1335]], inner = [[540, 850], [735, 1335], [345, 1335]];
  g.beginPath(); outer.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); inner.slice().reverse().forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath();
  g.fillStyle = vgrad(455, 1335, ['#3D6BFF', '#9B4BFF', '#FF4FA0', '#FF9A3D']); g.lineJoin = 'round'; g.lineWidth = 46; g.strokeStyle = DARK; g.stroke(); g.lineWidth = 16; g.strokeStyle = '#FFD1EC'; g.stroke(); g.fill('evenodd');
  g.restore();
}
function stampText(text, x, y, size, k, rot = -0.04) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `400 ${size}px Titan`; g.textAlign = 'center'; g.lineJoin = 'round';
  g.lineWidth = size * 0.34; g.strokeStyle = NEON; g.strokeText(text, 0, 0); g.lineWidth = size * 0.2; g.strokeStyle = DARK; g.strokeText(text, 0, 0); g.fillStyle = '#FFFFFF'; g.fillText(text, 0, 0); g.restore();
}
function badge(k) { if (k <= 0) return; g.save(); g.translate(960, 1780); g.scale(k, k); g.fillStyle = DARK; rr(-62, -58, 128, 128, 26); g.fill(); g.fillStyle = '#FFC83D'; rr(-66, -66, 128, 128, 26); g.fill(); A.logo(g, -2, -2, 80); g.restore(); }
function collage(t, t0, ads) {
  const e = t - t0; g.fillStyle = DARK; g.fillRect(-80, -80, W + 160, H + 160);
  ORDER.forEach((n, i) => panel(n, t, ads ? 1 : POP(prog(e, i * 0.08, i * 0.08 + 0.3)), ads ? (i * 4 + 1) % 13 : null));
  const tk = ads ? POP(prog(e, 0.1, 0.4)) : (e < TL.title - t0 ? 0 : lerp(1.35, 1, SIG(prog(e, TL.title - t0, TL.title - t0 + 0.18))));
  bigA(tk);
  stampText('ad', 540, 1010, 290, popAt(e, (ads ? 0.25 : TL.title - t0 + 0.18)), -0.05);
  stampText('render', 540, 1210, 175, popAt(e, (ads ? 0.35 : TL.title - t0 + 0.32)), -0.05);
  badge(popAt(e, ads ? 0.45 : TL.title - t0 + 0.6));
}

// ---------- story scenes ----------
function hero(w, h, t, st) { if (V.hero === 'guy') pGuy(w, h, t, st); else if (V.hero === 'girl') pGirl(w, h, t, st, V.gs); else { // boat hero: Kai in front of the sea and her boat
  g.fillStyle = vgrad(0, h * 0.42, ['#9EE6F0', '#FFD3B0']); g.fillRect(0, 0, w, h * 0.42); g.fillStyle = vgrad(h * 0.42, h, ['#3FD0D4', '#1E8FB0']); g.fillRect(0, h * 0.42, w, h);
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 6; for (let i = 0; i < 9; i++) { const y = h * (0.45 + i * 0.06), x = ((i * 97 - t * 60) % w + w) % w; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w * 0.18, y); g.stroke(); }
  boat(w * 0.74, h * 0.47, w / 1250, t); Object.assign(GS, V.gs); girl(w * 0.36, h * 0.53, h / 1800, Object.assign({ open: 0.08, smile: 0.8, blink: (t * 0.4 % 1) < 0.04 ? 1 : 0, wide: 0, brow: 0.2, look: 0.3, tilt: -0.03 }, st)); } }
function heroFull(t, st, z = 1) { g.save(); g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-W / 2, -H / 2); hero(W, H, t, st); g.restore(); }
function oldAd(x, y, w, h, k) {   // a tired, plain ad
  if (k <= 0) return; g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(0.03); g.translate(-(x + w / 2), -(y + h / 2));
  g.fillStyle = DARK; g.fillRect(x + 14, y + 16, w, h); g.fillStyle = '#E9E5DC'; g.fillRect(x, y, w, h);
  g.fillStyle = '#BDB7AA'; g.fillRect(x + w * 0.15, y + h * 0.12, w * 0.7, h * 0.5);
  g.fillStyle = '#8C877E'; g.font = `500 ${w * 0.075}px Inter`; g.textAlign = 'center'; g.fillText(V.oldAd[0], x + w / 2, y + h * 0.74); g.font = `400 ${w * 0.05}px Inter`; g.fillText(V.oldAd[1], x + w / 2, y + h * 0.84);
  g.restore();
}
function notif(i, k, text, sub) {
  if (k <= 0) return; const y = 150 + i * 190 - (1 - k) * 260;
  g.save(); g.fillStyle = 'rgba(14,14,20,.35)'; rr(70 + 10, y + 12, 940, 160, 40); g.fill(); g.fillStyle = 'rgba(255,255,255,.97)'; rr(70, y, 940, 160, 40); g.fill();
  g.fillStyle = V.notifIcon; rr(105, y + 35, 90, 90, 22); g.fill(); g.strokeStyle = WHITE; g.lineWidth = 7; g.lineJoin = 'round';
  g.strokeRect(128, y + 62, 44, 40); g.beginPath(); g.arc(150, y + 62, 13, Math.PI, 0); g.stroke();
  small(text, 225, y + 72, 40, INK, 700, 'left'); small(sub, 225, y + 122, 36, '#55525E', 500, 'left'); small('now', 970, y + 72, 30, '#8A8794', 500, 'right');
  g.restore();
}
function sumSign(ch2, x, y, k) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.beginPath(); g.arc(0, 0, 48, 0, Math.PI * 2); g.fillStyle = YEL; g.fill(); g.lineWidth = 6; g.strokeStyle = DARK; g.stroke(); g.fillStyle = INK;
  if (ch2 === '+') { g.fillRect(-20, -5, 40, 10); g.fillRect(-5, -20, 10, 40); } else { g.fillRect(-20, -12, 40, 9); g.fillRect(-20, 4, 40, 9); } g.restore(); }

function story(t) {
  const sh = shake(t), sx = noise(t * 40, 7) * 26 * sh, sy = noise(t * 40, 8) * 26 * sh; g.save(); g.translate(sx, sy);
  if (t < TL.zoom) collage(t, 0, false);
  else if (t < TL.s1) {   // push into the hero's panel until it fills the screen
    const k = INOUT(prog(t, TL.zoom, TL.s1)), [x, y, w, h] = bbox(PANELS[V.panel]), z = lerp(1, Math.max(W / w, H / h) * 1.04, k);
    g.fillStyle = DARK; g.fillRect(-80, -80, W + 160, H + 160);
    g.save(); g.translate(lerp(540, 540 - (x + w / 2 - 540) * 0, k), 960); g.scale(z, z); g.translate(-lerp(540, x + w / 2, k), -lerp(960, y + h / 2, k)); collage(t, 0, false); panel(V.panel, t, 1); g.restore();
  } else if (t < TL.s2) {   // meet the hero
    const e = t - TL.s1; heroFull(t, { open: 0.25 * Math.abs(Math.sin(e * 9)) * (e > 0.6 && e < 2 ? 1 : 0) }, punch(t, TL.s1, 0.06, 0.4) * lerp(1, 1.06, prog(e, 0, 2.6)));
    cap(V.meet, 330, 260, popAt(e, 0.15), { size: 92, rot: -0.05 });
    cap(V.who, 540, 1660, popAt(e, 0.75), { size: 56, fill: WHITE, rot: 0.02 });
  } else if (t < TL.s3) {   // the problem: plain ads get scrolled past
    const e = t - TL.s2; g.fillStyle = '#2A2236'; g.fillRect(-80, -80, W + 160, H + 160);
    const sc = SIG(prog(e, 1.0, 1.7)) * 1500;
    for (let i = 0; i < 3; i++) oldAd(190, 520 + i * 900 - sc, 700, 760, 1);
    if (e > 0.9 && e < 1.8) { const fy = lerp(1500, 600, SIG(prog(e, 0.9, 1.6))); g.fillStyle = '#E9B48E'; g.beginPath(); g.ellipse(760, fy, 70, 110, -0.3, 0, Math.PI * 2); g.fill(); }
    cap(V.problem, 540, 300, popAt(e, 0.25), { size: 60, fill: '#9EE6F0', rot: -0.03 });
    sticker('YAWN', 800, 1500, popAt(e, 1.2), WHITE, INK, 70, 0.12);
  } else if (t < TL.s4) {   // she finds AdRender: the feed, then Use
    const e = t - TL.s3, cw = (W - 110) / 2, rowH = cw * 1.25 + 120, cardY = 350 + 6 * rowH, target = cardY - 640;
    const sc = lerp(0, target, SIG(prog(e, 0.3, 1.6))), tapAt = 1.9, press = prog(e, tapAt, tapAt + 0.07) * (1 - prog(e, tapAt + 0.1, tapAt + 0.25));
    const cx = 40 + cw + 30, ux = cx + cw - 85, uy = cardY - sc + cw * 1.25 - 50;
    browse(t, sc, e > tapAt ? 1 : 0, prog(e, tapAt, tapAt + 0.4), e > tapAt + 0.15);
    if (e > 1.4) cursor(lerp(ux - 60, ux, SIG(prog(e, 1.4, tapAt))), lerp(uy + 300, uy, SIG(prog(e, 1.4, tapAt))), press);
    ring(ux, uy, prog(e, tapAt, tapAt + 0.5), 20, 150, YEL);
    cap(V.found, 540, 250, popAt(e, 0.05), { size: 64, rot: -0.04 });
    const bk = popAt(e, 1.0); burst(290, 700, 200, bk, '#FFE14D', -0.2 + e * 0.15, 16);
    if (bk > 0) { g.save(); g.translate(290, 700); g.rotate(-0.12); g.scale(bk, bk); g.font = '400 84px Titan'; g.textAlign = 'center'; g.fillStyle = INK; g.fillText('100M+', 0, 10); g.font = '400 40px Titan'; g.fillText('REAL ADS', 0, 62); g.restore(); }
  } else if (t < TL.boom) {   // the cockpit sheet: brand + product, Render
    const e = t - TL.s4, renderAt = 1.7, press = prog(e, renderAt, renderAt + 0.07) * (1 - prog(e, renderAt + 0.1, renderAt + 0.25));
    const kz = SIG(prog(e, renderAt - 0.4, renderAt - 0.05)), z = 1 + 0.5 * kz, up = SIG(prog(e, 0, 0.35)), syy = 900 + (1 - up) * 1100;
    const RX = W - 140, RY = H - 72; g.fillStyle = '#1B1B1E'; g.fillRect(-60, -60, W + 120, H + 120);
    g.save(); g.translate(lerp(RX, 700, kz), lerp(RY, 1480, kz)); g.scale(z, z); g.translate(-RX, -RY);
    browse(t, 350 + 6 * ((W - 110) / 2 * 1.25 + 120) - 640, 1, 1, true);
    const r = phoneSheet({ x: 0, y: syy, w: W, h: H - 900, skill: 'Clone', brand: e > 0.5, thumbs: [{ im: IMG.tpl, k: prog(e, 0.2, 0.5) }], chips: e > 0.9 ? ['Colours', 'Logo'] : null,
      prompt: null, hint: 'No prompt needed. Press Render.', pbH: 150, setting: 'Standard · 1K · 4:5 · 4 ads', save: 'Saving to ' + V.brand, tokens: '4 tokens', press, lit: e > renderAt - 0.6 });
    const ck = SIG(prog(e, renderAt - 0.6, renderAt)); if (e > renderAt - 0.6) cursor(lerp(r.rx - 160, r.rx, ck), lerp(r.ry - 220, r.ry, ck), press);
    ring(r.rx, r.ry, prog(e, renderAt, renderAt + 0.5), 30, 200, YEL); g.restore();
    if (kz <= 0) { sticker(V.brandTag, 300, 780, popAt(e, 0.5), '#9AF0C8', INK, 56, -0.06); sticker(V.productTag, 770, 830, popAt(e, 0.9), '#FFE14D', INK, 56, 0.06); }
    sticker('HIT RENDER', 520, 1120, popAt(e, renderAt - 0.4), '#FFE14D', INK, 88, -0.06);
  } else if (t < TL.s6) {   // the payoff in the app
    const e = t - TL.boom; V.boom(t, e); cap(V.boomCap, 540, 1810, popAt(e, 0.5), { size: 54, fill: WHITE, rot: 0.02 });
  } else if (t < TL.s7) {   // hundreds of ads
    const e = t - TL.s6; g.fillStyle = V.bg6; g.fillRect(-60, -60, W + 120, H + 120);
    const cols = 4, cw = 222, ch = cw * 1.243, gap = 24, x0 = 540 - (cols * cw + (cols - 1) * gap) / 2, top = 480 - SIG(prog(e, 0.8, 2.2)) * 500;
    const cells = []; for (let r = 0; r < 7; r++) for (let c = 0; c < cols; c++) cells.push([r, c]);
    cells.sort((a, b) => Math.hypot(a[0] - 2, a[1] - 1.5) - Math.hypot(b[0] - 2, b[1] - 1.5));
    cells.forEach(([r, c], n) => { const k = POP(prog(e, n * 0.03, n * 0.03 + 0.25)); if (k <= 0) return; const x = x0 + c * (cw + gap), y = top + r * (ch + gap);
      g.save(); g.translate(x + cw / 2, y + ch / 2); g.scale(k, k); g.translate(-(x + cw / 2), -(y + ch / 2)); pic(IMG['a' + ((r * 5 + c * 3) % 13)], x, y, cw, ch, 18, DARK, 10); g.restore(); });
    cap('HUNDREDS OF ADS.', 540, 300, popAt(e, 0.1), { size: 70, rot: -0.04 });
    cap('UNDER 10 MINUTES.', 540, 1620, popAt(e, 0.9), { size: 70, fill: '#9AF0C8', rot: 0.03 });
  } else if (t < TL.end) {   // the hero again, and the orders come in
    const e = t - TL.s7; heroFull(t, { wide: 1, brow: 1, smile: 1, open: 0.35 }, punch(t, TL.s7, 0.08, 0.4) * 1.04);
    V.notifs.forEach(([a, b], i) => notif(i, SIG(prog(e, 0.25 + i * 0.35, 0.5 + i * 0.35)), a, b));
    cap(V.win, 540, 1660, popAt(e, 1.3), { size: 76, rot: -0.04 });
  } else {   // end: the cover again, every panel is now an ad
    const e = t - TL.end; collage(t, TL.end, true);
    const k = popAt(e, 0.7); if (k > 0) { g.save(); g.translate(540, 1530); g.scale(k, k); rr(-330 + 12, -80 + 14, 660, 160, 80); g.fillStyle = DARK; g.fill();
      const gr = g.createLinearGradient(-330, 0, 330, 0); GRAD.forEach((c, i) => gr.addColorStop(i / 2, c)); rr(-330, -80, 660, 160, 80); g.fillStyle = gr; g.fill(); g.lineWidth = 7; g.strokeStyle = DARK; g.stroke();
      small('adrender.app', 0, 26, 76, WHITE, 800); g.restore(); }
    cap('FREE TO START', 540, 1700, popAt(e, 1.0), { size: 54, rot: 0.03 });
  }
  g.restore();
  flash(t, TL.title); flash(t, TL.boom);
}

// ---------- the three payoffs ----------
function boomSwap(t, e) {   // template turns into the finished ad
  g.fillStyle = V.bg5; g.fillRect(-60, -60, W + 120, H + 120);
  burst(540, 900, 760, popAt(e, 0, 0.25), NEON, e * 0.8, 18); burst(540, 900, 560, popAt(e, 0.05, 0.25), '#FFE66D', -e * 0.6, 14);
  const cw = 760, ch = cw * 1.243, z = punch(t, TL.boom, 0.15, 0.4);
  g.save(); g.translate(540, 900); g.scale(z, z); g.translate(-540, -900); rr(540 - cw / 2 + 18, 900 - ch / 2 + 18, cw, ch, 34); g.fillStyle = DARK; g.fill();
  swap(IMG.tpl, IMG.out, SIG(prog(e, 0.05, 0.7)), 540 - cw / 2, 900 - ch / 2, cw, ch, 34, 30); g.restore();
  sticker('BOOM', 540, 230, popAt(e, 0, 0.2), WHITE, INK, 150, -0.1);
}
function boomPhoto(t, e) {   // her photo + product + template = her ad
  g.fillStyle = V.bg5; g.fillRect(-60, -60, W + 120, H + 120);
  const cw = 430, ch = cw * 1.25, k1 = SIG(prog(e, 0, 0.3)), k2 = SIG(prog(e, 0.15, 0.45));
  pic(IMG.g2, 70 - (1 - k1) * 800, 230, cw, ch, 26, DARK, 14); tag('Her photo', 70 + cw / 2 - (1 - k1) * 800, 230 + ch - 44, popAt(e, 0.4, 0.2));
  const vx = W - 70 - cw + (1 - k2) * 800; rr(vx + 14, 244, cw, ch, 26); g.fillStyle = DARK; g.fill(); rr(vx, 230, cw, ch, 26); g.fillStyle = '#F3EEE6'; g.fill();
  drawCover(g, IMG.vest, vx + cw * 0.08, 230 + ch * 0.04, cw * 0.84, ch * 0.92, 18); tag('Product', vx + cw / 2, 230 + ch - 44, popAt(e, 0.55, 0.2));
  sumSign('+', 540, 230 + ch / 2, popAt(e, 0.35, 0.25)); sumSign('=', 540, 230 + ch + 70, popAt(e, 0.6, 0.25));
  const bw = 560, bh = bw * 1.25, bx = 540 - bw / 2, by = 230 + ch + 140, kin = SIG(prog(e, 0.7, 1.0));
  if (kin > 0) { const yy = by + (1 - kin) * 900; rr(bx + 16, yy + 16, bw, bh, 28); g.fillStyle = DARK; g.fill(); reveal(IMG.rtpl, IMG.o7, SIG(prog(e, 1.1, 1.9)), bx, yy, bw, bh, 28);
    tag('Template', bx + bw / 2, yy + bh - 44, popAt(e, 0.8, 0.2) * (1 - SIG(prog(e, 1.1, 1.4)))); }
  sticker('DONE', 860, by + 120, popAt(e, 1.9, 0.25), YEL, INK, 84, 0.1);
}
const CLIPS = [['/how-it-works/video-04.mp4', 0], ['/how-it-works/video-02.mp4', 2.0], ['/how-it-works/video-05.mp4', 0]];
const VID = CLIPS.map(([src, at]) => { const v = document.createElement('video'); v.src = src; v.muted = true; v.playsInline = true; v.preload = 'auto'; v.width = 540; v.height = 960;
  v.addEventListener('loadeddata', () => { if (v.currentTime < at) v.currentTime = at; }, { once: true }); return v; });
function boomVideo(t, e) {   // video ads, playing
  g.fillStyle = V.bg5; g.fillRect(-60, -60, W + 120, H + 120);
  burst(540, 1000, 820, popAt(e, 0, 0.25), NEON, e * 0.5, 18);
  const cw = 310, ch = cw * 16 / 9, gap = 30, x0 = 540 - (3 * cw + 2 * gap) / 2, y0 = 560;
  for (let i = 0; i < 3; i++) {
    const k = SIG(prog(e, 0.05 + i * 0.08, 0.4 + i * 0.08)), x = x0 + i * (cw + gap), y = y0 + (1 - k) * 1400 + (i === 1 ? -50 : 30);
    const v = VID[i], [, at] = CLIPS[i], start = 0.35 + i * 0.08, dur = (v.duration || 5) - 0.08, vt = Math.min(dur, at + Math.max(0, e - start));
    if (A.RENDER) { if (Math.abs(v.currentTime - vt) > 0.02) v.currentTime = vt; }
    else if (e >= start) { if (v.paused) { v.currentTime = vt; v.play().catch(() => {}); } else if (Math.abs(v.currentTime - vt) > 0.3) v.currentTime = vt; }
    rr(x + 14, y + 14, cw, ch, 26); g.fillStyle = DARK; g.fill(); drawCover(g, v.readyState >= 2 ? v : IMG['v' + i], x, y, cw, ch, 26);
    const pk = clamp01((vt - at) / 3); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(x + 22, y + ch - 30, cw - 44, 7); g.fillStyle = WHITE; g.fillRect(x + 22, y + ch - 30, (cw - 44) * pk, 7);
  }
  sticker('VIDEO ADS TOO', 540, 330, popAt(e, 0.1, 0.25), '#FFE14D', INK, 84, -0.06);
}

function render(t) {
  begin();
  if (!(t >= TL.boom && t < TL.s6 && V.boom === boomVideo)) VID.forEach((v, j) => { if (!v.paused) v.pause(); if (v.readyState >= 1 && Math.abs(v.currentTime - CLIPS[j][1]) > 0.05) v.currentTime = CLIPS[j][1]; });
  story(t);
}
window.TOTAL = TOTAL;
const FONTS2 = Promise.all(['400 40px Titan', '400 40px Dafoe'].map(f => document.fonts.load(f).catch(() => {})));
window.ready = FONTS2.then(() => { A.start(TOTAL, render, assets); return window.ready; });
