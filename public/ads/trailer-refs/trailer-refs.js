// AdRender trailer 2, "references": her photo + a template -> the real cockpit -> Clone results with her in them -> Playground "She's at a luau." -> end card.
// Phone (1080x1920) and desktop (1920x1080). Hard colour slabs between scenes, nothing fades.
// Images are Mark's real renders (Dec 5 2026). The template shows clearly (Mark, Dec 5) with a "Template" tag over its logo; results are uncovered over it.
// Phone view draws the phone app's own cockpit sheet; desktop uses the real desktop cockpit screenshot.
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
  o5: '/ads/assets/ref-out-steps.webp', o7: '/ads/assets/ref-out-price.webp', ck: '/ads/assets/ref-cockpit.webp', logo: '/brand/logo/adrender-logo-1024.png',
  yb: '/showcase/yourbrand-logo.webp', vest: '/showcase/compression-vest.webp', a0: '/showcase/ad-01.webp', a1: '/showcase/ad-02.webp', a2: '/showcase/ad-03.webp', a3: '/showcase/ad-04.webp' };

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
  line([['Start with'], ['her photo.', 1]], CX, HY[0], HEAD, { t: lt, in: 0.1, color: INK, accent: '#C2410C' });
  const pw = PHONE ? 470 : 400, cy = PHONE ? 1050 : 680;
  polaroid(IMG.g1, CX - (PHONE ? 170 : 230), cy + (PHONE ? -40 : 0), pw, -0.08, SIG(prog(lt, 0.5, 0.75)), SHADE[0]);
  polaroid(IMG.g2, CX + (PHONE ? 170 : 230), cy + (PHONE ? 200 : 30), pw, 0.07, SIG(prog(lt, 0.95, 1.2)), SHADE[0]);
  tag('Reference', CX, PHONE ? 1600 : 1010, POP(prog(lt, 1.5, 1.85)));
}


// the template card, clear, with a "Template" tag sitting over the other brand's logo (top left)
function templateCard(x, y, w, h, r = 26, shade = INK) {
  pic(IMG.tpl, x, y, w, h, r, shade, 16);
  templateTag(x, y, w, h);
}
function templateTag(x, y, w, h) {
  const tx = x + w * 0.035, ty = y + h * 0.018, tw = w * 0.3, th = h * 0.072;
  rr(tx, ty, tw, th, th / 2); g.fillStyle = INK; g.fill();
  small('Template', tx + tw / 2, ty + th / 2 + th * 0.17, th * 0.46, WHITE, 600);
}
// before/after: a hard edge sweeps across and uncovers the result over the template (same framing)
function reveal(a, b, k, x, y, w, h, r) {
  drawCover(g, a, x, y, w, h, r);
  g.save(); g.beginPath(); g.rect(x + w * k, y, w, h); g.clip(); templateTag(x, y, w, h); g.restore();
  if (k <= 0) return;
  g.save(); g.beginPath(); g.rect(x, y, w * k, h); g.clip(); drawCover(g, b, x, y, w, h, r); g.restore();
  if (k < 1) { const ex = x + w * k; g.fillStyle = WHITE; g.fillRect(ex - 3, y, 6, h); g.beginPath(); g.arc(ex, y + h / 2, 22, 0, Math.PI * 2); g.fill();
    g.fillStyle = INK; g.beginPath(); g.moveTo(ex - 12, y + h / 2); g.lineTo(ex - 4, y + h / 2 - 7); g.lineTo(ex - 4, y + h / 2 + 7); g.fill();
    g.beginPath(); g.moveTo(ex + 12, y + h / 2); g.lineTo(ex + 4, y + h / 2 - 7); g.lineTo(ex + 4, y + h / 2 + 7); g.fill(); }
}
function arrow(x, y, k, color = '#FFE14D') {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.beginPath(); g.arc(0, 0, 40, 0, Math.PI * 2); g.fillStyle = color; g.fill();
  g.fillStyle = INK; g.fillRect(-16, -5, 22, 10); g.beginPath(); g.moveTo(18, 0); g.lineTo(2, -14); g.lineTo(2, 14); g.closePath(); g.fill(); g.restore();
}
function wrapText(text, x, y, maxW, size, lh, color, weight = 400) {
  g.save(); g.font = `${weight} ${size}px Inter`; g.fillStyle = color; g.textAlign = 'left'; g.letterSpacing = '0px';
  const ws = text.split(' '); let line = '', yy = y, last = [x, y];
  ws.forEach((w, i) => { const test = line ? line + ' ' + w : w; if (g.measureText(test).width > maxW && line) { g.fillText(line, x, yy); yy += lh; line = w; } else line = test; });
  if (line) g.fillText(line, x, yy); last = [x + g.measureText(line).width, yy]; g.restore(); return last;
}

