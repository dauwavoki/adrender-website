// There has got to be a better way: a late-night shopping channel sells the end of making ads by hand. Phone only, 1080x1920.
// black and white struggle -> colour -> into the blender: a winning ad, a logo, a product -> her shoe -> but wait -> hundreds -> how much would you pay -> side effects -> end card.
const { g, W, H, TAU, IMG, clamp01, lerp, prog, OUT, MOVE, IO, IN, BACK, spring, knock, hash, pulse, rr, circle, fill, stroke, poly, at, card, sprite, star, rays, measure, fit, text, pop, burst, ring, pill, once, mk, grad, scrim, vignette, grain, said, glowBall, hose, glove, gray, dirt, mouth } = CAST;
const CX = W / 2, INK = '#1B1030', SUN = '#FFD91F', HOT = '#F5268C', SKY = '#1FC3F2', DEEP = '#2A1A8F', SKIN = '#F2BE97', SKIN2 = '#C98A5E';
//CUE
const L = {
  has: [["Has", 0.4], ["this", 0.7], ["ever", 1.08], ["/", 0], ["happened", 1.38], ["to", 1.68], ["you?", 1.83]],
  one: [["One", 3.57], ["little", 3.8], ["ad.", 4.17], ["/", 0], ["By", 4.7], ["hand.", 5.0]],
  way: [["There", 6.97], ["has", 7.2], ["got", 7.57], ["to", 7.95], ["/", 0], ["be", 8.1], ["a", 8.25], ["better", 8.48], ["way.", 8.7]],
  its: [["AdRender", 11.68]],
  drop: [["A", 13.44], ["winning", 13.67], ["ad.", 14.05]],
  logo: [["Your", 14.88], ["logo.", 15.15]],
  prod: [["Your", 15.96], ["product.", 16.11]],
  sec: [["In", 17.19], ["seconds.", 17.38]],
  yours: [["It’s", 18.77], ["yours.", 19.07]],
  shoe: [["That’s", 20.09], ["my", 20.4], ["shoe.", 20.59]],
  wait: [["But", 21.71], ["wait.", 21.8]],
  more: [["There’s", 22.41], ["more.", 22.71]],
  hund: [["Hundreds", 23.97], ["of", 24.35], ["ads.", 24.5]],
  under: [["In", 24.94], ["under", 25.24], ["10", 25.5], ["minutes.", 25.69]],
  pay: [["How", 27.57], ["much", 27.69], ["would", 27.85], ["/", 0], ["you", 28.0], ["pay?", 28.15]],
  thou: [["$1,000?", 29.03]],
  put: [["Put", 30.45], ["that", 30.6], ["away.", 30.82]],
  free: [["Free", 31.96], ["to", 32.14], ["start.", 32.29]],
  side: [["Free", 34.34], ["evenings.", 34.49]],
  lunch: [["Long", 34.92], ["lunches.", 35.15]],
  names: [["Your", 36.04], ["children’s", 36.23], ["names.", 36.64]],
  thanks: [["Thanks,", 37.53], ["AdRender.", 37.93]],
};
const S = { mess: 0, tape: 2.79, fed: 5.88, now: 9.68, mix: 12.71, yours: 18.62, jess: 19.92, wait: 21.33, pour: 23.35, pay: 26.88, free: 30.21, side: 33.35, lunch: 34.85, names: 35.43, thanks: 37.3, end: 39.08 };
const DING = 18.65;
const TOTAL = 45.0;
// the voices: [take, from, to (seconds in the take), when it plays], played 1.06x
const RATE = 1.06;
const VO = [["shop-host", 0.04, 2.2, 0.35], ["shop-host", 2.22, 5.13, 2.94], ["shop-jess", 0.05, 0.78, 6.03], ["shop-jess", 0.83, 3.4, 6.92], ["shop-host", 5.14, 6.48, 9.8], ["shop-host", 6.44, 7.9, 11.18], ["shop-host", 7.92, 9.53, 12.91], ["shop-host", 9.52, 10.54, 14.57], ["shop-host", 10.52, 11.52, 15.69], ["shop-host", 11.48, 12.64, 16.88], ["shop-host", 12.6, 13.73, 18.72], ["shop-jess", 3.9, 5.0, 20.04], ["shop-host", 13.72, 14.48, 21.53], ["shop-host", 14.44, 15.4, 22.36], ["shop-host", 15.32, 16.72, 23.47], ["shop-host", 16.68, 18.42, 24.89], ["shop-host", 18.24, 19.92, 27.08], ["shop-host", 19.88, 21.16, 28.87], ["shop-host", 21.4, 22.56, 30.33], ["shop-host", 22.52, 24.14, 31.57], ["shop-host", 24.0, 25.44, 33.5], ["shop-host", 25.4, 26.0, 34.88], ["shop-host", 25.96, 27.68, 35.46], ["shop-jess", 5.45, 6.98, 37.48], ["shop-host", 27.6, 28.68, 39.38], ["shop-host", 28.7, 30.64, 40.6], ["shop-host", 30.56, 31.69, 42.67]];
// when each voice is talking
const TALK = {"shop-host": [[0.35, 2.39], [2.94, 5.68], [9.8, 11.06], [11.18, 12.56], [12.91, 14.42], [14.57, 15.54], [15.69, 16.63], [16.88, 17.97], [18.72, 19.79], [21.53, 22.24], [22.36, 23.27], [23.47, 24.79], [24.89, 26.53], [27.08, 28.67], [28.87, 30.08], [30.33, 31.42], [31.57, 33.1], [33.5, 34.86], [34.88, 35.44], [35.46, 37.08], [39.38, 40.4], [40.6, 42.42], [42.67, 43.74]], "shop-jess": [[6.03, 6.72], [6.92, 9.35], [20.04, 21.08], [37.48, 38.93]]};
//END
const FX_LEVEL = 0.42;   // how loud the sound effects are under the voices (film_mix.py)
const HOST = TALK['shop-host'], JESS = TALK['shop-jess'];
const TT = { f: 'Titan', w: 400, ls: -0.01, c: SUN, max: 940, lh: 1.02, sp: 1.45 };
// big rubbery shop-window letters: a dark block behind, an outline, then the colour
function title(list, t, y, size, o = {}) { const s = { ...TT, ...o }, lines = 1 + list.filter(w => w[0] === '/').length; g.save(); g.translate(CX, y); g.rotate(o.tilt ?? -0.035); g.translate(-CX, -y); for (const [dx, dy, c, sw] of [[9, 12, o.back || DEEP, 34], [0, 0, o.line || '#FFFFFF', 0]]) if (sw) said(list, CX + dx, y + dy, size, t, { ...s, c, sc: c, sw, styles: null }); said(list, CX, y, size, t, { ...s, sc: o.line || INK, sw: 22 }); said(list, CX, y, size, t, s); g.restore(); }
const mono = () => { g.save(); g.globalCompositeOperation = 'saturation'; g.fillStyle = '#808080'; g.fillRect(0, 0, W, H); g.restore(); };
function studio(t, a = '#3B1FB5', b = '#8F2BD6', c = 'rgba(255,255,255,.1)') { g.fillStyle = grad(0, H, [[0, a], [1, b]]); g.fillRect(0, 0, W, H); rays(CX, 1080, 18, 1900, t * 0.16, c); }
function boom_(x, y, r, c, t, n = 16, inner = 0.82, line = INK) { star(x + 12, y + 14, r, INK, t, n, inner); star(x, y, r, line, t, n, inner); star(x, y, r - 14, c, t, n, inner); }
// the bar along the bottom of the screen, always selling
function ticker(t, y = 1800) { g.fillStyle = '#C3102F'; g.fillRect(0, y, W, 120); g.fillStyle = SUN; g.fillRect(0, y, W, 8); const s = 'Free to start   ★   No credit card needed   ★   adrender.app   ★   ', w = measure(s, 50, { w: 800 }), o = (t * 190) % w; for (let i = 0; i < 4; i++) text(s, i * w - o, y + 80, 50, { a: 'left', w: 800, c: '#fff' }); }
function bug(t) { rr(54, 60, 250, 86, 18); fill('#fff'); rr(54, 60, 92, 86, 18); fill(HOT); text('48', 100, 121, 54, { w: 900, c: '#fff' }); text('Shop', 222, 120, 50, { w: 900, c: INK }); if (t % 1.2 < 0.8) { circle(884, 103, 14); fill('#FF2D3D'); } text('Live', 912, 120, 46, { a: 'left', w: 800, c: '#fff', ls: -0.02 }); }

