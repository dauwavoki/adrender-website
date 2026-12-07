// AdRender UGC "reaction" ad: red-hair creator (phone only, 1080x1920). Opens on Mark's real reaction clip, then the app.
// Voice: ElevenLabs "Liz – Social Media & Ad" (one take, eleven_v4, flow tn2l4r12toZoCCtK8aWv). Built by scripts/cmg/ugc/make_redhair.py.
const A = AD, { W, H, clamp01, lerp, prog, bezier, ctx, begin, IMG, drawCover, words, measure, dissolve } = A;
const PHONE = true;
const SIG = bezier(0.2, 0, 0, 1), POP = bezier(0.34, 1.6, 0.64, 1), INOUT = bezier(0.65, 0, 0.35, 1);
const g = ctx;
const INK = '#0E0E14', WHITE = '#FFFFFF', YEL = '#FFE14D', GRAD = ['#4F8DF7', '#9B6BF2', '#FF8A3D'];


// ---- voice timing: start of each spoken line (seconds) ----
const T = [0, 2.71, 6.603, 6.603, 8.463, 11.663, 12.623, 15.463, 15.463, 16.783, 22.583];
const VOICE_END = 25.463, TOTAL = 27.41;
const WHAT_AT = 3.944;   // "I'm actually shook" (seconds after T[9])
const LOGO_AT = 5.623, BOOM_AT = 11.703;
const K = {"hook": 0.35, "n100": 999, "already": 999, "use": 7.963, "brand": 8.903, "product": 9.703, "render": 10.503, "logo": 12.903, "product2": 13.463, "colors": 14.183, "done": 999, "video": 15.513, "under": 18.183, "studio": 19.383, "free": 22.863, "url": 24.063};   // when key words are said
const WORDS = [["No", 0.91], ["way.", 1.27], ["Okay,", 2.85], ["you", 3.143], ["guys", 3.263], ["need", 3.703], ["to", 4.023], ["see", 4.183], ["this.", 4.503], ["It's", 5.023], ["called", 5.303], ["AdRender.", 5.623], ["You", 6.783], ["pick", 6.903], ["a", 7.063], ["winning", 7.143], ["ad", 7.463], ["template,", 7.703], ["drop", 8.463], ["in", 8.663], ["your", 8.783], ["product", 8.903], ["and", 9.263], ["your", 9.383], ["logo,", 9.703], ["hit", 10.263], ["render…", 10.503], ["and", 11.423], ["BOOM.", 11.703], ["A", 12.623], ["brand", 12.903], ["new", 13.143], ["ad,", 13.463], ["just", 13.983], ["like", 14.183], ["that.", 14.423], ["Images,", 15.463], ["videos,", 15.943], ["hundreds", 16.783], ["of", 17.303], ["them.", 17.503], ["No", 18.063], ["designer.", 18.183], ["No", 19.143], ["studio.", 19.383], ["I'm", 20.727], ["actually", 20.983], ["shook.", 21.623], ["It's", 22.583], ["free", 22.863], ["to", 23.063], ["start,", 23.303], ["at", 23.823], ["adrender.app.", 24.063]];
const ENV = null;
const C = { bg: [0, 0, 0, 0, 0, '#FF5A3C', '#FFB547', '#4FB286', '#7C5CFF', '#22A6F2'], b1: '#FFB547', b2: '#FFD9CC', s1: '#FFE14D', s2: '#9AF0C8', s3: '#FF5A3C', cap: '#FFE14D' };
const S = { hook: 'POV: YOU FOUND IT', working: '', tap: 'PICK A WINNER', brand: 'MY PRODUCT', product: 'MY LOGO', render: 'HIT RENDER', boom: 'BOOM', logo: 'MY LOGO', product2: 'MY PRODUCT', colors: 'JUST LIKE THAT', done: '', video: 'IMAGES + VIDEOS', hundreds: 'HUNDREDS OF ADS', under: 'NO DESIGNER', what: 'SHOOK', free: 'FREE TO START' };
const tpls = Array.from({ length: 13 }, (_, i) => `/showcase/tpl-${String(i + 1).padStart(2, '0')}.webp`);
const ads = Array.from({ length: 13 }, (_, i) => `/showcase/ad-${String(i + 1).padStart(2, '0')}.webp`);
const assets = { tpl: '/showcase/shoe-template.webp', out: '/showcase/shoe-output.webp', yb: '/showcase/yourbrand-logo.webp', vest: '/ads/assets/ref-product-vest.webp',
  product: '/showcase/shoe-product.webp', logo: '/brand/logo/adrender-logo-1024.png',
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


// ---------- the drawn red-hair creator, acting out Mark's reference clip beat by beat (no footage is used) ----------
// Reference (6.08 s, two shots): (1) cafe, big headphones, screams at the camera, reaches at it, then types with her mouth open;
// (2) desk, glasses + red sweater over her shoulders: types, pushes her glasses up onto her head, hand over her mouth,
// eyes shut, then looks up and away with her hand on her chest.
const RG = { hair: '#C0482C', hair2: '#E88358', hairD: '#83301F', skin: '#FFE4D3', skin2: '#F0BFA5', ln: '#3A1F1C', iris: ['#23405E', '#4F7FAE', '#A8CBEA'], pupil: '#0F1E2E', blush: '#FFB1A3', freckle: '#D98A6A' };
const CLIP_CUT = 2.71, CLIP_END = 6.06;
const EZ = bezier(0.45, 0, 0.25, 1);
const key = (ct, pts) => {   // keyframes [[time, value], ...] -> eased value at ct
  if (ct <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (ct <= pts[i][0]) { const [a, va] = pts[i - 1], [b, vb] = pts[i]; return lerp(va, vb, EZ((ct - a) / (b - a))); }
  return pts[pts.length - 1][1];
};

function rgPose(ct) {
  const jit = (k, a) => noise(ct * 9, k) * a;   // small handheld / scream wobble
  if (ct < CLIP_CUT) {   // shot 1, cafe
    const scream = ct < 1.55;
    return { shot: 1,
      x: key(ct, [[0, 480], [0.32, 480], [0.55, 560], [2.7, 540]]) + jit(1, 12), y: key(ct, [[0, 900], [0.32, 900], [0.55, 820], [2.7, 800]]) + jit(2, 12),
      s: key(ct, [[0, 1.65], [0.32, 1.6], [0.55, 1.22], [1.6, 1.22], [2.7, 1.18]]), tilt: key(ct, [[0, -0.16], [0.32, -0.12], [0.6, 0.04], [1.5, 0.06], [1.9, -0.02]]),
      open: scream ? 0.92 + jit(3, 0.08) : key(ct, [[1.55, 0.9], [1.8, 0.55], [2.7, 0.5]]), wide: 1, worry: ct < 0.32 ? 1.2 : 0.9, brow: 0.2,
      look: 0, lookY: 0, blink: 0, smile: 0.2, glasses: 0,
      reach: key(ct, [[0.2, 0], [0.45, 1], [1.4, 1], [1.7, 0]]), typing: key(ct, [[1.55, 0], [1.85, 1]]), hand: null };
  }
  // shot 2, desk
  const h = ct < 3.25 ? null
    : ct < 4.35 ? { kind: 'head', k: key(ct, [[3.25, 0], [3.6, 0.45], [4.0, 1]]) }
    : ct < 5.85 ? { kind: 'mouth', k: key(ct, [[4.35, 0], [4.6, 1]]) }
    : { kind: 'chest', k: key(ct, [[5.85, 0], [6.0, 1]]) };
  return { shot: 2, x: 600, y: key(ct, [[2.71, 800], [4.0, 790], [6.06, 795]]), s: 0.95, tilt: key(ct, [[2.71, 0.03], [3.6, -0.04], [4.6, 0.05], [5.6, -0.07]]),
    open: key(ct, [[2.71, 0.18], [3.6, 0.3], [4.0, 0.55], [4.4, 0.45], [5.8, 0.2], [6.0, 0]]), wide: key(ct, [[2.71, 0.25], [3.9, 1], [4.5, 0.6], [5.5, 0.5]]),
    worry: key(ct, [[2.71, 0.3], [3.9, 0.9], [5.6, 0.6]]), brow: key(ct, [[2.71, 0.1], [4.0, 0.7], [5.0, 0.3]]),
    look: key(ct, [[2.71, -0.7], [3.4, -0.6], [3.9, 0], [5.3, -0.1], [5.5, 0.8]]), lookY: key(ct, [[2.71, 0.6], [3.9, 0.3], [5.3, 0.5], [5.5, -0.7]]),
    blink: ct > 4.62 && ct < 5.05 ? 1 : 0, smile: ct > 5.9 ? 0.5 : 0.1, glasses: key(ct, [[3.55, 0], [4.0, 1]]),
    reach: 0, typing: ct < 3.25 ? 1 : 0.5, hand: h };
}

function rgEye(x, y, flip, st) {
  const open = 1 - st.blink, wide = 1 + st.wide * 0.2, ew = 48 * wide, eh = 58 * wide * Math.max(open, 0.04);
  g.save(); g.translate(x, y); if (flip) g.scale(-1, 1);
  if (open < 0.2) { g.strokeStyle = RG.ln; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(-44, 10); g.quadraticCurveTo(0, 26, 44, 10); g.stroke(); g.restore(); return; }   // squeezed shut
  g.beginPath(); g.ellipse(0, 4, ew, eh, 0, 0, Math.PI * 2); g.fillStyle = WHITE; g.fill();
  g.save(); g.beginPath(); g.ellipse(0, 4, ew, eh, 0, 0, Math.PI * 2); g.clip();
  const lx = st.look * 16 * (flip ? -1 : 1), ly = st.lookY * 14, irs = 1 - st.wide * 0.18;   // shocked = smaller irises
  const ir = g.createLinearGradient(0, -eh, 0, eh); ir.addColorStop(0, RG.iris[0]); ir.addColorStop(0.55, RG.iris[1]); ir.addColorStop(1, RG.iris[2]);
  g.beginPath(); g.ellipse(lx, 10 + ly, 36 * irs, eh * 0.86 * irs, 0, 0, Math.PI * 2); g.fillStyle = ir; g.fill();
  g.beginPath(); g.ellipse(lx, 14 + ly, 15 * irs, eh * 0.38 * irs, 0, 0, Math.PI * 2); g.fillStyle = RG.pupil; g.fill();
  g.fillStyle = WHITE; g.beginPath(); g.arc(lx - 12, -eh * 0.28 + ly, 11, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(lx + 14, eh * 0.3 + ly, 5, 0, Math.PI * 2); g.fill();
  g.restore();
  g.strokeStyle = RG.ln; g.lineCap = 'round'; g.lineWidth = 11; g.beginPath(); g.ellipse(0, 4, ew + 2, eh + 2, 0, Math.PI * 1.08, Math.PI * 1.95); g.stroke();
  g.lineWidth = 8; g.beginPath(); g.moveTo(ew * 0.92, -eh * 0.42); g.lineTo(ew + 16, -eh * 0.6); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.ellipse(0, 4, ew, eh, 0, Math.PI * 0.25, Math.PI * 0.6); g.stroke();
  g.restore();
}

function hand(x, y, s, rot, fingersUp = true) {   // a simple open hand (palm + four fingers + thumb), skin coloured
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = RG.skin;
  g.beginPath(); g.roundRect(-58, -40, 116, 110, 40); g.fill();
  for (let i = 0; i < 4; i++) { g.beginPath(); g.roundRect(-56 + i * 29, fingersUp ? -118 + Math.abs(i - 1.5) * 10 : -40, 26, 96, 13); g.fill(); }
  g.beginPath(); g.ellipse(-70, 6, 22, 48, -0.6, 0, Math.PI * 2); g.fill();
  g.strokeStyle = RG.skin2; g.lineWidth = 5; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(-56 + i * 29 - 2, -30); g.lineTo(-56 + i * 29 - 2, -6); g.stroke(); }
  g.fillStyle = '#4FA3D9'; for (let i = 0; i < 4; i++) { g.beginPath(); g.roundRect(-52 + i * 29, (fingersUp ? -114 + Math.abs(i - 1.5) * 10 : 30), 18, 20, 7); g.fill(); }   // painted nails
  g.restore();
}
function arm(x0, y0, x1, y1, w = 118, sleeve = null) {   // forearm as a thick round stroke, optional short sleeve at the shoulder end
  g.save(); g.lineCap = 'round'; g.strokeStyle = RG.skin2; g.lineWidth = w + 10; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  g.strokeStyle = RG.skin; g.lineWidth = w; g.stroke();
  if (sleeve) { g.strokeStyle = sleeve; g.lineWidth = w + 26; g.beginPath(); g.moveTo(x0, y0); g.lineTo(lerp(x0, x1, 0.12), lerp(y0, y1, 0.12)); g.stroke(); }
  g.restore();
}

function bentArm(sx, sy, ex, ey, wx, wy, sleeve) {   // shoulder -> elbow -> wrist, with a sleeve on the upper arm
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = RG.skin2; g.lineWidth = 128; g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.lineTo(wx, wy); g.stroke();
  g.strokeStyle = RG.skin; g.lineWidth = 116; g.stroke();
  if (sleeve) { g.strokeStyle = sleeve; g.lineWidth = 150; g.beginPath(); g.moveTo(sx, sy); g.lineTo(lerp(sx, ex, 0.4), lerp(sy, ey, 0.4)); g.stroke(); }
  g.restore();
}
function handAt(wx, wy, s, rot, up = true) {   // place a hand by its wrist point
  const d = 70 * s; hand(wx + d * Math.sin(rot), wy - d * Math.cos(rot), s, rot, up);
}
function redGirl(st) {
  const desk = st.shot === 2;
  // long wavy back hair, falling past the shoulders
  g.fillStyle = RG.hairD; g.beginPath(); g.moveTo(-250, -150);
  g.bezierCurveTo(-360, 120, -300, 420, -380, 760); for (let i = 0; i <= 6; i++) g.quadraticCurveTo(-380 + i * 127 - 60, 860 + (i % 2) * 60, -380 + i * 127, 800 + (i % 2 ? 70 : 0));
  g.bezierCurveTo(300, 420, 360, 120, 250, -150); g.bezierCurveTo(230, -390, -230, -390, -250, -150); g.fill();
  // body
  if (!desk) {   // bare shoulders + burgundy sleeveless top with a light pattern, gold necklace
    g.fillStyle = RG.skin; g.beginPath(); g.moveTo(-520, 1300); g.bezierCurveTo(-520, 560, -300, 450, -120, 420); g.lineTo(120, 420); g.bezierCurveTo(300, 450, 520, 560, 520, 1300); g.closePath(); g.fill();
    g.fillStyle = '#5B2331'; g.beginPath(); g.moveTo(-330, 1300); g.lineTo(-300, 560); g.quadraticCurveTo(-200, 470, -120, 430); g.quadraticCurveTo(0, 560, 120, 430); g.quadraticCurveTo(200, 470, 300, 560); g.lineTo(330, 1300); g.closePath(); g.fill();
    g.save(); g.clip(); g.strokeStyle = '#94566A'; g.lineWidth = 10; g.lineCap = 'round';
    for (let i = 0; i < 9; i++) { const x = -300 + i * 75; g.beginPath(); g.moveTo(x, 560 + (i % 3) * 60); g.quadraticCurveTo(x + 50, 700, x - 10, 860 + (i % 2) * 80); g.stroke(); } g.restore();
    g.strokeStyle = '#E6B94A'; g.lineWidth = 6; g.beginPath(); g.moveTo(-70, 425); g.quadraticCurveTo(0, 560, 70, 425); g.stroke(); g.fillStyle = '#E6B94A'; g.beginPath(); g.arc(0, 548, 12, 0, Math.PI * 2); g.fill();
    g.fillStyle = RG.freckle; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(-470 + hash(i) * 130 + (i % 2) * 810, 640 + hash(i + 9) * 420, 4, 0, Math.PI * 2); g.fill(); }
  } else {   // white blouse with a collar, red sweater draped over the shoulders and knotted at the chest
    g.fillStyle = '#F7F1F2'; g.beginPath(); g.moveTo(-520, 1300); g.bezierCurveTo(-520, 560, -300, 450, -120, 420); g.lineTo(120, 420); g.bezierCurveTo(300, 450, 520, 560, 520, 1300); g.closePath(); g.fill();
    g.fillStyle = '#E4D9DC'; g.beginPath(); g.moveTo(-120, 425); g.lineTo(0, 560); g.lineTo(-60, 600); g.lineTo(-150, 470); g.closePath(); g.moveTo(120, 425); g.lineTo(0, 560); g.lineTo(60, 600); g.lineTo(150, 470); g.closePath(); g.fill();
    g.fillStyle = RG.skin2; g.beginPath(); g.moveTo(-40, 440); g.lineTo(0, 600); g.lineTo(40, 440); g.closePath(); g.fill();
    g.lineCap = 'round'; g.strokeStyle = '#A21E25'; g.lineWidth = 120; g.beginPath(); g.moveTo(-430, 600); g.quadraticCurveTo(-250, 470, -60, 720); g.moveTo(430, 600); g.quadraticCurveTo(250, 470, 60, 720); g.stroke();
    g.strokeStyle = '#CF2A31'; g.lineWidth = 96; g.stroke(); g.fillStyle = '#B82329'; g.beginPath(); g.ellipse(0, 735, 80, 60, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#CF2A31'; g.lineWidth = 80; g.beginPath(); g.moveTo(-20, 760); g.lineTo(-90, 1000); g.moveTo(20, 760); g.lineTo(80, 1010); g.stroke();
  }
  g.fillStyle = RG.skin2; g.fillRect(-60, 210, 120, 230);   // neck
  g.fillStyle = RG.skin2; g.beginPath(); g.ellipse(-203, 20, 30, 48, 0, 0, Math.PI * 2); g.ellipse(203, 20, 30, 48, 0, 0, Math.PI * 2); g.fill();
  if (desk) { g.fillStyle = '#E6B94A'; g.beginPath(); g.arc(-206, 70, 14, 0, Math.PI * 2); g.arc(206, 70, 14, 0, Math.PI * 2); g.fill(); }
  // face
  g.beginPath(); g.moveTo(-205, -130); g.bezierCurveTo(-215, 70, -150, 205, -42, 266); g.quadraticCurveTo(0, 290, 42, 266); g.bezierCurveTo(150, 205, 215, 70, 205, -130);
  g.bezierCurveTo(205, -310, -205, -310, -205, -130); g.fillStyle = RG.skin; g.fill();
  g.fillStyle = RG.blush; g.beginPath(); g.ellipse(-120, 104, 46, 18, 0, 0, Math.PI * 2); g.ellipse(120, 104, 46, 18, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = RG.freckle; [[-150, 88], [-128, 112], [-104, 92], [-84, 116], [-60, 98], [-30, 120], [30, 120], [60, 98], [84, 116], [104, 92], [128, 112], [150, 88], [-12, 104], [12, 104]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.fill(); });
  rgEye(-96, 18, false, st); rgEye(96, 18, true, st);
  // brows: up when shocked, inner ends lifted when worried
  const bu = st.brow * 26 + st.wide * 10, wo = st.worry * 22; g.strokeStyle = RG.hairD; g.lineWidth = 10; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-152, -70 - bu); g.quadraticCurveTo(-100, -96 - bu, -46, -84 - bu - wo); g.stroke();
  g.beginPath(); g.moveTo(152, -70 - bu); g.quadraticCurveTo(100, -96 - bu, 46, -84 - bu - wo); g.stroke();
  g.strokeStyle = RG.skin2; g.lineWidth = 6; g.beginPath(); g.moveTo(4, 120); g.lineTo(-6, 138); g.stroke();
  // mouth: a tall scream, a small "o", or closed
  const o = st.open;
  if (o > 0.06) {
    const mw = 26 + o * 34, mh = 12 + o * 92;
    g.beginPath(); g.ellipse(0, 196 + mh * 0.35, mw, mh * 0.62, 0, 0, Math.PI * 2); g.fillStyle = '#6E1530'; g.fill();
    g.save(); g.clip(); g.fillStyle = '#FF7C98'; g.beginPath(); g.ellipse(0, 196 + mh * 0.85, mw * 0.72, mh * 0.34, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = WHITE; g.fillRect(-mw, 196 + mh * 0.35 - mh * 0.62, mw * 2, 12 + o * 6); g.restore();
  } else { g.strokeStyle = '#9A2E4E'; g.lineWidth = 7; g.beginPath(); g.moveTo(-28, 186); g.quadraticCurveTo(0, 186 + 10 + st.smile * 14, 28, 186); g.stroke(); }
  // hair on top: centre part, soft waves framing the face
  g.fillStyle = RG.hair;
  g.beginPath(); g.moveTo(0, -290); g.bezierCurveTo(-150, -300, -250, -200, -246, -40); g.bezierCurveTo(-245, 140, -300, 320, -230, 520);
  g.quadraticCurveTo(-200, 320, -190, 160); g.bezierCurveTo(-190, -40, -150, -170, 0, -230); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(0, -290); g.bezierCurveTo(150, -300, 250, -200, 246, -40); g.bezierCurveTo(245, 140, 300, 320, 230, 520);
  g.quadraticCurveTo(200, 320, 190, 160); g.bezierCurveTo(190, -40, 150, -170, 0, -230); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-250, -150); g.bezierCurveTo(-250, -340, 250, -340, 250, -150); g.bezierCurveTo(200, -250, 40, -260, 0, -232); g.bezierCurveTo(-40, -260, -200, -250, -250, -150); g.fill();
  for (const sx of [-1, 1]) {   // wavy front locks over the shoulders
    g.beginPath(); g.moveTo(sx * 230, 300); g.bezierCurveTo(sx * 300, 420, sx * 250, 520, sx * 310, 640); g.bezierCurveTo(sx * 350, 740, sx * 280, 820, sx * 320, 900);
    g.lineTo(sx * 250, 900); g.bezierCurveTo(sx * 220, 800, sx * 280, 720, sx * 240, 630); g.bezierCurveTo(sx * 200, 520, sx * 250, 420, sx * 190, 300); g.closePath(); g.fill(); }
  g.strokeStyle = RG.hair2; g.lineWidth = 12; g.lineCap = 'round';
  g.beginPath(); g.arc(-60, -110, 170, Math.PI * 1.2, Math.PI * 1.42); g.stroke(); g.beginPath(); g.arc(60, -110, 170, Math.PI * 1.58, Math.PI * 1.8); g.stroke();
  g.beginPath(); g.moveTo(-270, 420); g.quadraticCurveTo(-300, 520, -275, 620); g.moveTo(270, 420); g.quadraticCurveTo(300, 520, 275, 620); g.stroke();
  if (!desk) {   // big over-ear headphones
    g.strokeStyle = '#1B1B20'; g.lineWidth = 34; g.beginPath(); g.arc(0, -60, 262, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
    for (const sx of [-1, 1]) { g.fillStyle = '#1B1B20'; g.beginPath(); g.ellipse(sx * 238, 10, 62, 108, sx * 0.08, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#34343C'; g.beginPath(); g.ellipse(sx * 244, 4, 36, 70, sx * 0.08, 0, Math.PI * 2); g.fill(); }
  }
  // glasses: on her eyes, then pushed up onto her head
  if (desk) {
    const gy = lerp(14, -300, st.glasses), gs = lerp(1, 0.86, st.glasses);
    g.save(); g.translate(0, gy); g.scale(gs, gs); g.strokeStyle = '#2A1A18'; g.lineWidth = 11;
    for (const sx of [-1, 1]) { g.beginPath(); g.roundRect(sx * 96 - 74, -60, 148, 128, 40); g.stroke(); if (st.glasses < 0.5) { g.fillStyle = 'rgba(255,255,255,0.18)'; g.fill(); } }
    g.beginPath(); g.moveTo(-22, -6); g.quadraticCurveTo(0, -20, 22, -6); g.stroke(); g.beginPath(); g.moveTo(-170, -30); g.lineTo(-206, -20); g.moveTo(170, -30); g.lineTo(206, -20); g.stroke(); g.restore();
  }
}

function cafeRoom(t, sh) {   // industrial cafe: high grey ceiling, white beams, hanging planters, warm windows
  g.fillStyle = '#B9B4AE'; g.fillRect(-60, -60, W + 120, H + 120);
  g.fillStyle = '#D8D2C9'; g.fillRect(-60, 900, W + 120, 800);
  g.strokeStyle = '#F2F0EC'; g.lineWidth = 26; for (let i = -2; i < 8; i++) { g.beginPath(); g.moveTo(i * 200 + sh * 0.3, 0); g.lineTo(i * 200 + 420 + sh * 0.3, 620); g.stroke(); }
  g.lineWidth = 14; g.beginPath(); g.moveTo(-60, 300); g.lineTo(W + 60, 220); g.moveTo(-60, 560); g.lineTo(W + 60, 470); g.stroke();
  g.fillStyle = '#FFF2CC'; [[150, 690], [480, 650], [820, 680]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 90, 26, 0, 0, Math.PI * 2); g.fill(); });
  [[170, 260, 1], [860, 180, 1.2], [600, 340, 0.8]].forEach(([x, y, s]) => { g.strokeStyle = '#3A3A3A'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, -20); g.lineTo(x, y); g.stroke();
    g.fillStyle = '#2E2E30'; g.beginPath(); g.ellipse(x, y + 30 * s, 90 * s, 46 * s, 0, 0, Math.PI); g.fill(); g.fillStyle = '#5E8C4A'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(x - 70 * s + i * 28 * s, y + 10 * s, 26 * s, 14 * s, -0.5 + i * 0.2, 0, Math.PI * 2); g.fill(); } });
  g.fillStyle = '#8E8A86'; [[90, 1050, 70], [960, 1010, 60]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r * 0.55, 0, Math.PI * 2); g.fill(); g.fillRect(x - r * 0.7, y + r * 0.5, r * 1.4, 400); });
}
function deskRoom() {   // bright room: pale wall, white door on the left, shelf with flowers on the right
  g.fillStyle = '#ECE6E1'; g.fillRect(-60, -60, W + 120, H + 120);
  g.fillStyle = '#F8F6F3'; g.fillRect(-60, 260, 300, 1500); g.strokeStyle = '#D9D3CD'; g.lineWidth = 8; g.strokeRect(-20, 300, 240, 1400); g.fillStyle = '#C9C2BB'; g.beginPath(); g.arc(190, 1060, 16, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#F4EFE9'; g.fillRect(760, 380, 400, 34); g.fillStyle = '#D8D0C8'; g.fillRect(760, 414, 400, 10);
  g.fillStyle = '#E9E2DA'; g.fillRect(820, 300, 50, 80); g.strokeStyle = '#3D7A3A'; g.lineWidth = 6; g.beginPath(); g.moveTo(845, 300); g.lineTo(845, 220); g.stroke(); g.fillStyle = '#FF7A2F'; g.beginPath(); g.arc(845, 205, 26, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#3D7A3A'; g.beginPath(); g.moveTo(980, 380); g.quadraticCurveTo(990, 250, 1060, 200); g.stroke(); g.fillStyle = '#F4D7E6'; [[1010, 250], [1040, 220], [1068, 196], [1090, 214]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 18, 0, Math.PI * 2); g.fill(); });
  g.fillStyle = '#F4A7B0'; g.beginPath(); g.ellipse(1060, 560, 40, 70, 0.2, 0, Math.PI * 2); g.fill();
}
function laptop(lx, ly, w, dark = '#3A3A40') {   // laptop lid edge seen from behind-left plus keyboard deck
  g.fillStyle = dark; g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx + w * 0.9, ly + w * 0.55); g.lineTo(lx + w * 0.9, ly + w * 0.62); g.lineTo(lx - 40, ly + w * 1.4); g.lineTo(lx - 120, ly + w * 1.4); g.closePath(); g.fill();
  g.fillStyle = '#55555C'; g.beginPath(); g.moveTo(lx + w * 0.9, ly + w * 0.6); g.lineTo(lx + w * 1.7, ly + w * 0.95); g.lineTo(lx + w * 1.3, ly + w * 1.5); g.lineTo(lx - 40, ly + w * 1.5); g.closePath(); g.fill();
  g.fillStyle = '#2C2C31'; for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const u = (c + 0.5) / 9, v = (r + 0.5) / 4; const x = lerp(lerp(lx + w * 0.9, lx + w * 1.6, v), lerp(lx + w * 0.1, lx + w * 1.25, v), u * 0.9), y = lerp(ly + w * 0.68, ly + w * 1.35, v) + u * 10; g.beginPath(); g.roundRect(x - 18, y - 9, 36, 18, 4); g.fill(); }
}

