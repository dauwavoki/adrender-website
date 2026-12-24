// AdRender "It's a match": a dating-app style swipe through ad templates. Phone only (1080x1920), sound effects only.
// 1 pink: swipe left on two bad templates, swipe right on one that already works -> 2 pink to purple: "It's a match."
// -> 3 dark: first date, press Render, the template turns into the YourBrand ad -> 4 blue: one match, hundreds of ads
// -> 5 cream end card. Other brands' ads stay pixel dither. Hard cuts and colour slabs only, nothing fades.
const A = AD, F = FUN, { W, H, clamp01, lerp, prog, ctx: g, IMG, drawCover } = A;
const { SIG, POP, EXIT, INK, WHITE, rr, box, pic, small, line, sticker, cursor, ring, swap, dither, at, heart, star, slab, endCard } = F;
const TOTAL = 17.4;
const S = [0, 5.2, 8.0, 11.0, 13.6, TOTAL];
const BG = ['#FFE6EE', '#FF4F8B', '#14141B', '#2F5BFF', '#FFF6EA'];
const SHADE = ['#F7B9CC', '#C41F5E', '#000000', '#1C3BC4', '#EADBC6'];
const PINK = '#FF3D7F', GREEN = '#17C964', CX = W / 2, WIPE = 0.3;

const assets = { tpl: '/showcase/shoe-template.webp', out: '/showcase/shoe-output.webp', yb: '/showcase/yourbrand-logo.webp', logo: '/brand/logo/adrender-logo-1024.png',
  t3: '/showcase/tpl-03.webp', t9: '/showcase/tpl-09.webp' };
for (let i = 1; i <= 13; i++) assets['a' + i] = `/showcase/ad-${String(i).padStart(2, '0')}.webp`;
['vad-01', 'vad-03', 'vad-04'].forEach((n, i) => assets['v' + i] = `/showcase/${n}.webp`);
const DT = {};
function build() {
  DT.a = dither(IMG.t3, '#FFFFFF', '#5B3BD6', 'da');
  DT.b = dither(IMG.t9, '#FFFFFF', '#E0442B', 'db');
  DT.c = dither(IMG.tpl, '#FFFFFF', '#1C3BC4', 'dc', 400, 500, 6);
  DT.cDark = dither(IMG.tpl, '#FFFFFF', '#2A2A38', 'dd', 400, 500, 6);
}

