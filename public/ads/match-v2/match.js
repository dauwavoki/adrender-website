// It's a match: your brand goes on some bad dates, then meets a winning ad. Phone only, 1080x1920.
// single -> the dates -> oh, hello -> it's a match -> the chat -> it's an ad -> hundreds of ads -> end card.
const { g, W, H, INK, WHITE, CREAM, IMG, clamp01, lerp, prog, drawCover, OUT, MOVE, IO, IN, BACK, spring, knock, tw, keys, hash, pulse, rr, circle, fill, stroke, poly, at, card, sprite, heart, star, bolt, rays, burst, ring, measure, fit, text, pop, rise, pill, hand, clip, endCard, fan } = TOON;
const PINK = '#FF3D77', ROSE = '#FFD3DF', BERRY = '#4A1048', LIME = '#D4FF3A', SKY = '#CFE4FF', LILAC = '#6D5BFF', RED = '#E5263F', GREEN = '#12A866';
const CX = W / 2;

// scene starts
const S = { single: 0, dates: 4.15, one: 13.2, match: 15.32, chat: 17.65, born: 21.45, family: 27.85, end: 33.2 };
const TOTAL = 36.65;
// the voice: [from, to in the recorded take, when it plays here]
const VO = { rate: 1.1, cuts: [[1.3, 2.76, 0.1], [3.88, 5.06, 1.7], [5.38, 6.56, 2.9], [7.08, 9.07, 4.25], [9.59, 10.35, 6.2], [10.71, 11.33, 6.98], [11.8, 14.05, 7.66], [14.46, 15.72, 10.0], [16.06, 16.73, 11.62], [16.8, 17.83, 12.27], [18.2, 19.03, 13.3], [19.44, 20.22, 14.3, 1.6], [20.68, 21.65, 15.7], [21.92, 23.25, 17.8], [23.59, 25.95, 19.2], [40.18, 41.79, 21.55], [42.07, 43.53, 23.06], [43.85, 44.83, 24.5], [45.29, 46.17, 25.5], [46.39, 47.76, 26.4], [48.16, 50.27, 27.95], [51.2, 52.74, 29.97], [53.11, 54.78, 31.5], [35.44, 36.2, 33.5], [36.37, 37.92, 34.4]] };
// the swipes: [card, in, swipe starts, swipe ends]
const DATES = [['blur', 4.1, 7.1, 7.38], ['wall', 7.28, 9.72, 9.98], ['caps', 9.9, 11.3, 11.55], ['beige', 11.45, 11.72, 11.88], ['lorem', 11.78, 12.0, 12.16], ['logo', 12.06, 12.95, 13.12]];
const YES = 15.0;