// the whole reference moment at clip time ct (screen space)
function drawClip(ct, t = ct) {
  const st = rgPose(ct), sh = noise(ct * 6, 5) * 20;
  if (st.shot === 1) cafeRoom(t, sh); else deskRoom();
  g.save(); g.translate(st.x, st.y); g.rotate(st.tilt); g.scale(st.s, st.s);
  redGirl(st);
  // laptop + typing hands (in her space, so they move with her)
  if (st.shot === 1) { g.fillStyle = '#B98A5C'; g.fillRect(-900, 980, 1800, 600); laptop(-640, 640, 430); }
  else { g.fillStyle = '#F4F2EF'; g.fillRect(-1000, 1000, 2000, 700); laptop(-760, 760, 420); }
  const tk = st.typing; if (tk > 0) {
    const tap = i => Math.abs(Math.sin(ct * 15 + i * 1.7)) * 22;
    const sl = st.shot === 2 ? '#F7F1F2' : null;
    bentArm(-330, 560, -420, 900, -250, 1010 - tap(0), sl); handAt(-250, 1010 - tap(0), 1.35, 0.5, true);
    if (tk > 0.75) { bentArm(330, 560, 420, 900, 240, 1020 - tap(1), sl); handAt(240, 1020 - tap(1), 1.35, -0.5, true); }
  }
  // a raised hand: up to the glasses / on the head, over the mouth, or on the chest
  if (st.hand) {
    const k = st.hand.k, kind = st.hand.kind;
    const tgt = kind === 'head' ? (ct < 3.75 ? [150, 60, -0.35] : [lerp(150, 120, st.glasses), lerp(60, -250, st.glasses), -0.35])
      : kind === 'mouth' ? [150, 250, -1.45] : [180, 620, -1.1];   // wrist x, y and hand angle
    const wx = lerp(260, tgt[0], k), wy = lerp(1030, tgt[1], k), rot = lerp(-0.5, tgt[2], k);
    const ex = lerp(430, 400, k), ey = lerp(900, kind === 'chest' ? 900 : 780, k);
    bentArm(330, 560, ex, ey, wx, wy, '#F7F1F2'); handAt(wx, wy, 1.5, rot, true);
  }
  g.restore();
  // shot 1: her freckled forearm reaching at the camera, big in the foreground on the right
  if (st.reach > 0) { const r = st.reach, x = lerp(1500, 1180, r), y = lerp(2300, 1180, r);
    g.save(); g.lineCap = 'round'; g.strokeStyle = RG.skin2; g.lineWidth = 400; g.beginPath(); g.moveTo(560, 2350); g.lineTo(x, y); g.stroke(); g.strokeStyle = RG.skin; g.lineWidth = 380; g.stroke();
    g.restore(); handAt(x + 40, y - 40, 3.2, 0.6, true); g.save();
    g.fillStyle = RG.freckle; for (let i = 0; i < 40; i++) { const u = hash(i + 3), v = hash(i + 41) - 0.5; g.beginPath(); g.arc(lerp(560, x, u) + v * 220, lerp(2350, y, u) + v * 60, 6, 0, Math.PI * 2); g.fill(); }
    g.strokeStyle = '#E6B94A'; g.lineWidth = 16; g.beginPath(); g.moveTo(lerp(560, x, 0.75) - 170, lerp(2350, y, 0.75) + 10); g.lineTo(lerp(560, x, 0.75) + 150, lerp(2350, y, 0.75) + 110); g.stroke(); g.restore(); }
}

