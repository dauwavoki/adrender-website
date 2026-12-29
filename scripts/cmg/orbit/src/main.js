// AdRender ad: "Rendered from orbit". One ad, two cuts: ?view=desktop (1920x1080) and ?view=phone (1080x1920).
import * as THREE from 'three';
import { WORDS, LINES, T, TOTAL, V } from './timeline.js';
import { drawUI, glow, smear, loadMeta, ASSETS, gl, picAt } from './ui.js';
import { buildScene, PX } from './scene.js';
const A = window.AD, { W, H, PHONE, ctx, clamp01, lerp, prog, EASE, IMG, RENDER } = A;
const EZ = { io: EASE.inOut, out: EASE.standard, soft: EASE.premium, lin: k => k, sine: A.sine };

// ---------- camera: every shot aims at a point on the laptop screen (app pixels) ----------
// u, v = what it looks at; w = how many app pixels fit across the frame; yaw / pitch / roll in degrees; f = focus (0 screen, 1 window)
const D = (u, v, w, yaw = 0, pitch = 0, roll = 0, f = 0) => ({ u, v, w, yaw, pitch, roll, f });
// [start, from, to, seconds of the move, easing]. No "from" = carries on from where the last shot ended. With "from" = hard cut.
// The whole path is smoothed afterwards (see SMOOTH), so moves flow into each other.
const c_ = i => T.clicks[i][1];
const wide = [
  [0, D(880, 60, 3700, -17, -1, -1.4, 1), D(850, 90, 3440, -13, 0, -1, 1), 0.55, 'lin'],
  [0.45, null, D(780, 250, 2500, -4, 2, -0.4, 0), 0.5, 'io'],
  [0.8, null, D(690, 390, 1240, 12, 4, 0.7), 0.9, 'io'],
  [T.scroll + 0.2, null, D(850, 360, 980, -13, 3, -0.7), 2.5, 'io'],
  [V(4.0), null, D(720, 400, 1560, 5, 2, 0.4), 1.3, 'io'],
  [T.pick, D(600, 360, 940, 14, 4, 1), D(480, 390, 700, 11, 5, 0.8), 1.7, 'io'],
  [c_(0) - 0.45, null, D(440, 450, 610, 11, 5, 0.6), 0.5, 'io'],
  [c_(0) + 0.1, null, D(320, 480, 640, 12, 4, 0.8), 0.5, 'io'],
  [c_(1) + 0.15, null, D(500, 480, 660, -8, 4, -0.7), 0.95, 'io'],
  [c_(2) + 0.15, null, D(700, 460, 1440, 4, 4, 0.4), 0.85, 'io'],
  [T.cock - 0.1, null, D(355, 735, 800, 13, 8, 1), 0.65, 'io'],
  [T.clone + 0.05, null, D(345, 748, 700, 11, 8, 0.8), 0.6, 'io'],
  [T.brandPop - 0.05, null, D(385, 722, 760, 7, 7, 0.3), 0.7, 'io'],
  [T.product - 0.05, null, D(700, 765, 860, -6, 8, -0.6), 0.6, 'io'],
  [T.pills + 0.3, null, D(1130, 800, 560, -13, 8, -1.2), 0.7, 'io'],
  [T.render - 0.3, null, D(1200, 815, 450, -13, 8, -1.2), 0.45, 'io'],
  [T.wait, D(720, 420, 1640, 7, 3, 0.6), D(720, 405, 1280, 3, 3, 0.2), T.boom - T.wait, 'io'],
  [T.boom, null, D(720, 420, 1540, 1, 3, -0.3), 0.5, 'soft'],
  [T.glide, D(360, 310, 800, 17, 4, 1.2), D(1080, 330, 780, -14, 4, -1), T.tpl - T.glide, 'sine'],
  [T.tpl, D(590, 446, 1600, 8, 3, 0.6), D(570, 446, 1440, 5, 3, 0.3), T.bottle - T.tpl, 'sine'],
  [T.bottle - 0.25, null, D(560, 500, 640, 12, 5, 0.9), 0.7, 'io'],
  [T.colors - 0.2, null, D(625, 610, 600, 6, 5, 0.3), 0.6, 'io'],
  [T.logo - 0.2, null, D(532, 540, 430, 9, 5, 0.6), 0.65, 'io'],
  [T.crazy, D(560, 446, 1480, -8, 3, -0.8), D(565, 446, 1600, -5, 3, -0.5), T.bags - T.crazy, 'lin'],
  [T.bags, D(420, 330, 980, 14, 4, 1.1), D(680, 330, 1050, 8, 4, 0.6), T.shoes - T.bags, 'sine'],
  [T.shoes, D(640, 330, 940, -12, 4, -1), D(740, 330, 970, -10, 4, -0.8), T.perfume - T.shoes, 'lin'],
  [T.perfume, D(570, 340, 960, 14, 4, 1), D(670, 340, 1020, 11, 4, 0.8), T.flood - T.perfume, 'lin'],
  [T.flood, D(720, 420, 1000, -15, 4, -1.2), D(720, 430, 1560, -4, 3, -0.4), 1.9, 'io'],
  [T.flood + 1.7, null, D(720, 420, 2050, 1, 2, 0.1), T.space - T.flood - 1.7, 'io'],
  [T.space - 0.1, null, D(700, -520, 3500, 6, -6, 1, 1), 1.2, 'io'],
  [T.space + 1.0, null, D(740, -500, 3300, 4, -5, 0.7, 1), T.end - T.space - 1.3, 'lin'],
  [T.end - 0.5, null, D(720, 330, 2700, 4, 1, 0.3, 0), 1.0, 'io'],
  [T.end + 0.4, null, D(720, 350, 2440, 1, 2, 0, 0), 3.8, 'io'],
];
const tall = [
  [0, D(900, -40, 2150, -20, -1, -2.2, 1), D(860, 20, 2000, -16, 0, -1.7, 1), 0.55, 'lin'],
  [0.45, null, D(760, 220, 1500, -5, 3, -0.8, 0), 0.5, 'io'],
  [0.8, null, D(570, 430, 780, 14, 5, 1.1), 0.9, 'io'],
  [T.scroll + 0.2, null, D(880, 410, 640, -15, 4, -1.2), 2.5, 'io'],
  [V(4.0), null, D(700, 450, 1080, 6, 3, 0.7), 1.3, 'io'],
  [T.pick, D(550, 390, 660, 16, 5, 1.6), D(460, 390, 500, 13, 6, 1.3), 1.7, 'io'],
  [c_(0) - 0.45, null, D(462, 420, 420, 12, 6, 1), 0.5, 'io'],
  [c_(0) + 0.1, null, D(230, 460, 430, 13, 5, 1.3), 0.5, 'io'],
  [c_(1) + 0.15, null, D(465, 460, 430, -9, 5, -1.1), 0.95, 'io'],
  [c_(2) + 0.15, null, D(520, 520, 980, 6, 5, 0.8), 0.85, 'io'],
  [T.cock - 0.1, null, D(330, 660, 640, 14, 8, 1.5), 0.65, 'io'],
  [T.clone + 0.05, null, D(270, 740, 460, 12, 9, 1.3), 0.6, 'io'],
  [T.brandPop - 0.05, null, D(330, 670, 470, 8, 8, 0.6), 0.7, 'io'],
  [T.product - 0.05, null, D(620, 740, 600, -7, 9, -1), 0.6, 'io'],
  [T.pills + 0.3, null, D(1180, 805, 390, -14, 9, -1.8), 0.7, 'io'],
  [T.render - 0.3, null, D(1240, 825, 310, -14, 9, -1.8), 0.45, 'io'],
  [T.wait, D(560, 440, 1060, 9, 4, 1.3), D(560, 420, 800, 4, 4, 0.5), T.boom - T.wait, 'io'],
  [T.boom, null, D(600, 430, 1000, 2, 4, -0.6), 0.5, 'soft'],
  [T.glide, D(240, 335, 470, 19, 5, 1.8), D(1130, 350, 470, -16, 5, -1.6), T.tpl - T.glide, 'sine'],
  [T.tpl, D(524, 580, 900, 8, 4, 1.1), D(521, 548, 840, 5, 4, 0.6), T.bottle - T.tpl, 'sine'],
  [T.bottle - 0.25, null, D(528, 500, 360, 13, 6, 1.6), 0.7, 'io'],
  [T.colors - 0.2, null, D(618, 618, 370, 6, 6, 0.4), 0.6, 'io'],
  [T.logo - 0.2, null, D(526, 542, 240, 10, 6, 1.1), 0.65, 'io'],
  [T.crazy, D(520, 580, 890, -9, 4, -1.4), D(520, 584, 930, -6, 4, -0.9), T.bags - T.crazy, 'lin'],
  [T.bags, D(290, 345, 460, 15, 5, 1.7), D(690, 345, 480, 8, 5, 1), T.shoes - T.bags, 'sine'],
  [T.shoes, D(420, 345, 450, -13, 5, -1.6), D(560, 345, 465, -10, 5, -1.3), T.perfume - T.shoes, 'lin'],
  [T.perfume, D(480, 345, 450, 15, 5, 1.6), D(660, 345, 470, 11, 5, 1.2), T.flood - T.perfume, 'lin'],
  [T.flood, D(720, 430, 560, -16, 5, -1.8), D(720, 440, 980, -5, 4, -0.7), 1.9, 'io'],
  [T.flood + 1.7, null, D(720, 420, 1240, 1, 3, 0.3), T.space - T.flood - 1.7, 'io'],
  [T.space - 0.1, null, D(740, -560, 2050, 6, -6, 1.6, 1), 1.2, 'io'],
  [T.space + 1.0, null, D(770, -540, 1950, 3, -5, 1, 1), T.end - T.space - 1.3, 'lin'],
  [T.end - 0.5, null, D(720, 300, 1760, 5, 2, 0.6, 0), 1.0, 'io'],
  [T.end + 0.4, null, D(720, 330, 1600, 1, 3, 0, 0), 3.8, 'io'],
];
// SAFE: on a phone, TikTok and Reels put their own buttons and text over the top 270 and the bottom 670 pixels (of 1920) and over the right side low down.
// So words stay between y 270 and 1250, and the action sits a little above the middle: LIFT = how far, as a part of the width.
const SAFE = { top: 270, bottom: 1250, left: 120, right: 780 };
if (PHONE) for (const [at, a, b] of tall) { const lift = at >= T.end - 0.6 ? 0.03 : at >= T.crazy && at < T.bags ? 0 : at >= T.bottle - 0.3 && at < T.crazy ? 0.2 : at >= T.tpl && at < T.bottle - 0.3 ? 0 : 0.13; for (const d of [a, b]) if (d) d.v += lift * d.w * (1 - d.f); }
const SHOTS = (PHONE ? tall : wide).map(([at, from, to, dur, ez]) => ({ at, from, to, dur: Math.max(0.05, dur), ez }));
const keys = ['u', 'v', 'w', 'yaw', 'pitch', 'roll', 'f'], mix = (a, b, k) => Object.fromEntries(keys.map(n => [n, n === 'w' ? Math.exp(lerp(Math.log(a[n]), Math.log(b[n]), k)) : lerp(a[n], b[n], k)]));
SHOTS.forEach((s, i) => { s.cut = !!s.from; if (!s.from) { const p = SHOTS[i - 1]; s.from = mix(p.from, p.to, EZ[p.ez](clamp01((s.at - p.at) / p.dur))); } });
const shotAt = t => { let s = SHOTS[0]; for (const x of SHOTS) if (x.at <= t) s = x; return s; };
const CUTS = SHOTS.filter(s => s.cut).map(s => s.at);
const lastCut = t => { let c = -9; for (const x of CUTS) if (x <= t) c = x; return c; };
// SMOOTH: the path is written out at 120 steps a second and averaged over about a fifth of a second (never across a cut),
// so the camera has no sudden starts or stops.
const HZ = 120, SIG = 0.085, NP = Math.ceil(TOTAL * HZ) + 2, PATH = Object.fromEntries(keys.map(k => [k, new Float32Array(NP)]));
{ const raw = t => { const s = shotAt(t); return mix(s.from, s.to, EZ[s.ez](clamp01((t - s.at) / s.dur))); }, R = Math.ceil(SIG * 3 * HZ), G = []; for (let i = -R; i <= R; i++) G.push(Math.exp(-(i * i) / (2 * SIG * SIG * HZ * HZ))); const gs = G.reduce((a, b) => a + b, 0);
  const ends = [...CUTS.slice(1), TOTAL + 1]; CUTS.forEach((c0, n) => { const a = Math.ceil(c0 * HZ - 1e-6), b = Math.min(NP, Math.ceil(ends[n] * HZ - 1e-6)), pts = []; for (let i = a; i < b; i++) { const c = raw(Math.max(c0, i / HZ)); c.w = Math.log(c.w); pts.push(c); } const m = pts.length; if (!m) return;
    for (const k of keys) { const at = i => i < 0 ? 2 * pts[0][k] - pts[Math.min(m - 1, -i)][k] : i >= m ? 2 * pts[m - 1][k] - pts[Math.max(0, 2 * (m - 1) - i)][k] : pts[i][k]; for (let i = 0; i < m; i++) { let v = 0; for (let j = -R; j <= R; j++) v += at(i + j) * G[j + R]; PATH[k][a + i] = v / gs; } } }); }
