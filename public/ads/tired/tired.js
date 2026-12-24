// Give your old ad a rest: an ad that has run since March lies on a therapist's couch. Phone only, 1080x1920.
// couch -> same every day -> how do you feel -> the same woman, 47 times -> she scrolls -> just tired -> the prescription -> the mirror -> hundreds -> the beach -> forty-eight -> end card.
const { g, W, H, TAU, IMG, clamp01, lerp, prog, OUT, MOVE, IO, IN, spring, knock, tw, hash, pulse, rr, circle, fill, stroke, poly, at, card, sprite, heart, star, bolt, rays, measure, fit, text, pop, rise, burst, ring, pill, hand, mk, once, grad, scrim, vignette, grain, said, hose, glove, face, worn, mouthAt } = FILM;
const CX = W / 2, INK = '#1D1420', TEAL = '#17615F', DEEP = '#0F4746', MUST = '#F0B23A', CREAM = '#FBF0DA', CORAL = '#F0694A', WALNUT = '#7B4526';
const SER = { f: 'Newsreader', w: 500, ls: -0.035 }, SERI = { ...SER, it: true };

// word times (seconds in the ad)
const L = {
  march: [["I’ve", 0.79], ["been", 1.04], ["running", 1.19], ["/", 0], ["since", 2.28], ["March.", 2.71]],
  same: [["Same", 3.99], ["photo.", 4.35], ["/", 0], ["Same", 5.18], ["headline.", 5.47]], day: [["Every.", 6.5], ["/", 0], ["Single.", 7.42], ["/", 0], ["Day.", 8.21]],
  feel: [["How", 9.55], ["does", 9.73], ["that", 9.95], ["/", 0], ["make", 10.09], ["you", 10.24], ["feel?", 10.46]],
  woman: [["The", 12.2], ["same", 12.41], ["woman.", 12.71]],
  do: [["And", 15.12], ["what", 15.41], ["/", 0], ["does", 15.56], ["she", 15.71], ["do?", 15.92]],
  scrolls: [["She", 16.79], ["scrolls.", 17.11]],
  tired: [["You’re", 19.2], ["not", 19.42], ["a", 19.56], ["bad", 19.75], ["ad.", 20.0]], just: [["You’re", 20.66], ["just", 20.88], ["tired.", 21.57]],
  rx: [["Fresh", 23.37], ["versions.", 23.66]],
  hundreds: [["Hundreds", 33.33], ["of", 33.7], ["ads.", 33.91]], under: 34.27,
  rested: 30.3, can: [["So", 36.04], ["I", 36.81], ["can", 36.95], ["stop?", 37.16]], stop: [["You", 37.79], ["can", 37.97], ["stop.", 38.14]], finally: 39.82,
};
const S = { couch: 0, same: 3.55, feel: 8.81, phone: 11.12, ask: 14.9, sob: 16.51, bad: 18.86, rx: 22.38, mirror: 28.24, pour: 31.51, stop: 35.67, beach: 38.7, end: 43.15 };
const RX = [24.56, 26.01, 27.16], NUM = [12.32, 14.01], NEW = 28.95, STOP2 = 37.74, SHE = 41.42;
const TOTAL = 47.3;
// the voices: [take, from, to (seconds in the take), when it plays], played 1.1x
const RATE = 1.1;
const VO = [["tired-ad", 0.14, 3.6, 0.15], ["tired-ad", 4.42, 5.9, 3.65], ["tired-ad", 6.32, 7.46, 5.11], ["tired-ad", 7.97, 8.8, 6.4], ["tired-ad", 9.12, 9.92, 7.27], ["tired-ad", 10.32, 10.8, 8.12], ["tired-doc", 0.06, 2.06, 9.06], ["tired-ad", 11.76, 13.74, 11.32], ["tired-ad", 14.3, 15.7, 13.42], ["tired-doc", 3.41, 4.74, 15.1], ["tired-ad", 16.45, 17.76, 16.66], ["tired-ad", 18.05, 18.95, 17.9], ["tired-doc", 6.2, 7.6, 19.16], ["tired-doc", 7.97, 9.56, 20.64], ["tired-doc", 10.52, 12.42, 22.53], ["tired-doc", 12.72, 14.04, 24.51], ["tired-doc", 14.32, 15.26, 26.01], ["tired-doc", 15.52, 16.7, 27.16], ["tired-ad", 18.97, 20.22, 28.79], ["tired-ad", 20.62, 21.92, 30.22], ["tired-doc", 16.98, 18.32, 31.86], ["tired-doc", 18.52, 19.54, 33.22], ["tired-doc", 19.56, 20.9, 34.2], ["tired-ad", 22.47, 24.16, 35.92], ["tired-doc", 21.26, 22.02, 37.76], ["tired-ad", 24.75, 26.34, 39.05], ["tired-ad", 27.06, 28.0, 41.74], ["tired-doc", 22.72, 23.62, 43.5], ["tired-doc", 23.82, 25.72, 44.61]];
// when each of them is talking: [from, to]
const AD = [[0.15, 3.3], [3.65, 4.99], [5.11, 6.15], [6.4, 7.15], [7.27, 8.0], [8.12, 8.56], [11.32, 13.12], [13.42, 14.7], [16.66, 17.85], [28.79, 29.92], [30.22, 31.41], [35.92, 37.46], [39.05, 40.49], [41.74, 42.6]], DOC = [[9.06, 10.87], [15.1, 16.31], [19.16, 20.44], [20.64, 22.08], [22.53, 24.26], [24.51, 25.71], [26.01, 26.86], [27.16, 28.24], [31.86, 33.07], [33.22, 34.15], [34.2, 35.42], [37.76, 38.45], [43.5, 44.31], [44.61, 46.34]];

