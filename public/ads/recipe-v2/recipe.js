// Today's recipe: a tiny cooking show that bakes winning ads. Phone only, 1080x1920.
// the dish -> 1 ad that already works, sliced -> your brand, to taste -> 1 product, fresh -> mix -> render -> the cake -> chef's kiss -> end card.
const { g, W, H, WHITE, IMG, TAU, clamp01, lerp, prog, drawCover, OUT, MOVE, IO, IN, BACK, spring, knock, tw, keys, hash, pulse, rr, circle, fill, stroke, poly, at, card, sprite, star, bolt, rays, burst, ring, measure, fit, text, pop, pill, hand, clip, talk, endCard, fan } = TOON;
const INK = '#2B130D', BUTTER = '#FFC83A', BUTTER2 = '#FFBB1F', TOMATO = '#EB4428', TEAL = '#0F7F7C', TEAL2 = '#0B6E6C', CREAM = '#FFF3DC', DOUGH = '#FFE3A6', MINT = '#BDEBD6', PINK = '#FF9DB0', SKIN = '#F6B88F';
const BLUE = '#3F7DF5', VIOLET = '#8E58F0', ORANGE = '#FF7F2E';
const CX = W / 2;
const S = { dish: 0, slice: 3.45, brand: 9.65, product: 12.65, mix: 19.0, oven: 20.8, cake: 25.35, kiss: 29.0, end: 31.15 };
const TOTAL = 34.6;
const LIFT = 1.35, CHOPS = [7.4, 8.1, 8.98, 9.14], PLOP = 17.75, PRESS = 21.65, DING = 24.6, KISS = 29.75;
// the voice: [from, to in the recorded take, when it plays here]
const VO = { rate: 1.06, cuts: [[0.08, 1.31, 0.1], [1.77, 3.93, 1.42], [4.54, 7.25, 3.55], [7.61, 8.72, 6.3], [8.97, 9.38, 7.65], [9.64, 10.44, 8.2], [10.98, 12.75, 9.75], [13.07, 14.22, 11.5], [14.72, 17.03, 12.75], [17.45, 18.31, 15.05], [18.73, 19.4, 16.3], [20.0, 20.68, 18.3], [21.21, 21.97, 19.1], [22.42, 24.79, 20.85], [25.11, 26.16, 23.35], [26.66, 28.58, 24.75], [28.8, 29.75, 26.75], [29.92, 31.16, 27.72], [31.45, 32.72, 29.1], [33.12, 33.88, 31.4], [34.11, 35.53, 32.25]] };
const T = { f: 'Titan', w: 400 };

// ---------- pieces ----------
let SHEET;   // the winning ad with its fruit sticker, ready to be sliced
function build() {
  SHEET = document.createElement('canvas'); SHEET.width = SHEET.height = 800; const x = SHEET.getContext('2d'); x.drawImage(IMG.tpl, 0, 0, 800, 800);
  x.translate(704, 92); x.scale(.86, .86); x.rotate(0.12); x.fillStyle = INK; x.beginPath(); x.arc(5, 7, 100, 0, TAU); x.fill(); x.fillStyle = TOMATO; x.beginPath(); x.arc(0, 0, 100, 0, TAU); x.fill(); x.strokeStyle = WHITE; x.lineWidth = 7; x.beginPath(); x.arc(0, 0, 85, 0, TAU); x.stroke();
  x.fillStyle = WHITE; x.textAlign = 'center'; x.font = '52px Titan'; x.fillText('100M+', 0, 6); x.font = '30px Titan'; x.fillText('real ads', 0, 42);
}
const line = (pts, c, w) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); stroke(c, w); };
const oval = (x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0, a), Math.max(0, b), r, 0, TAU); };
const inked = (c, w = 11) => { fill(c); stroke(INK, w); };
function tiles(c1, c2, s = 180) { g.fillStyle = c1; g.fillRect(0, 0, W, H); for (let y = 0; y * s < H; y++) for (let x = 0; x * s < W; x++) if ((x + y) % 2) { rr(x * s + 7, y * s + 7, s - 14, s - 14, 22); fill(c2); } }
// the recipe line at the top: a swinging paper label with the amount in a red dot
function label(t, t0, amount, l1, l2) {
  const k = spring(t - t0, 2.2, 6.5); if (k <= 0) return; const sw = Math.sin((t - t0) * 2.4) * 0.008;
  const s1 = 100, w1 = measure(l1, s1, T), s2 = 100, w2 = l2 ? measure(l2, s2, T) : 0, w = Math.max(w1, w2) + 250, h = l2 ? 300 : 190;
  at(CX, 320, { s: k * Math.min(1, 1000 / w), r: -0.03 + sw + (1 - k) * 0.4 }, () => {
    rr(-w / 2 + 14, -h / 2 + 16, w, h, 34); fill(INK); rr(-w / 2, -h / 2, w, h, 34); inked(CREAM, 10);
    text(l1, -w / 2 + 200, l2 ? -20 : 36, s1, { ...T, a: 'left', c: INK }); if (l2) text(l2, -w / 2 + 200, 96, s2, { ...T, a: 'left', c: TOMATO });
    circle(-w / 2 + 100, 0, 72); inked(TOMATO, 10); g.translate(-w / 2 + 100, 0); amount();
  });
}

