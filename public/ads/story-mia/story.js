// AdRender story ad: Story ad: Mia (girl) (phone only, 1080x1920). Opens on a cover-art style collage of drawn panels (our own art, no game artwork),
// zooms into one panel and tells a short story that ends with AdRender. Sound effects only. Lettering: Titan One + Mr Dafoe (SIL OFL, /ads/fonts).
// Built by /home/claude/cover/make_cover.py from shared parts.
const A = AD, { W, H, clamp01, lerp, prog, bezier, ctx, begin, IMG, drawCover, words, measure, dissolve } = A;
const PHONE = true;
const SIG = bezier(0.2, 0, 0, 1), POP = bezier(0.34, 1.6, 0.64, 1), INOUT = bezier(0.65, 0, 0.35, 1);
const g = ctx;
const INK = '#0E0E14', WHITE = '#FFFFFF', YEL = '#FFE14D', GRAD = ['#4F8DF7', '#9B6BF2', '#FF8A3D'];


const TL = {"title": 1.0, "zoom": 2.4, "s1": 3.4, "s2": 6.0, "s3": 8.4, "s4": 11.0, "boom": 13.2, "s6": 15.8, "s7": 18.0, "end": 20.4}, TOTAL = 23.6;
const T = [0, 0, 0, 0, 0, 0, 0, 0, TL.boom, TL.s6];   // for the frame renderer (video window)
const tpls = Array.from({ length: 13 }, (_, i) => `/showcase/tpl-${String(i + 1).padStart(2, '0')}.webp`);
const ads = Array.from({ length: 13 }, (_, i) => `/showcase/ad-${String(i + 1).padStart(2, '0')}.webp`);
const assets = { tpl: '/ads/assets/ref-template.webp', out: '/showcase/shoe-output.webp', vest: '/ads/assets/ref-product-vest.webp', logo: '/brand/logo/adrender-logo-1024.png',
  g2: '/ads/assets/ref-girl-2.webp', rtpl: '/ads/assets/ref-template.webp', o7: '/ads/assets/ref-out-price.webp', v0: '/showcase/vad-04.webp', v1: '/showcase/vad-01.webp', v2: '/showcase/vad-05.webp' };
tpls.forEach((s, i) => assets['t' + i] = s); ads.forEach((s, i) => assets['a' + i] = s);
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

function tag(text, x, y, k, fill = INK, color = WHITE, size = PHONE ? 34 : 28) {   // small label that pops in (scale)
  if (k <= 0) return; const w = measure(text, size, 600) + size * 1.4, h = size * 2;
  g.save(); g.translate(x, y); g.scale(k, k); rr(-w / 2, -h / 2, w, h, h / 2); g.fillStyle = fill; g.fill();
  small(text, 0, size * 0.36, size, color, 600); g.restore();
}
function typed(text, t0, t1, lt) { const n = Math.round(text.length * clamp01(prog(lt, t0, t1))); return text.slice(0, n); }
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

