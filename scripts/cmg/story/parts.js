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