// ---------- the phone app's cockpit sheet (drawn from the real phone UI) ----------
// o: { x, y, w, h, skill, brand, thumbs: [{im, k, dither}], chips, prompt, caret, hint, setting, save, tokens, press }
function phoneSheet(o) {
  const { x, y, w, h } = o, p = 30;
  rr(x, y, w, h, 44); g.fillStyle = '#1B1B1E'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,0.08)'; g.stroke();
  rr(x + w / 2 - 36, y + 18, 72, 8, 4); g.fillStyle = '#3A3A40'; g.fill();
  let cy = y + 50;
  // Skills chip + three icon buttons
  const sl = `Skills · ${o.skill}`, sw = measure(sl, 30, 500) + 110;
  rr(x + p, cy, sw, 72, 18); g.fillStyle = '#232327'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#34343A'; g.stroke();
  bolt(x + p + 20, cy + 36, 30, '#E8E8EE'); small(sl, x + p + 56, cy + 47, 30, '#E8E8EE', 500, 'left');
  g.save(); g.strokeStyle = '#E8E8EE'; g.lineWidth = 3; g.beginPath(); g.moveTo(x + p + sw - 38, cy + 31); g.lineTo(x + p + sw - 30, cy + 40); g.lineTo(x + p + sw - 22, cy + 31); g.stroke(); g.restore();
  for (let i = 0; i < 3; i++) { const bx = x + w - p - 72 - i * 86; rr(bx, cy, 72, 72, 18); g.fillStyle = '#232327'; g.fill(); g.strokeStyle = '#34343A'; g.stroke();
    g.save(); g.strokeStyle = '#CFCFD6'; g.lineWidth = 3; g.beginPath();
    if (i === 0) { g.moveTo(bx + 24, cy + 30); g.lineTo(bx + 36, cy + 42); g.lineTo(bx + 48, cy + 30); }
    else if (i === 1) { g.moveTo(bx + 36, cy + 20); g.lineTo(bx + 40, cy + 32); g.lineTo(bx + 52, cy + 36); g.lineTo(bx + 40, cy + 40); g.lineTo(bx + 36, cy + 52); g.lineTo(bx + 32, cy + 40); g.lineTo(bx + 20, cy + 36); g.lineTo(bx + 32, cy + 32); g.closePath(); }
    else { g.arc(bx + 36, cy + 36, 14, -2.5, 2.2); g.moveTo(bx + 22, cy + 22); g.lineTo(bx + 22, cy + 32); g.lineTo(bx + 32, cy + 32); }
    g.stroke(); g.restore(); }
  cy += 100;
  if (o.brand) {   // + button, brand, product
    rr(x + p, cy, 72, 72, 16); g.lineWidth = 2; g.strokeStyle = '#3A3A42'; g.stroke(); g.fillStyle = '#E8E8EE'; g.fillRect(x + p + 26, cy + 34, 20, 3); g.fillRect(x + p + 34, cy + 26, 3, 20);
    drawCover(g, IMG.yb, x + p + 96, cy + 20, 34, 34, 17); small('Your Brand ⌄', x + p + 140, cy + 47, 30, '#E8E8EE', 500, 'left');
    const px = x + p + 140 + measure('Your Brand ⌄', 30, 500) + 34; drawCover(g, IMG.vest, px, cy + 18, 30, 36, 6); small('Compression Vest ⌄', px + 42, cy + 47, 30, '#E8E8EE', 500, 'left');
    cy += 100;
  }
  if (o.thumbs && o.thumbs.length) {   // template | reference thumbnails
    let tx = x + p; const ts = 150;
    o.thumbs.forEach((tb, i) => {
      if (i === 1) { g.fillStyle = '#3A3A42'; g.fillRect(tx + 8, cy + 20, 3, ts - 40); tx += 28; }
      const k = POP(clamp01(tb.k)); if (k > 0) { g.save(); g.translate(tx + ts / 2, cy + ts / 2); g.scale(k, k); drawCover(g, tb.im, -ts / 2, -ts / 2, ts, ts, 22, 0.5, 0.35);
        g.beginPath(); g.arc(ts / 2 - 26, -ts / 2 + 26, 17, 0, Math.PI * 2); g.fillStyle = 'rgba(30,30,34,0.85)'; g.fill(); g.strokeStyle = '#EEE'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(ts / 2 - 32, -ts / 2 + 20); g.lineTo(ts / 2 - 20, -ts / 2 + 32); g.moveTo(ts / 2 - 20, -ts / 2 + 20); g.lineTo(ts / 2 - 32, -ts / 2 + 32); g.stroke(); g.restore(); }
      tx += ts + 16;
    });
    cy += ts + 30;
  }
  if (o.chips) {   // Colours, Logo
    let cx = x + p;
    o.chips.forEach(c => { const cw = measure(c, 28, 500) + (c === 'Colours' ? 150 : c === 'Logo' ? 120 : 70);
      rr(cx, cy, cw, 64, 32); g.fillStyle = '#232327'; g.fill(); let lx = cx + 22;
      if (c === 'Colours') { ['#B3261E', '#1F2A6B', '#3B4BA8'].forEach((col, j) => { g.beginPath(); g.arc(lx + 10 + j * 24, cy + 32, 10, 0, Math.PI * 2); g.fillStyle = col; g.fill(); }); lx += 84; }
      if (c === 'Logo') { drawCover(g, IMG.yb, lx, cy + 15, 34, 34, 8); lx += 46; }
      small(c, lx, cy + 42, 28, '#E8E8EE', 500, 'left'); small('×', cx + cw - 26, cy + 42, 30, '#9A9AA4', 400); cx += cw + 14; });
    cy += 90;
  }
  // prompt box
  const pbH = o.pbH || 250;
  rr(x + p, cy, w - p * 2, pbH, 20); g.fillStyle = '#161618'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#2E2E34'; g.stroke();
  if (o.prompt) { const end = wrapText(o.prompt, x + p + 26, cy + 56, w - p * 2 - 52, 34, 46, '#F2F2F4'); if (o.caret) { g.fillStyle = '#F2F2F4'; g.fillRect(end[0] + 4, end[1] - 30, 3, 40); } }
  else if (o.hint) wrapText(o.hint, x + p + 26, cy + 56, w - p * 2 - 52, 30, 42, '#6E6E78');
  cy += pbH + 40;
  small(o.setting, x + p, cy, 27, '#A0A0AA', 500, 'left'); small(o.save, x + p, cy + 38, 27, '#A0A0AA', 500, 'left');
  // bottom bar
  const by = y + h - 112;
  g.fillStyle = '#2A2A2E'; g.fillRect(x + 2, by - 18, w - 4, 2);
  for (let i = 0; i < 3; i++) { const bx = x + p + i * 96; rr(bx, by, 80, 80, 18); g.lineWidth = 2; g.strokeStyle = '#34343A'; g.stroke();
    g.save(); g.strokeStyle = '#CFCFD6'; g.lineWidth = 3; g.beginPath();
    if (i === 0) { [30, 40, 50].forEach((yy, j) => { g.moveTo(bx + 22, by + yy); g.lineTo(bx + 58, by + yy); }); }
    else if (i === 1) { g.rect(bx + 22, by + 28, 36, 28); g.moveTo(bx + 40, by + 34); g.lineTo(bx + 40, by + 50); }
    else { g.moveTo(bx + 34, by + 22); g.lineTo(bx + 44, by + 42); g.moveTo(bx + 26, by + 58); g.lineTo(bx + 30, by + 42); g.lineTo(bx + 54, by + 42); g.lineTo(bx + 56, by + 58); }
    g.stroke(); g.restore(); }
  const rw = 220, rh = 84, rx = x + w - p - rw, ry = by - 2;
  small(o.tokens, rx - 24, by + 50, 30, '#E8E8EE', 500, 'right');
  const s = 1 - 0.08 * (o.press || 0); g.save(); g.translate(rx + rw / 2, ry + rh / 2); g.scale(s, s); rr(-rw / 2, -rh / 2, rw, rh, 18); g.fillStyle = o.lit ? '#FFE14D' : '#F2EFE8'; g.fill();
  const tot = measure('Render', 32, 600) + 40; bolt(-tot / 2 - 2, 0, 30, INK); small('Render', -tot / 2 + 38, 12, 32, INK, 600, 'left'); g.restore();
  return { rx: rx + rw / 2, ry: ry + rh / 2 };
}
// the phone screen behind the sheet: top bar + the Browse grid
function phoneScreen(x, y, w, h) {
  rr(x - 10, y - 10, w + 20, h + 20, 70); g.fillStyle = '#2C2C31'; g.fill();
  g.save(); rr(x, y, w, h, 60); g.clip(); g.fillStyle = '#121214'; g.fillRect(x, y, w, h);
  small('◎ Personal ⌄', x + 40, y + 70, 30, '#CFCFD6', 500, 'left');
  rr(x + w - 400, y + 28, 250, 64, 16); g.fillStyle = '#232327'; g.fill(); small('Image', x + w - 340, y + 70, 28, WHITE, 600); small('Video', x + w - 215, y + 70, 28, '#8A8A94', 500);
  rr(x + w - 136, y + 28, 100, 64, 16); g.fillStyle = '#232327'; g.fill(); small('190', x + w - 86, y + 70, 28, '#E8E8EE', 500);
  const cw = (w - 100) / 2;
  for (let i = 0; i < 4; i++) { const cx = x + 40 + (i % 2) * (cw + 20), cy = y + 120 + Math.floor(i / 2) * (cw * 1.25 + 20); drawCover(g, IMG['a' + i], cx, cy, cw, cw * 1.25, 20); }
  g.restore();
}