// extra sticker on the hundreds-of-ads scene ("No studio.")
function redOverlay(t, li) {
  if (li === 9 && t - T[9] < WHAT_AT) sticker('NO STUDIO', 560, 1805, POP(prog(t, K.studio, K.studio + 0.25)), C.s3, WHITE, 76, -0.05);
}

const CFG = { overlay: redOverlay };

// ---------- helpers for this ad ----------
function hash(n) { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); }
function noise(t, k) { const i = Math.floor(t), f = t - i, a = hash(i + k * 31.7), b = hash(i + 1 + k * 31.7); return lerp(a, b, f * f * (3 - 2 * f)) * 2 - 1; }
function lineAt(t) { let i = 0; while (i < T.length - 1 && t >= T[i + 1]) i++; return i; }
function mouth(t) {   // 0..1 how open the mouth is
  if (t > VOICE_END) return 0;
  if (ENV) { const i = Math.floor(t * 30); return clamp01(ENV[Math.min(ENV.length - 1, Math.max(0, i))] || 0); }
  const sp = Math.abs(Math.sin(t * 15)) * (0.55 + 0.45 * Math.abs(noise(t * 4, 3)));
  return clamp01(sp);
}
// screen shake after hits
const HITS = () => [LOGO_AT, BOOM_AT, BOOM_AT + 0.12, T[8], T[9] + WHAT_AT];
function shake(t) { let a = 0; HITS().forEach(h => { const d = t - h; if (d >= 0 && d < 0.35) a = Math.max(a, (1 - d / 0.35)); }); return a; }
function punch(t, at, amt = 0.08, dur = 0.25) { const d = t - at; return d >= 0 && d < dur ? 1 + amt * (1 - SIG(d / dur)) : 1; }

