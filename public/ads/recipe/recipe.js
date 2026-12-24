// AdRender "Today's recipe": a cooking-show ad. Phone (1080x1920) and desktop (1920x1080), sound effects only.
// 1 yellow: recipe card -> 2 mint kitchen: ingredients drop into the pot (a template that already works, logo, product,
// your colours) -> 3 orange: lid on, press Render, the pot shakes and steams -> 4 purple: ding, the YourBrand ad rises
// out of the pot -> 5 dark: serves hundreds, ads ride past on conveyor belts -> 6 cream end card. No fades.
const A = AD, F = FUN, { PHONE, W, H, clamp01, lerp, prog, ctx: g, IMG, drawCover } = A;
const { SIG, POP, EXIT, INK, WHITE, rr, box, pic, small, line, sticker, cursor, ring, swap, dither, at, star, slab, endCard } = F;
const TOTAL = 19.8;
const S = [0, 2.6, 7.4, 10.4, 13.4, 16.2, TOTAL];
const BG = ['#FFD24A', '#BFEBD8', '#FF6A1A', '#7C3AED', '#14141B', '#FFF6EA'];
const SHADE = ['#E0A800', '#7CC9A8', '#C9470A', '#5420B8', '#000000', '#EADBC6'];
const TILE = ['#F2BF2C', '#A9DDC6', '#F25F12', '#6E2FDC', '#1C1C25'];
const CX = W / 2, WIPE = 0.3, SOUP = '#FF8A3D';

const assets = { tpl: '/showcase/shoe-template.webp', out: '/showcase/shoe-output.webp', yb: '/showcase/yourbrand-logo.webp', product: '/showcase/shoe-product.webp', logo: '/brand/logo/adrender-logo-1024.png' };
for (let i = 1; i <= 13; i++) assets['a' + i] = `/showcase/ad-${String(i).padStart(2, '0')}.webp`;
['vad-01', 'vad-02', 'vad-03', 'vad-04', 'vad-05'].forEach((n, i) => assets['v' + i] = `/showcase/${n}.webp`);
const DT = {};
function build() { DT.tpl = dither(IMG.tpl, '#FFFFFF', '#1C3BC4', 'dt', 400, 500, 6); }

// ---------- layout ----------
const HEAD = PHONE ? 104 : 112, HY = PHONE ? [300, 420] : [170, 290];
const COUNTER = PHONE ? 1560 : 880;                      // counter top
const POT = PHONE ? { x: CX, w: 640, h: 360 } : { x: 1260, w: 580, h: 320 };
POT.rim = COUNTER - POT.h; POT.ry = POT.w * 0.09;