// ---------- the bad dates, drawn once ----------
const PW = 820, PH = 830, AD_ = {};
function build() {
  const mk = fn => { const c = document.createElement('canvas'); c.width = PW; c.height = PH; fn(c.getContext('2d')); return c; };
  AD_.blur = mk(x => { const s = document.createElement('canvas'); s.width = 34; s.height = 34; const y = s.getContext('2d'); y.filter = 'saturate(.55) brightness(1.05)'; drawCover(y, IMG.a6, 0, 0, 34, 34); const m = document.createElement('canvas'); m.width = m.height = 150; const z = m.getContext('2d'); z.imageSmoothingQuality = 'high'; z.drawImage(s, 0, 0, 150, 150); x.imageSmoothingQuality = 'high'; x.drawImage(m, 0, 0, PW, PH); });
  AD_.wall = mk(x => {
    x.fillStyle = '#FDFDF8'; x.fillRect(0, 0, PW, PH); x.fillStyle = '#1C1C1C'; x.font = '800 47px Inter'; x.fillText('INTRODUCING OUR ALL NEW', 34, 74); x.fillText('AND IMPROVED RANGE OF', 34, 126);
    const w = 'premium quality products designed with you in mind using only the finest materials sourced from trusted partners across many regions which is why we are proud to announce that our award hopeful team has worked tirelessly around the clock to bring you features such as comfort and also durability and also value while keeping the same service you have come to expect since we first opened our doors please read on to learn more about our journey our values our process and our other products terms apply see below for the full list of terms'.split(' ');
    let i = 0; for (let r = 0; r < 24; r++) { const f = r < 8 ? 30 : r < 16 ? 25 : 20; x.font = `500 ${f}px Inter`; let l = ''; while (x.measureText(l + ' ' + w[i % w.length]).width < PW - 68) l += (l ? ' ' : '') + w[i++ % w.length]; const y = r < 8 ? 184 + r * 38 : r < 16 ? 484 + (r - 8) * 31 : 730 + (r - 16) * 25; x.fillText(l, 34, y); }
  });
  AD_.caps = mk(x => {
    x.fillStyle = '#FFE600'; x.fillRect(0, 0, PW, PH); x.save(); x.translate(PW / 2, PH / 2);
    for (let i = 0; i < 18; i++) { x.rotate(TAU_ / 18); x.fillStyle = i % 2 ? '#FF7A00' : '#FFE600'; x.beginPath(); x.moveTo(0, 0); x.lineTo(900, -160); x.lineTo(900, 160); x.fill(); }
    x.fillStyle = '#E60012'; x.beginPath(); for (let i = 0; i < 36; i++) { const a = i * Math.PI / 18, r = i % 2 ? 330 : 400; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); x.restore();
    x.textAlign = 'center'; x.lineJoin = 'round'; [['SALE', 172, 330, '#FFFFFF'], ['SALE', 172, 490, '#00E5FF'], ['SALE', 172, 650, '#7CFF00']].forEach(([s, z, y, c], i) => { x.save(); x.translate(PW / 2, y); x.rotate((i - 1) * 0.06); x.font = `${z}px Titan`; x.lineWidth = 26; x.strokeStyle = '#1500B8'; x.strokeText(s, 0, 0); x.fillStyle = c; x.fillText(s, 0, 0); x.restore(); });
  });
  AD_.beige = mk(x => { x.fillStyle = '#DCCFBB'; x.fillRect(0, 0, PW, PH); x.fillStyle = '#D2C3AC'; x.fillRect(0, 600, PW, 300); x.fillStyle = '#C6B498'; x.beginPath(); x.ellipse(PW / 2, 612, 170, 26, 0, 0, TAU_); x.fill(); x.fillStyle = '#E8DDCC'; x.beginPath(); x.roundRect(PW / 2 - 110, 330, 220, 280, 26); x.fill(); });
  AD_.lorem = mk(x => { x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, PW, PH); x.fillStyle = '#E3E6EC'; x.fillRect(60, 60, PW - 120, 400); x.strokeStyle = '#B9BFCB'; x.lineWidth = 8; x.strokeRect(60, 60, PW - 120, 400); x.beginPath(); x.moveTo(60, 60); x.lineTo(PW - 60, 460); x.moveTo(PW - 60, 60); x.lineTo(60, 460); x.stroke(); x.fillStyle = '#4A4F5B'; x.font = '700 82px Inter'; x.fillText('Lorem ipsum', 60, 590); x.font = '500 46px Inter'; x.fillText('Dolor sit amet, insert', 60, 670); x.fillText('product name here.', 60, 730); });
  AD_.logo = mk(x => { x.fillStyle = '#0B6BFF'; x.fillRect(0, 0, PW, PH); x.fillStyle = '#FFFFFF'; x.textAlign = 'center'; x.font = '900 560px Inter'; x.fillText('Lo', PW / 2 + 160, 520); x.fillText('go', PW / 2 - 60, 900); });
}
const TAU_ = Math.PI * 2;

// a dating profile, centred on 0,0. 860 x 1190
const CW = 860, CH = 1170;
function profile(photo, name, age, bio, o = {}) {
  rr(-CW / 2 + 16, -CH / 2 + 18, CW, CH, 56); fill(o.shade || INK);
  rr(-CW / 2, -CH / 2, CW, CH, 56); fill(WHITE);
  g.save(); rr(-CW / 2 + 20, -CH / 2 + 20, PW, PH, 40); g.clip(); g.translate(-CW / 2 + 20, -CH / 2 + 20); photo(); g.restore();
  const y = -CH / 2 + PH + 128, ns = fit(name, 82, age ? 560 : 760, { w: 800 }), nw = text(name, -CW / 2 + 56, y, ns, { a: 'left', w: 800 });
  if (age) text(age, -CW / 2 + 56 + nw + 20, y, ns * 0.86, { a: 'left', w: 400, c: '#4C4356' });
  if (o.tick) { const tx = -CW / 2 + 56 + nw + (age ? 118 : 56), ty = y - 28; star(tx, ty, 34, LILAC, 0, 8, 0.82); g.beginPath(); g.moveTo(tx - 13, ty + 1); g.lineTo(tx - 3, ty + 11); g.lineTo(tx + 15, ty - 10); stroke(WHITE, 8); }
  bio.forEach((b, i) => text(b, -CW / 2 + 56, y + 76 + i * 62, fit(b, 50, CW - 112, { w: 500 }), { a: 'left', w: 500, c: '#4C4356', ls: -0.02 }));
}
function stamp(s, c, k, x, y, r) { if (k > 0) at(x, y, { r, s: lerp(1.9, 1, OUT(k)) }, () => { const w = measure(s, 128, { w: 900, ls: -0.01 }) + 80; rr(-w / 2, -92, w, 184, 28); fill(WHITE); stroke(c, 18); text(s, 0, 47, 128, { w: 900, c, ls: -0.01 }); }); }
function heartField(c, t, n = 26, up = 50) {
  for (let i = 0; i < n; i++) { const s = 70 + hash(i) * 150, y = ((hash(i + 50) * 2300 - t * up * (0.6 + hash(i + 9))) % 2300 + 2300) % 2300 - 190; heart(hash(i + 20) * W, y, s, c, Math.sin(t * 1.4 + i) * 0.25 + (hash(i + 4) - .5) * .5); }
}

