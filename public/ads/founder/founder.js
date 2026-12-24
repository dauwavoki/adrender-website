// The founder: a small business owner filmed like a rare animal. Phone only, 1080x1920.
// 2 a.m. -> nocturnal, solitary -> the ninth font -> one ad since Tuesday -> the logo moves left and right -> a winning ad on the savannah -> hers -> the herd -> she sleeps -> end card.
// The photos (street ... morning) are made for this ad: nobody in them is a real person.
const { g, W, H, TAU, IMG, clamp01, lerp, prog, OUT, MOVE, IO, IN, spring, knock, hash, pulse, rr, circle, fill, stroke, poly, at, card, sprite, star, measure, fit, text, pop, rise, burst, ring, pill, once, grad, scrim, vignette, grain, said, photo, fog, glowBall, hose } = FILM;
const CX = W / 2, INK = '#17120C', BONE = '#FFF6E3', AMBER = '#FFC44D', CLAY = '#E4572E';
const DAY = { c: '#1B140B' };
const SER = { f: 'Newsreader', w: 500, ls: -0.035, c: BONE }, SERI = { ...SER, it: true };

// word times (seconds in the ad)
const L = {
  am: [["2", 0.51], ["a.m.", 0.81]],
  noct: [["Nocturnal.", 5.22]], soli: [["Solitary.", 6.41]],
  ninth: [["Her", 8.1], ["ninth", 8.33], ["font.", 8.7]],
  one: [["One", 10.64], ["ad.", 10.86]], tue: [["Since", 11.5], ["Tuesday.", 11.84]],
  watch: [["Watch", 13.01], ["closely.", 13.3]],
  left: [["Logo,", 15.09], ["left.", 15.73]], right: [["And", 16.65], ["back.", 16.92]],
  wait: [["But", 18.35], ["wait.", 18.66]], win: [["A", 20.72], ["winning", 20.93], ["ad.", 21.31]],
  logo: [["Her", 22.6], ["logo.", 22.86]], prod: [["Her", 23.69], ["product.", 23.86]], sec: [["In", 25.0], ["seconds.", 25.25]],
  hers: [["It’s", 26.04], ["hers.", 26.29]], listen: [["Listen.", 27.63]], herd: [["The", 28.97], ["herd.", 29.26]],
  hund: [["Hundreds", 30.3], ["of", 30.77], ["ads.", 30.99]], under: [["In", 31.42], ["under", 31.74], ["10", 32.0], ["minutes.", 32.19]], magn: [["Magnificent.", 33.22]],
  now: [["And", 34.98], ["now…", 35.25]], rare: [["Rarely", 37.05], ["caught", 37.42], ["/", 0], ["on", 37.64], ["camera.", 37.79]], sleeps: [["She", 38.95], ["sleeps.", 39.3]],
};
const S = { street: 0, leaves: 4.95, close: 7.42, desk: 9.45, watch: 12.8, scope: 14.1, wait: 18.12, win: 20.45, joy: 25.92, listen: 27.15, herd: 28.85, dawn: 34.6, sleep: 38.6, end: 40.95 };
const OWNER = 2.55, NEW = 25.25, LEFT = [14.75, 15.85], RIGHT = [16.85, 17.75], FONTS = 9;
const TOTAL = 45.2;
// the voice: [take, from, to (seconds in the take), when it plays], played 1.07x
const RATE = 1.07;
const VO = [["founder", 0.1, 1.2, 0.45], ["founder", 1.7, 4.72, 1.88], ["founder", 5.48, 6.38, 5.15], ["founder", 6.78, 7.73, 6.34], ["founder", 8.08, 9.78, 7.58], ["founder", 10.24, 13.2, 9.67], ["founder", 14.17, 15.12, 12.93], ["founder", 15.47, 17.4, 14.22], ["founder", 17.87, 19.1, 16.58], ["founder", 19.67, 20.38, 18.28], ["founder", 20.58, 21.76, 19.14], ["founder", 22.17, 23.28, 20.64], ["founder", 23.48, 24.76, 22.08], ["founder", 25.03, 25.82, 23.63], ["founder", 26.12, 27.2, 24.76], ["founder", 27.38, 28.28, 25.97], ["founder", 28.83, 29.35, 27.56], ["founder", 30.18, 31.18, 28.9], ["founder", 31.43, 34.02, 30.24], ["founder", 34.38, 35.62, 33.16], ["founder", 36.28, 39.78, 34.91], ["founder", 40.28, 41.38, 38.89], ["founder", 42.08, 42.92, 41.41], ["founder", 43.28, 43.92, 42.65]];

