// AdRender trailer: a short, colourful tour of the app. Phone (1080x1920) and desktop (1920x1080).
// Six scenes with hard colour slabs between them. Nothing fades: things slide, pop, scale or switch pixel by pixel.
// 1 blue: find an ad that already works (other brands' ads stay pixel dither) -> 2 purple: add your brand ->
// 3 orange: press Render, the template switches into YourBrand -> 4 lime: hundreds of ads -> 5 dark: image and video ->
// 6 cream: logo, Start free, adrender.app. Scene 5 plays real YourBrand video clips (clean parts only, no baked-in claims).
const A = AD, { PHONE, W, H, clamp01, lerp, prog, bezier, ctx, begin, IMG, drawCover, words, measure, dissolve } = A;
const TOTAL = 22.2;
const SIG = bezier(0.2, 0, 0, 1), POP = bezier(0.34, 1.45, 0.64, 1), INOUT = bezier(0.65, 0, 0.35, 1), EXIT = bezier(0.3, 0, 1, 1);
const g = ctx;

// scene starts and colours
const S = [0, 3.2, 6.4, 10.0, 13.6, 18.6, TOTAL];
const BG = ['#2F5BFF', '#7C3AED', '#FF6A1A', '#C6F03A', '#0E0E14', '#FFF6EA'];
const SHADE = ['#1C3BC4', '#5420B8', '#C9470A', '#8DB31A', '#000000', '#EADBC6'];
const INK = '#0E0E14', WHITE = '#FFFFFF', GRAD = ['#4F8DF7', '#9B6BF2', '#FF8A3D'];
const WIPE = 0.3;   // colour slab that slides in before each cut

const tpls = Array.from({ length: 13 }, (_, i) => `/showcase/tpl-${String(i + 1).padStart(2, '0')}.webp`);
const ads = Array.from({ length: 13 }, (_, i) => `/showcase/ad-${String(i + 1).padStart(2, '0')}.webp`);
const vads = ['/showcase/vad-01.webp', '/showcase/vad-03.webp', '/showcase/vad-04.webp', '/showcase/vad-02.webp', '/showcase/vad-05.webp'];
const assets = { tpl: '/showcase/shoe-template.webp', out: '/showcase/shoe-output.webp', yb: '/showcase/yourbrand-logo.webp', product: '/showcase/shoe-product.webp', logo: '/brand/logo/adrender-logo-1024.png' };
tpls.forEach((s, i) => assets['t' + i] = s); ads.forEach((s, i) => assets['a' + i] = s); vads.forEach((s, i) => assets['v' + i] = s);

// real video clips for scene 5: [file, start second]. Only clips and parts without baked-in text.
const CLIPS = [['/how-it-works/video-04.mp4', 0], ['/how-it-works/video-02.mp4', 2.0], ['/how-it-works/video-05.mp4', 0], ['/how-it-works/video-02.mp4', 0], ['/how-it-works/video-04.mp4', 1.0]];
const VID = CLIPS.map(([src, at]) => {
  const v = document.createElement('video'); v.src = src; v.muted = true; v.playsInline = true; v.preload = 'auto'; v.width = 540; v.height = 960;
  v.addEventListener('loadeddata', () => { if (v.currentTime < at) v.currentTime = at; }, { once: true });
  return v;
});
const VSTILL = [2, 0, 4, 3, 2];   // still shown until a clip has a frame (indexes into vads, never needed once loaded)