// ---------- the people ----------
// the customer: head centre at 0,0. o: mess 0..1, m mouth, look, brow -1 worried..1 up, lid, shirt, tilt, happy, stuck (logo on the forehead)
function lady(x, y, s, t, o = {}) {
  at(x, y, { s, r: o.tilt || 0 }, () => { const ms = o.mess ?? 0, [H1, H2] = o.hair || ['#6B3218', '#8E4726'], m = o.m || 0;
    // hair behind
    g.beginPath(); for (let i = 0; i <= 26; i++) { const a = Math.PI * 0.86 + (i / 26) * Math.PI * 1.28, r = 232 + (ms ? (i % 2 ? 58 : -8) * ms * (0.6 + hash(i) * 0.8) + Math.sin(t * 9 + i) * 5 * ms : Math.sin(i * 0.9) * 6), px = Math.cos(a) * r * 0.98, py = Math.sin(a) * r * 1.02 - 10; i ? g.lineTo(px, py) : g.moveTo(px, py); } if (!ms) { g.bezierCurveTo(250, 170, 230, 250, 160, 258); g.lineTo(-160, 258); g.bezierCurveTo(-230, 250, -250, 170, -226, 70); } g.closePath(); fill(H1); stroke(INK, 11);
    // body
    g.beginPath(); g.moveTo(-330, 640); g.bezierCurveTo(-330, 360, -230, 282, -76, 262); g.lineTo(76, 262); g.bezierCurveTo(230, 282, 330, 360, 330, 640); g.closePath(); fill(o.shirt || '#19B5A5'); stroke(INK, 12); g.beginPath(); g.moveTo(-76, 262); g.quadraticCurveTo(0, 350, 76, 262); g.lineTo(56, 150); g.lineTo(-56, 150); g.closePath(); fill(SKIN); stroke(INK, 10);
    // face
    g.beginPath(); g.moveTo(-150, -50); g.bezierCurveTo(-158, 110, -96, 206, 0, 210); g.bezierCurveTo(96, 206, 158, 110, 150, -50); g.bezierCurveTo(130, -190, -130, -190, -150, -50); g.closePath(); fill(SKIN); stroke(INK, 11);
    [-1, 1].forEach(d => { g.beginPath(); g.ellipse(d * 104, 78, 30, 20, 0, 0, TAU); fill('rgba(240,90,90,.35)'); });
    const lk = o.look || [0, 0], lid = (t % 2.9 < 0.12 && !o.wide) ? 1 : o.lid || 0, R = o.wide ? 50 : 42; [-1, 1].forEach(d => { if (lid >= 1) { g.beginPath(); g.moveTo(d * 62 - 38, 0); g.quadraticCurveTo(d * 62, 34, d * 62 + 38, 0); stroke(INK, 12); return; } circle(d * 62, 6, R); fill('#fff'); if (lid < 1) { circle(d * 62 + lk[0] * 18, 6 + lk[1] * 18, o.wide ? 15 : 20); fill(INK); circle(d * 62 + lk[0] * 18 - 6, lk[1] * 18 - 2, 6); fill('#fff'); } if (lid) { g.save(); circle(d * 62, 6, R); g.clip(); g.fillStyle = '#DFA47C'; g.fillRect(d * 62 - 60, -60, 120, 24 + 100 * lid); g.restore(); } circle(d * 62, 6, R); stroke(INK, 10); const b = o.brow ?? 0; g.beginPath(); g.moveTo(d * 100, -66 - Math.max(0, b) * 22 + (b < 0 ? 12 : 0)); g.quadraticCurveTo(d * 62, -84 - Math.max(0, b) * 26, d * 26, -66 - Math.max(0, b) * 22 - (b < 0 ? 26 : 0)); stroke(H1, 15); });
    g.beginPath(); g.moveTo(2, 36); g.quadraticCurveTo(24, 74, -4, 80); stroke('#B8744B', 10);
    if (m) { g.beginPath(); g.ellipse(0, 134, o.happy ? 66 : 50, 14 + 44 * m, 0, 0, TAU); fill('#6E1530'); g.save(); g.clip(); g.fillStyle = '#fff'; g.fillRect(-80, 134 - 14 - 44 * m, 160, 24); g.beginPath(); g.ellipse(0, 134 + 44 * m, 40, 26, 0, 0, TAU); fill('#F0627A'); g.restore(); stroke(INK, 10); }
    else if (o.happy) { g.beginPath(); g.moveTo(-72, 112); g.quadraticCurveTo(0, 128, 72, 112); g.quadraticCurveTo(50, 186, 0, 186); g.quadraticCurveTo(-50, 186, -72, 112); g.closePath(); fill('#fff'); stroke(INK, 10); } else { g.beginPath(); g.moveTo(-44, 148); g.quadraticCurveTo(0, 118, 46, 152); stroke(INK, 11); }
    // fringe
    g.beginPath(); g.moveTo(-166, -20); g.bezierCurveTo(-180, -190, -60, -236, 20, -226); g.bezierCurveTo(130, -226, 184, -130, 166, -10); g.bezierCurveTo(140, -80, 100, -120, 40, -132); g.bezierCurveTo(-30, -110, -120, -120, -166, -20); g.closePath(); fill(H2); stroke(INK, 11);
    if (ms) for (let i = 0; i < 6; i++) { const a = -2.5 + i * 0.36; g.beginPath(); g.moveTo(Math.cos(a) * 200, Math.sin(a) * 205); g.quadraticCurveTo(Math.cos(a) * 300, Math.sin(a) * 270 + Math.sin(t * 8 + i) * 14, Math.cos(a + 0.18) * 330, Math.sin(a + 0.1) * 330); stroke(INK, 9); }
    if (o.stuck) at(-10, -110, { r: -0.18, s: o.stuck }, () => { rr(-66, -74, 132, 148, 10); fill('#fff'); stroke(INK, 8); sprite(IMG.shield, 0, 2, 96); });
  });
}
// the host. o: m mouth, arms, tilt
function host(x, y, s, t, o = {}) {
  at(x, y, { s, r: (o.tilt || 0) + Math.sin(t * 5) * 0.02 }, () => { const m = o.m || 0;
    g.beginPath(); g.moveTo(-370, 760); g.bezierCurveTo(-370, 400, -290, 300, -90, 270); g.lineTo(90, 270); g.bezierCurveTo(290, 300, 370, 400, 370, 760); g.closePath(); fill('#0FB7A8'); stroke(INK, 12); poly([[-92, 268], [0, 470], [92, 268]]); fill('#fff'); stroke(INK, 9); [-1, 1].forEach(d => { poly([[d * 92, 262], [d * 190, 320], [d * 150, 440], [d * 176, 470], [d * 20, 700], [d * 6, 520]]); fill('#0B8E8A'); stroke(INK, 9); });
    at(0, 330, {}, () => { poly([[0, 0], [-76, -44], [-76, 44]]); fill(HOT); stroke(INK, 9); poly([[0, 0], [76, -44], [76, 44]]); fill(HOT); stroke(INK, 9); circle(0, 0, 22); fill(HOT); stroke(INK, 9); });
    rr(-66, 170, 132, 116, 30); fill(SKIN2); stroke(INK, 10);
    [-1, 1].forEach(d => { circle(d * 176, 10, 36); fill('#E0A376'); stroke(INK, 10); });
    g.beginPath(); g.moveTo(-172, -70); g.lineTo(-166, 90); g.quadraticCurveTo(-150, 200, -70, 230); g.lineTo(70, 230); g.quadraticCurveTo(150, 200, 166, 90); g.lineTo(172, -70); g.bezierCurveTo(140, -190, -140, -190, -172, -70); g.closePath(); fill('#E9AE80'); stroke(INK, 12);
    // the hair: a wave you could surf
    g.beginPath(); g.moveTo(-186, -30); g.bezierCurveTo(-220, -170, -180, -260, -90, -270); g.bezierCurveTo(-60, -350, 90, -370, 170, -310); g.bezierCurveTo(230, -262, 210, -210, 182, -196); g.bezierCurveTo(206, -140, 200, -80, 186, -26); g.bezierCurveTo(170, -90, 150, -120, 100, -132); g.bezierCurveTo(10, -120, -90, -150, -130, -110); g.bezierCurveTo(-160, -90, -176, -60, -186, -30); g.closePath(); fill('#F4B93A'); stroke(INK, 12); g.beginPath(); g.moveTo(-70, -250); g.bezierCurveTo(-10, -320, 100, -320, 150, -270); g.moveTo(-90, -210); g.bezierCurveTo(0, -260, 90, -250, 160, -216); stroke('#FFE08A', 13);
    const wink = o.wink; [-1, 1].forEach(d => { if (wink && d > 0) { g.beginPath(); g.moveTo(34, 2); g.quadraticCurveTo(66, -22, 100, 4); stroke(INK, 13); } else { circle(d * 66, -4, 40); fill('#fff'); circle(d * 66 + (o.look || 0) * 12, -2, 20); fill('#1F6FD0'); circle(d * 66 + (o.look || 0) * 12, -2, 11); fill(INK); circle(d * 66 - 8, -12, 7); fill('#fff'); circle(d * 66, -4, 40); stroke(INK, 10); } g.beginPath(); g.moveTo(d * 108, -66 - (o.brow ?? 1) * 10); g.quadraticCurveTo(d * 66, -96 - (o.brow ?? 1) * 24, d * 26, -66 - (o.brow ?? 1) * 6); stroke('#C98414', 17); });
    g.beginPath(); g.moveTo(0, 24); g.quadraticCurveTo(34, 64, 0, 74); stroke('#A9683F', 11);
    // the grin
    const op = 26 + 62 * m; g.beginPath(); g.moveTo(-108, 100); g.quadraticCurveTo(0, 124, 108, 100); g.bezierCurveTo(100, 130 + op, 50, 140 + op, 0, 140 + op); g.bezierCurveTo(-50, 140 + op, -100, 130 + op, -108, 100); g.closePath(); fill('#5E1028'); g.save(); g.clip(); g.fillStyle = '#fff'; g.fillRect(-120, 90, 240, 58); if (!m) g.fillRect(-120, 90, 240, 120); g.beginPath(); g.ellipse(0, 150 + op, 60, 34, 0, 0, TAU); if (m > 0.3) fill('#F0627A'); g.strokeStyle = 'rgba(27,16,48,.35)'; g.lineWidth = 4; for (let i = -4; i < 5; i++) { g.beginPath(); g.moveTo(i * 26, 96); g.lineTo(i * 25, 150); g.stroke(); } g.restore(); stroke(INK, 11); });
  const gk = (t * 0.6) % 1; if (o.gleam !== 0 && gk < 0.35) star(x + 78 * s, y + 116 * s, 70 * s * Math.sin(Math.PI * gk / 0.35), '#fff', gk * 2);
}
const sleeve = (p, w, c) => hose(p, w, c, INK);