// ---------- the characters ----------
const OLD = () => once('oldad', () => worn(IMG.a7, 460, 572));
function shoe(x, y, r, s = 1, flip = 1) { at(x, y, { r, sx: s * flip, sy: s }, () => { g.beginPath(); g.moveTo(-34, -34); g.lineTo(22, -34); g.bezierCurveTo(34, -10, 88, -8, 92, 22); g.lineTo(92, 34); g.lineTo(-38, 34); g.closePath(); stroke(INK, 14); fill(CORAL); g.beginPath(); g.moveTo(-38, 30); g.lineTo(92, 30); stroke('#fff', 14); g.beginPath(); g.moveTo(26, -16); g.lineTo(44, -26); g.moveTo(42, -6); g.lineTo(58, -18); stroke('#fff', 7); }); }
// an ad with a face. o: im, w,h, r, s, f (face), arms [[x,y,rot,bend],...] and legs [[knee x,y, foot x,y, rot],...] in scene coordinates
function guy(x, y, o) {
  const w = o.w || 460, h = o.h || 572, s = o.s ?? 1, c = Math.cos(o.r || 0) * s, n = Math.sin(o.r || 0) * s, P = (a, b) => [x + a * c - b * n, y + a * n + b * c];
  (o.legs || []).forEach((l, i) => { const p = P(i ? 95 : -95, h / 2 - 16); hose([p, [l[0], l[1]], [l[2], l[3]]], 30 * s, '#F4E3CC', INK); shoe(l[2], l[3] + 6, l[4] || 0, 0.92 * s, l[5] || 1); });
  const arm = i => { const a = o.arms?.[i]; if (!a) return; const p = P(i ? w / 2 - 6 : -w / 2 + 6, 60); hose([p, [(p[0] + a[0]) / 2 + (a[3] || 0), (p[1] + a[1]) / 2 + (a[4] || 0)], [a[0], a[1]]], 26 * s, '#F4E3CC', INK); glove(a[0], a[1], a[2] || 0, 0.92 * s, i ? 1 : -1); };
  if (o.back) arm(0);
  at(x, y, { r: o.r || 0, s }, () => { rr(-w / 2 + 14, -h / 2 + 16, w, h, 20); fill('rgba(20,10,20,.38)'); rr(-w / 2, -h / 2, w, h, 20); g.save(); g.clip(); FILM.drawCover(g, o.im || OLD(), -w / 2, -h / 2, w, h); g.restore(); rr(-w / 2, -h / 2, w, h, 20); stroke(INK, 11); g.translate(0, o.fy ?? -40); face(w * 0.86, o.f); });
  if (!o.back) arm(0); arm(1);
}
function doctor(t, o = {}) {   // the therapist, from the lap up
  const m = mouthAt(DOC, t), nod = Math.sin(t * 2.1) * 5, blink = (t % 3.1) < 0.12;
  // chair
  rr(150, 760, 780, 1300, 220); fill('#4B2616'); rr(190, 800, 700, 1200, 190); fill('#C9572F'); for (const [x, y] of [[360, 940], [540, 900], [720, 940]]) { circle(x, y, 15); fill('#8E3A1C'); }
  // shoulders and arms
  g.beginPath(); g.moveTo(230, 1920); g.bezierCurveTo(230, 1400, 330, 1290, 540, 1290); g.bezierCurveTo(750, 1290, 850, 1400, 850, 1920); g.closePath(); fill(MUST); stroke(INK, 11);
  rr(455, 1190, 170, 150, 30); fill('#D9982A'); stroke(INK, 11);
  g.save(); g.translate(540, 960 + nod); g.rotate((o.tilt ?? 0.05) + Math.sin(t * 1.3) * 0.015);
  // hair behind, face, hair in front
  g.beginPath(); g.moveTo(-215, 190); g.bezierCurveTo(-270, -120, -170, -290, 0, -290); g.bezierCurveTo(170, -290, 270, -120, 215, 190); g.closePath(); fill('#DADDE3'); stroke(INK, 11);
  g.beginPath(); g.moveTo(-150, -60); g.bezierCurveTo(-160, 160, -90, 250, 0, 250); g.bezierCurveTo(90, 250, 160, 160, 150, -60); g.bezierCurveTo(120, -190, -120, -190, -150, -60); g.closePath(); fill('#E7B48E'); stroke(INK, 11);
  g.beginPath(); g.moveTo(-172, 30); g.bezierCurveTo(-180, -190, -60, -230, 40, -215); g.bezierCurveTo(-20, -170, -110, -120, -172, 30); g.closePath(); fill('#EEF0F4'); stroke(INK, 9); g.beginPath(); g.moveTo(172, 30); g.bezierCurveTo(180, -160, 110, -215, 30, -216); g.bezierCurveTo(90, -170, 140, -110, 172, 30); g.closePath(); fill('#EEF0F4'); stroke(INK, 9);
  [-1, 1].forEach(d => { circle(d * 72, 10, 64); fill('rgba(255,255,255,.88)'); if (!blink) { circle(d * 72 + (o.look ?? 0) * 18, 22, 15); fill(INK); } g.beginPath(); g.moveTo(d * 72 - 58, blink ? 18 : -10); g.quadraticCurveTo(d * 72, blink ? 26 : -26, d * 72 + 58, blink ? 18 : -10); stroke(INK, 9); circle(d * 72, 10, 66); stroke(INK, 15); g.beginPath(); g.moveTo(d * 72 - 44, -86 - d * 6); g.quadraticCurveTo(d * 72, -104, d * 72 + 44, -86 + d * 6); stroke('#A9ADB8', 13); });
  g.beginPath(); g.moveTo(-10, 6); g.quadraticCurveTo(0, -4, 10, 6); stroke(INK, 11); g.beginPath(); g.moveTo(4, 60); g.quadraticCurveTo(26, 96, -2, 102); stroke('#B9774F', 9);
  if (m) { g.beginPath(); g.ellipse(0, 162, 44, 10 + 26 * m, 0, 0, TAU); fill('#7A1E2E'); stroke(INK, 8); } else { g.beginPath(); g.moveTo(-44, 156); g.quadraticCurveTo(0, 182, 46, 152); stroke('#A33A3F', 14); }
  g.restore();
  // clipboard and pen
  at(430, 1650, { r: -0.12 }, () => { rr(-190, -250, 380, 500, 18); fill(WALNUT); stroke(INK, 11); rr(-162, -210, 324, 440, 6); fill('#fff'); rr(-70, -274, 140, 54, 14); fill('#C9CCD4'); stroke(INK, 9); for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-130, -150 + i * 60); g.lineTo(-130 + 250 * (0.5 + hash(i) * 0.5), -150 + i * 60); stroke('#B8C2D6', 9); } });
  const wr = Math.sin(t * 16) * 9; g.save(); g.translate(560 + wr, 1640 + Math.cos(t * 11) * 6); g.rotate(-0.5); rr(-9, -170, 18, 190, 6); fill(CORAL); stroke(INK, 7); g.restore(); hose([[850, 1760], [760, 1800], [600 + wr, 1690]], 66, MUST, INK); circle(592 + wr, 1680, 44); fill('#E7B48E'); stroke(INK, 10);
}
// ---------- the room ----------
function wall(t, z = 1) {
  g.fillStyle = grad(0, 1500, [[0, '#1D7470'], [1, '#155A58']]); g.fillRect(0, 0, W, H);
  // blinds throw stripes of late sun
  g.save(); g.globalAlpha = 0.55; g.beginPath(); for (let i = 0; i < 11; i++) { const y = 470 + i * 62; g.moveTo(330, y); g.lineTo(980, y - 130); g.lineTo(980, y - 96); g.lineTo(330, y + 34); g.closePath(); } g.fillStyle = '#FFCB6B'; g.globalCompositeOperation = 'soft-light'; g.fill(); g.fill(); g.restore();
  g.fillStyle = '#0D3F3E'; g.fillRect(0, 1420, W, 20); g.fillStyle = grad(1440, H, [[0, '#8A4E2B'], [1, '#5C2F18']]); g.fillRect(0, 1440, W, H - 1440); g.strokeStyle = 'rgba(40,15,5,.35)'; g.lineWidth = 5; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 1500 + i * i * 17); g.lineTo(W, 1500 + i * i * 17); g.stroke(); }
}
function plant(x, y, t, s = 1) { at(x, y, { s }, () => { for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * 0.33 + Math.sin(t * 0.9 + i) * 0.02, L = 330 - Math.abs(i - 4) * 26; g.save(); g.rotate(a + Math.PI / 2); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(-60, -L * 0.45, -50, -L * 0.85, 0, -L); g.bezierCurveTo(50, -L * 0.85, 60, -L * 0.45, 0, 0); g.closePath(); fill(i % 2 ? '#2F8F5B' : '#1F7048'); stroke(INK, 8); g.beginPath(); g.moveTo(0, -20); g.lineTo(0, -L + 26); stroke('rgba(255,255,255,.28)', 5); g.restore(); } poly([[-92, -10], [92, -10], [66, 150], [-66, 150]]); fill(CREAM); stroke(INK, 10); }); }
function lamp(x, y) { g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = 0.5; poly([[x - 80, y + 110], [x + 80, y + 110], [x + 330, 1420], [x - 330, 1420]]); g.fillStyle = grad(y, 1420, [[0, 'rgba(255,214,130,.85)'], [1, 'rgba(255,214,130,0)']]); g.fill(); g.restore(); g.beginPath(); g.moveTo(x, y + 80); g.lineTo(x, 1470); stroke(INK, 18); g.beginPath(); g.moveTo(x, y + 80); g.lineTo(x, 1470); stroke('#C98A3A', 9); rr(x - 80, 1456, 160, 26, 13); fill('#C98A3A'); stroke(INK, 9); poly([[x - 70, y - 60], [x + 70, y - 60], [x + 122, y + 110], [x - 122, y + 110]]); fill(MUST); stroke(INK, 11); }
function couch() {
  const G = '#E0573B', D = '#B63E27'; for (const x of [130, 930]) { poly([[x - 16, 1540], [x + 22, 1540], [x + 10, 1650], [x - 6, 1650]]); fill(WALNUT); stroke(INK, 9); }
  g.beginPath(); g.ellipse(CX, 1656, 510, 26, 0, 0, TAU); fill('rgba(30,10,5,.4)');
  g.beginPath(); g.moveTo(52, 1500); g.lineTo(38, 1060); g.bezierCurveTo(30, 980, 170, 970, 190, 1060); g.lineTo(250, 1370); g.lineTo(1000, 1370); g.bezierCurveTo(1060, 1370, 1060, 1550, 1000, 1550); g.lineTo(100, 1550); g.bezierCurveTo(64, 1550, 54, 1530, 52, 1500); g.closePath(); fill(G); stroke(INK, 12);
  g.beginPath(); g.moveTo(90, 1452); g.lineTo(1030, 1452); stroke(D, 12); for (let i = 0; i < 7; i++) { circle(200 + i * 130, 1502, 11); fill(D); }
}
const title = (list, t, y, size, o = {}) => said(list, CX, y, size, t, { ...SER, c: CREAM, max: 980, lh: 0.98, ...o });