// ---------- 1: your brand is single ----------
function brandPhoto(t) {
  g.fillStyle = SKY; g.fillRect(0, 0, PW, PH); rays(PW / 2, PH * 0.52, 14, 900, t * 0.12, '#BDD8FF');
  g.fillStyle = '#A9C8F7'; g.beginPath(); g.ellipse(PW / 2, 660, 330, 44, 0, 0, TAU_); g.fill();
  at(PW / 2, 470, { r: -0.1 + Math.sin(t * 3.1) * 0.035, s: 1 }, () => sprite(IMG.shoe, 0, -Math.abs(Math.sin(t * 3.1)) * 20, 730));
  at(118, 128, { r: -0.1, s: 1 }, () => { circle(0, 0, 82); fill(WHITE); sprite(IMG.shield, 0, 4, 100); });
}
function s1(t) {
  g.fillStyle = PINK; g.fillRect(0, 0, W, H); heartField('#FF5C8E', t + 3);
  const hx = 0; const k = 1 + 0.05 * Math.exp(-t * 6);
  at(CX + hx, 330, { s: k }, () => { text('Your brand', 0, -40, 158, { c: WHITE, w: 800, ls: -0.05 }); });
  // "is single." with a full stop that drops
  at(CX, 470, { s: k }, () => text('is single.', 0, 0, 178, { c: INK, f: 'Newsreader', it: true, w: 500, ls: -0.035 }));
  const drop = tw(t, 3.78, 4.15, 0, 1, IN), y = 1165 + Math.sin(t * 2.2) * 8;
  at(CX, y + drop * 1500, { r: -0.035 + Math.sin(t * 1.7) * 0.012 + drop * 0.25, s: 0.93 + 0.05 * spring(t + 0.2, 2, 6) }, () => {
    profile(() => brandPhoto(t), 'YourBrand', '3', ['Great shoes. Loves long runs.', 'Not one good ad.'], { tick: true, shade: '#9E1244' });
    // "looking for" slaps on
    const p = spring(t - 1.1, 2.4, 7); if (p > 0) at(150, 590, { s: p, r: 0.05 + (1 - p) * 0.5 }, () => pill('Looking for: an ad that works', 45, LIME, INK, { shade: INK, w: 800 }));
  });
  // one lonely heart breaks
  const b = spring(t - 2.55, 2.4, 7), cr = knock(t - 3.3, 4, 5);
  if (b > 0) at(905, 640, { s: b * 1.35, r: 0.16 }, () => { const sp = 14 * OUT(prog(t, 3.25, 3.45)); [[-1, 0], [1, 1]].forEach(([d]) => { g.save(); g.beginPath(); const z = [[0, -80], [12, -34], [-12, -6], [10, 18], [0, 70]]; g.moveTo(d * 130, -80); z.forEach(p => g.lineTo(p[0], p[1])); g.lineTo(d * 130, 70); g.closePath(); g.translate(d * sp, 0); g.rotate(d * (sp * 0.012 + cr * 0.05)); g.clip(); heart(0, 0, 172, WHITE); heart(0, 0, 140, RED); g.restore(); }); });
}