// ---------- scene 2: an ad that works (the real template, clear) ----------
function s2(t) {
  const lt = t - S[1];
  if (PHONE) { line([['Pick an ad that']], CX, HY[0], HEAD, { t: lt, in: 0.1, color: WHITE }); line([['already'], ['works.', 1]], CX, HY[1], HEAD, { t: lt, in: 0.3, color: WHITE, accent: '#FFE14D' }); }
  else line([['Pick an ad that already'], ['works.', 1]], CX, HY[0], HEAD, { t: lt, in: 0.1, color: WHITE, accent: '#FFE14D' });
  const tw = PHONE ? 640 : 520, th = tw * 1.25, tx = PHONE ? CX - tw / 2 + 60 : CX - tw / 2 + 160, ty = PHONE ? 560 : 330;
  const k = SIG(prog(lt, 0.15, 0.6));
  templateCard(tx + (1 - k) * (W + 200), ty, tw, th);
  // the two photos shrink to the side
  const pk = SIG(prog(lt, 0, 0.5)), pw = PHONE ? 250 : 240;
  const px = PHONE ? 150 : tx - 330, py = PHONE ? 1560 : 560;
  polaroid(IMG.g1, lerp(CX - 230, px, pk), lerp(680, py, pk), lerp(400, pw, pk), -0.08, 1, SHADE[1]);
  polaroid(IMG.g2, lerp(CX + 230, px + (PHONE ? 150 : 70), pk), lerp(710, py + (PHONE ? 50 : 160), pk), lerp(400, pw, pk), 0.07, 1, SHADE[1]);
  if (!PHONE) { const ak = POP(prog(lt, 0.7, 1.0)); if (ak > 0) { g.save(); g.translate(tx - 90, ty + th / 2); g.scale(ak, ak); g.beginPath(); g.arc(0, 0, 44, 0, Math.PI * 2); g.fillStyle = '#FFE14D'; g.fill(); g.fillStyle = INK; g.fillRect(-19, -5, 38, 10); g.fillRect(-5, -19, 10, 38); g.restore(); } }
}