// ---------- scene 1: swipe ----------
// each card: [image key, caption, sub, swipe start, direction, stamp, stamp colour]
const CARDS = [
  ['a', 'Mystery promo', 'Nine fonts. Zero plan.', 1.55, -1, 'NOPE', '#E5484D'],
  ['b', 'Loud sale banner', 'Shouts in all caps.', 2.75, -1, 'TOO LOUD', '#E5484D'],
  ['c', 'Running shoe ad', 'Already works. Likes long runs.', 3.95, 1, 'WINNER', GREEN],
];
const CW = 800, CH = 1000, CY = 520;
function card(i, x, y, rot, stampK) {
  const [key, cap, sub, , , stamp, sc] = CARDS[i];
  g.save(); g.translate(x + CW / 2, y + CH); g.rotate(rot); g.translate(-CW / 2, -CH);
  box(0, 0, CW, CH, 44, WHITE, '#E9A3B9', 16);
  drawCover(g, DT[key], 18, 18, CW - 36, CH - 210, 32);
  small(cap, 44, CH - 118, 54, INK, 700, 'left');
  small(sub, 44, CH - 56, 36, '#6B6B78', 500, 'left');
  if (stampK > 0) {   // rubber stamp, grows with the drag
    g.save(); g.translate(i === 2 ? 190 : CW - 210, 150); g.rotate(i === 2 ? -0.32 : 0.32); g.scale(0.6 + 0.4 * stampK, 0.6 + 0.4 * stampK);
    g.font = '400 92px Titan'; g.textAlign = 'center'; const tw = g.measureText(stamp).width;
    g.lineWidth = 12; g.strokeStyle = sc; rr(-tw / 2 - 34, -86, tw + 68, 124, 22); g.stroke();
    g.fillStyle = sc; g.fillText(stamp, 0, 4); g.restore();
  }
  g.restore();
}
function s1(t) {
  const lt = t;
  // top bar: app mark + two tabs
  const barK = SIG(prog(lt, 0, 0.4));
  g.save(); g.translate(0, (1 - barK) * -200);
  heart(CX - 150, 110, 70, PINK); small('Ad Match', CX + 30, 130, 58, INK, 700);
  g.restore();
  line([['Swipe for']], CX, 300, 104, { t: lt, in: 0.15, color: INK });
  line([['your next ad.', 1]], CX, 420, 104, { t: lt, in: 0.3, color: INK, accent: PINK });
  // stack: last card at the back
  for (let i = CARDS.length - 1; i >= 0; i--) {
    const [, , , s0, dir] = CARDS[i];
    const enter = SIG(prog(lt, 0.2 + (2 - i) * 0.08, 0.75 + (2 - i) * 0.08));
    const drag = prog(lt, s0, s0 + 0.55), fly = EXIT(drag);
    let depth = 0;   // cards behind sit lower and smaller until the ones in front have gone
    for (let j = 0; j < i; j++) depth += 1 - SIG(prog(lt, CARDS[j][3] + 0.25, CARDS[j][3] + 0.6));
    if (drag >= 1) continue;
    const sc = 1 - 0.05 * depth, x = CX - CW / 2 + dir * fly * 1400, y = CY + depth * 34 + (1 - enter) * 1500 - fly * 120;
    g.save(); g.translate(CX, y + CH / 2); g.scale(sc, sc); g.translate(-CX, -(y + CH / 2));
    card(i, x, y, dir * fly * 0.42 + (i === 1 ? -0.02 : i === 2 ? 0.02 : 0) * depth, clamp01(drag * 3));
    g.restore();
  }
  // round buttons: nope and like
  const by = 1680, bk = POP(prog(lt, 0.6, 1.0));
  const pressX = [1.4, 2.6].map(s => prog(lt, s, s + 0.08) * (1 - prog(lt, s + 0.12, s + 0.3))).reduce((a, b) => a + b, 0);
  const pressH = prog(lt, 3.8, 3.88) * (1 - prog(lt, 3.92, 4.1));
  at(CX - 170, by, bk * (1 - 0.12 * pressX), () => {
    g.beginPath(); g.arc(8, 10, 92, 0, Math.PI * 2); g.fillStyle = '#E9A3B9'; g.fill();
    g.beginPath(); g.arc(0, 0, 92, 0, Math.PI * 2); g.fillStyle = WHITE; g.fill();
    g.lineWidth = 16; g.lineCap = 'round'; g.strokeStyle = '#E5484D'; g.beginPath(); g.moveTo(-30, -30); g.lineTo(30, 30); g.moveTo(30, -30); g.lineTo(-30, 30); g.stroke();
  });
  at(CX + 170, by, bk * (1 - 0.12 * pressH), () => {
    g.beginPath(); g.arc(8, 10, 92, 0, Math.PI * 2); g.fillStyle = '#E9A3B9'; g.fill();
    g.beginPath(); g.arc(0, 0, 92, 0, Math.PI * 2); g.fillStyle = WHITE; g.fill(); heart(0, 6, 92, PINK);
  });
  // the finger: taps nope twice, then like
  const tx = lt < 3.3 ? CX - 170 : lerp(CX - 170, CX + 170, SIG(prog(lt, 3.3, 3.75)));
  const ty = by + lerp(260, 20, SIG(prog(lt, 0.9, 1.35)));
  if (lt > 0.9 && lt < 4.6) cursor(tx + 20, ty, Math.max(pressX, pressH));
  [1.42, 2.62].forEach(s => ring(CX - 170, by, prog(lt, s, s + 0.45), 90, 170, '#E5484D'));
  ring(CX + 170, by, prog(lt, 3.82, 4.3), 90, 170, PINK);
}