function tiles(i) {   // kitchen wall tiles: thin grid lines, no texture
  const s = PHONE ? 135 : 120; g.save(); g.strokeStyle = TILE[i]; g.lineWidth = 4; g.beginPath();
  for (let x = s / 2; x < W; x += s) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = s / 2; y < H; y += s) { g.moveTo(0, y); g.lineTo(W, y); }
  g.stroke(); g.restore();
}
function counter() {
  g.fillStyle = '#8A5A33'; g.fillRect(0, COUNTER + 22, W, H - COUNTER);
  g.fillStyle = '#C98B52'; g.fillRect(0, COUNTER, W, 40);
  g.fillStyle = '#B07640'; for (let x = -40; x < W; x += 260) g.fillRect(x, COUNTER + 70, 160, 8);
}
function potBack(shake = 0) {
  const { x, w, rim, ry } = POT; g.save(); g.translate(shake, 0);
  g.beginPath(); g.ellipse(x, rim, w / 2, ry, 0, 0, Math.PI * 2); g.fillStyle = '#23232E'; g.fill();
  g.beginPath(); g.ellipse(x, rim + 6, w / 2 - 26, ry - 12, 0, 0, Math.PI * 2); g.fillStyle = SOUP; g.fill();
  g.restore();
}
function potFront(shake = 0) {
  const { x, w, h, rim, ry } = POT; g.save(); g.translate(shake, 0);
  // handles
  [-1, 1].forEach(s => { rr(x + s * (w / 2 + 10) - 50, rim + 50, 100, 46, 23); g.fillStyle = '#23232E'; g.fill(); });
  // body: down from the rim, round bottom, up, then along the near half of the rim
  const r = 70; g.beginPath(); g.moveTo(x - w / 2, rim); g.lineTo(x - w / 2, rim + h - r); g.quadraticCurveTo(x - w / 2, rim + h, x - w / 2 + r, rim + h);
  g.lineTo(x + w / 2 - r, rim + h); g.quadraticCurveTo(x + w / 2, rim + h, x + w / 2, rim + h - r); g.lineTo(x + w / 2, rim);
  g.ellipse(x, rim, w / 2, ry, 0, 0, Math.PI, false); g.closePath();
  g.fillStyle = '#3B3B4F'; g.fill();
  g.fillStyle = '#4C4C63'; g.fillRect(x - w / 2 + 40, rim + 40, 26, h - 120);   // highlight stripe
  g.lineWidth = 14; g.strokeStyle = '#5A5A74'; g.beginPath(); g.ellipse(x, rim, w / 2, ry, 0, 0, Math.PI); g.stroke();
  A.logo(g, x, rim + h * 0.55, PHONE ? 110 : 96);
  g.restore();
}
function lid(cx, cy, rot) {   // dome lid with a knob
  const { w, ry } = POT; g.save(); g.translate(cx, cy); g.rotate(rot);
  g.beginPath(); g.ellipse(0, 0, w / 2 + 14, ry + 8, 0, 0, Math.PI * 2); g.fillStyle = '#5A5A74'; g.fill();
  g.beginPath(); g.ellipse(0, -4, w / 2 - 10, w * 0.22, 0, Math.PI, Math.PI * 2); g.closePath(); g.fillStyle = '#6E6E8A'; g.fill();
  rr(-34, -w * 0.22 - 40, 68, 48, 20); g.fillStyle = '#23232E'; g.fill();
  g.restore();
}
function splash(lt, s0, color) {   // droplets burst out of the pot and fall back in (hidden by the pot body)
  for (let i = 0; i < 10; i++) {
    const k = prog(lt, s0, s0 + 0.7); if (k <= 0 || k >= 1) continue;
    const a = -Math.PI / 2 + (i - 4.5) * 0.28, v = 520 + (i % 3) * 120, tt = k * 0.7;
    const x = POT.x + Math.cos(a) * v * tt * 1.1, y = POT.rim - Math.sin(-a) * v * tt + 1500 * tt * tt;
    g.beginPath(); g.arc(x, y, (14 + (i % 3) * 6) * POP(clamp01(k * 5)), 0, Math.PI * 2); g.fillStyle = color; g.fill();
  }
}

// ---------- scene 1: recipe card ----------
function s1(t) {
  const lt = t; tiles(0);
  const cw = PHONE ? 860 : 1000, ch = PHONE ? 960 : 760, k = SIG(prog(lt, 0, 0.5));
  const cx = CX - cw / 2, cy = (H - ch) / 2 + (1 - k) * H;
  g.save(); g.translate(CX, cy + ch / 2); g.rotate(-0.03 + (1 - k) * 0.2); g.translate(-CX, -(cy + ch / 2));
  box(cx, cy, cw, ch, 30, '#FFFBF2', SHADE[0], 18);
  g.strokeStyle = '#F0D9B5'; g.lineWidth = 3; for (let y = cy + (PHONE ? 420 : 330); y < cy + ch - 60; y += PHONE ? 110 : 90) { g.beginPath(); g.moveTo(cx + 60, y); g.lineTo(cx + cw - 60, y); g.stroke(); }
  g.fillStyle = '#E5484D'; g.fillRect(cx, cy + (PHONE ? 140 : 110), cw, 10);
  line([["Today's"], ['recipe', 1]], CX, cy + (PHONE ? 105 : 82), PHONE ? 64 : 56, { t: lt, in: 0.35, color: INK, accent: '#E5484D' });
  sticker('A fresh ad', CX, cy + (PHONE ? 290 : 230), PHONE ? 150 : 140, POP(prog(lt, 0.55, 0.95)), { rot: -0.04, color: '#FFD24A' });
  const rows = [['Serves:', 'hundreds'], ['Cooking:', 'one click on Render'], ['Skill level:', 'none needed']];
  rows.forEach(([a, b], i) => {
    const y = cy + (PHONE ? 520 + i * 110 : 410 + i * 90);
    line([[a], [b, 1]], CX, y, PHONE ? 54 : 48, { t: lt, in: 1.0 + i * 0.25, color: INK, accent: '#7C3AED' });
  });
  if (PHONE) line([['Pinned by YourBrand']], CX, cy + ch - 60, 34, { t: lt, in: 1.8, color: '#9A8B78' });
  g.restore();
}