// starburst sticker
function burst(x, y, r, k, fill, rot = 0, pts = 12) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.beginPath();
  for (let i = 0; i < pts * 2; i++) { const a = i / (pts * 2) * Math.PI * 2, rr2 = i % 2 ? r * 0.72 : r; g.lineTo(Math.cos(a) * rr2, Math.sin(a) * rr2); }
  g.closePath(); g.fillStyle = INK; g.save(); g.translate(8, 10); g.fill(); g.restore(); g.fillStyle = fill; g.fill(); g.restore();
}
function sticker(text, x, y, k, fill = YEL, color = INK, size = 64, rot = -0.06) {   // bold label, pops with a little overshoot
  if (k <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k);
  g.font = `900 ${size}px Inter`; const w = g.measureText(text).width + size * 0.9, h = size * 1.45;
  rr(-w / 2 + 8, -h / 2 + 10, w, h, 18); g.fillStyle = INK; g.fill(); rr(-w / 2, -h / 2, w, h, 18); g.fillStyle = fill; g.fill();
  g.lineWidth = 5; g.strokeStyle = INK; g.stroke();
  g.fillStyle = color; g.textAlign = 'center'; g.fillText(text, 0, size * 0.36); g.restore();
}
function flash(t, at, color = WHITE) { if (t >= at && t < at + 0.067) { g.fillStyle = color; g.fillRect(-50, -50, W + 100, H + 100); } }

