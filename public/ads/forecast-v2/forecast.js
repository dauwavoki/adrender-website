// Ad forecast: a weather report for a shop that has run out of ads. Phone only, 1080x1920.
// drought -> the satellite picture -> winning ads meet your brand -> the week ahead -> the downpour -> live from the storm -> end card.
const { g, W, H, WHITE, IMG, TAU, clamp01, lerp, prog, drawCover, OUT, MOVE, IO, IN, BACK, spring, knock, tw, keys, hash, pulse, rr, circle, fill, stroke, poly, at, card, sprite, star, bolt, rays, burst, ring, measure, fit, text, pop, rise, pill, clip, talk, endCard } = TOON;
const INK = '#131638', NAVY = '#1B2A8C', DEEP = '#101A5E', BLUE = '#2F6BFF', SKY = '#8FD3FF', SEA = '#2D63E8', LAND = '#5BD08A', SUN = '#FFD02E', HOT = '#FF7A2B', RED = '#F0364B', CREAM = '#FFF6E3', SKIN = '#C47A4E', HAIR = '#2A1636', SUIT = '#FF4D8D';
const CX = W / 2;
const S = { dry: 0, sat: 5.15, front: 10.5, week: 15.4, pour: 22.1, live: 26.85, end: 33.1 };
const TOTAL = 36.4;
const HIT = 13.15, FIRST = 22.3, POUR = 24.0, SMACK = 30.33;
// the voice: [from, to in the recorded take, when it plays here, louder by]
const VO = { rate: 1.08, cuts: [[0.03, 0.76, 0.1], [1.02, 3.61, 1.0], [4.01, 5.67, 3.6], [6.31, 7.43, 5.3], [7.76, 9.94, 6.5], [10.1, 11.69, 8.75], [12.12, 14.56, 10.6], [14.9, 16.66, 13.35], [17.85, 19.09, 15.6], [19.35, 20.83, 17.0], [21.11, 22.78, 18.5], [23.05, 24.3, 20.1], [24.64, 25.13, 21.32, 2], [25.73, 26.57, 22.85], [27.08, 28.39, 24.05], [28.58, 29.65, 25.55], [29.95, 33.47, 27.0], [33.53, 34.0, 30.33], [34.7, 36.14, 31.35], [36.67, 37.41, 33.35], [37.73, 38.67, 34.4]] };
const line = (pts, c, w) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); stroke(c, w); };
const oval = (x, y, a, b, r = 0) => { g.beginPath(); g.ellipse(x, y, Math.max(0, a), Math.max(0, b), r, 0, TAU); };
const inked = (c, w = 11) => { fill(c); stroke(INK, w); };
const STORM = {}; for (let i = 1; i <= 13; i++) STORM['w' + i] = `/ads/assets/storm/w-${String(i).padStart(2, '0')}.webp`;   // winning ads in other colours, until they meet yours

// ---------- the shop: windows for eyes, a door for a mouth, a red carpet for a tongue. 0,0 is the doorstep ----------
function shop(t, o = {}) {
  const m = o.mood ?? 0, lk = o.look || [0, 0], sq = o.sq || 0, bl = (t % 3.1) > 3.0 && !o.shut;
  g.save(); g.scale(1 + sq, 1 - sq);
  oval(16, 6, 270, 30); fill('rgba(19,22,56,.28)');
  rr(-210, -400, 420, 404, 20); inked(CREAM, 12);
  // eyes
  [-1, 1].forEach(d => { rr(d * 105 - 62, -262, 124, 118, 26); inked(WHITE, 11); g.save(); g.clip();
    if (o.happy) { g.fillStyle = CREAM; g.fillRect(d * 105 - 70, -270, 140, 140); g.beginPath(); g.arc(d * 105, -178, 38, Math.PI * 1.1, Math.PI * 1.9); stroke(INK, 14); }
    else { circle(d * 105 + lk[0] * 26, -200 + lk[1] * 26, 27); fill(INK); circle(d * 105 + lk[0] * 26 + 9, -211 + lk[1] * 26, 9); fill(WHITE); const lid = bl ? 1 : m < 0 ? 0.46 : 0; if (lid) { g.save(); g.translate(d * 105, -262); g.rotate(d * 0.16 * (m < 0 ? 1 : 0)); g.fillStyle = '#EBD9B4'; g.fillRect(-90, -30, 180, 30 + 118 * lid); line([[-90, 118 * lid], [90, 118 * lid]], INK, 9); g.restore(); } }
    g.restore(); rr(d * 105 - 62, -262, 124, 118, 26); stroke(INK, 11); });
  oval(-158, -112, 26, 16); fill('#FFAE9A'); oval(158, -112, 26, 16); fill('#FFAE9A');
  // door mouth
  if (m < 0) { const pant = Math.sin(t * 9) * 7; g.beginPath(); g.moveTo(-56, 0); g.lineTo(-56, -70); g.quadraticCurveTo(0, -128, 56, -70); g.lineTo(56, 0); g.closePath(); inked('#5A2030', 11); g.beginPath(); g.moveTo(-32, -34); g.lineTo(32, -34); g.lineTo(44, 74 + pant); g.quadraticCurveTo(0, 104 + pant, -44, 74 + pant); g.closePath(); inked(RED, 10); line([[0, -22], [0, 48 + pant]], '#B81F36', 8); }
  else { const w = 60 + m * 26; g.beginPath(); g.moveTo(-w, -104); g.lineTo(w, -104); g.quadraticCurveTo(w, -4, 0, -2); g.quadraticCurveTo(-w, -4, -w, -104); g.closePath(); inked('#5A2030', 11); g.save(); g.clip(); oval(0, -4, w * .7, 40); fill('#FF6F7E'); g.restore(); }
  // awning and sign
  const aw = 7, sw = 490 / aw; for (let i = 0; i < aw; i++) { g.beginPath(); g.moveTo(-245 + i * sw, -400); g.lineTo(-245 + (i + 1) * sw, -400); g.lineTo(-245 + (i + 1) * sw, -318); g.arc(-245 + (i + .5) * sw, -318, sw / 2, 0, Math.PI); g.closePath(); inked(i % 2 ? WHITE : RED, 10); }
  g.save(); g.translate(0, -400); g.rotate(m < 0 ? -0.05 : 0); rr(-200, -124, 400, 118, 24); inked(NAVY, 12); text('YOUR SHOP', 0, -42, 60, { w: 900, c: SUN, ls: -0.01 }); g.restore();
  g.restore();
}
// an umbrella held upside down like a bowl
function brolly(fillK, t) { line([[0, 60], [0, -200]], INK, 26); line([[0, 60], [0, -200]], '#C9D3EA', 11);
  if (fillK > 0) for (let i = 0; i < Math.round(fillK * 26); i++) { const row = Math.floor(i / 7), c = i % 7; at(-190 + c * 63 + (row % 2) * 26, -296 - row * 56 + Math.abs(c - 3) * 12, { r: (hash(i) - .5) * 1.1, s: .5 }, () => card(IMG['a' + (1 + i * 5 % 13)], 196, 244, 16, INK, 8, 8)); }
  g.beginPath(); g.moveTo(-310, -330); g.quadraticCurveTo(-240, -130, 0, -118); g.quadraticCurveTo(240, -130, 310, -330); g.quadraticCurveTo(232, -292, 155, -318); g.quadraticCurveTo(78, -276, 0, -306); g.quadraticCurveTo(-78, -276, -155, -318); g.quadraticCurveTo(-232, -292, -310, -330); g.closePath(); inked(BLUE, 12); [-155, 0, 155].forEach(x => { g.beginPath(); g.moveTo(x, -312); g.quadraticCurveTo(x * .7, -190, 0, -118); stroke(INK, 8); }); line([[0, -110], [0, -80]], INK, 20); }