// ---------- 2: the dates ----------
const INFO = {
  blur: ['Blurry', '240p', ['It’s an old photo.', 'I look the same.']],
  wall: ['Wall of Text', '', ['Let me tell you', 'absolutely everything.']],
  caps: ['SALE', '99', ['I ONLY TALK', 'LIKE THIS.']],
  beige: ['Beige', '', ['I like things.']], lorem: ['Lorem', '2000', ['Ipsum.']], logo: ['Big Logo', '', ['Can you make me bigger?']],
};
const CAP = [[6.98, 'Not you.'], [7.72, 'Still talking.'], [10.05, 'So loud.'], [11.62, 'Nope.'], [11.91, 'Nope.'], [12.85, 'Bless you, no.']];
function topbar(c = INK, bg = WHITE) {
  at(118, 172, {}, () => { circle(0, 0, 54); fill(bg); sprite(IMG.shield, 0, 3, 62); });
  text('YourBrand', 192, 188, 46, { a: 'left', w: 700, c });
}
function s2(t) {
  g.fillStyle = ROSE; g.fillRect(0, 0, W, H); heartField('#FFC3D3', t, 18, 30);
  topbar();
  let c = -1; CAP.forEach((q, i) => { if (t >= q[0]) c = i; });
  if (t < CAP[0][0]) pop('First, some dates.', CX, 385, 116, t, S.dates - 0.08, { w: 800, ls: -0.05, st: 0.05 });
  else if (c >= 0) { const [a, s] = CAP[c]; pop(s, CX, 390, fit(s, 176, 950, { w: 800, ls: -0.05 }), t, a, { w: 800, ls: -0.05, st: 0.05, c: c > 2 ? RED : INK }); }
  // deck, back to front
  for (let i = DATES.length - 1; i >= 0; i--) {
    const [id, a, s0, s1] = DATES[i]; if (t < a - 0.01 || t > s1 + 0.3) continue;
    const first = i === 0, k = first ? 1 : lerp(0.86, 1, spring(t - (DATES[i - 1][2] + 0.1), 2.2, 8)), drag = IO(prog(t, s0, s1)), pull = tw(t, s0 - 0.22, s0, 0, 1, OUT);
    const x = CX - pull * 46 - drag * 1250, y = 1105 + (first ? (1 - spring(t - a + 0.1, 1.5, 9)) * 1300 : 0) + drag * 130;
    const inf = INFO[id];
    at(x, y, { r: -pull * 0.05 - drag * 0.42 + (i % 2 ? 0.012 : -0.012), s: k }, () => {
      profile(() => { if (id === 'caps') { const z = 1.07 + .06 * Math.sin(t * 13); g.translate(PW / 2, PH / 2); g.rotate(Math.sin(t * 9) * .025); g.scale(z, z); g.translate(-PW / 2, -PH / 2); } g.drawImage(AD_[id], 0, 0); }, inf[0], inf[1], inf[2], { shade: BERRY });
      stamp('NOPE', RED, prog(t, s0 - 0.16, s0 - 0.03), 170, -380, 0.22);
    });
  }
  // hand drags the first three, then flicks
  DATES.forEach(([, a, s0, s1], i) => {
    const from = i ? Math.max(a + 0.08, DATES[i - 1][3] - 0.02, s0 - 0.9) : s0 - 1.2; if (t < from || t > s1 + 0.06) return;
    const come = OUT(prog(t, from, Math.max(from + 0.1, s0 - 0.3))), pull = tw(t, s0 - 0.22, s0, 0, 1, OUT), d = IO(prog(t, s0, s1));
    hand(lerp(900, 770, come) - pull * 46 - d * 860, lerp(1700, 1465, come) + d * 40, prog(t, s0 - 0.26, s0 - 0.2) * (1 - d), -0.34 - d * 0.2);
  });
}