// the chef. 0,0 is the middle of the face
function chef(t, o = {}) {
  const lk = o.look || [0, 0], bl = (t % 2.7) > 2.58 ? 0.1 : 1, br = o.brow || 0, bob = Math.sin(t * 3) * 5;
  // shoulders and jacket
  g.beginPath(); g.moveTo(-430, 760); g.bezierCurveTo(-430, 420, -300, 300, -110, 268); g.lineTo(110, 268); g.bezierCurveTo(300, 300, 430, 420, 430, 760); g.closePath(); inked(WHITE, 12);
  poly([[-120, 250], [0, 372], [120, 250], [64, 210], [-64, 210]]); inked(TOMATO, 11); poly([[0, 350], [-66, 452], [6, 420], [62, 456]]); inked(TOMATO, 10);
  [[-70, 520], [70, 520], [-70, 640], [70, 640]].forEach(p => { circle(p[0], p[1], 19); inked(BUTTER, 8); });
  g.save(); g.translate(0, bob); g.rotate(o.tilt || 0);
  rr(-68, 130, 136, 130, 50); inked(SKIN, 11);
  oval(-196, 24, 40, 52); inked(SKIN, 11); oval(196, 24, 40, 52); inked(SKIN, 11);
  g.beginPath(); g.moveTo(-190, -110); g.bezierCurveTo(-204, 70, -170, 220, 0, 224); g.bezierCurveTo(170, 220, 204, 70, 190, -110); g.closePath(); inked(SKIN, 12);
  oval(-124, 84, 38, 26); fill('#F28F72'); oval(124, 84, 38, 26); fill('#F28F72');
  // eyes
  [-1, 1].forEach(d => {
    if (o.shut) { g.beginPath(); g.arc(d * 80, 4, 36, Math.PI * 1.12, Math.PI * 1.88); stroke(INK, 13); }
    else { oval(d * 80, -14, 40, 48 * bl); inked(WHITE, 9); if (bl > .5) { circle(d * 80 + lk[0] * 16, -14 + lk[1] * 20, 21); fill(INK); circle(d * 80 + lk[0] * 16 + 7, -22 + lk[1] * 20, 7); fill(WHITE); } }
    line([[d * 34, -88 - br * 26 + (o.shut ? 6 : 0)], [d * 86, -104 - br * 34], [d * 130, -82 - br * 20]], INK, 21);
  });
  // mouth, then the moustache over it
  if (o.pucker) { oval(0, 158, 22, 20); inked('#C2362B', 9); }
  else { const m = o.mouth ?? 0.6; g.beginPath(); g.moveTo(-62, 132); g.bezierCurveTo(-50, 132 + 82 * m, 50, 132 + 82 * m, 62, 132); g.closePath(); inked('#7E1D18', 9); if (m > .5) { g.save(); g.clip(); oval(0, 132 + 72 * m, 36, 20); fill('#FF7F7F'); g.restore(); } }
  const tw_ = Math.sin(t * 5) * 4 + (o.twitch || 0) * 16;
  g.beginPath(); g.moveTo(0, 78); g.bezierCurveTo(-40, 56, -96, 70, -120, 114); g.bezierCurveTo(-140, 132, -164, 116, -172, 84 - tw_); g.bezierCurveTo(-190, 142 - tw_, -146, 176, -96, 164); g.bezierCurveTo(-50, 156, -22, 142, 0, 124);
  g.bezierCurveTo(22, 142, 50, 156, 96, 164); g.bezierCurveTo(146, 176, 190, 142 - tw_, 172, 84 - tw_); g.bezierCurveTo(164, 116, 140, 132, 120, 114); g.bezierCurveTo(96, 70, 40, 56, 0, 78); g.closePath(); inked('#5B2A17', 9);
  oval(0, 52, 42, 34); inked('#EF9E77', 10);
  // hat, a beat behind the head
  g.save(); g.translate(0, -118); g.rotate(-(o.tilt || 0) * 0.6 + Math.sin(t * 3 - 0.7) * 0.018); g.scale(1, 1 + Math.sin(t * 3 - 0.5) * 0.015);
  g.beginPath(); g.moveTo(-176, -70); g.bezierCurveTo(-330, -90, -320, -290, -168, -282); g.bezierCurveTo(-130, -400, 90, -410, 130, -290); g.bezierCurveTo(300, -310, 330, -110, 176, -70); g.closePath(); inked(WHITE, 12);
  g.beginPath(); g.moveTo(-70, -110); g.quadraticCurveTo(-92, -170, -72, -220); stroke('#D9CFC2', 10); g.beginPath(); g.moveTo(60, -110); g.quadraticCurveTo(84, -180, 58, -236); stroke('#D9CFC2', 10);
  g.beginPath(); g.moveTo(-192, 16); g.quadraticCurveTo(0, 44, 192, 16); g.lineTo(184, -84); g.quadraticCurveTo(0, -58, -184, -84); g.closePath(); inked(WHITE, 12);
  g.restore(); g.restore();
}
function platter(w) { g.beginPath(); g.moveTo(-w, 0); g.bezierCurveTo(-w * 0.8, 74, w * 0.8, 74, w, 0); g.closePath(); inked('#C9D3DA', 11); rr(-w - 26, -24, w * 2 + 52, 34, 17); inked('#EEF3F6', 11); }
function dome(r) {
  g.beginPath(); g.arc(0, 0, r, Math.PI, 0); g.closePath(); inked('#DCE5EA', 12); g.save(); g.clip(); g.beginPath(); g.arc(r * 0.34, r * 0.18, r, Math.PI, 0); g.lineTo(r * 1.4, r * .2); g.closePath(); g.fillStyle = '#C3CFD7'; g.beginPath(); g.moveTo(r * 0.45, -r); g.quadraticCurveTo(r * 0.92, -r * .4, r * 0.72, 0); g.lineTo(r * 1.2, 0); g.lineTo(r * 1.2, -r); g.closePath(); g.fill(); g.restore();
  g.beginPath(); g.arc(0, 0, r * 0.76, Math.PI * 1.12, Math.PI * 1.36); stroke(WHITE, 30); circle(0, -r - 26, 34); inked(BUTTER, 11); rr(-r - 24, -16, r * 2 + 48, 34, 17); inked('#EEF3F6', 11);
}