// ---------- helpers ----------
const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
function box(x, y, w, h, r, fill, shade, off = 14) {   // flat card with a hard offset shadow (no blur)
  if (shade) { rr(x + off, y + off, w, h, r); g.fillStyle = shade; g.fill(); }
  rr(x, y, w, h, r); g.fillStyle = fill; g.fill();
}
function pic(im, x, y, w, h, r, shade, off = 14) {
  if (shade) { rr(x + off, y + off, w, h, r); g.fillStyle = shade; g.fill(); }
  drawCover(g, im, x, y, w, h, r);
}
// a line made of segments, e.g. [['Find an ad'], ['works.', 1]] -> second is italic serif. Words slide up from a clip.
function line(segs, x, y, size, o) {
  const sp = measure(' ', size, 700), parts = segs.map(([t, it]) => ({ t, it, w: it ? measure(t, size * 1.08, 400, 'Newsreader', true, -0.02) : measure(t, size, 700) }));
  const total = parts.reduce((a, p) => a + p.w, 0) + sp * (parts.length - 1);
  let cx = o.align === 'left' ? x : x - total / 2, n = 0;
  parts.forEach(p => {
    const cnt = p.t.split(' ').length;
    words(g, { solid: true, text: p.t, x: cx, y, size: p.it ? size * 1.08 : size, weight: p.it ? 400 : 700, font: p.it ? 'Newsreader' : 'Inter', italic: !!p.it, track: p.it ? -0.02 : -0.04,
      color: p.it ? (o.accent || o.color) : o.color, align: 'left', t: o.t, in: o.in + n * 0.06, out: o.out, stagger: 0.06, dur: 0.42 });
    n += cnt; cx += p.w + sp;
  });
}
function small(text, x, y, size, color, weight = 500, align = 'center', font = 'Inter') {
  g.save(); g.font = `${weight} ${size}px ${font}`; g.textAlign = align; g.fillStyle = color; g.letterSpacing = `${-0.01 * size}px`; g.fillText(text, x, y); g.restore();
}
function bolt(x, y, h, color) {   // the app's lightning mark, drawn (no emoji)
  const s = h / 24; g.save(); g.translate(x, y - h / 2); g.scale(s, s); g.beginPath();
  g.moveTo(13, 1); g.lineTo(3, 14); g.lineTo(11, 14); g.lineTo(9, 23); g.lineTo(20, 9); g.lineTo(12, 9); g.closePath();
  g.fillStyle = color; g.fill(); g.restore();
}
function cursor(x, y, press) {   // arrow cursor (desktop) or touch dot (phone)
  g.save(); g.translate(x, y);
  if (PHONE) {
    const s = 1 - 0.18 * press; g.beginPath(); g.arc(0, 0, 38 * s, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,0.9)'; g.fill();
    g.lineWidth = 6; g.strokeStyle = INK; g.stroke();
  } else {
    const s = 1.5 * (1 - 0.15 * press); g.scale(s, s);
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 34); g.lineTo(9, 26); g.lineTo(16, 41); g.lineTo(22, 38); g.lineTo(15, 24); g.lineTo(27, 24); g.closePath();
    g.fillStyle = WHITE; g.fill(); g.lineWidth = 2.6; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke();
  }
  g.restore();
}
function ring(x, y, k, r0, r1, color) {   // press ripple: a ring that grows and thins (stroke width, never opacity)
  if (k <= 0 || k >= 1) return; g.save(); g.beginPath(); g.arc(x, y, lerp(r0, r1, SIG(k)), 0, Math.PI * 2); g.lineWidth = 12 * (1 - k); g.strokeStyle = color; g.stroke(); g.restore();
}
// switch image a into image b cell by cell
const swapC = document.createElement('canvas'), swapG = swapC.getContext('2d');
function swap(a, b, k, x, y, w, h, r, cell = 22) {
  drawCover(g, a, x, y, w, h, r); if (k <= 0) return; if (k >= 1) { drawCover(g, b, x, y, w, h, r); return; }
  const sc = A.SCALE; swapC.width = Math.ceil(w * sc); swapC.height = Math.ceil(h * sc);
  swapG.setTransform(sc, 0, 0, sc, 0, 0); drawCover(swapG, b, 0, 0, w, h, r);
  swapG.globalCompositeOperation = 'destination-in'; swapG.fillStyle = '#000';
  const cols = Math.ceil(w / cell), rows = Math.ceil(h / cell); swapG.beginPath();
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) if (dissolve(k, (i + .5) / cols, (j + .5) / rows, i, j, [0.25, 1], 0.5)) swapG.rect(i * cell, j * cell, cell + 0.5, cell + 0.5);
  swapG.fill(); swapG.globalCompositeOperation = 'source-over';
  g.drawImage(swapC, x, y, w, h);
}