function pathAt(t) { const x = Math.max(0, Math.min(NP - 1.001, t * HZ)), i = Math.floor(x), c = {}; let a = i, b = i + 1; const lc = lastCut(t); if (a / HZ < lc - 1e-6) a = b; else if (lastCut(b / HZ) !== lc) b = a; for (const k of keys) c[k] = lerp(PATH[k][a], PATH[k][b], x - i); c.w = Math.exp(c.w); c.f = clamp01(c.f); return c; }
function camera(t) { const c = pathAt(t); // held by hand: a slow, soft sway
  const n = (a, b, c2, p) => Math.sin(t * a + p) * 0.58 + Math.sin(t * b + p * 2.3) * 0.32 + Math.sin(t * c2 + p * 3.7) * 0.10, h = PHONE ? 1 : 0.72, z = Math.min(1.35, Math.pow(c.w / 700, 0.35));
  c.u += n(1.2, 2.3, 4.1, 0.3) * c.w * 0.0095 * h; c.v += n(1.05, 2.6, 4.4, 1.9) * c.w * 0.0095 * h; c.yaw += n(0.8, 1.7, 3.3, 4.2) * 1.05 * h / z; c.pitch += n(0.9, 1.9, 3.1, 2.2) * 0.75 * h / z; c.roll += n(0.7, 1.5, 2.9, 5.5) * 0.55 * h;
  const d = t - T.boom; if (d > 0 && d < 1.2) { const j = Math.exp(-d * 6) * clamp01(d / 0.05); c.v += Math.sin(d * 30) * 13 * j; c.roll += Math.sin(d * 24) * 0.7 * j; } return c; }

