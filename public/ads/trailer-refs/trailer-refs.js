// AdRender trailer 2, "references": her photo + a template -> the real cockpit -> Clone results with her in them -> Playground "She's at a luau." -> end card.
// Phone (1080x1920) and desktop (1920x1080). Hard colour slabs between scenes, nothing fades.
// Images are Mark's real renders (Dec 5 2026). The template is another brand's ad, so it only ever shows as pixel dither (also inside the cockpit picture).
const A = AD, { PHONE, W, H, clamp01, lerp, prog, bezier, ctx, begin, IMG, drawCover, words, measure, dissolve } = A;
const TOTAL = 23.0;
const SIG = bezier(0.2, 0, 0, 1), POP = bezier(0.34, 1.45, 0.64, 1), INOUT = bezier(0.65, 0, 0.35, 1);
const g = ctx;
const S = [0, 3.0, 5.8, 10.8, 15.0, 19.4, TOTAL];
const BG = ['#FFC83D', '#12A39A', '#0E0E12', '#FF5A4E', '#6B3FD6', '#FFF6EA'];
const SHADE = ['#D99A0B', '#0A6E68', '#000000', '#C2341F', '#4A23A8', '#EADBC6'];
const INK = '#0E0E14', WHITE = '#FFFFFF', GRAD = ['#4F8DF7', '#9B6BF2', '#FF8A3D'];
const WIPE = 0.3;
const assets = { g1: '/ads/assets/ref-girl-1.webp', g2: '/ads/assets/ref-girl-2.webp', tpl: '/ads/assets/ref-template.webp', o4: '/ads/assets/ref-out-luau.webp',
  o5: '/ads/assets/ref-out-steps.webp', o7: '/ads/assets/ref-out-price.webp', ck: '/ads/assets/ref-cockpit.webp', logo: '/brand/logo/adrender-logo-1024.png' };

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

// ---------- layout ----------
const HEAD = PHONE ? 106 : 124;
const HY = PHONE ? [330, 460] : [180, 315];
const CX = W / 2;
function tag(text, x, y, k, fill = INK, color = WHITE, size = PHONE ? 34 : 28) {   // small label that pops in (scale)
  if (k <= 0) return; const w = measure(text, size, 600) + size * 1.4, h = size * 2;
  g.save(); g.translate(x, y); g.scale(k, k); rr(-w / 2, -h / 2, w, h, h / 2); g.fillStyle = fill; g.fill();
  small(text, 0, size * 0.36, size, color, 600); g.restore();
}
function polaroid(im, cx, cy, w, rot, k, shade) {   // photo in a white frame; slaps down (scale from big)
  if (k <= 0) return; const pad = w * 0.05, ih = w * 1.15, h = ih + pad + w * 0.16, s = lerp(1.6, 1, k);
  g.save(); g.translate(cx, cy); g.rotate(rot); g.scale(s, s);
  g.fillStyle = shade; g.fillRect(-w / 2 + 14, -h / 2 + 14, w, h);
  g.fillStyle = '#FFFDF8'; g.fillRect(-w / 2, -h / 2, w, h);
  drawCover(g, im, -w / 2 + pad, -h / 2 + pad, w - pad * 2, ih - pad, 4, 0.5, 0.35);
  g.restore();
}
function typed(text, t0, t1, lt) { const n = Math.round(text.length * clamp01(prog(lt, t0, t1))); return text.slice(0, n); }

// ---------- scene 1: her photos ----------
function s1(t) {
  const lt = t - S[0];
  if (PHONE) { line([['Start with']], CX, HY[0], HEAD, { t: lt, in: 0.1, color: INK }); line([['her photo.', 1]], CX, HY[1], HEAD, { t: lt, in: 0.25, color: INK, accent: '#C2410C' }); }
  else line([['Start with'], ['her photo.', 1]], CX, HY[0], HEAD, { t: lt, in: 0.1, color: INK, accent: '#C2410C' });
  const pw = PHONE ? 470 : 400, cy = PHONE ? 1050 : 680;
  polaroid(IMG.g1, CX - (PHONE ? 170 : 230), cy + (PHONE ? -40 : 0), pw, -0.08, SIG(prog(lt, 0.5, 0.75)), SHADE[0]);
  polaroid(IMG.g2, CX + (PHONE ? 170 : 230), cy + (PHONE ? 200 : 30), pw, 0.07, SIG(prog(lt, 0.95, 1.2)), SHADE[0]);
  tag('Reference', CX, PHONE ? 1600 : 1010, POP(prog(lt, 1.5, 1.85)));
}