// ---------- the camera ----------
const hand = (t, a = 7) => [Math.sin(t * 1.7) * a + Math.sin(t * 3.9 + 1) * a * 0.4, Math.cos(t * 1.3) * a + Math.sin(t * 4.3) * a * 0.35];   // a long lens, held by hand
function shot(k, t, o = {}) { const [hx, hy] = hand(t, o.shake ?? 7); photo(IMG[k], { back: '#2A2A22', ...o, z: (o.z ?? 1.05), x: (o.x || 0) + hx, y: (o.y || 0) + hy }); }
const top_ = (a = 0.72, y = 900) => scrim(0, y, `rgba(10,8,4,${a})`, 'rgba(10,8,4,0)');
const foot = (a = 0.78, y = 1150) => scrim(y, H, 'rgba(10,8,4,0)', `rgba(10,8,4,${a})`);
const title = (list, t, y, size, o = {}) => said(list, CX, y, size, t, { ...SER, max: 960, lh: 0.96, ...o });
function hud(t, o = {}) {   // the field camera's viewfinder
  const c = o.c || BONE, m = 58, l = 92; g.save(); g.lineCap = 'butt';
  [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]].forEach(([x, y, a, b]) => { g.beginPath(); g.moveTo(x + l * a, y); g.lineTo(x, y); g.lineTo(x, y + l * b); g.strokeStyle = c; g.lineWidth = 7; g.stroke(); });
  if (t % 1 < 0.6) { circle(m + 62, m + 62, 17); fill('#FF3B30'); } text('REC', m + 94, m + 78, 46, { w: 700, c, a: 'left', ls: 0 });
  const s = Math.floor(t), f = Math.floor((t % 1) * 24), p = n => String(n).padStart(2, '0'); text(`${o.clock || '02:14'}:${p(s % 60)}:${p(f)}`, W - m - 44, m + 78, 44, { w: 600, c, a: 'right', ls: 0 });
  g.restore();
}
// the name card of a species: a bar wipes in, then the two lines
function species(name, latin, t, t0, y = 1660) {
  const a = OUT(prog(t, t0, t0 + 0.4)), b = MOVE(prog(t, t0 + 0.12, t0 + 0.6)); if (a <= 0) return; const z = fit(name, 104, 850, SER), z2 = fit(latin, 62, 850, SERI), w = Math.max(measure(name, z, SER), measure(latin, z2, SERI)) + 60;
  g.fillStyle = '#17120C'; g.fillRect(84, y - 112, (w + 60) * b, 238); g.fillStyle = AMBER; g.fillRect(84, y - 112 + 238 * (1 - a) / 2, 16, 238 * a); g.save(); g.beginPath(); g.rect(96, y - 130, w * b + 24, 270); g.clip(); text(name, 128, y, z, { ...SER, a: 'left' }); text(latin, 130, y + 84, z2, { ...SERI, a: 'left', c: AMBER }); g.restore();
}
const fact = (s, t, t0, y) => { const k = spring(t - t0, 2.4, 9); if (k > 0) at(CX, y, { s: k }, () => pill(s, 48, BONE, INK, { w: 600, ls: -0.02, pad: 1.1 })); };