// GS = the girl's style, set by each ad: colours, bangs ('spiky' | 'blunt'), extra ('star' | 'buns')
let GS = { hair: '#5C3FB0', hair2: '#8F6BEA', hairD: '#3B2780', skin: '#FFE4D4', skin2: '#F4C3AE', ln: '#33203F', hood: '#FF6FA5', hood2: '#E24E88', iris: ['#3A1E7A', '#7B4FE0', '#C9A8FF'], pupil: '#1C0E3A', bangs: 'spiky', extra: 'star', blush: '#FFB0C2' };
function eye(x, y, flip, st) {
  const open = 1 - st.blink, wide = 1 + st.wide * 0.22, ew = 50 * wide, eh = 62 * wide * Math.max(open, 0.04);
  g.save(); g.translate(x, y); if (flip) g.scale(-1, 1);
  if (open < 0.2) {   // closed: a happy curve
    g.strokeStyle = GS.ln; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(-44, 6); g.quadraticCurveTo(0, -18, 44, 6); g.stroke(); g.restore(); return;
  }
  g.beginPath(); g.ellipse(0, 4, ew, eh, 0, 0, Math.PI * 2); g.fillStyle = WHITE; g.fill();
  g.save(); g.beginPath(); g.ellipse(0, 4, ew, eh, 0, 0, Math.PI * 2); g.clip();
  const lx = st.look * 12, ir = g.createLinearGradient(0, -eh, 0, eh); ir.addColorStop(0, GS.iris[0]); ir.addColorStop(0.55, GS.iris[1]); ir.addColorStop(1, GS.iris[2]);
  g.beginPath(); g.ellipse(lx, 10, 38 * wide, eh * 0.92, 0, 0, Math.PI * 2); g.fillStyle = ir; g.fill();
  g.beginPath(); g.ellipse(lx, 14, 17 * wide, eh * 0.44, 0, 0, Math.PI * 2); g.fillStyle = GS.pupil; g.fill();
  g.fillStyle = WHITE; g.beginPath(); g.arc(lx - 14, -eh * 0.3, 13, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(lx + 16, eh * 0.32, 6, 0, Math.PI * 2); g.fill();
  g.restore();
  // upper lashes (thick) with a flick at the outer corner, small lower lash
  g.strokeStyle = GS.ln; g.lineCap = 'round'; g.lineWidth = 11; g.beginPath(); g.ellipse(0, 4, ew + 2, eh + 2, 0, Math.PI * 1.08, Math.PI * 1.95); g.stroke();
  g.lineWidth = 8; g.beginPath(); g.moveTo(ew * 0.92, -eh * 0.42); g.lineTo(ew + 18, -eh * 0.62); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.ellipse(0, 4, ew, eh, 0, Math.PI * 0.25, Math.PI * 0.6); g.stroke();
  g.restore();
}
function girl(cx, cy, s, st) {
  g.save(); g.translate(cx, cy); g.rotate(st.tilt || 0); g.scale(s, s);
  if (GS.extra === 'buns') {   // two small space buns high on the head, with ribbons
    for (const sx of [-1, 1]) { g.fillStyle = GS.hairD; g.beginPath(); g.ellipse(sx * 128, -292, 70, 62, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = GS.hair2; g.lineWidth = 8; g.beginPath(); g.arc(sx * 128, -292, 42, Math.PI * 1.05, Math.PI * 1.75); g.stroke();
      g.fillStyle = '#FF7DA8'; g.save(); g.translate(sx * 120, -240); g.beginPath(); g.moveTo(0, 0); g.lineTo(-30, -16); g.lineTo(-30, 16); g.closePath(); g.moveTo(0, 0); g.lineTo(30, -16); g.lineTo(30, 16); g.closePath(); g.fill(); g.restore(); } }
  // back hair
  g.beginPath(); g.moveTo(-250, -140); g.bezierCurveTo(-345, 120, -320, 430, -250, 600); g.lineTo(250, 600); g.bezierCurveTo(320, 430, 345, 120, 250, -140);
  g.bezierCurveTo(225, -370, -225, -370, -250, -140); g.fillStyle = GS.hairD; g.fill();
  // hoodie
  g.beginPath(); g.moveTo(-470, 1100); g.bezierCurveTo(-470, 560, -290, 450, -120, 420); g.lineTo(120, 420); g.bezierCurveTo(290, 450, 470, 560, 470, 1100); g.closePath(); g.fillStyle = GS.hood; g.fill();
  g.beginPath(); g.moveTo(-150, 425); g.quadraticCurveTo(0, 560, 150, 425); g.lineWidth = 26; g.strokeStyle = GS.hood2; g.stroke();
  g.strokeStyle = WHITE; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(-55, 500); g.lineTo(-62, 650); g.moveTo(55, 500); g.lineTo(62, 650); g.stroke();
  // neck
  g.fillStyle = GS.skin2; g.fillRect(-62, 210, 124, 230);
  // arm reaching out to the phone (the camera), bottom right
  g.lineCap = 'round'; g.strokeStyle = GS.hood2; g.lineWidth = 190; g.beginPath(); g.moveTo(330, 640); g.quadraticCurveTo(470, 860, 640, 1250); g.stroke();
  g.strokeStyle = GS.hood; g.lineWidth = 170; g.stroke();
  // ears
  g.fillStyle = GS.skin2; g.beginPath(); g.ellipse(-205, 20, 30, 48, 0, 0, Math.PI * 2); g.ellipse(205, 20, 30, 48, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = YEL; g.beginPath(); g.arc(-210, 78, 11, 0, Math.PI * 2); g.arc(210, 78, 11, 0, Math.PI * 2); g.fill();
  // face
  g.beginPath(); g.moveTo(-205, -130); g.bezierCurveTo(-215, 70, -150, 205, -42, 266); g.quadraticCurveTo(0, 290, 42, 266); g.bezierCurveTo(150, 205, 215, 70, 205, -130);
  g.bezierCurveTo(205, -310, -205, -310, -205, -130); g.fillStyle = GS.skin; g.fill();
  // blush
  g.fillStyle = GS.blush; g.beginPath(); g.ellipse(-122, 100, 48, 20, 0, 0, Math.PI * 2); g.ellipse(122, 100, 48, 20, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#FF8FA9'; g.lineWidth = 4; for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(sx * 122 - 22 + i * 18, 108); g.lineTo(sx * 122 - 14 + i * 18, 92); g.stroke(); }
  // eyes + brows
  eye(-96, 18, false, st); eye(96, 18, true, st);
  g.strokeStyle = GS.hairD; g.lineWidth = 9; g.lineCap = 'round';
  const bu = st.brow * 26;
  g.beginPath(); g.moveTo(-150, -72 - bu); g.quadraticCurveTo(-96, -98 - bu * 1.2, -44, -80 - bu); g.stroke();
  g.beginPath(); g.moveTo(150, -72 - bu); g.quadraticCurveTo(96, -98 - bu * 1.2, 44, -80 - bu); g.stroke();
  // nose
  g.strokeStyle = GS.skin2; g.lineWidth = 6; g.beginPath(); g.moveTo(4, 120); g.lineTo(-6, 138); g.stroke();
  // mouth
  const o = st.open;
  if (o > 0.06) {
    const mw = 34 + o * 26 + st.smile * 14, mh = 10 + o * 62;
    g.beginPath(); g.moveTo(-mw, 182); g.quadraticCurveTo(0, 182 + mh * 2.1, mw, 182); g.quadraticCurveTo(0, 182 - 8, -mw, 182); g.fillStyle = '#7A1838'; g.fill();
    g.save(); g.clip(); g.fillStyle = '#FF7C98'; g.beginPath(); g.ellipse(0, 182 + mh * 1.25, mw * 0.7, mh * 0.55, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = WHITE; g.fillRect(-mw, 172, mw * 2, 14); g.restore();
  } else { g.strokeStyle = '#9A2E4E'; g.lineWidth = 7; g.beginPath(); g.moveTo(-30, 182); g.quadraticCurveTo(0, 182 + 18 + st.smile * 12, 30, 182); g.stroke(); }
  // bangs
  if (GS.bangs === 'blunt') {   // straight-cut fringe with a few soft points
    g.beginPath(); g.moveTo(-238, -90); g.lineTo(-215, -30);
    [[-160, -42], [-110, -30], [-55, -44], [0, -32], [55, -44], [110, -30], [160, -42], [215, -30]].forEach(([x, y]) => g.lineTo(x, y));
    g.lineTo(238, -90); g.bezierCurveTo(250, -330, -250, -330, -238, -90); g.fillStyle = GS.hair; g.fill();
  } else {
  g.beginPath(); g.moveTo(-235, -110);
    const tips = [[-205, -20], [-160, -150], [-120, -30], [-70, -170], [-20, -50], [35, -175], [80, -40], [125, -160], [170, -30], [215, -130], [238, -110]];
    tips.forEach(([x, y]) => g.lineTo(x, y));
    g.bezierCurveTo(250, -330, -250, -330, -235, -110); g.fillStyle = GS.hair; g.fill();
  }
  // side locks
  g.beginPath(); g.moveTo(-232, -120); g.quadraticCurveTo(-250, 120, -190, 300); g.quadraticCurveTo(-200, 120, -186, -40); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(232, -120); g.quadraticCurveTo(250, 120, 190, 300); g.quadraticCurveTo(200, 120, 186, -40); g.closePath(); g.fill();
  // shine on the hair and a star clip
  g.strokeStyle = GS.hair2; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.arc(0, -120, 175, Math.PI * 1.18, Math.PI * 1.42); g.stroke(); g.beginPath(); g.arc(0, -120, 175, Math.PI * 1.55, Math.PI * 1.7); g.stroke();
  if (GS.extra === 'star') {  g.save(); g.translate(150, -215); g.rotate(0.3); g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 20 : 46; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fillStyle = YEL; g.fill(); g.lineWidth = 5; g.strokeStyle = GS.ln; g.stroke(); g.restore(); }
  g.restore();
}
// her room
function room(t) {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#FFD6EA'); gr.addColorStop(1, '#FFE8D2'); g.fillStyle = gr; g.fillRect(-60, -60, W + 120, H + 120);
  g.fillStyle = '#BFE6FF'; rr(640, 220, 380, 470, 24); g.fill(); g.strokeStyle = WHITE; g.lineWidth = 18; g.stroke(); g.fillStyle = WHITE; g.fillRect(820, 220, 16, 470); g.fillRect(640, 446, 380, 16);
  g.fillStyle = '#8FE3B5'; rr(60, 300, 220, 300, 18); g.fill(); g.fillStyle = '#FF8A3D'; g.beginPath(); g.arc(170, 420, 60, 0, Math.PI * 2); g.fill(); g.fillStyle = WHITE; g.font = '900 38px Inter'; g.textAlign = 'center'; g.fillText('GO', 170, 545);
  // fairy lights
  g.strokeStyle = '#6B5B7A'; g.lineWidth = 3; g.beginPath(); g.moveTo(-20, 140); g.quadraticCurveTo(540, 300, 1100, 120); g.stroke();
  for (let i = 0; i < 14; i++) { const u = i / 13, x = lerp(-20, 1100, u), y = (1 - u) * (1 - u) * 140 + 2 * (1 - u) * u * 300 + u * u * 120 + 16;
    g.fillStyle = ['#FFE14D', '#FF6FA5', '#7DD3FC', '#A7F3D0'][i % 4]; g.beginPath(); g.arc(x, y, 12 + (Math.sin(t * 3 + i) > 0.6 ? 4 : 0), 0, Math.PI * 2); g.fill(); }
}

// ---------- extra creators and rooms for the UGC ads ----------
// a cool guy in shades, open summer shirt and a gold chain (the "Vice heist" ad)
function guy(cx, cy, s, st) {
  const SK = '#E9B48E', SK2 = '#C98C66', HR = '#2B1E1A', LN2 = '#3A2219', SH = '#2EC4C0', SH2 = '#1E8F9C', TANK = '#F4F1EC';
  g.save(); g.translate(cx, cy); g.rotate(st.tilt || 0); g.scale(s, s);
  // shirt body (open summer shirt over a white tank)
  g.beginPath(); g.moveTo(-500, 1120); g.bezierCurveTo(-500, 560, -320, 450, -140, 420); g.lineTo(140, 420); g.bezierCurveTo(320, 450, 500, 560, 500, 1120); g.closePath(); g.fillStyle = SH; g.fill();
  g.fillStyle = '#FF6FA5'; [[-330, 640], [-260, 860], [-380, 960], [300, 700], [380, 900], [250, 1000]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 34, 0, Math.PI * 2); g.fill(); });
  g.fillStyle = '#FFE14D'; [[-300, 760], [340, 820], [-220, 1020]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 20, 0, Math.PI * 2); g.fill(); });
  g.beginPath(); g.moveTo(-150, 420); g.lineTo(-40, 1120); g.lineTo(40, 1120); g.lineTo(150, 420); g.closePath(); g.fillStyle = TANK; g.fill();
  g.strokeStyle = SH2; g.lineWidth = 14; g.beginPath(); g.moveTo(-150, 420); g.lineTo(-60, 760); g.moveTo(150, 420); g.lineTo(60, 760); g.stroke();
  // neck + gold chain
  g.fillStyle = SK2; g.fillRect(-70, 200, 140, 240);
  g.strokeStyle = '#F2C14E'; g.lineWidth = 10; g.beginPath(); g.moveTo(-80, 410); g.quadraticCurveTo(0, 520, 80, 410); g.stroke();
  // arm out to the phone (the camera), bottom right
  g.lineCap = 'round'; g.strokeStyle = SH2; g.lineWidth = 200; g.beginPath(); g.moveTo(340, 640); g.quadraticCurveTo(480, 860, 650, 1250); g.stroke();
  g.strokeStyle = SH; g.lineWidth = 180; g.stroke();
  // ears
  g.fillStyle = SK2; g.beginPath(); g.ellipse(-212, 30, 32, 50, 0, 0, Math.PI * 2); g.ellipse(212, 30, 32, 50, 0, 0, Math.PI * 2); g.fill();
  // face: squarer jaw
  g.beginPath(); g.moveTo(-210, -140); g.bezierCurveTo(-218, 60, -190, 190, -110, 262); g.quadraticCurveTo(0, 312, 110, 262); g.bezierCurveTo(190, 190, 218, 60, 210, -140);
  g.bezierCurveTo(210, -320, -210, -320, -210, -140); g.fillStyle = SK; g.fill();
  // cel shade on one side and stubble
  g.save(); g.clip(); g.fillStyle = SK2; g.beginPath(); g.moveTo(120, -300); g.lineTo(260, -300); g.lineTo(260, 320); g.lineTo(60, 320); g.quadraticCurveTo(170, 120, 120, -300); g.fill();
  g.fillStyle = 'rgba(70,45,35,0.22)'; g.beginPath(); g.moveTo(-200, 110); g.quadraticCurveTo(-150, 300, 0, 310); g.quadraticCurveTo(150, 300, 200, 110); g.quadraticCurveTo(0, 160, -200, 110); g.fill(); g.restore();
  // short hair with a fade
  g.beginPath(); g.moveTo(-222, -60); g.bezierCurveTo(-240, -250, -140, -350, 0, -352); g.bezierCurveTo(150, -352, 245, -260, 222, -60); g.quadraticCurveTo(210, -150, 160, -190);
  g.quadraticCurveTo(40, -150, -60, -200); g.quadraticCurveTo(-170, -170, -222, -60); g.fillStyle = HR; g.fill();
  g.strokeStyle = '#4A3630'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(-120, -300); g.quadraticCurveTo(-20, -330, 90, -300); g.stroke();
  // brows (sit above the shades; jump up when surprised)
  const bu = st.brow * 22 + st.wide * 26; g.strokeStyle = HR; g.lineWidth = 16;
  g.beginPath(); g.moveTo(-160, -78 - bu); g.lineTo(-48, -88 - bu * 1.1); g.moveTo(160, -78 - bu); g.lineTo(48, -88 - bu * 1.1); g.stroke();
  // aviator shades: pink-to-cyan lenses, shine moves with the head
  const lens = (x) => { g.beginPath(); g.moveTo(x - 92, -46); g.quadraticCurveTo(x, -64, x + 92, -46); g.quadraticCurveTo(x + 96, 52, x + 10, 70); g.quadraticCurveTo(x - 86, 70, x - 92, -46); g.closePath(); };
  for (const x of [-100, 100]) { lens(x); const gr = g.createLinearGradient(0, -60, 0, 72); gr.addColorStop(0, '#FF4FA0'); gr.addColorStop(1, '#22D3EE'); g.fillStyle = gr; g.fill(); g.lineWidth = 9; g.strokeStyle = '#E8C25A'; g.stroke();
    g.save(); lens(x); g.clip(); g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); const sx = x - 60 + st.look * 30; g.moveTo(sx, -60); g.lineTo(sx + 34, -60); g.lineTo(sx - 20, 80); g.lineTo(sx - 54, 80); g.fill(); g.restore(); }
  g.strokeStyle = '#E8C25A'; g.lineWidth = 9; g.beginPath(); g.moveTo(-8, -40); g.quadraticCurveTo(0, -52, 8, -40); g.moveTo(-192, -40); g.lineTo(-214, -30); g.moveTo(192, -40); g.lineTo(214, -30); g.stroke();
  // nose
  g.strokeStyle = SK2; g.lineWidth = 8; g.beginPath(); g.moveTo(8, 80); g.lineTo(-12, 142); g.lineTo(10, 150); g.stroke();
  // mouth: smirk, opens when talking
  const o = st.open;
  if (o > 0.06) { const mw = 40 + o * 22, mh = 8 + o * 52;
    g.beginPath(); g.moveTo(-mw, 200); g.quadraticCurveTo(0, 200 + mh * 2.1, mw, 196); g.quadraticCurveTo(0, 190, -mw, 200); g.fillStyle = '#5A1A1E'; g.fill();
    g.save(); g.clip(); g.fillStyle = WHITE; g.fillRect(-mw, 190, mw * 2, 14); g.restore(); }
  else { g.strokeStyle = LN2; g.lineWidth = 8; g.beginPath(); g.moveTo(-36, 204); g.quadraticCurveTo(10, 214 + st.smile * 8, 44, 192); g.stroke(); }
  g.restore();
}