// other brands' ads as two-tone pixel dither
const DT = {};
function dither(im, on, off, key, w = 300, h = 375, cell = 5) {
  const c = A.mk(w, h, 1), x = c.getContext('2d'); drawCover(x, im, 0, 0, w, h, 0);
  const o = A.mk(w, h, 1), ox = o.getContext('2d'); ox.fillStyle = off; ox.fillRect(0, 0, w, h);
  A.ditherSource(ox, c, { x: 0, y: 0, w, h, cell, on, gain: 1.25, bias: -0.04, key }); return o;
}
function build() {
  tpls.forEach((_, i) => DT['t' + i] = dither(IMG['t' + i], '#FFFFFF', '#1C3BC4', 'd' + i));
  DT.tplBlue = dither(IMG.tpl, '#FFFFFF', '#1C3BC4', 'db', 400, 500, 6);
  DT.tplPurple = dither(IMG.tpl, '#FFFFFF', '#3B1690', 'dp', 400, 500, 6);
  DT.tplOrange = dither(IMG.tpl, '#FFFFFF', '#8E2F04', 'do', 400, 500, 6);
}

// ---------- layout ----------
const HEAD = PHONE ? 106 : 128;          // headline size
const HY = PHONE ? [330, 460] : [190, 330];   // two headline rows
const CX = W / 2;

// ---------- scene 1: find an ad that already works ----------
function s1(t) {
  const lt = t - S[0];
  // marquee: columns of dithered templates sliding up at different speeds
  const cw = PHONE ? 300 : 260, ch = cw * 1.25, gap = PHONE ? 34 : 30, cols = PHONE ? 4 : 8;
  const x0 = CX - (cols * cw + (cols - 1) * gap) / 2, top = PHONE ? 600 : 420;
  const pickCol = PHONE ? 1 : 3, pickRow = 1;
  const pickT = 2.15, lift = SIG(prog(lt, pickT, pickT + 0.55));
  for (let c = 0; c < cols; c++) {
    const enter = SIG(prog(lt, 0.05 + c * 0.04, 0.75 + c * 0.04));
    const drift = (c % 2 ? 1 : -1) * 40 + lt * (c % 2 ? -36 : -58);
    const settle = 1 - SIG(prog(lt, pickT - 0.3, pickT));   // columns stop before the pick
    for (let r = -1; r < 5; r++) {
      if (c === pickCol && r === pickRow) continue;
      const idx = (c * 3 + r * 5 + 26) % 13;
      const x = x0 + c * (cw + gap), y = top + r * (ch + gap) + (1 - enter) * H * 0.9 + drift * (0.4 + 0.6 * settle) + (c === pickCol ? 0 : lift * 30);
      if (y > H + 40 || y + ch < -40) continue;
      pic(DT['t' + idx], x, y, cw, ch, 22, SHADE[0], 10);
    }
  }
  // the picked card: same column, lifts and grows to the centre
  const c = pickCol, enter = SIG(prog(lt, 0.05 + c * 0.04, 0.75 + c * 0.04));
  const drift = 40 * (c % 2 ? 1 : -1) + lt * (c % 2 ? -36 : -58);
  const bx = x0 + c * (cw + gap), by = top + pickRow * (ch + gap) + (1 - enter) * H * 0.9 + drift * (0.4 + 0.6 * (1 - SIG(prog(lt, pickT - 0.3, pickT))));
  const tw = PHONE ? 470 : 380, th = tw * 1.25, tx = CX - tw / 2, ty = PHONE ? 760 : 470;
  const w = lerp(cw, tw, lift), h = lerp(ch, th, lift), x = lerp(bx, tx, lift), y = lerp(by, ty, lift);
  pic(DT.tplBlue, x, y, w, h, 22 + 6 * lift, INK, lerp(10, 18, lift));
  if (lift > 0.05) {   // "Use" button on the card
    const bw = 150 * lift + 40, bh2 = 64; box(x + w - bw - 18, y + h - bh2 - 18, bw, bh2, 32, WHITE);
    small('Use', x + w - bw / 2 - 18, y + h - 18 - 20, 30, INK, 600);
  }
  // cursor travels to the card and clicks
  const cIn = SIG(prog(lt, 1.3, 2.05));
  const px = lerp(PHONE ? W * 0.85 : W * 0.78, bx + cw * 0.6, cIn), py = lerp(PHONE ? H * 0.95 : H * 0.98, by + ch * 0.55, cIn);
  const press = prog(lt, 2.05, 2.12) * (1 - prog(lt, 2.12, 2.24));
  if (lt > 1.2 && lt < 2.5) cursor(px, py, press);
  ring(bx + cw * 0.6, by + ch * 0.55, prog(lt, 2.1, 2.6), 20, 120, WHITE);
  // headline sits on a blue band so the moving cards never run under it
  rr(-20, -20, W + 40, HY[1] + (PHONE ? 90 : 70) + 20, 0); g.fillStyle = BG[0]; g.fill();
  line([['Find an ad that']], CX, HY[0], HEAD, { t: lt, in: 0.15, color: WHITE });
  line([['already'], ['works.', 1]], CX, HY[1], HEAD, { t: lt, in: 0.35, color: WHITE, accent: '#FFE14D' });
}