// ---------- scene 2: an ad that works (other brand stays dither) ----------
function s2(t) {
  const lt = t - S[1];
  if (PHONE) { line([['Pick an ad that']], CX, HY[0], HEAD, { t: lt, in: 0.1, color: WHITE }); line([['already'], ['works.', 1]], CX, HY[1], HEAD, { t: lt, in: 0.3, color: WHITE, accent: '#FFE14D' }); }
  else line([['Pick an ad that already'], ['works.', 1]], CX, HY[0], HEAD, { t: lt, in: 0.1, color: WHITE, accent: '#FFE14D' });
  const tw = PHONE ? 560 : 420, th = tw * 1.25, tx = CX - tw / 2 + (PHONE ? 0 : 120), ty = PHONE ? 520 : 330;
  const k = SIG(prog(lt, 0.15, 0.6));
  pic(DT.tplTeal, tx + (1 - k) * (W + 200), ty, tw, th, 26, INK, 18);
  tag('Template', tx + tw / 2, ty + th + (PHONE ? 70 : 60), POP(prog(lt, 0.9, 1.2)));
  // the two photos shrink to the side
  const pk = SIG(prog(lt, 0, 0.5)), pw = PHONE ? 230 : 220;
  const px = PHONE ? 170 : tx - 340, py = PHONE ? 1520 : 560;
  polaroid(IMG.g1, lerp(CX - 230, px, pk), lerp(680, py, pk), lerp(400, pw, pk), -0.08, 1, SHADE[1]);
  polaroid(IMG.g2, lerp(CX + 230, px + (PHONE ? 140 : 70), pk), lerp(710, py + (PHONE ? 40 : 150), pk), lerp(400, pw, pk), 0.07, 1, SHADE[1]);
  if (!PHONE) { const ak = POP(prog(lt, 0.7, 1.0)); if (ak > 0) { g.save(); g.translate(tx - 90, ty + th / 2); g.scale(ak, ak); g.beginPath(); g.arc(0, 0, 44, 0, Math.PI * 2); g.fillStyle = '#FFE14D'; g.fill(); g.fillStyle = INK; g.fillRect(-19, -5, 38, 10); g.fillRect(-5, -19, 10, 38); g.restore(); } }
}

// ---------- scene 3: the real cockpit ----------
// source coordinates in ref-cockpit.webp (3084x578)
const CK = { w: 3084, h: 578, prompt: [760, 326], cover: [748, 270, 860, 90], render: [2572, 472] };
const PROMPT = 'Use the girl from reference image as the main character.';
function s3(t) {
  const lt = t - S[2];
  const cyS = PHONE ? 1040 : 640;   // where the bar sits on screen
  // camera: fit -> references + prompt -> Render
  const fit = { fx: 1440, fy: 289, z: PHONE ? (W - 30) / 2700 : (W - 60) / 2700 };
  const pan = INOUT(prog(lt, 1.7, 2.9));   // follow the typing to the right
  const refs = { fx: PHONE ? lerp(640, 1400, pan) : lerp(940, 1300, pan), fy: 330, z: PHONE ? 1.5 : 1.45 };
  const ren = { fx: PHONE ? 2400 : 2200, fy: 400, z: PHONE ? 1.5 : 1.45 };
  const a = INOUT(prog(lt, 0.9, 1.5)), b = INOUT(prog(lt, 3.0, 3.6)), c = INOUT(prog(lt, 4.25, 4.75));
  let fx = lerp(fit.fx, refs.fx, a), fy = lerp(fit.fy, refs.fy, a), z = lerp(fit.z, refs.z, a);
  fx = lerp(fx, ren.fx, b); fy = lerp(fy, ren.fy, b); z = lerp(z, ren.z, b);
  fx = lerp(fx, fit.fx, c); fy = lerp(fy, fit.fy, c); z = lerp(z, fit.z, c);
  const enter = SIG(prog(lt, 0, 0.5));
  const toX = ix => CX + (ix - fx) * z, toY = iy => cyS + (iy - fy) * z + (1 - enter) * H;
  g.save(); g.translate(toX(0), toY(0)); g.scale(z, z);
  g.fillStyle = '#000'; g.fillRect(-4000, -300, 11000, CK.h + 600);
  g.drawImage(IMG.ck, 0, 0, CK.w, CK.h);
  // retype the prompt
  const [cx0, cy0, cw0, ch0] = CK.cover; g.fillStyle = '#141413'; g.fillRect(cx0, cy0, cw0, ch0);
  const txt = typed(PROMPT, 1.6, 2.8, lt);
  g.font = '400 37px Inter'; g.fillStyle = '#E9E9EA'; g.textAlign = 'left'; g.letterSpacing = '0px'; g.fillText(txt, CK.prompt[0], CK.prompt[1]);
  if (lt > 1.5 && lt < 3.2 && Math.floor(lt * 3) % 2 === 0) { const tw = g.measureText(txt).width; g.fillRect(CK.prompt[0] + tw + 4, CK.prompt[1] - 32, 3, 42); }
  g.restore();
  // Render press
  const rx = toX(CK.render[0]), ry = toY(CK.render[1]);
  const press = prog(lt, 3.9, 3.97) * (1 - prog(lt, 4.0, 4.15));
  const ck = SIG(prog(lt, 3.3, 3.9));
  if (lt > 3.25 && lt < 4.3) cursor(lerp(rx + 260, rx + 20, ck), lerp(ry + 240, ry + 18, ck), press);
  ring(rx, ry, prog(lt, 3.95, 4.5), 30, 220, '#FFE14D');
  // headline on its own band
  rr(-20, -20, W + 40, HY[1] + (PHONE ? 90 : 70) + 20, 0); g.fillStyle = BG[2]; g.fill();
  line([['Drop both in.']], CX, HY[0], HEAD, { t: lt, in: 0.1, color: WHITE });
  line([['Press'], ['Render.', 1]], CX, HY[1], HEAD, { t: lt, in: 0.5, color: WHITE, accent: '#FFC83D' });
  tag('The real cockpit', CX, PHONE ? 1480 : 990, POP(prog(lt, 0.6, 0.9)), '#2A2A33');
}