// ---------- scene 2: ingredients into the pot ----------
const ING = [['1 ad that already works', 'tpl'], ['1 logo', 'logo'], ['1 product photo', 'product'], ['A pinch of your colours', 'dots']];
const DROP = [0.55, 1.6, 2.55, 3.4], FALL = 0.55;
function ingredient(kind, x, y, rot, s = 1) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  if (kind === 'tpl') { const w = PHONE ? 300 : 260, h = w * 1.25; pic(DT.tpl, -w / 2, -h / 2, w, h, 20, INK, 10); }
  else if (kind === 'logo') { g.beginPath(); g.arc(8, 8, 110, 0, Math.PI * 2); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(0, 0, 110, 0, Math.PI * 2); g.fillStyle = '#F4EEE4'; g.fill(); drawCover(g, IMG.yb, -80, -80, 160, 160, 12); }
  else if (kind === 'product') { const w = PHONE ? 380 : 340, h = w * 340 / 590; pic(IMG.product, -w / 2, -h / 2, w, h, 20, INK, 10); }
  else { ['#1F3A7A', '#D6303B', '#F1E6D2'].forEach((c, j) => { g.beginPath(); g.arc((j - 1) * 90 + 6, 6, 44, 0, Math.PI * 2); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc((j - 1) * 90, 0, 44, 0, Math.PI * 2); g.fillStyle = c; g.fill(); }); }
  g.restore();
}
const INGH = { tpl: PHONE ? 375 : 325, logo: 220, product: PHONE ? 220 : 196, dots: 90 };
function s2(t) {
  const lt = t - S[1]; tiles(1); counter();
  line([['Add the']], PHONE ? CX : 160, HY[0], HEAD, { t: lt, in: 0.08, color: INK, align: PHONE ? 'center' : 'left' });
  line([['ingredients.', 1]], PHONE ? CX : 160, HY[1], HEAD, { t: lt, in: 0.2, color: INK, accent: '#0F7A55', align: PHONE ? 'center' : 'left' });
  // the list, each line ticks when its ingredient lands
  ING.forEach(([label], i) => {
    const x = PHONE ? 130 : 170, y = PHONE ? 560 + i * 82 : 440 + i * 92, k = POP(prog(lt, 0.25 + i * 0.1, 0.6 + i * 0.1));
    const done = lt > DROP[i] + FALL;
    at(x + 26, y - 16, k, () => { rr(-26, -26, 52, 52, 14); g.fillStyle = done ? '#0F7A55' : WHITE; g.fill(); g.lineWidth = 4; g.strokeStyle = '#0F7A55'; g.stroke();
      if (done) { g.lineWidth = 7; g.lineCap = 'round'; g.strokeStyle = WHITE; g.beginPath(); g.moveTo(-12, 0); g.lineTo(-3, 10); g.lineTo(13, -10); g.stroke(); } });
    if (k > 0.5) small(label, x + 76, y, PHONE ? 44 : 42, INK, done ? 700 : 500, 'left');
  });
  potBack();
  ING.forEach(([, kind], i) => {
    const k = prog(lt, DROP[i], DROP[i] + FALL); if (k <= 0 || k >= 1) return;
    const e = k * k, y = lerp(-300, POT.rim + INGH[kind] / 2 + 30, e), rot = (i % 2 ? 1 : -1) * (0.5 - k * 0.6);
    ingredient(kind, POT.x + (i % 2 ? 30 : -30) * (1 - k), y, rot);
  });
  potFront();
  ING.forEach((_, i) => splash(lt, DROP[i] + FALL * 0.85, i === 3 ? '#D6303B' : SOUP));
  // little sticker on each landing
  const TAGS = ['+ template', '+ logo', '+ product', '+ colours'];
  TAGS.forEach((s, i) => { const k = prog(lt, DROP[i] + FALL, DROP[i] + FALL + 0.6);
    if (k > 0 && k < 1) sticker(s, POT.x + (i % 2 ? 1 : -1) * POT.w * 0.42, POT.rim - 120 - SIG(k) * 60, PHONE ? 58 : 52, POP(clamp01(k * 3)), { rot: (i % 2 ? 0.1 : -0.1), color: WHITE }); });
}