// ---------- scene 2: add your brand ----------
function s2(t) {
  const lt = t - S[1];
  line([['Add'], ['your brand.', 1]], CX, HY[0] + (PHONE ? 0 : 0), HEAD, { t: lt, in: 0.1, color: WHITE, accent: '#FFE14D' });
  // template card on the left (desktop) / top (phone), brand card on the right / below
  const tw = PHONE ? 280 : 380, th = tw * 1.25;
  const tIn = SIG(prog(lt, 0, 0.45));
  const tx = PHONE ? 70 : 240, ty = PHONE ? 600 : 360;
  pic(DT.tplPurple, tx - (1 - tIn) * 700, ty, tw, th, 26, INK, 18);
  // brand card
  const bw = PHONE ? 580 : 860, bh = PHONE ? 1000 : 660, bx = PHONE ? W - bw - 60 : W - bw - 200, by = PHONE ? 600 : 300;
  const bIn = SIG(prog(lt, 0.2, 0.7));
  const ox = (1 - bIn) * 900;
  g.save(); g.translate(ox, 0);
  box(bx, by, bw, bh, 34, '#16161D', INK, 18);
  const pad = PHONE ? 40 : 44;
  // header: logo + name
  const k1 = POP(prog(lt, 0.55, 0.95));
  g.save(); g.translate(bx + pad + 50, by + pad + 50); g.scale(k1, k1); drawCover(g, IMG.yb, -50, -50, 100, 100, 50); g.restore();
  if (lt > 0.6) { g.save(); g.beginPath(); g.rect(bx + pad + 120, by + pad, bw, 100); g.clip();
    const k = SIG(prog(lt, 0.6, 1.0)); small('YourBrand', bx + pad + 124, by + pad + 64 + (1 - k) * 80, PHONE ? 48 : 52, WHITE, 700, 'left');
    g.restore(); }
  // chips pop in, one after another
  const chips = PHONE
    ? [['Colours', 'dots'], ['Logo', 'logo'], ['Fonts', null], ['Trail runner', 'product'], ['Ad copies', null], ['Audience', null]]
    : [['Colours', 'dots'], ['Logo', 'logo'], ['Fonts', null], ['Trail runner', 'product'], ['Ad copies', null], ['Audience', null]];
  const chH = PHONE ? 84 : 80, chGap = 18;
  let cx = bx + pad, cy = by + pad + 150;
  chips.forEach(([label, kind], i) => {
    const fs = PHONE ? 34 : 32, extra = kind === 'dots' ? 92 : kind ? 64 : 0;
    const cw = measure(label, fs, 600) + 56 + extra;
    if (cx + cw > bx + bw - pad) { cx = bx + pad; cy += chH + chGap; }
    const k = POP(prog(lt, 1.0 + i * 0.22, 1.35 + i * 0.22));
    if (k > 0) {
      g.save(); g.translate(cx + cw / 2, cy + chH / 2); g.scale(k, k); g.translate(-(cx + cw / 2), -(cy + chH / 2));
      rr(cx, cy, cw, chH, chH / 2); g.fillStyle = '#262632'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,0.14)'; g.stroke();
      let lx = cx + 28;
      if (kind === 'dots') { ['#1F3A7A', '#D6303B', '#F1E6D2'].forEach((c, j) => { g.beginPath(); g.arc(lx + 12 + j * 24, cy + chH / 2, 13, 0, Math.PI * 2); g.fillStyle = c; g.fill(); }); lx += extra; }
      else if (kind === 'logo') { drawCover(g, IMG.yb, lx, cy + chH / 2 - 22, 44, 44, 10); lx += extra; }
      else if (kind === 'product') { drawCover(g, IMG.product, lx - 6, cy + chH / 2 - 24, 56, 48, 10); lx += extra; }
      small(label, lx, cy + chH / 2 + fs * 0.36, fs, WHITE, 600, 'left');
      g.restore();
    }
    cx += cw + chGap;
  });
  // product photo panel at the bottom of the card
  const py = cy + chH + (PHONE ? 50 : 36), ph = by + bh - pad - py;
  const pk = SIG(prog(lt, 2.4, 2.85));
  if (ph > 40) {
    g.save(); rr(bx + pad, py, bw - pad * 2, ph, 24); g.clip(); g.fillStyle = '#F4EEE4'; g.fillRect(bx + pad, py, bw - pad * 2, ph);
    const iw = Math.min(bw - pad * 2 - 40, ph * 1.7), ih = iw * 340 / 590;
    drawCover(g, IMG.product, bx + bw / 2 - iw / 2, py + ph / 2 - ih / 2 + (1 - pk) * (ph + ih), iw, ih, 0);
    g.restore();
  }
  g.restore();
  // a plus between the two cards
  const k = POP(prog(lt, 0.7, 1.05));
  const plx = PHONE ? tx + tw + 50 : (tx + tw + bx) / 2, ply = PHONE ? ty + th / 2 : ty + th / 2;
  if (!PHONE && k > 0) { g.save(); g.translate(plx + 9, ply); g.scale(k, k); g.beginPath(); g.arc(0, 0, 46, 0, Math.PI * 2); g.fillStyle = '#FFE14D'; g.fill();
    g.fillStyle = INK; g.fillRect(-20, -5, 40, 10); g.fillRect(-5, -20, 10, 40); g.restore(); }
}