// ---------- scene 4: Clone results ----------
function s4(t) {
  const lt = t - S[3];
  if (PHONE) { line([['Same girl.']], CX, HY[0], HEAD, { t: lt, in: 0.1, color: WHITE }); line([['Your brand.', 1]], CX, HY[1], HEAD, { t: lt, in: 0.25, color: WHITE, accent: '#FFE14D' }); }
  else line([['Same girl.'], ['Your brand.', 1]], CX, HY[0], HEAD, { t: lt, in: 0.1, color: WHITE, accent: '#FFE14D' });
  const w1 = PHONE ? 600 : 430, h1 = w1 * 1152 / 928;
  const k0 = SIG(prog(lt, 0, 0.4)), slide = SIG(prog(lt, 2.0, 2.5));
  const x1 = PHONE ? lerp(CX - w1 / 2, 70, slide) : lerp(CX - w1 / 2, CX - w1 - 40, slide), y1 = (PHONE ? lerp(520, 470, slide) : 300) + (1 - k0) * -1200;
  const sk = prog(lt, 0.55, 1.45);
  rr(x1 + 18, y1 + 18, w1, h1, 26); g.fillStyle = INK; g.fill();
  swap(DT.tplCoral, IMG.o7, sk, x1, y1, w1, h1, 26, PHONE ? 24 : 20);
  if (sk > 0 && sk < 1) { g.fillStyle = '#FFE14D'; g.fillRect(x1 - 10, y1 + h1 * SIG(sk) - 4, w1 + 20, 8); }
  tag('Clone', x1 + (PHONE ? 110 : 100), y1 + h1 - 50, POP(prog(lt, 1.5, 1.8)));
  // second result slides in
  const k2 = SIG(prog(lt, 2.1, 2.6));
  const x2 = PHONE ? 410 : CX + 40, y2 = PHONE ? 930 : 300;
  if (k2 > 0) {
    const xx = x2 + (1 - k2) * (W + 100);
    pic(IMG.o5, xx, y2, w1, h1, 26, INK, 18);
    tag('Clone', xx + w1 - (PHONE ? 110 : 100), y2 + h1 - 50, POP(prog(lt, 2.7, 3.0)));
  }
  // her photo as a small round badge on each result
  [[x1, y1, 1.6], [x2 + (1 - k2) * (W + 100), y2, 2.8]].forEach(([x, y, at], i) => {
    const k = POP(prog(lt, at, at + 0.3)); if (k <= 0 || (i === 1 && k2 <= 0)) return;
    const r = PHONE ? 62 : 52; g.save(); g.translate(i ? x + 70 : x + w1 - 70, y + 70); g.scale(k, k);
    g.beginPath(); g.arc(0, 0, r + 7, 0, Math.PI * 2); g.fillStyle = WHITE; g.fill(); drawCover(g, IMG.g2, -r, -r, r * 2, r * 2, r, 0.5, 0.3); g.restore();
  });
}