// ---------- 3: oh, hello ----------
function winnerPhoto(t) { const z = 1.04 + 0.03 * Math.sin(t * 1.3); g.save(); g.translate(PW / 2, PH / 2); g.scale(z, z); drawCover(g, IMG.tpl, -PW / 2, -PH / 2, PW, PH, 0, 0.5, 0.5); g.restore(); }
function winner(t, o = {}) {
  profile(() => winnerPhoto(t), 'The Winner', '', ['Proven. Stops thumbs.', 'Really nice layout.'], { tick: true, shade: o.shade || INK });
  at(CW / 2 - 160, -CH / 2 + 78, { r: 0.05 }, () => pill('Winning ad', 41, LIME, INK, { w: 800 }));   // sits over the other brand's mark
}
function s3(t) {
  const lt = t - S.one; g.fillStyle = BERRY; g.fillRect(0, 0, W, H); rays(CX, 1080, 18, 1700, lt * 0.16, '#5E1860');
  topbar(WHITE);
  if (t < S.one + 1.15) pop('Oh.', CX, 395, 190, t, S.one + 0.5, { c: WHITE, w: 800, ls: -0.05 }); else pop('Hello, you.', CX, 395, 190, t, S.one + 1.15, { c: LIME, f: 'Newsreader', it: true, w: 500, ls: -0.035, st: 0.1 });
  const sw = IO(prog(t, YES, YES + 0.42)), pull = tw(t, YES - 0.25, YES, 0, 1, OUT), k = spring(lt, 1.9, 5.5), beat = 1 + 0.022 * (pulse(t, YES - 0.73, 0.16) + pulse(t, YES - 0.5, 0.16));
  at(CX + pull * 50 + sw * 1300, 1110 + (1 - k) * 500 + sw * 60, { s: lerp(0.8, 1, k) * beat, r: Math.sin(lt * 1.8) * 0.014 + pull * 0.05 + sw * 0.4 }, () => {
    winner(t, { shade: '#240424' });
    const q = OUT(prog(lt, 1.0, 1.6)); if (q > 0 && q < 1) { g.save(); rr(-CW / 2 + 20, -CH / 2 + 20, PW, PH, 40); g.clip(); g.translate(lerp(-900, 900, q), 0); g.rotate(0.35); g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(-60, -900, 70, 1800); g.fillRect(40, -900, 24, 1800); g.restore(); }
    stamp('YES', GREEN, prog(t, YES - 0.17, YES - 0.03), -200, -330, -0.2);
  });
  [[96, 560, 60, 0.3], [985, 530, 74, 0.5], [84, 1700, 54, 0.75], [980, 1690, 66, 0.95]].forEach(([x, y, s, a], i) => { const q = spring(lt - a, 2.6, 6); if (q > 0) star(x, y + Math.sin(t * 2 + i) * 14, s * q * (1 + 0.18 * Math.sin(t * 5 + i * 2)), i % 2 ? LIME : WHITE, t * 0.5 + i); });
  burst(t, YES - 0.1, 22, CX + 250, 1000, 1500, 0.9, (i, x, y, r, s) => heart(x, y, (50 + hash(i) * 70) * s, [PINK, WHITE, LIME][i % 3], r * 0.3), 500, 4);
  if (t > YES - 0.5) { const come = OUT(prog(t, YES - 0.5, YES - 0.28)); hand(lerp(560, 420, come) + pull * 50 + sw * 800, lerp(2050, 1400, come), prog(t, YES - 0.3, YES - 0.24), -0.32 + sw * 0.25); }
}

// ---------- 4: it's a match ----------
function s4(t) {
  const lt = t - S.match, HIT = 0.34, hit = lt - HIT;
  g.save(); const q = knock(hit, 9, 7) * 26; g.translate(q, q * 0.6);
  if (hit <= 0) s3(t); else { g.fillStyle = INK; g.fillRect(-60, -60, W + 120, H + 120); }
  // the two halves slam together along a slanted seam
  const m = IN(prog(lt, 0, HIT)), off = (1 - m) * 640;
  poly([[640 + off, -60], [W + 60 + off, -60], [W + 60 + off, H + 60], [440 + off, H + 60]]); fill(PINK);
  poly([[-60 - off, -60], [640 - off, -60], [440 - off, H + 60], [-60 - off, H + 60]]); fill(LILAC);
  if (hit > 0) rays(CX, 1010, 20, 1700, lt * 0.2, 'rgba(255,255,255,.10)');
  const sq = 1 - 0.1 * Math.max(0, knock(hit, 3, 8)), sway = Math.sin(lt * 2.2) * 0.02, lean = OUT(prog(hit, 0, 0.4));
  at(CX - 215 - off * 1.4, 1125 + Math.sin(lt * 2) * 8, { s: 0.60, sx: sq, r: -0.13 + sway + (1 - lean) * 0.13 }, () => winner(t, { shade: '#2B1E8F' }));
  at(CX + 215 + off * 1.4, 1180 - Math.sin(lt * 2) * 8, { s: 0.60, sx: sq, r: 0.11 - sway - (1 - lean) * 0.11 }, () => profile(() => brandPhoto(t), 'YourBrand', '3', ['Great shoes.'], { tick: true, shade: '#9E1244' }));
  ring(CX, 1130, prog(hit, 0, 0.55), 60, 900, WHITE, 60);
  const hb = spring(hit - 0.05, 2.3, 5), bt = 1 + 0.09 * (pulse(lt % 0.9, 0.1, 0.15) + pulse(lt % 0.9, 0.3, 0.15));
  if (hb > 0) at(CX, 1150, { s: hb * bt }, () => { heart(0, 6, 262, INK); heart(0, 0, 236, WHITE); heart(0, 0, 196, RED); });
  burst(t, S.match + HIT, 40, CX, 1120, 2300, 1.7, (i, x, y, r, s) => i % 4 ? heart(x, y, (40 + hash(i) * 80) * s, [WHITE, LIME, '#FFB3C8', RED][i % 4], r * 0.4) : star(x, y, 44 * s, LIME, r), 700, 11);
  g.restore();
  // the script line is written on from left to right behind a hard edge
  const wk = IO(prog(hit, 0.08, 0.75));
  if (wk > 0) { g.save(); g.beginPath(); g.rect(0, 0, 40 + wk * 1060, 760); g.clip(); at(CX - 6, 500, { r: -0.075 }, () => text('It’s a match', 0, 0, 222, { f: 'Dafoe', c: WHITE, sc: INK, sw: 24, sh: [10, 14, INK] })); g.restore(); }
  pop('A winning ad. And your brand.', CX, 1690, 70, t, S.match + 1.1, { c: WHITE, w: 700, st: 0.05 });
}