// ---------- setup ----------
const VF = PHONE ? 54 : 35, HT = Math.tan(THREE.MathUtils.degToRad(VF / 2)) * W / H, CW = PHONE ? 1408 : 2400, CH = PHONE ? 2368 : 1440;
const ui = document.createElement('canvas'); ui.width = CW; ui.height = CH; const ug = ui.getContext('2d', { alpha: false });
let X = null, Q = 1, flat = false; const v3 = () => new THREE.Vector3(), tgt = v3(), dirL = v3(), pos = v3(), up = v3(), tmp = v3(), q = new THREE.Quaternion();
function init() { X = buildScene({ W, H, uiCanvas: ui, tex: { cabin: IMG.cabin, planet: IMG.planet, sky: IMG.sky } }); X.cam.fov = VF; X.cam.aspect = W / H; X.cam.updateProjectionMatrix(); X.S.updateMatrixWorld(true); }
function place(t) { const c = camera(t), g = X.scr; const dist = c.w * PX / 2 / HT; tgt.set((c.u - 720) * PX, (450 - c.v) * PX, 0); const ya = THREE.MathUtils.degToRad(c.yaw), pi = THREE.MathUtils.degToRad(c.pitch); dirL.set(Math.sin(ya) * Math.cos(pi), Math.sin(pi), Math.cos(ya) * Math.cos(pi)); pos.copy(dirL).multiplyScalar(dist).add(tgt); g.localToWorld(pos); g.localToWorld(tgt); pos.y = Math.max(pos.y, 3.2);
  up.set(0, 1, 0); X.cam.position.copy(pos); X.cam.up.copy(up); X.cam.lookAt(tgt); X.cam.rotateZ(THREE.MathUtils.degToRad(c.roll)); X.cam.near = Math.max(0.6, dist * 0.08); X.cam.updateProjectionMatrix(); X.cam.updateMatrixWorld(true); return { c, dist }; }