// her room for the Asian girl ad: mint and peach, shelf, round lamp, plant, string lights
function roomCozy(t) {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#CFF3E8'); gr.addColorStop(1, '#FFE3D3'); g.fillStyle = gr; g.fillRect(-60, -60, W + 120, H + 120);
  // round lamp glow (solid rings, no fade)
  [['#FFF1C9', 190], ['#FFE6A3', 140], ['#FFD86B', 96]].forEach(([c, r]) => { g.fillStyle = c; g.beginPath(); g.arc(860, 430, r, 0, Math.PI * 2); g.fill(); });
  // shelf with books and a small cactus
  g.fillStyle = '#B98A66'; g.fillRect(40, 560, 330, 18);
  ['#FF7DA8', '#7CC8FF', '#FFD166', '#9B8CFF', '#5ED3A5'].forEach((c, i) => { g.fillStyle = c; g.fillRect(60 + i * 46, 430 - (i % 2) * 24, 36, 130 + (i % 2) * 24); });
  g.fillStyle = '#4FB286'; rr(300, 470, 50, 90, 22); g.fill(); g.fillStyle = '#E07A5F'; g.fillRect(290, 540, 70, 22);
  // string lights
  g.strokeStyle = '#7A6B7F'; g.lineWidth = 3; g.beginPath(); g.moveTo(-20, 170); g.quadraticCurveTo(540, 300, 1100, 150); g.stroke();
  for (let i = 0; i < 14; i++) { const u = i / 13, x = lerp(-20, 1100, u), y = (1 - u) * (1 - u) * 170 + 2 * (1 - u) * u * 300 + u * u * 150 + 16;
    g.fillStyle = ['#FFE14D', '#FF8FB1', '#9AE6FF', '#B8F2D0'][i % 4]; g.beginPath(); g.arc(x, y, 12 + (Math.sin(t * 3 + i) > 0.6 ? 4 : 0), 0, Math.PI * 2); g.fill(); }
}

// sunset balcony for the "Vice heist" ad: banded sun, skyline, sea and palm silhouettes
function palm(x, y, s, flip = 1) {
  g.save(); g.translate(x, y); g.scale(s * flip, s); g.fillStyle = '#3A1A5C'; g.strokeStyle = '#3A1A5C'; g.lineCap = 'round';
  g.lineWidth = 26; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(40, -260, 10, -520); g.stroke();
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.42; g.save(); g.translate(10, -520); g.rotate(a + Math.PI / 2);
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(110, -50, 230, 30); g.quadraticCurveTo(110, -10, 0, 18); g.fill(); g.restore(); }
  g.restore();
}
function roomVice(t) {
  const gr = g.createLinearGradient(0, 0, 0, 1150); gr.addColorStop(0, '#2B1055'); gr.addColorStop(0.5, '#C2367F'); gr.addColorStop(1, '#FF9A62'); g.fillStyle = gr; g.fillRect(-60, -60, W + 120, 1220);
  // banded sun
  g.save(); g.beginPath(); g.arc(540, 820, 300, Math.PI, 0); g.closePath(); g.clip();
  const sg = g.createLinearGradient(0, 520, 0, 820); sg.addColorStop(0, '#FFE66D'); sg.addColorStop(1, '#FF5E9C'); g.fillStyle = sg; g.fillRect(200, 500, 700, 330);
  g.fillStyle = '#E0517F'; for (let i = 0; i < 6; i++) g.fillRect(200, 690 + i * 22, 700, 4 + i * 2.2); g.restore();
  // skyline
  g.fillStyle = '#4A1E6E'; [[0, 760, 90], [100, 700, 70], [180, 740, 60], [760, 690, 80], [850, 740, 70], [930, 660, 90], [1010, 720, 80]].forEach(([x, y, w]) => g.fillRect(x, y, w, 820 - y + 400));
  // sea with light lines
  g.fillStyle = '#5B2A86'; g.fillRect(-60, 820, W + 120, H);
  g.fillStyle = '#FF9AC5'; for (let i = 0; i < 9; i++) { const y = 850 + i * 34, w = 300 - i * 18, x = 540 - w / 2 + Math.sin(t * 1.5 + i) * 20; g.fillRect(x, y, w, 5); }
  palm(70, 1300, 1.25, 1); palm(1030, 1350, 1.4, -1);
  // balcony rail
  g.fillStyle = '#F7E8F3'; g.fillRect(-60, 1400, W + 120, 16); for (let x = 0; x < W; x += 70) g.fillRect(x, 1400, 12, 520);
}

