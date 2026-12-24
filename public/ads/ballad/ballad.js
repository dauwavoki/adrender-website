// It's not you, it's your ad: an 80s power ballad sung to an ad that isn't working. Phone only, 1080x1920.
// spotlight -> headline -> heart -> the logo moves left -> falls apart -> three likes -> chorus -> the winner turns into yours -> hundreds -> end card.
const { g, W, H, TAU, IMG, clamp01, lerp, prog, OUT, MOVE, IO, IN, spring, knock, tw, hash, pulse, rr, circle, fill, stroke, poly, at, card, sprite, heart, star, bolt, measure, fit, text, pop, rise, burst, ring, mk, once, grad, scrim, vignette, grain, said, glow, glowDraw, beam, glowBall, flare, fog, worn } = FILM;
const CX = W / 2, NIGHT = '#0A0320', PINK = '#FF3FA4', CYAN = '#36E6FF', VIOLET = '#8B4DFF', GOLD = '#FFC247';

// when each word is sung (seconds in the ad)
const L = {
  spoken: [["This", 0.16], ["one’s", 0.4], ["for", 0.64], ["/", 0], ["an", 0.8], ["ad", 0.96], ["/", 0], ["I", 2.16], ["used", 2.32], ["to", 2.56], ["run.", 2.72]],
  headline: [["I", 3.46], ["gave", 3.66], ["you", 4.14], ["a", 4.46], ["headline", 4.72]],
  heart: [["I", 6.32], ["gave", 6.52], ["you", 6.98], ["my", 7.24], ["heart", 7.6]],
  left: [["I", 9.18], ["moved", 9.34], ["your", 9.74], ["logo", 10.06], ["a", 10.64], ["bit", 10.78], ["to", 11.16], ["the", 11.34], ["left", 11.52]],
  apart: [["And", 12.04], ["you", 12.26], ["still", 12.54], ["fell", 12.92], ["apart", 13.3]],
  likes: [["You", 15.14], ["got", 15.48], ["three", 15.8], ["likes", 16.24]],
  mom: [["And", 17.7], ["two", 17.92], ["were", 18.36], ["my", 18.68], ["mom", 19.04]],
  ad1: [["AdRender", 21.25], ["AdRender", 22.69]],
  winner: [["Took", 24.67], ["a", 24.89], ["winner", 25.05], ["and", 25.45], ["made", 25.77], ["it", 26.17], ["mine", 26.47]],
  ad2: [["AdRender", 27.01], ["AdRender", 28.39]],
  hundreds: [["Hundreds", 30.19], ["of", 30.63], ["ads", 30.81], ["and", 31.15], ["I’m", 31.33], ["doing", 31.47], ["just", 31.87], ["fine", 32.05]],
  under: [["Under", 32.44], ["ten", 32.55], ["minutes", 32.91]],
};
const S = { headline: 3.2, heart: 6.1, left: 8.95, apart: 11.92, likes: 14.85, fill: 20.15, ad1: 21.17, winner: 24.4, ad2: 26.92, hundreds: 29.95, under: 32.4, end: 34.9 };
const TOTAL = 39.6;
// the spoken lines and the song: [take, from, to (seconds in the take), when it plays]
const VO = [["ballad-spoken", 0.05, 3.1, 0.05], ["ballad-spoken", 4.05, 5.35, 35.45], ["ballad-spoken", 5.5, 6.56, 36.85]];
const MUSIC = [["ballad-song", 0, 18.7, 2.2, 1, 0.01, 0.35], ["ballad-song", 19.5, 33.2, 20.95, 1, 0.05, 0.3]];
const MUSIC_LEVEL = -14, DUCK = 4;