// ---------- the stand-in creator: a drawn anime girl holding the phone up to her face ----------
// characters and rooms live in each ad's file (CFG.char, CFG.room)
function creatorState(t, extra = {}) {
  const li = lineAt(t), blinkPhase = (t * 0.37 + 0.2) % 1, blink = blinkPhase < 0.04 ? 1 : 0;
  const st = { open: mouth(t), smile: 0.6, blink, wide: 0, brow: 0.2, look: noise(t * 0.7, 9) * 0.6, tilt: noise(t * 0.9, 4) * 0.06 };
  if (li === 5 || li === 6 && t - T[6] < 0.6) { st.wide = 1; st.brow = 1; }                // BOOM / gasp
  if (li === 9 && t - T[9] > WHAT_AT - 0.1) { st.wide = 1; st.brow = 1.2; st.tilt = -0.12; } // "Like… what?"
  if (li === 1) { st.blink = st.open < 0.15 ? 1 : 0; st.smile = 1; }                         // laughing
  return Object.assign(st, extra);
}
// full-screen selfie view (handheld)
function selfieDrawn(t, zoom = 1) {
  const bob = mouth(t) * 10;
  g.save(); g.translate(W / 2, H / 2); g.scale(zoom, zoom); g.translate(-W / 2 + noise(t * 1.3, 1) * 14, -H / 2 + noise(t * 1.1, 2) * 18);
  CFG.room(t); CFG.char(540, 1080 + bob, 1.08, creatorState(t)); g.restore();
}
// face bubble over the app (bottom right)
function bubbleDrawn(t, k = 1, x = 860, y = 1560, r = 170) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k);
  g.beginPath(); g.arc(8, 10, r + 10, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
  g.beginPath(); g.arc(0, 0, r + 10, 0, Math.PI * 2); g.fillStyle = WHITE; g.fill();
  g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.clip();
  g.translate(-540 * 0.42, -1000 * 0.42); g.scale(0.42, 0.42); CFG.room(t); CFG.char(540, 1000 + mouth(t) * 10, 1.05, creatorState(t));
  g.restore();
}