// ---------- the forecaster. 0,0 is the middle of the face ----------
function anchor(t, o = {}) {
  const wind = o.wind || 0, bl = (t % 2.9) > 2.8, lk = o.look || [0, 0], coat = o.coat;
  // body
  g.beginPath(); g.moveTo(-290, 720); g.bezierCurveTo(-300, 400, -220, 270, -84, 240); g.lineTo(84, 240); g.bezierCurveTo(220, 270, 300, 400, 290, 720); g.closePath(); inked(coat ? SUN : SUIT, 12);
  if (coat) { line([[0, 270], [0, 720]], INK, 10); [360, 480, 600].forEach(y => { circle(40, y, 14); fill(INK); }); }
  else { poly([[-80, 236], [0, 470], [80, 236]]); inked(WHITE, 10); poly([[-26, 282], [26, 282], [40, 420], [0, 474], [-40, 420]]); inked(BLUE, 9); poly([[-86, 232], [-14, 480], [-130, 400], [-150, 300]]); inked(SUIT, 10); poly([[86, 232], [14, 480], [130, 400], [150, 300]]); inked(SUIT, 10); }
  rr(-56, 130, 112, 136, 44); inked(SKIN, 11);
  g.save(); g.rotate((o.tilt || 0) + wind * 0.1);
  // hair behind
  if (!coat) { g.beginPath(); g.moveTo(-190, 30); g.bezierCurveTo(-270, -250, -80, -330, 40, -300); g.bezierCurveTo(230, -300, 250, -90, 188, 40); g.closePath(); inked(HAIR, 12); }
  else { g.beginPath(); g.moveTo(-206, 160); g.bezierCurveTo(-270, -200, -120, -300, 10, -296); g.bezierCurveTo(170, -300, 262, -170, 204, 160); g.closePath(); inked('#D99A12', 11); }
  oval(-172, 20, 32, 42); inked(SKIN, 11); oval(172, 20, 32, 42); inked(SKIN, 11);
  g.beginPath(); g.moveTo(-170, -110); g.bezierCurveTo(-186, 90, -120, 206, 0, 208); g.bezierCurveTo(120, 206, 186, 90, 170, -110); g.closePath(); inked(SKIN, 12);
  oval(-112, 74, 32, 20); fill('#D9704F'); oval(112, 74, 32, 20); fill('#D9704F');
  [-1, 1].forEach(d => {
    if (o.squint || bl) { line(o.squint ? [[d * 104, -22], [d * 48, -4], [d * 104, 14]] : [[d * 42, -2], [d * 104, -2]], INK, 13); }
    else { oval(d * 72, -6, 35, 41); inked(WHITE, 9); circle(d * 72 + lk[0] * 14, -6 + lk[1] * 16, 19); fill(INK); circle(d * 72 + lk[0] * 14 + 6, -14 + lk[1] * 16, 6); fill(WHITE); }
    line([[d * 36, -74 - (o.brow || 0) * 16], [d * 112, -80 - (o.brow || 0) * 24]], HAIR, 17); });
  g.beginPath(); g.moveTo(-6, 6); g.quadraticCurveTo(-30, 62, 8, 62); stroke('#8E4B2B', 11);
  const mo = o.mouth ?? .7; g.beginPath(); g.moveTo(-66, 102); g.quadraticCurveTo(0, 116, 66, 102); g.quadraticCurveTo(54, 108 + 84 * mo, 0, 108 + 84 * mo); g.quadraticCurveTo(-54, 108 + 84 * mo, -66, 102); g.closePath(); inked('#6E1630', 10); g.save(); g.clip(); g.fillStyle = WHITE; g.fillRect(-70, 96, 140, 27); g.restore();
  if (coat) {   // yellow hood, and hair that streams out of it
    for (let i = 0; i < 4; i++) { const y = -150 + i * 44, w = Math.sin(t * 17 + i * 1.3) * 26; g.beginPath(); g.moveTo(-150, y - 10); g.bezierCurveTo(-230, y - 40 + w, -320, y + 20 - w, -400 - i * 12, y - 10 + w); g.bezierCurveTo(-320, y + 60 - w, -230, y + 40 + w, -160, y + 40); g.closePath(); inked(HAIR, 9); }
    g.beginPath(); g.moveTo(-150, -70); g.bezierCurveTo(-120, -190, 100, -200, 148, -80); g.bezierCurveTo(90, -120, 40, -128, 10, -96); g.bezierCurveTo(-30, -130, -100, -120, -150, -70); g.closePath(); inked(HAIR, 10);
    g.beginPath(); g.moveTo(-214, 150); g.bezierCurveTo(-280, -210, -120, -320, 10, -310); g.bezierCurveTo(180, -310, 270, -170, 210, 150); g.bezierCurveTo(196, 60, 190, -60, 140, -128); g.bezierCurveTo(60, -178, -70, -178, -142, -128); g.bezierCurveTo(-190, -60, -196, 60, -214, 150); g.closePath(); inked(SUN, 12);
  } else { g.beginPath(); g.moveTo(-180, -60); g.bezierCurveTo(-190, -230, -40, -300, 90, -262); g.bezierCurveTo(200, -230, 196, -110, 176, -56); g.bezierCurveTo(150, -130, 100, -160, 30, -166); g.bezierCurveTo(-60, -170, -130, -130, -180, -60); g.closePath(); inked(HAIR, 12); g.beginPath(); g.moveTo(-90, -200); g.bezierCurveTo(-30, -246, 40, -246, 110, -216); stroke('#5A3A72', 13); }
  g.restore();
}
function arm(x0, y0, x1, y1, bend, c, point = 0) {   // a sleeve and a hand; point = direction of the finger
  const mx = (x0 + x1) / 2 + bend[0], my = (y0 + y1) / 2 + bend[1], p = () => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(mx, my, x1, y1); };
  p(); stroke(INK, 128); p(); stroke(c, 104); const a = Math.atan2(y1 - my, x1 - mx); g.save(); g.translate(x1, y1); g.rotate(a); rr(-14, -58, 36, 116, 14); inked(WHITE, 10);
  if (point) { line([[60, -18], [168, -26]], INK, 58); line([[60, -18], [168, -26]], SKIN, 36); } oval(66, 4, 56, 48); inked(SKIN, 11); if (point) { line([[70, -20], [168, -26]], SKIN, 36); } [[84, 6], [80, 26]].forEach(q => line([[q[0], q[1]], [q[0] - 34, q[1] + 2]], INK, 8)); g.restore();
}
function mic(x, y, r) { at(x, y, { r }, () => { rr(-22, 0, 44, 170, 20); inked('#2A2F5E', 10); circle(0, -20, 48); inked('#8A93C9', 11); rr(-58, 44, 116, 74, 14); inked(RED, 10); text('AD', 0, 98, 50, { w: 900, c: WHITE }); }); }