// ---------- scene 3: press Render ----------
function s3(t) {
  const lt = t - S[2];
  line([['Press'], ['Render.', 1]], CX, HY[0], HEAD, { t: lt, in: 0.1, color: WHITE, accent: INK });
  // card in the middle that turns into your ad
  const cw = PHONE ? 560 : 420, ch = cw * 1.25, cx = CX - cw / 2, cy = PHONE ? 470 : 300;
  const cIn = SIG(prog(lt, 0, 0.45));
  const swapK = prog(lt, 1.85, 2.75);
  const yy = cy + (1 - cIn) * -900;
  // the card gets a little bounce when it turns into the ad
  const bump = 1 + 0.06 * Math.sin(Math.PI * clamp01(prog(lt, 2.7, 3.05)));
  g.save(); g.translate(CX, yy + ch / 2); g.scale(bump, bump); g.translate(-CX, -(yy + ch / 2));
  rr(cx + 18, yy + 18, cw, ch, 28); g.fillStyle = INK; g.fill();
  swap(DT.tplOrange, IMG.out, swapK, cx, yy, cw, ch, 28, PHONE ? 26 : 22);
  // scan line while it renders
  if (swapK > 0 && swapK < 1) { const sy = yy + ch * SIG(swapK); g.fillStyle = '#FFE14D'; g.fillRect(cx - 10, sy - 4, cw + 20, 8); }
  // Ready tag
  const rk = POP(prog(lt, 2.8, 3.15));
  if (rk > 0) { g.save(); g.translate(cx + 110, yy + 56); g.scale(rk, rk); rr(-90, -32, 180, 64, 32); g.fillStyle = '#123A23'; g.fill();
    small('Ready', 0, 11, 30, '#7BF0A6', 600); g.restore(); }
  g.restore();
  // the cockpit bar (closed state) at the bottom
  const bw = PHONE ? 960 : 1420, bh = PHONE ? 270 : 150, bx = CX - bw / 2, by = PHONE ? 1260 + 120 : 850;
  const barIn = SIG(prog(lt, 0.15, 0.6)), byy = by + (1 - barIn) * 600;
  box(bx, byy, bw, bh, 30, '#1A1A21', INK, 16);
  const chips = [['Skills · Clone', 'bolt'], ['YourBrand', 'yb'], ['Trail runner'], ['Standard · 1K · 4 sizes']];
  const fs = PHONE ? 30 : 26, chH = PHONE ? 70 : 62;
  let x = bx + 26, y = byy + (PHONE ? 30 : bh / 2 - chH / 2);
  const maxX = PHONE ? bx + bw - 26 : bx + bw - 260;
  chips.forEach(([label, kind], i) => {
    const w = measure(label, fs, 500) + 44 + (kind === 'yb' ? 46 : kind ? 38 : 0);
    if (x + w > maxX) { x = bx + 26; y += chH + 18; }
    const k = POP(prog(lt, 0.45 + i * 0.12, 0.8 + i * 0.12));
    if (k > 0) {
      g.save(); g.translate(x + w / 2, y + chH / 2); g.scale(k, k); g.translate(-(x + w / 2), -(y + chH / 2));
      rr(x, y, w, chH, 16); g.fillStyle = '#272731'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,0.12)'; g.stroke();
      let lx = x + 22; if (kind === 'yb') { drawCover(g, IMG.yb, lx, y + chH / 2 - 17, 34, 34, 17); lx += 46; } else if (kind) { bolt(lx - 2, y + chH / 2, 30, '#C9B8FF'); lx += 32; }
      small(label, lx, y + chH / 2 + fs * 0.36, fs, '#E8E8EE', 500, 'left'); g.restore();
    }
    x += w + 14;
  });
  // Render button: white pill, heartbeat before the press, press at 1.55
  const rw = PHONE ? 250 : 210, rh = PHONE ? 84 : 76, rx = bx + bw - rw - 26, ry = PHONE ? byy + bh - rh - 30 : byy + bh / 2 - rh / 2;
  const beat = 1 + 0.07 * (Math.sin(Math.PI * clamp01(prog(lt, 1.0, 1.16))) + Math.sin(Math.PI * clamp01(prog(lt, 1.25, 1.41))));
  const press = prog(lt, 1.5, 1.58) * (1 - prog(lt, 1.62, 1.8));
  const s = beat * (1 - 0.08 * press);
  g.save(); g.translate(rx + rw / 2, ry + rh / 2); g.scale(s, s);
  rr(-rw / 2, -rh / 2, rw, rh, rh / 2); g.fillStyle = lt > 1.58 && lt < 2.8 ? '#FFE14D' : WHITE; g.fill();
  const rf = PHONE ? 34 : 30, tot = measure('Render', rf, 600, 'Inter', false, -0.01) + rf * 0.95 + 10; bolt(-tot / 2 - rf * 0.1, 0, rf * 0.95, INK); small('Render', -tot / 2 + rf * 0.95 + 10, rf * 0.36, rf, INK, 600, 'left'); g.restore();
  ring(rx + rw / 2, ry + rh / 2, prog(lt, 1.56, 2.1), 40, 200, WHITE);
  // cursor
  const k = SIG(prog(lt, 0.8, 1.45));
  const px = lerp(PHONE ? W * 0.35 : W * 0.55, rx + rw * 0.55, k), py = lerp(PHONE ? H * 0.98 : H * 1.02, ry + rh * 0.6, k);
  if (lt > 0.75 && lt < 2.4) cursor(px, py, press);
}

