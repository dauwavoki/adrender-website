// Who killed the click? A film noir, black and white until the colour walks in. Phone only, 1080x1920.
// rain -> the chalk outline -> 900 who scrolled past -> the line-up -> the lamp -> she walks in -> logo, product, count to three -> it's breathing -> the city lights up -> case closed.
const { g, W, H, TAU, IMG, clamp01, lerp, prog, OUT, MOVE, IO, IN, spring, knock, hash, pulse, rr, circle, fill, stroke, poly, at, card, sprite, star, rays, measure, fit, text, pop, rise, burst, ring, pill, once, mk, grad, scrim, vignette, grain, said, glowBall, beam, fog, hose, glove, gray, guy, cursor, rain, splashes, blinds, dirt, mouth, worn } = CAST;
const CX = W / 2, INK = '#0B0A10', PAPER = '#F3F1EC', RED = '#E3172E', GOLD = '#FFC04A';
const T1 = { f: 'Dafoe', w: 400, ls: 0, c: PAPER, max: 960, lh: 0.95 }, TYPE = { f: 'Mono', w: 500, ls: -0.02, c: PAPER };
//CUE
const L = {
  rain: [["It", 0.55], ["was", 0.7], ["/", 0], ["raining.", 0.92]],
  always: [["It’s", 2.14], ["always", 2.44], ["/", 0], ["raining.", 2.96]],
  killed: [["Who", 5.25], ["killed", 5.25], ["/", 0], ["the", 5.52], ["click?", 5.67]],
  nowit: [["No", 7.16], ["/", 0], ["witnesses.", 7.31]],
  nine: [["Nine", 8.63], ["hundred", 8.93], ["/", 0], ["scrolled", 9.82], ["past.", 10.5]],
  usual: [["The", 12.58], ["usual", 12.96], ["/", 0], ["suspects.", 12.96]],
  photo: [["Same", 14.33], ["photo.", 14.63]],
  head: [["Same", 15.53], ["headline.", 15.76]],
  ad: [["Same", 16.74], ["ad.", 17.11]],
  where: [["Where", 18.28], ["were", 18.51], ["you", 18.81], ["/", 0], ["last", 18.96], ["night?", 19.4]],
  run: [["Running.", 20.1], ["/", 0], ["Always", 21.15], ["running.", 21.74]],
  pal: [["That’s", 22.76], ["the", 22.98], ["/", 0], ["problem,", 23.24], ["pal.", 23.58]],
  she: [["Then", 24.99], ["she", 25.37], ["/", 0], ["walked", 25.59], ["in.", 25.89]],
  take: [["A", 27.49], ["winning", 27.63], ["ad.", 28.01]],
  logo: [["Your", 29.0], ["logo.", 29.15]],
  prod: [["Your", 30.25], ["product.", 30.4]],
  count: [["Count", 31.72], ["to", 31.94], ["three.", 32.09]],
  one: [["One.", 33.1]],
  two: [["Two.", 34.11]],
  well: [["Well,", 36.24], ["I’ll", 36.34], ["be.", 36.63]],
  breath: [["It’s", 37.84], ["breathing.", 38.14]],
  hund: [["Hundreds,", 40.53], ["/", 0], ["detective.", 41.06]],
  under: [["In", 42.04], ["under", 42.34], ["/", 0], ["ten", 42.6], ["minutes.", 42.79]],
  town: [["This", 44.08], ["town", 44.31], ["would", 44.72], ["/", 0], ["never", 44.9], ["sleep", 45.2], ["again.", 45.5]],
};
const S = { city: 0, scene: 4.25, crowd: 6.88, lineup: 11.57, room: 17.85, pal: 22.57, door: 24.48, desk: 26.84, well: 35.93, alive: 37.65, night: 39.45, end: 46.57 };
const NEW = 35.06;
const TOTAL = 51.2;
// the voices: [take, from, to (seconds in the take), when it plays], played 1.07x
const RATE = 1.07;
const VO = [["noir-det", 0.12, 1.45, 0.5], ["noir-det", 1.64, 3.41, 2.09], ["noir-det", 3.56, 5.57, 4.5], ["noir-det", 5.76, 6.97, 7.08], ["noir-det", 7.08, 10.25, 8.36], ["noir-det", 10.5, 12.77, 11.77], ["noir-det", 12.9, 14.16, 14.19], ["noir-det", 14.12, 15.28, 15.49], ["noir-det", 15.24, 16.21, 16.69], ["noir-det", 16.4, 18.17, 18.2], ["noir-ad", 2.67, 5.12, 20.05], ["noir-det", 18.34, 19.93, 22.69], ["noir-det", 20.18, 21.85, 24.93], ["noir-she", 0.11, 1.68, 27.14], ["noir-she", 1.79, 3.0, 28.73], ["noir-she", 3.07, 4.32, 29.98], ["noir-she", 4.43, 5.76, 31.45], ["noir-det", 22.02, 22.97, 32.89], ["noir-det", 23.12, 24.05, 34.03], ["noir-det", 24.26, 25.76, 36.05], ["noir-det", 25.72, 27.01, 37.8], ["noir-she", 5.86, 8.04, 39.8], ["noir-she", 8.11, 9.72, 41.99], ["noir-det", 27.2, 29.53, 44.0], ["noir-she", 9.84, 10.88, 46.92], ["noir-she", 10.99, 12.32, 48.1]];
// when each voice is talking
const TALK = {"noir-det": [[0.5, 1.74], [2.09, 3.75], [4.5, 6.38], [7.08, 8.21], [8.36, 11.32], [11.77, 13.89], [14.19, 15.37], [15.49, 16.57], [16.69, 17.6], [18.2, 19.85], [22.69, 24.18], [24.93, 26.49], [32.89, 33.78], [34.03, 34.9], [36.05, 37.45], [37.8, 39.0], [44.0, 46.17]], "noir-ad": [[20.05, 22.34]], "noir-she": [[27.14, 28.61], [28.73, 29.86], [29.98, 31.15], [31.45, 32.69], [39.8, 41.84], [41.99, 43.5], [46.92, 47.9], [48.1, 49.34]]};
//END
// the jazz: [take, from, to, when it plays, gain, fade in, fade out]. The walking bass under it is played in code (cast_sfx.py)
const MUSIC = [["noir-jazz", 0, 17.4, 0.35, 1, 0.01, 0.5], ["noir-jazz", 10.41, 18.83, 24.46, 1, 0.02, 0.4], ["noir-jazz", 20.85, 29.98, 35.91, 1, 0.02, 0.6], ["noir-jazz", 0, 4.6, 46.57, 1, 0.01, 1.2]];
const MUSIC_LEVEL = -20, DUCK = 4;
const FX_LEVEL = 0.55;   // how loud the sound effects are under the voices (film_mix.py)
const DET = TALK['noir-det'], SHE = TALK['noir-she'], CROOK = TALK['noir-ad'];
const title = (list, t, y, size, o = {}) => { const s = { ...T1, ...o }; g.save(); g.translate(CX, y); g.rotate(o.tilt ?? -0.045); g.translate(-CX, -y); said(list, CX + 8, y + 10, size, t, { ...s, styles: null, c: o.sh || 'rgba(0,0,0,.75)' }); said(list, CX, y, size, t, s); g.restore(); };
const typed = (s, y, t, t0, o = {}) => { const n = Math.floor(clamp01((t - t0) / (o.d ?? 0.5)) * s.length); if (n > 0) { const z = o.size || 46, w = measure(s, z, TYPE); g.fillStyle = o.bg || 'rgba(8,8,12,.82)'; g.fillRect(CX - w / 2 - 26, y - z * 1.05, w + 52, z * 1.6); text(s.slice(0, n), CX - w / 2, y, z, { ...TYPE, a: 'left', ...o }); } };
const flash = (t, t0, d = 0.16) => { const k = 1 - prog(t, t0, t0 + d); if (t >= t0 && k > 0) { g.fillStyle = `rgba(255,255,255,${k})`; g.fillRect(0, 0, W, H); } };