// ---------- the wildlife: an ad with horns, ears and four legs ----------
const HIDE = '#5B3A22', DARK = '#2A1A10';
// x,y = where the feet touch the ground. o: w width of the ad, ph where it is in its stride, run 0..1, im
function beast(x, y, o) {
  const w = o.w, h = w * (o.ratio || 1.243), u = w / 300, run = o.run ?? 1, ph = o.ph || 0, L0 = 150 * u, bob = Math.abs(Math.sin(ph)) * 34 * u * run, by = y - L0 - bob, tilt = Math.sin(ph * 1) * 0.07 * run;
  const leg = (px, off, far) => { const s = Math.sin(ph + off), c = Math.cos(ph + off), fx = px + s * 105 * u * run, fy = y - Math.max(0, c) * 60 * u * run, kx = px + s * 50 * u * run + 16 * u * run; hose([[px, by - 14 * u], [kx, (by + fy) / 2 - 10 * u], [fx, fy - 10 * u]], (far ? 21 : 25) * u, far ? DARK : HIDE); g.beginPath(); g.ellipse(fx + 6 * u, fy - 5 * u, 19 * u, 11 * u, 0, 0, TAU); fill('#120B07'); };
  if (o.shadow !== 0) { g.beginPath(); g.ellipse(x, y + 4 * u, w * 0.62, 22 * u, 0, 0, TAU); fill('rgba(30,15,0,.42)'); }
  leg(x - w * 0.3, 0.6, 1); leg(x + w * 0.36, 3.7, 1);
  at(x, by - h / 2, { r: tilt + (o.r || 0) }, () => {
    hose([[-w / 2 + 6, -h * 0.1], [-w / 2 - 70 * u, -h * 0.16 + Math.sin(ph * 2) * 20 * u], [-w / 2 - 96 * u, h * 0.06 + Math.sin(ph * 2 + 1) * 26 * u]], 13 * u, HIDE); circle(-w / 2 - 96 * u, h * 0.07 + Math.sin(ph * 2 + 1) * 26 * u, 15 * u); fill(DARK);
    [[-1, 0], [1, 0]].forEach(([d]) => { const cx = w * 0.2 + d * 44 * u; g.beginPath(); g.moveTo(cx - 13 * u, -h / 2 + 6); g.bezierCurveTo(cx + d * 66 * u, -h / 2 - 14 * u, cx + d * 74 * u, -h / 2 - 78 * u, cx + d * 26 * u, -h / 2 - 112 * u); g.bezierCurveTo(cx + d * 44 * u, -h / 2 - 66 * u, cx + d * 26 * u, -h / 2 - 34 * u, cx + 13 * u, -h / 2 + 6); g.closePath(); fill('#E9D9B8'); stroke(DARK, 6 * u);
      const e = Math.sin((o.t || 0) * 3 + d) > 0.93 ? 0.35 : 0; g.save(); g.translate(cx + d * 40 * u, -h / 2 + 2); g.rotate(d * (1.05 + e)); g.beginPath(); g.ellipse(0, -24 * u, 14 * u, 34 * u, 0, 0, TAU); fill(HIDE); g.restore(); });
    if (o.draw) o.draw(w, h); else card(o.im, w, h, 18 * u, null, 0, 7 * u);
  });
  leg(x - w * 0.38, 2.6, 0); leg(x + w * 0.27, 5.4, 0);
}
const POOL = ['a1', 'a4', 'out', 'a6', 'a2', 'a8', 'a13', 'a5', 'a11', 'a3', 'a12', 'a9'];
function dust(x, y, r, k, c) { g.save(); g.globalAlpha = 0.5 * (1 - k); g.drawImage(once('puff' + c, () => { const q = FILM.mk(128, 128), z = q.getContext('2d'), h = z.createRadialGradient(64, 64, 0, 64, 64, 64); h.addColorStop(0, c); h.addColorStop(1, c + '00'); z.fillStyle = h; z.fillRect(0, 0, 128, 128); return q; }), x - r, y - r, r * 2, r * 2); g.restore(); }
// blades of grass close to the lens
function grass(t, y, n, hgt, cols, seed = 0, sway = 1, open = 0) {
  for (let i = 0; i < n; i++) { const x0 = (i + hash(i + seed)) / n * (W + 200) - 100, d = Math.sign(x0 - CX) * open * (430 * Math.exp(-Math.abs(x0 - CX) / 420)), x = x0 + d, hh = hgt * (0.55 + 0.6 * hash(i * 3 + seed)), lean = (hash(i * 5 + seed) - 0.5) * 150 + Math.sin(t * 1.6 + x0 * 0.006) * 34 * sway + d * 0.6, w = 9 + hash(i * 7 + seed) * 12; g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x + lean * 0.25, y - hh * 0.6, x + lean, y - hh); g.quadraticCurveTo(x + lean * 0.25 + w, y - hh * 0.55, x + w, y); g.closePath(); fill(cols[i % cols.length]); }
}