// ---------- screen furniture ----------
function lower(t, t0, tag, s, y = 1560) {
  const k = MOVE(prog(t, t0, t0 + .4)), k2 = MOVE(prog(t, t0 + .12, t0 + .55)); if (k <= 0) return; const z = fit(s, 82, 900, { w: 800 });
  g.fillStyle = INK; g.fillRect(0, y + 12, (W - 40) * k2 + 14, 150); g.fillStyle = WHITE; g.fillRect(0, y, (W - 40) * k2, 150); g.save(); g.beginPath(); g.rect(0, y, (W - 40) * k2, 150); g.clip(); text(s, 60, y + 104, z, { a: 'left', w: 800, c: INK }); g.restore();
  const tw_ = measure(tag, 52, { w: 800 }) + 120; g.save(); g.translate(-(1 - k) * 700, 0); g.fillStyle = RED; g.fillRect(0, y - 86, tw_ + 60, 86); if (Math.floor(t * 2) % 2 === 0) { circle(76, y - 43, 14); fill(WHITE); } text(tag, 108, y - 25, 52, { a: 'left', w: 800, c: WHITE }); g.restore();
}
function ticker(t, y = 1792) { g.fillStyle = INK; g.fillRect(0, y, W, H - y); g.fillStyle = SUN; g.fillRect(0, y, W, 9); const s = 'Umbrellas selling out   ·   Winds from every direction   ·   Dogs barking at ads   ·   '; const z = 50, w = measure(s, z, { w: 600, ls: -.01 }); for (let i = 0; i < 3; i++) text(s, i * w - (t * 190) % w, y + 84, z, { a: 'left', w: 600, c: WHITE, ls: -.01 }); }
function cloud(x, y, s, c, edge = true) { const P = [[-120, 20, 74], [-50, -34, 92], [48, -46, 104], [130, 12, 80], [10, 34, 84]]; g.save(); g.translate(x, y); g.scale(s, s); if (edge) P.forEach(p => { circle(p[0], p[1], p[2] + 11); fill(INK); }); P.forEach(p => { circle(p[0], p[1], p[2]); fill(c); }); g.restore(); }

