// AdRender "Ad forecast": a TV weather report. Phone (1080x1920) and desktop (1920x1080), sound effects only.
// 1 navy: this week's forecast strip -> 2-4 the weather map: Monday a cloud of winning ads moves in (other brands'
// ads stay pixel dither), Tuesday press Render and a YourBrand front sweeps the map and turns every card into your
// ad, Wednesday heavy ad showers pile up -> 5 sunny outlook: ads all week -> 6 cream end card. No fades.
const A = AD, F = FUN, { PHONE, W, H, clamp01, lerp, prog, ctx: g, IMG, drawCover } = A;
const { SIG, POP, EXIT, INK, WHITE, rr, box, pic, small, line, sticker, cursor, ring, swap, dither, at, star, slab, endCard } = F;
const TOTAL = 18.8;
// scenes: 0 strip, 1 map (Monday, Tuesday, Wednesday inside), 2 outlook, 3 end
const S = [0, 3.0, 12.8, 15.2, TOTAL];
const MON = 3.0, TUE = 6.2, WED = 9.4;
const BG = ['#16307A', '#3A7BD5', '#8FD3FF', '#FFF6EA'];
const SHADE = ['#0B1A4A', '#22579F', '#4C9FD8', '#EADBC6'];
const CX = W / 2, WIPE = 0.3, NAVY = '#1F3A7A', RED = '#D6303B', CREAM = '#F1E6D2', SUN = '#FFC83D';

const assets = { tpl: '/showcase/shoe-template.webp', out: '/showcase/shoe-output.webp', yb: '/showcase/yourbrand-logo.webp', logo: '/brand/logo/adrender-logo-1024.png' };
for (let i = 1; i <= 13; i++) assets['a' + i] = `/showcase/ad-${String(i).padStart(2, '0')}.webp`;
for (let i = 1; i <= 13; i++) assets['t' + i] = `/showcase/tpl-${String(i).padStart(2, '0')}.webp`;
['vad-01', 'vad-02', 'vad-03', 'vad-04', 'vad-05'].forEach((n, i) => assets['v' + i] = `/showcase/${n}.webp`);
// the cloud: five cards [dx, dy, rot, template, YourBrand ad it turns into]
const CLOUD = [[0, 0, 0, 'tpl', 'out'], [-1.05, 0.28, -0.12, 't4', 'a2'], [1.05, 0.26, 0.1, 't7', 'a5'], [-0.55, -0.42, 0.06, 't11', 'a8'], [0.6, -0.4, -0.07, 't2', 'a12']];
const DT = {};
function build() { CLOUD.forEach(([, , , k]) => { DT[k] = dither(IMG[k], '#FFFFFF', '#2F4FA8', 'd' + k, 320, 400, k === 'tpl' ? 6 : 5); }); }

// ---------- layout ----------
const HEAD = PHONE ? 96 : 96;
const BAR = PHONE ? { y: H - 230, h: 120 } : { y: H - 130, h: 86 };   // lower third
const TOPBAND = PHONE ? 470 : 250;                                      // headline band on the map

// ---------- drawing bits ----------
function puff(x, y, r, color) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = color; g.fill(); }
function cloudIcon(x, y, s, color = WHITE, shade = '#9FB4E6') {
  [[0, 0, 1], [-0.7, 0.25, 0.7], [0.75, 0.25, 0.72], [-0.2, -0.45, 0.72]].forEach(([dx, dy, r]) => puff(x + dx * s + s * 0.08, y + dy * s + s * 0.1, r * s, shade));
  [[0, 0, 1], [-0.7, 0.25, 0.7], [0.75, 0.25, 0.72], [-0.2, -0.45, 0.72]].forEach(([dx, dy, r]) => puff(x + dx * s, y + dy * s, r * s, color));
}
function sunIcon(x, y, s, spin = 0) {
  g.save(); g.translate(x, y); g.rotate(spin); g.fillStyle = SUN;
  for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); rr(-s * 0.12, -s * 1.45, s * 0.24, s * 0.42, s * 0.12); g.fill(); }
  g.restore(); puff(x + s * 0.1, y + s * 0.1, s, '#E09A00'); puff(x, y, s, SUN);
}
function rainIcon(x, y, s) { cloudIcon(x, y - s * 0.3, s * 0.8); g.save(); g.strokeStyle = '#7FD3FF'; g.lineWidth = s * 0.16; g.lineCap = 'round';
  for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(x + i * s * 0.55, y + s * 0.55); g.lineTo(x + i * s * 0.55 - s * 0.2, y + s * 1.05); g.stroke(); } g.restore(); }