// ---------- 1: the dish ----------
function s1(t) {
  tiles(TEAL, TEAL2); const up = t - LIFT;
  if (up > 0) rays(CX, 1290, 18, 1700, t * 0.16, '#15918D');
  // chef looks at us, then down at the dish
  const lk = OUT(prog(t, LIFT - 0.25, LIFT)); at(CX, 990, { s: 1 }, () => chef(t, { look: [0, lk], brow: up > 0 ? 1 - 0.3 * prog(up, .4, .8) : 0.1, mouth: up > 0 && up < .5 ? 1 : talk(VO, t) || 0.35, tilt: Math.sin(t * 2) * 0.025, twitch: up > 0 ? knock(up, 4, 4) : 0 }));
  g.fillStyle = TOMATO; g.fillRect(0, 1766, W, 210); g.fillStyle = INK; g.fillRect(0, 1756, W, 13); for (let i = 0; i < 9; i++) { g.fillStyle = CREAM; g.fillRect(i * 135 - 40, 1810, 68, 160); }
  // the ad stands up as the lid goes
  const k = up > 0 ? spring(up - 0.02, 2.1, 6) : 0, aw = 458, ah = aw * 869 / 700;
  if (k > 0) { g.save(); g.beginPath(); g.rect(0, 0, W, 1702); g.clip(); at(CX, 1700, { sx: lerp(1.15, 1, k), sy: k, r: Math.sin(t * 2.3) * 0.012 }, () => { g.translate(0, -ah / 2 - 6); card(IMG.out, aw, ah, 26, INK, 13, 13); }); g.restore(); }
  at(CX, 1700, { r: up > 0 ? knock(up, 5, 6) * 0.03 : 0 }, () => platter(350));
  // hands under the plate
  [-1, 1].forEach(d => { g.save(); g.translate(CX + d * 372, 1716); g.scale(d, 1); line([[70, 190], [36, 60]], INK, 142); line([[70, 190], [36, 60]], WHITE, 118); oval(8, 14, 62, 50, 0.3); inked(SKIN, 11); oval(-24, -22, 24, 34, 0.9); inked(SKIN, 10); g.restore(); });
  // lid: a nervous rattle, then off it goes
  const rat = t < LIFT ? Math.sin(t * 46) * 0.012 * (prog(t, 0.25, 0.7)) : 0, a = IN(prog(t, LIFT - 0.02, LIFT + 0.42));
  if (a < 1) at(CX + a * 760, 1684 - a * 1500 - Math.abs(Math.sin(t * 23)) * 9 * prog(t, 0.25, 0.7) * (a ? 0 : 1), { r: rat + a * 1.5 }, () => dome(306));
  if (up > 0) { burst(t, LIFT + .02, 30, CX, 1500, 1500, 1.3, (i, x, y, r, s) => i % 3 ? star(x, y, 50 * s, i % 2 ? BUTTER : WHITE, r) : circle(x, y, 26 * s) || fill(PINK), 500, 9, Math.PI * 1.2, -Math.PI / 2); }
  // title
  const o = { f: 'Dafoe', w: 400, c: BUTTER, sc: INK, sw: 24, sh: [9, 12, INK] };
  at(CX, 270, { r: -0.05, s: 1 + 0.04 * Math.exp(-t * 6) }, () => text('Today’s recipe', 0, 0, 196, o));
  pop('A winning ad.', CX, 424, 118, t, 2.4, { ...T, c: WHITE, sc: INK, sw: 22, st: 0.09 });
}

// ---------- 2: one ad that already works ----------
function board(t, x = CX, y = 1230) { g.fillStyle = BUTTER; g.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) { g.fillStyle = BUTTER2; g.fillRect(i * 180 - 60, 0, 90, H); }
  at(x, y, {}, () => { rr(-490 + 18, -560 + 22, 980, 1120, 80); fill(INK); rr(-490, -560, 980, 1120, 80); inked('#E09A57', 13); g.save(); g.clip(); for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(-500, -470 + i * 165); g.bezierCurveTo(-200, -500 + i * 165 + 40, 160, -430 + i * 165 - 30, 500, -470 + i * 165 + 14); stroke('#CC8542', 11); } g.restore(); circle(396, 474, 38); inked(BUTTER2, 11); }); }
function knife(x, y, up) {   // from above; up 0 = on the board
  const lift = up * 70; g.save(); g.translate(x + 26 + lift * .9, y + 30 + lift * 1.1); shape(); fill('rgba(43,19,13,.38)'); g.restore();
  function shape() { g.beginPath(); g.moveTo(0, -560); g.bezierCurveTo(120, -430, 150, -200, 150, 300); g.lineTo(0, 300); g.closePath(); }
  g.save(); g.translate(x + lift * .2, y - lift); g.scale(1 + up * .06, 1 + up * .06); rr(16, 300, 118, 500, 44); inked('#5B2A17', 12); [390, 520, 650].forEach(v => { circle(75, v, 15); inked(BUTTER, 6); }); shape(); inked('#E9EFF3', 12); g.save(); shape(); g.clip(); g.fillStyle = '#C4D0D8'; g.fillRect(0, -560, 34, 900); g.restore(); rr(4, 280, 144, 46, 12); inked('#AEBBC4', 10); g.restore();
}
const N = 5, SW = 780 / N;
function strip(i, w, h) { g.drawImage(SHEET, i * 160, 0, 160, 800, -w / 2, -h / 2, w, h); }
function s2(t) {
  const lt = t - S.slice, shake = CHOPS.reduce((a, c) => a + knock(t - c, 12, 16) * 9, 0); g.save(); g.translate(0, shake); board(t);
  const n = CHOPS.filter(c => t >= c).length, sl = 1 - spring(lt + 0.05, 1.9, 7);
  const sweep = IN(prog(t, S.brand - 0.42, S.brand - 0.05));   // slices are swept off to the bowl
  for (let i = 0; i < N; i++) {
    const gap = CHOPS.reduce((a, c, j) => a + (i > j ? 1 : 0) * spring(t - c, 2.6, 8) * 22, 0), all = CHOPS.reduce((a, c) => a + spring(t - c, 2.6, 8) * 11, 0), ro = CHOPS.reduce((a, c, j) => a + (j === i || j === i - 1 ? 1 : 0) * spring(t - c, 2.4, 6), 0) * (hash(i + 2) - .5) * 0.05;
    const x = CX - 390 + SW * (i + .5) + gap - all, y = 1240 + sl * 1500 + (hash(i + 5) - .5) * 40 * clamp01(n / 4) - sweep * (1500 + i * 60);
    const hw = SW + (n > i || n > i - 1 && i ? 0 : 1);
    at(x, y, { r: ro + sweep * (i - 2) * 0.12 }, () => { g.fillStyle = INK; g.fillRect(-hw / 2 + 12, -390 + 14, hw, 780); strip(i, hw, 780); });
  }
  // knife: comes in, four chops, leaves
  if (t > CHOPS[0] - 1.25 && t < CHOPS[3] + .5) {
    const inn = OUT(prog(t, CHOPS[0] - 1.25, CHOPS[0] - .8)), out = IN(prog(t, CHOPS[3] + .1, CHOPS[3] + .42)); let up = 1; CHOPS.forEach(c => { up = Math.min(up, t < c ? IN(clamp01((c - t) / 0.12)) : t < c + 0.03 ? 0 : OUT(clamp01((t - c - 0.03) / 0.1))); });
    const xi = keys(t, [[CHOPS[0], 0], [CHOPS[1] - .02, 1, IO], [CHOPS[2] - .02, 2, IO], [CHOPS[3] - .02, 3, IO]]);
    knife(CX - 390 + SW * (1 + xi) - 8 + xi * 6, 1330 + (1 - inn) * 1300 + out * 1500, up);
  }
  CHOPS.forEach((c, j) => burst(t, c, 7, CX - 390 + SW * (1 + j), 860, 800, 0.4, (i, x, y, r, s) => star(x, y, 30 * s, i % 2 ? WHITE : TOMATO, r), 300, j, 2.4, -Math.PI / 2));
  g.restore();
  label(t, S.slice + 0.1, () => text('1', 0, 37, 106, { ...T, c: WHITE }), 'ad that', 'already works');
}