// ---------- the city ----------
const POOL = ['a1', 'a4', 'out', 'a6', 'a2', 'a8', 'a13', 'a5', 'a11', 'a3', 'a12', 'a9'];
const tiny = i => once('tiny' + i, () => { const c = mk(120, 149); FILM.drawCover(c.getContext('2d'), IMG[POOL[i % 12]], 0, 0, 120, 149); return c; });
// one block of buildings. lit 0..1 = how many windows are on, ads 0..1 = how many of them show an ad
function block(b, t, o) {
  const [x, y, w, cols, seed, col] = b, cw = w / cols, ch = cw * 1.32, rows = Math.ceil((o.base - y) / ch);
  g.fillStyle = col; g.fillRect(x, y, w, o.base - y); g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x, y, 6, o.base - y); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + w - w * 0.08, y, w * 0.08, o.base - y);
  if (hash(seed) > 0.4) { g.fillStyle = col; g.fillRect(x + w * 0.2, y - 46, w * 0.34, 48); g.fillRect(x + w * 0.35, y - 130, 6, 90); } else { g.beginPath(); g.moveTo(x, y); g.lineTo(x + w / 2, y - w * 0.28); g.lineTo(x + w, y); fill(col); }
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const n = seed * 97 + j * 31 + i * 7, wx = x + i * cw + cw * 0.18, wy = y + j * ch + ch * 0.2, ww = cw * 0.64, wh = ch * 0.68, on = o.ads ? clamp01((o.ads * 1.25 - hash(n) * 0.95 - (o.base - wy) / 6000) * 14) : 0;
    if (on > 0) { g.save(); g.globalAlpha = 1; const k = 1 + 0.35 * (1 - on); g.drawImage(tiny(Math.floor(hash(n + 3) * 12)), wx + ww / 2 - ww * k / 2, wy + wh / 2 - wh * k / 2, ww * k, wh * k); if (on < 1) { g.globalAlpha = 1 - on; g.fillStyle = '#fff'; g.fillRect(wx, wy, ww, wh); } g.restore(); }
    else { g.fillStyle = hash(n + 5) < (o.lit ?? 0.14) ? (Math.sin(t * 9 + n) > -0.97 ? '#E9E6DC' : '#55545A') : 'rgba(0,0,0,.42)'; g.fillRect(wx, wy, ww, wh); if (hash(n + 5) < (o.lit ?? 0.14) && hash(n + 8) < 0.5) { g.fillStyle = 'rgba(0,0,0,.5)'; for (let q = 1; q < 5; q++) g.fillRect(wx, wy + q * wh / 5, ww, wh * 0.05); } }
  }
}
const FAR = [[-40, 700, 210, 6, 1, '#4A4A52'], [190, 560, 170, 5, 2, '#52525A'], [380, 760, 200, 6, 3, '#4A4A52'], [600, 610, 190, 5, 4, '#54545C'], [800, 720, 160, 5, 5, '#4C4C54'], [960, 580, 200, 6, 6, '#505058']];
const NEAR = [[-80, 960, 330, 5, 11, '#23232A'], [270, 1120, 250, 4, 12, '#2A2A31'], [540, 900, 280, 4, 13, '#212128'], [840, 1040, 330, 5, 14, '#26262D']];
function sky(t, o = {}) { g.fillStyle = grad(0, 1500, o.col || [[0, '#101016'], [0.6, '#3A3A43'], [1, '#77767C']]); g.fillRect(0, 0, W, H); if (o.moon !== 0) { circle(905, 770, 120); fill('#D9D7D0'); circle(880, 735, 20); fill('#C4C2BB'); circle(945, 800, 30); fill('#C7C5BE'); glowBall(905, 770, 400, '#FFFFFF', 0.25); } }
// the detective from behind, feet at x,y, about 800 tall at s = 1
function tail(x, y, s, o = {}) {
  at(x, y, { s, r: o.r || 0 }, () => { const C = o.c || '#08080C', edge = o.edge || 'rgba(255,255,255,.75)';
    g.fillStyle = C; g.fillRect(-62, -110, 46, 112); g.fillRect(16, -110, 46, 112); g.beginPath(); g.ellipse(-42, 0, 46, 15, 0, 0, TAU); g.ellipse(40, 0, 46, 15, 0, 0, TAU); g.fill();
    const coat = () => { g.beginPath(); g.moveTo(-60, -600); g.bezierCurveTo(-130, -588, -164, -560, -170, -500); g.lineTo(-176, -270); g.lineTo(-140, -262); g.lineTo(-134, -400); g.lineTo(-116, -330); g.bezierCurveTo(-130, -240, -158, -150, -164, -84); g.quadraticCurveTo(0, -58, 164, -84); g.bezierCurveTo(158, -150, 130, -240, 116, -330); g.lineTo(134, -400); g.lineTo(140, -262); g.lineTo(176, -270); g.lineTo(170, -500); g.bezierCurveTo(164, -560, 130, -588, 60, -600); g.closePath(); };
    coat(); fill(C); g.save(); coat(); g.clip(); g.lineWidth = 9; g.strokeStyle = edge; g.beginPath(); g.moveTo(60, -600); g.bezierCurveTo(130, -588, 164, -560, 170, -500); g.lineTo(176, -270); g.moveTo(116, -330); g.bezierCurveTo(130, -240, 158, -150, 164, -84); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.14)'; g.lineWidth = 7; g.beginPath(); g.moveTo(-120, -352); g.lineTo(120, -352); g.moveTo(-122, -318); g.lineTo(122, -318); g.moveTo(0, -318); g.lineTo(0, -66); g.stroke(); g.restore();
    g.beginPath(); g.moveTo(-78, -590); g.lineTo(-62, -668); g.lineTo(62, -668); g.lineTo(78, -590); g.closePath(); fill(C); g.beginPath(); g.moveTo(62, -668); g.lineTo(76, -594); stroke(edge, 6); circle(0, -676, 52); fill(C);
    hatShape(0, -704, 0.46, C, edge); });
}
// a fedora, brim centre at 0,0, brim about 500 wide at s = 1
function hatShape(x, y, s, C, edge) {
  at(x, y, { s }, () => { g.beginPath(); g.moveTo(-150, -8); g.bezierCurveTo(-150, -110, -140, -190, -104, -214); g.bezierCurveTo(-60, -236, -36, -196, 0, -196); g.bezierCurveTo(36, -196, 60, -236, 104, -214); g.bezierCurveTo(140, -190, 150, -110, 150, -8); g.closePath(); fill(C); if (edge) { g.beginPath(); g.moveTo(104, -214); g.bezierCurveTo(140, -190, 150, -110, 150, -20); stroke(edge, 12); } g.beginPath(); g.moveTo(-152, -52); g.quadraticCurveTo(0, -16, 152, -52); g.lineTo(152, -8); g.quadraticCurveTo(0, 26, -152, -8); g.closePath(); fill('rgba(255,255,255,.13)');
    g.beginPath(); g.moveTo(-262, 12); g.bezierCurveTo(-190, -42, -120, -30, 0, -24); g.bezierCurveTo(120, -30, 190, -42, 262, 12); g.bezierCurveTo(180, 40, 90, 52, 0, 52); g.bezierCurveTo(-90, 52, -180, 40, -262, 12); g.closePath(); fill(C); if (edge) { g.beginPath(); g.moveTo(120, 46); g.quadraticCurveTo(200, 40, 262, 12); stroke(edge, 9); } });
}
function lampPost(x, y0) { g.fillStyle = '#060609'; g.fillRect(x - 9, y0, 18, H - y0); g.fillRect(x - 24, 1660, 48, 100); g.beginPath(); g.moveTo(x - 46, y0 - 70); g.lineTo(x + 46, y0 - 70); g.lineTo(x + 30, y0 + 8); g.lineTo(x - 30, y0 + 8); g.closePath(); fill('#FFFDF4'); stroke('#060609', 10); g.beginPath(); g.moveTo(x - 60, y0 - 70); g.lineTo(x, y0 - 118); g.lineTo(x + 60, y0 - 70); g.closePath(); fill('#060609'); glowBall(x, y0 - 30, 330, '#FFFFFF', 0.75); }
function sCity(t) {
  const z = 1.0 + t * 0.018; g.save(); g.translate(CX, 1500); g.scale(z, z); g.translate(-CX, -1500); sky(t); FAR.forEach(b => block([b[0], b[1] + 120, ...b.slice(2)], t, { base: 1560, lit: 0.1 })); g.save(); g.globalAlpha = 0.5; g.fillStyle = grad(900, 1560, [[0, 'rgba(150,150,158,0)'], [1, 'rgba(190,190,196,.9)']]); g.fillRect(-200, 900, W + 400, 700); g.restore(); NEAR.forEach(b => block(b, t, { base: 1560, lit: 0.13 }));
  g.fillStyle = grad(1540, H, [[0, '#4C4C54'], [1, '#121217']]); g.fillRect(-200, 1540, W + 400, 700);
  g.save(); g.globalCompositeOperation = 'screen'; g.beginPath(); g.moveTo(228, 940); g.lineTo(312, 940); g.lineTo(780, 1740); g.lineTo(-240, 1740); g.closePath(); g.fillStyle = grad(940, 1740, [[0, 'rgba(255,255,255,.5)'], [1, 'rgba(255,255,255,.05)']]); g.fill(); g.beginPath(); g.ellipse(270, 1740, 520, 90, 0, 0, TAU); fill('rgba(255,255,255,.28)'); g.restore(); lampPost(270, 930);
  g.save(); g.globalAlpha = 0.6; g.translate(620, 1762); g.transform(1, 0, 0.9, 0.42, 0, 0); g.scale(1, -1); tail(0, 0, 0.92, { c: '#000', edge: 'rgba(0,0,0,0)' }); g.restore(); tail(620, 1760 + Math.sin(t * 1.6) * 2, 0.92, { edge: 'rgba(255,255,255,.8)' }); g.restore();
  splashes(t, 30, 1600, 1900, 0.55); rain(t, 150, 0.6); title(t < L.always[0][1] - 0.1 ? L.rain : L.always, t, 300, 230);
}