// ---------- the scenes ----------
function sStreet(t) {   // one window is still lit
  { const z = 1.05 + 0.32 * IO(prog(t, 1.5, S.leaves + 0.6)); shot('street', t, { z, x: -(z - 1.05) * 120, y: -(z - 1.05) * 420 }); } top_(0.35);
  title(L.am, t, 420, 330); if (t > OWNER) species('Small business owner', 'Shopkeeperus nocturnus', t, OWNER);
  hud(t);
}
function sLeaves(t) {   // watched through the leaves
  const lt = t - S.leaves, b = t >= L.soli[0][1] - 0.12; shot('leaves', t, { z: 1.08 + lt * 0.03 + (b ? 0.14 : 0), x: b ? -14 : 0, shake: 10 }); top_(0.7); foot(0.72);
  title(b ? L.soli : L.noct, t, 420, 230); if (!b) fact('Active 10 p.m. to 3 a.m.', t, 5.55, 1560); else fact('Lives on cold coffee', t, 6.72, 1560); hud(t);
}
const FACES = [{ f: 'Inter', w: 500 }, { f: 'Titan', w: 400 }, { f: 'Newsreader', w: 400, it: true }, { f: 'Inter', w: 400, ls: 0.1 }, { f: 'Mono', w: 500, ls: -0.06 }, { f: 'Inter', w: 900, ls: -0.06 }, { f: 'Newsreader', w: 500 }, { f: 'Titan', w: 400, it: true }, { f: 'Dafoe', w: 400 }];
function sClose(t) {   // the ninth font
  const lt = t - S.close; shot('close', t, { z: 1.08 + lt * 0.05, shake: 5 }); top_(0.6, 760); foot(0.86, 1000);
  title(L.ninth, t, 370, 190, SERI);
  const n = Math.min(FONTS, 1 + Math.floor(prog(t, S.close + 0.1, L.ninth[2][1] + 0.02) * (FONTS - 0.01))), F = FACES[n - 1], k = spring(t - (S.close + 0.1 + (n - 1) * (L.ninth[2][1] - S.close - 0.08) / FONTS), 3, 14);
  at(CX, 1440, { r: -0.02 }, () => { rr(-450, -190, 900, 340, 22); fill('#fff'); g.save(); rr(-450, -190, 900, 340, 22); g.clip(); at(0, 44, { s: 0.9 + 0.1 * k }, () => text('New shoes', 0, 0, fit('New shoes', 190, 800, F), { ...F, c: INK })); g.restore(); });
  at(CX, 1680, { s: 1 + 0.12 * Math.max(0, knock(lt - 1.3, 3, 8)) }, () => pill(`Font ${n}`, 54, AMBER, INK, { w: 800, sq: true })); hud(t);
}
function sDesk(t) {   // one ad since Tuesday
  const lt = t - S.desk; shot('desk', t, { z: 1.05 + lt * 0.03, x: 20 - lt * 8 }); top_(0.72); foot(0.6);
  if (t < L.tue[0][1] - 0.1) title(L.one, t, 440, 300); else title(L.tue, t, 420, 200, SERI); hud(t);
}
const RAD = 500, SY = 1080;
function scope(t, r, inside) {   // a spotting scope
  g.save(); circle(CX, SY, r); g.clip(); inside(); g.restore(); g.save(); g.beginPath(); g.rect(0, 0, W, H); g.arc(CX, SY, r, 0, TAU, true); g.fillStyle = '#0B0906'; g.fill(); g.restore();
  circle(CX, SY, r); stroke('#000', 26); circle(CX, SY, r - 16); stroke('rgba(255,246,227,.35)', 4); g.save(); g.strokeStyle = 'rgba(20,14,6,.75)'; g.lineWidth = 4; [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([a, b]) => { g.beginPath(); g.moveTo(CX + a * r, SY + b * r); g.lineTo(CX + a * (r - 90), SY + b * (r - 90)); g.stroke(); }); g.restore();
}
function sWatch(t) {   // the lens closes in on the screen
  const lt = t - S.watch, k = OUT(prog(lt, 0.05, 0.7)); g.fillStyle = '#0B0906'; g.fillRect(0, 0, W, H); scope(t, lerp(1300, RAD, k), () => shot('desk', t, { z: 1.2 + k * 0.55 + lt * 0.08, x: 40 * k, y: 60 - 500 * k, shake: 12 })); title(L.watch, t, 360, 210, SERI);
}
function arrow(x, y, d, s = 1) { at(x, y, { sx: d * s, sy: s }, () => { poly([[-130, -26], [30, -26], [30, -78], [140, 0], [30, 78], [30, 26], [-130, 26]]); fill(AMBER); }); }
function sScope(t) {   // her screen: the logo goes left, and back to the right
  const [hx, hy] = hand(t, 9), a = MOVE(prog(t, ...LEFT)), b = MOVE(prog(t, ...RIGHT)), x = lerp(0, -110, a) + lerp(0, 110, b), moving = (t > LEFT[0] - 0.2 && t < LEFT[1]) || (t > RIGHT[0] - 0.2 && t < RIGHT[1]);
  g.fillStyle = '#0B0906'; g.fillRect(0, 0, W, H);
  scope(t, RAD, () => { g.fillStyle = '#D9D4CA'; g.fillRect(0, 0, W, H); at(CX + hx, SY + 40 + hy, { s: 1.08 }, () => {
    rr(-370, -430, 740, 920, 10); fill('#fff'); sprite(IMG.shoe, 10, 150, 620); text('New shoes', 0, -110, 118, { f: 'Dafoe', w: 400, c: '#333' }); text('Buy them today', 0, -40, 44, { w: 500, c: '#888' });
    at(x, -292, {}, () => { sprite(IMG.shield, 0, 0, 170); g.save(); g.setLineDash([]); g.strokeStyle = '#2F7BFF'; g.lineWidth = 4; g.strokeRect(-96, -104, 192, 208); [[-96, -104], [96, -104], [-96, 104], [96, 104]].forEach(([p, q]) => { g.fillStyle = '#fff'; g.fillRect(p - 9, q - 9, 18, 18); g.strokeRect(p - 9, q - 9, 18, 18); }); g.restore(); });
    if (moving) { g.fillStyle = '#FF3FA4'; g.fillRect(x - 1.5, -430, 3, 920); }
    at(x + 52, -240, {}, () => { poly([[0, 0], [0, 74], [18, 58], [32, 88], [46, 82], [33, 53], [56, 52]]); stroke('#fff', 14); fill('#111'); }); });
  });
  if (t < L.right[0][1] - 0.1) { title(L.left, t, 360, 210); if (t > L.left[1][1] - 0.1) arrow(CX - 0, 1720, -1, spring(t - L.left[1][1] + 0.1, 2.4, 8)); } else { title(L.right, t, 360, 210); arrow(CX, 1720, 1, spring(t - L.right[1][1], 2.4, 8)); }
}
function sWait(t) {   // something in the light of the screen
  const lt = t - S.wait, z = t > 19.55 ? 1.32 : 1.06; shot('eyes', t, { z: z + lt * 0.02, shake: t > 19.55 ? 5 : 8 }); top_(0.62); foot(0.5); title(L.wait, t, 420, 270, SERI);
}
function plain(t, o = {}) { shot('savannah', t, { z: 1.06, ...o }); }
const WY = 1610;
function sWin(t) {   // the winning ad, in the wild
  const lt = t - S.win, open = OUT(prog(lt, 0.1, 0.9)), now = t >= NEW, k = now ? spring(t - NEW, 2.3, 6) : 1, ph = 0; plain(t, { z: 1.12 + lt * 0.018, y: -20 });
  const inn = MOVE(prog(lt, -0.1, 0.75)), w = 520, jump = now ? Math.max(0, knock(t - NEW, 1.1, 3.2)) * 170 : 0, near = t < NEW ? 0 : 1; glowBall(CX, 1050, 760, '#FFD98A', 0.6);
  const lp = L.logo[1][1], pp = L.prod[1][1];
  beast(CX - (1 - inn) * 760, WY - jump, { w, ratio: now ? 1.243 : 1.08, ph: inn < 1 ? lt * 11 : t * 0.9, run: inn < 1 ? 0.8 * (1 - inn) + 0.06 : now ? 0.05 : 0.04, t, draw: (w, h) => {
    if (now) at(0, 0, { sx: k, sy: 2 - k }, () => card(IMG.out, w, h, 30, null, 0, 13)); else card(IMG.win, w, h, 30, null, 0, 13);
  } });
  if (now) burst(t, NEW, 30, CX, 1050, 1700, 1.2, (i, x, y, r, s) => star(x, y, (24 + hash(i) * 34) * s, [AMBER, '#fff', CLAY][i % 3], r), 500, 3);
  // her logo and her product fly in and wait beside it, then go into the ad
  const fly = (im, sz, t0, fx, fy, sx, r) => { if (t < t0 - 0.12 || now) return; const q = spring(t - t0 + 0.12, 1.9, 7), into = IN(prog(t, NEW - 0.26, NEW)); at(lerp(lerp(sx, fx, q), CX, into), lerp(lerp(1900, fy, q), 1050, into), { r: r + (1 - q) * 1.2, s: 1 - into * 0.8 }, () => { circle(0, 0, 178); fill(BONE); stroke(INK, 10); sprite(im, 0, 0, sz); }); };
  fly(IMG.shield, 200, lp, 215, 830, -300, -0.08); fly(IMG.shoe, 310, pp, 865, 1310, 1400, 0.06);
  grass(t, H + 20, 46, 520, ['#6B4A17', '#8A6120', '#4C3410'], 0, 1, open); grass(t, H + 20, 40, 330, ['#3A270C', '#2A1B08', '#543A12'], 50, 1.3, open * 0.6);
  if (t < lp - 0.36) { title(L.win, t, 400, 200, DAY); } else title(t < pp - 0.3 ? L.logo : t < 24.7 ? L.prod : L.sec, t, 390, 230, t < 24.7 ? DAY : { ...SERI, ...DAY });
  if (t > 21.15 && t < lp - 0.36) species('Winning ad', 'Adverticus maximus', t, 21.15, 1720);
}
function sJoy(t) { const lt = t - S.joy; shot('joy', t, { z: 1.05 + 0.1 * (1 - OUT(prog(lt, 0, 0.5))) + lt * 0.02, shake: 9 }); top_(0.62, 760); title(L.hers, t, 400, 300, SERI); }
function sListen(t) {   // nothing on the plain yet, but the ground is shaking
  const lt = t - S.listen, q = Math.pow(prog(lt, 0.4, 1.7), 2) * 16; plain(t, { z: 1.08 + lt * 0.02, x: Math.sin(t * 61) * q, y: Math.cos(t * 53) * q });
  for (let i = 0; i < 16; i++) dust(((i * 83 + t * 60) % 1300) - 100, 1150 + hash(i) * 20, 60 + 130 * prog(lt, 0.5, 1.7) * hash(i + 3), 0.25, '#E8C48A');
  title(L.listen, t, 420, 280, { ...SERI, ...DAY }); grass(t, H + 20, 40, 300, ['#3A270C', '#2A1B08', '#543A12'], 50, 1.3);
}
// rows of the herd, from the horizon to the lens: [ground y, width, speed, how many]
const ROWS = [[1166, 38, 90, 30], [1180, 54, 120, 23], [1200, 74, 150, 17], [1215, 98, 200, 14], [1262, 132, 270, 11], [1330, 180, 380, 9], [1425, 250, 540, 7], [1560, 350, 760, 5], [1760, 500, 1080, 4]];
function sHerd(t) {
  const lt = t - S.herd, q = 7; plain(t, { z: 1.13, x: Math.sin(t * 47) * q, y: -88 + Math.cos(t * 41) * q }); let id = 0;
  const slow = lt > 4.3 ? 4.3 + (lt - 4.3) * 0.45 : lt;
  ROWS.forEach(([y, w, v, n], r) => { const span = W + w * 3 + 500, start = [-19, -15, -13, -11, -8, -5.5, -3.2, 0.05, 0.4][r];
    for (let i = 0; i < n; i++, id++) { const lead = (slow - start) * v * 1.25 - w - (i * span / n) - hash(id) * span / n * 0.5; if (lead < -w * 1.5) continue; const lap = Math.floor((lead + w * 1.5) / span), x = ((lead + w * 1.5) % span) - w * 1.5, gy = y + (hash(id + 60) - 0.5) * w * 0.3;
      for (let d = 0; d < 3; d++) { const k = ((slow * 1.9 + d / 3 + hash(id)) % 1); dust(x - w * (0.45 + k * 1.1), gy - w * 0.12 * k, w * (0.24 + 0.55 * k), k, '#E9C78F'); }
      beast(x, gy, { im: IMG[POOL[(id * 5 + r + lap * 3) % POOL.length]], w, ph: slow * (10.5 - r * 0.45) + hash(id) * 6 }); }
    if (r < 7) { g.fillStyle = grad(980, 1240, [[0, 'rgba(243,205,140,0)'], [1, `rgba(243,205,140,${0.14 - r * 0.018})`]]); g.fillRect(0, 980, W, H - 980); } });
  if (t < L.hund[0][1] - 0.12) title(L.herd, t, 420, 280, DAY); else if (t < L.magn[0][1] - 0.12) { title(L.hund, t, 340, 200, DAY); title(L.under, t, 510, 128, { ...SERI, c: '#B8330F', max: 900 }); } else title(L.magn, t, 420, 220, { ...SERI, ...DAY });
}
function sDawn(t) { const lt = t - S.dawn; shot('morning', t, { z: 1.1 + lt * 0.02, y: 90, shake: 6 }); if (t < L.rare[0][1] - 0.12) title(L.now, t, 400, 240, { ...SERI, ...DAY }); else title(L.rare, t, 300, 158, { ...SERI, ...DAY }); hud(t, { clock: '05:41', c: DAY.c }); }
function sSleep(t) { const lt = t - S.sleep; shot('sleep', t, { z: 1.06 + lt * 0.03, shake: 3 }); title(L.sleeps, t, 400, 240, { ...SERI, ...DAY }); }
function sEnd(t) {
  const lt = t - S.end; g.fillStyle = grad(0, H, [[0, '#0C1B2E'], [0.62, '#22415A'], [1, '#C98B4B']]); g.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) { const b = 0.4 + 0.6 * Math.abs(Math.sin(t * (0.6 + hash(i)) + i)); g.fillStyle = `rgba(255,246,227,${b.toFixed(2)})`; const r = 2 + hash(i + 7) * 4; g.fillRect(hash(i + 30) * W, hash(i + 90) * 1150, r, r); }
  g.beginPath(); g.moveTo(0, 1560); g.bezierCurveTo(300, 1500, 700, 1600, W, 1530); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); fill('#0E1712');
  FILM.endCard({ t: lt, line: 'Make your ads. Go to bed.', c: BONE, accent: AMBER, sub: '#D8E2EA', y: -170, shade: '#07101C' }); FILM.fan(lt, 0.7, ['a8', 'a4', 'out', 'a6', 'a1'], 1800, 340);
}
function render(t) {
  if (t < S.leaves) sStreet(t); else if (t < S.close) sLeaves(t); else if (t < S.desk) sClose(t); else if (t < S.watch) sDesk(t); else if (t < S.scope) sWatch(t); else if (t < S.wait) sScope(t); else if (t < S.win) sWait(t);
  else if (t < S.joy) sWin(t); else if (t < S.listen) sJoy(t); else if (t < S.herd) sListen(t); else if (t < S.dawn) sHerd(t); else if (t < S.sleep) sDawn(t); else if (t < S.end) sSleep(t); else sEnd(t);
  grain(t, 0.14);
}
const P = {}; ['street', 'leaves', 'close', 'desk', 'eyes', 'joy', 'savannah', 'morning', 'sleep'].forEach(k => { P[k] = `/ads/founder/${k}.webp`; });
TOON.start(TOTAL, render, { win: '/ads/assets/win-shoe.webp', ...P });