// ---------- scene 2: it's a match ----------
function s2(t) {
  const lt = t - S[1];
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#FF4F8B'); gr.addColorStop(1, '#7C3AED'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  sticker("It's a", CX, 330, 150, POP(prog(lt, 0.05, 0.45)), { rot: -0.05, color: WHITE });
  sticker('match.', CX, 510, 190, POP(prog(lt, 0.2, 0.6)), { rot: -0.05, color: '#FFE14D' });
  // two round photos that meet in the middle
  const k = SIG(prog(lt, 0.3, 0.9)), r = 230, y = 900;
  const lx = lerp(-r, CX - 170, k), rx = lerp(W + r, CX + 170, k);
  const bump = 1 + 0.08 * Math.sin(Math.PI * clamp01(prog(lt, 0.85, 1.15)));
  at(lx, y, bump, () => { g.beginPath(); g.arc(12, 14, r, 0, Math.PI * 2); g.fillStyle = '#5420B8'; g.fill();
    g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fillStyle = WHITE; g.fill(); drawCover(g, DT.c, -r + 14, -r + 14, 2 * r - 28, 2 * r - 28, r - 14); }, -0.12);
  at(rx, y, bump, () => { g.beginPath(); g.arc(12, 14, r, 0, Math.PI * 2); g.fillStyle = '#5420B8'; g.fill();
    g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fillStyle = '#F4EEE4'; g.fill(); drawCover(g, IMG.yb, -r * 0.7, -r * 0.7, r * 1.4, r * 1.4, 20); }, 0.12);
  // a heart pops in where they touch, small hearts rise off the top
  at(CX, y + 10, POP(prog(lt, 0.95, 1.3)), () => { heart(6, 8, 150, '#5420B8'); heart(0, 0, 150, WHITE); heart(0, 0, 110, PINK); });
  for (let i = 0; i < 9; i++) {
    const s0 = 1.0 + i * 0.12, k2 = prog(lt, s0, s0 + 1.6); if (k2 <= 0 || k2 >= 1) continue;
    const hx = CX + Math.sin(i * 2.4) * 380, hy = y - 40 - SIG(k2) * 1100, sz = 40 + (i % 3) * 22;
    heart(hx + Math.sin(k2 * 6 + i) * 30, hy, sz * POP(clamp01(k2 * 4)), i % 2 ? WHITE : '#FFE14D');
  }
  line([['Your brand and this template']], CX, 1290, 52, { t: lt, in: 0.9, color: WHITE });
  line([['both like'], ['running shoes.', 1]], CX, 1366, 52, { t: lt, in: 1.05, color: WHITE, accent: '#FFE14D' });
  // Render it button, tapped
  const bw = 520, bh = 130, bx = CX - bw / 2, by = 1500;
  const press = prog(lt, 2.15, 2.22) * (1 - prog(lt, 2.26, 2.45));
  at(CX, by + bh / 2, POP(prog(lt, 1.3, 1.65)) * (1 - 0.08 * press), () => {
    rr(-bw / 2 + 12, -bh / 2 + 12, bw, bh, bh / 2); g.fillStyle = '#3B1690'; g.fill();
    rr(-bw / 2, -bh / 2, bw, bh, bh / 2); g.fillStyle = lt > 2.22 ? '#FFE14D' : WHITE; g.fill();
    const tot = A.measure('Render it', 52, 700, 'Inter', false, -0.01) + 62; F.bolt(-tot / 2, 0, 50, INK); small('Render it', -tot / 2 + 62, 18, 52, INK, 700, 'left');
  });
  if (lt > 1.55 && lt < 2.7) { const ck = SIG(prog(lt, 1.55, 2.1)); cursor(lerp(CX + 380, CX + 120, ck), lerp(1900, by + bh * 0.6, ck), press); }
  ring(CX + 120, by + bh * 0.6, prog(lt, 2.2, 2.7), 30, 170, WHITE);
}

// ---------- scene 3: first date, Render ----------
function s3(t) {
  const lt = t - S[2];
  line([['First date:']], CX, 300, 104, { t: lt, in: 0.08, color: WHITE });
  line([['press'], ['Render.', 1]], CX, 420, 104, { t: lt, in: 0.22, color: WHITE, accent: '#FFE14D' });
  const cw = 700, ch = cw * 1.25, cx = CX - cw / 2, cy = 540;
  const cIn = SIG(prog(lt, 0, 0.45)), y = cy + (1 - cIn) * 1400;
  const swapK = prog(lt, 0.7, 1.7);
  const bump = 1 + 0.05 * Math.sin(Math.PI * clamp01(prog(lt, 1.65, 2.0)));
  at(CX, y + ch / 2, bump, () => {
    g.translate(-CX, -(y + ch / 2));
    rr(cx + 18, y + 18, cw, ch, 32); g.fillStyle = PINK; g.fill();
    swap(DT.cDark, IMG.out, swapK, cx, y, cw, ch, 32, 28);
    if (swapK > 0 && swapK < 1) { const sy = y + ch * SIG(swapK); g.fillStyle = '#FFE14D'; g.fillRect(cx - 10, sy - 5, cw + 20, 10); }
    const rk = POP(prog(lt, 1.75, 2.1));
    if (rk > 0) at(cx + 120, y + 64, rk, () => { rr(-96, -34, 192, 68, 34); g.fillStyle = '#123A23'; g.fill(); small('Ready', 0, 12, 32, '#7BF0A6', 600); });
  });
  // what went in: chips under the card
  const chips = [['Clone', 'bolt'], ['YourBrand', 'yb'], ['Trail runner', null]];
  let x = 0; const fs = 34, chH = 80, gap = 18;
  const widths = chips.map(([l, k]) => A.measure(l, fs, 600) + 52 + (k ? 48 : 0)), total = widths.reduce((a, b) => a + b, 0) + gap * (chips.length - 1);
  x = CX - total / 2; const yy = 1490;
  chips.forEach(([l, kind], i) => {
    const k = POP(prog(lt, 0.3 + i * 0.12, 0.65 + i * 0.12)), w = widths[i];
    if (k > 0) at(x + w / 2, yy + chH / 2, k, () => {
      g.translate(-w / 2, -chH / 2); rr(0, 0, w, chH, chH / 2); g.fillStyle = '#272731'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,0.14)'; g.stroke();
      let lx = 26; if (kind === 'yb') { drawCover(g, IMG.yb, lx, chH / 2 - 20, 40, 40, 20); lx += 48; } else if (kind) { F.bolt(lx + 2, chH / 2, 34, '#C9B8FF'); lx += 44; }
      small(l, lx, chH / 2 + fs * 0.36, fs, WHITE, 600, 'left');
    });
    x += w + gap;
  });
  // sparkles burst when it's ready
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, k = prog(lt, 1.8, 2.5), d = 380 + SIG(k) * 160;
    if (k > 0 && k < 1) star(CX + Math.cos(a) * d, y + ch / 2 + Math.sin(a) * d * 1.15, 34, i % 2 ? '#FFE14D' : PINK, Math.sin(Math.PI * k)); }
  line([['Your logo, product and colours.']], CX, 1700, 44, { t: lt, in: 2.0, color: '#B5B5C2' });
}