// ---- driving intro (game-trailer feel, drawn here; no game artwork) ----
const SHOT_B = 2.4, SHOT_C = 4.1;
function sunsetSky(hz) {
  const gr = g.createLinearGradient(0, 0, 0, hz); gr.addColorStop(0, '#2B1055'); gr.addColorStop(0.55, '#C2367F'); gr.addColorStop(1, '#FF9A62');
  g.fillStyle = gr; g.fillRect(-80, -80, W + 160, hz + 80);
  g.save(); g.beginPath(); g.arc(540, hz, 330, Math.PI, 0); g.closePath(); g.clip();
  const sg = g.createLinearGradient(0, hz - 330, 0, hz); sg.addColorStop(0, '#FFE66D'); sg.addColorStop(1, '#FF5E9C'); g.fillStyle = sg; g.fillRect(150, hz - 340, 780, 340);
  g.fillStyle = '#E0517F'; for (let i = 0; i < 6; i++) g.fillRect(150, hz - 150 + i * 24, 780, 4 + i * 2.4); g.restore();
  g.fillStyle = '#4A1E6E'; [[0, 70, 90], [100, 120, 60], [170, 80, 50], [800, 110, 70], [880, 60, 80], [970, 130, 110]].forEach(([x, h, w]) => g.fillRect(x, hz - h, w, h + 2));
}
function glowText(text, x, y, size, fam, fill, stroke, sw, blur, glow) {
  g.save(); g.font = `400 ${size}px ${fam}`; g.textAlign = 'center'; g.lineJoin = 'round';
  if (stroke) { g.lineWidth = sw; g.strokeStyle = stroke; g.strokeText(text, x, y); }
  if (blur) { g.shadowColor = glow; g.shadowBlur = blur; }
  g.fillStyle = fill; g.fillText(text, x, y); g.restore();
}
function gradText(text, x, y, size, rot, k) {   // heavy rounded title with a sunset fill and a thick black outline
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `400 ${size}px Titan`; g.textAlign = 'center'; g.lineJoin = 'round';
  g.lineWidth = size * 0.2; g.strokeStyle = '#0B0614'; g.strokeText(text, 0, 0);
  const gr = g.createLinearGradient(0, -size * 0.8, 0, size * 0.1); gr.addColorStop(0, '#FFF2A8'); gr.addColorStop(0.45, '#FFB04A'); gr.addColorStop(1, '#FF4FA0');
  g.fillStyle = gr; g.fillText(text, 0, 0); g.restore();
}
function carRear(cx, cy, s, t, tilt) {
  g.save(); g.translate(cx, cy + Math.sin(t * 23) * 3); g.rotate(tilt); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(0, 150, 330, 40, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#121018'; [-230, 230].forEach(x => g.fillRect(x - 50, 70, 100, 90));
  // two heads in the open-top car
  [[-95, '#1B1424', 0], [95, '#3A2A1E', 1]].forEach(([x, c, b]) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, -150, 58, 66, 0, 0, Math.PI * 2); g.fill(); if (b) { g.beginPath(); g.arc(x + 10, -218, 30, 0, Math.PI * 2); g.fill(); } });
  g.fillStyle = 'rgba(180,240,255,.35)'; g.beginPath(); g.moveTo(-250, -60); g.lineTo(-210, -150); g.lineTo(210, -150); g.lineTo(250, -60); g.fill();
  g.fillStyle = '#FF4FA0'; g.beginPath(); g.roundRect(-320, -70, 640, 190, 46); g.fill();
  g.fillStyle = '#22D3EE'; g.fillRect(-320, -8, 640, 18);
  g.fillStyle = '#C42A78'; g.beginPath(); g.roundRect(-300, 70, 600, 40, 14); g.fill();
  g.save(); g.shadowColor = '#FF2A3D'; g.shadowBlur = 40; g.fillStyle = '#FF3346'; [-1, 1].forEach(sx => { g.beginPath(); g.roundRect(sx * 230 - 55, -40, 110, 34, 12); g.fill(); }); g.restore();
  g.fillStyle = '#F7F3E8'; g.beginPath(); g.roundRect(-80, 30, 160, 52, 8); g.fill();
  g.font = '400 34px Titan'; g.textAlign = 'center'; g.fillStyle = '#2B1055'; g.fillText('ADRNDR', 0, 70);
  g.restore();
}
function carSide(cx, cy, t) {
  g.save(); g.translate(cx, cy + Math.sin(t * 30) * 2);
  // driver: the creator, shades on
  g.save(); g.beginPath(); g.rect(-400, -600, 800, 560); g.clip(); guy(-30, -170, 0.42, {}); g.restore();
  g.fillStyle = 'rgba(180,240,255,.4)'; g.beginPath(); g.moveTo(-60, -40); g.lineTo(10, -170); g.lineTo(30, -170); g.lineTo(-20, -40); g.fill();
  g.fillStyle = '#FF4FA0'; g.beginPath(); g.moveTo(-430, -40); g.lineTo(380, -40); g.quadraticCurveTo(460, -36, 470, 40); g.lineTo(470, 90); g.lineTo(-450, 90); g.quadraticCurveTo(-470, 20, -430, -40); g.fill();
  g.fillStyle = '#22D3EE'; g.fillRect(-440, 10, 900, 16);
  [-270, 290].forEach(x => { g.fillStyle = '#121018'; g.beginPath(); g.arc(x, 95, 82, 0, Math.PI * 2); g.fill(); g.fillStyle = '#D9D4E8'; g.beginPath(); g.arc(x, 95, 44, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#6B6680'; g.lineWidth = 8; for (let i = 0; i < 5; i++) { const a = -t * 40 + i * 1.2566; g.beginPath(); g.moveTo(x, 95); g.lineTo(x + Math.cos(a) * 42, 95 + Math.sin(a) * 42); g.stroke(); } });
  g.restore();
}
function intro(t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#2B1055'; g.fillRect(0, 0, W, H); g.restore();
  if (t < SHOT_B || t >= SHOT_C) {
    // behind the car, road running to the sun
    const hz = 900, sp = t < SHOT_C ? 1.6 : 1.6 * Math.max(0, 1 - (t - SHOT_C) / 0.5);
    const d = t < SHOT_C ? t * 1.6 : SHOT_C * 1.6 + 0.4 * (1 - Math.pow(Math.max(0, 1 - (t - SHOT_C) / 0.5), 2));
    sunsetSky(hz); g.fillStyle = '#5B2A86'; g.fillRect(-80, hz, W + 160, H);
    g.fillStyle = '#FF9AC5'; for (let i = 0; i < 5; i++) g.fillRect(540 - 260 + i * 30, hz + 14 + i * 14, 520 - i * 60, 4);
    g.fillStyle = '#2A2236'; g.beginPath(); g.moveTo(520, hz); g.lineTo(560, hz); g.lineTo(1500, H); g.lineTo(-420, H); g.fill();
    const P = z => [hz + (H - hz) * z * z, z];   // depth 0..1 -> screen y
    g.fillStyle = '#FFE66D'; for (let i = 0; i < 9; i++) { const z0 = ((d + i / 9) % 1), z1 = Math.min(1, z0 + 0.045);
      const [y0] = P(z0), [y1] = P(z1), w0 = 4 + 30 * z0 * z0, w1 = 4 + 30 * z1 * z1; g.beginPath(); g.moveTo(540 - w0, y0); g.lineTo(540 + w0, y0); g.lineTo(540 + w1, y1); g.lineTo(540 - w1, y1); g.fill(); }
    const palms = []; for (let i = 0; i < 6; i++) { const z = (d * 0.8 + i / 6) % 1; palms.push(z); }
    palms.sort((a, b) => a - b).forEach(z => { const [y] = P(z), off = 60 + 1300 * z * z, sc = 0.08 + 1.5 * z * z; palm(540 - off, y, sc, 1); palm(540 + off, y, sc, -1); });
    if (t >= SHOT_C) {   // skid smoke
      const e = Math.min(t - SHOT_C, 1.2); g.fillStyle = 'rgba(255,240,250,.32)'; for (let i = 0; i < 6; i++) { const sx = i < 3 ? -1 : 1, j = i % 3, r = 28 + e * 55 + j * 8; g.beginPath(); g.arc(540 + sx * (230 + j * 40 + e * 60), 1700 - e * 90 - j * 22, r, 0, Math.PI * 2); g.fill(); }
    }
    carRear(540, 1560, t < SHOT_C ? 1 : 1.05, t * (sp > 0.1 ? 1 : 0), t >= SHOT_C ? -0.09 * Math.min(1, (t - SHOT_C) / 0.25) : Math.sin(t * 2.2) * 0.02);
    if (t < SHOT_B && t > 0.35) { const k = POP(prog(t, 0.35, 0.75)); g.save(); g.translate(540, 330); g.scale(k, k);
      glowText('AdRender presents', 0, 0, 120, 'Dafoe', '#FFD1EC', null, 0, 34, '#FF4FA0'); g.restore(); }
    if (t >= SHOT_C) {   // title card
      const k = POP(prog(t, SHOT_C + 0.12, SHOT_C + 0.42)), sh = t < SHOT_C + 0.6 ? Math.sin(t * 90) * 10 * (1 - (t - SHOT_C - 0.12) / 0.5) : 0;
      g.save(); g.translate(sh, 0);
      g.fillStyle = 'rgba(11,6,20,.55)'; g.fillRect(-80, 300, W + 160, 560 * Math.min(1, k));
      if (t > SHOT_C + 0.12) { glowText('AdRender', 540, 470, 150, 'Dafoe', '#FFD1EC', null, 0, 40, '#FF4FA0'); gradText('THE AD JOB', 540, 680, 178, -0.05, k); }
      if (t > SHOT_C + 0.7) { const k2 = POP(prog(t, SHOT_C + 0.7, SHOT_C + 0.95)); g.save(); g.translate(540, 800); g.scale(k2, k2); glowText('A HEIST IN UNDER 10 MINUTES', 0, 0, 44, 'Titan', '#FFFFFF', '#0B0614', 10); g.restore(); }
      g.restore();
    }
  } else {
    // side view at speed
    const e = t - SHOT_B, hz = 1080; sunsetSky(hz); g.fillStyle = '#5B2A86'; g.fillRect(-80, hz, W + 160, 200);
    g.fillStyle = '#FF9AC5'; for (let i = 0; i < 5; i++) g.fillRect(((i * 260 - e * 600) % 1300 + 1300) % 1300 - 200, hz + 30 + i * 30, 240, 5);
    g.fillStyle = '#2A2236'; g.fillRect(-80, 1280, W + 160, 700); g.fillStyle = '#FFE66D'; for (let i = 0; i < 6; i++) g.fillRect(((i * 380 - e * 3200) % 2280 + 2280) % 2280 - 400, 1700, 200, 18);
    for (let i = 0; i < 4; i++) palm(((i * 560 - e * 2600) % 2240 + 2240) % 2240 - 400, 1300, 1.25, 1);
    g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 6; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const y = 1000 + (i * 97) % 520, x = ((i * 311 - e * 4200) % 1600 + 1600) % 1600 - 200; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 260, y); g.stroke(); }
    carSide(540, 1520, t);
    const k = POP(prog(t, SHOT_B + 0.25, SHOT_B + 0.55)); if (k > 0) { g.save(); g.translate(540, 470); g.rotate(-0.05); g.scale(k, k);
      g.font = '400 120px Titan'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 22; g.strokeStyle = '#0B0614';
      g.strokeText('NO STUDIO.', 0, 0); g.fillStyle = '#FFFFFF'; g.fillText('NO STUDIO.', 0, 0);
      if (t > SHOT_B + 0.8) { const k2 = POP(prog(t, SHOT_B + 0.8, SHOT_B + 1.1)); g.scale(k2, k2); g.strokeText('NO TEAM.', 0, 150); g.fillStyle = '#22D3EE'; g.fillText('NO TEAM.', 0, 150); }
      g.restore(); }
  }
}
// ---------- helpers for this ad ----------
function hash(n) { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); }
function noise(t, k) { const i = Math.floor(t), f = t - i, a = hash(i + k * 31.7), b = hash(i + 1 + k * 31.7); return lerp(a, b, f * f * (3 - 2 * f)) * 2 - 1; }
function punch(t, at, amt = 0.08, dur = 0.25) { const d = t - at; return d >= 0 && d < dur ? 1 + amt * (1 - SIG(d / dur)) : 1; }
// starburst sticker
function burst(x, y, r, k, fill, rot = 0, pts = 12) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.beginPath();
  for (let i = 0; i < pts * 2; i++) { const a = i / (pts * 2) * Math.PI * 2, rr2 = i % 2 ? r * 0.72 : r; g.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); }
  g.closePath(); g.fillStyle = INK; g.save(); g.translate(8, 10); g.fill(); g.restore(); g.fillStyle = fill; g.fill(); g.restore();
}
function sticker(text, x, y, k, fill = YEL, color = INK, size = 64, rot = -0.06) {   // bold label, pops with a little overshoot
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k);
  g.font = `400 ${size}px Titan`; const w = g.measureText(text).width + size * 0.9, h = size * 1.45;
  rr(-w / 2 + 8, -h / 2 + 10, w, h, 18); g.fillStyle = INK; g.fill(); rr(-w / 2, -h / 2, w, h, 18); g.fillStyle = fill; g.fill();
  g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  g.fillStyle = color; g.textAlign = 'center'; g.fillText(text, 0, size * 0.36); g.restore();
}
function flash(t, at, color = WHITE) { if (t >= at && t < at + 0.067) { g.fillStyle = color; g.fillRect(-50, -50, W + 100, H + 100); } }
function browse(t, scroll, highlight = -1, tapK = 0, picked = false) {
  g.fillStyle = '#111113'; g.fillRect(0, 0, W, H);
  // top bar
  small('◎ Personal ⌄', 50, 150, 40, '#D8D8DE', 500, 'left');
  rr(W - 480, 100, 300, 76, 20); g.fillStyle = '#222226'; g.fill(); small('Image', W - 405, 150, 34, WHITE, 600); small('Video', W - 255, 150, 34, '#8A8A94', 500);
  rr(W - 160, 100, 120, 76, 20); g.fillStyle = '#222226'; g.fill(); small('190', W - 100, 150, 34, '#E8E8EE', 500);
  rr(40, 210, W - 80, 90, 22); g.fillStyle = '#1C1C20'; g.fill(); small('Search ads', 100, 268, 34, '#7A7A84', 500, 'left');
  // grid
  g.save(); g.beginPath(); g.rect(0, 330, W, H - 330 - 300); g.clip();
  const cw = (W - 110) / 2, ch = cw * 1.25 + 90;
  for (let i = 0; i < 40; i++) {
    const col = i % 2, row = Math.floor(i / 2), x = 40 + col * (cw + 30), y = 350 + row * (ch + 30) - scroll;
    if (y > H || y + ch < 300) continue;
    const isShoe = i === 13, im = isShoe ? IMG.tpl : IMG['t' + ((i * 5 + 3) % 13)];
    const pk = isShoe && tapK > 0 ? 1 + 0.03 * Math.sin(Math.PI * clamp01(tapK)) : 1;
    g.save(); g.translate(x + cw / 2, y + ch / 2); g.scale(pk, pk); g.translate(-(x + cw / 2), -(y + ch / 2));
    rr(x, y, cw, ch, 26); g.fillStyle = '#1C1C20'; g.fill();
    drawCover(g, im, x, y, cw, cw * 1.25, 26);
    rr(x + cw - 150, y + cw * 1.25 - 82, 130, 64, 32); g.fillStyle = isShoe && highlight > 0 ? YEL : 'rgba(20,20,24,0.88)'; g.fill();
    bolt(x + cw - 130, y + cw * 1.25 - 50, 28, isShoe && highlight > 0 ? INK : '#C9B8FF'); small('Use', x + cw - 70, y + cw * 1.25 - 38, 30, isShoe && highlight > 0 ? INK : WHITE, 600);
    small(['Community', 'Brand', 'Trending'][i % 3], x + 16, y + cw * 1.25 + 56, 30, '#9A9AA4', 500, 'left');
    g.restore();
  }
  g.restore();
  // closed cockpit bar (as in the app): before Use it asks for a template, after Use it holds it
  g.fillStyle = '#151517'; g.fillRect(0, H - 300, W, 300); g.fillStyle = '#26262B'; g.fillRect(0, H - 300, W, 2);
  const by = H - 280, bh = 108;
  if (picked) { drawCover(g, IMG.tpl, 40, by + 4, 100, 100, 14); small('Clone · 1 template', 170, by + 46, 36, '#EDEDF0', 500, 'left'); small('Standard · 1K · 4:5 · 4 ads', 170, by + 92, 32, '#A0A0AA', 500, 'left');
    small('4 tokens', W - 190, by + 66, 36, '#E8E8EE', 500, 'right'); rr(W - 160, by, 120, bh, 22); g.fillStyle = '#F2EFE8'; g.fill(); bolt(W - 122, by + bh / 2, 46, INK); }
  else { rr(40, by + 4, 100, 100, 18); g.lineWidth = 2; g.strokeStyle = '#3A3A42'; g.stroke(); g.fillStyle = '#E8E8EE'; g.fillRect(76, by + 52, 28, 4); g.fillRect(88, by + 40, 4, 28);
    small('Clone', 170, by + 46, 36, '#EDEDF0', 500, 'left'); small('Add a template', 170, by + 92, 32, '#A0A0AA', 500, 'left');
    rr(W - 160, by, 120, bh, 22); g.fillStyle = '#2A2A2F'; g.fill(); bolt(W - 122, by + bh / 2, 46, '#6E6E78'); }
  // bottom nav with the app's icons (Browse active)
  g.fillStyle = '#151517'; g.fillRect(0, H - 160, W, 160); g.fillStyle = '#26262B'; g.fillRect(0, H - 160, W, 2);
  ['Library', 'Saved', 'Browse', 'Brands', 'Profile'].forEach((n, i) => { const x = 108 + i * 216, on = i === 2, c = on ? WHITE : '#8A8A94', iy = H - 108;
    g.save(); g.strokeStyle = c; g.lineWidth = 4; g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath();
    if (i === 0) { g.rect(x - 24, iy - 18, 14, 38); g.rect(x - 8, iy - 18, 14, 38); g.moveTo(x + 10, iy - 14); g.lineTo(x + 24, iy + 18); }
    else if (i === 1) { g.moveTo(x - 16, iy - 20); g.lineTo(x + 16, iy - 20); g.lineTo(x + 16, iy + 22); g.lineTo(x, iy + 10); g.lineTo(x - 16, iy + 22); g.closePath(); }
    else if (i === 2) { [[-20, -20], [4, -20], [-20, 4], [4, 4]].forEach(([dx, dy]) => g.roundRect(x + dx, iy + dy, 16, 16, 3)); }
    else if (i === 3) { g.moveTo(x - 18, iy + 22); g.lineTo(x - 18, iy - 20); g.lineTo(x + 18, iy - 12); g.lineTo(x - 18, iy + 2); }
    else { g.arc(x, iy, 22, 0, Math.PI * 2); g.moveTo(x + 8, iy - 5); g.arc(x, iy - 5, 8, 0, Math.PI * 2); g.moveTo(x - 15, iy + 16); g.quadraticCurveTo(x, iy + 4, x + 15, iy + 16); }
    g.stroke(); g.restore();
    small(n, x, H - 40, 28, c, on ? 600 : 500); });
}