// ---------- 3 to 5: the bowl ----------
const BY = 1210, BR = 400;
function spiral(R, twist, rot, k) { R *= 1.2; twist *= 1.2;   // brand colours whisked into the dough
  [BLUE, VIOLET, ORANGE].forEach((c, m) => { for (let a = 0; a < 2; a++) { const base = rot + (m / 3 + a / 2 * 1) * TAU + a * 0; const wd = (TAU / 6) * k; g.beginPath(); for (let i = 0; i <= 40; i++) { const r = i / 40 * R, q = base + a * 0 + twist * (1 - i / 40); g.lineTo(Math.cos(q) * r, Math.sin(q) * r); } for (let i = 40; i >= 0; i--) { const r = i / 40 * R, q = base + wd + twist * (1 - i / 40); g.lineTo(Math.cos(q) * r, Math.sin(q) * r); } g.closePath(); fill(c); } });
}
function bowl(t, mixing) {
  circle(CX + 22, BY + 30, BR + 62); fill(INK); circle(CX, BY, BR + 62); inked(WHITE, 14); circle(CX, BY, BR + 26); stroke(TEAL, 18); circle(CX, BY, BR); inked(DOUGH, 12);
  g.save(); circle(CX, BY, BR - 6); g.clip(); g.translate(CX, BY);
  const m = mixing ? prog(t, S.mix + 0.1, S.mix + 1.2) : 0, rot = mixing ? Math.pow(Math.max(0, t - S.mix), 1.9) * 5.2 : 0;
  g.save(); g.rotate(rot * 0.5 + t * 0.12); for (let i = 1; i < 5; i++) { g.beginPath(); g.arc(0, 0, i * 88, i, i + 4.2); stroke('#F7D184', 20); } g.restore();
  if (m > 0) spiral(BR + 10, 2 + m * 4.4, rot, OUT(m));
  // what is in the bowl so far; it all gets pulled into the middle by the whisk
  const suck = IN(m), put = (a, r, fn) => { const q = a + rot * 0.9 + suck * 2, rad = r * (1 - suck); g.save(); g.translate(Math.cos(q) * rad, Math.sin(q) * rad); g.rotate(rot); g.scale(1 - suck, 1 - suck); if (suck < .98) fn(); g.restore(); };
  for (let i = 0; i < N; i++) { const k = spring(t - S.brand + 0.12 - i * 0.05, 2.2, 7); if (k > 0) put(i * 1.33 + 0.5, [150, 235, 190, 90, 240][i], () => { g.rotate([0.9, 2.2, -0.5, 1.7, 0.2][i]); g.scale(k, k); g.fillStyle = INK; g.fillRect(-52, -172, 116, 360); strip(i, 116, 356); }); }
  SPR.forEach((p, i) => { const land = p.t + 0.34; if (t > land) { const k = spring(t - land, 3, 9); put(p.a, p.r, () => { g.rotate(p.s); g.scale(k, k); bit(i); }); } });
  g.restore();
}
const SPR = Array.from({ length: 46 }, (_, i) => ({ t: S.brand + (i < 16 ? 0.62 + i * 0.045 : 1.92 + (i - 16) * 0.028), a: hash(i * 3.1) * TAU, r: 60 + Math.sqrt(hash(i * 5.7)) * 300, s: hash(i * 9.2) * 6 }));
function bit(i) { const v = i % 4; if (v === 0) sprite(IMG.shield, 0, 0, 74); else if (v === 1) { circle(0, 0, 22); inked('#1F3A7A', 7); } else if (v === 2) { rr(-34, -12, 68, 24, 12); inked('#D6303B', 7); } else { star(0, 0, 38, INK, 0, 5, .5); star(0, 0, 27, '#FFF9EA', 0, 5, .5); } }
function kitchen() { g.fillStyle = MINT; g.fillRect(0, 0, W, H); for (let y = 0; y < 11; y++) for (let x = 0; x < 7; x++) { circle(x * 180 + (y % 2 ? 90 : 0), y * 190 + 30, 20); fill('#A2DEC5'); } }
function s3(t) {
  const lt = t - S.brand; kitchen(); const drop = 1 - spring(lt + 0.08, 1.9, 7); g.save(); g.translate(0, drop * 300); bowl(t); g.restore();
  // the shaker: upside down, shaking
  const inn = spring(lt - 0.2, 2, 7), out = IN(prog(t, S.product - 0.35, S.product)), sh = lt > 0.5 && lt < 1.35 ? Math.sin(t * 38) : lt > 1.8 && lt < 2.78 ? 1.7 * Math.sin(t * 44) : 0, sx = 760 + (1 - inn) * 700 + out * 700, sy = 800 + sh * 26;
  SPR.forEach((p, i) => { const q = prog(t, p.t, p.t + 0.34); if (q > 0 && q < 1) { const tx = CX + Math.cos(p.a) * p.r, ty = BY + Math.sin(p.a) * p.r; at(lerp(600, tx, q), lerp(900, ty, q * q * .7 + q * .3), { s: lerp(1.5, 1, q), r: p.s + q * 5 }, () => bit(i)); } });
  at(sx, sy, { r: -2.35 + sh * 0.05, s: 1.12 }, () => { g.save(); g.translate(-18, -10); poly([[-120, 230], [-90, -110], [90, -110], [120, 230]]); fill(INK); stroke(INK, 20); g.restore(); g.beginPath(); g.moveTo(-92, -110); g.bezierCurveTo(-92, -220, 92, -220, 92, -110); g.closePath(); inked('#C9D3DA', 12); [[-40, -152], [0, -168], [40, -152]].forEach(p => { circle(p[0], p[1], 9); fill(INK); });
    g.beginPath(); g.moveTo(-94, -108); g.lineTo(94, -108); g.lineTo(124, 220); g.quadraticCurveTo(0, 252, -124, 220); g.closePath(); inked(CREAM, 12); g.save(); g.translate(0, 62); g.rotate(Math.PI); sprite(IMG.shield, 0, 0, 142); g.restore(); });
  label(t, S.brand + 0.15, () => sprite(IMG.shield, 0, 4, 84), 'Your brand,', 'to taste');
}
function splats(t, t0) {   // dough on the lens
  const L = [[150, 700, 120], [935, 610, 150], [90, 1500, 150], [985, 1560, 120], [250, 1770, 90], [820, 1790, 70]];
  L.forEach(([x, y, r], i) => { const k = spring(t - t0 - 0.05 - i * 0.02, 2.6, 7); if (k <= 0) return; const sl = Math.pow(Math.max(0, t - t0 - .3), 1.6) * 60; at(x, y + sl, { s: k }, () => { const c = i % 3 === 1 ? DOUGH : CREAM; const M = 20, P = Array.from({ length: M }, (_, j) => { const a = j / M * TAU + i, l = r * (j % 2 ? .72 + hash(j + i * 7) * .12 : [1.35, .95, 1.6, 1.05, 1.2][(j / 2 + i) % 5]); return [Math.cos(a) * l, Math.sin(a) * l]; }), mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    const sh = (col, o) => { g.beginPath(); const m0 = mid(P[M - 1], P[0]); g.moveTo(m0[0], m0[1]); P.forEach((p, j) => { const q = mid(p, P[(j + 1) % M]); g.quadraticCurveTo(p[0], p[1], q[0], q[1]); }); g.closePath(); fill(col); if (o) stroke(col, o * 2); rr(-r * .16 - o, 0, r * .32 + o * 2, r * 1.15 + sl + o, r * .16 + o); fill(col); [0, 1, 2].forEach(j => { const a = j * 2.2 + i * 1.7, l = r * (1.5 + hash(j + i) * .3); circle(Math.cos(a) * l, Math.sin(a) * l, r * (.09 + hash(j * 4 + i) * .1) + o); fill(col); }); }; sh(INK, 11); sh(c, 0); oval(-r * .3, -r * .32, r * .22, r * .12, -.7); fill(WHITE); }); });
}
function s4(t) {
  const hit = t - PLOP, q = knock(hit, 9, 8) * 18; g.save(); g.translate(q * .4, q); kitchen(); bowl(t);
  // the shoe is tossed in, spins, and lands
  // the shoe comes down on a string, gently, gently, and then the string snaps
  const inn = OUT(prog(t, S.product + .25, S.product + .95)), low = IO(prog(t, 15.0, PLOP - .35)), SNAP = PLOP - .24, fall = IN(prog(t, SNAP, PLOP)), sw = Math.sin(t * 2.6) * .07 * (1 - low * .5);
  if (hit < 0) {
    const y = lerp(lerp(-300, 700, inn), 930, low), y2 = lerp(y, BY, fall), x = CX + Math.sin(t * 2.6) * 26 * (1 - low * .6); oval(CX, BY + 60, 170 + 130 * low, 48 + 34 * low); fill('rgba(43,19,13,.3)');
    if (t < SNAP) line([[CX, -40], [x, y - 128]], INK, 20), line([[CX, -40], [x, y - 128]], CREAM, 8); else { const u = t - SNAP; g.beginPath(); g.moveTo(CX, -40); g.quadraticCurveTo(CX + 90 * Math.sin(u * 40), 300 - u * 900, CX + 30, y - 140 - u * 2400); stroke(INK, 20); stroke(CREAM, 8); }
    at(x, y2, { s: lerp(1.12, .92, fall), r: -0.12 + sw + fall * .25 }, () => sprite(IMG.shoe, 0, 0, 640));
  }
  else {
    const sq = knock(hit, 3, 6) * .14; // crown of dough
    ring(CX, BY, prog(hit, 0, .5), 160, 430, WHITE, 46);
    at(CX, BY, { sx: 1 + sq, sy: 1 - sq, r: -0.12 + Math.sin(t * 3) * .02 }, () => { oval(0, 110, 330, 96); fill('#F2C66C'); sprite(IMG.shoe, 0, 0, 600); });
    burst(t, PLOP, 34, CX, BY + 40, 2300, 1.1, (i, x, y, r, s) => { circle(x, y, (24 + hash(i) * 40) * s); fill(INK); circle(x, y, Math.max(0, (24 + hash(i) * 40) * s - 8)); fill(i % 3 ? DOUGH : CREAM); }, 2400, 3);
  }
  g.restore(); if (hit > 0) splats(t, PLOP);
  label(t, S.product + 0.12, () => text('1', 0, 37, 106, { ...T, c: WHITE }), 'product,', 'nice and fresh');
}
function s5(t) {
  const lt = t - S.mix; const zoom = 1 + 2.6 * IN(prog(lt, 1.25, 1.8)); kitchen();
  g.save(); g.translate(CX, BY); g.scale(zoom, zoom); g.translate(-CX, -BY); bowl(t, true);
  if (lt < 0.5) { const k = 1 - IN(prog(lt, 0.05, .5)); at(CX, BY, { s: k, r: -0.12 + lt * 5 }, () => sprite(IMG.shoe, 0, 0, 600)); }
  // whisk
  const a = Math.pow(lt, 1.6) * 8.2 - 0.6, inn = OUT(prog(lt, -0.05, .3)), wx = CX + Math.cos(a) * 150, wy = BY + Math.sin(a) * 150;
  if (zoom < 2.2) at(wx + (1 - inn) * 700, wy - (1 - inn) * 900, { r: 0.62 + Math.cos(a) * .1 }, () => { line([[0, -150], [0, -900]], INK, 92); line([[0, -150], [0, -900]], TOMATO, 68); line([[-14, -210], [-14, -800]], '#FF8A70', 14); [150, 104, 54, 0].forEach(w => { oval(0, 20, w, 190); stroke(INK, 24); oval(0, 20, w, 190); stroke('#E4EBEF', 11); }); rr(-52, -210, 104, 70, 20); inked('#C9D3DA', 11); });
  g.restore();
  if (zoom < 1.4) label(t, S.mix + 0.05, () => { g.save(); g.rotate(t * 7); g.scale(.17, .17); spiral(360, 3, 0, 1); g.restore(); }, 'Mix well');
}