function frontIcon(x, y, s) { g.save(); g.lineWidth = s * 0.14; g.strokeStyle = RED; g.beginPath(); g.moveTo(x - s, y + s * 0.6); g.quadraticCurveTo(x, y - s * 0.9, x + s, y + s * 0.6); g.stroke();
  for (let i = 0; i < 3; i++) { const k = 0.2 + i * 0.3, px = x - s + 2 * s * k, py = y + s * 0.6 - Math.sin(Math.PI * k) * s * 0.75; g.beginPath(); g.moveTo(px - s * 0.2, py); g.lineTo(px, py - s * 0.38); g.lineTo(px + s * 0.2, py); g.closePath(); g.fillStyle = i % 2 ? NAVY : RED; g.fill(); }
  g.restore(); }
const ICONS = [cloudIcon, frontIcon, rainIcon, sunIcon, sunIcon, sunIcon, sunIcon];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// the map: sea, a grid, two stylised land masses. brand=true draws it in YourBrand colours.
const LAND = [
  [[0.05, 0.42], [0.2, 0.3], [0.38, 0.34], [0.46, 0.5], [0.42, 0.68], [0.3, 0.8], [0.16, 0.74], [0.06, 0.6]],
  [[0.55, 0.36], [0.72, 0.28], [0.92, 0.34], [0.97, 0.52], [0.88, 0.7], [0.7, 0.76], [0.58, 0.62]],
];
function blob(pts, ox, oy) {
  g.beginPath(); const n = pts.length, P = pts.map(([u, v]) => PHONE ? [u * W * 1.5 - W * 0.25 + ox, 560 + v * 1150 + oy] : [u * W + ox, v * H + oy]);
  g.moveTo((P[0][0] + P[n - 1][0]) / 2, (P[0][1] + P[n - 1][1]) / 2);
  for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  g.closePath();
}
function map(brand) {
  g.fillStyle = brand ? NAVY : '#3A7BD5'; g.fillRect(0, 0, W, H);
  g.strokeStyle = brand ? '#2A4C93' : '#4C8BE0'; g.lineWidth = 3; g.beginPath();
  for (let x = 0; x < W; x += 160) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = 0; y < H; y += 160) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke();
  LAND.forEach(p => { blob(p, 14, 16); g.fillStyle = brand ? '#142A5C' : '#22579F'; g.fill(); blob(p, 0, 0); g.fillStyle = brand ? CREAM : '#7BC77A'; g.fill(); });
  // a few city dots
  [[0.25, 0.52], [0.33, 0.66], [0.78, 0.46], [0.86, 0.6]].forEach(([u, v]) => { puff(PHONE ? u * W * 1.5 - W * 0.25 : u * W, PHONE ? 560 + v * 1150 : v * H, 12, brand ? RED : '#2E6B3A'); });
}
function lowerThird(t) {
  const k = SIG(prog(t, S[1], S[1] + 0.5)), y = BAR.y + (1 - k) * 400, h = BAR.h, x = PHONE ? 50 : 80, w = W - x * 2;
  box(x, y, w, h, 18, WHITE, INK, 10);
  rr(x + 16, y + 16, PHONE ? 150 : 120, h - 32, 10); g.fillStyle = RED; g.fill();
  small('LIVE', x + 16 + (PHONE ? 75 : 60), y + h / 2 + (PHONE ? 15 : 12), PHONE ? 42 : 34, WHITE, 700);
  A.logo(g, x + (PHONE ? 230 : 190), y + h / 2, h * 0.6);
  small('AdRender Weather', x + (PHONE ? 290 : 240), y + h / 2 + (PHONE ? 15 : 12), PHONE ? 44 : 38, INK, 700, 'left');
  if (!PHONE) small('Forecast for YourBrand', x + w - 30, y + h / 2 + 12, 34, '#5B6270', 500, 'right');
}
// headline band at the top of the map: label (Monday) + line
function band(lt, day, segs, accent) {
  rr(-20, -20, W + 40, TOPBAND + 20, 0); g.fillStyle = INK; g.fill();
  g.fillStyle = SUN; g.fillRect(0, TOPBAND - 10, W, 10);
  if (PHONE) { line([[day]], CX, 200, 88, { t: lt, in: 0.05, color: SUN }); line(segs[0], CX, 310, HEAD, { t: lt, in: 0.15, color: WHITE, accent }); line(segs[1], CX, 415, HEAD, { t: lt, in: 0.25, color: WHITE, accent }); }
  else { line([[day]], 110, 110, 64, { t: lt, in: 0.05, color: SUN, align: 'left' }); line([...segs[0], ...segs[1]], 110, 210, HEAD, { t: lt, in: 0.15, color: WHITE, accent, align: 'left' }); }
}