const GS_MIA = { hair: '#3A2418', hair2: '#7A5238', hairD: '#2A170F', skin: '#F4CFB4', skin2: '#E0AA88', ln: '#2A1E26', hood: '#2EC4C0', hood2: '#1E8F9C', iris: ['#2A160E', '#6B3A22', '#B07A52'], pupil: '#140A06', bangs: 'spiky', extra: 'star', blush: '#FFB3BE' }, GS_KAI = { hair: '#15121C', hair2: '#4A4560', hairD: '#0E0B14', skin: '#E8B48E', skin2: '#CF9470', ln: '#2A1E26', hood: '#FFC83D', hood2: '#E8A21F', iris: ['#1E120A', '#5A3420', '#9A6A48'], pupil: '#120A06', bangs: 'blunt', extra: 'none', blush: '#FF9FAE' };
const V = { hero: 'girl', panel: 'girl', gs: GS_MIA, brand: 'Mia Studio',
  meet: 'MEET MIA.', who: 'She sells streetwear\nin Palm Bay.', oldAd: ['NEW VEST', '10% off this week'], problem: 'HER ADS?\nSCROLLED RIGHT PAST.',
  found: 'THEN SHE FOUND ADRENDER.', brandTag: 'HER BRAND', productTag: 'HER VEST', boom: boomPhoto, boomCap: 'Her photo. Her vest. Her ad.',
  bg5: '#FF7DA8', bg6: '#7C5CFF', notifIcon: '#2EC4C0', notifs: [['New order', 'Training Vest · Size M · $48'], ['New order', 'Training Vest · Size S · $48'], ['New order', 'Training Vest × 2 · $96']], win: 'SOLD OUT BY SUNDAY.' };

// ================= story ads: a cover-art collage, zoom into one panel, then a short story that sells AdRender =================
// Needs from the head: V (this version), TL (timeline), assets. Characters: girl() (GS), guy(), palm(), carRear(), glowText().
const DARK = '#1A0B2E', NEON = '#FF4FA0', SUN = ['#FFE66D', '#FF9A62', '#FF4FA0'];
const HITS = [TL.title, TL.s3 + 1.0, TL.boom, TL.end + 0.5];
function shake(t) { let a = 0; HITS.forEach(h => { const d = t - h; if (d >= 0 && d < 0.35) a = Math.max(a, 1 - d / 0.35); }); return a; }
function poly(pts) { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); }
function bbox(pts) { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)]; }
function vgrad(y0, y1, cols) { const gr = g.createLinearGradient(0, y0, 0, y1); cols.forEach((c, i) => gr.addColorStop(i / (cols.length - 1), c)); return gr; }

// ---------- comic caption box (Titan One, hard shadow) ----------
function cap(text, x, y, k, o = {}) {
  if (k <= 0) return; const size = o.size || 64, lines = text.split('\n'), lh = size * 1.18;
  g.save(); g.translate(x, y); g.rotate(o.rot ?? -0.03); g.scale(k, k); g.font = `400 ${size}px Titan`;
  const w = Math.max(...lines.map(l => g.measureText(l).width)) + size * 0.9, h = lines.length * lh + size * 0.55;
  g.fillStyle = DARK; g.fillRect(-w / 2 + 12, -h / 2 + 14, w, h); g.fillStyle = o.fill || '#FFE14D'; g.fillRect(-w / 2, -h / 2, w, h);
  g.lineWidth = 7; g.strokeStyle = DARK; g.strokeRect(-w / 2, -h / 2, w, h);
  g.fillStyle = o.color || DARK; g.textAlign = 'center'; lines.forEach((l, i) => g.fillText(l, 0, -h / 2 + size * 0.28 + lh * (i + 0.8) - lh * 0.08));
  g.restore();
}
const popAt = (t, a, d = 0.28) => POP(prog(t, a, a + d));