// ---------- black and white: by hand ----------
function kitchen(t) { g.fillStyle = '#CFC9BE'; g.fillRect(0, 0, W, H); for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? '#C3BCB0' : '#D6D1C7'; g.fillRect(i * 100 - 30, 0, 50, 1450); } rr(690, 640, 300, 330, 10); fill('#9FB3C4'); stroke('#7A7468', 22); g.fillStyle = '#7A7468'; g.fillRect(832, 640, 14, 330); g.fillRect(690, 800, 300, 14); circle(210, 760, 104); fill('#F4F0E6'); stroke('#5B554B', 16); for (const [a, l] of [[t * 5, 74], [t * 0.7, 48]]) { g.beginPath(); g.moveTo(210, 760); g.lineTo(210 + Math.sin(a) * l, 760 - Math.cos(a) * l); stroke(INK, 11); } }
function desk(y = 1470) { g.fillStyle = '#8A6A4C'; g.fillRect(0, y, W, H - y); g.fillStyle = '#6E5138'; g.fillRect(0, y, W, 18); for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(0, y + 80 + i * 80); g.bezierCurveTo(300, y + 60 + i * 80, 700, y + 110 + i * 80, W, y + 76 + i * 80); stroke('rgba(60,35,20,.25)', 6); } }
const ball = (x, y, r, a) => at(x, y, { r: a, s: r / 60 }, () => { g.beginPath(); for (let i = 0; i < 11; i++) { const q = i / 11 * TAU, d = 60 * (0.78 + 0.3 * hash(i * 3 + r)); i ? g.lineTo(Math.cos(q) * d, Math.sin(q) * d) : g.moveTo(Math.cos(q) * d, Math.sin(q) * d); } g.closePath(); fill('#F7F4EC'); stroke(INK, 8); g.beginPath(); g.moveTo(-26, -14); g.lineTo(2, 4); g.lineTo(-10, 28); g.moveTo(14, -30); g.lineTo(24, 0); stroke('#8C877C', 6); });
function scissors(x, y, r, s, o) { at(x, y, { r, s }, () => { [-1, 1].forEach(d => { g.save(); g.rotate(d * o); g.beginPath(); g.moveTo(-9, 10); g.lineTo(0, -170); g.lineTo(11, 10); g.closePath(); fill('#E3E6EC'); stroke(INK, 8); g.beginPath(); g.ellipse(d * -16, 62, 34, 46, 0, 0, TAU); stroke(INK, 34); stroke('#E8452F', 18); g.restore(); }); circle(0, 4, 10); fill(INK); }); }
// the ad she is trying to make: every letter falls off
function sheet(t, t0) {
  rr(-300 + 14, -370 + 16, 600, 740, 8); fill('rgba(20,10,30,.35)'); rr(-300, -370, 600, 740, 8); fill('#FFFDF6'); stroke(INK, 11); at(14, 150, { r: 0.16 }, () => { g.save(); rr(-190, -140, 380, 280, 4); g.clip(); g.fillStyle = '#B9B4A8'; g.fillRect(-190, -140, 380, 280); g.restore(); sprite(IMG.shoe, 0, 0, 380); rr(-190, -140, 380, 280, 4); stroke(INK, 7); rr(-230, -160, 110, 44, 3); fill('rgba(240,225,150,.85)'); rr(120, 110, 110, 44, 3); fill('rgba(240,225,150,.85)'); });
  [...'New shoes'].forEach((c, i) => { const x = -244 + i * 61, a = (hash(i) - 0.5) * 0.5, d = t - t0 - 0.35 - hash(i + 3) * 1.6, y = -210 + (hash(i + 9) - 0.5) * 40 + (d > 0 ? d * d * 1700 : 0); if (c !== ' ' && y < 900) text2(c, x, y, a + (d > 0 ? d * 4 * (hash(i) - 0.5) : 0), i); });
}
const text2 = (c, x, y, r, i) => at(x, y, { r }, () => { text(c, 0, 0, 128, [{ f: 'Titan', w: 400, c: INK }, { f: 'Newsreader', w: 600, c: '#C3102F' }, { w: 900, c: INK }, { f: 'Dafoe', w: 400, c: '#2A5FD0' }][i % 4]); });
function sMess(t) {
  const lt = t, z = 1.02 + lt * 0.02, sh = Math.sin(t * 17) * 6; g.save(); g.translate(CX, 1200); g.scale(z, z); g.translate(-CX, -1200); kitchen(t); lady(CX, 940 + sh * 0.5, 0.98, t, { mess: 0.6, brow: -1, look: [Math.sin(t * 3) * 0.4, 0.9], tilt: 0.05 * Math.sin(t * 7) }); desk(1560);
  at(CX, 1500 + sh, { r: 0.05 * Math.sin(t * 6), s: 0.92 }, () => sheet(t, 0.35)); glove(CX - 292, 1380 + sh, -0.3, 1.25, -1); glove(CX + 292, 1400 - sh, 0.3, 1.25, 1); scissors(110, 1500, 0.7, 1.1, 0.16 + 0.14 * Math.abs(Math.sin(t * 9))); for (let i = 0; i < 6; i++) ball(60 + hash(i) * 960, 1830 - hash(i + 4) * 50, 58, i); g.restore();
}
function tapeStrip(a, b, w = 54) { const an = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]); at(a[0], a[1], { r: an }, () => { g.beginPath(); g.moveTo(0, -w / 2); for (let i = 0; i <= 5; i++) g.lineTo(L + (i % 2 ? 12 : 0), -w / 2 + i * w / 5); g.lineTo(0, w / 2); g.closePath(); fill('rgba(250,232,170,.88)'); stroke('rgba(90,70,30,.7)', 5); }); }
function sTape(t) {   // the tape wins
  const lt = t - S.tape, n = Math.min(9, Math.floor(lt * 4.2) + 1), sh = Math.sin(t * 23) * 7; kitchen(t); g.save(); g.translate(CX + sh, 1130); g.rotate(Math.sin(t * 11) * 0.03); g.translate(-CX, -1130); lady(CX, 1040, 1.22, t, { mess: 0.9, brow: -1, wide: 1, look: [Math.sin(t * 9), 0.2], m: 0, stuck: spring(lt - 0.5, 2.4, 8) });
  const T2 = [[[230, 930], [860, 1090]], [[250, 1230], [840, 1010]], [[200, 1500], [900, 1420]], [[330, 780], [420, 1330]], [[180, 1650], [880, 1720]], [[760, 820], [690, 1390]], [[240, 1390], [860, 1600]], [[220, 1100], [610, 1240]], [[300, 1770], [800, 1500]]]; for (let i = 0; i < n; i++) { const k = OUT(prog(lt, i / 4.2, i / 4.2 + 0.18)), [a, b] = T2[i]; if (k > 0) tapeStrip(a, [lerp(a[0], b[0], k), lerp(a[1], b[1], k)], 60); } g.restore();
  at(880, 1500, { r: t * 6 }, () => { circle(0, 0, 92); fill('#E7D48B'); stroke(INK, 11); circle(0, 0, 50); fill('#CFC9BE'); stroke(INK, 11); }); for (let i = 0; i < 34; i++) { const s = lt - 0.2 - i * 0.055; if (s <= 0) continue; const y1 = 1860 - Math.floor(i / 9) * 84, x = 40 + ((i % 9) + hash(i) * 0.6) * 118, k = Math.min(1, s / 0.45); ball(x, lerp(-80, y1, k * k), 74, i + k * 5); }
  at(870, 660, { s: spring(lt - 0.35, 2.4, 8), r: 0.12 }, () => { boom_(0, 0, 176, '#E8E4DA', 0, 16, 0.84); text('Hour', 0, -16, 66, { w: 900, c: INK }); text(String(1 + Math.min(5, Math.floor(lt * 2.4))), 0, 92, 132, { w: 900, c: INK }); });
}
function sFed(t) {   // she has had enough
  const lt = t - S.fed, w = L.way[0][1], m = mouth(JESS, t), fall = OUT(prog(lt, 0.12, 0.3)), z = 1 + 0.16 * OUT(prog(t, w - 0.1, w + 0.25)); g.save(); g.translate(CX, 1200); g.scale(z, z); g.translate(-CX, -1200); kitchen(t); lady(CX, 1080, 1.12, t, { mess: 1, brow: -1, wide: 1, look: [0, 0.05], m, stuck: 1, tilt: 0.04 * Math.sin(t * 6) }); tapeStrip([260, 1430], [820, 1560], 60);
  // the ad has come down over her head
  at(CX, lerp(300, 1210, fall), { r: 0.06 + 0.05 * knock(lt - 0.3, 3, 6), s: 1.05 }, () => { g.beginPath(); g.rect(-360, -470, 720, 860); for (let i = 0; i <= 18; i++) { const a = -i / 18 * TAU, r = i % 2 ? 300 : 262; i ? g.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.92 - 110) : g.moveTo(Math.cos(a) * r, Math.sin(a) * r * 0.92 - 110); } g.closePath(); g.fillStyle = '#FFFDF6'; g.fill('evenodd'); stroke(INK, 11); at(110, 280, { r: 0.2 }, () => sprite(IMG.shoe, 0, 0, 300)); at(-190, 330, { r: -0.3 }, () => text('New', 0, 0, 110, { f: 'Titan', w: 400, c: INK })); }); g.restore();
}
const stampX = (t, t0) => { const k = spring(t - t0, 2.6, 9); if (k > 0) at(CX, 1190, { s: 2.2 - 1.2 * Math.min(1, k) , r: 0 }, () => { g.globalAlpha = Math.min(1, k * 1.5); for (const d of [-1, 1]) { g.beginPath(); g.moveTo(-330 * d, -380); g.lineTo(330 * d, 380); stroke('#fff', 122); } for (const d of [-1, 1]) { g.beginPath(); g.moveTo(-330 * d, -380); g.lineTo(330 * d, 380); stroke('#E3122D', 88); } }); };