// ---------- 1: ad drought ----------
const CRACK = [[[80, 1330], [230, 1400], [200, 1500], [360, 1590], [320, 1760], [420, 1930]], [[1000, 1340], [850, 1420], [900, 1530], [760, 1620], [820, 1780], [730, 1930]], [[230, 1400], [420, 1380], [520, 1440]], [[850, 1420], [690, 1400], [600, 1450], [520, 1440], [560, 1580], [360, 1590]], [[560, 1580], [760, 1620]], [[560, 1580], [600, 1760], [520, 1930]], [[320, 1760], [100, 1800], [0, 1760]], [[820, 1780], [980, 1760], [1080, 1810]], [[200, 1500], [0, 1560]], [[900, 1530], [1080, 1570]]];
function s1(t) {
  g.save(); const z = 1 + .07 * IO(prog(t, 0, 5)); g.translate(CX, 1250); g.scale(z, z); g.translate(-CX, -1250);
  g.fillStyle = HOT; g.fillRect(-60, -60, W + 120, H + 120); rays(800, 760, 22, 2000, t * .1, '#FF8B3D');
  // a sun that is enjoying this
  at(800, 760, { s: 1 + Math.sin(t * 5) * .015 }, () => { star(0, 0, 330, INK, t * .25, 14, .78); star(0, 0, 312, '#FFB01F', t * .25, 14, .77); circle(0, 0, 216); inked(SUN, 13);
    line([[-150, -56], [150, -56]], INK, 20); [-1, 1].forEach(d => { rr(d * 78 - 66, -62, 132, 88, 34); fill(INK); line([[d * 78 - 30, -38], [d * 78 - 4, -12]], '#5D66B8', 13); }); g.beginPath(); g.arc(14, 50, 80, .2, Math.PI - .7); stroke(INK, 15); });
  g.beginPath(); g.moveTo(-60, 1240); g.quadraticCurveTo(300, 1160, 620, 1230); g.quadraticCurveTo(900, 1280, 1140, 1210); g.lineTo(1140, 2000); g.lineTo(-60, 2000); g.closePath(); inked('#E9A04F', 13);
  poly([[-60, 1320], [1140, 1320], [1140, 2000], [-60, 2000]]); fill('#F2B566'); CRACK.forEach(p => { line(p, '#A8602A', 17); });
  // cactus that has given up
  at(150, 1330, { s: .95, r: .03 * Math.sin(t * 2) }, () => { const p = [[[0, 0], [0, -230]], [[0, -110], [-78, -110], [-78, -40]], [[0, -150], [74, -150], [74, -92]]]; p.forEach(q => line(q, INK, 86)); p.forEach(q => line(q, '#3E9C5B', 62)); });
  // the shop, melting a little
  at(560, 1500, { s: 1.16 }, () => shop(t, { mood: -1, look: [Math.sin(t * 1.4) * .7, -.2], sq: .035 + Math.sin(t * 9) * .012 + .16 * pulse(t, 3.75, 1.1) }));
  for (let i = 0; i < 3; i++) { const q = (t * .8 + i / 3) % 1, x = 560 + [-262, 262, 236][i], y = 1160 + q * 210; at(x, y, { s: BACK(clamp01(q * 5)) * (1 - prog(q, .85, 1)) }, () => { g.beginPath(); g.moveTo(0, -36); g.bezierCurveTo(34, 6, 26, 34, 0, 34); g.bezierCurveTo(-26, 34, -34, 6, 0, -36); inked('#7FD4FF', 8); }); }
  // tumbleweed
  const k = prog(t, .35, 4.9), tx = lerp(-150, 1240, k), ty = 1690 - Math.abs(Math.sin(k * Math.PI * 7)) * 130; oval(tx, 1756, 92 - (1690 - ty) * .25, 16); fill('rgba(120,60,20,.35)');
  at(tx, ty, { r: k * 18 }, () => { circle(0, 0, 80); stroke(INK, 17); for (let i = 0; i < 7; i++) { oval(0, 0, 80, 22 + i * 7, i * .5); stroke(i % 2 ? '#8A4B1E' : '#A8642C', 9); } });
  g.restore();
  text('Ad drought.', CX, 326, 178 * (1 + .05 * Math.exp(-t * 6)), { w: 900, c: WHITE, ls: -.055, sh: [9, 11, INK] });
  // days without an ad tick up
  const d = 40 + Math.floor(OUT(prog(t, .1, 1.5)) * 3.99), kk = spring(t + .6, 2, 7); at(CX, 440, { s: kk }, () => pill(`Day ${d} with no new ads`, 56, INK, SUN, { w: 800 }));
}