// ---------- panel scenes (draw into a box 0..w, 0..h) ----------
function skyPalms(w, h, cols, n = 2) {
  g.fillStyle = vgrad(0, h, cols); g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,240,200,.85)'; g.beginPath(); g.arc(w * 0.72, h * 0.3, Math.min(w, h) * 0.17, 0, Math.PI * 2); g.fill();
  if (n > 0) { palm(w * 0.08, h * 1.02, h / 900, 1); if (n > 1) palm(w * 0.95, h * 1.05, h / 760, -1); }
}
function pGirl(w, h, t, st = {}, gs = GS_MIA) {
  skyPalms(w, h, ['#FFB4D0', '#FF8FB8', '#FFB36B']);
  Object.assign(GS, gs); const s = h / 1500;
  girl(w / 2, h * 0.36, s, Object.assign({ open: 0.08, smile: 0.8, blink: (t * 0.4 % 1) < 0.04 ? 1 : 0, wide: 0, brow: 0.2, look: 0.2, tilt: -0.04 }, st));
}
function pGuy(w, h, t, st = {}) {
  skyPalms(w, h, ['#6B3FA0', '#C2367F', '#FF9A62']);
  guy(w / 2, h * 0.43, h / 1550, Object.assign({ open: 0.06, smile: 0.7, blink: (t * 0.33 % 1) < 0.04 ? 1 : 0, wide: 0, brow: 0.3, look: -0.2, tilt: 0.04 }, st));
}
function boat(x, y, s, t) {   // speedboat, nose to the right, with a white wake
  g.save(); g.translate(x, y + Math.sin(t * 6) * 4 * s); g.rotate(-0.12); g.scale(s, s);
  g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.moveTo(-160, 30); g.lineTo(-560, -10); g.lineTo(-560, 120); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-160, 30); g.lineTo(-520, 160); g.lineTo(-420, 190); g.closePath(); g.fill();
  g.fillStyle = '#FFFFFF'; g.beginPath(); g.moveTo(-220, -40); g.lineTo(220, -40); g.quadraticCurveTo(330, -30, 360, 10); g.lineTo(240, 70); g.lineTo(-200, 70); g.closePath(); g.fill();
  g.fillStyle = '#5B2A86'; g.beginPath(); g.moveTo(-210, 10); g.lineTo(300, 10); g.lineTo(270, 34); g.lineTo(-205, 34); g.closePath(); g.fill();
  g.fillStyle = NEON; g.fillRect(-200, 44, 420, 12);
  g.fillStyle = 'rgba(160,230,255,.85)'; g.beginPath(); g.moveTo(-20, -40); g.lineTo(60, -100); g.lineTo(110, -100); g.lineTo(80, -40); g.fill();
  g.fillStyle = '#1B1424'; g.beginPath(); g.arc(-60, -78, 26, 0, Math.PI * 2); g.fill(); g.fillStyle = '#FFC83D'; g.fillRect(-84, -56, 50, 20);
  g.restore();
}
function pBoat(w, h, t) {
  g.fillStyle = vgrad(0, h * 0.42, ['#9EE6F0', '#FFD3B0']); g.fillRect(0, 0, w, h * 0.42);
  g.fillStyle = '#7FA8C9'; [[0.05, 60], [0.2, 90], [0.32, 50], [0.62, 110], [0.8, 70]].forEach(([fx, hh]) => g.fillRect(w * fx, h * 0.42 - hh * h / 900, w * 0.1, hh * h / 900));
  g.fillStyle = vgrad(h * 0.42, h, ['#3FD0D4', '#1E8FB0']); g.fillRect(0, h * 0.42, w, h);
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(3, w / 140); for (let i = 0; i < 9; i++) { const y = h * (0.47 + i * 0.06), x = ((i * 97 - t * 60) % w + w) % w; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w * 0.18, y); g.stroke(); }
  boat(w * 0.56, h * 0.66, w / 1100, t);
}
function pBike(w, h, t) {
  g.fillStyle = vgrad(0, h, ['#C9B6F2', '#F7C6D9']); g.fillRect(0, 0, w, h);
  g.fillStyle = '#7FD1C7'; g.fillRect(0, h * 0.42, w * 0.7, h * 0.36); g.fillStyle = '#5FB3AA'; for (let i = 0; i < 4; i++) g.fillRect(w * (0.05 + i * 0.17), h * 0.48, w * 0.1, h * 0.08);
  g.fillStyle = '#4A3A6E'; g.fillRect(0, h * 0.78, w, h);
  g.save(); g.translate(w * 0.45, h * 0.8); g.rotate(-0.42); const s = w / 700; g.scale(s, s);
  [[-200, 0], [210, 0]].forEach(([x]) => { g.fillStyle = '#121018'; g.beginPath(); g.arc(x, 0, 95, 0, Math.PI * 2); g.fill(); g.fillStyle = '#B9B4CC'; g.beginPath(); g.arc(x, 0, 45, 0, Math.PI * 2); g.fill(); });
  g.fillStyle = NEON; g.beginPath(); g.moveTo(-200, -20); g.lineTo(-60, -150); g.lineTo(140, -170); g.lineTo(230, -60); g.lineTo(60, -40); g.closePath(); g.fill();
  g.fillStyle = '#FFFFFF'; g.fillRect(-40, -130, 150, 18);
  g.fillStyle = '#2EC4C0'; g.beginPath(); g.moveTo(-60, -150); g.lineTo(-20, -330); g.lineTo(70, -320); g.lineTo(40, -150); g.fill();
  g.fillStyle = '#1B1424'; g.beginPath(); g.arc(20, -380, 62, 0, Math.PI * 2); g.fill(); g.fillStyle = '#9EE6F0'; g.fillRect(30, -400, 50, 24);
  g.strokeStyle = '#2EC4C0'; g.lineWidth = 34; g.lineCap = 'round'; g.beginPath(); g.moveTo(30, -290); g.lineTo(170, -200); g.stroke();
  g.restore();
}
function pFlamingo(w, h, t) {
  g.fillStyle = vgrad(0, h, ['#A8F0E8', '#5FD3DD', '#2BA6C9']); g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = Math.max(3, w / 160); for (let i = 0; i < 8; i++) { const y = h * (0.1 + i * 0.12); g.beginPath(); g.moveTo(w * ((i * 0.37) % 0.6), y); g.lineTo(w * ((i * 0.37) % 0.6) + w * 0.3, y); g.stroke(); }
  const s = w / 600, f = Math.sin(t * 9) * 0.35; g.save(); g.translate(w * 0.5, h * 0.55); g.rotate(-0.3); g.scale(s, s);
  g.fillStyle = '#FF7FB0'; g.beginPath(); g.ellipse(0, 0, 120, 60, 0, 0, Math.PI * 2); g.fill();
  [[-1, f], [1, -f]].forEach(([sd, a]) => { g.save(); g.rotate(a * sd); g.beginPath(); g.moveTo(-40, -10); g.quadraticCurveTo(-20, -200 * sd, 160, -230 * sd); g.quadraticCurveTo(60, -60 * sd, 60, 0); g.fillStyle = '#FF5E9C'; g.fill(); g.restore(); });
  g.strokeStyle = '#FF7FB0'; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.moveTo(100, -10); g.quadraticCurveTo(220, -20, 300, 40); g.stroke();
  g.fillStyle = '#FF7FB0'; g.beginPath(); g.arc(310, 45, 30, 0, Math.PI * 2); g.fill(); g.fillStyle = DARK; g.beginPath(); g.moveTo(330, 50); g.lineTo(380, 80); g.lineTo(330, 70); g.fill();
  g.strokeStyle = '#E8508C'; g.lineWidth = 10; g.beginPath(); g.moveTo(-110, 20); g.lineTo(-330, 60); g.moveTo(-110, 30); g.lineTo(-330, 90); g.stroke();
  g.restore();
}
function pStore(w, h, t) {
  g.fillStyle = vgrad(0, h, ['#FFD9B0', '#FFB38A']); g.fillRect(0, 0, w, h);
  g.fillStyle = '#7A3E9D'; g.fillRect(0, h * 0.06, w, h * 0.12);
  g.save(); g.font = `400 ${w * 0.16}px Dafoe`; g.textAlign = 'center'; g.shadowColor = NEON; g.shadowBlur = 30; g.fillStyle = '#FFD1EC'; g.fillText('Palm Bay', w / 2, h * 0.15); g.restore();
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#FFFFFF' : NEON; g.fillRect(i * w / 8, h * 0.2, w / 8, h * 0.07); }
  g.fillStyle = '#9EE6F0'; g.fillRect(w * 0.08, h * 0.32, w * 0.84, h * 0.4); g.fillStyle = DARK; g.fillRect(w * 0.08, h * 0.72, w * 0.84, h * 0.03);
  g.save(); g.font = `400 ${w * 0.13}px Titan`; g.textAlign = 'center'; g.shadowColor = '#22D3EE'; g.shadowBlur = 24; g.fillStyle = '#E8FFFF'; g.fillText('OPEN', w / 2, h * 0.86); g.restore();
}
function pCar(w, h, t) {
  g.fillStyle = vgrad(0, h, ['#B9A2E8', '#F2B8D8']); g.fillRect(0, 0, w, h);
  g.fillStyle = '#E8E2F4'; g.fillRect(w * 0.1, h * 0.12, w * 0.5, h * 0.5); g.fillStyle = '#7FD1C7'; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) g.fillRect(w * (0.15 + c * 0.15), h * (0.16 + r * 0.1), w * 0.09, h * 0.06);
  palm(w * 0.85, h * 0.72, h / 950, -1); g.fillStyle = '#4A3A6E'; g.fillRect(0, h * 0.72, w, h);
  const s = w / 1000; g.save(); g.translate(w * 0.5, h * 0.78); g.scale(s, s);
  g.fillStyle = '#FFC83D'; g.beginPath(); g.moveTo(-460, 20); g.lineTo(-430, -60); g.lineTo(-120, -110); g.lineTo(60, -190); g.lineTo(260, -120); g.lineTo(460, -70); g.lineTo(470, 20); g.closePath(); g.fill();
  g.fillStyle = 'rgba(40,30,60,.85)'; g.beginPath(); g.moveTo(-80, -112); g.lineTo(60, -175); g.lineTo(200, -120); g.closePath(); g.fill();
  g.fillStyle = '#FFE9A8'; g.beginPath(); g.moveTo(60, -180); g.lineTo(150, -420); g.lineTo(200, -400); g.lineTo(110, -150); g.fill();
  [-270, 300].forEach(x => { g.fillStyle = '#121018'; g.beginPath(); g.arc(x, 20, 90, 0, Math.PI * 2); g.fill(); g.fillStyle = '#8F7BD0'; g.beginPath(); g.arc(x, 20, 50, 0, Math.PI * 2); g.fill(); });
  g.restore();
}
function pPhone(w, h, t) {
  g.fillStyle = vgrad(0, h, ['#FFE3A3', '#FF9AC5']); g.fillRect(0, 0, w, h);
  const pw = w * 0.56, ph = pw * 1.9, px = w * 0.24, py = h * 0.12;
  g.save(); g.translate(px + pw / 2, py + ph / 2); g.rotate(0.1); g.translate(-(px + pw / 2), -(py + ph / 2));
  g.fillStyle = DARK; rr(px, py, pw, ph, pw * 0.12); g.fill(); drawCover(g, IMG.a4, px + pw * 0.06, py + pw * 0.1, pw * 0.88, ph - pw * 0.2, pw * 0.06);
  g.fillStyle = '#E9B48E'; g.beginPath(); g.ellipse(px + pw * 0.1, py + ph * 0.7, pw * 0.22, pw * 0.42, 0.3, 0, Math.PI * 2); g.fill();
  g.restore();
}
function pRoad(w, h, t) {
  g.save(); g.scale(w / W, h / 1300); sunsetSky(700); g.fillStyle = '#5B2A86'; g.fillRect(-80, 700, W + 160, 700);
  g.fillStyle = '#2A2236'; g.beginPath(); g.moveTo(520, 700); g.lineTo(560, 700); g.lineTo(1300, 1300); g.lineTo(-220, 1300); g.fill();
  carRear(540, 1110, 0.8, t, 0); g.restore();
}

// ---------- the collage ----------
const PANELS = {
  boat: [[40, 60], [370, 60], [370, 525], [40, 545]],
  flamingo: [[390, 60], [710, 60], [710, 485], [390, 500]],
  bike: [[730, 60], [1040, 60], [1040, 545], [730, 560]],
  girl: [[40, 565], [370, 545], [370, 1325], [40, 1345]],
  store: [[390, 520], [710, 505], [710, 1335], [390, 1345]],
  guy: [[730, 580], [1040, 565], [1040, 1295], [730, 1320]],
  car: [[40, 1365], [370, 1345], [370, 1860], [40, 1860]],
  phone: [[390, 1365], [710, 1355], [710, 1860], [390, 1860]],
  road: [[730, 1340], [1040, 1315], [1040, 1860], [730, 1860]],
};
const DRAW = { boat: pBoat, flamingo: pFlamingo, bike: pBike, girl: pGirl, store: pStore, guy: pGuy, car: pCar, phone: pPhone, road: pRoad };
const ORDER = ['girl', 'flamingo', 'guy', 'boat', 'phone', 'bike', 'car', 'road', 'store'];
function panel(name, t, k, adIdx) {
  const pts = PANELS[name], [x, y, w, h] = bbox(pts); if (k <= 0) return;
  g.save(); g.translate(x + w / 2, y + h / 2); g.scale(k, k); g.translate(-(x + w / 2), -(y + h / 2));
  poly(pts); g.save(); g.clip(); g.translate(x, y);
  if (adIdx != null) drawCover(g, IMG['a' + adIdx], 0, 0, w, h, 0); else DRAW[name](w, h, t);
  g.restore(); g.lineWidth = 14; g.strokeStyle = DARK; poly(pts); g.stroke(); g.restore();
}
function bigA(k) {   // our A, flat with a sunset-to-blue fill and a thick dark edge (stands in the middle like a cover mark)
  if (k <= 0) return; g.save(); g.translate(540, 900); g.scale(k, k); g.translate(-540, -900);
  const outer = [[540, 455], [920, 1335], [160, 1335]], inner = [[540, 850], [735, 1335], [345, 1335]];
  g.beginPath(); outer.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); inner.slice().reverse().forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath();
  g.fillStyle = vgrad(455, 1335, ['#3D6BFF', '#9B4BFF', '#FF4FA0', '#FF9A3D']); g.lineJoin = 'round'; g.lineWidth = 46; g.strokeStyle = DARK; g.stroke(); g.lineWidth = 16; g.strokeStyle = '#FFD1EC'; g.stroke(); g.fill('evenodd');
  g.restore();
}
function stampText(text, x, y, size, k, rot = -0.04) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `400 ${size}px Titan`; g.textAlign = 'center'; g.lineJoin = 'round';
  g.lineWidth = size * 0.34; g.strokeStyle = NEON; g.strokeText(text, 0, 0); g.lineWidth = size * 0.2; g.strokeStyle = DARK; g.strokeText(text, 0, 0); g.fillStyle = '#FFFFFF'; g.fillText(text, 0, 0); g.restore();
}
function badge(k) { if (k <= 0) return; g.save(); g.translate(960, 1780); g.scale(k, k); g.fillStyle = DARK; rr(-62, -58, 128, 128, 26); g.fill(); g.fillStyle = '#FFC83D'; rr(-66, -66, 128, 128, 26); g.fill(); A.logo(g, -2, -2, 80); g.restore(); }
function collage(t, t0, ads) {
  const e = t - t0; g.fillStyle = DARK; g.fillRect(-80, -80, W + 160, H + 160);
  ORDER.forEach((n, i) => panel(n, t, ads ? 1 : POP(prog(e, i * 0.08, i * 0.08 + 0.3)), ads ? (i * 4 + 1) % 13 : null));
  const tk = ads ? POP(prog(e, 0.1, 0.4)) : (e < TL.title - t0 ? 0 : lerp(1.35, 1, SIG(prog(e, TL.title - t0, TL.title - t0 + 0.18))));
  bigA(tk);
  stampText('ad', 540, 1010, 290, popAt(e, (ads ? 0.25 : TL.title - t0 + 0.18)), -0.05);
  stampText('render', 540, 1210, 175, popAt(e, (ads ? 0.35 : TL.title - t0 + 0.32)), -0.05);
  badge(popAt(e, ads ? 0.45 : TL.title - t0 + 0.6));
}