// ---------- 5: the chat ----------
const MSG = [[0.35, 'them', 'Love your shoes.'], [1.2, 'you', 'Love your layout.'], [2.0, 'them', 'Want to make some ads?']];
function s5(t) {
  const lt = t - S.chat; g.fillStyle = CREAM; g.fillRect(0, 0, W, H);
  // header: both faces
  const hk = MOVE(prog(lt, 0, 0.35)); g.save(); g.translate(0, (hk - 1) * 460); rr(-20, -40, W + 40, 410, 0); fill(WHITE); g.fillStyle = '#F0DCC6'; g.fillRect(0, 366, W, 6);
  at(178, 262, {}, () => { circle(0, 0, 72); g.save(); g.clip(); drawCover(g, IMG.tpl, -72, -72, 144, 144, 0, 0.35, 0.9); g.restore(); circle(0, 0, 72); stroke(PINK, 8); });
  text('The Winner', 282, 256, 60, { a: 'left', w: 800 }); circle(296, 306, 11); fill(GREEN); text('Online now', 320, 320, 40, { a: 'left', w: 500, c: '#7A6F84', ls: -0.02 }); g.restore();
  let y = 560; const step = 250;
  MSG.forEach(([a, who, s], i) => {
    const me = who === 'you', z = 74, w = measure(s, z, { w: 600 }) + 116, h = 178, yy = y + i * step, dots = i !== 1 ? 0.32 : 0.2;
    const ax = me ? W - 60 : 60, k = spring(lt - a, 2.4, 8), tk = spring(lt - a + dots, 3, 9);
    if (k <= 0 && tk > 0) at(ax, yy + h, { s: tk }, () => { const dw = 210; rr(me ? -dw : 0, -h * 0.8, dw, h * 0.8, 62); fill(me ? LILAC : WHITE); for (let d = 0; d < 3; d++) { circle((me ? -dw : 0) + 60 + d * 45, -h * 0.4 - Math.max(0, Math.sin(t * 14 - d * 0.9)) * 16, 13); fill(me ? WHITE : '#B7A9BD'); } });
    if (k > 0) at(ax, yy + h, { s: k, r: (1 - k) * (me ? 0.2 : -0.2) }, () => { g.beginPath(); g.roundRect(me ? -w : 0, -h, w, h, me ? [78, 78, 18, 78] : [78, 78, 78, 18]); fill(me ? LILAC : WHITE); text(s, (me ? -w : 0) + 58, -h / 2 + 27, z, { a: 'left', w: 600, c: me ? WHITE : INK }); });
  });
  // the reply is the Render button
  const TAP = 3.2, k = spring(lt - 2.5, 2, 6), press = pulse(lt, TAP, 0.2);
  if (k > 0) at(CX, 1500, { s: k * (1 + 0.03 * Math.sin(lt * 9) * (lt < TAP ? 1 : 0)) * (1 - 0.08 * press) }, () => { const w = 700, h = 210; rr(-w / 2 + 12, -h / 2 + 16, w, h, 105); fill(INK); rr(-w / 2, -h / 2, w, h, 105); fill(PINK); const tw_ = measure('Render', 104, { w: 800 }); bolt(-tw_ / 2 - 18, 0, 104, WHITE); text('Render', 52, 36, 104, { w: 800, c: WHITE }); });
  // hearts float up from the last message
  for (let i = 0; i < 7; i++) { const s0 = lt - 2.1 - i * 0.12; if (s0 > 0 && s0 < 1.3) heart(700 + hash(i) * 260 + Math.sin(s0 * 6 + i) * 24, 1180 - s0 * 620, (44 + hash(i + 3) * 46) * BACK(clamp01(s0 / 0.2)) * (1 - prog(s0, 1.05, 1.3)), i % 2 ? PINK : RED, Math.sin(s0 * 5 + i) * 0.3); }
  if (lt > 2.68) { const m = OUT(prog(lt, 2.68, TAP)); hand(lerp(900, 700, m), lerp(2200, 1535, m), press); }
  // hard round wipe out of the press
  const r = IO(prog(lt, TAP + 0.12, TAP + 0.48)); if (r > 0) { circle(700, 1535, r * 1900); fill(SKY); }
}