// ---------- scene 1: the week strip ----------
function s1(t) {
  const lt = t;
  sticker('Your ad', CX, PHONE ? 330 : 190, PHONE ? 150 : 130, POP(prog(lt, 0.05, 0.45)), { rot: -0.04, color: WHITE });
  sticker('forecast', CX, PHONE ? 500 : 340, PHONE ? 170 : 150, POP(prog(lt, 0.2, 0.6)), { rot: -0.04, color: SUN });
  const n = 7, cw = PHONE ? 136 : 210, ch = PHONE ? 300 : 330, gap = PHONE ? 10 : 22, x0 = CX - (n * cw + (n - 1) * gap) / 2, y0 = PHONE ? 760 : 520;
  for (let i = 0; i < n; i++) {
    const k = SIG(prog(lt, 0.4 + i * 0.07, 0.85 + i * 0.07)), x = x0 + i * (cw + gap), y = y0 + (1 - k) * (H - y0 + 100);
    box(x, y, cw, ch, 22, '#24429A', SHADE[0], 10);
    small(DAYS[i], x + cw / 2, y + (PHONE ? 62 : 70), PHONE ? 38 : 44, WHITE, 700);
    ICONS[i](x + cw / 2, y + ch * 0.58, PHONE ? 38 : 56, lt * 0.6);
  }
  line([['Brought to you by'], ['AdRender.', 1]], CX, PHONE ? 1300 : 960, PHONE ? 50 : 44, { t: lt, in: 1.2, color: '#C9D5FF', accent: SUN });
}