// ---------- the look ----------
function night(c0 = '#05010F', c1 = '#2A0A56', c2 = '#7A1470') { g.fillStyle = grad(0, H, [[0, c0], [0.6, c1], [1, c2]]); g.fillRect(0, 0, W, H); }
function stars(t, n = 60, y1 = 1000) { for (let i = 0; i < n; i++) { const b = 0.5 + 0.5 * Math.sin(t * (1 + hash(i) * 3) + i * 9); g.fillStyle = `rgba(255,255,255,${(0.25 + 0.75 * b).toFixed(2)})`; const r = 1.5 + hash(i + 7) * 3.5; g.fillRect(hash(i + 30) * W, hash(i + 60) * y1, r, r); } }
// laser floor running towards you
function floor(t, hy, c = PINK, speed = 1) {
  g.save(); g.beginPath(); g.rect(0, hy, W, H - hy); g.clip(); g.fillStyle = grad(hy, H, [[0, '#3B0A5E'], [1, '#0A0220']]); g.fillRect(0, hy, W, H - hy);
  g.strokeStyle = c; for (let i = 0; i < 16; i++) { const k = ((i + t * speed) % 16) / 16, y = hy + (H - hy) * Math.pow(k, 2.6); g.globalAlpha = 0.25 + 0.75 * k; g.lineWidth = 1.5 + k * 7; g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  g.globalAlpha = 0.85; for (let i = -14; i <= 14; i++) { g.lineWidth = 3.5; g.beginPath(); g.moveTo(CX + i * 34, hy); g.lineTo(CX + i * 330, H); g.stroke(); } g.restore();
  glowBall(CX, hy, 760, c, 0.45);
}
function sun(y, r, t) {
  glowBall(CX, y, r * 2.1, '#FF4FA0', 0.75);
  g.save(); g.beginPath(); for (let i = 0; i < 9; i++) { const b = y + r * (0.02 + i * 0.125), h = 8 + i * 4.4; g.rect(CX - r, i ? b - r * 0.125 + (h - 4.4) : y - r, r * 2, i ? r * 0.125 - (h - 4.4) + 0 : r * 1.02); } g.clip();
  circle(CX, y, r); g.fillStyle = grad(y - r, y + r, [[0, '#FFF08A'], [0.45, '#FF9A4D'], [1, '#FF2F92']]); g.fill(); g.restore();
}
function mountains(y, c) { g.fillStyle = c; g.beginPath(); g.moveTo(0, y); for (let i = 0; i <= 14; i++) g.lineTo(i * W / 14, y - 30 - hash(i + 3) * (i < 4 || i > 10 ? 190 : 60)); g.lineTo(W, y); g.closePath(); g.fill(); }
function rain(t, n = 90, c = 'rgba(170,200,255,.5)') { g.save(); g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); for (let i = 0; i < n; i++) { const x = hash(i) * 1300 - 60, y = ((hash(i + 5) * 2200 + t * (1700 + hash(i + 9) * 900)) % 2200) - 150, l = 50 + hash(i + 2) * 70; g.moveTo(x, y); g.lineTo(x - l * 0.16, y + l); } g.stroke(); g.restore(); }
// words written as neon, one after another; list like L.x, lines broken by '/'
function neon(list, x, y, size, t, o = {}) {
  const lines = [[]]; list.forEach(w => w[0] === '/' ? lines.push([]) : lines[lines.length - 1].push(w));
  lines.forEach((ln, k) => {
    const st = { ...o, ...(o.lines?.[k] || {}) }, f = st.f || (st.kind === 'chrome' ? 'Titan' : 'Dafoe'), m = { f, w: 400, ls: 0 };
    const z = Math.round(fit(ln.map(w => w[0]).join(' '), st.size || size, 960, m)), sp = z * (f === 'Dafoe' ? 0.2 : 0.28), ws = ln.map(w => measure(w[0], z, m)), tot = ws.reduce((a, b) => a + b, 0) + sp * (ln.length - 1); let cx = x - tot / 2;
    ln.forEach((w, i) => { const q = OUT(prog(t, w[1] - 0.04, w[1] + (f === 'Dafoe' ? 0.34 : 0.22))); if (q > 0) at(cx + ws[i] / 2, y + k * size * (o.lh || 1.0), { s: f === 'Dafoe' ? 1 : lerp(1.6, 1, q), r: o.r || 0 }, () => glowDraw(glow(w[0], z, st), f === 'Dafoe' ? q : 1)); cx += ws[i] + sp; });
  });
}
const old = () => once('old', () => worn(IMG.a7, 640, 795));
// a gold picture frame, w x h inside, centred on 0,0
function frame(w, h, b = 46) {
  g.fillStyle = grad(-h / 2, h / 2, [[0, '#FFE9A3'], [0.25, '#C98A2B'], [0.5, '#FFF2C2'], [0.75, '#A8661B'], [1, '#FFD978']]); rr(-w / 2 - b, -h / 2 - b, w + b * 2, h + b * 2, 14); g.fill();
  rr(-w / 2 - b * 0.55, -h / 2 - b * 0.55, w + b * 1.1, h + b * 1.1, 8); stroke('rgba(90,45,5,.6)', 6); rr(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, 4); g.fillStyle = '#4B2607'; g.fill();
  for (const [a, c] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) star(a * (w / 2 + b / 2), c * (h / 2 + b / 2), b * 0.9, '#FFF0B8', 0.4, 8, 0.6);
}