// ---------- captions (TikTok style, a few words at a time, current word yellow) ----------
const CAP = [];
(function buildCaptions() {
  const lineOf = s => { let i = 0; while (i < T.length - 1 && s >= T[i + 1] - 0.01) i++; return i; };
  let chunk = [];
  const push = () => { if (chunk.length) CAP.push({ words: chunk, s: chunk[0].s }); chunk = []; };
  WORDS.forEach(([w, s], i) => {
    if (chunk.length && (chunk.length === 3 || lineOf(s) !== lineOf(chunk[0].s) || /[.?]$/.test(chunk[chunk.length - 1].w))) push();
    chunk.push({ w, s });
  });
  push();
  CAP.forEach((c, i) => { c.e = i + 1 < CAP.length ? Math.min(CAP[i + 1].s, c.words[c.words.length - 1].s + 1.2) : VOICE_END + 0.1; });
})();
function captions(t, y = 1240) {
  const c = CAP.find(c => t >= c.s && t < c.e); if (!c) return;
  const k = POP(prog(t, c.s, c.s + 0.16)), size = 92;
  g.save(); g.translate(W / 2, y); g.scale(k, k); g.font = `900 ${size}px Inter`; g.textAlign = 'left'; g.lineJoin = 'round';
  const txt = c.words.map(x => x.w.toUpperCase()); const sp = g.measureText(' ').width;
  let widths = txt.map(s => g.measureText(s).width), total = widths.reduce((a, b) => a + b, 0) + sp * (txt.length - 1);
  let sc = Math.min(1, (W - 100) / total); g.scale(sc, sc);
  let x = -total / 2;
  txt.forEach((s, i) => { const on = t >= c.words[i].s;
    g.lineWidth = 18; g.strokeStyle = INK; g.strokeText(s, x, 0); g.fillStyle = on && (i === txt.length - 1 || t < c.words[i + 1].s) ? C.cap : WHITE; g.fillText(s, x, 0); x += widths[i] + sp; });
  g.restore();
}

// ---------- the phone app, full screen (like a screen recording) ----------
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