// ---------- story scenes ----------
function hero(w, h, t, st) { if (V.hero === 'guy') pGuy(w, h, t, st); else if (V.hero === 'girl') pGirl(w, h, t, st, V.gs); else { // boat hero: Kai in front of the sea and her boat
  g.fillStyle = vgrad(0, h * 0.42, ['#9EE6F0', '#FFD3B0']); g.fillRect(0, 0, w, h * 0.42); g.fillStyle = vgrad(h * 0.42, h, ['#3FD0D4', '#1E8FB0']); g.fillRect(0, h * 0.42, w, h);
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 6; for (let i = 0; i < 9; i++) { const y = h * (0.45 + i * 0.06), x = ((i * 97 - t * 60) % w + w) % w; g.beginPath(); g.moveTo(x, y); g.lineTo(x + w * 0.18, y); g.stroke(); }
  boat(w * 0.74, h * 0.47, w / 1250, t); Object.assign(GS, V.gs); girl(w * 0.36, h * 0.53, h / 1800, Object.assign({ open: 0.08, smile: 0.8, blink: (t * 0.4 % 1) < 0.04 ? 1 : 0, wide: 0, brow: 0.2, look: 0.3, tilt: -0.03 }, st)); } }
function heroFull(t, st, z = 1) { g.save(); g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-W / 2, -H / 2); hero(W, H, t, st); g.restore(); }
function oldAd(x, y, w, h, k) {   // a tired, plain ad
  if (k <= 0) return; g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(0.03); g.translate(-(x + w / 2), -(y + h / 2));
  g.fillStyle = DARK; g.fillRect(x + 14, y + 16, w, h); g.fillStyle = '#E9E5DC'; g.fillRect(x, y, w, h);
  g.fillStyle = '#BDB7AA'; g.fillRect(x + w * 0.15, y + h * 0.12, w * 0.7, h * 0.5);
  g.fillStyle = '#8C877E'; g.font = `500 ${w * 0.075}px Inter`; g.textAlign = 'center'; g.fillText(V.oldAd[0], x + w / 2, y + h * 0.74); g.font = `400 ${w * 0.05}px Inter`; g.fillText(V.oldAd[1], x + w / 2, y + h * 0.84);
  g.restore();
}
function notif(i, k, text, sub) {
  if (k <= 0) return; const y = 150 + i * 190 - (1 - k) * 260;
  g.save(); g.fillStyle = 'rgba(14,14,20,.35)'; rr(70 + 10, y + 12, 940, 160, 40); g.fill(); g.fillStyle = 'rgba(255,255,255,.97)'; rr(70, y, 940, 160, 40); g.fill();
  g.fillStyle = V.notifIcon; rr(105, y + 35, 90, 90, 22); g.fill(); g.strokeStyle = WHITE; g.lineWidth = 7; g.lineJoin = 'round';
  g.strokeRect(128, y + 62, 44, 40); g.beginPath(); g.arc(150, y + 62, 13, Math.PI, 0); g.stroke();
  small(text, 225, y + 72, 40, INK, 700, 'left'); small(sub, 225, y + 122, 36, '#55525E', 500, 'left'); small('now', 970, y + 72, 30, '#8A8794', 500, 'right');
  g.restore();
}
function sumSign(ch2, x, y, k) { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.beginPath(); g.arc(0, 0, 48, 0, Math.PI * 2); g.fillStyle = YEL; g.fill(); g.lineWidth = 6; g.strokeStyle = DARK; g.stroke(); g.fillStyle = INK;
  if (ch2 === '+') { g.fillRect(-20, -5, 40, 10); g.fillRect(-5, -20, 10, 40); } else { g.fillRect(-20, -12, 40, 9); g.fillRect(-20, 4, 40, 9); } g.restore(); }

function story(t) {
  const sh = shake(t), sx = noise(t * 40, 7) * 26 * sh, sy = noise(t * 40, 8) * 26 * sh; g.save(); g.translate(sx, sy);
  if (t < TL.zoom) collage(t, 0, false);
  else if (t < TL.s1) {   // push into the hero's panel until it fills the screen
    const k = INOUT(prog(t, TL.zoom, TL.s1)), [x, y, w, h] = bbox(PANELS[V.panel]), z = lerp(1, Math.max(W / w, H / h) * 1.04, k);
    g.fillStyle = DARK; g.fillRect(-80, -80, W + 160, H + 160);
    g.save(); g.translate(lerp(540, 540 - (x + w / 2 - 540) * 0, k), 960); g.scale(z, z); g.translate(-lerp(540, x + w / 2, k), -lerp(960, y + h / 2, k)); collage(t, 0, false); panel(V.panel, t, 1); g.restore();
  } else if (t < TL.s2) {   // meet the hero
    const e = t - TL.s1; heroFull(t, { open: 0.25 * Math.abs(Math.sin(e * 9)) * (e > 0.6 && e < 2 ? 1 : 0) }, punch(t, TL.s1, 0.06, 0.4) * lerp(1, 1.06, prog(e, 0, 2.6)));
    cap(V.meet, 330, 260, popAt(e, 0.15), { size: 92, rot: -0.05 });
    cap(V.who, 540, 1660, popAt(e, 0.75), { size: 56, fill: WHITE, rot: 0.02 });
  } else if (t < TL.s3) {   // the problem: plain ads get scrolled past
    const e = t - TL.s2; g.fillStyle = '#2A2236'; g.fillRect(-80, -80, W + 160, H + 160);
    const sc = SIG(prog(e, 1.0, 1.7)) * 1500;
    for (let i = 0; i < 3; i++) oldAd(190, 520 + i * 900 - sc, 700, 760, 1);
    if (e > 0.9 && e < 1.8) { const fy = lerp(1500, 600, SIG(prog(e, 0.9, 1.6))); g.fillStyle = '#E9B48E'; g.beginPath(); g.ellipse(760, fy, 70, 110, -0.3, 0, Math.PI * 2); g.fill(); }
    cap(V.problem, 540, 300, popAt(e, 0.25), { size: 60, fill: '#9EE6F0', rot: -0.03 });
    sticker('YAWN', 800, 1500, popAt(e, 1.2), WHITE, INK, 70, 0.12);
  } else if (t < TL.s4) {   // she finds AdRender: the feed, then Use
    const e = t - TL.s3, cw = (W - 110) / 2, rowH = cw * 1.25 + 120, cardY = 350 + 6 * rowH, target = cardY - 640;
    const sc = lerp(0, target, SIG(prog(e, 0.3, 1.6))), tapAt = 1.9, press = prog(e, tapAt, tapAt + 0.07) * (1 - prog(e, tapAt + 0.1, tapAt + 0.25));
    const cx = 40 + cw + 30, ux = cx + cw - 85, uy = cardY - sc + cw * 1.25 - 50;
    browse(t, sc, e > tapAt ? 1 : 0, prog(e, tapAt, tapAt + 0.4), e > tapAt + 0.15);
    if (e > 1.4) cursor(lerp(ux - 60, ux, SIG(prog(e, 1.4, tapAt))), lerp(uy + 300, uy, SIG(prog(e, 1.4, tapAt))), press);
    ring(ux, uy, prog(e, tapAt, tapAt + 0.5), 20, 150, YEL);
    cap(V.found, 540, 250, popAt(e, 0.05), { size: 64, rot: -0.04 });
    const bk = popAt(e, 1.0); burst(290, 700, 200, bk, '#FFE14D', -0.2 + e * 0.15, 16);
    if (bk > 0) { g.save(); g.translate(290, 700); g.rotate(-0.12); g.scale(bk, bk); g.font = '400 84px Titan'; g.textAlign = 'center'; g.fillStyle = INK; g.fillText('100M+', 0, 10); g.font = '400 40px Titan'; g.fillText('REAL ADS', 0, 62); g.restore(); }
  } else if (t < TL.boom) {   // the cockpit sheet: brand + product, Render
    const e = t - TL.s4, renderAt = 1.7, press = prog(e, renderAt, renderAt + 0.07) * (1 - prog(e, renderAt + 0.1, renderAt + 0.25));
    const kz = SIG(prog(e, renderAt - 0.4, renderAt - 0.05)), z = 1 + 0.5 * kz, up = SIG(prog(e, 0, 0.35)), syy = 900 + (1 - up) * 1100;
    const RX = W - 140, RY = H - 72; g.fillStyle = '#1B1B1E'; g.fillRect(-60, -60, W + 120, H + 120);
    g.save(); g.translate(lerp(RX, 700, kz), lerp(RY, 1480, kz)); g.scale(z, z); g.translate(-RX, -RY);
    browse(t, 350 + 6 * ((W - 110) / 2 * 1.25 + 120) - 640, 1, 1, true);
    const r = phoneSheet({ x: 0, y: syy, w: W, h: H - 900, skill: 'Clone', brand: e > 0.5, thumbs: [{ im: IMG.tpl, k: prog(e, 0.2, 0.5) }], chips: e > 0.9 ? ['Colours', 'Logo'] : null,
      prompt: null, hint: 'No prompt needed. Press Render.', pbH: 150, setting: 'Standard · 1K · 4:5 · 4 ads', save: 'Saving to ' + V.brand, tokens: '4 tokens', press, lit: e > renderAt - 0.6 });
    const ck = SIG(prog(e, renderAt - 0.6, renderAt)); if (e > renderAt - 0.6) cursor(lerp(r.rx - 160, r.rx, ck), lerp(r.ry - 220, r.ry, ck), press);
    ring(r.rx, r.ry, prog(e, renderAt, renderAt + 0.5), 30, 200, YEL); g.restore();
    if (kz <= 0) { sticker(V.brandTag, 300, 780, popAt(e, 0.5), '#9AF0C8', INK, 56, -0.06); sticker(V.productTag, 770, 830, popAt(e, 0.9), '#FFE14D', INK, 56, 0.06); }
    sticker('HIT RENDER', 520, 1120, popAt(e, renderAt - 0.4), '#FFE14D', INK, 88, -0.06);
  } else if (t < TL.s6) {   // the payoff in the app
    const e = t - TL.boom; V.boom(t, e); cap(V.boomCap, 540, 1810, popAt(e, 0.5), { size: 54, fill: WHITE, rot: 0.02 });
  } else if (t < TL.s7) {   // hundreds of ads
    const e = t - TL.s6; g.fillStyle = V.bg6; g.fillRect(-60, -60, W + 120, H + 120);
    const cols = 4, cw = 222, ch = cw * 1.243, gap = 24, x0 = 540 - (cols * cw + (cols - 1) * gap) / 2, top = 480 - SIG(prog(e, 0.8, 2.2)) * 500;
    const cells = []; for (let r = 0; r < 7; r++) for (let c = 0; c < cols; c++) cells.push([r, c]);
    cells.sort((a, b) => Math.hypot(a[0] - 2, a[1] - 1.5) - Math.hypot(b[0] - 2, b[1] - 1.5));
    cells.forEach(([r, c], n) => { const k = POP(prog(e, n * 0.03, n * 0.03 + 0.25)); if (k <= 0) return; const x = x0 + c * (cw + gap), y = top + r * (ch + gap);
      g.save(); g.translate(x + cw / 2, y + ch / 2); g.scale(k, k); g.translate(-(x + cw / 2), -(y + ch / 2)); pic(IMG['a' + ((r * 5 + c * 3) % 13)], x, y, cw, ch, 18, DARK, 10); g.restore(); });
    cap('HUNDREDS OF ADS.', 540, 300, popAt(e, 0.1), { size: 70, rot: -0.04 });
    cap('UNDER 10 MINUTES.', 540, 1620, popAt(e, 0.9), { size: 70, fill: '#9AF0C8', rot: 0.03 });
  } else if (t < TL.end) {   // the hero again, and the orders come in
    const e = t - TL.s7; heroFull(t, { wide: 1, brow: 1, smile: 1, open: 0.35 }, punch(t, TL.s7, 0.08, 0.4) * 1.04);
    V.notifs.forEach(([a, b], i) => notif(i, SIG(prog(e, 0.25 + i * 0.35, 0.5 + i * 0.35)), a, b));
    cap(V.win, 540, 1660, popAt(e, 1.3), { size: 76, rot: -0.04 });
  } else {   // end: the cover again, every panel is now an ad
    const e = t - TL.end; collage(t, TL.end, true);
    const k = popAt(e, 0.7); if (k > 0) { g.save(); g.translate(540, 1530); g.scale(k, k); rr(-330 + 12, -80 + 14, 660, 160, 80); g.fillStyle = DARK; g.fill();
      const gr = g.createLinearGradient(-330, 0, 330, 0); GRAD.forEach((c, i) => gr.addColorStop(i / 2, c)); rr(-330, -80, 660, 160, 80); g.fillStyle = gr; g.fill(); g.lineWidth = 7; g.strokeStyle = DARK; g.stroke();
      small('adrender.app', 0, 26, 76, WHITE, 800); g.restore(); }
    cap('FREE TO START', 540, 1700, popAt(e, 1.0), { size: 54, rot: 0.03 });
  }
  g.restore();
  flash(t, TL.title); flash(t, TL.boom);
}

