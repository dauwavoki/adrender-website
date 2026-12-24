// Shared kit for the film-style ads (tired, founder, ballad). Phone only, 1080x1920. Load after core.js and toon.js.
// Photos with a slow camera, words timed to a voice, glowing 80s type, a little character rig (face, arms, legs) for a real ad.
window.FILM = (function () {
  const T = TOON, { A, g, W, H, TAU, IMG, clamp01, lerp, prog, OUT, MOVE, IO, IN, spring, knock, hash, pulse, rr, circle, fill, stroke, poly, at, card, measure, text, fit } = T;
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
  const store = {};
  const once = (key, fn) => store[key] || (store[key] = fn());

  // ---------- a photo that fills the frame. z zoom, x/y shift in px, r tilt ----------
  function photo(im, o = {}) {
    if (!im) { g.fillStyle = o.back || '#181420'; g.fillRect(0, 0, W, H); return; }
    const s = Math.max(W / im.width, H / im.height) * (o.z ?? 1);
    g.save(); g.translate(W / 2 + (o.x ?? 0), H / 2 + (o.y ?? 0)); if (o.r) g.rotate(o.r); if (o.flip) g.scale(-1, 1);
    g.drawImage(im, -im.width * s / 2, -im.height * s / 2, im.width * s, im.height * s); g.restore();
  }
  const grad = (y0, y1, stops) => { const q = g.createLinearGradient(0, y0, 0, y1); stops.forEach(([k, c]) => q.addColorStop(k, c)); return q; };
  function scrim(y0, y1, c0, c1) { g.fillStyle = grad(y0, y1, [[0, c0], [1, c1]]); g.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); }
  function vignette(a = 0.5) {
    const c = once('vig', () => { const c = mk(270, 480), x = c.getContext('2d'); const q = x.createRadialGradient(135, 230, 120, 135, 240, 300); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, 'rgba(0,0,0,1)'); x.fillStyle = q; x.fillRect(0, 0, 270, 480); return c; });
    g.save(); g.globalAlpha = a; g.drawImage(c, 0, 0, W, H); g.restore();
  }
  function grain(t, a = 0.07) {
    const c = once('grain', () => { const c = mk(256, 256), x = c.getContext('2d'), d = x.createImageData(256, 256); for (let i = 0; i < 65536; i++) { const v = hash(i * 1.37) * 255; d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v; d.data[i * 4 + 3] = 255; } x.putImageData(d, 0, 0); return c; });
    const f = Math.floor(t * 18), ox = -Math.floor(hash(f) * 256), oy = -Math.floor(hash(f + 7) * 256);
    g.save(); g.globalAlpha = a; g.globalCompositeOperation = 'overlay'; for (let y = oy; y < H; y += 512) for (let x = ox; x < W; x += 512) g.drawImage(c, x, y, 512, 512); g.restore();
  }

  // ---------- words that land with the voice. list: [[word, time], ...], broken into lines by '/' ----------
  function said(list, x, y, size, t, o = {}) {
    const lines = [[]]; list.forEach(w => w[0] === '/' ? lines.push([]) : lines[lines.length - 1].push(w));
    lines.forEach((ln, k) => {
      const st = o.styles?.[k] ? { ...o, ...o.styles[k] } : o, z = fit(ln.map(w => w[0]).join(' '), st.size || size, o.max || 940, st);
      const sp = (measure('a a', z, st) - measure('aa', z, st)) * (o.sp ?? 1), ws = ln.map(w => measure(w[0], z, st)), tot = ws.reduce((a, b) => a + b, 0) + sp * (ln.length - 1);
      let cx = o.a === 'left' ? x : x - tot / 2; const yy = y + k * size * (o.lh ?? 1.08);
      ln.forEach((w, i) => { const q = o.cut ? (t >= w[1] ? 1 : 0) : spring(t - w[1] + 0.05, 2.6, 12); if (q > 0) at(cx + ws[i] / 2, yy, { s: q }, () => text(w[0], 0, 0, z, { ...st, a: 'center' })); cx += ws[i] + sp; });
    });
  }

  // ---------- glowing type, drawn once per word and then moved around ----------
  // kind 'neon' (tube script) or 'chrome' (metal letters)
  function glow(s, size, o = {}) {
    const key = ['glow', s, size, JSON.stringify(o)].join('|');
    return once(key, () => {
      const f = o.f || (o.kind === 'chrome' ? 'Titan' : 'Dafoe'), pad = size * 0.75, w = measure(s, size, { f, w: 400, ls: o.ls }) + pad * 2, h = size * 2.5, c = mk(w, h), x = c.getContext('2d'), by = h * 0.6;
      x.font = `400 ${size}px ${f}`; x.letterSpacing = `${(o.ls ?? 0) * size}px`; x.lineJoin = 'round'; x.textBaseline = 'alphabetic';
      if (o.kind === 'chrome') {
        x.save(); x.shadowColor = o.glow || '#FF2FA8'; x.shadowBlur = size * 0.28; x.strokeStyle = o.glow || '#FF2FA8'; x.lineWidth = size * 0.16; x.strokeText(s, pad, by); x.strokeText(s, pad, by); x.restore();
        x.strokeStyle = '#1A0637'; x.lineWidth = size * 0.13; x.strokeText(s, pad, by + size * 0.035); x.strokeStyle = '#FFFFFF'; x.lineWidth = size * 0.055; x.strokeText(s, pad, by);
        const q = x.createLinearGradient(0, by - size * 0.74, 0, by + size * 0.02), P = o.metal || ['#2B57C9', '#A9D8FF', '#FFFFFF', '#2A0F4F', '#B2348F', '#FFB45E', '#FFF3C9'];
        [0, 0.34, 0.5, 0.53, 0.68, 0.88, 1].forEach((k, i) => q.addColorStop(k, P[i])); x.fillStyle = q; x.fillText(s, pad, by);
      } else {
        const col = o.c || '#FF4FB4'; x.save(); x.shadowColor = col; x.strokeStyle = col; x.lineWidth = size * 0.055; [0.5, 0.26, 0.12].forEach(b => { x.shadowBlur = size * b; x.strokeText(s, pad, by); }); x.restore();
        x.strokeStyle = col; x.lineWidth = size * 0.05; x.strokeText(s, pad, by); x.fillStyle = o.core || '#FFF2FA'; x.fillText(s, pad, by);
      }
      c.pad = pad; c.by = by; c.tw = w - pad * 2; return c;
    });
  }
  // draw it with its baseline middle on 0,0 of the current transform. k = part written so far, from the left
  function glowDraw(c, k = 1) { if (k <= 0) return; const w = c.pad + (c.tw + c.pad) * Math.min(1, k); g.drawImage(c, 0, 0, w, c.height, -c.width / 2, -c.by, w, c.height); }

  // ---------- light ----------
  function beam(x, y, a, len, w, c, al = 0.5) {   // a stage light: a cone from x,y along angle a
    g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = al; g.translate(x, y); g.rotate(a); const q = g.createLinearGradient(0, 0, 0, len); q.addColorStop(0, c); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q;
    g.beginPath(); g.moveTo(-w * 0.07, 0); g.lineTo(w * 0.07, 0); g.lineTo(w / 2, len); g.lineTo(-w / 2, len); g.closePath(); g.fill(); g.restore();
  }
  function glowBall(x, y, r, c, al = 1) { if (c === '#fff') c = '#FFFFFF'; const s = once('ball' + c, () => { const k = mk(256, 256), z = k.getContext('2d'), q = z.createRadialGradient(128, 128, 0, 128, 128, 128); q.addColorStop(0, c); q.addColorStop(0.35, c + '66'); q.addColorStop(1, c + '00'); z.fillStyle = q; z.fillRect(0, 0, 256, 256); return k; }); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = al; g.drawImage(s, x - r, y - r, r * 2, r * 2); g.restore(); }
  function flare(x, y, r, c = '#FFFFFF', al = 1, rot = 0.3) {   // the star filter
    if (r < 2) return; glowBall(x, y, r * 0.6, c, al); g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = al; g.translate(x, y); g.rotate(rot);
    for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 4); const L = i % 2 ? r : r * 0.55, q = g.createLinearGradient(-L, 0, L, 0); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(0.5, '#fff'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(-L, 0); g.lineTo(0, -r * 0.022); g.lineTo(L, 0); g.lineTo(0, r * 0.022); g.closePath(); g.fill(); } g.restore();
  }
  function fog(t, y, c, al = 0.6, n = 9, speed = 40) {
    const s = once('fog' + c, () => { const k = mk(420, 260), z = k.getContext('2d'); for (let i = 0; i < 26; i++) { const x = 70 + hash(i) * 280, yy = 80 + hash(i + 40) * 100, r = 40 + hash(i + 80) * 50, q = z.createRadialGradient(x, yy, 0, x, yy, r); q.addColorStop(0, c + '26'); q.addColorStop(1, c + '00'); z.fillStyle = q; z.fillRect(0, 0, 420, 260); } return k; });
    g.save(); g.globalAlpha = al; for (let i = 0; i < n; i++) { const w = 900 + hash(i) * 500, x = ((hash(i + 3) * 2400 + t * speed * (0.5 + hash(i + 5)) * (i % 2 ? 1 : -1)) % 2400 + 2400) % 2400 - 700; g.drawImage(s, x - w / 2 + 100, y - 190 + hash(i + 9) * 220 + Math.sin(t * 0.6 + i) * 20, w, w * 0.5); } g.restore();
  }

  // ---------- limbs and a face for an ad ----------
  // a rubber-hose limb through three points, with an outline
  function hose(p, w, c = '#17101F', o) { g.beginPath(); g.moveTo(p[0][0], p[0][1]); g.quadraticCurveTo(p[1][0], p[1][1], p[2][0], p[2][1]); if (o) stroke(o, w + 12); stroke(c, w); }
  function glove(x, y, r, s = 1, flip = 1) {
    at(x, y, { r, sx: flip * s, sy: s }, () => { const shape = () => { g.beginPath(); g.roundRect(-34, -30, 68, 62, 28); g.roundRect(14, -44, 25, 54, 12); g.roundRect(-10, -56, 25, 54, 12); g.roundRect(-35, -46, 25, 50, 12); g.roundRect(-58, -12, 44, 24, 12); }; shape(); stroke('#17101F', 14); shape(); fill('#FFFFFF'); g.beginPath(); g.moveTo(-8, -26); g.lineTo(-8, -8); g.moveTo(15, -26); g.lineTo(15, -8); stroke('#17101F', 5); });
  }
  // o: lid 0 open..1 shut, look [x,y] -1..1, mouth 0..1, mood -1 sad..1 happy, bags 0..1, brow
  function face(w, o = {}) {
    const u = w / 400, lids = Array.isArray(o.lid) ? o.lid : [o.lid ?? 0, o.lid ?? 0], lk = o.look || [0, 0], mood = o.mood ?? 0, INK = '#17101F';
    [-1, 1].forEach(d => {
      const x = d * 74 * u, r = 62 * u, lid = clamp01(lids[d > 0 ? 1 : 0]);
      if (o.bags) { g.beginPath(); g.ellipse(x, 46 * u, 56 * u, 40 * u, 0, 0, Math.PI); fill('#8C7391'); g.beginPath(); g.ellipse(x, 44 * u, 60 * u, 48 * u * o.bags, 0, 0.12, Math.PI - 0.12); stroke('#5C4762', 7 * u); }
      circle(x, 0, r); fill('#FFFFFF'); stroke(INK, 10 * u);
      g.save(); circle(x, 0, r - 5 * u); g.clip(); circle(x + lk[0] * 24 * u, lk[1] * 24 * u + (o.bags ? 8 * u : 0), 27 * u); fill(INK); circle(x + lk[0] * 24 * u - 9 * u, lk[1] * 24 * u - 9 * u + (o.bags ? 8 * u : 0), 8 * u); fill('#FFFFFF');
      if (lid > 0) { g.beginPath(); g.rect(x - r, -r, r * 2, r * 2 * lid); fill(o.skin || '#D9B79A'); g.beginPath(); g.moveTo(x - r, -r + r * 2 * lid); g.lineTo(x + r, -r + r * 2 * lid + d * mood * 8 * u); stroke(INK, 10 * u); } g.restore();
      circle(x, 0, r); stroke(INK, 10 * u);
      const by = -86 * u - (o.brow ?? 0) * 26 * u, tilt = -mood * 16 * u; g.beginPath(); g.moveTo(x - 40 * u, by + d * -tilt * -1); g.quadraticCurveTo(x, by - 12 * u, x + 40 * u, by - d * -tilt * -1); stroke(INK, 15 * u);
    });
    const m = clamp01(o.mouth ?? 0), my = 122 * u, mw = (58 + mood * 14) * u;
    if (m < 0.08) { g.beginPath(); g.moveTo(-mw, my - mood * 14 * u); g.quadraticCurveTo(0, my + mood * 36 * u, mw, my - mood * 14 * u); stroke('#FFFFFF', 22 * u); stroke(INK, 12 * u); }
    else { const op = 16 * u + 56 * u * m; g.beginPath(); g.moveTo(-mw, my - mood * 10 * u); g.quadraticCurveTo(0, my - 10 * u - mood * 8 * u + (mood < 0 ? -18 * u : 0), mw, my - mood * 10 * u); g.quadraticCurveTo(mw * 0.7, my + op, 0, my + op); g.quadraticCurveTo(-mw * 0.7, my + op, -mw, my - mood * 10 * u); g.closePath(); stroke('#FFFFFF', 20 * u); fill('#5A1030'); g.save(); g.clip(); g.beginPath(); g.ellipse(0, my + op * 0.95, mw * 0.6, op * 0.5, 0, 0, TAU); fill('#FF6B81'); g.restore(); stroke(INK, 11 * u); }
  }
  // an old, sun-faded, creased copy of a picture
  function worn(im, w, h) {
    const c = mk(w, h), x = c.getContext('2d'); x.filter = 'saturate(.42) contrast(.82) brightness(1.1) sepia(.28)'; A.drawCover(x, im, 0, 0, w, h); x.filter = 'none';
    x.globalCompositeOperation = 'soft-light'; x.fillStyle = 'rgba(255,214,150,.55)'; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over';
    x.lineWidth = 2; for (let i = 0; i < 9; i++) { let a = hash(i + 1) * w, b = hash(i + 21) * h; const an = hash(i + 41) * TAU; for (const [dx, col] of [[0, 'rgba(255,255,255,.55)'], [2.5, 'rgba(60,40,30,.28)']]) { x.strokeStyle = col; x.beginPath(); x.moveTo(a + dx, b + dx); let p = a, q = b; for (let k = 0; k < 7; k++) { p += Math.cos(an + (hash(i * 9 + k) - 0.5)) * w * 0.09; q += Math.sin(an + (hash(i * 9 + k) - 0.5)) * w * 0.09; x.lineTo(p + dx, q + dx); } x.stroke(); } }
    [[0, h], [w, 0]].forEach(([a, b], i) => { const d = i ? 58 : 74; x.fillStyle = '#E9DCC4'; x.beginPath(); x.moveTo(a + (i ? -d : d), b); x.lineTo(a, b + (i ? d : -d)); x.lineTo(a + (i ? -d : d) * 0.94, b + (i ? d : -d) * 0.94); x.closePath(); x.fill(); x.strokeStyle = 'rgba(60,40,30,.35)'; x.stroke(); });
    return c;
  }
  const mouthAt = (list, t) => { for (const [a, b] of list) if (t >= a && t < b) return 0.25 + 0.75 * Math.abs(Math.sin(t * 12.5)) * (0.6 + 0.4 * Math.sin(t * 5.1)); return 0; };
  return { ...T, mk, once, photo, grad, scrim, vignette, grain, said, glow, glowDraw, beam, glowBall, flare, fog, hose, glove, face, worn, mouthAt };
})();