// ---------- scenes (by spoken line) ----------
function scene(t) {
  const li = lineAt(t), lt = t - T[li];
  const sh = shake(t), sx = noise(t * 40, 7) * 26 * sh, sy = noise(t * 40, 8) * 26 * sh;
  g.save(); g.translate(sx, sy);
  if (li === 0) {   // hook: her face, full screen
    selfie(t, punch(t, 0, 0.12, 0.4) * lerp(1.0, 1.08, prog(t, 0, T[1])));
    sticker(S.hook, 540, 420, POP(prog(t, K.hook, K.hook + 0.3)), C.s1, INK, 84, -0.08);
  } else if (li === 1) {   // "It's called AdRender." logo slams in
    selfie(t, punch(t, LOGO_AT, 0.1) * 1.12);
    const k = POP(prog(t, LOGO_AT - 0.05, LOGO_AT + 0.25));
    if (k > 0) { burst(540, 360, 230, k, WHITE, lt * 0.3, 14); g.save(); g.translate(540, 330); g.scale(k, k); A.logo(g, 0, 0, 180); g.restore();
      words(g, { solid: true, text: 'AdRender', x: 540, y: 600, size: 96, weight: 800, track: -0.04, grad: ['#3D6BFF', '#9B4BFF'], t: t, in: LOGO_AT + 0.1 }); }
  } else if (li === 2) {   // scroll the feed
    const sc = 2600 * SIG(prog(lt, 0, (T[3] - T[2]) + 0.6)) ;
    g.save(); g.translate(W / 2, H / 2); const z = punch(t, T[2], 0.06); g.scale(z, z); g.translate(-W / 2, -H / 2); browse(t, sc); g.restore();
    burst(310, 640, 220, POP(prog(t, K.n100, K.n100 + 0.3)), C.s1, -0.2 + lt * 0.15, 16);
    if (t > K.n100) { g.save(); g.translate(310, 640); g.rotate(-0.12); g.scale(POP(prog(t, K.n100, K.n100 + 0.3)), POP(prog(t, K.n100, K.n100 + 0.3))); g.font = '900 92px Inter'; g.textAlign = 'center'; g.fillStyle = INK; g.fillText('100M+', 0, 10); g.font = '900 40px Inter'; g.fillText('REAL ADS', 0, 62); g.restore(); }
    sticker(S.working, 700, 1020, POP(prog(t, K.already, K.already + 0.3)), C.s2, INK, 58, 0.05);
    bubble(t, POP(prog(lt, 0, 0.3)));
  } else if (li === 3) {   // stop on the shoe ad (right column), tap its Use button
    const cw = (W - 110) / 2, rowH = cw * 1.25 + 120, cardY = 350 + 6 * rowH;   // the shoe card's top in feed coordinates
    const target = cardY - 640;   // scroll so the card sits lower on screen, fully visible
    const sc0 = 2600 * SIG(prog(T[3] - T[2], 0, (T[3] - T[2]) + 0.6)), settle = SIG(prog(lt, 0, 0.7)), sc = lerp(sc0, target, settle);
    const tapAt = K.use - T[3], press = prog(lt, tapAt, tapAt + 0.07) * (1 - prog(lt, tapAt + 0.1, tapAt + 0.25));
    const cx = 40 + cw + 30, ux = cx + cw - 85, uy = cardY - sc + cw * 1.25 - 50;
    const z = 1;
    g.save(); g.translate(cx + cw / 2, 640 + cw * 0.62); g.scale(z, z); g.translate(-(cx + cw / 2), -(640 + cw * 0.62));
    browse(t, sc, lt > tapAt ? 1 : 0, prog(lt, tapAt, tapAt + 0.4), lt > tapAt + 0.15);
    if (lt > 0.8 && lt < 2.0) cursor(lerp(ux - 60, ux, SIG(prog(lt, 0.8, tapAt))), lerp(uy + 300, uy, SIG(prog(lt, 0.8, tapAt))), press);
    ring(ux, uy, prog(lt, tapAt, tapAt + 0.5), 20, 150, YEL);
    g.restore();
    // arrow + sticker pointing at the right card's Use button
    const sk = POP(prog(lt, tapAt - 0.2, tapAt + 0.1)); sticker(S.tap, 560, 520, sk, C.s1, INK, 72, -0.05);
    if (sk > 0) { g.save(); g.strokeStyle = YEL; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(720, 570); g.quadraticCurveTo(1010, 700, 960, 1110); g.stroke();
      g.beginPath(); g.moveTo(925, 1080); g.lineTo(960, 1130); g.lineTo(995, 1085); g.stroke(); g.restore(); }
    bubble(t, 1, 180, 1430, 135);
  } else if (li === 4) {   // cockpit sheet: brand + product, then the camera pushes in on Render
    const renderAt = K.render - T[4], press = prog(lt, renderAt, renderAt + 0.07) * (1 - prog(lt, renderAt + 0.1, renderAt + 0.25));
    const kz = SIG(prog(lt, renderAt - 0.42, renderAt - 0.05)), z = 1 + 0.55 * kz;
    const sy0 = 900, up = SIG(prog(lt, 0, 0.4)), syy = sy0 + (1 - up) * 1100;
    const RX = W - 30 - 110, RY = H - 72;   // the Render button in the sheet
    g.fillStyle = '#1B1B1E'; g.fillRect(-60, -60, W + 120, H + 120);   // under the zoom (the camera leaves the bottom uncovered)
    g.save(); g.translate(lerp(RX, 700, kz), lerp(RY, 1480, kz)); g.scale(z, z); g.translate(-RX, -RY);
    browse(t, 350 + 6 * ((W - 110) / 2 * 1.25 + 120) - 640, 1, 1, true);
    const r = phoneSheet({ x: 0, y: syy, w: W, h: H - sy0, skill: 'Clone', brand: t > K.brand - 0.1,
      thumbs: [{ im: IMG.tpl, k: prog(lt, 0.3, 0.6) }], chips: t > K.product + 0.1 ? ['Colours', 'Logo'] : null,
      prompt: null, hint: 'No prompt needed. Press Render.', pbH: 150, setting: 'Standard · 1K · 4:5 · 4 ads', save: 'Saving to Your Brand', tokens: '4 tokens', press, lit: lt > renderAt - 0.6 });
    const ck = SIG(prog(lt, renderAt - 0.6, renderAt));
    if (lt > renderAt - 0.6 && lt < renderAt + 0.5) cursor(lerp(r.rx - 160, r.rx, ck), lerp(r.ry - 220, r.ry, ck), press);
    ring(r.rx, r.ry, prog(lt, renderAt, renderAt + 0.5), 30, 200, YEL);
    g.restore();
    if (kz <= 0) { sticker(S.brand, 300, 800, POP(prog(t, K.brand, K.brand + 0.3)), C.s2, INK, 60, -0.06);
    sticker(S.product, 760, 840, POP(prog(t, K.product, K.product + 0.3)), C.s1, INK, 60, 0.06); }
    sticker(S.render, 520, 1120, POP(prog(lt, renderAt - 0.4, renderAt - 0.1)), C.s1, INK, 92, -0.06);
    bubble(t, 1, 900, 260, 130);
  } else if (li === 5) {   // BOOM: the template becomes your ad
    g.fillStyle = C.bg[5]; g.fillRect(-60, -60, W + 120, H + 120);
    burst(540, 960, 760, POP(prog(lt, 0, 0.25)), C.b1, lt * 0.8, 18);
    burst(540, 960, 560, POP(prog(lt, 0.05, 0.3)), C.b2, -lt * 0.6, 14);
    const cw = 760, ch = cw * 1.243, z = punch(t, T[5], 0.15, 0.4);
    g.save(); g.translate(540, 960); g.scale(z, z); g.translate(-540, -960);
    rr(540 - cw / 2 + 18, 960 - ch / 2 + 18, cw, ch, 34); g.fillStyle = INK; g.fill();
    swap(IMG.tpl, IMG.out, SIG(prog(lt, 0.05, 0.7)), 540 - cw / 2, 960 - ch / 2, cw, ch, 34, 30);
    g.restore();
    sticker(S.boom, 540, 300, POP(prog(lt, 0, 0.2)), WHITE, INK, 150, -0.1);
  } else if (li === 6) {   // that's YOUR ad: callouts
    g.fillStyle = C.bg[6]; g.fillRect(-60, -60, W + 120, H + 120);
    const cw = 820, ch = cw * 1.243, x = 540 - cw / 2, y = 960 - ch / 2 - 40, z = punch(t, T[6], 0.06);
    g.save(); g.translate(540, 960); g.scale(z, z); g.translate(-540, -960); pic(IMG.out, x, y, cw, ch, 34, INK, 18); g.restore();
    const a1 = K.logo - T[6], a2 = K.product2 - T[6], a3 = K.colors - T[6];
    const circ = (cx, cy, r, k) => { if (k <= 0) return; g.save(); g.lineWidth = 12; g.strokeStyle = YEL; g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); g.stroke(); g.restore(); };
    circ(x + cw * 0.87, y + ch * 0.075, 80, SIG(prog(lt, a1, a1 + 0.3))); sticker(S.logo, 760, 290, POP(prog(lt, a1, a1 + 0.25)), C.s1, INK, 60, -0.06);
    circ(x + cw * 0.5, y + ch * 0.68, 210, SIG(prog(lt, a2, a2 + 0.3))); sticker(S.product2, 300, 1560, POP(prog(lt, a2, a2 + 0.25)), C.s2, INK, 60, 0.05);
    sticker(S.colors, 770, 1600, POP(prog(lt, a3, a3 + 0.25)), C.s3, WHITE, 60, 0.07);
    bubble(t, 1, 170, 260, 125);
  } else if (li === 7) {   // a real person: her photo + template = ad
    g.fillStyle = C.bg[7]; g.fillRect(-60, -60, W + 120, H + 120);
    const cw = 430, ch = cw * 1.25, d = (K.done - T[7]) / 0.85;
    const k1 = SIG(prog(lt, 0, 0.3)), k2 = SIG(prog(lt, 0.15, 0.45));
    pic(IMG.g2, 70 - (1 - k1) * 800, 330, cw, ch, 26, INK, 14); tag('Character', 70 + cw / 2 - (1 - k1) * 800, 330 + ch - 44, POP(prog(lt, 0.4, 0.6)));
    const vx = W - 70 - cw + (1 - k2) * 800; rr(vx + 14, 344, cw, ch, 26); g.fillStyle = INK; g.fill(); rr(vx, 330, cw, ch, 26); g.fillStyle = '#F3EEE6'; g.fill();
    drawCover(g, IMG.vest, vx + cw * 0.08, 330 + ch * 0.04, cw * 0.84, ch * 0.92, 18); tag('Product', vx + cw / 2, 330 + ch - 44, POP(prog(lt, 0.55, 0.75)));
    const sg = (ch2, x, y, k) => { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.beginPath(); g.arc(0, 0, 48, 0, Math.PI * 2); g.fillStyle = YEL; g.fill(); g.fillStyle = INK; if (ch2 === '+') { g.fillRect(-20, -5, 40, 10); g.fillRect(-5, -20, 10, 40); } else { g.fillRect(-20, -13, 40, 9); g.fillRect(-20, 4, 40, 9); } g.restore(); };
    sg('+', 540, 330 + ch / 2, POP(prog(lt, 0.35, 0.6))); sg('=', 540, 330 + ch + 70, POP(prog(lt, 0.6, 0.85)));
    const bw = 560, bh = bw * 1.25, bx = 540 - bw / 2, by = 330 + ch + 140;
    const kin = SIG(prog(lt, 0.7, 1.0));
    if (kin > 0) { const yy = by + (1 - kin) * 900; rr(bx + 16, yy + 16, bw, bh, 28); g.fillStyle = INK; g.fill(); reveal(IMG.rtpl, IMG.o7, SIG(prog(lt, 1.1, d * 0.85)), bx, yy, bw, bh, 28); }
    if (kin > 0) tag('Template', bx + bw / 2, by + (1 - kin) * 900 + bh - 44, POP(prog(lt, 0.8, 1.0)) * (1 - SIG(prog(lt, 1.1, 1.4))));
    sticker(S.done, 860, by + 120, POP(prog(lt, d * 0.85, d * 0.85 + 0.25)), YEL, INK, 84, 0.1);
  } else if (li === 8) {   // video ads, playing
    g.fillStyle = C.bg[8]; g.fillRect(-60, -60, W + 120, H + 120);
    const cw = 310, ch = cw * 16 / 9, gap = 30, x0 = 540 - (3 * cw + 2 * gap) / 2, y0 = 620;
    for (let i = 0; i < 3; i++) {
      const k = SIG(prog(lt, 0.05 + i * 0.08, 0.4 + i * 0.08)), x = x0 + i * (cw + gap), y = y0 + (1 - k) * 1400 + (i === 1 ? -50 : 30);
      const v = VID[i], [, at] = CLIPS[i], start = 0.35 + i * 0.08, dur = (v.duration || 5) - 0.08, vt = Math.min(dur, at + Math.max(0, lt - start));
      if (A.RENDER) { if (Math.abs(v.currentTime - vt) > 0.02) v.currentTime = vt; }
      else if (lt >= start) { if (v.paused) { v.currentTime = vt; v.play().catch(() => {}); } else if (Math.abs(v.currentTime - vt) > 0.3) v.currentTime = vt; }
      rr(x + 14, y + 14, cw, ch, 26); g.fillStyle = INK; g.fill();
      drawCover(g, v.readyState >= 2 ? v : IMG['v' + i], x, y, cw, ch, 26);
      const pk = clamp01((vt - at) / 3); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fillRect(x + 22, y + ch - 30, cw - 44, 7); g.fillStyle = WHITE; g.fillRect(x + 22, y + ch - 30, (cw - 44) * pk, 7);
    }
    sticker(S.video, 540, 420, POP(prog(t, K.video, K.video + 0.25)), C.s1, INK, 84, -0.06);
  } else if (li === 9) {   // hundreds of ads … "Like… what?"
    if (lt < WHAT_AT) {
      g.fillStyle = C.bg[9]; g.fillRect(-60, -60, W + 120, H + 120);
      const cols = 4, cw = 222, ch = cw * 1.243, gap = 24, x0 = 540 - (cols * cw + (cols - 1) * gap) / 2, top = 480 - SIG(prog(lt, 0.8, WHAT_AT)) * 500;
      const cells = []; for (let r = 0; r < 7; r++) for (let c = 0; c < cols; c++) cells.push([r, c]);
      cells.sort((a, b) => Math.hypot(a[0] - 2, a[1] - 1.5) - Math.hypot(b[0] - 2, b[1] - 1.5));
      cells.forEach(([r, c], n) => { const k = POP(prog(lt, n * 0.03, n * 0.03 + 0.25)); if (k <= 0) return; const x = x0 + c * (cw + gap), y = top + r * (ch + gap);
        g.save(); g.translate(x + cw / 2, y + ch / 2); g.scale(k, k); g.translate(-(x + cw / 2), -(y + ch / 2)); pic(IMG['a' + ((r * 5 + c * 3) % 13)], x, y, cw, ch, 18, '#1C3BC4', 10); g.restore(); });
      sticker(S.hundreds, 540, 330, POP(prog(lt, 0.1, 0.35)), C.s1, INK, 74, -0.05);
      sticker(S.under, 540, 1600, POP(prog(t, K.under, K.under + 0.25)), C.s2, INK, 84, 0.05);
    } else {
      selfie(t, punch(t, T[9] + WHAT_AT, 0.2, 0.5) * 1.35);
      sticker(S.what, 540, 420, POP(prog(lt, WHAT_AT, WHAT_AT + 0.2)), C.s1, INK, 130, -0.1);
    }
  } else {   // free to start, adrender.app
    const endAt = VOICE_END - T[10] - 0.6;
    if (lt < endAt) {
      selfie(t, 1.05);
      sticker(S.free, 540, 380, POP(prog(t, K.free, K.free + 0.25)), C.s2, INK, 84, -0.06);
      const k = POP(prog(t, K.url - 0.1, K.url + 0.2)); if (k > 0) { g.save(); g.translate(540, 1790); g.scale(k, k); rr(-330 + 10, -80 + 12, 660, 160, 80); g.fillStyle = INK; g.fill();
        const gr = g.createLinearGradient(-330, 0, 330, 0); GRAD.forEach((c, i) => gr.addColorStop(i / 2, c)); rr(-330, -80, 660, 160, 80); g.fillStyle = gr; g.fill();
        small('adrender.app', 0, 26, 78, WHITE, 800); g.restore(); }
    } else {
      g.fillStyle = '#FFF6EA'; g.fillRect(-60, -60, W + 120, H + 120);
      const e = t - (T[10] + endAt), k = POP(prog(e, 0, 0.4));
      g.save(); g.translate(540, 720); g.rotate((1 - SIG(prog(e, 0, 0.5))) * -0.5); g.scale(k, k); A.logo(g, 0, 0, 300); g.restore();
      words(g, { solid: true, text: 'AdRender', x: 540, y: 1010, size: 150, weight: 700, track: -0.05, grad: ['#3D6BFF', '#9B4BFF'], t: e, in: 0.15 });
      const bk = POP(prog(e, 0.5, 0.8)); if (bk > 0) { g.save(); g.translate(540, 1200); g.scale(bk, bk); rr(-250 + 12, -60 + 12, 500, 120, 60); g.fillStyle = INK; g.fill();
        const gr = g.createLinearGradient(-250, 0, 250, 0); GRAD.forEach((c, i) => gr.addColorStop(i / 2, c)); rr(-250, -60, 500, 120, 60); g.fillStyle = gr; g.fill(); small('Start free', 0, 17, 48, WHITE, 700); g.restore(); }
      line([['adrender.app']], 540, 1360, 64, { t: e, in: 0.7, color: INK });
      line([['Free to start. No credit card needed.']], 540, 1440, 38, { t: e, in: 0.9, color: '#7A6E62' });
    }
  }
  g.restore();
  // hard flashes on the big hits
  flash(t, LOGO_AT); flash(t, BOOM_AT); flash(t, T[9] + WHAT_AT, C.s1);
  if (CFG.overlay) CFG.overlay(t, lineAt(t));
  const endCard = lineAt(t) === 10 && t - T[10] >= VOICE_END - T[10] - 0.6;
    const li2 = lineAt(t), selfieNow = li2 <= 1 || li2 === 10 || (li2 === 9 && t - T[9] >= WHAT_AT);
  if (!endCard) captions(t, selfieNow ? 1580 : li2 === 4 ? 470 : li2 === 3 ? 400 : li2 >= 5 && li2 <= 8 ? 1830 : 1240);
}