// ---------- the three payoffs ----------
function boomSwap(t, e) {   // template turns into the finished ad
  g.fillStyle = V.bg5; g.fillRect(-60, -60, W + 120, H + 120);
  burst(540, 900, 760, popAt(e, 0, 0.25), NEON, e * 0.8, 18); burst(540, 900, 560, popAt(e, 0.05, 0.25), '#FFE66D', -e * 0.6, 14);
  const cw = 760, ch = cw * 1.243, z = punch(t, TL.boom, 0.15, 0.4);
  g.save(); g.translate(540, 900); g.scale(z, z); g.translate(-540, -900); rr(540 - cw / 2 + 18, 900 - ch / 2 + 18, cw, ch, 34); g.fillStyle = DARK; g.fill();
  swap(IMG.tpl, IMG.out, SIG(prog(e, 0.05, 0.7)), 540 - cw / 2, 900 - ch / 2, cw, ch, 34, 30); g.restore();
  sticker('BOOM', 540, 230, popAt(e, 0, 0.2), WHITE, INK, 150, -0.1);
}
function boomPhoto(t, e) {   // her photo + product + template = her ad
  g.fillStyle = V.bg5; g.fillRect(-60, -60, W + 120, H + 120);
  const cw = 430, ch = cw * 1.25, k1 = SIG(prog(e, 0, 0.3)), k2 = SIG(prog(e, 0.15, 0.45));
  pic(IMG.g2, 70 - (1 - k1) * 800, 230, cw, ch, 26, DARK, 14); tag('Her photo', 70 + cw / 2 - (1 - k1) * 800, 230 + ch - 44, popAt(e, 0.4, 0.2));
  const vx = W - 70 - cw + (1 - k2) * 800; rr(vx + 14, 244, cw, ch, 26); g.fillStyle = DARK; g.fill(); rr(vx, 230, cw, ch, 26); g.fillStyle = '#F3EEE6'; g.fill();
  drawCover(g, IMG.vest, vx + cw * 0.08, 230 + ch * 0.04, cw * 0.84, ch * 0.92, 18); tag('Product', vx + cw / 2, 230 + ch - 44, popAt(e, 0.55, 0.2));
  sumSign('+', 540, 230 + ch / 2, popAt(e, 0.35, 0.25)); sumSign('=', 540, 230 + ch + 70, popAt(e, 0.6, 0.25));
  const bw = 560, bh = bw * 1.25, bx = 540 - bw / 2, by = 230 + ch + 140, kin = SIG(prog(e, 0.7, 1.0));
  if (kin > 0) { const yy = by + (1 - kin) * 900; rr(bx + 16, yy + 16, bw, bh, 28); g.fillStyle = DARK; g.fill(); reveal(IMG.rtpl, IMG.o7, SIG(prog(e, 1.1, 1.9)), bx, yy, bw, bh, 28);
    tag('Template', bx + bw / 2, yy + bh - 44, popAt(e, 0.8, 0.2) * (1 - SIG(prog(e, 1.1, 1.4)))); }
  sticker('DONE', 860, by + 120, popAt(e, 1.9, 0.25), YEL, INK, 84, 0.1);
}
const CLIPS = [['/how-it-works/video-04.mp4', 0], ['/how-it-works/video-02.mp4', 2.0], ['/how-it-works/video-05.mp4', 0]];
const VID = CLIPS.map(([src, at]) => { const v = document.createElement('video'); v.src = src; v.muted = true; v.playsInline = true; v.preload = 'auto'; v.width = 540; v.height = 960;
  v.addEventListener('loadeddata', () => { if (v.currentTime < at) v.currentTime = at; }, { once: true }); return v; });
function boomVideo(t, e) {   // video ads, playing
  g.fillStyle = V.bg5; g.fillRect(-60, -60, W + 120, H + 120);
  burst(540, 1000, 820, popAt(e, 0, 0.25), NEON, e * 0.5, 18);
  const cw = 310, ch = cw * 16 / 9, gap = 30, x0 = 540 - (3 * cw + 2 * gap) / 2, y0 = 560;
  for (let i = 0; i < 3; i++) {
    const k = SIG(prog(e, 0.05 + i * 0.08, 0.4 + i * 0.08)), x = x0 + i * (cw + gap), y = y0 + (1 - k) * 1400 + (i === 1 ? -50 : 30);
    const v = VID[i], [, at] = CLIPS[i], start = 0.35 + i * 0.08, dur = (v.duration || 5) - 0.08, vt = Math.min(dur, at + Math.max(0, e - start));
    if (A.RENDER) { if (Math.abs(v.currentTime - vt) > 0.02) v.currentTime = vt; }
    else if (e >= start) { if (v.paused) { v.currentTime = vt; v.play().catch(() => {}); } else if (Math.abs(v.currentTime - vt) > 0.3) v.currentTime = vt; }
    rr(x + 14, y + 14, cw, ch, 26); g.fillStyle = DARK; g.fill(); drawCover(g, v.readyState >= 2 ? v : IMG['v' + i], x, y, cw, ch, 26);
    const pk = clamp01((vt - at) / 3); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(x + 22, y + ch - 30, cw - 44, 7); g.fillStyle = WHITE; g.fillRect(x + 22, y + ch - 30, (cw - 44) * pk, 7);
  }
  sticker('VIDEO ADS TOO', 540, 330, popAt(e, 0.1, 0.25), '#FFE14D', INK, 84, -0.06);
}

function render(t) {
  begin();
  if (!(t >= TL.boom && t < TL.s6 && V.boom === boomVideo)) VID.forEach((v, j) => { if (!v.paused) v.pause(); if (v.readyState >= 1 && Math.abs(v.currentTime - CLIPS[j][1]) > 0.05) v.currentTime = CLIPS[j][1]; });
  story(t);
}
window.TOTAL = TOTAL;
const FONTS2 = Promise.all(['400 40px Titan', '400 40px Dafoe'].map(f => document.fonts.load(f).catch(() => {})));
window.ready = FONTS2.then(() => { A.start(TOTAL, render, assets); return window.ready; });