// ---------- scene 3: lid on, press Render ----------
function s3(t) {
  const lt = t - S[2]; tiles(2); counter();
  line([['Press'], ['Render.', 1]], PHONE ? CX : 160, HY[0], HEAD, { t: lt, in: 0.08, color: WHITE, accent: INK, align: PHONE ? 'center' : 'left' });
  const shakeK = prog(lt, 1.35, 2.75), shake = shakeK > 0 && shakeK < 1 ? Math.sin(lt * 70) * 10 * Math.sin(Math.PI * shakeK) : 0;
  potBack(shake); potFront(shake);
  const lk = prog(lt, 0.1, 0.45), ly = lerp(-200, POT.rim - 6, lk * lk), hop = shakeK > 0 && shakeK < 1 ? Math.abs(Math.sin(lt * 23)) * 16 : 0;
  lid(POT.x + shake, ly - hop, shake * 0.004);
  // steam: solid puffs grow, rise and shrink away
  for (let i = 0; i < 12; i++) {
    const s0 = 1.5 + i * 0.12, k = prog(lt, s0, s0 + 1.0); if (k <= 0 || k >= 1) continue;
    const x = POT.x + (i % 2 ? 1 : -1) * (60 + (i * 37) % 160), y = POT.rim - 120 - SIG(k) * (PHONE ? 520 : 380), r = 60 * Math.sin(Math.PI * k);
    g.beginPath(); g.arc(x + Math.sin(k * 5 + i) * 30, y, r, 0, Math.PI * 2); g.fillStyle = '#FFE3CF'; g.fill();
  }
  // Render button beside the pot (desktop) or on the counter (phone)
  const bw = PHONE ? 440 : 400, bh = PHONE ? 124 : 112, bx = PHONE ? CX - bw / 2 : 200, by = PHONE ? COUNTER + 150 : 470;
  const press = prog(lt, 1.15, 1.22) * (1 - prog(lt, 1.26, 1.45));
  const beat = 1 + 0.07 * (Math.sin(Math.PI * clamp01(prog(lt, 0.6, 0.76))) + Math.sin(Math.PI * clamp01(prog(lt, 0.85, 1.01))));
  at(bx + bw / 2, by + bh / 2, POP(prog(lt, 0.2, 0.55)) * beat * (1 - 0.08 * press), () => {
    rr(-bw / 2 + 12, -bh / 2 + 12, bw, bh, bh / 2); g.fillStyle = INK; g.fill();
    rr(-bw / 2, -bh / 2, bw, bh, bh / 2); g.fillStyle = lt > 1.22 ? '#FFE14D' : WHITE; g.fill();
    const fs = PHONE ? 50 : 46, tot = A.measure('Render', fs, 700, 'Inter', false, -0.01) + fs + 12; F.bolt(-tot / 2, 0, fs, INK); small('Render', -tot / 2 + fs + 12, fs * 0.36, fs, INK, 700, 'left');
  });
  ring(bx + bw * 0.6, by + bh * 0.6, prog(lt, 1.2, 1.75), 40, 200, WHITE);
  if (lt > 0.55 && lt < 2.0) { const ck = SIG(prog(lt, 0.55, 1.12)); cursor(lerp(bx + bw * 1.4, bx + bw * 0.6, ck), lerp(by + bh * 3, by + bh * 0.6, ck), press); }
  // a kitchen timer ticks round while it cooks
  const tk = prog(lt, 1.35, 2.75);
  if (tk > 0) { const tx = PHONE ? 860 : 1680, ty = PHONE ? 760 : 380, r = PHONE ? 90 : 80;
    at(tx, ty, POP(prog(lt, 1.3, 1.6)), () => { g.beginPath(); g.arc(8, 8, r, 0, Math.PI * 2); g.fillStyle = SHADE[2]; g.fill(); g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fillStyle = WHITE; g.fill();
      g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r - 14, -Math.PI / 2, -Math.PI / 2 + tk * Math.PI * 2); g.closePath(); g.fillStyle = '#E5484D'; g.fill();
      rr(-16, -r - 26, 32, 26, 8); g.fillStyle = INK; g.fill(); }); }
}

// ---------- scene 4: ding, the ad rises out ----------
function s4(t) {
  const lt = t - S[3]; tiles(3); counter();
  line([['Fresh out']], PHONE ? CX : 160, HY[0], HEAD, { t: lt, in: 0.35, color: WHITE, align: PHONE ? 'center' : 'left' });
  line([['of the'], ['pot.', 1]], PHONE ? CX : 160, HY[1], HEAD, { t: lt, in: 0.5, color: WHITE, accent: '#FFE14D', align: PHONE ? 'center' : 'left' });
  potBack();
  const aw = PHONE ? 440 : 380, ah = aw * 1.243, rise = SIG(prog(lt, 0.2, 1.0));
  const ay = lerp(POT.rim + ah / 2 + 20, POT.rim - ah / 2 - (PHONE ? 30 : 10), rise);
  const bump = 1 + 0.06 * Math.sin(Math.PI * clamp01(prog(lt, 0.95, 1.3)));
  at(POT.x, ay, bump, () => { pic(IMG.out, -aw / 2, -ah / 2, aw, ah, 26, INK, 14);
    const rk = POP(prog(lt, 1.1, 1.45)); if (rk > 0) at(-aw / 2 + 110, -ah / 2 + 56, rk, () => { rr(-90, -32, 180, 64, 32); g.fillStyle = '#123A23'; g.fill(); small('Ready', 0, 11, 30, '#7BF0A6', 600); }); });
  potFront();
  // the lid flies off
  const lk = prog(lt, 0, 0.7); if (lk < 1) lid(POT.x + lk * (PHONE ? 700 : 900), POT.rim - 6 - Math.sin(Math.PI * lk * 0.9) * 500 + lk * lk * 300, lk * 3);
  sticker('Ding.', PHONE ? 820 : 1700, PHONE ? 600 : 300, PHONE ? 120 : 110, POP(prog(lt, 0.05, 0.4)), { rot: 0.12, color: '#FFE14D' });
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + 0.3, k = prog(lt, 1.0, 1.8), d = aw * 0.62 + SIG(k) * 120;
    if (k > 0 && k < 1) star(POT.x + Math.cos(a) * d, ay + Math.sin(a) * d * 1.2, 36, i % 2 ? '#FFE14D' : WHITE, Math.sin(Math.PI * k)); }
  line([['Made from your logo, product and colours.']], PHONE ? CX : 160, PHONE ? 1800 : 1000, PHONE ? 38 : 36, { t: lt, in: 1.3, color: '#E6DAFF', align: PHONE ? 'center' : 'left' });
}