// ---------- the crime scene, from above ----------
function street(t, warm = 0) {
  g.fillStyle = '#1C1C22'; g.fillRect(0, 0, W, H); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${0.03 + hash(i) * 0.06})`; g.fillRect(hash(i + 20) * W, hash(i + 60) * H, 5 + hash(i) * 9, 4); } g.fillStyle = 'rgba(243,241,236,.5)'; for (const y of [-120, 1560]) g.fillRect(60, y, 60, 460);
  const q = g.createRadialGradient(CX, 1130, 60, CX, 1130, 860); q.addColorStop(0, warm ? 'rgba(255,190,90,.85)' : 'rgba(255,255,255,.62)'); q.addColorStop(0.5, warm ? 'rgba(255,120,60,.35)' : 'rgba(255,255,255,.22)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
}
function tape(y, r, t, off = 0) { g.save(); g.translate(CX, y); g.rotate(r); g.fillStyle = PAPER; g.fillRect(-900, -48, 1800, 96); g.fillStyle = INK; g.fillRect(-900, -44, 1800, 5); g.fillRect(-900, 39, 1800, 5); for (let i = -3; i < 4; i++) text('Do not scroll', i * 430 + off, 20, 56, { w: 800, c: INK, ls: -0.03 }); g.restore(); }
function tent(x, y, n, k) { at(x, y, { s: k }, () => { poly([[-62, 60], [-34, -62], [34, -62], [62, 60]]); fill('rgba(0,0,0,.45)'); g.translate(-8, -8); poly([[-62, 60], [-34, -62], [34, -62], [62, 60]]); fill(PAPER); stroke(INK, 7); text(String(n), 0, 40, 88, { w: 900, c: INK }); }); }
const chalk = (a = 1, w = 13) => { g.save(); g.globalAlpha = a; g.setLineDash([46, 7, 20, 5]); g.lineCap = 'butt'; cursor(); g.strokeStyle = PAPER; g.lineWidth = w; g.stroke(); g.setLineDash([]); cursor(); g.strokeStyle = 'rgba(243,241,236,.25)'; g.lineWidth = w * 2; g.stroke(); g.restore(); };
function sScene(t) {
  const lt = t - S.scene, z = 1.1 - 0.06 * OUT(prog(lt, 0, 2.6)); g.save(); g.translate(CX, 1100); g.scale(z, z); g.rotate(0.02 * lt); g.translate(-CX, -1100); street(t); at(CX - 10, 1130, { s: 1.55, r: -1.05 }, () => chalk());
  [[250, 780, 1], [860, 900, 2], [230, 1430, 3]].forEach(([x, y, n], i) => tent(x, y, n, spring(lt - 0.15 - i * 0.12, 2.4, 9))); g.restore();
  tape(1700, 0.09, t, 40); tape(640, -0.07, t, -60);
  at(930, 1560, { r: 0.4 }, () => { g.beginPath(); g.ellipse(24, 30, 190, 160, 0, 0, TAU); fill('rgba(0,0,0,.5)'); g.beginPath(); g.ellipse(0, 0, 190, 158, 0, 0, TAU); fill('#34343C'); stroke(INK, 8); g.beginPath(); g.ellipse(0, 0, 118, 92, 0, 0, TAU); fill('#1B1B21'); g.beginPath(); g.ellipse(0, -6, 104, 78, 0, 0, TAU); fill('#43434C'); g.beginPath(); g.ellipse(0, -8, 74, 22, 0, 0, TAU); fill('#26262D'); });
  splashes(t, 26, 200, 1800, 0.4); rain(t, 60, 0.35, 0.02, 60); title(L.killed, t, 270, 250, { tilt: -0.07 }); flash(t, S.scene, 0.22); flash(t, S.scene + 0.85, 0.12);
}

// ---------- nobody saw a thing ----------
function person(x, y, s, n, t, dim) {   // looking down at a phone
  const lit = 0.75 + 0.25 * Math.sin(t * 6 + n * 2); at(x, y, { s }, () => { const C = dim; g.beginPath(); g.moveTo(-170, 420); g.bezierCurveTo(-170, 160, -110, 110, 0, 110); g.bezierCurveTo(110, 110, 170, 160, 170, 420); g.closePath(); fill(C);
    if (n % 3 === 0) { g.beginPath(); g.ellipse(0, -20, 104, 128, 0, 0, TAU); fill('#0A0A0E'); g.fillStyle = '#0A0A0E'; g.fillRect(-104, -20, 208, 150); }
    g.beginPath(); g.ellipse(0, 10, 78, 100, 0, 0, TAU); g.fillStyle = grad(-90, 110, [[0, '#1A1A20'], [0.45, '#5A5A62'], [1, `rgb(${Math.round(170 + 80 * lit)},${Math.round(170 + 80 * lit)},${Math.round(168 + 78 * lit)})`]]); g.fill();
    if (n % 3 === 1) hatShape(0, -44, 0.42, '#0A0A0E'); else if (n % 3 === 2) { g.beginPath(); g.ellipse(0, -46, 86, 62, 0, Math.PI, TAU); fill('#0A0A0E'); }
    [-1, 1].forEach(d => { g.beginPath(); g.moveTo(d * 32 - 18, 14); g.quadraticCurveTo(d * 32, 26, d * 32 + 18, 14); stroke('#15151A', 6); }); g.beginPath(); g.moveTo(-14, 72); g.lineTo(14, 72); stroke('#3A3A42', 6);
    rr(-62, 150, 124, 210, 18); fill('#0A0A0E'); rr(-54, 158, 108, 194, 12); g.save(); g.clip(); g.fillStyle = '#F7F5EF'; g.fillRect(-54, 158, 108, 194); const o = (t * 420 + n * 70) % 110; for (let i = -1; i < 3; i++) { g.fillStyle = ['#8A8A92', '#B9B9BF', '#6C6C74'][(i + 3 + n) % 3]; g.fillRect(-46, 158 + i * 110 + 110 - o, 92, 92); } g.restore();
    const th = Math.sin(t * 13 + n * 1.7) * 26; rr(34, 262 + th, 38, 100, 19); fill('#C9C7C0'); stroke('#15151A', 6); });
}
function sCrowd(t) {
  const lt = t - S.crowd; g.fillStyle = grad(0, H, [[0, '#0D0D12'], [1, '#2B2B33']]); g.fillRect(0, 0, W, H); FAR.forEach(b => block([b[0], b[1] + 140, ...b.slice(2)], t, { base: H, lit: 0.05 })); g.fillStyle = 'rgba(13,13,18,.55)'; g.fillRect(0, 0, W, H);
  [[1010, 0.62, 300, '#26262E', 60], [1230, 0.86, 400, '#1A1A21', -90], [1500, 1.2, 540, '#101015', 130]].forEach(([y, s, gap, c, v], r) => { for (let i = -2; i < 6; i++) { const x = ((i * gap + lt * v + r * 130) % (gap * 6) + gap * 6) % (gap * 6) - gap; glowBall(x, y + 230 * s, 230 * s, '#FFFFFF', 0.2); person(x, y + Math.abs(Math.sin(lt * 5 + i)) * 10, s, i + r * 5 + 9, t, c); } });
  rain(t, 90, 0.4); title(t < L.nine[0][1] - 0.1 ? L.nowit : L.nine, t, 300, 225);
}

// ---------- the line-up ----------
const OLDBW = () => once('oldbw', () => { const c = mk(460, 572), x = c.getContext('2d'); x.filter = 'grayscale(1) contrast(1.25)'; x.drawImage(worn(IMG.a7, 460, 572), 0, 0); return c; });
const LEGS = (x, y, s = 1) => [[x - 70 * s, y - 60 * s, x - 78 * s, y, 0, -1], [x + 70 * s, y - 60 * s, x + 78 * s, y, 0, 1]], BW = { limb: '#DAD8D2', shoes: '#4A4A52', line: INK };
const DISGUISE = [
  () => {}, 
  w => { g.beginPath(); g.moveTo(0, 62); g.bezierCurveTo(-30, 30, -110, 40, -150, 92); g.bezierCurveTo(-110, 84, -50, 110, 0, 84); g.bezierCurveTo(50, 110, 110, 84, 150, 92); g.bezierCurveTo(110, 40, 30, 30, 0, 62); g.closePath(); fill('#16161B'); },
  w => { [-1, 1].forEach(d => { rr(d * 64 - 60, -92, 120, 86, 30); fill('#121217'); g.beginPath(); g.moveTo(d * 64 - 34, -70); g.lineTo(d * 64 - 6, -78); stroke('rgba(255,255,255,.8)', 9); }); g.beginPath(); g.moveTo(-20, -60); g.lineTo(20, -60); stroke('#121217', 14); },
  w => { hatShape(0, -276, 1.02, '#2B2B32'); },
  w => { g.beginPath(); g.moveTo(-250, 40); g.bezierCurveTo(-310, -330, -120, -400, 0, -390); g.bezierCurveTo(120, -400, 310, -330, 250, 40); g.bezierCurveTo(215, 70, 190, 0, 200, -120); g.bezierCurveTo(150, -230, 30, -200, -60, -260); g.bezierCurveTo(-120, -200, -190, -190, -200, -110); g.bezierCurveTo(-190, 0, -215, 70, -250, 40); g.closePath(); fill('#E6E4DE'); stroke(INK, 10); },
];
function suspects(t, sel) {
  for (let i = 0; i < 5; i++) { const x = 320 + i * 610, br = Math.sin(t * 2.4 + i) * 5, shifty = Math.sin(t * 1.9 + i * 2) * 0.8;
    guy(x, 1110 + br, { im: OLDBW(), ...BW, r: (hash(i) - 0.5) * 0.06, legs: LEGS(x, 1560), arms: [[x - 118, 1300 + br, 2.9, -70, 20], [x + 118, 1300 + br, -2.9, 70, 20]], f: { lid: 0.42, bags: 1, mood: sel === i ? -0.9 : -0.5, look: [shifty, 0], brow: sel === i ? 0.8 : 0, skin: '#B9B7B0' }, over: () => { g.save(); g.translate(0, -40); DISGUISE[i](); g.restore(); } });
    at(x, 1330 + br, { r: (hash(i + 5) - 0.5) * 0.1 }, () => { rr(-128, -62, 256, 124, 8); fill('#0E0E13'); stroke(PAPER, 6); text(`No. ${i + 1}`, 0, 24, 74, { f: 'Mono', w: 500, c: PAPER }); }); }
}
function sLineup(t) {
  const k1 = L.photo[0][1] - 0.12, k2 = L.head[0][1] - 0.12, k3 = L.ad[0][1] - 0.12, i = t < k1 ? -1 : t < k2 ? 1 : t < k3 ? 3 : 4; const lt = t - S.lineup;
  const z = i < 0 ? 0.86 : 1.12, cx = i < 0 ? lerp(500, 2620, IO(prog(lt, 0.1, k1 - S.lineup))) : 320 + i * 610 + (t - [0, k1, 0, k2, k3][i]) * 26;
  g.fillStyle = '#C9C7C1'; g.fillRect(0, 0, W, H); g.save(); g.translate(CX, 1160); g.scale(z, z); g.translate(-cx, -1160 + (i < 0 ? -40 : 0));
  g.fillStyle = '#C9C7C1'; g.fillRect(-1200, -2000, 6000, 5000); for (let q = 0; q < 22; q++) { const y = 1560 - q * 110; g.fillStyle = q % 2 ? '#8D8B86' : '#4B4A48'; g.fillRect(-1200, y, 6000, q % 2 ? 5 : 10); if (!(q % 2)) for (let m = -1; m < 7; m++) text(`${4 + Math.floor(q / 4)}ft${q % 4 ? ' 6' : ''}`, 12 + m * 610, y - 14, 54, { f: 'Mono', w: 500, c: '#4B4A48' }); }
  g.fillStyle = '#3B3A3E'; g.fillRect(-1200, 1590, 6000, 1600); for (let q = 0; q < 5; q++) { g.beginPath(); g.ellipse(320 + q * 610, 1602, 250, 24, 0, 0, TAU); fill('rgba(0,0,0,.45)'); }
  for (let q = 0; q < 5; q++) { g.save(); g.globalAlpha = 0.28; g.translate(320 + q * 610 + 60, 1130); rr(-230, -286, 460, 572, 20); fill('#000'); g.restore(); } suspects(t, i); g.restore();
  scrim(0, 760, 'rgba(8,8,12,.88)', 'rgba(8,8,12,0)'); scrim(1250, H, 'rgba(8,8,12,0)', 'rgba(8,8,12,.7)'); vignette(0.55);
  title(i < 0 ? L.usual : i === 1 ? L.photo : i === 3 ? L.head : L.ad, t, i < 0 ? 290 : 330, i < 0 ? 240 : 260); [k1, k2, k3].forEach(q => flash(t, q, 0.13));
}

// ---------- the lamp ----------
function sRoom(t) {
  const lt = t - S.room, a = Math.sin(lt * 2.1 + 0.6) * 0.13 * Math.exp(-lt * 0.06), hot = t > S.pal; g.fillStyle = '#0B0B10'; g.fillRect(0, 0, W, H);
  const z = 1.02 + lt * 0.016; g.save(); g.translate(CX, 1150); g.scale(z, z); g.translate(-CX, -1150);
  g.fillStyle = grad(500, 1500, [[0, '#17171D'], [1, '#2C2C34']]); g.fillRect(-100, 560, W + 200, 1000); rr(90, 690, 900, 330, 8); fill('#0E0E13'); stroke('#3B3B44', 12); blinds(100, 700, 880, 310, 7, -30, '#fff', 0.09, 'screen');
  g.save(); g.translate(CX, -260); g.rotate(a); g.fillStyle = '#000'; g.fillRect(-5, 0, 10, 860); g.save(); g.globalCompositeOperation = 'screen'; g.beginPath(); g.moveTo(-150, 960); g.lineTo(150, 960); g.lineTo(640, 1920); g.lineTo(-640, 1920); g.closePath(); g.fillStyle = grad(960, 1900, [[0, 'rgba(255,255,255,.8)'], [1, 'rgba(255,255,255,.08)']]); g.fill(); g.restore(); g.beginPath(); g.moveTo(-170, 960); g.bezierCurveTo(-150, 850, -60, 840, 0, 838); g.bezierCurveTo(60, 840, 150, 850, 170, 960); g.closePath(); fill('#3C3C45'); stroke('#000', 9); g.beginPath(); g.ellipse(0, 960, 168, 24, 0, 0, TAU); fill('#fff'); g.restore(); glowBall(CX + Math.sin(-a) * 1220 * -1, 700, 420, '#FFFFFF', 0.45);
  const m = mouth(CROOK, t), sweat = Math.sin(t * 38) * 3; g.save(); guy(560 + sweat, 1170, { im: OLDBW(), ...BW, w: 480, h: 597, r: 0.02 + Math.sin(t * 2.6) * 0.02, f: { lid: m ? 0.02 : 0.2, bags: 1, mood: -1, mouth: m, look: hot ? [-0.6, 0.6] : [-0.7, 0.1], brow: m ? 1.2 : 0.7, skin: '#B9B7B0' } }); g.restore();
  for (let i = 0; i < 7; i++) { const p = 1.1 + hash(i) * 0.6, k = ((t + hash(i + 4) * 4) % p) / p, x = 350 + hash(i + 7) * 420, y = 920 + hash(i + 2) * 200 + k * k * 330; at(x, y, { s: 0.75 * Math.min(1, (1 - k) * 5) }, () => { g.beginPath(); g.moveTo(0, -34); g.bezierCurveTo(30, 6, 20, 36, 0, 36); g.bezierCurveTo(-20, 36, -30, 6, 0, -34); fill('#fff'); stroke(INK, 7); }); }
  g.fillStyle = '#1A1A20'; g.fillRect(-100, 1450, W + 200, 600); g.beginPath(); g.ellipse(560, 1520, 480, 60, 0, 0, TAU); fill('rgba(255,255,255,.35)'); g.fillStyle = '#4A4A53'; g.fillRect(-100, 1446, W + 200, 12); glove(400, 1470 + sweat, -1.2, 1, -1); glove(740, 1470 - sweat, 1.2, 1, 1); g.restore();
  // the detective's back, close to the lens
  const lean = MOVE(prog(lt, 0, 0.5)) * 30 + (hot ? 24 : 0); at(150 + lean * 0.4, 1580 - lean, { s: 1.35, r: 0.05 }, () => { g.beginPath(); g.moveTo(-420, 640); g.bezierCurveTo(-400, 220, -260, 130, -130, 110); g.lineTo(-110, 20); g.lineTo(110, 20); g.lineTo(130, 110); g.bezierCurveTo(260, 130, 400, 220, 420, 640); g.closePath(); fill('#050508'); g.beginPath(); g.moveTo(130, 110); g.bezierCurveTo(260, 130, 380, 210, 412, 560); stroke('rgba(255,255,255,.7)', 8); g.beginPath(); g.ellipse(0, -20, 112, 120, 0, 0, TAU); fill('#050508'); hatShape(0, -70, 0.98, '#050508', 'rgba(255,255,255,.75)'); });
  title(hot ? L.pal : t < L.run[0][1] - 0.12 ? L.where : L.run, t, 260, hot ? 220 : 210);
}

// ---------- she walks in ----------
function dame(x, y, s, t, o = {}) {   // feet at x,y, about 1000 tall
  at(x, y, { s, r: o.r || 0 }, () => { const R = o.c || RED, D = '#8E0A1B', SK = '#F6D9C6', hip = Math.sin(t * 2.2) * 6;
    // hair, neck, shoulders
    g.beginPath(); g.moveTo(-86, -830); g.bezierCurveTo(-130, -720, -120, -660, -70, -640); g.lineTo(60, -640); g.bezierCurveTo(130, -670, 120, -760, 80, -840); g.closePath(); fill('#1A0D12'); g.fillStyle = SK; g.fillRect(-26, -730, 52, 80);
    const gown = () => { g.beginPath(); g.moveTo(-112, -640); g.bezierCurveTo(-70, -664, 70, -664, 112, -640); g.bezierCurveTo(110, -560, 84, -500, 62, -452); g.bezierCurveTo(96, -400, 128, -340, 122 + hip, -270); g.bezierCurveTo(112, -160, 84, -90, 150, 0); g.quadraticCurveTo(20, 26, -120, 0); g.bezierCurveTo(-80, -90, -116, -160, -124 + hip, -270); g.bezierCurveTo(-130, -340, -96, -400, -62, -452); g.bezierCurveTo(-84, -500, -110, -560, -112, -640); g.closePath(); };
    gown(); fill(R); g.save(); gown(); g.clip(); g.fillStyle = D; g.beginPath(); g.moveTo(-160, -700); g.bezierCurveTo(-40, -560, -70, -480, -34, -420); g.bezierCurveTo(-90, -260, -30, -120, -60, 40); g.lineTo(-240, 40); g.closePath(); g.fill(); g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = 9; g.beginPath(); g.moveTo(88, -560); g.quadraticCurveTo(40, -470, 84, -380); g.quadraticCurveTo(112, -320, 98, -230); g.stroke(); g.restore();
    // arms in long gloves
    hose([[104, -620], [250, -520], [112, -380]], 44, SK); hose([[176, -520], [240, -470], [108, -376]], 48, INK); hose([[-104, -620], [-200, -560], [-190, -430]], 44, SK); hose([[-168, -560], [-206, -500], [-186, -380]], 48, INK); circle(-186, -372, 30); fill(INK);
    // face under the hat
    at(0, -790, { r: 0.05 }, () => { g.beginPath(); g.moveTo(-66, -60); g.bezierCurveTo(-70, 30, -34, 84, 0, 86); g.bezierCurveTo(34, 84, 70, 30, 66, -60); g.closePath(); fill(SK); g.save(); g.clip(); g.fillStyle = 'rgba(60,8,20,.62)'; g.beginPath(); g.moveTo(-90, -80); g.lineTo(90, -80); g.lineTo(90, 2); g.quadraticCurveTo(0, 30, -90, 2); g.fill(); g.restore(); const m = o.m || 0; g.beginPath(); g.ellipse(4, 50, 21, 9 + m * 9, 0, 0, TAU); fill(R); if (m) { g.beginPath(); g.ellipse(4, 50, 12, 5 * m + 1, 0, 0, TAU); fill('#4A0410'); } [-1, 1].forEach(d => { g.beginPath(); g.moveTo(d * 28 - 15, -6); g.quadraticCurveTo(d * 28, 5, d * 28 + 16, -8); stroke('#14060A', 6); }); });
    at(6, -838, { r: -0.16 }, () => { g.beginPath(); g.ellipse(0, 0, 208, 40, 0, 0, TAU); fill(R); g.beginPath(); g.ellipse(0, 10, 200, 28, 0, 0, Math.PI); fill(D); g.beginPath(); g.moveTo(-92, -6); g.bezierCurveTo(-94, -110, 94, -110, 92, -6); g.quadraticCurveTo(0, 22, -92, -6); fill(R); g.beginPath(); g.moveTo(-92, -22); g.quadraticCurveTo(0, 10, 92, -22); stroke(INK, 24); }); });
}
function sDoor(t) {
  const lt = t - S.door, open = OUT(prog(lt, 0.05, 0.7)), inn = OUT(prog(lt, 0.35, 1.3)); g.fillStyle = '#0C0C11'; g.fillRect(0, 0, W, H); const z = 1 + lt * 0.02; g.save(); g.translate(CX, 1500); g.scale(z, z); g.translate(-CX, -1500);
  g.fillStyle = grad(500, 1680, [[0, '#1C1C23'], [1, '#2D2D35']]); g.fillRect(-100, 500, W + 200, 1180); g.fillStyle = '#101015'; g.fillRect(-100, 1660, W + 200, 500);
  g.save(); g.globalCompositeOperation = 'screen'; g.beginPath(); g.moveTo(290, 1660); g.lineTo(790, 1660); g.lineTo(1100 * open + 540 * (1 - open), H + 80); g.lineTo(-60 * open + 540 * (1 - open), H + 80); g.closePath(); g.fillStyle = grad(1660, H, [[0, 'rgba(255,255,255,.75)'], [1, 'rgba(255,255,255,.12)']]); g.fill(); g.restore();
  g.fillStyle = '#4B4B54'; g.fillRect(250, 560, 580, 1104); g.fillStyle = grad(600, 1660, [[0, '#FFFFFF'], [1, '#BDBBB5']]); g.fillRect(290, 600, 500, 1062); glowBall(CX, 1100, 700, '#FFFFFF', 0.4 * open);
  g.save(); g.beginPath(); g.rect(290, 600, 500, 1300); g.clip(); g.restore(); if (inn > 0) dame(CX + (1 - inn) * 130, 1712 + (1 - inn) * -40, 0.98 * (0.9 + 0.1 * inn), t, { r: 0 });
  // the door itself, swinging out of the way
  const dw = 500 * (1 - open * 0.8); g.save(); g.translate(290, 600); g.transform(dw / 500, -0.1 * open, 0, 1, 0, 0); g.fillStyle = '#26262D'; g.fillRect(0, 0, 500, 1062); g.fillStyle = '#9A9892'; g.fillRect(60, 70, 380, 520); text('Click', 250, 280, 104, { f: 'Newsreader', w: 700, c: '#17171C' }); text('Homicide', 250, 380, 92, { f: 'Newsreader', w: 700, c: '#17171C' }); circle(450, 720, 20); fill('#D6D4CD'); g.strokeStyle = '#17171C'; g.lineWidth = 8; g.strokeRect(60, 660, 380, 330); g.restore();
  g.restore(); vignette(0.5); title(L.she, t, 270, 240);
}

// ---------- the desk: a winning ad, a logo, a product ----------
function deskTop(t) { g.fillStyle = grad(0, H, [[0, '#26262D'], [1, '#141419']]); g.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(0, 130 + i * 230); g.bezierCurveTo(300, 100 + i * 230, 700, 170 + i * 230, W, 120 + i * 230); stroke('rgba(0,0,0,.35)', 6); } blinds(-60, 620, 1200, 1300, 9, -190, '#FFFFFF', 0.12, 'screen'); }
function redHand(x, y, r) { at(x, y, { r }, () => { g.save(); g.scale(1.25, 1.25); hose([[20, 60], [90, 260], [170, 620]], 120, INK); hose([[70, 200], [110, 330], [185, 640]], 124, '#1C1218'); glove(0, 0, -0.5, 1.5, 1); g.restore(); }); }
function sDesk(t) {
  const now = t >= NEW, lt = t - S.desk, two = L.two[0][1], one = L.one[0][1], sh = !now && t > one ? (t > two ? 7 : 3) : 0, jx = Math.sin(t * 71) * sh, jy = Math.cos(t * 63) * sh; deskTop(t); if (now) { rays(CX, 1080, 20, 1800, t * 0.3, 'rgba(255,176,72,.34)'); glowBall(CX, 1080, 1000, '#FF9A3D', 0.75); }
  if (!now) {
    const into = IN(prog(t, NEW - 0.22, NEW)), slide = (t0, fx, fy, r, fn) => { const k = OUT(prog(t, t0 - 0.3, t0 + 0.25)); if (k <= 0) return; at(lerp(lerp(1500, fx, k), CX, into) + jx, lerp(lerp(fy + 260, fy, k), 1080, into) + jy, { r: r + (1 - k) * 0.5, s: 1 - into * 0.7 }, fn); };
    const a = L.take[1][1] - 0.1, b = L.logo[1][1], c = L.prod[1][1]; const sm = MOVE(prog(t, b - 0.5, b));
    slide(a, lerp(CX, 345, sm), lerp(1170, 960, sm), -0.05, () => { const q = lerp(1, 0.68, sm); g.scale(q, q); card(IMG.win, 800, 800, 18, 'rgba(0,0,0,.55)', 18, 16); });
    slide(b, 835, 940, 0.05, () => { circle(12, 16, 195); fill('rgba(0,0,0,.5)'); circle(0, 0, 195); fill(PAPER); sprite(IMG.shield, 0, 4, 240); }); slide(c, 560, 1490, -0.04, () => { circle(14, 18, 290); fill('rgba(0,0,0,.5)'); circle(0, 0, 290); fill(PAPER); sprite(IMG.shoe, 0, 6, 500); });
    [[a, CX + 270, 1560], [b, 920, 1100], [c, 790, 1700]].forEach(([q, x, y]) => { const k = OUT(prog(t, q - 0.3, q + 0.2)), o = IN(prog(t, q + 0.3, q + 0.62)); if (k > 0 && o < 1) redHand(lerp(1650, x, k) + o * 700, lerp(y + 420, y, k) + o * 500, -0.25); });
    if (t > one - 0.05) { const n = t < two - 0.05 ? L.one : L.two; title(n, t, 510, 480, { tilt: -0.08, max: 1000, c: '#FFFFFF' }); }
  } else { const k = spring(t - NEW, 2.2, 6); at(CX, 1120, { s: k, r: -0.03 + (1 - k) * 0.3 }, () => card(IMG.out, 700, 870, 22, 'rgba(0,0,0,.5)', 20, 18)); burst(t, NEW, 34, CX, 1080, 1900, 1.2, (i, x, y, r, s) => star(x, y, (24 + hash(i) * 40) * s, [GOLD, '#fff', RED][i % 3], r), 500, 3); }
  const c0 = L.count[0][1]; if (now) { typed('He never got to three.', 360, t, NEW + 0.3, { size: 58, d: 0.45 }); } else if (t < one - 0.15) title(t < L.logo[0][1] - 0.12 ? L.take : t < L.prod[0][1] - 0.12 ? L.logo : t < c0 - 0.12 ? L.prod : L.count, t, 330, 240); flash(t, NEW, 0.3);
}

// ---------- the detective, close ----------
function sWell(t) {
  const lt = t - S.well, wide = spring(lt - 0.1, 2.6, 8), m = mouth(DET, t); g.fillStyle = '#0B0B10'; g.fillRect(0, 0, W, H); blinds(0, 300, W, 1500, 11, -260, '#fff', 0.07, 'screen'); glowBall(CX, 1990, 1200, '#FF8A2B', 0.9);
  const z = 1.45 + lt * 0.04; at(CX, 1230, { s: z }, () => {
    g.beginPath(); g.moveTo(-400, 700); g.bezierCurveTo(-390, 330, -270, 240, -120, 190); g.lineTo(120, 190); g.bezierCurveTo(270, 240, 390, 330, 400, 700); g.closePath(); fill('#15151B'); g.beginPath(); g.moveTo(-110, 190); g.lineTo(0, 420); g.lineTo(110, 190); g.closePath(); fill('#D8D2C8'); poly([[-26, 262], [26, 262], [40, 480], [0, 540], [-40, 480]]); fill('#1D1D24'); [-1, 1].forEach(d => { poly([[d * 70, 120], [d * 170, 190], [d * 210, 330], [d * 60, 420], [d * 104, 236]]); fill('#22222A'); stroke('#08080C', 6); });
    g.beginPath(); g.moveTo(-132, -90); g.bezierCurveTo(-140, 30, -112, 130, -60, 176); g.quadraticCurveTo(0, 206, 60, 176); g.bezierCurveTo(112, 130, 140, 30, 132, -90); g.closePath(); g.fillStyle = grad(-90, 200, [[0, '#4A4A52'], [0.55, '#9B968F'], [1, '#FFC488']]); g.fill(); stroke('#08080C', 8);
    g.save(); g.clip(); g.fillStyle = 'rgba(8,8,12,.8)'; g.beginPath(); g.moveTo(-200, -120); g.lineTo(200, -120); g.lineTo(200, 6); g.quadraticCurveTo(0, 56, -200, 6); g.fill(); for (let i = 0; i < 70; i++) { const a = hash(i) * 230 - 115, b = 80 + hash(i + 9) * 110; g.fillStyle = 'rgba(20,20,26,.5)'; g.fillRect(a, b, 3, 5); } g.restore();
    g.beginPath(); g.moveTo(-6, 10); g.quadraticCurveTo(34, 76, 10, 90); g.quadraticCurveTo(-6, 98, -22, 88); stroke('#2A2A31', 8); [-1, 1].forEach(d => { const r = 24 + 20 * wide; g.beginPath(); g.ellipse(d * 54, -2, 24 + 8 * wide, Math.max(4, r * wide), 0, 0, TAU); fill('#fff'); circle(d * 54, 6, 9 + 3 * (1 - wide)); fill('#08080C'); });
    if (m) { g.beginPath(); g.ellipse(4, 138, 34, 6 + 20 * m, 0, 0, TAU); fill('#1A0E10'); stroke('#5A4A44', 6); } else { g.beginPath(); g.ellipse(4, 138, 16, 14, 0, 0, TAU); fill('#1A0E10'); stroke('#5A4A44', 6); }
    at(0, -84 - 46 * Math.max(0, knock(lt - 0.12, 1.2, 4)), { r: 0.04 * knock(lt - 0.12, 2, 5) }, () => hatShape(0, 0, 1.06, '#1B1B22', '#FF9A4A')); });
  scrim(0, 620, 'rgba(8,8,12,.85)', 'rgba(8,8,12,0)'); title(L.well, t, 340, 260);
}

// ---------- the click gets up ----------
function sAlive(t) {
  const lt = t - S.alive, w = L.breath[0][1], up = IO(prog(t, w + 0.35, w + 0.95)), b = 1 + 0.06 * Math.sin(lt * 9) * (1 - up), tap = w + 1.25, press = pulse(t, tap, 0.22); street(t, 1); tape(1700, 0.09 + up * 0.25, t, 40 + up * 500); tape(640, -0.07 - up * 0.22, t, -60 - up * 500);
  at(CX - 10, 1130, { s: 1.55, r: -1.05 }, () => chalk(1 - up * 0.65)); const f = OUT(prog(lt, 0.05, 0.5)); if (f > 0) at(CX - 10, lerp(1130, 1090, up) + press * 26, { s: 1.55 * b * (0.9 + 0.1 * f) * (1 - 0.06 * press), r: lerp(-1.05, 0, up) + 0.06 * Math.sin(lt * 9) * (1 - up) }, () => { g.save(); g.translate(16, 20); cursor(); fill('rgba(0,0,0,.45)'); g.restore(); cursor(); fill('#fff'); stroke(INK, 13); [[-16, -66, 40], [48, -58, 44], [106, -40, 40]].forEach(([x, y, d]) => { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + d + 30); stroke(INK, 10); }); at(20, 92, { s: 0.36 }, () => CAST.face(400, { lid: up > 0.6 ? 0 : 0.55, mood: up > 0.6 ? 1 : 0.1, mouth: up > 0.6 ? 0.6 : 0.1, look: [0, -0.5], skin: '#E8E4DC' })); });
  [0, 0.12].forEach(d => ring(CX - 88, 730, prog(t, tap + 0.1 + d, tap + 0.6 + d), 30, 330, d ? RED : '#fff', 26)); splashes(t, 20, 200, 1800, 0.3); title(L.breath, t, 360, 240);
}

// ---------- the city that never sleeps ----------
function sNight(t) {
  const lt = t - S.night, d = S.end - S.night, a = IO(prog(t, L.hund[0][1] - 0.15, L.under[3][1] + 0.7)), town = t > L.town[0][1] - 0.15, z = lerp(1.5, 1, MOVE(prog(lt, 0, d * 0.75)));
  g.save(); g.translate(CX, 1300); g.scale(z, z); g.translate(-CX, -1300); sky(t, { col: [[0, '#0B1230'], [0.55, `rgb(${Math.round(40 + a * 120)},${Math.round(36 + a * 30)},${Math.round(80 + a * 20)})`], [1, `rgb(${Math.round(90 + a * 165)},${Math.round(80 + a * 60)},${Math.round(100 - a * 20)})`]] }); FAR.forEach(b => block([b[0], b[1] - 60, b[2], 4, b[4], b[5]], t, { base: 1960, lit: 0.1, ads: a })); g.fillStyle = `rgba(20,16,40,${0.28 * (1 - a * 0.7)})`; g.fillRect(-300, 0, W + 600, H); NEAR.forEach(b => block([b[0], b[1] - 40, b[2], 3, b[4], b[5]], t, { base: 1960, lit: 0.12, ads: a })); glowBall(CX, 1500, 900, '#FFB054', 0.4 * a); g.restore();
  // the two of them at the window
  g.fillStyle = '#08070C'; g.fillRect(0, 0, 34, H); g.fillRect(W - 34, 0, 34, H); g.fillRect(0, 1790, W, 130); tail(330, 1960, 0.86, { edge: a > 0.4 ? '#FFB35C' : 'rgba(255,255,255,.7)' }); back(730, 1960, 0.82, t);
  scrim(0, 760, 'rgba(8,7,16,.8)', 'rgba(8,7,16,0)'); title(town ? L.town : t < L.under[0][1] - 0.12 ? L.hund : L.under, t, 270, town ? 190 : 230, { styles: town ? null : [{}, { c: GOLD }] });
}
function back(x, y, s, t) {   // her, from behind
  at(x, y, { s }, () => { const D = '#8E0A1B'; g.beginPath(); g.moveTo(-110, -640); g.bezierCurveTo(-60, -610, 60, -610, 110, -640); g.bezierCurveTo(108, -560, 84, -500, 62, -452); g.bezierCurveTo(100, -400, 134, -330, 126, -250); g.lineTo(150, 0); g.lineTo(-150, 0); g.lineTo(-126, -250); g.bezierCurveTo(-134, -330, -100, -400, -62, -452); g.bezierCurveTo(-84, -500, -108, -560, -110, -640); g.closePath(); fill(RED); g.save(); g.clip(); g.fillStyle = D; g.fillRect(-200, -700, 150, 720); g.restore(); g.fillStyle = '#F0CDB8'; g.beginPath(); g.moveTo(-110, -642); g.bezierCurveTo(-60, -664, -40, -670, -26, -700); g.lineTo(26, -700); g.bezierCurveTo(40, -670, 60, -664, 110, -642); g.quadraticCurveTo(0, -540, -110, -642); g.fill(); hose([[104, -630], [170, -520], [150, -380]], 44, '#F0CDB8'); hose([[158, -540], [178, -470], [148, -340]], 48, INK); hose([[-104, -630], [-170, -520], [-150, -380]], 44, '#F0CDB8'); hose([[-158, -540], [-178, -470], [-148, -340]], 48, INK); g.beginPath(); g.moveTo(-84, -840); g.bezierCurveTo(-120, -700, -100, -640, 0, -636); g.bezierCurveTo(100, -640, 120, -700, 84, -840); g.closePath(); fill('#1A0D12'); at(0, -838, { r: 0.12 }, () => { g.beginPath(); g.moveTo(-92, -6); g.bezierCurveTo(-94, -110, 94, -110, 92, -6); fill(RED); g.beginPath(); g.moveTo(-92, -22); g.quadraticCurveTo(0, 0, 92, -22); stroke(INK, 24); g.beginPath(); g.ellipse(0, 6, 208, 38, 0, 0, TAU); fill(RED); g.beginPath(); g.ellipse(0, 0, 200, 26, 0, Math.PI, TAU); fill('#F0344A'); }); });
}
function sEnd(t) { const lt = t - S.end; g.fillStyle = '#120D14'; g.fillRect(0, 0, W, H); glowBall(CX, 700, 1000, '#7A1630', 0.55); blinds(-40, 120, W + 80, 1700, 12, -260, '#FF8A4A', 0.13, 'screen'); FILM.endCard({ t: lt, line: 'Case closed.', c: PAPER, accent: GOLD, sub: '#D9CFD2', y: -170, shade: '#000' }); FILM.fan(lt, 0.7, ['a8', 'a4', 'out', 'a6', 'a1'], 1800, 340); }

function render(t) {
  const bw = t < S.door; if (t < S.scene) sCity(t); else if (t < S.crowd) sScene(t); else if (t < S.lineup) sCrowd(t); else if (t < S.room) sLineup(t); else if (t < S.door) sRoom(t); else if (t < S.desk) sDoor(t); else if (t < S.well) sDesk(t); else if (t < S.alive) sWell(t); else if (t < S.night) sAlive(t); else if (t < S.end) sNight(t); else sEnd(t);
  if (bw) { g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, W, H); g.restore(); }
  if (t < S.end) { vignette(bw ? 0.45 : 0.3); dirt(t, bw ? 0.55 : 0.3); } grain(t, bw ? 0.26 : 0.15);
}
TOON.start(TOTAL, render, { win: '/ads/assets/win-shoe.webp' });