// ---------- the map ----------
function mapBg(t) {
  g.fillStyle = SEA; g.fillRect(-200, -200, W + 400, H + 400); g.strokeStyle = '#4778EE'; g.lineWidth = 4; for (let i = -1; i < 14; i++) { g.beginPath(); g.moveTo(-200, i * 160); g.lineTo(W + 200, i * 160); g.stroke(); g.beginPath(); g.moveTo(i * 160 - 100, -200); g.lineTo(i * 160 - 100, H + 200); g.stroke(); }
  const L = () => { g.beginPath(); g.moveTo(560, 420); g.bezierCurveTo(700, 380, 900, 450, 1300, 400); g.lineTo(1300, 2100); g.lineTo(700, 2100); g.bezierCurveTo(760, 1900, 560, 1840, 600, 1660); g.bezierCurveTo(640, 1520, 800, 1540, 780, 1380); g.bezierCurveTo(760, 1240, 580, 1260, 560, 1100); g.bezierCurveTo(540, 960, 700, 920, 660, 780); g.bezierCurveTo(630, 640, 470, 500, 560, 420); g.closePath(); };
  g.save(); g.translate(14, 18); L(); fill(DEEP); g.restore(); L(); fill(LAND); stroke(INK, 12);
  g.beginPath(); g.ellipse(230, 1620, 120, 70, .3, 0, TAU); inked(LAND, 11); g.beginPath(); g.ellipse(120, 560, 74, 50, -.4, 0, TAU); inked(LAND, 11);
  [[760, 620], [960, 760], [900, 1180], [1010, 1420], [860, 1700]].forEach(([x, y], i) => { poly([[x - 50, y + 36], [x, y - 40], [x + 50, y + 36]]); inked(i % 2 ? '#3DB171' : '#48BE7B', 9); });
}
// a hurricane made of ads. mix 0 = winning ads in other colours, 1 = yours
function storm(x, y, t, R, k, mix = 0, n = 18) {
  g.save(); g.translate(x, y); g.scale(k, k); const rot = -t * 1.25, arms = m => Array.from({ length: m }, (_, i) => { const q = i / m, r = 60 + Math.pow(q, .85) * R, a = (i % 3) * TAU / 3 + r * .0072 + rot; return [Math.cos(a) * r, Math.sin(a) * r * .94, a, lerp(.5, 1.12, q), i]; });
  const P = arms(66); P.forEach(p => { circle(p[0], p[1], 126 * p[3] + 11); fill(INK); }); P.forEach(p => { circle(p[0], p[1], 126 * p[3]); fill(p[4] % 3 ? '#EAF2FF' : '#CFE0FF'); });
  arms(n).forEach(([px, py, a, s, i]) => at(px, py, { r: .2 * Math.sin(i * 5 + t * 1.6), s: s * 1.3 }, () => { rr(-90, -110, 180, 220, 18); fill(INK); rr(-82, -102, 164, 204, 14); fill(WHITE); drawCover(g, hash(i * 3.3) < mix * 1.02 ? IMG['a' + (1 + i * 5 % 13)] : IMG['w' + (1 + i * 5 % 13)], -76, -96, 152, 192, 10); }));
  circle(0, 0, 40); inked(SEA, 11); g.restore();
}
function pin(x, y, t, k) { if (k <= 0) return; at(x, y, { s: k }, () => { for (let i = 0; i < 2; i++) ring(0, 0, (t * .8 + i * .5) % 1, 20, 130, WHITE, 16); circle(0, 0, 26); inked(RED, 10); g.translate(0, -34); rr(-150, -112, 300, 92, 22); inked(WHITE, 10); poly([[-22, -24], [22, -24], [0, 6]]); fill(WHITE); text('Your shop', 0, -50, 54, { w: 800, c: INK }); }); }
function s2(t) {
  const lt = t - S.sat, drift = IO(prog(lt, .2, 4.9)); mapBg(t);
  g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.moveTo(CX, 960); g.arc(CX, 960, 1500, t * 1.5, t * 1.5 + .5); g.closePath(); g.fill();
  storm(lerp(-60, 330, drift), lerp(1240, 960, drift), t, 400, OUT(prog(lt, -.1, .7)) * 1.0);
  pin(830, 1010, t, spring(lt - .45, 2.3, 7) * (1 + .35 * pulse(lt, 4.45, .5)));
  // the forecaster slides in and points at it
  const inn = spring(lt - .15, 1.7, 7), pt = spring(lt - .75, 2.2, 6), bob = Math.sin(t * 7) * 6;
  at(800 + (1 - inn) * 700, 1440, { s: .92 }, () => { g.save(); g.translate(0, bob * .5); arm(-190, 400, lerp(-300, -400, pt), lerp(520, 150, pt) + bob, [-90, 80], SUIT, 1); anchor(t, { look: [-.9 + .9 * (prog(lt, 1.3, 1.4) - prog(lt, 3.4, 3.5)), -.2], mouth: talk(VO, t) || .18, brow: 1, tilt: Math.sin(t * 2.6) * .04 }); g.restore(); });
  const T1 = S.sat + .2; pop('Something', CX, 260, 150, t, T1, { w: 900, c: WHITE, sh: [8, 10, INK], ls: -.05 }); pop('big is coming.', CX, 400, 150, t, T1 + .14, { w: 900, c: SUN, sh: [8, 10, INK], ls: -.05 });
  const k = spring(lt - 1.5, 2.3, 6.5); if (k > 0) at(300, 1330, { s: k, r: -.05 + (1 - k) * .4 }, () => pill('100M+ real ads', 60, WHITE, INK, { shade: INK, w: 800 }));
  ticker(t);
}

// ---------- 3: winning ads meet your brand ----------
function s3(t) {
  const lt = t - S.front, meet = IN(prog(t, S.front + 1.2, HIT)), h = t - HIT, q = h > 0 ? knock(h, 9, 6) * 24 : 0; g.save(); g.translate(q, q * .5);
  mapBg(t); if (h > 0) { g.fillStyle = DEEP; g.fillRect(-100, -100, W + 200, H + 200); rays(CX, 1080, 20, 1900, h * .25, NAVY); }
  const y1 = lerp(780, 1080, meet), y2 = lerp(1500, 1080, meet), x1 = lerp(330, CX, meet), x2 = lerp(760, CX, meet);
  if (h <= 0) {
    // your brand, a high-pressure system with rings around it
    const k = spring(lt - .15, 2, 7); at(x2, y2, { s: k }, () => { for (let i = 3; i >= 0; i--) { const r = 150 + i * 62 + Math.sin(t * 3 + i) * 7; g.beginPath(); for (let a = 0; a <= 40; a++) { const an = a / 40 * TAU, rr_ = r * (1 + .05 * Math.sin(an * 3 + i + t)); g.lineTo(Math.cos(an) * rr_, Math.sin(an) * rr_ * .92); } g.closePath(); stroke(INK, 19); stroke(i % 2 ? WHITE : '#FFE27A', 9); } circle(0, 0, 134); inked(WHITE, 12); sprite(IMG.shield, 0, 6, 168); });
    at(x2 + 205, y2 + 150, { s: spring(lt - .4, 2.2, 7), r: .12 }, () => sprite(IMG.shoe, 0, 0, 330));
  }
  const sp = h > 0 ? 1 + .1 * spring(h, 2, 5) : 1; storm(x1, y1, t + (h > 0 ? h * 1.6 : 0), h > 0 ? 470 : 340, h > 0 ? sp : .92, h > 0 ? OUT(prog(h, 0, .6)) : 0, h > 0 ? 21 : 18);
  if (h > 0) { at(CX, 1080, { s: spring(h, 2.2, 6) }, () => { circle(0, 0, 120); inked(WHITE, 13); sprite(IMG.shield, 0, 6, 150); }); ring(CX, 1080, prog(h, 0, .6), 80, 1000, SUN, 70);
    [[-1, 250, 620], [1, 880, 560], [1, 900, 1560], [-1, 190, 1600]].forEach(([d, x, y], i) => { const k = spring(h - .02 - i * .07, 3, 7) * (h < .5 + i * .06 || h > 1.12 ? 1 : 0); if (k > 0) at(x, y, { s: k, r: d * .25 }, () => { bolt(8, 10, 330, INK); bolt(0, 0, 300, SUN); }); }); }
  g.restore();
  if (h < 0) { const y0 = 250; pop('Winning ads', CX, y0, 140, t, S.front + .45, { w: 900, c: WHITE, sh: [8, 10, INK], ls: -.05 }); pop('meet your brand.', CX, y0 + 134, 128, t, S.front + 1.25, { w: 900, c: SUN, sh: [8, 10, INK], ls: -.05 }); }
  else { pop('Severe', CX, 250, 160, t, HIT + 1.1, { w: 900, c: WHITE, sh: [8, 10, INK], ls: -.05 }); pop('ad warning.', CX, 395, 160, t, HIT + 1.3, { w: 900, c: SUN, sh: [8, 10, INK], ls: -.05 }); }
  ticker(t);
}

