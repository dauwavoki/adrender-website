// The cast of the third fun set (noir, shopping, thumb). Phone only, 1080x1920. Load after core.js, toon.js and film.js.
// An ad with a face, arms and legs, a cursor hand, drawn people, and small tricks (black and white copies, rain, blinds, film dust).
window.CAST = (function () {
  const F = FILM, { g, W, H, TAU, clamp01, lerp, hash, rr, circle, fill, stroke, at, text, mk, once, hose, glove, face } = F;
  const INK = '#17101F';
  // a black and white copy of a picture, made once
  const gray = (key, im, w = 460, h = 572, f = 'grayscale(1) contrast(1.15)') => once('gray' + key, () => { const c = mk(w, h), x = c.getContext('2d'); x.filter = f; F.drawCover(x, im, 0, 0, w, h); x.filter = 'none'; return c; });

  function shoe(x, y, r, s, flip, c = '#F0694A', ink = INK) { at(x, y, { r, sx: s * flip, sy: s }, () => { g.beginPath(); g.moveTo(-34, -34); g.lineTo(22, -34); g.bezierCurveTo(34, -10, 88, -8, 92, 22); g.lineTo(92, 34); g.lineTo(-38, 34); g.closePath(); stroke(ink, 14); fill(c); g.beginPath(); g.moveTo(-38, 30); g.lineTo(92, 30); stroke('#fff', 14); g.beginPath(); g.moveTo(26, -16); g.lineTo(44, -26); g.moveTo(42, -6); g.lineTo(58, -18); stroke('#fff', 7); }); }
  // an ad with a face. o: im, w, h, r, s, f (face), fy (face height), arms [[x,y,rot,bendx,bendy],...] and legs [[knee x,y, foot x,y, rot, flip],...] in scene coordinates,
  // limb (arm colour), shoes, over (drawn on the card, in card coordinates), back (arms behind the card)
  function guy(x, y, o) {
    const w = o.w || 460, h = o.h || 572, s = o.s ?? 1, c = Math.cos(o.r || 0) * s, n = Math.sin(o.r || 0) * s, P = (a, b) => [x + a * c - b * n, y + a * n + b * c], limb = o.limb || '#F4E3CC';
    (o.legs || []).forEach((l, i) => { const p = P(i ? w * 0.2 : -w * 0.2, h / 2 - 16); hose([p, [l[0], l[1]], [l[2], l[3]]], 30 * s, limb, INK); shoe(l[2], l[3] + 6, l[4] || 0, 0.92 * s, l[5] || 1, o.shoes); });
    const arm = i => { const a = o.arms?.[i]; if (!a) return; const p = P(i ? w / 2 - 6 : -w / 2 + 6, h * 0.1); hose([p, [(p[0] + a[0]) / 2 + (a[3] || 0), (p[1] + a[1]) / 2 + (a[4] || 0)], [a[0], a[1]]], 26 * s, limb, INK); glove(a[0], a[1], a[2] || 0, 0.92 * s, i ? 1 : -1); };
    if (o.back) { arm(0); arm(1); }
    at(x, y, { r: o.r || 0, sx: s * (o.sx ?? 1), sy: s * (o.sy ?? 1) }, () => { if (o.shade !== 0) { rr(-w / 2 + 14, -h / 2 + 16, w, h, 20); fill('rgba(10,6,16,.4)'); } rr(-w / 2, -h / 2, w, h, 20); g.save(); g.clip(); if (o.im) F.drawCover(g, o.im, -w / 2, -h / 2, w, h); if (o.paint) o.paint(w, h); g.restore(); rr(-w / 2, -h / 2, w, h, 20); stroke(o.line || INK, 11); g.save(); g.translate(0, o.fy ?? -40); if (o.f) face(w * (o.fs ?? 0.86), o.f); g.restore(); if (o.over) o.over(w, h); });
    if (!o.back) { arm(0); arm(1); }
  }
  // the hand cursor's outline, fingertip up, middle at 0,0
  function cursor() {
    g.beginPath(); g.moveTo(-84, -210); g.bezierCurveTo(-84, -254, -16, -254, -16, -210); g.lineTo(-16, -70); g.bezierCurveTo(-2, -102, 46, -100, 48, -62); g.bezierCurveTo(62, -88, 106, -80, 106, -44); g.bezierCurveTo(122, -64, 158, -52, 158, -18);
    g.lineTo(154, 90); g.bezierCurveTo(150, 160, 110, 190, 100, 240); g.lineTo(-64, 240); g.bezierCurveTo(-72, 180, -120, 140, -154, 60); g.bezierCurveTo(-172, 16, -128, -8, -104, 22); g.lineTo(-84, 50); g.closePath();
  }
  function rain(t, n, a, slant = 0.16, len = 120, y0 = 0, y1 = H, c = '#FFFFFF') {
    g.save(); g.strokeStyle = c; g.lineCap = 'round'; for (let i = 0; i < n; i++) { const v = 2100 + hash(i) * 1500, h = y1 - y0 + 400, y = y0 - 200 + ((hash(i + 50) * h + t * v) % h), x = hash(i + 90) * (W + 400) - 100 - (y - y0) * slant, L = len * (0.6 + hash(i + 7)); g.globalAlpha = a * (0.35 + 0.65 * hash(i + 3)); g.lineWidth = 2 + hash(i + 5) * 2.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x - L * slant, y + L); g.stroke(); } g.restore();
  }
  function splashes(t, n, y0, y1, a) { g.save(); g.strokeStyle = '#fff'; for (let i = 0; i < n; i++) { const p = 0.42 + hash(i) * 0.3, k = (t / p + hash(i + 9)) % 1, c = Math.floor(t / p + hash(i + 9)), x = hash(i * 3 + c * 7) * W, q = hash(i * 5 + c * 11), y = lerp(y0, y1, q), r = (8 + 34 * k) * (0.6 + q); g.globalAlpha = a * (1 - k); g.lineWidth = 3; g.beginPath(); g.ellipse(x, y, r, r * 0.36, 0, 0, TAU); g.stroke(); } g.restore(); }
  // light that falls through window blinds, as slanted stripes
  function blinds(x, y, w, h, n, tilt, c, a = 0.5, mode = 'soft-light') { g.save(); g.globalCompositeOperation = mode; g.globalAlpha = a; g.beginPath(); for (let i = 0; i < n; i++) { const q = y + i * h / n, d = h / n * 0.55; g.moveTo(x, q); g.lineTo(x + w, q + tilt); g.lineTo(x + w, q + tilt + d); g.lineTo(x, q + d); g.closePath(); } fill(c); g.restore(); }
  function dirt(t, a = 0.5) {   // old film: scratches, specks and a little flicker
    const f = Math.floor(t * 14); g.save(); g.globalAlpha = a; for (let i = 0; i < 3; i++) if (hash(f * 3 + i) > 0.55) { const x = hash(Math.floor(t * 2) + i * 9) * W + hash(f) * 6; g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x, 0, 2, H); } for (let i = 0; i < 5; i++) { const x = hash(f + i * 17) * W, y = hash(f + i * 31) * H, r = 2 + hash(f + i) * 6; g.beginPath(); g.ellipse(x, y, r, r * 0.6, hash(i + f) * 3, 0, TAU); fill(hash(f + i * 5) > 0.5 ? 'rgba(255,255,255,.7)' : 'rgba(0,0,0,.7)'); } g.globalAlpha = 0.05 * hash(f); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.restore();
  }
  const mouth = (list, t) => F.mouthAt(list || [], t);
  return { ...F, gray, guy, shoe, cursor, rain, splashes, blinds, dirt, mouth };
})();