// ---------- scene 3: the cockpit (desktop: the real screenshot; phone: the phone app's sheet) ----------
const CK = { w: 3084, h: 578, prompt: [760, 326], cover: [748, 270, 860, 90], render: [2572, 472] };
const PROMPT = 'Use the girl from reference image as the main character.';
function s3(t) {
  const lt = t - S[2];
  if (PHONE) return s3phone(lt);
  const cyS = 640;
  const fit = { fx: 1440, fy: 289, z: (W - 60) / 2700 };
  const pan = INOUT(prog(lt, 1.7, 2.9));
  const refs = { fx: lerp(940, 1300, pan), fy: 330, z: 1.45 };
  const ren = { fx: 2200, fy: 400, z: 1.45 };
  const a = INOUT(prog(lt, 0.9, 1.5)), b = INOUT(prog(lt, 3.0, 3.6)), c = INOUT(prog(lt, 4.25, 4.75));
  let fx = lerp(fit.fx, refs.fx, a), fy = lerp(fit.fy, refs.fy, a), z = lerp(fit.z, refs.z, a);
  fx = lerp(fx, ren.fx, b); fy = lerp(fy, ren.fy, b); z = lerp(z, ren.z, b);
  fx = lerp(fx, fit.fx, c); fy = lerp(fy, fit.fy, c); z = lerp(z, fit.z, c);
  const enter = SIG(prog(lt, 0, 0.5));
  const toX = ix => CX + (ix - fx) * z, toY = iy => cyS + (iy - fy) * z + (1 - enter) * H;
  g.save(); g.translate(toX(0), toY(0)); g.scale(z, z);
  g.fillStyle = '#000'; g.fillRect(-4000, -300, 11000, CK.h + 600);
  g.drawImage(IMG.ck, 0, 0, CK.w, CK.h);
  const [cx0, cy0, cw0, ch0] = CK.cover; g.fillStyle = '#141413'; g.fillRect(cx0, cy0, cw0, ch0);
  const txt = typed(PROMPT, 1.6, 2.8, lt);
  g.font = '400 37px Inter'; g.fillStyle = '#E9E9EA'; g.textAlign = 'left'; g.letterSpacing = '0px'; g.fillText(txt, CK.prompt[0], CK.prompt[1]);
  if (lt > 1.5 && lt < 3.2 && Math.floor(lt * 3) % 2 === 0) { const tw = g.measureText(txt).width; g.fillRect(CK.prompt[0] + tw + 4, CK.prompt[1] - 32, 3, 42); }
  g.restore();
  const rx = toX(CK.render[0]), ry = toY(CK.render[1]);
  const press = prog(lt, 3.9, 3.97) * (1 - prog(lt, 4.0, 4.15));
  const ck = SIG(prog(lt, 3.3, 3.9));
  if (lt > 3.25 && lt < 4.3) cursor(lerp(rx + 260, rx + 20, ck), lerp(ry + 240, ry + 18, ck), press);
  ring(rx, ry, prog(lt, 3.95, 4.5), 30, 220, '#FFE14D');
  rr(-20, -20, W + 40, HY[1] + 90, 0); g.fillStyle = BG[2]; g.fill();
  line([['Drop both in.']], CX, HY[0], HEAD, { t: lt, in: 0.1, color: WHITE });
  line([['Press'], ['Render.', 1]], CX, HY[1], HEAD, { t: lt, in: 0.5, color: WHITE, accent: '#FFC83D' });
  tag('The real cockpit', CX, 990, POP(prog(lt, 0.6, 0.9)), '#2A2A33');
}
function s3phone(lt) {
  line([['Drop both in.']], CX, HY[0], HEAD, { t: lt, in: 0.1, color: WHITE });
  line([['Press'], ['Render.', 1]], CX, HY[1], HEAD, { t: lt, in: 0.5, color: WHITE, accent: '#FFC83D' });
  const sx = 70, sw = W - 140, enter = SIG(prog(lt, 0, 0.5)), off = (1 - enter) * 1400;
  const sy = 560 + off, sh = 1200;
  phoneScreen(sx, sy, sw, sh);
  // the cockpit sheet is open over the Browse grid
  const press = prog(lt, 3.9, 3.97) * (1 - prog(lt, 4.0, 4.15));
  const r = phoneSheet({ x: sx, y: sy + 170, w: sw, h: sh - 170, skill: 'Clone', brand: true,
    thumbs: [{ im: IMG.tpl, k: prog(lt, 0.6, 0.95) }, { im: IMG.g2, k: prog(lt, 0.95, 1.3) }],
    chips: ['Colours', 'Logo'], prompt: typed(PROMPT, 1.5, 2.9, lt), caret: lt > 1.4 && lt < 3.2 && Math.floor(lt * 3) % 2 === 0,
    pbH: 230, setting: 'Standard · 1K · 4:5 · 2 ads', save: 'Saving to Your Brand', tokens: '2 tokens', press, lit: lt > 3.97 && lt < 4.8 });
  const ck = SIG(prog(lt, 3.3, 3.9));
  if (lt > 3.25 && lt < 4.4) cursor(lerp(r.rx - 180, r.rx, ck), lerp(r.ry - 420, r.ry, ck), press);
  ring(r.rx, r.ry, prog(lt, 3.95, 4.5), 30, 200, '#FFE14D');
}