// ---------- 6: the oven ----------
const OY = 1066, WW = 316, WH = 262;
function s6(t) {
  const lt = t - S.oven, done = t - DING, hop = done > 0 ? Math.abs(knock(done, 3, 5)) : 0, hum = t > PRESS && done < 0 ? Math.sin(t * 60) * 3.2 : 0;
  tiles(BUTTER, BUTTER2);
  if (done > 0) rays(CX, 900, 18, 1700, t * .3, '#FFDB78');
  const press = pulse(t, PRESS, 0.22), sq = knock(t - PRESS - .06, 3, 8) * 0.02 + (done > 0 ? knock(done, 3, 5) * 0.05 : 0);
  g.save(); g.translate(CX + hum, 1750 - hop * 70); g.scale(1 + sq, 1 - sq); g.translate(-CX, -1750);
  [[170, 1690], [850, 1690]].forEach(p => { rr(p[0], p[1], 70, 90, 18); inked(INK, 10); });
  rr(120 + 20, 470 + 24, 840, 1250, 90); fill(INK); rr(120, 470, 840, 1250, 90); inked(TOMATO, 14); rr(160, 506, 760, 158, 50); inked(CREAM, 11);
  // timer
  const run = OUT(prog(t, PRESS + .15, DING)), left = done > 0 ? 0 : Math.round(lerp(599, 0, t > PRESS ? prog(t, PRESS + .15, DING) : 0)) + (t > PRESS ? 0 : 1);
  rr(372, 528, 336, 114, 26); inked('#1C120E', 9); text(`${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`, CX, 616, 88, { f: 'Mono', w: 500, c: done > 0 && Math.floor(done * 6) % 2 ? '#1C120E' : '#C8FF3A', ls: -0.02 });
  [258, 822].forEach((x, i) => { circle(x, 585, 52); inked(TEAL, 10); at(x, 585, { r: (i ? -1 : 1) * (0.6 + run * 3.6) }, () => line([[0, -8], [0, -38]], CREAM, 14)); });
  // door, handle, window
  rr(170, 690, 740, 690, 60); inked('#D8371E', 12); rr(230, 716, 620, 44, 22); inked('#E4EBEF', 11); [[262, 738], [818, 738]].forEach(p => { circle(p[0], p[1], 10); fill(INK); });
  rr(CX - WW - 26, OY - WH - 26, WW * 2 + 52, WH * 2 + 52, 76); inked('#E4EBEF', 12); rr(CX - WW, OY - WH, WW * 2, WH * 2, 54); inked('#5A1709', 12);
  g.save(); rr(CX - WW + 5, OY - WH + 5, WW * 2 - 10, WH * 2 - 10, 50); g.clip(); const hot = t > PRESS; g.fillStyle = hot ? '#FFA14A' : '#6E200E'; g.fillRect(0, 0, W, H);
  if (hot) { rays(CX, OY + 260, 12, 900, Math.sin(t * 2) * .1, '#FFB25F'); for (let i = 0; i < 10; i++) { const fx = CX - 340 + i * 75, fh = 130 + Math.sin(t * 13 + i * 2) * 34, b = OY + WH; g.beginPath(); g.moveTo(fx - 50, b); g.quadraticCurveTo(fx - 36, b - fh * .6, fx, b - fh); g.quadraticCurveTo(fx + 36, b - fh * .6, fx + 50, b); g.closePath(); fill(i % 2 ? '#FFD23F' : '#FF6A1A'); } }
  for (let i = 0; i < 9; i++) line([[CX - 300 + i * 75, OY + 212], [CX - 300 + i * 75, OY + 240]], '#8E99A1', 9); line([[0, OY + 212], [W, OY + 212]], INK, 24); line([[0, OY + 212], [W, OY + 212]], '#C9D3DA', 10);
  const bake = prog(t, PRESS + .3, DING - .1), puff = keys(t, [[S.oven, .72], [PRESS, .72], [PRESS + .9, .9, IO], [DING - .5, 1, IO], [DING, 1.0], [DING + .15, 1.12, OUT], [DING + .4, 1.05]]) + (hot && done < 0 ? Math.sin(t * 15) * .012 : 0);
  // a full batch on every shelf: this is where hundreds come from
  [-112, 50, 212].forEach((sy, r) => { if (r < 2) { line([[0, OY + sy], [W, OY + sy]], INK, 20); line([[0, OY + sy], [W, OY + sy]], '#C9D3DA', 8); }
    for (let i = 0; i < 7; i++) { const n = r * 7 + i; at(CX - 279 + i * 93, OY + sy - 10, { s: puff * .285, r: (hash(n) - .5) * .07 }, () => { g.translate(0, -186); dough(n === 10 ? 'out' : 'a' + (1 + n * 5 % 13), clamp01(bake * 1.12 - hash(n * 3.7) * .12), 300); }); } });
  g.restore();
  g.save(); rr(CX - WW, OY - WH, WW * 2, WH * 2, 54); g.clip(); g.translate(CX - 190, OY); g.rotate(.5); g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(-34, -600, 46, 1200); g.fillRect(34, -600, 16, 1200); g.restore();
  // render button
  at(CX, 1540, { s: (1 + 0.025 * Math.sin(t * 9) * (t < PRESS ? 1 : 0)) }, () => { rr(-300, -92 + 22, 600, 200, 100); fill(INK); g.translate(0, press * 18 + (t > PRESS && done < 0 ? 12 : 0)); rr(-300, -92, 600, 184, 92); inked(hot && done < 0 ? '#C8FF3A' : WHITE, 13); const w_ = measure('Render', 100, T); bolt(-w_ / 2 - 24, 2, 96, INK); text('Render', 48, 34, 100, { ...T, c: INK }); });
  g.restore();
  // the whisked colours squeeze down into the oven window
  const w2 = OUT(prog(lt, 0, .46)), w3 = IN(prog(lt, .46, .74)); if (w3 < 1) { const a = lerp(1300, WW, w2) * (1 - w3), b = lerp(1300, WH, w2) * (1 - w3), q = Math.min(a, b) * lerp(1, .21, w2); rr(CX - a, OY - b, a * 2, b * 2, q); g.save(); g.clip(); g.translate(CX, OY); spiral(lerp(1700, 440, w2), 6, 14 + lt * 9, 1); g.restore(); rr(CX - a, OY - b, a * 2, b * 2, q); stroke(INK, 13); }
  if (done > 0) burst(t, DING, 26, CX, 520, 1500, 1, (i, x, y, r, s) => star(x, y, 52 * s, [WHITE, TOMATO, TEAL][i % 3], r), 900, 2, 2.6, -Math.PI / 2);
  if (t < PRESS + .1) { if (lt > .35) pop('Press Render', CX, 380, 128, t, S.oven + .4, { ...T, c: TOMATO, sc: INK, sw: 0, sh: [7, 8, INK] }); }
  else if (done < 0 && t > 23.3) pop('Don’t open the door', CX, 380, fit('Don’t open the door', 128, 980, T), t, 23.32, { ...T, c: TOMATO, sh: [7, 8, INK] });
  else if (done < 0) { pop('Hundreds of ads', CX, 292, fit('Hundreds of ads', 120, 960, T), t, PRESS + .1, { ...T, c: TOMATO, sh: [7, 8, INK] }); pop('in under 10 minutes', CX, 410, fit('in under 10 minutes', 104, 960, T), t, PRESS + .36, { ...T, c: INK }); }
  else pop('Ding', CX, 390, 210, t, DING, { ...T, c: WHITE, sc: INK, sw: 30, sh: [10, 12, INK] });
  if (lt > .45 && t < PRESS + .8) { const m = OUT(prog(t, S.oven + .45, PRESS)), o = IN(prog(t, PRESS + .3, PRESS + .75)); hand(lerp(1000, 720, m) + o * 300, lerp(2200, 1580, m) + o * 900, press); }
}
function dough(id, k, w) {   // a flat lump of dough that bakes into an ad
  const h = w * 1.243, r = lerp(90, 22, k); rr(-w / 2 + 10, -h / 2 + 12, w, h, r); fill(INK); rr(-w / 2, -h / 2, w, h, r); inked(k < .35 ? DOUGH : '#F2B45C', 10);
  if (k <= .35) { for (let i = 0; i < 9; i++) { circle((hash(i) - .5) * w * .7, (hash(i + 5) - .5) * h * .75, 9 + hash(i + 2) * 8); fill('#F0C878'); } }
  const q = prog(k, .3, .95); if (q > 0) { g.save(); rr(-w / 2, -h / 2, w, h, r); g.clip(); const y = h / 2 - q * (h + 60) + 20; g.beginPath(); g.moveTo(-w, h); g.lineTo(-w, y); for (let i = 0; i <= 12; i++) g.lineTo(-w / 2 + i / 12 * w, y + Math.sin(i * 1.3 + q * 26) * 16 * (1 - q)); g.lineTo(w, y); g.lineTo(w, h); g.closePath(); g.save(); g.clip(); drawCover(g, IMG[id], -w / 2, -h / 2, w, h); g.restore(); if (q < 1) { g.beginPath(); for (let i = 0; i <= 12; i++) g.lineTo(-w / 2 + i / 12 * w, y + Math.sin(i * 1.3 + q * 26) * 16 * (1 - q)); stroke(WHITE, 12); } g.restore(); }
}