// ---------- colour ----------
function sNow(t) {
  const lt = t - S.now, k = spring(lt + 0.03, 1.9, 6.5), n = L.its[0][1]; studio(t); if (t >= n - 0.1) { const q = spring(t - n + 0.1, 2.2, 7); at(CX, 560, { s: q, r: -0.03 }, () => { boom_(0, 40, 500, HOT, t * 0.12, 20, 0.86, '#fff'); FILM.A.logo(g, 0, -110, 250); text('AdRender', 0, 190, 150, { w: 900, c: '#fff', ls: -0.05 }); }); } else at(CX, 420, { s: spring(lt, 2.4, 8), r: -0.04 }, () => { for (const [d, c, w] of [[12, DEEP, 34], [0, INK, 22]]) text('Now there is.', d, d, 132, { f: 'Titan', w: 400, c, sc: c, sw: w }); text('Now there is.', 0, 0, 132, { f: 'Titan', w: 400, c: SUN }); });
  const m = mouth(HOST, t), y = 1330 + (1 - k) * 900; sleeve([[250, y + 460], [90, y + 260], [180, y + 10 + Math.sin(t * 9) * 16]], 96, '#0FB7A8'); sleeve([[830, y + 460], [1010, y + 260], [900, y + 10 - Math.sin(t * 9) * 16]], 96, '#0FB7A8'); host(CX, y, 1.02, t, { m }); glove(180, y - 30 + Math.sin(t * 9) * 16, -0.5, 1.7, -1); glove(900, y - 30 - Math.sin(t * 9) * 16, 0.5, 1.7, 1);
  if (lt < 0.5) burst(t, S.now, 40, CX, 1100, 2200, 1, (i, x, yy, r, s) => star(x, yy, (30 + hash(i) * 40) * s, [SUN, '#fff', SKY][i % 3], r), 500, 3);
}
// ---------- the blender ----------
// on 0..1 how fast it runs, inside: how many things have gone in
function blender(x, y, s, t, o = {}) {
  const on = o.on || 0, jx = on * Math.sin(t * 80) * 7, jy = on * Math.cos(t * 67) * 5;
  at(x + jx, y + jy, { s }, () => { const jar = () => { g.beginPath(); g.moveTo(-250, -640); g.lineTo(250, -640); g.lineTo(186, 0); g.lineTo(-186, 0); g.closePath(); };
    g.beginPath(); g.ellipse(0, 410, 320, 34, 0, 0, TAU); fill('rgba(20,8,60,.4)'); hose([[215, -560], [390, -420], [205, -170]], 54, '#fff', INK);
    jar(); g.fillStyle = 'rgba(210,245,255,.32)'; g.fill(); g.save(); jar(); g.clip();
    if (o.draw) o.draw(); if (on > 0) { for (let i = 0; i < 26; i++) { const a = t * (13 + hash(i) * 6) + i * 2.4, q = hash(i + 4), yy = -40 - q * 520, rr_ = (60 + q * 180) * (0.7 + 0.3 * hash(i + 8)); g.beginPath(); g.ellipse(0, yy, rr_, rr_ * 0.24, 0, a, a + 1.5 + hash(i) * 1.6); g.globalAlpha = on; stroke([HOT, SUN, SKY, '#fff', '#FF7F2E', '#1B3A8F'][i % 6], 20 + hash(i + 2) * 34); g.globalAlpha = 1; } } g.restore();
    jar(); stroke(INK, 13); g.beginPath(); g.moveTo(-200, -590); g.lineTo(-160, -90); stroke('rgba(255,255,255,.75)', 22); for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(150 + i * 8 - 30, -160 - i * 110); g.lineTo(196 + i * 11, -160 - i * 110); stroke('rgba(27,16,48,.5)', 7); }
    if (o.lid) at(0, -650 - (1 - o.lid) * 900, {}, () => { rr(-276, -54, 552, 76, 26); fill(INK); rr(-120, -104, 240, 62, 22); fill(INK); });
    poly([[-206, 0], [206, 0], [286, 400], [-286, 400]]); const q = g.createLinearGradient(-280, 0, 280, 0); q.addColorStop(0, '#3F7DF5'); q.addColorStop(0.5, '#8E58F0'); q.addColorStop(1, '#FF7F2E'); g.fillStyle = q; g.fill(); stroke(INK, 13); rr(-206, 96, 412, 146, 34); fill('#fff'); stroke(INK, 10); FILM.A.logo(g, -138, 168, 92, 1); text('AdRender', 46, 188, 62, { w: 900, c: INK, ls: -0.05 }); circle(0, 318, 52); fill('#fff'); stroke(INK, 11); circle(0, 318 + (o.press ? 6 : 0), 33); fill(on ? '#2ED573' : '#E3122D'); stroke(INK, 8); });
}
function counter(t) { g.fillStyle = '#fff'; g.fillRect(0, 1620, W, 300); g.fillStyle = '#E7E0FF'; g.fillRect(0, 1650, W, 270); g.fillStyle = INK; g.fillRect(0, 1612, W, 11); }
function sMix(t) {
  const a = L.drop[1][1], b = L.logo[1][1], c = L.prod[1][1], go = L.sec[0][1] - 0.05, on = prog(t, go, go + 0.15) , lt = t - S.mix; studio(t, '#11A9E0', '#3A33C9', 'rgba(255,255,255,.12)'); counter(t); const by = 1290;
  const things = [[a, IMG.win, 330, -0.14, -50, -190], [b, IMG.shield, 200, 0.18, 96, -330], [c, IMG.shoe, 340, -0.2, -20, -430]];
  const inJar = () => { if (on >= 1) return; things.forEach(([q, im, w, r, x, y], i) => { const s = t - q - 0.22; if (s > 0) at(x, y + Math.max(0, knock(s, 2.4, 8)) * -40, { r }, () => i ? sprite(im, 0, 0, w) : card(im, w, w, 10, null, 0, 9)); }); };
  blender(CX, by, 0.92, t, { on, draw: inJar, lid: OUT(prog(t, go - 0.3, go)), press: t > go });
  things.forEach(([q, im, w, r, x, y], i) => { const k = prog(t, q - 0.42, q + 0.22); if (k > 0 && k < 1) at(lerp(i % 2 ? 1300 : -260, CX + x * 0.92, k), lerp(760, by + y * 0.92, k * k) - Math.sin(k * Math.PI) * 420, { r: r + (1 - k) * 3 * (i % 2 ? 1 : -1), s: 1.35 - 0.43 * k }, () => i ? sprite(im, 0, 0, w) : card(im, w, w, 10, null, 0, 9)); });
  if (t > go - 0.12) { const h = OUT(prog(t, go - 0.35, go)), o = IN(prog(t, go + 0.3, go + 0.6)); FILM.hand(lerp(1200, CX + 4, h) + o * 600, lerp(2100, by + 300, h) + o * 500, t > go - 0.02 ? 1 : 0, -0.35, 0.9); }
  title(t < b - 0.3 ? L.drop : t < c - 0.3 ? L.logo : t < go - 0.1 ? L.prod : L.sec, t, 400, 170);
}
function sYours(t) {
  const lt = t - DING, k = spring(lt, 2, 6), y = lerp(1100, 1010, k); studio(t, '#FF2F92', '#FF9A1F', 'rgba(255,255,255,.2)'); counter(t); blender(CX, 1660, 0.8, t, { lid: 0 }); glowBall(CX, 1000, 900, '#FFF1B0', 0.6); at(CX, y - Math.max(0, knock(lt, 1, 4)) * 160, { s: 0.3 + 0.7 * k, r: -0.05 + (1 - k) * 1.4 }, () => card(IMG.out, 680, 845, 26, INK, 18, 18)); burst(t, DING, 44, CX, 1000, 2100, 1.3, (i, x, yy, r, s) => star(x, yy, (26 + hash(i) * 44) * s, [SUN, '#fff', SKY][i % 3], r), 700, 3); title(L.yours, t, 390, 210);
}
function sJess(t) {
  const lt = t - S.jess, m = mouth(JESS, t), k = spring(lt, 2.2, 7); studio(t, '#17C2A8', '#1378D1', 'rgba(255,255,255,.16)'); lady(CX - 40, 1010, 1.25 * (0.9 + 0.1 * k), t, { happy: 1, brow: 1, wide: 1, m, look: [0.3, 0.8], shirt: HOT, tilt: 0.05 * Math.sin(t * 8) }); at(CX + 130, 1530, { r: 0.07, s: k }, () => { card(IMG.out, 440, 547, 20, INK, 14, 13); }); glove(CX - 90, 1600, -0.4, 1.6, -1); glove(CX + 350, 1560, 0.4, 1.6, 1); title(L.shoe, t, 390, 170);
}
function sWait(t) {
  const more = t > L.more[0][1] - 0.1, m = mouth(HOST, t), z = more ? 1.35 : 1.12; studio(t, more ? '#FF2F92' : '#3B1FB5', more ? '#FF7A1F' : '#8F2BD6', 'rgba(255,255,255,.14)'); const sh = more ? knock(t - L.more[0][1] + 0.1, 5, 6) * 26 : 0; host(CX + sh, 1230, z, t, { m, brow: 1.6, tilt: more ? -0.06 : 0.05 }); if (!more) { sleeve([[880, 1940], [1000, 1700], [880, 1380]], 104, '#0FB7A8'); FILM.hand(822, 850, 0, 0, 0.98); } title(more ? L.more : L.wait, t, 380, more ? 190 : 230, more ? { c: '#fff' } : {});
}
const POOL = ['a1', 'a4', 'out', 'a6', 'a2', 'a8', 'a13', 'a5', 'a11', 'a3', 'a12', 'a9'];
function sPour(t) {   // it will not stop
  const lt = t - S.pour, N = 190, d = S.pay - S.pour; studio(t, '#FFC21F', '#FF7A1F', 'rgba(255,255,255,.22)'); counter(t); const thumb = i => once('mini' + i, () => { const c = mk(230, 286); CAST.drawCover(c.getContext('2d'), IMG[POOL[i]], 0, 0, 230, 286); return c; }); blender(CX, 1540, 0.72, t, { on: 0.85 });
  for (let i = 0; i < N; i++) { const s = lt - i * d * 0.8 / N; if (s <= 0) continue; const land = 1.0, vx = (hash(i) - 0.5) * 1500, up = 1500 + hash(i + 5) * 900, row = Math.floor(i / 9), gy = 1930 - row * 58 - hash(i + 2) * 50, x = Math.max(40, Math.min(W - 40, CX + vx * Math.min(s, land) * 0.62 + (hash(i + 7) - 0.5) * 120)), y0 = 1060, y = Math.min(gy, y0 - up * s + 2300 * s * s); at(x, y, { r: (hash(i + 9) - 0.5) * 1.2 + (y < gy ? s * 5 * (hash(i) - 0.5) : 0) }, () => { rr(-100, -125, 212, 262, 14); fill(INK); rr(-106, -131, 212, 262, 14); fill('#fff'); g.drawImage(thumb(i % 12), -98, -123, 196, 246); }); }
  const n = Math.min(300, Math.round(lt / d * 380)); title(L.hund, t, 330, 170, { c: '#fff', back: '#B3143A' }); if (t > L.under[0][1] - 0.05) at(CX, 500, { s: spring(t - L.under[0][1] + 0.05, 2.4, 8), r: -0.02 }, () => pill('In under 10 minutes', 78, INK, SUN, { w: 900, sq: true, pad: 0.9 }));
}
function bill(x, y, r, s) { at(x, y, { r, s }, () => { rr(-170, -80, 340, 160, 12); fill('#7BC98A'); stroke(INK, 9); rr(-146, -58, 292, 116, 8); stroke('#2E7A49', 7); circle(0, 0, 42); fill('#CDEBCF'); stroke('#2E7A49', 7); text('$', 0, 24, 66, { w: 900, c: '#2E7A49' }); }); }
function sPay(t) {
  const th = t > L.thou[0][1] - 0.4, m = mouth(HOST, t); studio(t, '#17C2A8', '#1378D1', 'rgba(255,255,255,.14)'); if (!th) { host(CX, 1180, 1.32, t, { m, look: Math.sin(t * 3) }); title(L.pay, t, 340, 170); return; }
  for (let i = 0; i < 16; i++) { const y = ((hash(i) * 2200 + t * 520) % 2300) - 200; bill(60 + hash(i + 3) * 960, y, Math.sin(t * 2 + i) * 0.5, 0.8); } at(CX, 1090, { s: spring(t - L.thou[0][1] + 0.35, 2.2, 7), r: -0.05 }, () => { boom_(0, 0, 500, SUN, t * 0.1, 22, 0.86, '#fff'); text('$1,000?', 0, 80, 212, { w: 900, c: INK, ls: -0.06 }); });
}
function sFree(t) {
  const lt = t - S.free, f = L.free[0][1] - 0.1, m = mouth(HOST, t); if (t < f) { studio(t, '#17C2A8', '#1378D1', 'rgba(255,255,255,.14)'); const p = OUT(prog(lt, 0.05, 0.5)); host(CX - 60, 1290, 1.12, t, { m, brow: 0.4, look: 1 }); at(lerp(840, 1240, p), 1450, { r: 0.1 + p * 0.5, s: 1.2 }, () => { bill(0, -70, 0.2, 0.8); bill(20, -40, -0.1, 0.8); rr(-190, -40, 380, 260, 30); fill('#8A4B2A'); stroke(INK, 12); rr(110, 50, 110, 80, 26); fill('#A65E38'); stroke(INK, 10); }); sleeve([[200, 1900], [330, 1640], [lerp(620, 960, p), 1480]], 104, '#0FB7A8'); glove(lerp(640, 990, p), 1470, 1.2, 1.9, 1); title(L.put, t, 390, 175); return; }
  studio(t, '#FF2F92', '#FF9A1F', 'rgba(255,255,255,.2)'); const k = spring(t - f, 2, 6); at(CX, 1080, { s: k, r: -0.06 }, () => { boom_(0, 0, 530, SUN, t * 0.14, 24, 0.87, '#fff'); text('Free', 0, 40, 330, { f: 'Titan', w: 400, c: '#fff', sc: '#fff', sw: 46 }); text('Free', 0, 40, 330, { f: 'Titan', w: 400, c: '#E3122D' }); text('to start', 0, 210, 150, { f: 'Titan', w: 400, c: INK }); }); burst(t, f, 40, CX, 1080, 2200, 1.3, (i, x, y, r, s) => star(x, y, (26 + hash(i) * 40) * s, ['#fff', SKY, SUN][i % 3], r), 600, 3);
}
const small = (t) => { g.fillStyle = 'rgba(10,6,24,.78)'; g.fillRect(0, 1610, W, 190); text('Side effects may include free evenings, long lunches,', CX, 1688, 38, { w: 600, c: '#fff', ls: -0.01 }); text('and remembering your children’s names.', CX, 1744, 38, { w: 600, c: '#fff', ls: -0.01 }); };
function sSide(t) {
  if (t < S.lunch) { const lt = t - S.side; g.fillStyle = grad(0, H, [[0, '#14204F'], [0.6, '#E0567A'], [1, '#FFB25E']]); g.fillRect(0, 0, W, H); circle(800, 1040, 150); fill('#FFE08A'); rr(120, 1250, 840, 500, 80); fill('#7B4FD6'); stroke(INK, 12); rr(60, 1380, 200, 400, 70); fill('#8F63E8'); stroke(INK, 12); rr(820, 1380, 200, 400, 70); fill('#8F63E8'); stroke(INK, 12); lady(CX, 1180, 0.86, t, { happy: 1, lid: 1, brow: 0.6, shirt: '#FF9A3D', tilt: -0.12 }); at(770, 1430, { r: 0.1 }, () => { poly([[-70, -90], [70, -90], [46, 90], [-46, 90]]); fill('#fff'); stroke(INK, 10); g.beginPath(); g.ellipse(76, -6, 34, 40, 0, 0, TAU); stroke(INK, 12); for (let i = 0; i < 2; i++) { g.beginPath(); for (let q = 0; q <= 10; q++) { const xx = -22 + i * 44 + Math.sin(q * 0.8 + t * 5 + i) * 12, yy = -112 - q * 14; q ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } stroke('rgba(255,255,255,.7)', 9); } }); glove(700, 1440, 0.4, 1.4, 1); title(L.side, t, 400, 175); }
  else if (t < S.names) { g.fillStyle = grad(0, H, [[0, '#FFE9B8'], [1, '#FFC46B']]); g.fillRect(0, 0, W, H); rays(CX, 1000, 16, 1800, t * 0.1, 'rgba(255,255,255,.35)'); lady(CX, 930, 1.05, t, { happy: 1, brow: 1, shirt: '#19B5A5', m: 0.5 + 0.5 * Math.sin(t * 16) }); g.beginPath(); g.ellipse(CX, 1560, 470, 120, 0, 0, TAU); fill('#fff'); stroke(INK, 12); for (let i = 0; i < 6; i++) { const w = 330 - Math.abs(i - 2) * 10; rr(CX - w / 2, 1470 - i * 62, w, 66, 30); fill(['#E8A94F', '#5CBF5A', '#E3122D', '#FFD35C', '#9C5A33', '#E8A94F'][i]); stroke(INK, 10); } title(L.lunch, t, 400, 175, { c: '#E3122D', line: '#fff', back: INK }); }
  else { g.fillStyle = grad(0, H, [[0, '#7FD8FF'], [1, '#DDF6FF']]); g.fillRect(0, 0, W, H); circle(CX, 2500, 1100); fill('#6CCB5F'); [[270, 0.62, '#FF7F2E', 'Leo?'], [810, 0.62, '#8E58F0', 'Mia?']].forEach(([x, s, c, n], i) => { lady(x, 1330 + Math.abs(Math.sin(t * 7 + i)) * -40, s, t + i, { happy: 1, brow: 1, shirt: c, m: 0.6, hair: i ? ['#B8481C', '#DB6A2C'] : ['#1E1420', '#3A2836'] }); const k = spring(t - L.names[0][1] - i * 0.25, 2.4, 8); at(x, 930, { s: k, r: i ? 0.06 : -0.06 }, () => { rr(-150, -80, 300, 150, 40); fill('#fff'); stroke(INK, 11); poly([[-30, 66], [30, 66], [0, 118]]); fill('#fff'); g.beginPath(); g.moveTo(-34, 70); g.lineTo(0, 118); g.lineTo(34, 70); stroke(INK, 11); text(n.replace('?', '.'), 0, 34, 96, { w: 900, c: INK }); }); }); title(L.names, t, 400, 150); }
  small(t);
}
function sThanks(t) {
  const m = mouth(JESS, t), k = spring(t - S.thanks, 2.1, 7); studio(t, '#FF2F92', '#8F2BD6', 'rgba(255,255,255,.16)'); lady(CX, 1080, 1.3 * (0.92 + 0.08 * k), t, { happy: 1, brow: 1, m, shirt: '#FFD91F', tilt: 0.04 * Math.sin(t * 7) }); sleeve([[850, 1860], [960, 1700], [880, 1560]], 100, '#FFD91F'); at(880, 1500, { s: 1.5 * k }, () => { rr(-32, -150, 64, 150, 30); fill('#fff'); stroke(INK, 11); rr(-88, -56, 176, 150, 44); fill('#fff'); stroke(INK, 11); for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-20, -14 + i * 36); g.lineTo(70, -14 + i * 36); stroke(INK, 8); } }); const q = prog(t, L.thanks[1][1] + 0.3, L.thanks[1][1] + 0.9); if (q > 0 && q < 1) star(CX + 84, 1222, 92 * Math.sin(Math.PI * q), '#fff', q * 2); title(L.thanks, t, 390, 165);
}
function sEnd(t) { const lt = t - S.end; studio(t, '#2A1A8F', '#C42BB0', 'rgba(255,255,255,.09)'); FILM.endCard({ t: lt, line: 'Operators are not standing by.', c: '#fff', accent: SUN, sub: '#EBDDFF', y: -170, shade: INK }); FILM.fan(lt, 0.7, ['a8', 'a4', 'out', 'a6', 'a1'], 1800, 340); }