// ---------- scene 4: hundreds of ads ----------
function s4(t) {
  const lt = t - S[3];
  const cols = PHONE ? 4 : 8, cw = PHONE ? 222 : 206, ch = cw * 1.243, gap = PHONE ? 24 : 22;
  const x0 = CX - (cols * cw + (cols - 1) * gap) / 2, top = PHONE ? 610 : 420;
  const rows = PHONE ? 6 : 4, scroll = SIG(prog(lt, 1.2, 3.6)) * (PHONE ? 420 : 300);
  const order = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) order.push([r, c]);
  // pop order: from the middle out
  const mid = [(rows - 1) / 2, (cols - 1) / 2];
  order.sort((a, b) => Math.hypot(a[0] - mid[0], (a[1] - mid[1]) * 0.8) - Math.hypot(b[0] - mid[0], (b[1] - mid[1]) * 0.8));
  order.forEach(([r, c], n) => {
    const k = POP(prog(lt, 0.15 + n * 0.035, 0.5 + n * 0.035));
    if (k <= 0) return;
    const x = x0 + c * (cw + gap), y = top + r * (ch + gap) - scroll;
    if (y > H + 20 || y + ch < -20) return;
    g.save(); g.translate(x + cw / 2, y + ch / 2); g.scale(k, k); g.translate(-(x + cw / 2), -(y + ch / 2));
    pic(IMG['a' + ((r * 5 + c * 3) % 13)], x, y, cw, ch, 18, SHADE[3], 10);
    g.restore();
  });
  rr(-20, -20, W + 40, HY[1] + (PHONE ? 90 : 70) + 20, 0); g.fillStyle = BG[3]; g.fill();
  line([['Hundreds of ads']], CX, HY[0], HEAD, { t: lt, in: 0.1, color: INK });
  line([['in'], ['under 10 minutes.', 1]], CX, HY[1], HEAD, { t: lt, in: 0.3, color: INK, accent: '#5420B8' });
}