// ---------- scene 2: the map, Monday to Wednesday ----------
function cloudPos(t) {   // where the cloud of cards sits on the map
  const home = PHONE ? [CX, 920] : [CX + 120, 560];
  const k = SIG(prog(t, MON + 0.3, MON + 1.6));
  return [lerp(-W * 0.35, home[0], k), home[1] + Math.sin(t * 1.8) * 10];
}
const CARDW = PHONE ? 250 : 190;
function cloudCards(t, frontX) {
  const [cx, cy] = cloudPos(t), cw = CARDW, ch = cw * 1.25;
  // white puffs behind the cards so it reads as a cloud
  const ps = cw * 0.75; cloudIcon(cx, cy - ch * 0.05, ps * 1.6, WHITE, '#9FB4E6');
  [-1.4, 1.4].forEach(s => cloudIcon(cx + s * cw, cy + ch * 0.35, ps * 0.9, WHITE, '#9FB4E6'));
  [...CLOUD].sort((a, b) => (a[0] === 0) - (b[0] === 0)).forEach(([dx, dy, rot, tk, ak]) => {
    const x = cx + dx * cw, y = cy + dy * ch, sk = frontX == null ? 0 : clamp01((frontX - (x - cw)) / (cw * 1.6));
    g.save(); g.translate(x, y); g.rotate(rot + Math.sin(t * 2 + dx) * 0.02);
    rr(-cw / 2 + 10, -ch / 2 + 10, cw, ch, 16); g.fillStyle = INK; g.fill();
    swap(DT[tk], IMG[ak], sk, -cw / 2, -ch / 2, cw, ch, 16, 16);
    g.restore();
  });
}
function frontLine(fx) {   // a weather front: wavy line with red triangles and navy half circles
  g.save(); g.lineWidth = 14; g.strokeStyle = RED; g.beginPath();
  const pts = []; for (let y = -40; y <= H + 40; y += 20) pts.push([fx + Math.sin(y / 140) * 60, y]);
  pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke();
  for (let i = 0; i * 120 < H + 80; i++) { const y = i * 120, x = fx + Math.sin(y / 140) * 60;
    if (i % 2) { g.beginPath(); g.moveTo(x, y - 34); g.lineTo(x + 48, y); g.lineTo(x, y + 34); g.closePath(); g.fillStyle = RED; g.fill(); }
    else { g.beginPath(); g.arc(x, y, 30, -Math.PI / 2, Math.PI / 2); g.closePath(); g.fillStyle = NAVY; g.fill(); } }
  g.restore();
}
const DROPS = 44;
function s2(t) {
  // front position on Tuesday, after the Render press
  const fk = SIG(prog(t, TUE + 1.2, TUE + 2.6)), fx = lerp(-160, W + 200, fk);
  // map: plain until the front passes, brand colours behind it
  map(false);
  if (fk > 0) { g.save(); g.beginPath(); g.moveTo(-200, -50);
    for (let y = -50; y <= H + 50; y += 20) g.lineTo(fx + Math.sin(y / 140) * 60, y); g.lineTo(-200, H + 50); g.closePath(); g.clip(); map(true); g.restore(); }
  // Monday: an H pressure mark and arrows push the cloud in
  if (t < TUE) { const k = POP(prog(t, MON + 0.2, MON + 0.5)), hx = PHONE ? 200 : 300, hy = PHONE ? 1350 : 820;
    at(hx, hy, k, () => { puff(6, 8, 70, '#22579F'); puff(0, 0, 70, WHITE); small('H', 0, 30, 84, '#2F5BFF', 700); });
    for (let i = 0; i < 3; i++) { const ak = prog(t, MON + 0.4 + i * 0.25, MON + 1.4 + i * 0.25); if (ak <= 0 || ak >= 1) continue;
      const y = (PHONE ? 1150 : 700) + (i - 1) * 90, x = lerp(80, PHONE ? 600 : 900, SIG(ak)); g.save(); g.lineWidth = 12; g.lineCap = 'round'; g.strokeStyle = WHITE;
      g.beginPath(); g.moveTo(x - 120 * Math.sin(Math.PI * ak), y); g.lineTo(x, y); g.lineTo(x - 30, y - 26); g.moveTo(x, y); g.lineTo(x - 30, y + 26); g.stroke(); g.restore(); } }
  // Wednesday: ads rain from the cloud and pile up on the ground
  if (t >= WED) {
    const lt = t - WED, [cx] = cloudPos(t), cw = PHONE ? 170 : 130, ch = cw * 1.25, ground = BAR.y - 24, cols = PHONE ? 6 : 12;
    const span = PHONE ? W - 120 : W - 200, colW = span / cols, left = (W - span) / 2;
    // rain streaks
    g.save(); g.strokeStyle = '#BFE7FF'; g.lineWidth = 6; g.lineCap = 'round';
    for (let i = 0; i < 40; i++) { const k = ((lt * 1.6 + i * 0.137) % 1), x = (i * 97) % W, y = lerp(TOPBAND, ground, k); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 14, y + 50); g.stroke(); }
    g.restore();
    for (let i = 0; i < DROPS; i++) {
      const s0 = 0.25 + i * 0.055, k = prog(lt, s0, s0 + 0.6); if (k <= 0) continue;
      const col = (i * 7) % cols, row = Math.floor(i / cols), lx = left + col * colW + colW / 2, ly = ground - ch / 2 - row * ch * 0.42;
      const sx = cx + ((i * 53) % 300 - 150), sy = cloudPos(t)[1] + ch * 0.4;
      const e = k * k, x = lerp(sx, lx, k), y = lerp(sy, ly, e), rot = ((i * 37) % 30 - 15) / 100 + (1 - k) * 0.4;
      const vid = i % 6 === 3, im = vid ? IMG['v' + (i % 5)] : IMG['a' + (i % 13 + 1)];
      const sq = k >= 1 ? 1 + 0.12 * Math.sin(Math.PI * clamp01(prog(lt, s0 + 0.6, s0 + 0.75))) : 1;   // small squash on landing
      g.save(); g.translate(x, y); g.rotate(rot); g.scale(sq, 2 - sq); pic(im, -cw / 2, -ch / 2, cw, ch, 12, INK, 6);
      if (vid) { puff(0, 0, 26, 'rgba(14,14,20,0.75)'); g.beginPath(); g.moveTo(-8, -13); g.lineTo(14, 0); g.lineTo(-8, 13); g.closePath(); g.fillStyle = WHITE; g.fill(); }
      g.restore();
    }
  }
  cloudCards(t, fk > 0 ? fx : null);
  if (fk > 0 && fk < 1) frontLine(fx);
  // Tuesday: the presenter presses Render (a pill in the corner)
  if (t >= TUE && t < WED) {
    const lt = t - TUE, bw = PHONE ? 400 : 330, bh = PHONE ? 116 : 96, bx = PHONE ? CX - bw / 2 : W - bw - 110, by = PHONE ? BAR.y - bh - 60 : TOPBAND + 50;
    const press = prog(lt, 0.95, 1.02) * (1 - prog(lt, 1.06, 1.25));
    at(bx + bw / 2, by + bh / 2, POP(prog(lt, 0.2, 0.55)) * (1 - 0.08 * press), () => {
      rr(-bw / 2 + 10, -bh / 2 + 10, bw, bh, bh / 2); g.fillStyle = INK; g.fill(); rr(-bw / 2, -bh / 2, bw, bh, bh / 2); g.fillStyle = lt > 1.02 ? SUN : WHITE; g.fill();
      const fs = PHONE ? 48 : 42, tot = A.measure('Render', fs, 700, 'Inter', false, -0.01) + fs + 12; F.bolt(-tot / 2, 0, fs, INK); small('Render', -tot / 2 + fs + 12, fs * 0.36, fs, INK, 700, 'left');
    });
    ring(bx + bw * 0.6, by + bh * 0.6, prog(lt, 1.0, 1.5), 40, 190, WHITE);
    if (lt > 0.4 && lt < 1.8) { const ck = SIG(prog(lt, 0.4, 0.92)); cursor(lerp(bx + bw * 1.3, bx + bw * 0.6, ck), lerp(by + bh * 3.2, by + bh * 0.6, ck), press); }
  }
  // headline band changes each day
  if (t < TUE) band(t - MON, 'Monday:', [[['A winning ad']], [['moves'], ['in.', 1]]], SUN);
  else if (t < WED) band(t - TUE, 'Tuesday:', [[['Press Render.']], [['Brand front'], ['sweeps in.', 1]]], SUN);
  else band(t - WED, 'Wednesday:', [[['Heavy']], [['ad'], ['showers.', 1]]], SUN);
  // day chip drops in on each change (hard pop)
  lowerThird(t);
}