// real YourBrand clips for the video moment (clean parts, no baked-in text)
const CLIPS = [['/how-it-works/video-04.mp4', 0], ['/how-it-works/video-02.mp4', 2.0], ['/how-it-works/video-05.mp4', 0]];
const VID = CLIPS.map(([src, at]) => { const v = document.createElement('video'); v.src = src; v.muted = true; v.playsInline = true; v.preload = 'auto'; v.width = 540; v.height = 960;
  v.addEventListener('loadeddata', () => { if (v.currentTime < at) v.currentTime = at; }, { once: true }); return v; });

function render(t) {
  begin();
  if (lineAt(t) !== 8) VID.forEach((v, j) => { if (!v.paused) v.pause(); if (v.readyState >= 1 && Math.abs(v.currentTime - CLIPS[j][1]) > 0.05) v.currentTime = CLIPS[j][1]; });
  scene(t);
}
window.TOTAL = TOTAL;
A.start(TOTAL, render, assets);

function clipTime(t) {   // which moment of the reference performance to show full screen at timeline time t
  const li = lineAt(t);
  if (li <= 1) return Math.min(t, CLIP_END);                                    // the opener: the whole performance, then holds under the logo
  if (li === 9) return Math.min(0.05 + (t - T[9] - WHAT_AT), CLIP_CUT - 0.05);  // "shook": the cafe scream again
  return Math.min(CLIP_CUT + 1.6 + (t - T[10]), CLIP_END);                      // "free to start": glasses up, hand over mouth, hand on chest
}
function selfie(t, zoom = 1) {
  g.save(); g.translate(W / 2, H / 2); g.scale(zoom, zoom); g.translate(-W / 2, -H / 2); drawClip(clipTime(t), t); g.restore();
}
// face bubble over the app: her at the desk, typing
function bubble(t, k = 1, x = 860, y = 1560, r = 170) {
  if (k <= 0) return; const ct = CLIP_CUT + 0.05 + (t % 0.5);
  g.save(); g.translate(x, y); g.scale(k, k);
  g.beginPath(); g.arc(8, 10, r + 10, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
  g.beginPath(); g.arc(0, 0, r + 10, 0, Math.PI * 2); g.fillStyle = WHITE; g.fill();
  g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.clip();
  const s = r / 300; g.scale(s, s); g.translate(-600, -800); drawClip(ct, t);
  g.restore();
}
