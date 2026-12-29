// AdRender ad: "Rendered from orbit". One ad, two cuts: ?view=desktop (1920x1080) and ?view=phone (1080x1920).
import * as THREE from 'three';
import { WORDS, LINES, T, TOTAL, V } from './timeline.js';
import { drawUI, glow, smear, loadMeta, ASSETS } from './ui.js';
import { buildScene, PX } from './scene.js';
const A = window.AD, { W, H, PHONE, ctx, clamp01, lerp, prog, EASE, IMG, RENDER } = A;
const EZ = { io: EASE.inOut, out: EASE.standard, soft: EASE.premium, lin: k => k, whip: A.bezier(0.7, 0, 0.12, 1), pop: EASE.energetic };

// ---------- camera: every shot aims at a point on the laptop screen (app pixels) ----------
// u, v = what it looks at; w = how many app pixels fit across the frame; yaw / pitch / roll in degrees; f = focus (0 screen, 1 window)
const D = (u, v, w, yaw = 0, pitch = 0, roll = 0, f = 0) => ({ u, v, w, yaw, pitch, roll, f });
// [start, from, to, seconds of the move, easing]. No "from" = carries on from where the last shot ended. `cut` = hard cut.
const wide = [
  [0, D(880, 60, 3700, -17, -1, -1.6, 1), D(850, 90, 3540, -14, 0, -1.2, 1), 0.42, 'lin'],
  [0.42, null, D(830, 130, 3300, -11, 1, -1, 0), 0.32, 'io'],
  [0.74, null, D(690, 380, 1240, 15, 4, 0.8), 0.62, 'whip'],
  [T.scroll + 0.05, null, D(860, 350, 900, -19, 3, -1), 2.05, 'io'],
  [V(4.05), null, D(720, 400, 1560, 7, 2, 0.6), 0.7, 'whip'],
  [V(4.8), null, D(720, 410, 1500, 5, 2, 0.4), 0.55, 'lin'],
  [T.pick, D(610, 350, 980, 17, 5, 1.2), D(470, 370, 640, 13, 5, 1), 1.75, 'io'],
  [T.clicks[0][1] - 0.18, null, D(456, 440, 540, 11, 5, 0.6), 0.3, 'whip'],
  [T.clicks[0][1] + 0.14, null, D(262, 500, 560, 15, 4, 1), 0.42, 'whip'],
  [T.clicks[1][1] + 0.18, null, D(500, 470, 640, -15, 4, -1.2), 0.62, 'whip'],
  [T.clicks[2][1] - 0.2, null, D(470, 500, 530, -13, 5, -1), 0.3, 'whip'],
  [T.clicks[2][1] + 0.26, null, D(700, 460, 1500, 6, 4, 0.6), 0.45, 'whip'],
  [T.clicks[4][1] + 0.1, null, D(640, 480, 1330, 9, 5, 0.8), 1.0, 'io'],
  [T.cock - 0.06, null, D(330, 672, 760, 19, 8, 1.4), 0.36, 'whip'],
  [T.menu + 0.1, null, D(335, 690, 720, 16, 8, 1.2), 0.5, 'io'],
  [T.clone - 0.02, null, D(350, 792, 640, 13, 9, 1), 0.34, 'whip'],
  [T.clone + 0.36, null, D(300, 690, 600, 11, 7, 0.6), 0.34, 'io'],
  [T.brand + 0.08, null, D(380, 640, 580, 5, 6, 0), 0.4, 'io'],
  [T.product + 0.05, null, D(640, 740, 800, -8, 8, -0.8), 0.45, 'whip'],
  [T.pills + 0.42, null, D(1190, 800, 470, -18, 9, -1.6), 0.45, 'whip'],
  [T.render - 0.1, null, D(1235, 830, 360, -17, 9, -1.6), 0.24, 'out'],
  [T.wait, D(720, 420, 1640, 8, 3, 0.8), D(720, 400, 1240, 4, 3, 0.2), T.boom - T.wait, 'io'],
  [T.boom, null, D(720, 420, 1600, 3, 3, -0.4), 0.26, 'out'],
  [T.glide, D(330, 300, 720, 25, 4, 1.8), D(1120, 330, 700, -20, 4, -1.4), T.tpl - T.glide, 'io'],
  [T.tpl, D(600, 446, 1690, 9, 3, 0.8), D(590, 446, 1610, 8, 3, 0.6), T.mine - T.tpl, 'lin'],
  [T.mine, D(590, 446, 1610, 8, 3, 0.6), D(570, 450, 1440, 6, 3, 0.3), 0.9, 'out'],
  [T.bottle, D(528, 500, 560, 16, 6, 1.6), D(526, 520, 440, 13, 6, 1.2), 0.7, 'out'],
  [T.colors, D(650, 700, 520, -18, 6, -1.6), D(690, 720, 430, -15, 6, -1.2), 0.62, 'out'],
  [T.logo, D(524, 545, 250, 14, 7, 1.4), D(523, 540, 172, 10, 6, 0.8), 0.8, 'out'],
  [T.crazy, D(560, 446, 1420, -9, 3, -1), D(570, 446, 1640, -6, 3, -0.6), 0.95, 'out'],
  [T.bags, D(360, 330, 960, 18, 4, 1.4), D(690, 330, 1050, 8, 4, 0.6), T.shoes - T.bags, 'io'],
  [T.shoes, D(560, 330, 900, -16, 4, -1.4), D(760, 330, 980, -10, 4, -0.8), T.perfume - T.shoes, 'out'],
  [T.perfume, D(560, 340, 940, 19, 4, 1.4), D(660, 340, 1040, 12, 4, 0.8), T.flood - T.perfume, 'out'],
  [T.flood, D(720, 420, 900, -21, 4, -1.6), D(720, 430, 1560, -4, 3, -0.4), 1.9, 'io'],
  [T.flood + 1.9, null, D(720, 420, 2050, 2, 2, 0.2), T.space - T.flood - 1.9, 'io'],
  [T.space, null, D(700, -520, 3500, 7, -6, 1.2, 1), 1.0, 'whip'],
  [T.space + 1.0, null, D(740, -500, 3300, 4, -5, 0.8, 1), T.end - T.space - 1.3, 'lin'],
  [T.end - 0.3, null, D(720, 330, 2700, 5, 1, 0.4, 0), 0.7, 'whip'],
  [T.end + 0.4, null, D(720, 350, 2440, 1, 2, 0, 0), 3.8, 'io'],
];
const tall = [
  [0, D(900, -40, 2150, -20, -1, -2.6, 1), D(860, 20, 2020, -17, 0, -2, 1), 0.42, 'lin'],
  [0.42, null, D(900, 120, 1900, -14, 2, -1.4, 0), 0.32, 'io'],
  [0.74, null, D(560, 420, 760, 18, 5, 1.4), 0.62, 'whip'],
  [T.scroll + 0.05, null, D(900, 400, 600, -20, 4, -1.6), 2.05, 'io'],
  [V(4.05), null, D(700, 450, 1080, 8, 3, 1), 0.7, 'whip'],
  [V(4.8), null, D(700, 450, 1020, 6, 3, 0.8), 0.55, 'lin'],
  [T.pick, D(560, 390, 660, 20, 6, 2), D(452, 380, 440, 15, 6, 1.6), 1.75, 'io'],
  [T.clicks[0][1] - 0.18, null, D(462, 420, 330, 12, 6, 1.2), 0.3, 'whip'],
  [T.clicks[0][1] + 0.14, null, D(196, 460, 380, 17, 5, 1.8), 0.42, 'whip'],
  [T.clicks[1][1] + 0.18, null, D(470, 440, 420, -16, 5, -2), 0.62, 'whip'],
  [T.clicks[2][1] - 0.2, null, D(462, 470, 340, -13, 6, -1.6), 0.3, 'whip'],
  [T.clicks[2][1] + 0.26, null, D(560, 520, 1080, 8, 5, 1), 0.45, 'whip'],
  [T.clicks[4][1] + 0.1, null, D(430, 560, 860, 12, 6, 1.4), 1.0, 'io'],
  [T.cock - 0.06, null, D(330, 640, 680, 18, 8, 2), 0.36, 'whip'],
  [T.menu + 0.1, null, D(300, 660, 600, 14, 8, 1.6), 0.5, 'io'],
  [T.clone - 0.02, null, D(226, 800, 370, 13, 10, 1.6), 0.34, 'whip'],
  [T.clone + 0.36, null, D(280, 680, 420, 12, 8, 1.2), 0.34, 'io'],
  [T.brand + 0.08, null, D(374, 640, 400, 6, 7, 0.4), 0.4, 'io'],
  [T.product + 0.05, null, D(560, 730, 560, -9, 9, -1.2), 0.45, 'whip'],
  [T.pills + 0.42, null, D(1220, 810, 330, -18, 10, -2.4), 0.45, 'whip'],
  [T.render - 0.1, null, D(1256, 838, 240, -17, 10, -2.4), 0.24, 'out'],
  [T.wait, D(560, 440, 1060, 10, 4, 1.6), D(560, 420, 760, 5, 4, 0.6), T.boom - T.wait, 'io'],
  [T.boom, null, D(600, 430, 1040, 4, 4, -0.8), 0.26, 'out'],
  [T.glide, D(200, 330, 430, 26, 5, 2.4), D(1160, 350, 440, -22, 5, -2.2), T.tpl - T.glide, 'io'],
  [T.tpl, D(524, 440, 800, 9, 4, 1.4), D(522, 440, 750, 8, 4, 1.2), T.mine - T.tpl, 'lin'],
  [T.mine, D(522, 440, 750, 8, 4, 1.2), D(520, 440, 690, 5, 4, 0.6), 0.9, 'out'],
  [T.bottle, D(526, 480, 360, 17, 7, 2.4), D(526, 510, 270, 13, 7, 1.8), 0.7, 'out'],
  [T.colors, D(690, 690, 340, -20, 7, -2.6), D(704, 716, 260, -16, 7, -2), 0.62, 'out'],
  [T.logo, D(524, 545, 170, 15, 8, 2.4), D(523, 542, 108, 10, 7, 1.4), 0.8, 'out'],
  [T.crazy, D(520, 440, 700, -10, 4, -1.8), D(520, 440, 860, -6, 4, -1), 0.95, 'out'],
  [T.bags, D(240, 345, 440, 20, 5, 2.2), D(720, 345, 470, 8, 5, 1), T.shoes - T.bags, 'io'],
  [T.shoes, D(330, 345, 430, -18, 5, -2.2), D(610, 345, 460, -11, 5, -1.4), T.perfume - T.shoes, 'out'],
  [T.perfume, D(420, 345, 430, 20, 5, 2.2), D(700, 345, 470, 13, 5, 1.4), T.flood - T.perfume, 'out'],
  [T.flood, D(720, 430, 540, -22, 5, -2.4), D(720, 440, 980, -5, 4, -0.8), 1.9, 'io'],
  [T.flood + 1.9, null, D(720, 420, 1240, 2, 3, 0.4), T.space - T.flood - 1.9, 'io'],
  [T.space, null, D(740, -560, 2050, 7, -6, 2, 1), 1.0, 'whip'],
  [T.space + 1.0, null, D(770, -540, 1950, 3, -5, 1.2, 1), T.end - T.space - 1.3, 'lin'],
  [T.end - 0.3, null, D(720, 300, 1760, 6, 2, 0.8, 0), 0.7, 'whip'],
  [T.end + 0.4, null, D(720, 330, 1600, 1, 3, 0, 0), 3.8, 'io'],
];
const SHOTS = (PHONE ? tall : wide).map(([at, from, to, dur, ez]) => ({ at, from, to, dur: Math.max(0.05, dur), ez }));
const keys = ['u', 'v', 'w', 'yaw', 'pitch', 'roll', 'f'], mix = (a, b, k) => Object.fromEntries(keys.map(n => [n, n === 'w' ? Math.exp(lerp(Math.log(a[n]), Math.log(b[n]), k)) : lerp(a[n], b[n], k)]));
SHOTS.forEach((s, i) => { s.cut = !!s.from; if (!s.from) { const p = SHOTS[i - 1]; s.from = mix(p.from, p.to, EZ[p.ez](clamp01((s.at - p.at) / p.dur))); } });
const shotAt = t => { let s = SHOTS[0]; for (const x of SHOTS) if (x.at <= t) s = x; return s; };
const CUTS = SHOTS.filter(s => s.cut).map(s => s.at);
const lastCut = t => { let c = -9; for (const x of CUTS) if (x <= t) c = x; return c; };
function camera(t) { const s = shotAt(t), c = mix(s.from, s.to, EZ[s.ez](clamp01((t - s.at) / s.dur))); // held by hand: slow sway, small shake, breathing
  const n = (a, b, c2, p) => Math.sin(t * a + p) * 0.5 + Math.sin(t * b + p * 2.3) * 0.32 + Math.sin(t * c2 + p * 3.7) * 0.18, h = PHONE ? 1 : 0.72, z = Math.min(1.35, Math.pow(c.w / 700, 0.35));
  c.u += n(1.7, 3.9, 9.1, 0.3) * c.w * 0.0115 * h; c.v += n(1.5, 4.3, 8.3, 1.9) * c.w * 0.012 * h; c.yaw += n(0.9, 2.3, 6.1, 4.2) * 1.15 * h / z; c.pitch += n(1.1, 2.7, 5.3, 2.2) * 0.85 * h / z; c.roll += n(0.8, 2.1, 4.7, 5.5) * 0.6 * h;
  const j = Math.exp(-Math.max(0, t - T.boom) * 6.5) * (t >= T.boom ? 1 : 0); c.u += Math.sin(t * 71) * 26 * j; c.v += Math.cos(t * 83) * 24 * j; c.roll += Math.sin(t * 59) * 1.6 * j;
  for (const [, s2] of T.clicks) { const d = t - s2; if (d > 0 && d < 0.2) c.w *= 1 - 0.02 * Math.sin(Math.PI * d / 0.2); } return c; }