// ---------- 6: seconds later, it's an ad ----------
function balloon(x, y, c, t, i, s = 1) {
  if (s < 0.05) return;
  const b = Math.sin(t * 1.6 + i) * 16; g.beginPath(); g.moveTo(x + b, y + 130 * s); g.bezierCurveTo(x - 30, y + 330, x + 40, y + 460, x, y + 700); stroke('rgba(23,16,31,.55)', 5);
  at(x + b, y, { s, r: Math.sin(t * 1.3 + i) * 0.06 }, () => { poly([[0, 118], [-20, 150], [20, 150]]); fill(c); g.beginPath(); g.ellipse(0, 0, 104, 126, 0, 0, TAU_); fill(c); g.beginPath(); g.ellipse(-38, -50, 17, 32, 0.5, 0, TAU_); fill('rgba(255,255,255,.75)'); });
}
function callout(s, x, y, tx, ty, t, a, bg, c, bend = 60) {
  const k = spring(t - a, 2.4, 7); if (k <= 0) return; const q = OUT(prog(t, a + 0.08, a + 0.4));
  g.save(); g.setLineDash([900 * q, 2000]); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + tx) / 2 + bend, (y + ty) / 2, tx, ty); stroke(INK, 11); g.restore(); if (q > 0.95) { circle(tx, ty, 17); fill(bg); stroke(INK, 9); }
  at(x, y, { s: k, r: (1 - k) * 0.3 }, () => pill(s, 60, bg, c, { shade: INK, w: 800 }));
}
function s6(t) {
  const lt = t - S.born; g.fillStyle = SKY; g.fillRect(0, 0, W, H);
  // title one: nine months, crossed out
  const SW = 2.95;
  if (lt < SW) {
    pop('Nine months', CX, 880, 168, t, S.born - 0.12, { w: 800, ls: -0.05 }); pop('later', CX, 1060, 190, t, S.born + 0.62, { f: 'Newsreader', it: true, w: 500, ls: -0.035 });
    const q = MOVE(prog(lt, 1.72, 1.88)), q2 = MOVE(prog(lt, 1.86, 2.0)); if (q > 0) { g.beginPath(); g.moveTo(50, 838); g.lineTo(50 + 980 * q, 816); stroke(RED, 30); } if (q2 > 0) { g.beginPath(); g.moveTo(320, 1022); g.lineTo(320 + 440 * q2, 1006); stroke(RED, 30); }
    return;
  }
  rays(CX, 1090, 16, 1700, lt * 0.12, '#BFDBFF');
  balloon(130, 640, PINK, t, 0, spring(lt - SW - 0.1, 1.8, 6)); balloon(955, 610, LILAC, t, 2, spring(lt - SW - 0.2, 1.8, 6)); balloon(1010, 850, LIME, t, 4, 0.8 * spring(lt - SW - 0.3, 1.8, 6)); balloon(66, 890, '#FFB02E', t, 5, 0.8 * spring(lt - SW - 0.35, 1.8, 6));
  pop('Seconds later.', CX, 268, 128, t, S.born + SW + 0.08, { w: 800, ls: -0.045, st: 0.06 });
  pop('It’s an ad.', CX, 450, 190, t, S.born + SW + 0.8, { f: 'Newsreader', it: true, w: 500, ls: -0.04, c: PINK, st: 0.1 });
  // the newborn drops in and lands with a squash
  const a = SW + 0.12, fall = IN(prog(lt, a, a + 0.32)), land = lt - a - 0.32, sq = land > 0 ? knock(land, 3.2, 6) * 0.16 : -0.06 * prog(lt, a, a + 0.3);
  const w = 700, h = w * 869 / 700, by = 1520;
  g.beginPath(); g.ellipse(CX + 10, by + 14, 390 * fall, 34 * fall, 0, 0, TAU_); fill('#9CC3F3');
  at(CX, by - (1 - fall) * 1600, { sx: 1 + sq, sy: 1 - sq, r: Math.sin(lt * 2) * 0.012 }, () => { g.save(); g.translate(0, -h / 2); card(IMG.out, w, h, 34, INK, 16, 14); g.restore(); });
  burst(t, S.born + a + 0.32, 26, CX, by, 1700, 1.2, (i, x, y, r, s) => i % 2 ? heart(x, y, (40 + hash(i) * 50) * s, [PINK, LILAC, WHITE][i % 3], r * .3) : star(x, y, 40 * s, LIME, r), 1500, 5, Math.PI, -Math.PI / 2);
  callout('Its layout.', 290, 690, 548, 905, t, S.born + SW + 1.6, LILAC, WHITE, 90);
  callout('Your shoes.', 300, 1680, 470, 1330, t, S.born + SW + 2.6, LIME, INK, -40);
}