// ---------- 7: the cake ----------
const TIER = [{ R: 452, h: 330, n: 11, c: CREAM, d: PINK, v: .5 }, { R: 356, h: 290, n: 10, c: PINK, d: CREAM, v: -.62 }, { R: 262, h: 246, n: 8, c: MINT, d: WHITE, v: .75 }, { R: 172, h: 200, n: 7, c: CREAM, d: TOMATO, v: -.9 }];
function tier(q, i, y, t) {
  const { R, h, n, c, d, v } = q, e = R * .13; g.beginPath(); g.moveTo(-R, y - h); g.lineTo(-R, y); g.ellipse(0, y, R, e, 0, Math.PI, 0, true); g.lineTo(R, y - h); g.closePath(); inked(c, 12);
  // ads wrapped round the side
  const ah = h - 62, aw = ah / 1.243, da = aw / R / 2, ids = [['out', 'a3', 'va4', 'a5', 'a9', 'a6', 'a2'], ['a1', 'a7', 'a12', 'va5', 'a4', 'a11'], ['a8', 'a6', 'a3', 'out', 'a5'], ['a9', 'a4', 'a1', 'a7']][i];
  for (let j = 0; j < n; j++) { const a = ((j / n * TAU + t * v) % TAU + TAU) % TAU, ca = Math.cos(a); if (ca < 0.1) continue; const l = R * Math.sin(Math.max(-1.45, a > Math.PI ? a - TAU - da : a - da)), r = R * Math.sin(Math.min(1.45, a > Math.PI ? a - TAU + da : a + da)), w = r - l; if (w < 4) continue; const cy = y - h / 2 + e * ca * .9 + 14;
    g.save(); g.translate((l + r) / 2, cy); g.scale(w / aw, 1); rr(-aw / 2 - 7, -ah / 2 - 7, aw + 14, ah + 14, 16); fill(INK); const id = ids[j % ids.length]; id[0] === 'v' ? clip(id, t, aw, ah, 12) : drawCover(g, IMG[id], -aw / 2, -ah / 2, aw, ah, 12); g.restore(); }
  // icing
  g.beginPath(); g.moveTo(-R, y - h); const D = 7 + (3 - i); for (let k = 0; k <= D * 2; k++) { const a = Math.PI - k / (D * 2) * Math.PI, x = Math.cos(a) * R, yy = y - h + Math.sin(a) * e; k ? g.quadraticCurveTo(x - R / D / 2.2, yy + (k % 2 ? 58 : -2), x, yy + (k % 2 ? 34 : 12)) : g.lineTo(x, yy); } g.ellipse(0, y - h, R, e, 0, 0, Math.PI, true); g.closePath(); inked(d, 11); oval(0, y - h, R, e); inked(d, 12); oval(-R * .3, y - h - e * .3, R * .24, e * .16); fill('rgba(255,255,255,.65)');
}
function s7(t) {
  const lt = t - S.cake; g.fillStyle = TEAL; g.fillRect(0, 0, W, H); rays(CX, 1100, 20, 1800, lt * .14, '#15918D');
  g.save(); g.translate(CX, 0); const base = 1720, wob = Math.sin(lt * 2.6) * .006; g.translate(0, base); g.rotate(wob); g.translate(0, -base);
  poly([[-90, base + 20], [90, base + 20], [150, base + 170], [-150, base + 170]]); inked('#E4EBEF', 12); oval(0, base + 28, 500, 66); inked('#C9D3DA', 12); oval(0, base + 12, 500, 66); inked(WHITE, 12);
  let y = base; TIER.forEach((q, i) => { const k = lt + .1 - i * .27; if (k > 0) { const f = IN(prog(k, 0, .22)), l = k - .22, sq = l > 0 ? knock(l, 3, 7) * .13 : -.08; g.save(); g.translate(0, y - (1 - f) * 1700); g.scale(1 + sq * .6, 1 - sq); g.translate(0, -y); tier(q, i, y, t); g.restore(); if (l > 0 && l < .5) burst(t, t - l, 10, 0, y, 900, .5, (j, x, yy, r, s) => { circle(x, yy, 22 * s); fill(q.d); }, 900, i, 2.8, -Math.PI / 2); } y -= q.h; });
  const k = spring(lt - 1.35, 2.2, 6); if (k > 0) { at(0, y - 8, { s: k, r: (1 - k) * .8 + Math.sin(lt * 4) * .04 }, () => { line([[0, 0], [0, -70]], INK, 22); line([[0, 0], [0, -70]], BUTTER, 9); sprite(IMG.shield, 0, -138, 150); }); }
  g.restore();
  burst(t, S.cake + 2.42, 46, CX, 560, 1700, 1.9, (i, x, y, r, s) => { g.save(); g.translate(x, y); g.rotate(r * 2); g.scale(s, s * Math.cos(r * 3)); rr(-20, -11, 40, 22, 6); fill([BUTTER, PINK, WHITE, TOMATO, BLUE][i % 5]); g.restore(); }, 900, 21);
  pop('One recipe.', CX, 236, 112, t, S.cake + 1.4, { ...T, c: BUTTER, sc: INK, sw: 24, sh: [8, 10, INK] });
  pop('Hundreds of ads.', CX, 366, fit('Hundreds of ads.', 122, 960, T), t, S.cake + 2.4, { ...T, c: WHITE, sc: INK, sw: 24, sh: [8, 10, INK] });
}