// ---------- scene 5: Playground, no template ----------
function s5(t) {
  const lt = t - S[4];
  if (PHONE) line([['Or just'], ['ask.', 1]], CX, HY[0], HEAD, { t: lt, in: 0.1, color: WHITE, accent: '#FFC83D' });
  else line([['Or just'], ['ask.', 1]], 160, 300, HEAD, { t: lt, in: 0.1, color: WHITE, accent: '#FFC83D', align: 'left' });
  // prompt box
  const bw = PHONE ? 960 : 780, bh = PHONE ? 200 : 190, bx = PHONE ? CX - bw / 2 : 160, by = PHONE ? 420 : 400;
  const pk = SIG(prog(lt, 0.2, 0.6)), byy = by + (1 - pk) * 900;
  box(bx, byy, bw, bh, 28, '#151518', INK, 16);
  const fs = PHONE ? 30 : 27, chH = PHONE ? 66 : 60;
  // Skills chip
  const cl = 'Skills · Playground', cw = measure(cl, fs, 500) + 76;
  rr(bx + 24, byy + bh - chH - 24, cw, chH, 16); g.fillStyle = '#26262E'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,0.12)'; g.stroke();
  bolt(bx + 40, byy + bh - 24 - chH / 2, fs * 0.95, '#C9B8FF'); small(cl, bx + 72, byy + bh - 24 - chH / 2 + fs * 0.36, fs, '#E8E8EE', 500, 'left');
  // typed prompt (Mark's own words)
  const txt = typed("She's at a luau.", 0.8, 1.6, lt), ps = PHONE ? 46 : 42;
  g.save(); g.font = `500 ${ps}px Inter`; g.fillStyle = WHITE; g.textAlign = 'left'; g.fillText(txt, bx + 30, byy + 30 + ps);
  if (lt > 0.6 && lt < 2.0 && Math.floor(lt * 3) % 2 === 0) { const tw = g.measureText(txt).width; g.fillRect(bx + 32 + tw, byy + 30 + 6, 3, ps); }
  g.restore();
  // Render button
  const rw = PHONE ? 230 : 200, rh = chH, rx = bx + bw - rw - 24, ry = byy + bh - rh - 24;
  const press = prog(lt, 1.95, 2.02) * (1 - prog(lt, 2.05, 2.2)), s = 1 - 0.08 * press;
  g.save(); g.translate(rx + rw / 2, ry + rh / 2); g.scale(s, s); rr(-rw / 2, -rh / 2, rw, rh, 14); g.fillStyle = lt > 2.0 && lt < 2.9 ? '#FFE14D' : '#F2EFE8'; g.fill();
  const tot = measure('Render', fs, 600) + fs + 8; bolt(-tot / 2 - 2, 0, fs, INK); small('Render', -tot / 2 + fs + 8, fs * 0.36, fs, INK, 600, 'left'); g.restore();
  const ck = SIG(prog(lt, 1.5, 1.95));
  if (lt > 1.45 && lt < 2.5) cursor(lerp(rx + rw + 160, rx + rw * 0.55, ck), lerp(ry + 260, ry + rh * 0.6, ck), press);
  ring(rx + rw / 2, ry + rh / 2, prog(lt, 2.0, 2.5), 30, 180, WHITE);
  // the result
  const cw2 = PHONE ? 660 : 640, ch2 = cw2 * 1152 / 928, cx2 = PHONE ? CX - cw2 / 2 : 1100, cy2 = PHONE ? 700 : 130;
  const rk = prog(lt, 2.2, 3.0);
  if (lt > 2.05) {
    const k = POP(prog(lt, 2.05, 2.35)); g.save(); g.translate(cx2 + cw2 / 2, cy2 + ch2 / 2); g.scale(k, k); g.translate(-(cx2 + cw2 / 2), -(cy2 + ch2 / 2));
    rr(cx2 + 18, cy2 + 18, cw2, ch2, 28); g.fillStyle = INK; g.fill();
    swap(DT.blank, IMG.o4, rk, cx2, cy2, cw2, ch2, 28, PHONE ? 26 : 24);
    if (rk > 0 && rk < 1) { g.fillStyle = '#FFE14D'; g.fillRect(cx2 - 10, cy2 + ch2 * SIG(rk) - 4, cw2 + 20, 8); }
    g.restore();
  }
  tag('Playground · no template', cx2 + cw2 / 2, cy2 + ch2 - 56, POP(prog(lt, 3.05, 3.35)));
}