const PXY = [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 1], [0, -1], [-1, 0], [1, 0]];
function region() { // the part of the screen the camera sees, so the canvas spends its pixels there
  const inv = tmp.clone(), m = X.scr.matrixWorld.clone().invert(), o = X.cam.position.clone().applyMatrix4(m); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [a, b] of PXY) { inv.set(a * 1.03, b * 1.03, 0.5).unproject(X.cam).applyMatrix4(m).sub(o); if (inv.z >= -1e-4) return [0, 0, 1440, 900]; const k = -o.z / inv.z, u = (o.x + inv.x * k) / PX + 720, v = 450 - (o.y + inv.y * k) / PX; x0 = Math.min(x0, u); x1 = Math.max(x1, u); y0 = Math.min(y0, v); y1 = Math.max(y1, v); }
  x0 = Math.max(0, x0 - 6); y0 = Math.max(0, y0 - 6); x1 = Math.min(1440, x1 + 6); y1 = Math.min(900, y1 + 6); return x1 - x0 < 8 || y1 - y0 < 8 ? null : [x0, y0, x1, y1]; }

const proj = (t, u, v) => { place(t); const p = v3().set((u - 720) * PX, (450 - v) * PX, 0); X.scr.localToWorld(p); p.project(X.cam); return [p.x * 0.5, p.y * 0.5]; };
// ---------- live playback ----------
// Steady: every picture is drawn for the exact moment the display shows it, 60 times a second also on 120 Hz displays.
// When a graphics card can't keep up it first gets a lighter lens, then slightly fewer pixels, then an even 30 a second.
const GAPS_ = []; let gi = 0; window.ORBIT = () => { const g = [...GAPS_].sort((x, y) => x - y), n = g.length; return { level: lvl, frames: n, perSecond: n ? +(1000 * n / g.reduce((x, y) => x + y, 0)).toFixed(1) : 0, median: g[n >> 1], p95: g[Math.floor(n * 0.95)], worst: g[n - 1], late: g.filter(x => x > 20).length }; }; // for checking: how evenly the last 10 seconds played
Object.assign(window.ORBIT, { camera, cuts: CUTS });
let lvl = 0, seen = 0, late = 0, lastF = 0, lastRaw = -1; const LEVELS = [[28, 1, 12.9], [14, 1, 12.9], [12, 0.85, 12.9], [10, 0.72, 12.9], [10, 0.72, 29]];
function setLevel(n) { lvl = n; X.post.uniforms.taps.value = LEVELS[n][0]; if (Q !== LEVELS[n][1]) { Q = LEVELS[n][1]; X.setQ(Q); } seen = late = 0; }
function live(t) {
  if (t === lastRaw) return; const now = performance.now(), f = document.timeline && document.timeline.currentTime || now, gap = f - lastF; if (gap >= 0 && gap < LEVELS[lvl][2]) return; lastF = f; lastRaw = t; if (gap < 400) { GAPS_[gi++ % 600] = gap; }
  if (!document.hidden && gap < 400) { seen++; if (gap > LEVELS[lvl][2] + 9) late++; if (seen >= 150) { if (late / seen > 0.12 && lvl < LEVELS.length - 1) setLevel(lvl + 1); else seen = late = 0; } }
  paint(Math.max(0, Math.min(TOTAL - 1e-3, t - Math.max(0, Math.min(40, now - f)) / 1000)));
}
const draw = t => RENDER || flat || !warm ? paint(t) : live(t);
function paint(t) {
  if (flat) { ctx.setTransform(W / 1440 * A.SCALE, 0, 0, W / 1440 * A.SCALE, 0, (H - W * 0.625) / 2 * A.SCALE); ctx.__sx = W / 1440; drawUI(ctx, t); A.begin(ctx); overlay(t); return; } // no WebGL: just the screen
  scene(t); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(X.R.domElement, 0, 0, A.cv.width, A.cv.height); A.begin(ctx); overlay(t);
}
function scene(t) {
  if (!X) init();
  // how far the picture slides during one frame (movement blur), measured at the point the camera looks at
  const dt = 1 / 60, c0 = camera(t), a = proj(t - dt / 2, c0.u, c0.v), b = proj(t + dt / 2, c0.u, c0.v), lc = lastCut(t); let vx = (b[0] - a[0]) * 0.5, vy = (b[1] - a[1]) * 0.5; if (t - lc < 0.02 || lastCut(t + dt) !== lc) vx = vy = 0; const vm = Math.hypot(vx * W, vy * H), vk = vm > 12 ? Math.min(1, (vm - 12) / vm, 60 / vm) : 0; vx *= vk; vy *= vk; // slow moves stay perfectly sharp
  const { c, dist } = place(t), r = region();
  if (r) { const sx = CW / (r[2] - r[0]), sy = CH / (r[3] - r[1]); ug.setTransform(sx, 0, 0, sy, -r[0] * sx, -r[1] * sy); ug.globalAlpha = 1; drawUI(ug, t); X.uiT.needsUpdate = true; X.scrM.uniforms.reg.value.set(r[0] / 1440, r[1] / 900, r[2] / 1440, r[3] / 900); }
  const p = picAt(t); if (p) X.setPic(p[0], IMG['h:' + p[0]], p.slice(1)); else X.setPic(null);
  // light and floating things
  const g = glow(t); X.sl.color.setRGB(g[0], g[1], g[2]); X.sl.intensity = 7.5; X.scrM.uniforms.time.value = t; X.scrM.uniforms.smear.value.set(...smear(t)); X.skyM.uniforms.t.value = t; const pt = t / TOTAL; X.skyM.uniforms.pc.value.set(PHONE ? lerp(0.13, -0.16, pt) : lerp(0.20, -0.20, pt), (PHONE ? 0.055 : 0.045) - 0.03 * prog(t, T.space - 1, T.space + 0.4) + (PHONE ? 0.075 : 0.03) * EASE.inOut(prog(t, T.end - 0.4, T.end + 0.6)), PHONE ? 0.165 : 0.175);
  X.wall.material.uniforms.k.value = 0.92 + 0.05 * Math.sin(t * 0.9);
  X.pen.position.set(-34 + t * 0.42, 27 + Math.sin(t * 0.5) * 1.6, -38 + t * 0.1); X.pen.rotation.set(0.5 + t * 0.17, t * 0.11, 0.9 + t * 0.23);
  const bt = t - T.space; X.wob.value = t; X.blob.position.set(17.5 - bt * 1.9, 33 + Math.sin(t * 0.7) * 0.8, -19); X.blob.scale.setScalar(1.75 + 0.05 * Math.sin(t * 3)); X.drops.forEach((d, i) => d.position.set(20.6 + i * 1.5 - bt * 1.9, 34.6 - i * 1.1 + Math.sin(t * 0.8 + i) * 0.4, -19.5 + i * 0.8));
  // focus: the laptop screen is always sharp; the room behind it is soft, and finds its focus when she looks up
  const far = X.cam.position.distanceTo(tmp.set(X.cam.position.x * 0.3, 40, -88)), U = X.post.uniforms;
  U.foc.value = lerp(dist, far, c.f); U.ap.value = Q * (PHONE ? 1500 : 1150) * lerp(0.42, 1, clamp01((dist - 14) / 26)) * (dist < 9 ? dist / 9 : 1); U.mx.value = 24 * Q; U.vel.value.set(vx, vy); U.time.value = t; U.hold.value = 1 - EASE.inOut(prog(c.f, 0.05, 0.9));
  U.exp_.value = 1.04 * (1 + (t >= T.boom ? 0.5 * Math.exp(-(t - T.boom) * 9) : 0));
  X.render();
}