// ---------- scene 4: one match, hundreds of ads ----------
function s4(t) {
  const lt = t - S[3];
  const cols = 4, cw = 222, ch = cw * 1.243, gap = 24, x0 = CX - (cols * cw + (cols - 1) * gap) / 2, top = 600, rows = 6;
  const scroll = SIG(prog(lt, 0.9, 2.6)) * 380;
  const cells = []; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells.push([r, c]);
  const mid = [(rows - 1) / 2 - 1, (cols - 1) / 2];
  cells.sort((a, b) => Math.hypot(a[0] - mid[0], a[1] - mid[1]) - Math.hypot(b[0] - mid[0], b[1] - mid[1]));
  cells.forEach(([r, c], n) => {
    const k = POP(prog(lt, 0.1 + n * 0.03, 0.45 + n * 0.03)); if (k <= 0) return;
    const x = x0 + c * (cw + gap), y = top + r * (ch + gap) - scroll; if (y > H + 20 || y + ch < -20) return;
    const vid = (r * 7 + c * 3) % 6 === 2, idx = (r * 5 + c * 3) % 13 + 1;
    at(x + cw / 2, y + ch / 2, k, () => {
      g.translate(-(x + cw / 2), -(y + ch / 2));
      pic(vid ? IMG['v' + ((r + c) % 3)] : IMG['a' + idx], x, y, cw, ch, 18, SHADE[3], 10);
      if (vid) { g.beginPath(); g.arc(x + cw / 2, y + ch / 2, 40, 0, Math.PI * 2); g.fillStyle = 'rgba(14,14,20,0.75)'; g.fill();
        g.beginPath(); g.moveTo(x + cw / 2 - 12, y + ch / 2 - 20); g.lineTo(x + cw / 2 + 22, y + ch / 2); g.lineTo(x + cw / 2 - 12, y + ch / 2 + 20); g.closePath(); g.fillStyle = WHITE; g.fill(); }
      const hk = POP(prog(lt, 0.4 + n * 0.03, 0.7 + n * 0.03));   // little heart badge on each
      if (hk > 0) at(x + cw - 30, y + 32, hk, () => { g.beginPath(); g.arc(0, 0, 24, 0, Math.PI * 2); g.fillStyle = WHITE; g.fill(); heart(0, 2, 26, PINK); });
    });
  });
  rr(-20, -20, W + 40, 560, 0); g.fillStyle = BG[3]; g.fill();
  line([['One match.']], CX, 300, 104, { t: lt, in: 0.08, color: WHITE });
  line([['Hundreds of'], ['ads.', 1]], CX, 420, 104, { t: lt, in: 0.25, color: WHITE, accent: '#FFE14D' });
  line([['Image and video ads.']], CX, 515, 40, { t: lt, in: 0.6, color: '#C9D5FF' });
}

function s5(t) { endCard(t - S[4], { accent: PINK }); }

const SCENES = [s1, s2, s3, s4, s5];
function render(t) {
  A.begin();
  let i = 0; while (i < SCENES.length - 1 && t >= S[i + 1]) i++;
  g.fillStyle = BG[i]; g.fillRect(0, 0, W, H);
  SCENES[i](t);
  if (i < SCENES.length - 1) slab(t, S[i + 1], WIPE, BG[i + 1], SHADE[i + 1]);
}
// cue list for the sound build
window.CUES = { S, WIPE, taps: [1.42, 2.62, 3.82, S[1] + 2.2, S[4] + 2.2], swipes: CARDS.map(c => c[3]) };
F.start(TOTAL, render, assets, build);