// ---------- scene 6: end card ----------
function s6(t) {
  const lt = t - S[5];
  const ly = PHONE ? 660 : 290, lh = PHONE ? 300 : 230;
  const k = POP(prog(lt, 0.05, 0.6)), rot = (1 - SIG(prog(lt, 0.05, 0.7))) * -0.5;
  g.save(); g.translate(CX, ly); g.rotate(rot); g.scale(k, k); A.logo(g, 0, 0, lh); g.restore();
  const ws = PHONE ? 150 : 140, wy = ly + lh / 2 + (PHONE ? 210 : 175);
  words(g, { solid: true, text: 'AdRender', x: CX, y: wy, size: ws, weight: 700, track: -0.05, grad: ['#3D6BFF', '#9B4BFF'], t: lt, in: 0.35 });
  line([['Put real people in'], ['every ad.', 1]], CX, wy + (PHONE ? 120 : 100), PHONE ? 54 : 50, { t: lt, in: 0.7, color: INK, accent: '#C2410C' });
  const bw = PHONE ? 480 : 400, bh = PHONE ? 120 : 100, bx = CX - bw / 2, by = wy + (PHONE ? 220 : 175);
  const bk = POP(prog(lt, 1.1, 1.5));
  if (bk > 0) {
    g.save(); g.translate(CX, by + bh / 2); g.scale(bk, bk); g.translate(-CX, -(by + bh / 2));
    rr(bx + 12, by + 12, bw, bh, bh / 2); g.fillStyle = INK; g.fill();
    const gr = g.createLinearGradient(bx, 0, bx + bw, 0); GRAD.forEach((c, i) => gr.addColorStop(i / 2, c));
    rr(bx, by, bw, bh, bh / 2); g.fillStyle = gr; g.fill();
    small('Start free', CX, by + bh / 2 + (PHONE ? 16 : 14), PHONE ? 46 : 40, WHITE, 700); g.restore();
  }
  const press = prog(lt, 2.15, 2.22) * (1 - prog(lt, 2.25, 2.4));
  if (lt > 1.6 && lt < 2.9) { const ck = SIG(prog(lt, 1.6, 2.15)); cursor(lerp(CX + bw * 0.9, CX + bw * 0.36, ck), lerp(by + bh * 2.4, by + bh * 0.66, ck), press); }
  ring(CX + bw * 0.36, by + bh * 0.66, prog(lt, 2.2, 2.7), 20, 140, '#C2410C');
  line([['adrender.app']], CX, by + bh + (PHONE ? 130 : 105), PHONE ? 60 : 52, { t: lt, in: 1.4, color: INK });
  line([['Free to start. No credit card needed.']], CX, by + bh + (PHONE ? 210 : 165), PHONE ? 36 : 30, { t: lt, in: 1.6, color: '#7A6E62' });
}

function build() {
  DT.tplTeal = dither(IMG.tpl, '#FFFFFF', '#0A6E68', 'dt', 400, 500, 6);
  DT.tplCoral = dither(IMG.tpl, '#FFFFFF', '#B3261E', 'dc', 400, 500, 6);
  const b = A.mk(400, 497, 1), bx = b.getContext('2d'); bx.fillStyle = '#26262E'; bx.fillRect(0, 0, 400, 497);
  A.ditherField(bx, { x: 0, y: 0, w: 400, h: 497, cell: 8, on: '#3A3A46', key: 'bl', field: (u, v) => 0.35 + 0.3 * Math.sin(u * 6 + v * 4) });
  DT.blank = b;
}

// ---------- main ----------
const SCENES = [s1, s2, s3, s4, s5, s6];
function render(t) {
  begin();
  let i = 0; while (i < SCENES.length - 1 && t >= S[i + 1]) i++;
  g.fillStyle = BG[i]; g.fillRect(0, 0, W, H);
  SCENES[i](t);
  if (i < SCENES.length - 1) {
    const k = INOUT(prog(t, S[i + 1] - WIPE, S[i + 1]));
    if (k > 0) {
      if (PHONE) { const h = H * k; g.fillStyle = SHADE[i + 1]; g.fillRect(0, H - h - 40 * (1 - k), W, h + 40 * (1 - k)); g.fillStyle = BG[i + 1]; g.fillRect(0, H - h, W, h); }
      else { const w = W * k; g.fillStyle = SHADE[i + 1]; g.fillRect(W - w - 60 * (1 - k), 0, w + 60 * (1 - k), H); g.fillStyle = BG[i + 1]; g.fillRect(W - w, 0, w, H); }
    }
  }
}
A.start(TOTAL, t => { if (!DT.tplTeal) build(); render(t); }, assets);