// ---------- words on top ----------
const LN = []; { let i = 0; for (const n of LINES) { const w = WORDS.slice(i, i + n); if (w.length) LN.push(w); i += n; } }
const CAP = PHONE ? { x: 500, y: 1200, size: 76, max: 560 } : { x: W / 2, y: 985, size: 60, max: W * 0.8 };
let cut = false; function shortLines() { // phone: long lines are split into short ones that fit the safe area
  cut = true; if (!PHONE) return; const g = ctx; g.save(); g.font = `800 ${CAP.size}px Inter`; g.letterSpacing = `${-0.03 * CAP.size}px`; const wd = l => l.reduce((a, w) => a + g.measureText(w[0]).width + CAP.size * 0.26, -CAP.size * 0.26);
  const out = []; for (const l of LN) { let n = 1, best = [l]; while (n < l.length && Math.max(...best.map(wd)) > CAP.max) { n++; const per = wd(l) / n; best = []; let row = []; for (const w of l) { if (row.length && best.length < n - 1 && wd([...row, w]) > per * 1.08) { best.push(row); row = []; } row.push(w); } best.push(row); } out.push(...best); } g.restore(); LN.splice(0, LN.length, ...out); }
function pill(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function caption(t) { if (!cut) shortLines();
  const li = LN.findIndex((l, k) => t >= l[0][1] - 0.03 && t < (LN[k + 1] ? Math.min(LN[k + 1][0][1] - 0.03, l[l.length - 1][2] + 0.45) : l[l.length - 1][2] + 0.3)); if (li < 0) return; const l = LN[li], g = ctx, boom = /^boom/i.test(l[0][0]), one = l.length === 1 && !boom; if (one && t > T.end) return;
  let size = CAP.size * (boom ? 2 : 1); g.save(); g.font = `800 ${size}px Inter`; g.letterSpacing = `${-0.03 * size}px`; g.textBaseline = 'alphabetic'; const gap = size * 0.26, txt = l.map(w => w[0]); let ws = txt.map(w => g.measureText(w).width), tot = ws.reduce((a, b) => a + b, 0) + gap * (l.length - 1); const maxW = CAP.max; if (tot > maxW) { size *= maxW / tot; g.font = `800 ${size}px Inter`; g.letterSpacing = `${-0.03 * size}px`; ws = txt.map(w => g.measureText(w).width); tot = ws.reduce((a, b) => a + b, 0) + size * 0.26 * (l.length - 1); }
  const k = EASE.energetic(prog(t, l[0][1] - 0.03, l[0][1] + 0.13)), y = CAP.y; g.translate(CAP.x, y); g.scale(0.8 + 0.2 * k, 0.8 + 0.2 * k); if (boom) g.rotate(-0.05); let x = -tot / 2;
  l.forEach((w, i) => { const on = t >= w[1] - 0.02 && t < (l[i + 1] ? l[i + 1][1] - 0.02 : 99); if (on) { const p = EASE.energetic(prog(t, w[1] - 0.02, w[1] + 0.12)), px = size * 0.2, ph = size * 1.16, gr = g.createLinearGradient(x - px, 0, x + ws[i] + px, 0); gr.addColorStop(0, '#7b4fd4'); gr.addColorStop(1, '#d6409f'); g.save(); g.translate(x + ws[i] / 2, -size * 0.35); g.scale(0.86 + 0.14 * p, 0.86 + 0.14 * p); g.fillStyle = gr; pill(g, -ws[i] / 2 - px, -ph / 2, ws[i] + px * 2, ph, size * 0.24); g.fill(); g.restore(); }
    g.lineJoin = 'round'; if (!on) { g.strokeStyle = 'rgba(8,6,12,.92)'; g.lineWidth = size * 0.2; g.strokeText(txt[i], x, 0); } g.fillStyle = '#fff'; g.fillText(txt[i], x, 0); x += ws[i] + size * 0.26; }); g.restore();
}
function tag(t, a, b, text, dark) { if (t < a || t >= b) return; const g = ctx, s = PHONE ? 62 : 50, k = EASE.energetic(prog(t, a, a + 0.16)); g.save(); g.font = `800 ${s}px Inter`; g.letterSpacing = `${-0.03 * s}px`; const w = g.measureText(text).width; g.translate(PHONE ? W / 2 : W * 0.755, PHONE ? 292 : 190); g.rotate(dark ? -0.045 : 0.04); g.scale(k, k); g.fillStyle = dark ? '#fff' : '#121015'; if (!dark) { const gr = g.createLinearGradient(-w / 2, 0, w / 2, 0); gr.addColorStop(0, '#7b4fd4'); gr.addColorStop(0.55, '#d6409f'); gr.addColorStop(1, '#f08a3d'); g.fillStyle = gr; } pill(g, -w / 2 - s * 0.45, -s * 0.78, w + s * 0.9, s * 1.5, s * 0.34); g.fill(); g.fillStyle = dark ? '#121015' : '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 0); g.restore(); }
function safeBox() { const g = ctx; g.save(); g.fillStyle = 'rgba(255,60,60,.28)'; g.fillRect(0, 0, W, SAFE.top); g.fillRect(0, SAFE.bottom, W, H - SAFE.bottom); g.fillRect(SAFE.right, 840, W - SAFE.right, SAFE.bottom - 840); g.restore(); } // ?safe=1 shows what the apps cover
function overlay(t) { if (PHONE && A.q.has('safe')) safeBox(); tag(t, T.tpl + 0.1, T.mine, 'the template', true); tag(t, T.mine + 0.02, T.bottle, 'mine', false); caption(t); }

window.TOTAL = TOTAL;
let warm = false; const breathe = () => new Promise(r => setTimeout(r, 0));
async function boot() {
  await loadMeta(); const three = { cabin: '/ads/orbit/cabin.webp', planet: '/ads/orbit/planet.webp', sky: '/ads/orbit/sky.webp' };
  await Promise.all([A.load({ ...ASSETS, ...three }), ...['500', '600', '700', '800'].map(w => document.fonts.load(`${w} 40px Inter`).catch(() => {}))]);
  await Promise.all(Object.keys(ASSETS).filter(k => k !== 'logoMark' && IMG[k]).map(async k => { if (k.startsWith('h:')) await IMG[k].decode().catch(() => {}); else IMG[k] = await createImageBitmap(IMG[k]); })); // decoded up front
  try { gl.pic = true; init(); X.post.uniforms.taps.value = RENDER ? 44 : LEVELS[0][0];
    if (!RENDER) { paint(0); const t0 = performance.now(); // the first picture shows at once; then every screen is drawn once out of sight, so nothing has to load while it plays
      for (const t of [0.9, 1.8, 2.6, 3.3, 4.2, 5, 5.6, T.pick + 0.5, ...T.clicks.map(c => c[1] - 0.02), T.cock + 0.1, T.menu + 0.05, T.peek + 0.1, T.clone + 0.2, T.brandPop + 0.1, T.brand + 0.1, T.prodPop + 0.1, T.product + 0.05, ...[0.02, 0.11, 0.2, 0.29, 0.5].map(d => T.pills + d), T.render + 0.1, T.render + 0.3, T.wait + 0.3, T.boom + 0.2, T.glide + 0.2, T.tpl - 0.1, T.tpl + 0.5, T.mine + 0.5, T.logo + 0.3, T.crazy + 0.1, T.crazy + 0.5, T.crazy + 0.8, T.bags + 1.4, T.shoes + 0.5, T.perfume + 0.8, T.flood + 0.3, T.flood + 1.2, T.flood + 2, T.flood + 2.9, T.space + 0.5, T.space + 1.5, T.end + 0.2, T.end + 2]) { scene(t); await breathe(); if (performance.now() - t0 > 5000) break; } } } catch (e) { console.warn('no 3D here', e); gl.pic = false; flat = true; }
  warm = true; A.start(TOTAL, draw, {}); return window.ready;
}
window.ready = boot();