// ---------- scene 4: her photo + template = the new ads ----------
function sign(ch, x, y, k) {   // round yellow + or = that pops in
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.beginPath(); g.arc(0, 0, 46, 0, Math.PI * 2); g.fillStyle = '#FFE14D'; g.fill();
  g.fillStyle = INK; if (ch === '+') { g.fillRect(-20, -5, 40, 10); g.fillRect(-5, -20, 10, 40); } else { g.fillRect(-20, -13, 40, 9); g.fillRect(-20, 4, 40, 9); } g.restore();
}
function s4(t) {
  const lt = t - S[3];
  if (PHONE) { line([['Same girl.']], CX, HY[0], HEAD, { t: lt, in: 0.1, color: WHITE }); line([['Your brand.', 1]], CX, HY[1], HEAD, { t: lt, in: 0.25, color: WHITE, accent: '#FFE14D' }); }
  else line([['Same girl.'], ['Your brand.', 1]], CX, HY[0], HEAD, { t: lt, in: 0.1, color: WHITE, accent: '#FFE14D' });
  // her photo + template (top) = two new ads (bottom). Desktop: one row, photo + template = ad, ad.
  const cw = PHONE ? 430 : 340, ch = cw * 1.25, sg = PHONE ? 90 : 110;
  let P;
  if (PHONE) {
    const xl = CX - sg / 2 - cw, xr = CX + sg / 2;
    P = { girl: [xl, 540], tpl: [xr, 540], r1: [xl, 1210], r2: [xr, 1210], plus: [CX, 540 + ch / 2], eq: [CX, 540 + ch + (1210 - 540 - ch) / 2] };
  } else {
    const gap = 28, total = 4 * cw + 2 * sg + gap, x0 = CX - total / 2, y0 = 380;
    P = { girl: [x0, y0], tpl: [x0 + cw + sg, y0], r1: [x0 + 2 * cw + 2 * sg, y0], r2: [x0 + 3 * cw + 2 * sg + gap, y0],
      plus: [x0 + cw + sg / 2, y0 + ch / 2], eq: [x0 + 2 * cw + sg * 1.5, y0 + ch / 2] };
  }
  const kg = SIG(prog(lt, 0, 0.4)), kt = SIG(prog(lt, 0.2, 0.6));
  pic(IMG.g2, P.girl[0] - (1 - kg) * 1200, P.girl[1], cw, ch, 26, INK, 16);
  tag('Her photo', P.girl[0] + cw / 2 - (1 - kg) * 1200, P.girl[1] + ch - 44, POP(prog(lt, 0.45, 0.75)));
  templateCard(P.tpl[0] + (1 - kt) * 1200, P.tpl[1], cw, ch);
  sign('+', P.plus[0], P.plus[1], POP(prog(lt, 0.6, 0.9)));
  sign('=', P.eq[0], P.eq[1], POP(prog(lt, 0.9, 1.2)));
  // the two bottom cards arrive as the template, then a hard edge uncovers the new ads
  [[P.r1, IMG.o7, 1.0], [P.r2, IMG.o5, 1.15]].forEach(([[x, y], im, at], i) => {
    const kin = SIG(prog(lt, at, at + 0.35)); if (kin <= 0) return;
    const yy = y + (1 - kin) * (PHONE ? 900 : 800);
    rr(x + 16, yy + 16, cw, ch, 26); g.fillStyle = INK; g.fill();
    const rs = at + 0.5 + i * 0.55;
    reveal(IMG.tpl, im, SIG(prog(lt, rs, rs + 0.9)), x, yy, cw, ch, 26);
    tag('Clone', x + cw / 2, yy + ch - 44, POP(prog(lt, rs + 0.95, rs + 1.25)));
  });
}