// ---------- the scenes ----------
function sSpot(t) {
  g.fillStyle = '#04010A'; g.fillRect(0, 0, W, H);
  const on = t > 0.12 ? 1 : 0; if (on) { beam(CX, -80, 0, 1900, 900, '#BFD0FF', 0.55); g.beginPath(); g.ellipse(CX, 1640, 430, 92, 0, 0, TAU); g.fillStyle = 'rgba(190,205,255,.35)'; g.fill(); }
  fog(t, 1600, '#8EA0FF', on ? 0.9 : 0.25);
  // the old ad on a bar stool, in its gold frame
  [[-150, 1660], [150, 1660], [-60, 1690], [70, 1690]].forEach(([x, y]) => { g.beginPath(); g.moveTo(CX + x * 0.6, 1330); g.lineTo(CX + x, y); stroke(on ? '#2C2747' : '#0C0918', 16); }); rr(CX - 165, 1304, 330, 40, 20); fill(on ? '#4A3A6E' : '#141025');
  at(CX, 1010 + Math.sin(t * 1.4) * 3, { s: 0.74, r: -0.03 }, () => { frame(560, 696); g.drawImage(old(), -280, -348, 560, 696); if (!on) { g.fillStyle = 'rgba(4,1,10,.86)'; g.fillRect(-340, -410, 680, 820); } });
  // the microphone waits in front
  g.beginPath(); g.moveTo(830, 1920); g.lineTo(830, 900); stroke('#1A1530', 20); at(830, 880, { r: -0.5 }, () => { rr(-26, 0, 52, 190, 24); fill('#2B2544'); circle(0, -20, 62); g.fillStyle = grad(-80, 40, [[0, '#F2F4FF'], [1, '#6E6A92']]); g.fill(); for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(-58, -20 + i * 20); g.lineTo(58, -20 + i * 20); stroke('rgba(20,15,40,.45)', 4); } rr(-66, 24, 132, 22, 8); fill('#C9CBE8'); });
  if (on) flare(812, 842, 120, '#DDE6FF', 0.8, t * 0.3);
  said(L.spoken, CX, 300, 112, t, { f: 'Newsreader', it: true, w: 500, c: '#FFFFFF', ls: -0.025, lh: 1.02 });
}
function sHeadline(t) {
  const lt = t - S.headline; night('#05010F', '#1B0B52', '#5B1280'); stars(t); beam(150, -60, -0.28 + Math.sin(t) * 0.08, 2100, 700, VIOLET, 0.55); beam(930, -60, 0.28 - Math.sin(t * 1.1) * 0.08, 2100, 700, PINK, 0.5);
  // the picture turns slowly in a soft oval, the way the videos did it
  g.save(); g.beginPath(); g.ellipse(CX, 1120, 420, 560, 0, 0, TAU); g.clip(); g.fillStyle = '#1A0B3C'; g.fillRect(0, 0, W, H);
  at(CX, 1120, { s: 1.32 + lt * 0.05, r: 0.05 - lt * 0.03 }, () => g.drawImage(old(), -320, -398, 640, 796)); g.fillStyle = 'rgba(80,20,160,.22)'; g.fillRect(0, 0, W, H); g.restore();
  g.beginPath(); g.ellipse(CX, 1120, 420, 560, 0, 0, TAU); stroke('#FFE2A8', 12); glowBall(CX, 1120, 760, VIOLET, 0.35);
  flare(790, 740, 190, '#FFD9F2', 1, t * 0.4); flare(250, 1480, 120, '#CFE4FF', 0.9, -t * 0.3); fog(t, 1700, '#C58BFF', 0.9);
  neon([...L.headline.slice(0, 3), ['/', 0], ...L.headline.slice(3)], CX, 330, 190, t, { r: -0.05, c: PINK });
}
function sHeart(t) {
  const lt = t - S.heart, beat = pulse(lt % 0.92, 0, 0.18) + 0.6 * pulse(lt % 0.92, 0.22, 0.18); night('#060112', '#3A0644', '#A3124F'); stars(t, 40);
  for (let i = 0; i < 7; i++) beam(CX, 1080, i / 7 * TAU + t * 0.14, 1700, 330, i % 2 ? '#FF2F6E' : VIOLET, 0.34);
  at(CX, 1110, { s: 1 + 0.06 * beat }, () => { for (let k = 3; k >= 0; k--) heart(0, 0, 740 + k * 86, ['#FF9CC4', '#FF3F7F', '#D1105A', '#7A0A45'][k]); heart(0, 0, 700, '#FF2459'); });
  at(CX, 1120, { r: -0.12 + Math.sin(t * 2) * 0.04, s: 1 + 0.03 * beat }, () => sprite(IMG.shoe, 0, 0, 700));
  flare(300, 860, 170 + 90 * beat, '#FFFFFF', 1, t * 0.5); flare(800, 1400, 110, '#FFD6E8', 0.9, -t * 0.4); fog(t, 1760, '#FF7FB4', 0.8);
  neon([...L.heart.slice(0, 3), ['/', 0], ...L.heart.slice(3)], CX, 330, 190, t, { r: -0.05, c: '#FF5A8C' });
}
function sLeft(t) {
  const lt = t - S.left; night('#02030F', '#0B1E63', '#1E4FA8'); rain(t);
  const mv = MOVE(prog(t, L.left[3][1], L.left[8][1] + 0.35)), x = lerp(60, -34, mv);
  at(CX, 1130, { s: 1.04 + lt * 0.012 }, () => {
    glowBall(0, 0, 900, '#3F8CFF', 0.4); rr(-380, -430, 760, 860, 20); fill('#F4EFE4'); rr(-380, -430, 760, 860, 20); g.save(); g.clip();
    g.setLineDash([16, 14]); for (const q of [-380 + 253, -380 + 507]) { g.beginPath(); g.moveTo(q, -430); g.lineTo(q, 430); stroke('rgba(255,63,164,.4)', 4); } g.beginPath(); g.moveTo(-380, 0); g.lineTo(380, 0); stroke('rgba(255,63,164,.4)', 4); g.setLineDash([]);
    sprite(IMG.shield, x, 0, 430); g.restore();
    rr(x - 236, -262, 472, 524, 4); stroke('#1E7BFF', 7); [[-236, -262], [236, -262], [-236, 262], [236, 262]].forEach(([a, b]) => { rr(x + a - 15, b - 15, 30, 30, 4); fill('#fff'); stroke('#1E7BFF', 6); });
    if (mv > 0) at(x, 336, {}, () => T_pill(`${Math.round(-94 * mv)} px`, 46, '#1E7BFF', '#fff'));
    g.save(); g.translate(x + 196, 214); poly([[0, 0], [0, 104], [27, 80], [46, 124], [68, 114], [49, 71], [86, 68]]); fill('#fff'); stroke('#17101F', 9); fill('#fff'); g.restore();
  });
  rain(t + 3, 40, 'rgba(220,235,255,.6)'); flare(170, 660, 110, '#CFE4FF', 0.8, t * 0.4);
  neon([...L.left.slice(0, 4), ['/', 0], ...L.left.slice(4)], CX, 320, 180, t, { r: -0.04, c: '#4FA8FF', lh: 1.06 });
}
const T_pill = FILM.pill;
// the picture breaks into triangles
const SHARDS = (() => { const P = [], n = 5, m = 6; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) P.push([(i + (i > 0 && i < n ? (hash(i * 7 + j * 13) - 0.5) * 0.7 : 0)) / n, (j + (j > 0 && j < m ? (hash(i * 3 + j * 5 + 2) - 0.5) * 0.7 : 0)) / m]); const T = []; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; T.push([P[a], P[b], P[c]], [P[b], P[d], P[c]]); } return T; })();
function sApart(t) {
  const br = L.apart[4][1], q = Math.max(0, t - br), fl = t > br && t < br + 0.1; night('#02010A', '#24083F', '#4B0A52'); rain(t, 120);
  if ((t > S.apart && t < S.apart + 0.09) || fl) { g.fillStyle = '#EDE6FF'; g.fillRect(0, 0, W, H); }
  // lightning
  if (q > 0 && q < 0.5 && Math.floor(q * 24) % 3 !== 1) { g.beginPath(); let x = 760, y = 0; g.moveTo(x, y); for (let i = 0; i < 11; i++) { x += (hash(i + Math.floor(q * 12)) - 0.56) * 170; y += 78; g.lineTo(x, y); } stroke('#FFFFFF', 11); glowBall(620, 420, 700, '#B9A2FF', 0.8); }
  const w = 700, h = 870, s = 1 - Math.exp(-q * 1.5), shake = q ? 0 : knock(t - S.apart, 9, 3) * 10;
  SHARDS.forEach((T3, i) => {
    const mx = (T3[0][0] + T3[1][0] + T3[2][0]) / 3 - 0.5, my = (T3[0][1] + T3[1][1] + T3[2][1]) / 3 - 0.5, v = 0.6 + hash(i) * 0.9;
    g.save(); g.translate(CX + shake + mx * w + mx * 1100 * s * v, 1130 + my * h + my * 620 * s * v + q * q * 150 * v - s * 60); g.rotate((hash(i + 9) - 0.5) * 3.2 * s); const sq = Math.cos(q * (1 + hash(i + 4) * 2.4)); g.scale(q ? Math.max(0.25, Math.abs(sq)) : 1, 1);
    g.beginPath(); T3.forEach((p, k) => { const X = (p[0] - 0.5 - mx) * w, Y = (p[1] - 0.5 - my) * h; k ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); g.save(); g.clip(); g.drawImage(old(), -w / 2 - mx * w, -h / 2 - my * h, w, h); g.restore(); if (q) stroke('rgba(255,255,255,.75)', 3); g.restore();
  });
  if (q > 0) for (let i = 0; i < 8; i++) flare(CX + (hash(i) - 0.5) * 900 * (0.4 + s), 1100 + (hash(i + 5) - 0.5) * 900, 90 * Math.abs(Math.sin(q * 5 + i * 2)), '#E9DCFF', 0.9, i);
  fog(t, 1760, '#9B7BFF', 0.8); neon([...L.apart.slice(0, 3), ['/', 0], ...L.apart.slice(3)], CX, 330, 190, t, { r: -0.05, c: '#B78BFF' });
}
function sLikes(t) {
  const lt = t - S.likes, M = L.mom[0][1] - 0.15, m = t >= M; night('#060112', '#30084D', '#7C0F63'); stars(t, 40); fog(t, 1780, '#D77BFF', 0.7);
  const n = [L.likes[1][1], L.likes[2][1], L.likes[3][1]];
  if (!m) { const c = n.filter(q => t >= q).length; if (c) { const z = spring(t - n[c - 1], 2.6, 9); at(CX, 1330, { s: lerp(1.7, 1, z) }, () => glowDraw(glow(String(c), 900, { kind: 'chrome' }))); } }
  // the three likes, then who they came from
  [['Mom', '#FFB02E'], ['Mom’s iPad', '#36E6FF'], ['You, by accident', '#FF5A8C']].forEach(([who, c], i) => {
    const a = m ? M + 0.02 + [0, L.mom[1][1] - M, L.mom[4][1] - M + 0.25][i] : n[i], q = spring(t - a, 2.4, 8); if (q <= 0) return;
    if (!m) { const hx = CX + (i - 1) * 270; at(hx, 1600, { s: q }, () => { heart(0, 0, 250, '#fff'); heart(0, 0, 200, '#FF2459'); }); flare(hx - 40, 1560, 90 * q, '#fff', 0.8, t); return; }
    at(CX, 900 + i * 290, { s: q, r: (i - 1) * 0.014 }, () => { rr(-460, -118, 920, 236, 60); fill('rgba(20,6,48,.92)'); stroke(c, 7); circle(-315, 0, 78); fill(c); text(who[0], -315, 32, 92, { w: 800, c: '#14062F' }); text(who, -205, -6, fit(who, 66, 480, { w: 800 }), { a: 'left', w: 800, c: '#fff' }); text('liked your ad', -205, 60, 46, { a: 'left', w: 500, c: '#C9B6E8', ls: -0.01 }); heart(372, 2, 104, '#FF2459'); });
  });
  if (m) neon([...L.mom.slice(0, 3), ['/', 0], ...L.mom.slice(3)], CX, 330, 190, t, { r: -0.05, c: GOLD }); else neon([...L.likes.slice(0, 2), ['/', 0], ...L.likes.slice(2)], CX, 330, 190, t, { r: -0.05, c: PINK });
}
function sFill(t) {   // the drum fill: hard cuts on every hit
  const k = (t - S.fill) / (S.ad1 - S.fill), i = Math.min(3, Math.floor(k * 4)); g.fillStyle = [PINK, CYAN, VIOLET, '#FFFFFF'][i]; g.fillRect(0, 0, W, H);
  at(CX, 960, { s: 1 + i * 0.7, r: (i % 2 ? 1 : -1) * 0.1 }, () => bolt(0, 0, 760, i === 3 ? '#0A0320' : '#FFFFFF'));
}
function sName(t, st, words, alt) {
  const lt = t - st, a = words[0][1], b = words[1][1], hit = t - a, hit2 = t - b, hy = 1240; night(alt ? '#02051A' : '#0B0230', alt ? '#0B2C7A' : '#4A0E86', alt ? '#13A7C9' : '#FF5B8D'); stars(t, 50, 900);
  sun(900, 400, t); mountains(hy + 4, alt ? '#041033' : '#1D0545'); floor(t, hy, alt ? CYAN : PINK, 5);
  for (let i = 0; i < 6; i++) beam(i * 216, -40, Math.sin(t * 2.2 + i * 1.1) * 0.5, 1700, 300, [PINK, CYAN, VIOLET][i % 3], 0.42);
  const k = spring(hit + 0.03, 2.2, 8); at(CX, 560, { s: lerp(2.6, 1, OUT(prog(hit, -0.05, 0.18))), r: 0 }, () => { if (hit > -0.05) FILM.A.logo(g, 0, 0, 360 * (1 + 0.05 * Math.max(0, knock(hit, 4, 5)))); });
  if (hit > -0.05) at(CX + knock(hit, 11, 9) * 22, 1000, { s: lerp(2.4, 1, OUT(prog(hit, -0.05, 0.16))) }, () => glowDraw(glow('AdRender', 186, { kind: 'chrome', glow: alt ? CYAN : PINK })));
  // the crowd sings it back, on the floor
  if (hit2 > -0.05) for (let i = 0; i < 3; i++) { const q = OUT(prog(hit2, i * 0.09 - 0.05, i * 0.09 + 0.2)); if (q > 0) at(CX, 1330 + i * 170, { s: q * (0.62 + i * 0.16) }, () => glowDraw(glow('AdRender', 186, { f: 'Titan', c: [CYAN, PINK, GOLD][i], core: 'rgba(0,0,0,0)' }))); }
  flare(CX - 330 + (lt % 1.4) * 480, 930, 260, '#FFFFFF', 1, t * 0.7); if (hit > 0 && hit < 0.09) { g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); }
  crowd(t, 0.55); burst(t, a, 40, CX, 1000, 2100, 1.5, (i, x, y, r, s) => star(x, y, (22 + hash(i) * 30) * s, [GOLD, '#fff', PINK, CYAN][i % 4], r), 700, 5);
}
function crowd(t, k = 1) {   // hands in the air, some with a light
  g.save(); g.translate(0, (1 - k) * 300); for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) {
    const x = i * 134 + (r ? -40 : 30), y = 1790 + r * 90 + hash(i + r * 9) * 40, sw = Math.sin(t * 3.1 + hash(i) * 0.6) * 0.17, c = r ? '#06010F' : '#15062F', u = 190 + hash(i + 3 + r) * 110;
    circle(x, y, 62); fill(c); rr(x - 88, y + 40, 176, 300, 70); fill(c); g.save(); g.translate(x + 62, y + 60); g.rotate(sw + 0.1); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -u); stroke(c, 42); rr(-30, -u - 46, 60, 60, 22); fill(c); for (let f = 0; f < 4; f++) { rr(-31 + f * 16, -u - 84 + Math.abs(f - 1.5) * 8, 13, 56, 7); fill(c); } g.save(); g.translate(26, -u - 14); g.rotate(0.7); rr(-7, -44, 15, 50, 7); fill(c); g.restore();
    if ((i + r) % 3 === 0) { rr(-10, -u - 82, 20, 50, 6); fill('#C9CBE8'); g.beginPath(); g.moveTo(-15, -u - 82); g.quadraticCurveTo(-18, -u - 118, Math.sin(t * 13 + i) * 7, -u - 152); g.quadraticCurveTo(18, -u - 118, 15, -u - 82); g.closePath(); fill(GOLD); glowBall(0, -u - 112, 130, '#FFB347', 0.9); } g.restore();
  } g.restore();
}
function sWinner(t) {
  const F = L.winner[4][1] - 0.05, q = IO(prog(t, F, F + 0.62)), back = q > 0.5; night('#0B0230', '#5A1190', '#FF5B8D'); for (let i = 0; i < 9; i++) beam(CX, 1090, i / 9 * TAU + t * 0.35, 1800, 300, i % 2 ? GOLD : PINK, 0.36);
  const come = spring(t - S.winner, 1.8, 6), sx = Math.cos(q * Math.PI), w = 760, h = back ? 943 : 760, z = 1 + 0.1 * Math.sin(q * Math.PI);
  glowBall(CX, 1090, 800, back ? GOLD : VIOLET, 0.55);
  at(CX, 1090 + (1 - come) * 1200, { sx: Math.max(0.02, Math.abs(sx)) * z, sy: z, r: Math.sin(t * 1.6) * 0.02 }, () => { rr(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, 40); fill('#fff'); card(back ? IMG.out : IMG.win, w, h, 28, null); });
  if (!back) at(300, 720, { s: spring(t - L.winner[2][1], 2.4, 8), r: -0.08 }, () => T_pill('A winning ad', 58, '#D4FF3A', '#17101F', { w: 800, shade: '#17101F' }));
  else at(760, 1530, { s: spring(t - F - 0.45, 2.4, 8), r: 0.06 }, () => T_pill('Your ad', 74, PINK, '#fff', { w: 800, shade: '#17101F' }));
  burst(t, F + 0.3, 46, CX, 1090, 2300, 1.4, (i, x, y, r, s) => i % 2 ? star(x, y, (26 + hash(i) * 34) * s, [GOLD, '#fff'][i % 4 > 1 ? 1 : 0], r) : heart(x, y, (40 + hash(i) * 50) * s, PINK, r * 0.3), 600, 8);
  if (back) { flare(830, 720, 260, '#fff', 1, t * 0.6); flare(230, 1440, 170, '#FFE7A8', 1, -t * 0.5); }
  neon([...L.winner.slice(0, 3), ['/', 0], ...L.winner.slice(3)], CX, 330, 170, t, { r: -0.05, c: back ? GOLD : PINK, lh: 1.05 });
}
const ADS = ['a1', 'a4', 'out', 'a6', 'a2', 'a8', 'a13', 'a5', 'a11', 'a3', 'a12', 'a9', 'a10', 'a7'];
function sHundreds(t) {   // flying through them
  const lt = t - S.hundreds; night('#04011A', '#1A0A55', '#3E0E77'); const D = 5200, z0 = lt * 1500, P = [];
  for (let i = 0; i < 96; i++) { const ring = i % 8, a = ring / 8 * TAU + Math.floor(i / 8) * 0.39 + t * 0.12, d = (((Math.floor(i / 8) * 433 + hash(i) * 200 - z0) % D) + D) % D + 160; P.push([d, a, i]); }
  P.sort((a, b) => b[0] - a[0]).forEach(([d, a, i]) => { const s = 900 / d, R = 820 + hash(i + 3) * 200, x = CX + Math.cos(a) * R * s, y = 1060 + Math.sin(a) * R * 1.35 * s; if (x < -700 || x > W + 700 || y < -900 || y > H + 900) return; at(x, y, { s, r: Math.sin(t + i) * 0.08 }, () => { card(IMG[ADS[i % ADS.length]], 460, 572, 26, null, 0, 9); if (d > 2400) { rr(-239, -295, 478, 590, 34); fill(`rgba(20,8,70,${Math.min(0.8, (d - 2400) / 3000).toFixed(2)})`); } }); });
  glowBall(CX, 1060, 420, '#FF7AC8', 0.9); flare(CX, 1060, 360 + 80 * Math.sin(t * 9), '#fff', 1, t * 0.6); scrim(0, 640, 'rgba(8,2,30,.92)', 'rgba(8,2,30,0)');
  const two = t >= L.hundreds[3][1] - 0.05;
  if (!two) neon([L.hundreds[0], ['/', 0], ...L.hundreds.slice(1, 3)], CX, 300, 215, t, { kind: 'chrome', lh: 0.95 }); else neon([...L.hundreds.slice(3, 5), ['/', 0], ...L.hundreds.slice(5)], CX, 320, 185, t, { r: -0.05, c: CYAN, lh: 1.05 });
}
function sUnder(t) {
  const lt = t - S.under; night('#02020F', '#14104A', '#5A1190'); for (let i = 0; i < 6; i++) beam(i * 216, -40, Math.sin(t * 2 + i) * 0.45, 2000, 300, [PINK, CYAN, GOLD][i % 3], 0.4);
  const s = 9 * 60 + 40 + Math.min(19, Math.floor(lt * 7)), v = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  at(CX, 1040, { s: 1 + 0.02 * Math.sin(t * 12) }, () => { rr(-440, -240, 880, 480, 46); fill('#0A0418'); stroke('#FF3FA4', 12); glowBall(0, 0, 640, '#FF3050', 0.35); g.translate(0, 118); glowDraw(glow(v, 330, { f: 'Titan', c: '#FF3B4E', core: '#FFD9D0' })); });
  at(CX, 1370, { s: spring(lt - 0.3, 2.4, 8) }, () => T_pill('hundreds of ads made', 54, '#fff', '#17101F', { w: 700 }));
  neon([L.under[0], ['/', 0], ...L.under.slice(1)], CX, 330, 215, t, { kind: 'chrome', glow: CYAN, lh: 0.95 }); fog(t, 1700, '#FF9BD2', 0.7); crowd(t, prog(lt, 0, 0.3) * 1);
}
function sEnd(t) {
  const lt = t - S.end; night('#0B0230', '#4A0E86', '#FF5B8D'); stars(t, 50, 900); for (let i = 0; i < 5; i++) beam(i * 270, -40, Math.sin(t * 0.9 + i * 1.3) * 0.35, 1900, 320, [PINK, CYAN, VIOLET][i % 3], 0.34); crowd(t, 0.45); scrim(1300, 1560, 'rgba(11,2,48,0)', 'rgba(11,2,48,.5)'); scrim(1560, 1760, 'rgba(11,2,48,.5)', 'rgba(11,2,48,0)');
  const k = spring(lt - 0.05, 2.2, 7); at(CX, 440, { s: k }, () => FILM.A.logo(g, 0, 0, 300)); at(CX, 790, { s: lerp(1.8, 1, OUT(prog(lt, 0.1, 0.35))) }, () => { if (lt > 0.1) glowDraw(glow('AdRender', 190, { kind: 'chrome' })); });
  neon([['It’s', S.end + 0.6], ['not', S.end + 0.85], ['you.', S.end + 1.15], ['/', 0], ['It’s', S.end + 2.03], ['your', S.end + 2.25], ['ad.', S.end + 2.5]], CX, 985, 150, t, { r: -0.04, c: PINK, lh: 1.02 });
  const b = spring(lt - 2.75, 2.4, 7), press = pulse(lt, 3.5, 0.24); at(CX, 1330, { s: b * (1 - 0.07 * press) }, () => { rr(-280, -71, 560, 142, 71); const q = g.createLinearGradient(-280, 0, 280, 0); q.addColorStop(0, '#3F7DF5'); q.addColorStop(0.5, '#8E58F0'); q.addColorStop(1, '#FF7F2E'); fill(q); stroke('#fff', 6); text('Start free', 0, 20, 58, { c: '#fff', w: 700 }); });
  rise('adrender.app', CX, 1500, 72, t, S.end + 2.95, { c: '#fff', w: 700 }); rise('Free to start. No credit card needed.', CX, 1562, 39, t, S.end + 3.1, { c: '#F3D9FF', w: 500, ls: -0.015 }); flare(760, 700, 200, '#fff', 1, t * 0.6); ring(CX, 1330, prog(lt, 3.6, 4.05), 60, 420, '#fff', 16);
}
function render(t) {
  if (t < S.headline) sSpot(t); else if (t < S.heart) sHeadline(t); else if (t < S.left) sHeart(t); else if (t < S.apart) sLeft(t); else if (t < S.likes) sApart(t); else if (t < S.fill) sLikes(t); else if (t < S.ad1) sFill(t);
  else if (t < S.winner) sName(t, S.ad1, L.ad1, 0); else if (t < S.ad2) sWinner(t); else if (t < S.hundreds) sName(t, S.ad2, L.ad2, 1); else if (t < S.under) sHundreds(t); else if (t < S.end) sUnder(t); else sEnd(t);
  vignette(0.35); grain(t, 0.1);
}
TOON.start(TOTAL, render, { win: '/ads/assets/win-shoe.webp' });