// ---------- the scenes ----------
function sCouch(t) {   // everything: the sigh, then March
  const br = Math.sin(t * 2) * 7, z = 1 + t * 0.012; g.save(); g.translate(CX, 1200); g.scale(z, z); g.translate(-CX, -1200); wall(t); lamp(930, 720); plant(990, 1340, t, 0.62); couch(); on(t, br); g.restore();
  title(L.march, t, 330, 190, { styles: [{}, { ...SERI, c: MUST }] });
}
function on(t, br = 0, f = {}) {   // the ad on the couch
  const m = mouthAt(AD, t);
  guy(330, 1130 + br, { r: -0.34, s: 0.92, legs: [[620, 1200, 760, 1330, 0.1], [700, 1250, 900, 1336, 0.12]], arms: [[250, 1370 + br, 2.6, -80, 20], [470, 1330 + br, 2.4, 40, 60]], f: { lid: 0.52 + 0.4 * (t % 3.4 < 0.14 ? 1 : 0), bags: 1, mood: -0.8, mouth: m, look: [0.35, -0.3], brow: 0.2, ...f } });
}
function sSame(t) {   // a tear-off calendar where every day is the same ad
  const lt = t - S.same; g.fillStyle = MUST; g.fillRect(0, 0, W, H); rays(CX, 1180, 16, 1700, 0.1, '#F5C153');
  const E = L.day.filter(w => w[1]).map(w => w[1]), hits = [S.same]; for (let q = L.same[0][1] + 0.4; q < E[0] - 0.3; q += 0.21) hits.push(q); E.forEach(q => hits.push(q));
  const n = hits.filter(q => t >= q).length; const page = k => { rr(-360, -470, 720, 940, 16); fill('#fff'); stroke(INK, 11); g.fillStyle = CORAL; g.fillRect(-354, -464, 708, 150); text(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][k % 7], 0, -358, 92, { w: 800, c: '#fff' }); g.drawImage(OLD(), -262, -292, 524, 652); text(`Day ${k * 9 + 1}`, 0, 432, 56, { w: 700, c: '#6B5C66' }); };
  at(CX + 14, 1200 + 18, { r: 0 }, () => { rr(-360, -470, 720, 940, 16); fill('rgba(40,20,0,.35)'); }); at(CX, 1200, {}, () => page(n)); const q = prog(t, hits[n - 1], hits[n - 1] + 0.3); if (n > 1 && q < 1) at(CX - q * q * 1000, 1200 + q * q * 900 - q * 300, { r: -q * 1.5 }, () => page(n - 1));
  if (t < E[0] - 0.08) title(L.same, t, 300, 178, { c: INK }); else { const i = E.filter(w => t >= w - 0.05).length - 1, w = L.day.filter(w => w[1])[Math.max(0, i)]; pop(w[0], CX, 440, 250, t, w[1] - 0.05, { ...SERI, c: INK }); }
}
function sDoc(t, st, list, o = {}) { const z = 1.02 + (t - st) * 0.014; g.save(); g.translate(CX, 1050); g.scale(z, z); g.translate(-CX, -1050); g.fillStyle = grad(0, H, [[0, '#F7DDA6'], [1, '#E3A65A']]); g.fillRect(0, 0, W, H); g.save(); g.globalAlpha = 0.5; g.fillStyle = '#FFF3D0'; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(600, 230 + i * 74); g.lineTo(1080, 130 + i * 74); g.lineTo(1080, 168 + i * 74); g.lineTo(600, 268 + i * 74); g.fill(); } g.restore(); plant(90, 1500, t, 1.05); doctor(t, o); g.restore(); title(list, t, 250, o.size || 160, { c: INK, ...o.st }); if (o.more) o.more(); }
function sPhone(t) {   // the same woman's phone: the ad keeps coming back
  const lt = t - S.phone; g.fillStyle = '#F7B7C5'; g.fillRect(0, 0, W, H); rays(CX, 1200, 18, 1700, lt * 0.08, '#FBC9D3');
  const k = IO(prog(t, NUM[0] - 0.9, NUM[1])), n = Math.round(lerp(1, 47, k)), pos = k * 46, H1 = 1010;
  at(CX, 1190, { r: -0.03 }, () => { rr(-340, -640, 720, 1330, 96); fill('rgba(80,20,40,.3)'); rr(-360, -660, 720, 1330, 96); fill(INK); rr(-330, -630, 660, 1270, 70); g.save(); g.clip(); g.fillStyle = '#fff'; g.fillRect(-330, -630, 660, 1270);
    const p0 = Math.floor(pos); for (let i = p0 - 1; i <= p0 + 2; i++) { const y = -520 + (i - pos) * H1; circle(-262, y, 38); fill('#E9E2EC'); sprite(IMG.shield, -262, y + 2, 44); text('YourBrand', -204, y + 2, 40, { a: 'left', w: 700 }); text('Sponsored', -204, y + 40, 30, { a: 'left', w: 500, c: '#8D8194' }); g.drawImage(OLD(), -330, y + 66, 660, 820); at(0, y + 66 + 440, {}, () => { g.translate(0, -60); face(480, { lid: 0.5, bags: 1, mood: -0.9, look: [0, 0.7], mouth: 0 }); }); } g.restore(); rr(-90, -606, 180, 44, 22); fill(INK); });
  // her thumb flicks it away
  const fl = (pos % 1), th = k > 0 && k < 1 ? Math.sin(t * 24) * 60 : 0; hand(790, 1500 - th, 0, -0.75, 1.15);
  const st = t >= NUM[1]; if (t > NUM[0] - 0.9) at(196, 640, { r: -0.1, s: 0.9 * (st ? 1 + 0.35 * Math.max(0, knock(t - NUM[1], 3, 6)) : 1) * spring(t - NUM[0] + 0.9, 2.4, 8) }, () => { circle(12, 14, 178); fill(INK); star(0, 0, 214, CORAL, t * (st ? 0.1 : 1.4), 16, 0.86); text(`×${n}`, 0, 52, 150, { w: 900, c: '#fff' }); });
  title(L.woman, t, 330, 200, { ...SERI, c: INK });
}
function sSob(t) {
  const lt = t - S.sob; wall(t); const w = L.scrolls[1][1]; g.save(); g.translate(CX, 1150); g.scale(1.62, 1.62); g.translate(-400, -1105); couch(); const sh = t > w ? Math.sin(t * 34) * 4 : 0; on(t, sh, { lid: 0.3, look: [0, -0.2], mood: -1, brow: 0.9, mouth: t > w + 0.65 ? 0.75 + 0.25 * Math.sin(t * 20) : mouthAt(AD, t) }); g.restore();
  if (t > w + 0.4) for (let i = 0; i < 12; i++) { const s = (t - w - 0.4 - i * 0.11); if (s > 0 && s < 0.8) { const d = i % 2 ? 1 : -1, x = 420 + d * (130 + s * 480), y = 980 - s * 520 + s * s * 1500; at(x, y, { r: d * 0.6, s: 1 }, () => { g.beginPath(); g.moveTo(0, -34); g.bezierCurveTo(36, 8, 22, 40, 0, 40); g.bezierCurveTo(-22, 40, -36, 8, 0, -34); fill('#7FD4FF'); stroke(INK, 8); }); } }
  title(L.scrolls, t, 330, 230, SERI);
}
const PILLBG = '#FFF6E2';
function sRx(t) {
  const lt = t - S.rx; g.fillStyle = CORAL; g.fillRect(0, 0, W, H); rays(CX, 1080, 18, 1700, lt * 0.12, '#F57C5D'); const k = spring(lt + 0.05, 1.9, 7);
  at(CX, 1130 + (1 - k) * 1500, { r: -0.025 }, () => {
    rr(-440 + 18, -620 + 22, 880, 1300, 26); fill('rgba(70,15,5,.4)'); rr(-440, -620, 880, 1300, 26); fill(PILLBG); stroke(INK, 12); g.fillStyle = TEAL; g.fillRect(-434, -614, 868, 170); text('Rx', -380, -492, 136, { ...SERI, a: 'left', c: CREAM }); text('Dr. Bob', 386, -508, 56, { ...SER, a: 'right', c: CREAM });
    const rows = [['One winning ad', -240], ['Your brand', 140], ['A few seconds', 480]];
    rows.forEach(([s, y], i) => { const q = OUT(prog(t, RX[i], RX[i] + 0.5)); g.beginPath(); g.moveTo(-390, y + 176 - (i === 2 ? 40 : 0)); g.lineTo(390, y + 176 - (i === 2 ? 40 : 0)); if (i < 2) stroke('#E0CFB0', 6); if (q <= 0) return; g.save(); g.beginPath(); g.rect(-400, y - 160, 60 + q * 760, 330); g.clip(); text(s, -390, y + 18, fit(s, 92, 440, SERI), { ...SERI, a: 'left', c: '#23408F' }); g.restore(); });
    const a = spring(t - RX[0] - 0.35, 2.2, 7), b = spring(t - RX[1] - 0.3, 2.2, 7), b2 = spring(t - RX[1] - 0.5, 2.2, 7), c = spring(t - RX[2] - 0.25, 2.2, 7);
    at(236, -244, { s: a, r: 0.07 }, () => { card(IMG.win, 320, 320, 14, 'rgba(60,30,0,.35)', 10, 12); rr(-60, -196, 120, 44, 4); fill('rgba(240,178,58,.85)'); }); at(150, 116, { s: b, r: -0.08 }, () => sprite(IMG.shield, 0, 0, 190)); at(300, 180, { s: b2, r: -0.1 }, () => sprite(IMG.shoe, 0, 0, 300));
    at(262, 466, { s: c }, () => { circle(0, 0, 104); fill('#fff'); stroke(INK, 12); for (let i = 0; i < 12; i++) { const z = i / 12 * TAU; g.beginPath(); g.moveTo(Math.cos(z) * 78, Math.sin(z) * 78); g.lineTo(Math.cos(z) * 88, Math.sin(z) * 88); stroke(INK, 7); } const z = -Math.PI / 2 + Math.max(0, t - RX[2] - 0.3) * 1.6; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(z) * 70, Math.sin(z) * 70); stroke(CORAL, 12); circle(0, 0, 11); fill(INK); });
  });
  title(L.rx, t, 300, 196, { ...SERI, c: CREAM });
}
function sMirror(t) {   // it looks in the mirror and sees the fresh one
  const lt = t - S.mirror, on_ = t >= NEW; wall(t); g.save(); g.translate(0, 60);
  g.beginPath(); g.ellipse(760, 1540, 300, 30, 0, 0, TAU); fill('rgba(30,10,5,.4)'); rr(470, 560, 560, 960, 280); fill('#C98A3A'); stroke(INK, 12); rr(506, 596, 488, 888, 244); g.save(); g.clip(); g.fillStyle = grad(596, 1484, on_ ? [[0, '#FFE08A'], [1, '#FF9C6B']] : [[0, '#A9CFCB'], [1, '#6FA8A3']]); g.fillRect(506, 596, 488, 888); if (on_) rays(750, 1040, 16, 900, t * 0.5, 'rgba(255,255,255,.32)');
  const k = on_ ? spring(t - NEW, 2.4, 6) : 1, wink = t > NEW + 1.5 && t < NEW + 1.85; guy(756, 1060, on_ ? { im: IMG.out, s: 0.84 * k, r: 0.03 + Math.sin(t * 3) * 0.03, legs: [[700, 1380, 690, 1440, 0, -1], [810, 1380, 820, 1440, 0]], arms: [[560, 1180, -2.4, -60, 40], [960, 900, 0.4, 70, 30]], fy: 10, f: { lid: [0, wink ? 1 : 0], skin: '#E8A06A', mood: 1, brow: 0.6, mouth: 0.5, look: [-0.6, 0.1] } } : { s: 0.8, r: 0.03, f: { lid: 0.5, bags: 1, mood: -0.8, look: [-0.5, 0] }, legs: [[700, 1380, 690, 1440, 0, -1], [810, 1380, 820, 1440, 0]] });
  g.beginPath(); g.moveTo(560, 1500); g.lineTo(800, 560); g.lineTo(870, 560); g.lineTo(640, 1500); fill('rgba(255,255,255,.16)'); g.restore(); rr(506, 596, 488, 888, 244); stroke(INK, 10); if (on_) burst(t, NEW, 26, 756, 1000, 1500, 1.1, (i, x, y, r, s) => star(x, y, (22 + hash(i) * 30) * s, [MUST, '#fff', CORAL][i % 3], r), 500, 3);
  const m = mouthAt(AD, t); guy(235, 1180 + Math.sin(t * 2.2) * 5, { s: 0.88, r: on_ ? 0.05 : -0.05, legs: [[170, 1490, 160, 1590, 0, -1], [300, 1490, 310, 1590, 0]], arms: [[60, 1390, 2.9, -50, 0], on_ ? [440, 1010, 0.5, 50, 40] : [430, 1400, -2.9, 50, 0]], f: { lid: on_ ? 0.05 : 0.5, bags: 1, mood: on_ ? 0.3 : -0.8, look: [0.9, -0.1], brow: on_ ? 1.2 : 0, mouth: on_ ? Math.max(m, t < NEW + 0.4 ? 0.7 : 0) : 0 } }); g.restore();
  if (t >= NEW + 0.3) { pop('That’s me.', CX, 300, 190, t, NEW + 0.3, { ...SER, c: CREAM }); pop('But rested.', CX, 490, 200, t, L.rested - 0.05, { ...SERI, c: MUST }); }
}
const POOL = ['a1', 'a4', 'out', 'a6', 'a2', 'a8', 'a13', 'a5', 'a11', 'a3', 'a12', 'a9'];
function sPour(t) {   // a pill bottle full of ads
  const lt = t - S.pour; g.fillStyle = '#F4C04E'; g.fillRect(0, 0, W, H); rays(CX, 900, 18, 1800, lt * 0.1, '#F9CF6E');
  const tip = IO(prog(lt, 0.1, 0.7)), A = -2.3 * tip, N = 150;
  const drops = []; for (let i = 0; i < N; i++) { const a = 0.45 + i * 0.022, s = lt - a; if (s <= 0) continue; const tx = 60 + hash(i) * 960, row = Math.floor(i / 7), ty = 1900 - row * 48 - hash(i + 4) * 40, sx = 420, sy = 860, T = 0.55, k = Math.min(1, s / T); drops.push([i, lerp(sx, tx, k), k < 1 ? lerp(sy, ty, k * k) - Math.sin(k * Math.PI) * 120 : ty - Math.abs(knock(s - T, 2, 8)) * 30, (hash(i + 9) - 0.5) * 1.3 * k + (1 - k) * 6]); }
  const bottle = () => at(700, 790, { r: A, s: spring(lt + 0.1, 1.9, 7) }, () => { rr(-150, -250, 300, 480, 44); g.fillStyle = 'rgba(240,120,40,.92)'; g.fill(); stroke(INK, 12); rr(-130, -110, 260, 260, 12); fill('#fff'); stroke(INK, 8); FILM.A.logo(g, 0, -40, 92); text('AdRender', 0, 62, 50, { w: 800 }); text('Repeat as needed', 0, 112, 28, { w: 600, c: '#6B5C66' }); if (tip < 0.5) { rr(-168, -330, 336, 96, 20); fill('#fff'); stroke(INK, 12); } rr(-130, -230, 40, 100, 20); fill('rgba(255,255,255,.4)'); });
  drops.forEach(([i, x, y, r]) => at(x, y, { r }, () => card(IMG[POOL[i % 12]], 190, 236, 14, null, 0, 6))); bottle();
  title(L.hundreds, t, 290, 190, { c: INK }); if (t > L.under - 0.05) at(CX, 440, { s: spring(t - L.under + 0.05, 2.4, 8), r: -0.02 }, () => pill('In under 10 minutes.', 78, INK, '#fff', { w: 800, sq: true, pad: 0.9 }));
}
function sStop(t) {
  if (t < STOP2 - 0.12) { wall(t); lamp(930, 720); g.save(); g.translate(CX, 1150); g.scale(1.35, 1.35); g.translate(-440, -1130); couch(); on(t, 0, { lid: 0.06, mood: 0.1, brow: 1.1, look: [0.7, -0.2] }); g.restore(); title(L.can, t, 340, 190, SERI); }
  else sDoc(t, STOP2, L.stop, { size: 200, tilt: 0.02, st: { ...SERI } });
}
function parasol(x, y) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, 1560); stroke(INK, 26); g.beginPath(); g.moveTo(x, y); g.lineTo(x, 1560); stroke('#fff', 14); for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(x, y - 210); g.quadraticCurveTo(x - 470 + i * 157, y - 150, x - 520 + i * 173, y); g.quadraticCurveTo(x - 433 + i * 173, y + 46, x - 347 + i * 173, y); g.quadraticCurveTo(x - 313 + i * 157, y - 150, x, y - 210); fill(i % 2 ? '#fff' : CORAL); } g.beginPath(); g.moveTo(x - 520, y); g.quadraticCurveTo(x - 330, y - 200, x, y - 210); g.quadraticCurveTo(x + 330, y - 200, x + 518, y); stroke(INK, 11); }
function deck(x, c) { g.beginPath(); g.moveTo(x - 190, 1330); g.lineTo(x + 170, 1700); g.moveTo(x + 190, 1330); g.lineTo(x - 170, 1700); stroke(INK, 34); g.beginPath(); g.moveTo(x - 190, 1330); g.lineTo(x + 170, 1700); g.moveTo(x + 190, 1330); g.lineTo(x - 170, 1700); stroke('#D9A066', 18); for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#fff' : c; g.fillRect(x - 192 + i * 64, 960, 64, 620); } g.beginPath(); g.rect(x - 192, 960, 384, 620); stroke(INK, 11); }
function sea(t) { g.fillStyle = grad(0, 1100, [[0, '#37B6E9'], [1, '#C9F1F7']]); g.fillRect(0, 0, W, H); circle(120, 130, 84); fill('#FFF1A8'); g.fillStyle = '#1BA7B8'; g.fillRect(0, 900, W, 420); g.fillStyle = '#58D0CF'; for (let i = 0; i < 5; i++) { g.beginPath(); for (let x = -20; x <= W + 20; x += 40) g.lineTo(x, 960 + i * 66 + Math.sin(x * 0.02 + t * 1.6 + i) * 9); g.lineTo(W, 980 + i * 66); g.lineTo(0, 980 + i * 66); g.fill(); } g.beginPath(); g.moveTo(0, 1290); for (let x = 0; x <= W; x += 40) g.lineTo(x, 1280 + Math.sin(x * 0.012 + t * 1.1) * 18); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); fill('#fff'); g.beginPath(); g.moveTo(0, 1320); for (let x = 0; x <= W; x += 40) g.lineTo(x, 1306 + Math.sin(x * 0.012 + t * 1.1) * 18); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); fill('#F8DFA8'); }
function woman(x, y, t, low) {   // sun hat, sunglasses, a phone, and a look
  at(x, y, {}, () => {
    g.beginPath(); g.moveTo(-150, 520); g.bezierCurveTo(-160, 260, -90, 200, 0, 200); g.bezierCurveTo(90, 200, 160, 260, 150, 520); g.closePath(); fill('#EE4C7D'); stroke(INK, 11);
    g.beginPath(); g.moveTo(-126, 40); g.bezierCurveTo(-170, 230, -150, 300, -110, 320); g.lineTo(110, 320); g.bezierCurveTo(150, 300, 170, 230, 126, 40); g.closePath(); fill('#B8452A'); stroke(INK, 10); rr(-36, 150, 72, 90, 20); fill('#F0C2A0'); stroke(INK, 9);
    g.beginPath(); g.ellipse(0, 60, 116, 138, 0, 0, TAU); fill('#F5CDAE'); stroke(INK, 11); [-1, 1].forEach(d => { circle(d * 60, 106, 8); fill('#E59A78'); circle(d * 80, 92, 6); fill('#E59A78'); });
    [-1, 1].forEach(d => { g.beginPath(); g.ellipse(d * 48, 40, 28, low ? 15 : 24, 0, 0, TAU); fill('#fff'); stroke(INK, 7); circle(d * 48 - 14, 42, 12); fill(INK); g.beginPath(); g.moveTo(d * 48 - 32, 28); g.lineTo(d * 48 + 32, 28); stroke(INK, 9); });
    const gy = low ? 88 : 40; [-1, 1].forEach(d => { rr(d * 52 - 50, gy - 36, 100, 72, 30); fill('#241A2B'); stroke(INK, 7); g.beginPath(); g.moveTo(d * 52 - 26, gy - 16); g.lineTo(d * 52 - 4, gy - 22); stroke('rgba(255,255,255,.7)', 8); }); g.beginPath(); g.moveTo(-14, gy - 6); g.lineTo(14, gy - 6); stroke(INK, 10);
    g.beginPath(); g.moveTo(-26, 160); g.lineTo(28, 156); stroke('#A33A3F', 11);
    g.beginPath(); g.ellipse(0, -44, 268, 62, 0, 0, TAU); fill('#F4D58A'); stroke(INK, 11); g.beginPath(); g.moveTo(-122, -56); g.bezierCurveTo(-120, -190, 120, -190, 122, -56); g.quadraticCurveTo(0, -20, -122, -56); g.closePath(); fill('#F4D58A'); stroke(INK, 11); g.beginPath(); g.moveTo(-122, -66); g.quadraticCurveTo(0, -30, 122, -66); stroke(CORAL, 24);
    if (low) { hose([[-140, 330], [-240, 250], [-104, 108]], 40, '#F5CDAE', INK); circle(-104, 104, 26); fill('#F5CDAE'); stroke(INK, 8); }
  });
}
function sBeach(t) {
  const she = t >= SHE - 0.5, k = IO(prog(t, SHE - 0.75, SHE - 0.3)), px = -k * 330; sea(t); g.save(); g.translate(px, 0); parasol(560, 640); deck(400, '#2F8FD0'); deck(960, CORAL); const m = mouthAt(AD, t), sc = t > SHE + 0.35;
  if (she || k > 0) woman(960, 1020, t, t > SHE - 0.05);
  guy(400, 1200 + Math.sin(t * 1.6) * 4, { s: 0.86, r: -0.05, legs: [[330, 1560, 290, 1690, 0, -1], [470, 1560, 520, 1690, 0]], arms: [[130, 1330, -2.4, -70, 30], sc ? [600, 1180, 0.3, 60, 40] : [560, 1130, 0.5, 60, 60]], f: { lid: sc ? 0 : 0.8, bags: sc ? 1 : 0.5, mood: sc ? -0.9 : 0.9, look: sc ? [1, -0.3] : [0, 0], brow: sc ? 1.4 : 0, mouth: m } });
  if (!sc) at(615, 1050, { r: 0.12 }, () => { poly([[-52, -70], [52, -70], [34, 70], [-34, 70]]); fill('#FF9B3D'); stroke(INK, 9); g.beginPath(); g.moveTo(10, -60); g.lineTo(50, -160); stroke('#fff', 12); poly([[-70, -110], [0, -150], [30, -94]]); fill('#EE4C7D'); stroke(INK, 7); }); g.restore();
  if (t < SHE - 0.5) { pop('Finally.', CX, 330, 230, t, L.finally - 0.05, { ...SERI, c: '#fff' }); } else if (t > SHE + 0.3) pop('Forty-eight.', CX, 330, 220, t, SHE + 0.38, { ...SERI, c: INK });
}
function sEnd(t) {
  const lt = t - S.end; sea(t); scrim(700, 1920, 'rgba(255,246,226,0)', 'rgba(255,246,226,.0)');
  FILM.endCard({ t: lt, line: 'Give your old ad a rest.', c: INK, accent: '#D9421F', sub: INK, y: -170 }); FILM.fan(lt, 0.7, ['a8', 'a4', 'out', 'a6', 'a1'], 1800, 340);
}
function render(t) {
  if (t < S.same) sCouch(t); else if (t < S.feel) sSame(t); else if (t < S.phone) sDoc(t, S.feel, L.feel, { tilt: 0.09, look: -0.4 }); else if (t < S.ask) sPhone(t); else if (t < S.sob) sDoc(t, S.ask, L.do, { tilt: -0.05, look: -0.5 });
  else if (t < S.bad) sSob(t); else if (t < S.rx) { const b = t >= L.just[0][1] - 0.1; sDoc(t, S.bad, b ? L.just : L.tired, { size: b ? 190 : 170, tilt: 0.08, look: -0.4, st: b ? SERI : {} }); } else if (t < S.mirror) sRx(t); else if (t < S.pour) sMirror(t); else if (t < S.stop) sPour(t); else if (t < S.beach) sStop(t); else if (t < S.end) sBeach(t); else sEnd(t);
  grain(t, 0.16);
}
TOON.start(TOTAL, render, { win: '/ads/assets/win-shoe.webp' });