// ---------- 7: the family ----------
const GRID = (() => { const L = []; for (let r = -7; r <= 7; r++) for (let c = -6; c <= 6; c++) L.push([c, r, Math.hypot(c, r * 1.15)]); return L.sort((a, b) => a[2] - b[2]); })();
function s7(t) {
  const lt = t - S.family; g.fillStyle = LIME; g.fillRect(0, 0, W, H);
  // camera pulls back from the first ad until the wall fills the frame
  const z = keys(lt, [[0, 1.0], [0.25, 0.96], [2.0, 0.3, IO], [5.35, 0.225]]), cw = 700, ch = 869, gx = 60, gy = 60, drift = lt * 26;
  g.save(); g.translate(CX, 1085); g.scale(z, z); g.rotate(-0.045 * IO(prog(lt, 0.2, 1.8)));
  GRID.forEach(([c, r, d], n) => {
    const col = ((c % 2) + 2) % 2, x = c * (cw + gx), y = r * (ch + gy) + (n ? (col ? -1 : 1) * drift + (col ? 300 * IO(prog(lt, 0.1, 0.9)) : 0) : drift);
    if (Math.abs(x * z) > 760 || y * z > 1050 || y * z < -1300) return;
    const k = n ? spring(lt - 0.12 - d * 0.15 - hash(n) * 0.1, 2.2, 7) : 1; if (k <= 0) return;
    at(x, y, { s: k, r: (1 - k) * (hash(n) - 0.5) * 1.2 }, () => {
      const v = (((c * 5 + r * 3) % 9) + 9) % 9;
      if (n && (v === 2 || v === 6)) { rr(-cw / 2 + 22, -ch / 2 + 22, cw, ch, 34); fill('#8DB31A'); clip(v === 2 ? 'va4' : 'va5', lt + n * 0.3, cw, ch, 34); at(-cw / 2 + 92, -ch / 2 + 92, {}, () => { circle(0, 0, 58); fill(INK); poly([[-16, -26], [28, 0], [-16, 26]]); fill(WHITE); }); }
      else card(n ? IMG['a' + (1 + (((c * 3 + r * 5) % 13) + 13) % 13)] : IMG.out, cw, ch, 34, '#8DB31A', 22);
    });
  });
  g.restore();
  // words sit on solid labels so they always read
  const k1 = spring(lt - 1.08, 2.2, 7), k3 = spring(lt - 2.15, 2.2, 7), k2 = spring(lt - 3.66, 2.2, 7);
  if (k1 > 0) at(CX, 330, { s: k1, r: -0.03 }, () => pill('Hundreds of ads.', 108, INK, WHITE, { w: 800, sq: true, pad: 0.9 }));
  if (k3 > 0) at(CX, 510, { s: k3, r: 0.02 }, () => pill('In under 10 minutes.', 74, WHITE, INK, { w: 800, sq: true, pad: 0.9 }));
  if (k2 > 0) at(CX, 1590, { s: k2, r: 0.03 }, () => { const s = 'They grow up so fast.', o = { f: 'Newsreader', it: true, w: 500, ls: -0.03 }; const w = measure(s, 100, o) + 90; rr(-w / 2, -92, w, 184, 36); fill(PINK); text(s, 0, 30, 100, { ...o, c: WHITE }); });
}
function s8(t) {
  const lt = t - S.end; g.fillStyle = CREAM; g.fillRect(0, 0, W, H); heartField('#FFE6D2', lt + 2, 20, 36);
  fan(lt, 0.7, ['a8', 'a4', 'out', 'a6', 'a1'], 1790, 360);
  endCard({ t: lt, line: 'Find your perfect match.', c: INK, accent: PINK, sub: '#85776F', y: -130 });
}

function render(t) {
  if (t < S.dates) s1(t); else if (t < S.one) s2(t); else if (t < S.match) s3(t); else if (t < S.chat) s4(t); else if (t < S.born) s5(t); else if (t < S.family) s6(t); else if (t < S.end) s7(t); else s8(t);
  // hard panel that pushes in over the last moments before a cut
  const push = (cut, c, d = 0.26, dir = 1) => { const k = IO(prog(t, cut - d, cut)); if (k > 0 && t < cut) { g.fillStyle = c; dir > 0 ? g.fillRect(0, H - H * k, W, H) : g.fillRect(0, 0, W, H * k); } };
  push(S.dates, ROSE); push(S.chat, CREAM, 0.24, -1); push(S.end, CREAM, 0.28);
}
TOON.start(TOTAL, render, {}, build);
