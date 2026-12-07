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