// ---------- 4: the week ahead ----------
const FLIP = [15.6, 17.0, 18.5, 19.35, 19.6, 20.1, 20.35];   // each day turns over as it is said
const DAYS = [['Mon', 'Ads'], ['Tue', 'More ads'], ['Wed', 'Video ads'], ['Thu', 'Ads all day'], ['Fri', 'Still ads'], ['Sat', 'So many ads'], ['Sun', 'Sunny, with ads']];
function s4(t) {
  const lt = t - S.week; g.fillStyle = NAVY; g.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { g.save(); g.translate(0, i * 260 - 200); g.rotate(-.18); g.fillStyle = '#22339E'; g.fillRect(-200, (lt * 40) % 260, 1600, 110); g.restore(); }
  pop('Your week ahead', CX, 290, fit('Your week ahead', 150, 960, { w: 900, ls: -.05 }), t, S.week + .02, { w: 900, c: WHITE, sh: [8, 10, INK], ls: -.05 });
  DAYS.forEach(([d, s], i) => {
    const y = 460 + i * 178, k = t - FLIP[i]; if (k <= 0) { const q = MOVE(prog(lt, .05 + i * .05, .4 + i * .05)); rr(-60 + (1 - q) * -1100 + 120, y - 6, 960, 156, 30); fill('#16227A'); return; } const fl = spring(k, 1.9, 7), sunny = i === 6;   // each row flips up like a departure board
    at(CX, y + 70, { sy: fl }, () => {
      rr(-480 + 9, -76 + 11, 960, 156, 30); fill(INK); rr(-480, -76, 960, 156, 30); inked(sunny ? SUN : i % 2 ? '#EAF2FF' : WHITE, 10);
      text(d, -440, 26, 74, { a: 'left', w: 900, c: sunny ? INK : BLUE }); 
      g.save(); g.translate(-168, -8); if (sunny) { star(0, 0, 66, INK, t * .6, 12, .74); star(0, 0, 55, HOT, t * .6, 12, .72); } else { for (let j = 0; j < 3; j++) { const q = (t * 1.5 + j / 3 + i * .17) % 1; g.save(); g.beginPath(); g.rect(-90, 4, 180, 74); g.clip(); at(-44 + j * 44, 6 + q * 84, { r: Math.sin(q * 6 + j) * .3 }, () => { rr(-16, -20, 32, 40, 6); fill(INK); drawCover(g, IMG['a' + (1 + (i * 3 + j * 4) % 13)], -13, -17, 26, 34, 4); }); g.restore(); } cloud(0, -14, .37, i > 3 ? '#8FA6E8' : '#BBD0FF'); } g.restore();
      text(s, -60, 25, fit(s, 72, 500, { w: 700 }), { a: 'left', w: 700, c: INK });
    });
  });
  const k = spring(t - 21.72, 2.4, 6); if (k > 0) at(900, 600, { s: k * .92, r: .16 + (1 - k) * -1 }, () => { star(8, 10, 190, INK, 0, 16, .84); star(0, 0, 188, RED, 0, 16, .84); text('100%', 0, 6, 104, { w: 900, c: WHITE }); text('chance of ads', 0, 58, 39, { w: 700, c: WHITE, ls: -.02 }); });
}