// ---------- scene 5: image and video ----------
function s5(t) {
  const lt = t - S[4];
  // Image | Video toggle, Video slides on
  const tgW = PHONE ? 420 : 400, tgH = PHONE ? 84 : 76, tgx = CX - tgW / 2, tgy = PHONE ? 590 : 280;
  if (PHONE) { line([['Image and']], CX, HY[0], HEAD, { t: lt, in: 0.1, color: WHITE }); line([['video ads.', 1]], CX, HY[1], HEAD, { t: lt, in: 0.22, color: WHITE, accent: '#FF8A3D' }); }
  else line([['Image and'], ['video ads.', 1]], CX, HY[0], HEAD, { t: lt, in: 0.1, color: WHITE, accent: '#FF8A3D' });
  const tk = SIG(prog(lt, 0.2, 0.55));
  g.save(); g.translate(0, (1 - tk) * 300);
  rr(tgx, tgy, tgW, tgH, tgH / 2); g.fillStyle = '#20202A'; g.fill();
  const sk = SIG(prog(lt, 0.9, 1.25)), kx = tgx + 6 + sk * (tgW / 2), kw = tgW / 2 - 12;
  rr(kx, tgy + 6, kw, tgH - 12, (tgH - 12) / 2); g.fillStyle = WHITE; g.fill();
  small('Image', tgx + tgW / 4 + 3, tgy + tgH / 2 + 11, PHONE ? 32 : 30, sk < 0.5 ? INK : '#B5B5C2', 600);
  small('Video', tgx + tgW * 3 / 4 - 3, tgy + tgH / 2 + 11, PHONE ? 32 : 30, sk >= 0.5 ? INK : '#B5B5C2', 600);
  g.restore();
  // video cards: the real clips play once each card has risen into place
  const n = PHONE ? 3 : 5, cw = PHONE ? 300 : 270, ch = cw * 16 / 9, gap = PHONE ? 30 : 36;
  const x0 = CX - (n * cw + (n - 1) * gap) / 2, y0 = PHONE ? 770 : 410;
  for (let i = 0; i < n; i++) {
    const k = SIG(prog(lt, 0.6 + i * 0.1, 1.1 + i * 0.1));
    const x = x0 + i * (cw + gap), y = y0 + (1 - k) * (H - y0 + 60) + (i % 2 ? 40 : 0) * (PHONE ? 1 : 0.6);
    const v = VID[i], [, at] = CLIPS[i], start = 1.1 + i * 0.1, dur = (v.duration || 5) - 0.08;
    const vt = Math.min(dur, at + Math.max(0, lt - start));
    if (A.RENDER) { if (Math.abs(v.currentTime - vt) > 0.02) v.currentTime = vt; }
    else if (lt >= start) { if (v.paused) { v.currentTime = vt; v.play().catch(() => {}); } else if (Math.abs(v.currentTime - vt) > 0.3) v.currentTime = vt; }
    if (y > H) continue;
    rr(x + 14, y + 14, cw, ch, 24); g.fillStyle = GRAD[i % 3]; g.fill();
    drawCover(g, v.readyState >= 2 ? v : IMG['v' + VSTILL[i]], x, y, cw, ch, 24);
    // play bar and a small play/pause mark
    const pk = clamp01((vt - at) / Math.max(0.1, 5.0 - (start - 1.1)));
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.fillRect(x + 22, y + ch - 30, cw - 44, 6); g.fillStyle = WHITE; g.fillRect(x + 22, y + ch - 30, (cw - 44) * pk, 6);
    rr(x + 18, y + 18, 92, 42, 21); g.fillStyle = 'rgba(14,14,20,0.8)'; g.fill(); small(`${[5, 6, 5, 6, 5][i]}s`, x + 64, y + 48, 24, WHITE, 600);
  }
  // phone only: a second line under the cards
  if (PHONE) line([['On web, phone and Shopify.']], CX, 1480, 50, { t: lt, in: 1.6, color: '#B5B5C2' });
  else line([['On web, phone and Shopify.']], CX, 1000, 40, { t: lt, in: 1.6, color: '#B5B5C2' });
}