function render(t) {
  const bw = t < S.now; if (t < S.tape) sMess(t); else if (t < S.fed) sTape(t); else if (t < S.now) sFed(t); else if (t < S.mix) sNow(t); else if (t < DING) sMix(t); else if (t < S.jess) sYours(t); else if (t < S.wait) sJess(t); else if (t < S.pour) sWait(t); else if (t < S.pay) sPour(t); else if (t < S.free) sPay(t); else if (t < S.side) sFree(t); else if (t < S.thanks) sSide(t); else if (t < S.end) sThanks(t); else sEnd(t);
  if (bw) { mono(); vignette(0.5); dirt(t, 0.35); if (t >= S.fed) stampX(t, S.now - 0.5); title(t < S.tape ? L.has : t < S.fed ? L.one : L.way, t, 330, 150, { c: '#fff', line: INK, back: INK }); }
  else if (t < S.end) { ticker(t); bug(t); } grain(t, bw ? 0.24 : 0.12);
  // the picture jumps when the channel changes from grey to colour
  if (t > S.now - 0.1 && t < S.now + 0.12) for (let i = 0; i < 14; i++) { const y = hash(i + Math.floor(t * 40)) * H; g.fillStyle = ['rgba(255,255,255,.75)', 'rgba(31,195,242,.6)', 'rgba(245,38,140,.6)'][i % 3]; g.fillRect(0, y, W, 6 + hash(i) * 34); }
}
TOON.start(TOTAL, render, { win: '/ads/assets/win-shoe.webp' });