// ---------- 8: chef's kiss ----------
function fingers(open, d = 1) {   // hand seen from the side; 0 = pinched, 1 = thrown open. fingertips point up
  const F = [[-0.62, 150], [-0.28, 178], [0.04, 182], [0.36, 164]], pts = F.map(([a, l], i) => { const q = lerp((i - 1.5) * 0.08, a * 1.15, open), e = lerp(150, l, open); return [[(i - 1.5) * 34, 0], [(i - 1.5) * 34 * lerp(.6, 1, open) + Math.sin(q) * e * .55, -Math.cos(q) * e * .55], [lerp((i - 1.5) * 9, (i - 1.5) * 34 + Math.sin(q * 1.2) * e, open), -Math.cos(q) * e]]; }), th = [[-70, 60], [lerp(-66, -130, open), lerp(-20, 0, open)], [lerp(-16, -176, open), lerp(-120, -62, open)]];
  line([[0, 120], [30, 420]], INK, 172); line([[0, 150], [30, 420]], WHITE, 148); rr(-92, 96, 176, 66, 22); inked(WHITE, 11);
  [th, ...pts].forEach(p => line(p, INK, 76)); oval(0, 40, 92, 84); inked(SKIN, 11); [th, ...pts].forEach(p => line(p, SKIN, 54)); oval(0, 42, 80, 72); fill(SKIN);
  if (open < .4) { [-34, 0, 34].forEach((x, i) => line([[x, 4], [x * .45, -118]], INK, 8)); line([[-62, 44], [-44, -30], [-22, -84]], INK, 9); }
}
function s8(t) {
  const lt = t - S.kiss, h = t - KISS, op = h > 0 ? spring(h, 2.6, 7) : 0; g.fillStyle = PINK; g.fillRect(0, 0, W, H); if (h > 0) rays(CX - 40, 1130, 16, 1800, h * .3, '#FFB4C3'); else rays(CX, 1130, 16, 1800, 0, '#FF92A7');
  const inn = spring(lt + .12, 1.9, 7);
  at(CX - 30, 1120 + (1 - inn) * 600, { s: 1.36, r: h > 0 ? 0.05 * op : -0.03 * prog(lt, .1, .5) }, () => chef(t, { shut: true, brow: h > 0 ? 1 : .3, pucker: h < .06, mouth: .95, twitch: knock(h, 4, 4), tilt: h > 0 ? .07 : -.03 }));
  const come = OUT(prog(lt, .02, .42)); at(lerp(1000, 575, come) + op * 250, lerp(2100, 1510, come) - (h > 0 ? op * 130 : 0), { s: 1.3, r: lerp(.3, -.16, come) + op * .5 }, () => fingers(clamp01(op)));
  burst(t, KISS, 30, 560, 1305, 1900, 1.25, (i, x, y, r, s) => i % 2 ? star(x, y, (40 + hash(i) * 46) * s, i % 4 === 1 ? WHITE : BUTTER, r) : TOON.heart(x, y, (50 + hash(i) * 60) * s, i % 4 ? TOMATO : WHITE, r * .3), 200, 8);
  if (h > 0) at(CX, 270, { r: -.05 }, () => pop('Chef’s kiss', 0, 40, 232, t, KISS + .02, { f: 'Dafoe', w: 400, c: WHITE, sc: INK, sw: 26, sh: [10, 13, INK], st: .1 }));
}
function s9(t) { const lt = t - S.end; g.fillStyle = CREAM; g.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) { g.fillStyle = '#FFE9C2'; g.fillRect(i * 200 - 10, 0, 100, H); } fan(lt, .7, ['a5', 'a9', 'out', 'a4', 'a7'], 1790, 360); endCard({ t: lt, line: 'Serve better ads.', c: INK, accent: TOMATO, sub: '#8A7260', y: -130, shade: INK }); }

function render(t) {
  if (t < S.slice) s1(t); else if (t < S.brand) s2(t); else if (t < S.product) s3(t); else if (t < S.mix) s4(t); else if (t < S.oven) s5(t); else if (t < S.cake) s6(t); else if (t < S.kiss) s7(t); else if (t < S.end) s8(t); else s9(t);
  const push = (cut, c, d = .24, dir = 1) => { const k = IO(prog(t, cut - d, cut)); if (k > 0 && t < cut) { const h = H * k; g.fillStyle = INK; dir > 0 ? g.fillRect(0, H - h - 14, W, h + 14) : g.fillRect(0, 0, W, h + 14); g.fillStyle = c; dir > 0 ? g.fillRect(0, H - h, W, h) : g.fillRect(0, 0, W, h); } };
  push(S.slice, BUTTER); push(S.cake, TEAL); push(S.kiss, PINK, .22, -1); push(S.end, CREAM);
}
TOON.start(TOTAL, render, {}, build);