// ---------- scene 6: end card ----------
function s6(t) {
  const lt = t - S[5];
  const ly = PHONE ? 700 : 300, lh = PHONE ? 300 : 230;
  const k = POP(prog(lt, 0.05, 0.6)), rot = (1 - SIG(prog(lt, 0.05, 0.7))) * -0.5;
  g.save(); g.translate(CX, ly); g.rotate(rot); g.scale(k, k); A.logo(g, 0, 0, lh); g.restore();
  // wordmark with brand gradient
  const ws = PHONE ? 150 : 140, wy = ly + lh / 2 + (PHONE ? 210 : 175);
  words(g, { solid: true, text: 'AdRender', x: CX, y: wy, size: ws, weight: 700, track: -0.05, grad: ['#3D6BFF', '#9B4BFF'], t: lt, in: 0.35 });
  line([['Remix 100M+ real ads'], ['into your brand.', 1]], CX, wy + (PHONE ? 120 : 100), PHONE ? 54 : 50, { t: lt, in: 0.7, color: INK, accent: '#7C3AED' });
  // Start free button
  const bw = PHONE ? 480 : 400, bh = PHONE ? 120 : 100, bx = CX - bw / 2, by = wy + (PHONE ? 220 : 175);
  const bk = POP(prog(lt, 1.1, 1.5));
  if (bk > 0) {
    g.save(); g.translate(CX, by + bh / 2); g.scale(bk, bk); g.translate(-CX, -(by + bh / 2));
    rr(bx + 12, by + 12, bw, bh, bh / 2); g.fillStyle = INK; g.fill();
    const gr = g.createLinearGradient(bx, 0, bx + bw, 0); GRAD.forEach((c, i) => gr.addColorStop(i / 2, c));
    rr(bx, by, bw, bh, bh / 2); g.fillStyle = gr; g.fill();
    small('Start free', CX, by + bh / 2 + (PHONE ? 16 : 14), PHONE ? 46 : 40, WHITE, 700);
    g.restore();
  }
  const press = prog(lt, 2.15, 2.22) * (1 - prog(lt, 2.25, 2.4));
  if (lt > 1.6 && lt < 2.9) { const ck = SIG(prog(lt, 1.6, 2.15)); cursor(lerp(CX + bw * 0.9, CX + bw * 0.36, ck), lerp(by + bh * 2.4, by + bh * 0.66, ck), press); }
  ring(CX + bw * 0.36, by + bh * 0.66, prog(lt, 2.2, 2.7), 20, 140, '#7C3AED');
  line([['adrender.app']], CX, by + bh + (PHONE ? 130 : 105), PHONE ? 60 : 52, { t: lt, in: 1.4, color: INK });
  line([['Free to start. No credit card needed.']], CX, by + bh + (PHONE ? 210 : 165), PHONE ? 36 : 30, { t: lt, in: 1.6, color: '#7A6E62' });
}

// ---------- main ----------
const SCENES = [s1, s2, s3, s4, s5, s6];
function render(t) {
  begin();
  let i = 0; while (i < SCENES.length - 1 && t >= S[i + 1]) i++;
  g.fillStyle = BG[i]; g.fillRect(0, 0, W, H);
  if (i !== 4) VID.forEach((v, j) => { if (!v.paused) v.pause(); if (v.readyState >= 1 && Math.abs(v.currentTime - CLIPS[j][1]) > 0.05) v.currentTime = CLIPS[j][1]; });
  SCENES[i](t);
  // colour slab for the next scene slides in (hard edge) just before the cut
  if (i < SCENES.length - 1) {
    const k = INOUT(prog(t, S[i + 1] - WIPE, S[i + 1]));
    if (k > 0) {
      if (PHONE) { const h = H * k; g.fillStyle = SHADE[i + 1]; g.fillRect(0, H - h - 40 * (1 - k), W, h + 40 * (1 - k)); g.fillStyle = BG[i + 1]; g.fillRect(0, H - h, W, h); }
      else { const w = W * k; g.fillStyle = SHADE[i + 1]; g.fillRect(W - w - 60 * (1 - k), 0, w + 60 * (1 - k), H); g.fillStyle = BG[i + 1]; g.fillRect(W - w, 0, w, H); }
    }
  }
}
// cue list for the sound track (seconds): used by the sound build script
window.CUES = { S, WIPE };
A.start(TOTAL, t => { if (!DT.tplBlue) build(); render(t); }, assets);