// ---------- setup ----------
const VF = PHONE ? 54 : 35, HT = Math.tan(THREE.MathUtils.degToRad(VF / 2)) * W / H, CW = PHONE ? 1280 : 2048, CH = PHONE ? 2048 : 1280;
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
// live playback: watch the frame time and lower the 3D resolution one step when the graphics card can't keep up
let seen = 0, slow = 0, lastF = 0; const STEPS = [1, 0.8, 0.64, 0.5];
function pace() { const n = performance.now(), d = n - lastF; lastF = n; if (document.hidden || d > 400) return; if (++seen < 20) return; slow = slow * 0.94 + d * 0.06; if (seen > 60 && slow > 27 && STEPS.indexOf(Q) < STEPS.length - 1) { Q = STEPS[STEPS.indexOf(Q) + 1]; X.setQ(Q); seen = 0; slow = 0; } }
function draw(t) {
  if (flat) { ctx.setTransform(W / 1440 * A.SCALE, 0, 0, W / 1440 * A.SCALE, 0, (H - W * 0.625) / 2 * A.SCALE); ctx.__sx = W / 1440; drawUI(ctx, t); A.begin(ctx); overlay(t); return; } // no WebGL: just the screen
  if (!X) init(); if (!RENDER && warm) pace();
  // how far the picture slides during one frame (movement blur), measured at the point the camera looks at
  const dt = 1 / 60, c0 = camera(t), a = proj(t - dt / 2, c0.u, c0.v), b = proj(t + dt / 2, c0.u, c0.v), lc = lastCut(t); let vx = (b[0] - a[0]) * 0.9, vy = (b[1] - a[1]) * 0.9; if (t - lc < 0.02 || lastCut(t + dt) !== lc) vx = vy = 0; const vm = Math.hypot(vx, vy); if (vm > 0.09) { vx *= 0.09 / vm; vy *= 0.09 / vm; }
  const { c, dist } = place(t), r = region();
  if (r) { const sx = CW / (r[2] - r[0]), sy = CH / (r[3] - r[1]); ug.setTransform(sx, 0, 0, sy, -r[0] * sx, -r[1] * sy); ug.__sx = Math.min(sx, sy); ug.globalAlpha = 1; drawUI(ug, t); X.uiT.needsUpdate = true; X.scrM.uniforms.reg.value.set(r[0] / 1440, r[1] / 900, r[2] / 1440, r[3] / 900); }
  // light and floating things
  const g = glow(t); X.sl.color.setRGB(g[0], g[1], g[2]); X.sl.intensity = 7.5; X.scrM.uniforms.time.value = t; X.scrM.uniforms.smear.value.set(...smear(t)); X.skyM.uniforms.t.value = t; const pt = t / TOTAL; X.skyM.uniforms.pc.value.set(PHONE ? lerp(0.13, -0.16, pt) : lerp(0.20, -0.20, pt), (PHONE ? 0.055 : 0.045) - 0.03 * prog(t, T.space - 1, T.space + 0.4) + (PHONE ? 0.075 : 0.03) * EASE.inOut(prog(t, T.end - 0.4, T.end + 0.6)), PHONE ? 0.165 : 0.175);
  X.wall.material.uniforms.k.value = 0.92 + 0.05 * Math.sin(t * 0.9);
  X.pen.position.set(-34 + t * 0.42, 27 + Math.sin(t * 0.5) * 1.6, -38 + t * 0.1); X.pen.rotation.set(0.5 + t * 0.17, t * 0.11, 0.9 + t * 0.23);
  const bt = t - T.space; X.wob.value = t; X.blob.position.set(17.5 - bt * 1.9, 33 + Math.sin(t * 0.7) * 0.8, -19); X.blob.scale.setScalar(1.75 + 0.05 * Math.sin(t * 3)); X.drops.forEach((d, i) => d.position.set(20.6 + i * 1.5 - bt * 1.9, 34.6 - i * 1.1 + Math.sin(t * 0.8 + i) * 0.4, -19.5 + i * 0.8));
  // focus: finds its way back after every cut, like a phone
  const far = X.cam.position.distanceTo(tmp.set(X.cam.position.x * 0.3, 40, -88)), since = t - lc, hunt = lc > 0 ? (PHONE ? 0.16 : 0.06) * Math.exp(-since * 9) * Math.cos(since * 19) : 0, U = X.post.uniforms;
  U.foc.value = lerp(dist, far, c.f) * (1 + hunt); U.ap.value = Q * (PHONE ? 1500 : 1150) * lerp(0.42, 1, clamp01((dist - 14) / 26)) * (dist < 9 ? dist / 9 : 1); U.mx.value = 24 * Q; U.vel.value.set(vx, vy); U.time.value = t;
  U.exp_.value = 1.04 * (1 + (lc > 0 && PHONE ? 0.16 * Math.exp(-since * 8) : 0)) * (1 + (t >= T.boom ? 0.75 * Math.exp(-(t - T.boom) * 9) : 0));
  X.render(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(X.R.domElement, 0, 0, A.cv.width, A.cv.height);
  A.begin(ctx); overlay(t);
}

// ---------- words on top ----------
const LN = []; { let i = 0; for (const n of LINES) { const w = WORDS.slice(i, i + n); if (w.length) LN.push(w); i += n; } }
function pill(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
function caption(t) {
  const li = LN.findIndex((l, k) => t >= l[0][1] - 0.03 && t < (LN[k + 1] ? Math.min(LN[k + 1][0][1] - 0.03, l[l.length - 1][2] + 0.45) : l[l.length - 1][2] + 0.3)); if (li < 0) return; const l = LN[li], g = ctx, boom = /^boom/i.test(l[0][0]), one = l.length === 1 && !boom; if (one && t > T.end) return;
  let size = (PHONE ? 78 : 60) * (boom ? 2 : 1); g.save(); g.font = `800 ${size}px Inter`; g.letterSpacing = `${-0.03 * size}px`; g.textBaseline = 'alphabetic'; const gap = size * 0.26, txt = l.map(w => w[0]); let ws = txt.map(w => g.measureText(w).width), tot = ws.reduce((a, b) => a + b, 0) + gap * (l.length - 1); const maxW = W * (PHONE ? 0.86 : 0.8); if (tot > maxW) { size *= maxW / tot; g.font = `800 ${size}px Inter`; g.letterSpacing = `${-0.03 * size}px`; ws = txt.map(w => g.measureText(w).width); tot = ws.reduce((a, b) => a + b, 0) + size * 0.26 * (l.length - 1); }
  const k = EASE.energetic(prog(t, l[0][1] - 0.03, l[0][1] + 0.13)), y = PHONE ? 1500 : 985; g.translate(W / 2, y); g.scale(0.8 + 0.2 * k, 0.8 + 0.2 * k); if (boom) g.rotate(-0.05); let x = -tot / 2;
  l.forEach((w, i) => { const on = t >= w[1] - 0.02 && t < (l[i + 1] ? l[i + 1][1] - 0.02 : 99); if (on) { const p = EASE.energetic(prog(t, w[1] - 0.02, w[1] + 0.12)), px = size * 0.2, ph = size * 1.16, gr = g.createLinearGradient(x - px, 0, x + ws[i] + px, 0); gr.addColorStop(0, '#7b4fd4'); gr.addColorStop(1, '#d6409f'); g.save(); g.translate(x + ws[i] / 2, -size * 0.35); g.scale(0.86 + 0.14 * p, 0.86 + 0.14 * p); g.fillStyle = gr; pill(g, -ws[i] / 2 - px, -ph / 2, ws[i] + px * 2, ph, size * 0.24); g.fill(); g.restore(); }
    g.lineJoin = 'round'; if (!on) { g.strokeStyle = 'rgba(8,6,12,.92)'; g.lineWidth = size * 0.2; g.strokeText(txt[i], x, 0); } g.fillStyle = '#fff'; g.fillText(txt[i], x, 0); x += ws[i] + size * 0.26; }); g.restore();
}
function tag(t, a, b, text, dark) { if (t < a || t >= b) return; const g = ctx, s = PHONE ? 62 : 50, k = EASE.energetic(prog(t, a, a + 0.16)); g.save(); g.font = `800 ${s}px Inter`; g.letterSpacing = `${-0.03 * s}px`; const w = g.measureText(text).width; g.translate(PHONE ? W / 2 : W * 0.755, PHONE ? 250 : 190); g.rotate(dark ? -0.045 : 0.04); g.scale(k, k); g.fillStyle = dark ? '#fff' : '#121015'; if (!dark) { const gr = g.createLinearGradient(-w / 2, 0, w / 2, 0); gr.addColorStop(0, '#7b4fd4'); gr.addColorStop(0.55, '#d6409f'); gr.addColorStop(1, '#f08a3d'); g.fillStyle = gr; } pill(g, -w / 2 - s * 0.45, -s * 0.78, w + s * 0.9, s * 1.5, s * 0.34); g.fill(); g.fillStyle = dark ? '#121015' : '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 0); g.restore(); }
function overlay(t) { tag(t, T.tpl + 0.1, T.mine, 'the template', true); tag(t, T.mine + 0.02, T.bottle, 'mine', false); caption(t); }

window.TOTAL = TOTAL;
let warm = false;
async function boot() {
  await loadMeta(); const three = { cabin: '/ads/orbit/cabin.webp', planet: '/ads/orbit/planet.webp', sky: '/ads/orbit/sky.webp' };
  await Promise.all([A.load({ ...ASSETS, ...three }), ...['500', '600', '700', '800'].map(w => document.fonts.load(`${w} 40px Inter`).catch(() => {}))]);
  await Promise.all(Object.keys(ASSETS).filter(k => k !== 'logoMark' && IMG[k]).map(async k => { IMG[k] = await createImageBitmap(IMG[k]); })); // decoded up front, so nothing stutters while it plays
  try { init(); X.post.uniforms.taps.value = RENDER ? 44 : 28; if (!RENDER) for (const t of [0.1, 7.7, T.clone + 0.3, T.wait + 0.3, T.boom + 0.2, T.mine, T.flood + 1, T.space + 1.5, T.end + 1]) draw(t); } catch (e) { console.warn('no 3D here', e); flat = true; }
  warm = true; A.start(TOTAL, draw, {}); return window.ready;
}
window.ready = boot();