// ---------- 5: the downpour ----------
function rain(t, t0, n, back, wind = 0, seed = 0) {
  for (let i = 0; i < n; i++) {
    const z = back ? .34 + hash(i + seed) * .22 : .7 + hash(i + seed) * .55, v = (back ? 900 : 1500) * (.8 + hash(i * 2 + seed) * .5), range = H + 700, s = (t - t0) * v - hash(i * 5 + seed) * range * 1.1; if (s < 0) continue;
    const y = s % range - 320, turn = Math.floor(s / range), xs = hash(i * 9 + turn * 3.7 + seed), x = (back ? xs * (W + 200) - 100 : xs < .5 ? xs * 440 - 20 : 860 + (xs - .5) * 440) + wind * (y + 300) * .5, a = Math.sin(t * 3 + i * 2) * .35 + wind * .5;
    at(x, y, { s: z * .62, r: a, sx: .82 + .18 * Math.cos(t * 4 + i) }, () => { const v2 = (i + turn) % 13; card(IMG['a' + (1 + v2)], 300, 373, 22, back ? null : INK, 12, back ? 0 : 9); });
  }
}
function hills(c1, c2, y = 1330) { g.beginPath(); g.moveTo(-60, y); g.quadraticCurveTo(260, y - 130, 600, y - 20); g.quadraticCurveTo(860, y + 60, 1140, y - 70); g.lineTo(1140, 2000); g.lineTo(-60, 2000); g.closePath(); inked(c1, 13); g.beginPath(); g.moveTo(-60, y + 130); g.quadraticCurveTo(500, y + 50, 1140, y + 150); g.lineTo(1140, 2000); g.lineTo(-60, 2000); g.closePath(); fill(c2); }
function s5(t) {
  const lt = t - S.pour, f = t - FIRST, p = t - POUR; const quake = p > 0 ? Math.sin(t * 47) * 3 * prog(p, .2, .8) : 0; g.save(); g.translate(quake, quake * .6);
  g.fillStyle = p > 0 ? '#2B45C9' : HOT; g.fillRect(-60, -60, W + 120, H + 120);
  // the storm rolls over the hot sky from the top with a hard cloudy edge
  const roll = OUT(prog(t, S.pour + .1, POUR + .1)), cy = lerp(-420, 330, roll); if (p <= 0) { rays(800, 760, 22, 2000, t * .1, '#FF8B3D'); }
  const grow = OUT(prog(p, .1, 1.4)); hills(p > 0 ? '#D9A24F' : '#E9A04F', '#F2B566', 1330);
  if (p > .35) { g.save(); g.beginPath(); g.ellipse(CX, 1580, 1500 * grow, 760 * grow, 0, 0, TAU); g.clip(); hills('#35A565', '#53C983', 1330); g.restore(); }
  if (p <= .35) CRACK.forEach(q => line(q.map(a => [a[0], a[1] + 110]), '#A8602A', 15));
  if (p > 0) rain(t, POUR, 60, true, 0, 3);
  g.fillStyle = INK; g.fillRect(-60, -60, W + 120, cy + 34); g.fillStyle = '#7F93E6'; [0, 1].forEach(pass => { for (let i = 0; i < 8; i++) { circle(i * 165 - 40 + Math.sin(t * 1.2 + i) * 16, cy + (i % 2) * 34, 128 + (pass ? 0 : 13)); fill(pass ? '#7F93E6' : INK); } if (pass) { g.fillStyle = '#7F93E6'; g.fillRect(-60, -60, W + 120, cy + 34); } });
  // shop: gets one ad on the head, looks up, then opens the umbrella upside down
  const bonk = f - .33, um = spring(p - .25, 2, 6), jump = p > .9 ? Math.abs(Math.sin((p - .9) * 6.2)) * 46 : 0, sq = (bonk > 0 && p < 0 ? knock(bonk, 3.4, 7) * .16 : 0) + (p > .9 ? -Math.cos((p - .9) * 12.4) * .03 : 0);
  oval(CX + 10, 1606, 330, 32); fill('rgba(19,22,56,.3)');
  g.save(); g.translate(CX, 1600 - jump); g.scale(1.14, 1.14);
  if (um > 0) { [-1, 1].forEach(d => { const P = () => { g.beginPath(); g.moveTo(d * 206, -150); g.quadraticCurveTo(d * 440, -330, d * 24, -596); }; P(); stroke(INK, 42); P(); stroke(CREAM, 22); }); }
  shop(t, { mood: p > .2 ? 1 : f > .33 ? .1 : -1, look: [0, f > .33 ? -1 : .1], sq, happy: p > .95 });
  if (um > 0) at(0, -592, { s: um, r: Math.sin(t * 5) * .05 }, () => { brolly(prog(p, .35, 2.2), t); });
  if (um > 0) [-1, 1].forEach(d => { circle(d * 25, -596 + d * 10, 32); inked(WHITE, 10); });
  if (f > 0 && p < .3) { const k = f < .33 ? IN(f / .33) : 1, b = bonk > 0 ? Math.abs(knock(bonk, 2.4, 6)) * 90 : 0; at(20 + (bonk > 0 ? 20 : 0), lerp(-1500, -596, k) - b, { s: .78, r: lerp(-.8, .14, k) }, () => card(IMG.out, 190, 236, 16, INK, 8, 8)); }
  g.restore();
  if (p > 0) rain(t, POUR + .1, 13, false, 0, 40);
  // splashes along the ground
  if (p > .5) for (let i = 0; i < 9; i++) { const q = ((t * 2.2 + hash(i)) % 1), x = hash(i * 4 + Math.floor(t * 2.2 + hash(i))) * W; line([[x - 26 - q * 26, 1720 - q * 40], [x - 14, 1740]], WHITE, 10 * (1 - q)); line([[x + 26 + q * 26, 1720 - q * 40], [x + 14, 1740]], WHITE, 10 * (1 - q)); }
  g.restore();
  if (f > .4 && p < 0) pop('Is that a drop?', CX, 640, 134, t, 22.83, { w: 900, c: WHITE, sh: [9, 11, INK], ls: -.05 });
  if (p > 1.5) { const k = spring(p - 1.5, 2.2, 6.5); at(CX, 290, { s: k, r: -.025 }, () => { const o = { w: 900, ls: -.05 }, w = measure('Hundreds of ads.', 112, o) + 80; rr(-w / 2 + 10, -106 + 12, w, 176, 34); fill(INK); rr(-w / 2, -106, w, 176, 34); inked(SUN, 11); text('Hundreds of ads.', 0, 20, 112, { ...o, c: INK }); }); }
  if (p > 2.0) { const k = spring(p - 2.0, 2.2, 6.5); at(CX, 1722, { s: k, r: .02 }, () => pill('In under 10 minutes.', 74, WHITE, INK, { w: 800, line: INK, lw: 10, shade: INK })); }
}