// ---------- scene 5: Playground, no template ----------
function s5(t) {
  const lt = t - S[4];
  if (PHONE) return s5phone(lt);
  line([['Or just'], ['ask.', 1]], 160, 300, HEAD, { t: lt, in: 0.1, color: WHITE, accent: '#FFC83D', align: 'left' });
  const bw = 780, bh = 190, bx = 160, by = 400;
  const pk = SIG(prog(lt, 0.2, 0.6)), byy = by + (1 - pk) * 900;
  box(bx, byy, bw, bh, 28, '#151518', INK, 16);
  const fs = 27, chH = 60;
  const cl = 'Skills · Playground', cw = measure(cl, fs, 500) + 76;
  rr(bx + 24, byy + bh - chH - 24, cw, chH, 16); g.fillStyle = '#26262E'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,0.12)'; g.stroke();
  bolt(bx + 40, byy + bh - 24 - chH / 2, fs * 0.95, '#C9B8FF'); small(cl, bx + 72, byy + bh - 24 - chH / 2 + fs * 0.36, fs, '#E8E8EE', 500, 'left');
  const txt = typed("She's at a luau.", 0.8, 1.6, lt), ps = 42;
  g.save(); g.font = `500 ${ps}px Inter`; g.fillStyle = WHITE; g.textAlign = 'left'; g.fillText(txt, bx + 30, byy + 30 + ps);
  if (lt > 0.6 && lt < 2.0 && Math.floor(lt * 3) % 2 === 0) { const tw = g.measureText(txt).width; g.fillRect(bx + 32 + tw, byy + 30 + 6, 3, ps); }
  g.restore();
  const rw = 200, rh = chH, rx = bx + bw - rw - 24, ry = byy + bh - rh - 24;
  const press = prog(lt, 1.95, 2.02) * (1 - prog(lt, 2.05, 2.2)), s = 1 - 0.08 * press;
  g.save(); g.translate(rx + rw / 2, ry + rh / 2); g.scale(s, s); rr(-rw / 2, -rh / 2, rw, rh, 14); g.fillStyle = lt > 2.0 && lt < 2.9 ? '#FFE14D' : '#F2EFE8'; g.fill();
  const tot = measure('Render', fs, 600) + fs + 8; bolt(-tot / 2 - 2, 0, fs, INK); small('Render', -tot / 2 + fs + 8, fs * 0.36, fs, INK, 600, 'left'); g.restore();
  const ck = SIG(prog(lt, 1.5, 1.95));
  if (lt > 1.45 && lt < 2.5) cursor(lerp(rx + rw + 160, rx + rw * 0.55, ck), lerp(ry + 260, ry + rh * 0.6, ck), press);
  ring(rx + rw / 2, ry + rh / 2, prog(lt, 2.0, 2.5), 30, 180, WHITE);
  luauResult(lt, 1100, 130, 640);
}
function luauResult(lt, x, y, w) {
  const h = w * 1152 / 928, rk = prog(lt, 2.2, 3.0);
  if (lt > 2.05) {
    const k = POP(prog(lt, 2.05, 2.35)); g.save(); g.translate(x + w / 2, y + h / 2); g.scale(k, k); g.translate(-(x + w / 2), -(y + h / 2));
    rr(x + 18, y + 18, w, h, 28); g.fillStyle = INK; g.fill();
    swap(DT.blank, IMG.o4, rk, x, y, w, h, 28, PHONE ? 26 : 24);
    if (rk > 0 && rk < 1) { g.fillStyle = '#FFE14D'; g.fillRect(x - 10, y + h * SIG(rk) - 4, w + 20, 8); }
    g.restore();
  }
  tag('Playground · no template', x + w / 2, y + h - 56, POP(prog(lt, 3.05, 3.35)));
}
function s5phone(lt) {
  line([['Or just'], ['ask.', 1]], CX, HY[0], HEAD, { t: lt, in: 0.1, color: WHITE, accent: '#FFC83D' });
  // the phone app's sheet with Playground; after Render it drops away and the result takes its place
  const sx = 70, sw = W - 140, enter = SIG(prog(lt, 0.2, 0.6)), leave = SIG(prog(lt, 2.15, 2.55));
  const sy = 560 + (1 - enter) * 1400 + leave * 1500;
  const press = prog(lt, 1.95, 2.02) * (1 - prog(lt, 2.05, 2.2));
  if (leave < 1) {
    const r = phoneSheet({ x: sx, y: sy, w: sw, h: 760, skill: 'Playground', brand: false, thumbs: [], chips: null,
      prompt: typed("She's at a luau.", 0.8, 1.6, lt), caret: lt > 0.6 && lt < 2.0 && Math.floor(lt * 3) % 2 === 0, pbH: 280,
      setting: 'Standard · 1K · 4:5 · 1 ad', save: 'Saving to Your Brand', tokens: '1 token', press, lit: lt > 2.0 });
    const ck = SIG(prog(lt, 1.5, 1.95));
    if (lt > 1.45 && lt < 2.3) cursor(lerp(r.rx - 200, r.rx, ck), lerp(r.ry - 300, r.ry, ck), press);
    ring(r.rx, r.ry, prog(lt, 2.0, 2.5), 30, 180, WHITE);
  }
  luauResult(lt, CX - 340, 560, 680);
}

function build() {
  const b = A.mk(400, 497, 1), bx = b.getContext('2d'); bx.fillStyle = '#26262E'; bx.fillRect(0, 0, 400, 497);
  A.ditherField(bx, { x: 0, y: 0, w: 400, h: 497, cell: 8, on: '#3A3A46', key: 'bl', field: (u, v) => 0.35 + 0.3 * Math.sin(u * 6 + v * 4) });
  DT.blank = b;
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
A.start(TOTAL, t => { if (!DT.blank) build(); render(t); }, assets);