// ---------- scene 5: serves hundreds ----------
function s5(t) {
  const lt = t - S[4];
  const belts = PHONE ? [640, 1060, 1480] : [470, 800];
  const cw = PHONE ? 230 : 200, ch = cw * 1.243, gap = PHONE ? 80 : 90, step = cw + gap;
  belts.forEach((by, b) => {
    const enter = SIG(prog(lt, 0.1 + b * 0.12, 0.6 + b * 0.12)), dir = b % 2 ? 1 : -1, speed = PHONE ? 260 : 300;
    const off = (lt * speed * dir) + (1 - enter) * W * -dir;
    // belt
    g.fillStyle = '#2A2A38'; g.fillRect(0, by + ch * 0.5 + 20, W, 46); g.fillStyle = '#3B3B4F';
    for (let x = ((off % 60) + 60) % 60 - 60; x < W; x += 60) g.fillRect(x, by + ch * 0.5 + 30, 30, 26);
    const n = Math.ceil(W / step) + 3, base = ((off % step) + step) % step - step;
    for (let i = 0; i < n; i++) {
      const x = base + i * step + (b * 0.5 % 1) * step, slot = Math.floor((x - off) / step + 1000);
      const vid = (slot + b) % 4 === 1, idx = ((slot * 5 + b * 3) % 13 + 13) % 13 + 1;
      const cx = x + cw / 2, y = by - ch / 2;
      g.beginPath(); g.ellipse(cx, by + ch * 0.5 + 16, cw * 0.72, 22, 0, 0, Math.PI * 2); g.fillStyle = '#F4EEE4'; g.fill();   // plate
      pic(vid ? IMG['v' + (((slot + b) % 5) + 5) % 5] : IMG['a' + idx], x, y, cw, ch, 16, '#000000', 8);
      if (vid) { g.beginPath(); g.arc(cx, by, 34, 0, Math.PI * 2); g.fillStyle = 'rgba(14,14,20,0.75)'; g.fill();
        g.beginPath(); g.moveTo(cx - 10, by - 17); g.lineTo(cx + 18, by); g.lineTo(cx - 10, by + 17); g.closePath(); g.fillStyle = WHITE; g.fill(); }
    }
  });
  rr(-20, -20, W + 40, (PHONE ? 470 : 340), 0); g.fillStyle = BG[4]; g.fill();
  line([['Serves'], ['hundreds.', 1]], CX, PHONE ? 300 : 190, HEAD, { t: lt, in: 0.08, color: WHITE, accent: '#FFD24A' });
  line([['Image and video ads.']], CX, PHONE ? 400 : 280, PHONE ? 44 : 40, { t: lt, in: 0.4, color: '#B5B5C2' });
}

function s6(t) { endCard(t - S[5], { accent: '#E5484D' }); }

const SCENES = [s1, s2, s3, s4, s5, s6];
function render(t) {
  A.begin();
  let i = 0; while (i < SCENES.length - 1 && t >= S[i + 1]) i++;
  g.fillStyle = BG[i]; g.fillRect(0, 0, W, H);
  SCENES[i](t);
  if (i < SCENES.length - 1) slab(t, S[i + 1], WIPE, BG[i + 1], SHADE[i + 1]);
}
window.CUES = { S, WIPE, DROP: DROP.map(d => S[1] + d + FALL) };
F.start(TOTAL, render, assets, build);