// ---------- 6: live from the storm ----------
function s6(t) {
  const lt = t - S.live, sm = t - SMACK, gust = 1 + .35 * Math.sin(t * 5), lean = -.13 - .04 * Math.sin(t * 6); g.fillStyle = '#2B45C9'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 16; i++) { const q = (t * (1.4 + hash(i)) + hash(i * 3)) % 1, y = hash(i * 7) * 1500 + 60; line([[W + 300 - q * 1900, y + q * 260], [W + 560 - q * 1900, y - 40 + q * 260]], '#5470EC', 12); }
  hills('#35A565', '#53C983', 1420);
  at(870, 1455, { s: .5, r: -.05 * gust }, () => shop(t, { mood: 1, happy: true }));
  // ads blow across sideways
  const fly = (n, back, seed) => { for (let i = 0; i < n; i++) { const z = back ? .3 + hash(i + seed) * .2 : .62 + hash(i + seed) * .3, v = (back ? 1100 : 1900) * (.8 + hash(i * 2 + seed) * .5), R_ = W + 800, s = lt * v + hash(i * 5 + seed) * R_ - (back ? 0 : 600); if (s < 0) continue; const turn = Math.floor(s / R_), x = W + 300 - s % R_, y = hash(i * 9 + turn * 2.3 + seed) * (back ? 1300 : 1500) + 120 + (W - x) * .22; at(x, y, { s: z * .7, r: t * (2 + hash(i) * 3) * (i % 2 ? 1 : -1) * .7 + i, sy: .55 + .45 * Math.cos(t * 7 + i) }, () => card(IMG['a' + (1 + (i * 3 + turn) % 13)], 300, 373, 22, back ? null : INK, 12, back ? 0 : 9)); } };
  fly(16, true, 5);
  const inn = spring(lt + .1, 1.7, 7), rec = sm > 0 ? knock(sm, 2.6, 5) : 0;
  at(470 - rec * 60, 1090 + (1 - inn) * 900, { s: 1.12, r: lean - rec * .16 }, () => {
    const flap = Math.sin(t * 19) * 26; g.beginPath(); g.moveTo(-230, 420); g.quadraticCurveTo(-420, 470 + flap, -520, 560 - flap); g.lineTo(-470, 720 + flap); g.quadraticCurveTo(-380, 700, -270, 720); g.closePath(); inked(SUN, 12);
    anchor(t, { coat: true, wind: gust, squint: true, mouth: sm > 0 ? .3 : .25 + talk(VO, t) * .9, brow: .4 });
    // the ad that lands on the face
    if (sm > -.3) { const k = IN(prog(sm, -.3, 0)), w = 330, pe = sm > 0 ? knock(sm, 5, 5) * .05 : 0; at(lerp(1100, 6, k), lerp(-560, 6, k), { r: lerp(2.6, -.1, k) + pe, s: sm > 0 ? 1 + .12 * Math.exp(-sm * 9) : 1.1 }, () => card(IMG.out, w, w * 1.243, 22, INK, 10, 10)); }
    arm(230, 420, 176, 330, [150, 60], SUN); mic(150, 214, -.22);
    if (sm > 1.0) { const k = spring(sm - 1.0, 2.4, 6); at(-268, 300 + (1 - k) * 520, { s: 1.15, r: -.1 }, () => { line([[0, 70], [-20, 330]], INK, 124); line([[0, 70], [-20, 330]], SUN, 100); rr(-62, 44, 124, 40, 16); inked(WHITE, 10); line([[-8, -10], [-14, -104]], INK, 66); rr(-66, -34, 132, 96, 38); inked(SKIN, 11); line([[-8, -10], [-14, -104]], SKIN, 44); [-6, 20].forEach(y => line([[18, y], [60, y]], INK, 8)); }); }
  });
  if (sm > 0) { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .3, k = OUT(prog(sm, 0, .25)), k2 = prog(sm, .12, .32); if (k2 < 1) line([[440 + Math.cos(a) * lerp(260, 470, k2), 1090 + Math.sin(a) * lerp(300, 510, k2)], [440 + Math.cos(a) * lerp(260, 500, k), 1090 + Math.sin(a) * lerp(300, 540, k)]], WHITE, 22 * (1 - k2)); } }
  fly(4, false, 60);
  if (sm < .5) { pop('It’s really', CX, 300, 150, t, S.live + .1, { w: 900, c: WHITE, sh: [8, 10, INK], ls: -.05 }); pop('coming down.', CX, 445, 150, t, S.live + .26, { w: 900, c: SUN, sh: [8, 10, INK], ls: -.05 }); }
  else if (sm > 1.0) pop('Very good ad.', CX, 380, 140, t, SMACK + 1.02, { w: 900, c: WHITE, sh: [9, 11, INK], ls: -.05 });
  lower(t, S.live + .3, 'Live', 'Outside your shop'); ticker(t);
}

// ---------- 7: end card, the sky clears ----------
function s7(t) {
  const lt = t - S.end; g.fillStyle = SKY; g.fillRect(0, 0, W, H); rays(CX, 1700, 20, 2300, lt * .06, '#A2DBFF');
  const k = OUT(prog(lt, .1, 1.0)); [['#3F7DF5', 470], ['#8E58F0', 422], ['#FF5C8A', 374], ['#FF7F2E', 326], [SUN, 278]].forEach(([c, r]) => { g.beginPath(); g.arc(CX, 1700, r, Math.PI, Math.PI + Math.PI * k); g.strokeStyle = c; g.lineWidth = 50; g.lineCap = 'butt'; g.stroke(); });
  cloud(90 + Math.sin(lt) * 14, 250, .9, WHITE, false); cloud(1000 - Math.sin(lt * .8) * 14, 390, .8, WHITE, false);
  hills('#35A565', '#53C983', 1700);
  [[90, 1800, 'a9', -.3], [270, 1830, 'a5', .15], [850, 1826, 'a8', -.12], [1000, 1796, 'a4', .28]].forEach(([x, y, id, r], i) => { const q = spring(lt - .5 - i * .08, 2, 6); at(x, y + (1 - q) * 400, { r, s: .74 }, () => card(IMG[id], 240, 298, 18, INK, 9, 9)); });
  const jump = Math.abs(Math.sin(lt * 4.2)) * 22; at(CX, 1900 - jump, { s: .74 * spring(lt - .25, 2, 6), sq: 0 }, () => shop(t, { mood: 1, happy: true }));
  endCard({ t: lt, line: 'Make it rain.', c: INK, accent: '#D7263D', sub: '#2B3A6E', y: -200 });
}

function render(t) {
  if (t < S.sat) s1(t); else if (t < S.front) s2(t); else if (t < S.week) s3(t); else if (t < S.pour) s4(t); else if (t < S.live) s5(t); else if (t < S.end) s6(t); else s7(t);
  const push = (cut, c, d = .24, dir = 1) => { const k = IO(prog(t, cut - d, cut)); if (k > 0 && t < cut) { const w = W * k; g.fillStyle = INK; dir > 0 ? g.fillRect(W - w - 16, 0, w + 16, H) : g.fillRect(0, 0, w + 16, H); g.fillStyle = c; dir > 0 ? g.fillRect(W - w, 0, w, H) : g.fillRect(0, 0, w, H); } };
  push(S.sat, SEA); push(S.week, NAVY); push(S.pour, HOT, .22, -1); push(S.live, '#2B45C9', .2); push(S.end, SKY, .26, -1);
}
TOON.start(TOTAL, render, STORM);