// ---------- scene 3: outlook ----------
function s3(t) {
  const lt = t - S[2];
  // sun with turning rays in the corner
  at(PHONE ? 880 : 1720, PHONE ? 220 : 180, POP(prog(lt, 0.05, 0.4)), () => sunIcon(0, 0, PHONE ? 90 : 80, lt * 0.8));
  line([['Outlook:']], PHONE ? CX : 110, PHONE ? 330 : 170, PHONE ? 104 : 96, { t: lt, in: 0.05, color: INK, align: PHONE ? 'center' : 'left' });
  line([['ads'], ['all week.', 1]], PHONE ? CX : 110, PHONE ? 450 : 290, PHONE ? 104 : 96, { t: lt, in: 0.2, color: INK, accent: '#1F3A7A', align: PHONE ? 'center' : 'left' });
  const n = 7, cols = PHONE ? 4 : 7, cw = PHONE ? 220 : 210, ch = cw * 1.25 + 70, gap = PHONE ? 22 : 24;
  for (let i = 0; i < n; i++) {
    const r = Math.floor(i / cols), c = i % cols, inRow = PHONE && r === 1 ? 3 : cols;
    const x0 = CX - (inRow * cw + (inRow - 1) * gap) / 2, x = x0 + c * (cw + gap), y = (PHONE ? 580 : 400) + r * (ch + 30);
    const k = POP(prog(lt, 0.3 + i * 0.08, 0.65 + i * 0.08)); if (k <= 0) continue;
    at(x + cw / 2, y + ch / 2, k, () => {
      g.translate(-(x + cw / 2), -(y + ch / 2));
      box(x, y, cw, ch, 20, WHITE, SHADE[2], 10);
      small(DAYS[i], x + 24, y + 48, 34, INK, 700, 'left'); sunIcon(x + cw - 40, y + 36, 18, lt);
      const vid = i === 1 || i === 4;
      drawCover(g, vid ? IMG['v' + i % 5] : IMG['a' + [2, 0, 5, 8, 0, 11, 4][i]], x + 12, y + 70, cw - 24, (cw - 24) * 1.25, 12);
      if (vid) { const px = x + cw / 2, py = y + 70 + (cw - 24) * 0.62; puff(px, py, 30, 'rgba(14,14,20,0.75)'); g.beginPath(); g.moveTo(px - 9, py - 15); g.lineTo(px + 16, py); g.lineTo(px - 9, py + 15); g.closePath(); g.fillStyle = WHITE; g.fill(); }
    });
  }
  line([['Image and video ads in your brand.']], CX, PHONE ? 1480 : 1010, PHONE ? 42 : 38, { t: lt, in: 0.9, color: '#0B3A5C' });
}

function s4(t) { endCard(t - S[3], { accent: '#2F5BFF' }); }

const SCENES = [s1, s2, s3, s4];
function render(t) {
  A.begin();
  let i = 0; while (i < SCENES.length - 1 && t >= S[i + 1]) i++;
  g.fillStyle = BG[i]; g.fillRect(0, 0, W, H);
  SCENES[i](t);
  if (i < SCENES.length - 1) slab(t, S[i + 1], WIPE, BG[i + 1], SHADE[i + 1]);
}
window.CUES = { S, WIPE, MON, TUE, WED, DROPS };
F.start(TOTAL, render, assets, build);
