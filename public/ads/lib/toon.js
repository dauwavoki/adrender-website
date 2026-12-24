// Shared kit for the cartoon ads (match-v2, recipe-v2, forecast-v2). Phone only, 1080x1920. Load after core.js.
// Nothing fades: things pop, slide, squash, swing, or are uncovered by a hard edge. Every helper is a pure function of time.
window.TOON = (function () {
  const A = AD, g = A.ctx, W = 1080, H = 1920;
  const { clamp01, lerp, prog, bezier, IMG, drawCover } = A;
  const INK = '#17101F', WHITE = '#FFFFFF', CREAM = '#FFF4E4';
  const TAU = Math.PI * 2;

  // ---------- fonts used only by these ads ----------
  const st = document.createElement('style');
  st.textContent = `@font-face{font-family:Titan;src:url(/ads/fonts/titan-one.woff2) format('woff2')}@font-face{font-family:Dafoe;src:url(/ads/fonts/mr-dafoe.woff2) format('woff2')}`;
  document.head.appendChild(st);

  // ---------- timing ----------
  const OUT = bezier(0.16, 1, 0.3, 1), MOVE = bezier(0.2, 0, 0, 1), IO = bezier(0.65, 0, 0.35, 1), IN = bezier(0.5, 0, 0.9, 0.4), BACK = bezier(0.34, 1.5, 0.64, 1);
  // damped spring from 0 to 1, x = seconds since start
  const spring = (x, f = 2.4, d = 7) => x <= 0 ? 0 : 1 - Math.exp(-d * x) * Math.cos(TAU * f * x * 0.72);
  // a knock that starts at 0, swings and dies out (for shakes, wobbles, squashes)
  const knock = (x, f = 5, d = 7) => x <= 0 ? 0 : Math.exp(-d * x) * Math.sin(TAU * f * x);
  const tw = (t, a, b, from, to, e = MOVE) => lerp(from, to, e(prog(t, a, b)));
  // key frames: [[time, value, ease into it], ...]
  function keys(t, k) {
    if (t <= k[0][0]) return k[0][1];
    for (let i = 1; i < k.length; i++) if (t < k[i][0]) return lerp(k[i - 1][1], k[i][1], (k[i][2] || MOVE)((t - k[i - 1][0]) / (k[i][0] - k[i - 1][0])));
    return k[k.length - 1][1];
  }
  const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const pulse = (t, a, d = 0.2) => Math.sin(Math.PI * clamp01((t - a) / d));

  // ---------- shapes ----------
  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const circle = (x, y, r) => { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); };
  const fill = c => { g.fillStyle = c; g.fill(); };
  const stroke = (c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); };
  const poly = (pts, close = true) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); if (close) g.closePath(); };
  // run fn with a local transform
  function at(x, y, o, fn) {
    g.save(); g.translate(x, y); if (o.r) g.rotate(o.r);
    const s = o.s ?? 1, sx = (o.sx ?? 1) * s, sy = (o.sy ?? 1) * s;
    if (Math.abs(sx) > 0.002 && Math.abs(sy) > 0.002) { g.scale(sx, sy); fn(); }
    g.restore();
  }
  // a picture card with a hard shadow, centred on 0,0
  function card(im, w, h, r = 26, shade = INK, off = 14, edge = 0) {
    if (shade) { rr(-w / 2 + off, -h / 2 + off, w, h, r); fill(shade); }
    if (edge) { rr(-w / 2 - edge, -h / 2 - edge, w + edge * 2, h + edge * 2, r + edge); fill(WHITE); }
    drawCover(g, im, -w / 2, -h / 2, w, h, r);
  }
  const sprite = (im, x, y, w) => { if (im) g.drawImage(im, x - w / 2, y - w * im.height / im.width / 2, w, w * im.height / im.width); };
  function heart(x, y, s, c, r = 0) {
    g.save(); g.translate(x, y); g.rotate(r); g.scale(s / 100, s / 100); g.beginPath(); g.moveTo(0, 42);
    g.bezierCurveTo(-70, -4, -50, -52, -22, -46); g.bezierCurveTo(-8, -44, 0, -32, 0, -24); g.bezierCurveTo(0, -32, 8, -44, 22, -46); g.bezierCurveTo(50, -52, 70, -4, 0, 42); g.closePath(); fill(c); g.restore();
  }
  function star(x, y, r, c, rot = 0, n = 4, inner = 0.34) {
    g.save(); g.translate(x, y); g.rotate(rot); g.beginPath();
    for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, q = i % 2 ? r * inner : r; i ? g.lineTo(Math.cos(a) * q, Math.sin(a) * q) : g.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
    g.closePath(); fill(c); g.restore();
  }
  function bolt(x, y, h, c) {   // the app's lightning mark
    const s = h / 24; g.save(); g.translate(x, y); g.scale(s, s); g.translate(-11.5, -12); poly([[13, 1], [3, 14], [11, 14], [9, 23], [20, 9], [12, 9]]); fill(c); g.restore();
  }
  function rays(x, y, n, r, rot, c, duty = 0.5) {
    g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = c;
    for (let i = 0; i < n; i++) { const a = i / n * TAU, b = a + TAU / n * duty; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * r, Math.sin(a) * r); g.lineTo(Math.cos(b) * r, Math.sin(b) * r); g.closePath(); g.fill(); }
    g.restore();
  }
  // bits thrown out from a point. draw(i, x, y, spin, k)
  function burst(t, t0, n, x, y, speed, life, draw, grav = 900, seed = 1, spread = TAU, dir = 0) {
    const s = t - t0; if (s <= 0 || s >= life) return;
    for (let i = 0; i < n; i++) {
      const a = dir + (i + hash(i + seed) * 0.8) / n * spread - (spread < TAU ? spread / 2 : 0), v = speed * (0.45 + 0.75 * hash(i * 3 + seed)), dr = (1 - Math.exp(-2.6 * s)) / 2.6;
      const k = clamp01(s / life), size = k > 0.7 ? 1 - (k - 0.7) / 0.3 : 1;   // bits shrink away, they never fade
      draw(i, x + Math.cos(a) * v * dr, y + Math.sin(a) * v * dr + grav * s * s * 0.5, (hash(i * 7 + seed) - 0.5) * 9 * s, size * BACK(clamp01(s / 0.12)));
    }
  }
  function ring(x, y, k, r0, r1, c, w = 16) { if (k <= 0 || k >= 1) return; circle(x, y, lerp(r0, r1, OUT(k))); stroke(c, w * (1 - k)); }

  // ---------- text ----------
  const font = (o, size) => `${o.it ? 'italic ' : ''}${o.w || 700} ${size}px ${o.f || 'Inter'}`;
  const track = o => o.ls ?? (o.f === 'Titan' ? 0 : o.f === 'Dafoe' ? 0 : -0.035);
  function measure(s, size, o = {}) { g.save(); g.font = font(o, size); g.letterSpacing = `${track(o) * size}px`; const w = g.measureText(s).width; g.restore(); return w; }
  const fit = (s, size, max, o = {}) => Math.min(size, size * max / measure(s, size, o));
  // o: w weight, f font, c colour, a align, it italic, ls tracking, sc/sw outline, sh hard shadow [dx,dy,colour]
  function text(s, x, y, size, o = {}) {
    g.save(); g.font = font(o, size); g.letterSpacing = `${track(o) * size}px`; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round';
    const w = g.measureText(s).width, x0 = o.a === 'left' ? x : o.a === 'right' ? x - w : x - w / 2;
    if (o.sh) { g.fillStyle = o.sh[2]; g.strokeStyle = o.sh[2]; if (o.sw) { g.lineWidth = o.sw; g.strokeText(s, x0 + o.sh[0], y + o.sh[1]); } g.fillText(s, x0 + o.sh[0], y + o.sh[1]); }
    if (o.sw) { g.lineWidth = o.sw; g.strokeStyle = o.sc || INK; g.strokeText(s, x0, y); }
    g.fillStyle = o.c || INK; g.fillText(s, x0, y); g.restore(); return w;
  }
  // words pop up one after another from their own baseline, with a small swing
  function pop(s, x, y, size, t, t0, o = {}) {
    const parts = s.split(' '), sp = (measure('a a', size, o) - measure('aa', size, o)) * 1.12, ws = parts.map(p => measure(p, size, o)), tot = ws.reduce((a, b) => a + b, 0) + sp * (parts.length - 1);
    let cx = o.a === 'left' ? x : x - tot / 2;
    parts.forEach((p, i) => {
      const k = spring(t - t0 - i * (o.st ?? 0.07), o.fr ?? 2.6, o.d ?? 11.5);
      if (k > 0) at(cx + ws[i] / 2, y, { s: k, r: (1 - k) * (i % 2 ? 0.12 : -0.12) }, () => text(p, 0, 0, size, { ...o, a: 'center' }));
      cx += ws[i] + sp;
    });
    return tot;
  }
  // words slide up from behind a clean edge
  function rise(s, x, y, size, t, t0, o = {}) {
    const parts = s.split(' '), sp = measure('a a', size, o) - measure('aa', size, o), ws = parts.map(p => measure(p, size, o)), tot = ws.reduce((a, b) => a + b, 0) + sp * (parts.length - 1);
    let cx = o.a === 'left' ? x : x - tot / 2; const h = size * 1.4;
    g.save(); g.beginPath(); g.rect(cx - size, y - size * 1.08, tot + size * 2, h); g.clip();
    parts.forEach((p, i) => { const k = MOVE(prog(t, t0 + i * 0.06, t0 + i * 0.06 + 0.42)); if (k > 0) text(p, cx, y + (1 - k) * h, size, { ...o, a: 'left' }); cx += ws[i] + sp; });
    g.restore(); return tot;
  }
  // a label on a solid pill, centred on 0,0
  function pill(s, size, bg, c, o = {}) {
    const w = measure(s, size, { w: 700, ...o }) + size * (o.pad ?? 1.3), h = size * 1.75;
    if (o.shade) { rr(-w / 2 + 8, -h / 2 + 8, w, h, h / 2); fill(o.shade); }
    rr(-w / 2, -h / 2, w, h, o.sq ? size * 0.4 : h / 2); fill(bg); if (o.line) stroke(o.line, o.lw || 6);
    text(s, 0, size * 0.355, size, { w: 700, c, ...o }); return w;
  }

  // ---------- a cartoon pointing hand; the fingertip is at 0,0 ----------
  function hand(x, y, press = 0, r = -0.32, s = 1) {
    at(x, y, { r, s: s * (1 - 0.07 * press) }, () => {
      const shape = () => {
        g.beginPath(); g.moveTo(-34, 30); g.bezierCurveTo(-34, -14, 34, -14, 34, 30); g.lineTo(34, 170);
        g.bezierCurveTo(48, 138, 96, 140, 98, 178); g.bezierCurveTo(112, 152, 156, 160, 156, 196); g.bezierCurveTo(172, 176, 208, 188, 208, 222);
        g.lineTo(204, 330); g.bezierCurveTo(200, 400, 160, 430, 150, 470); g.lineTo(-14, 470); g.bezierCurveTo(-22, 420, -70, 380, -104, 300);
        g.bezierCurveTo(-122, 256, -78, 232, -54, 262); g.lineTo(-34, 290); g.closePath();
      };
      g.save(); g.translate(16, 18); shape(); fill(INK); stroke(INK, 16); g.restore();
      shape(); fill(WHITE); stroke(INK, 11);
      [[98, 180], [156, 200]].forEach(([a, b]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(a - 1, b + 62); stroke(INK, 9); });
      g.beginPath(); g.moveTo(34, 168); g.lineTo(34, 240); stroke(INK, 9);
      rr(-40, 452, 216, 86, 16); fill('#6D5BFF'); stroke(INK, 11); circle(136, 495, 9); fill(WHITE);
    });
  }

  // other brands' ads: two-tone pixel dither, made once
  function dithered(im, on, off, key, w = 300, h = 375, cell = 5) {
    const c = A.mk(w, h, 1), x = c.getContext('2d'); drawCover(x, im, 0, 0, w, h);
    const o = A.mk(w, h, 1), ox = o.getContext('2d'); ox.fillStyle = off; ox.fillRect(0, 0, w, h);
    A.ditherSource(ox, c, { x: 0, y: 0, w, h, cell, on, gain: 1.25, bias: -0.04, key }); return o;
  }
  // YourBrand clips come as frame sheets (9 x 6 frames, 256x320, 12 fps); only the clean stretches without baked-in words are used
  const CLIP = { va4: [0, 50], va5: [0, 46], va3: [0, 12], va1: [0, 10] };
  function clip(key, t, w, h, r) {
    const im = IMG[key]; if (!im) return; const [a, n] = CLIP[key], f = a + Math.floor(Math.max(0, t) * 12) % n, fw = im.width / 9, fh = im.height / 6;
    g.save(); rr(-w / 2, -h / 2, w, h, r); g.clip(); const s = Math.max(w / fw, h / fh);
    g.drawImage(im, (f % 9) * fw, Math.floor(f / 9) * fh, fw, fh, -fw * s / 2, -fh * s / 2, fw * s, fh * s); g.restore();
  }

  // how far a mouth is open while the voice speaks. VO.cuts: [from, to (seconds in the recorded take), when it plays in the ad]
  function talk(vo, t) { for (const [a, b, at] of vo.cuts) if (t >= at && t < at + (b - a) / vo.rate) return 0.3 + 0.7 * Math.abs(Math.sin(t * 13)) * (0.65 + 0.35 * Math.sin(t * 5.3)); return 0; }

  // ---------- end card ----------
  // o: t (seconds into the card), line (tagline), c text colour, accent, sub colour, y shift, shade (button shadow)
  function endCard(o) {
    const t = o.t, y = o.y ?? 0, cx = W / 2;
    const k = spring(t - 0.05, 2.2, 6.5); at(cx, 560 + y, { s: k, r: (1 - k) * -0.7 }, () => A.logo(g, 0, 0, 270));
    rise('AdRender', cx, 850 + y, 158, t, 0.3, { c: o.c, w: 800, ls: -0.05 });
    pop(o.line, cx, 968 + y, fit(o.line, 74, 900, { f: 'Newsreader', it: true, w: 500, ls: -0.02 }), t, 0.55, { c: o.accent, f: 'Newsreader', it: true, w: 500, ls: -0.02, st: 0.06 });
    const bk = spring(t - 0.85, 2.4, 7), tap = 1.75, press = pulse(t, tap, 0.24), beat = 1 + 0.035 * pulse(t, 1.25, 0.2) + 0.03 * Math.max(0, knock(t - tap - 0.2, 2.2, 4));
    at(cx, 1120 + y, { s: bk * beat * (1 - 0.07 * press) }, () => {
      const w = 560, h = 142; rr(-w / 2 + 10, -h / 2 + 12, w, h, 71); fill(o.shade || INK);
      const gr = g.createLinearGradient(-w / 2, 0, w / 2, 0); gr.addColorStop(0, '#3F7DF5'); gr.addColorStop(0.5, '#8E58F0'); gr.addColorStop(1, '#FF7F2E'); rr(-w / 2, -h / 2, w, h, 71); fill(gr);
      text('Start free', 0, 20, 58, { c: WHITE, w: 700 });
    });
    ring(cx + 205, 1130 + y, prog(t, tap + 0.1, tap + 0.55), 30, 165, o.c, 18);
    rise('adrender.app', cx, 1306 + y, 72, t, 1.05, { c: o.c, w: 700 });
    rise('Free to start. No credit card needed.', cx, 1372 + y, 39, t, 1.2, { c: o.sub, w: 500, ls: -0.015 });
    if (t > 1.25 && t < 2.6) { const m = OUT(prog(t, 1.25, tap)), out = IN(prog(t, 2.15, 2.6)); hand(lerp(1080, cx + 205, m) + out * 260, lerp(2000, 1136 + y, m) + out * 900, press, -0.42, 0.86); }
  }
  // a hand of finished ads that fans up from the bottom edge under the end card
  function fan(t, t0, ids, y = 1905, w = 300) {
    const n = ids.length, mid = (n - 1) / 2;
    ids.map((id, i) => [id, i, Math.abs(i - mid)]).sort((a, b) => b[2] - a[2]).forEach(([id, i, d]) => {
      const k = spring(t - t0 - (mid - d) * 0.05, 1.9, 6.5), a = (i - mid) * 0.2 * k; if (k <= 0) return;
      g.save(); g.translate(W / 2, y + 900 + (1 - k) * 700); g.rotate(a + Math.sin(t * 1.5 + i) * 0.006); g.translate(0, -900 - Math.sin(t * 1.8 + i * 0.8) * 6); card(IMG[id], w, w * 1.243, 22, 'rgba(23,16,31,.9)', 9, 9); g.restore();
    });
  }

  // ---------- assets all three use ----------
  const pad = n => String(n).padStart(2, '0');
  const BASE = { tpl: '/showcase/shoe-template.webp', out: '/showcase/shoe-output.webp', shoe: '/ads/assets/cut-shoe.webp', vest: '/ads/assets/cut-vest.webp', shield: '/ads/assets/cut-shield.webp', logo: '/brand/logo/adrender-logo-1024.png',
    va4: '/ads/assets/vt/va-04.webp', va5: '/ads/assets/vt/va-05.webp', va3: '/ads/assets/vt/va-03.webp' };
  for (let i = 1; i <= 13; i++) BASE['a' + i] = `/showcase/ad-${pad(i)}.webp`;
  const TPLS = {}; for (let i = 1; i <= 13; i++) TPLS['t' + i] = `/showcase/tpl-${pad(i)}.webp`;

  function start(total, render, extra, build) {
    let built = false;
    window.ready = Promise.all(['60px Titan', '60px Dafoe', '800 60px Inter', '900 60px Inter', '500 60px Inter', 'italic 500 60px Newsreader'].map(f => document.fonts.load(f).catch(() => {}))).then(() => {
      A.start(total, t => { if (!built) { built = true; if (build) build(); } A.begin(); render(t); }, { ...BASE, ...extra });
      return window.ready;
    });
  }
  return { A, g, W, H, TAU, INK, WHITE, CREAM, IMG, clamp01, lerp, prog, drawCover, OUT, MOVE, IO, IN, BACK, spring, knock, tw, keys, hash, pulse, rr, circle, fill, stroke, poly, at, card, sprite, heart, star, bolt, rays, burst, ring, measure, fit, text, pop, rise, pill, hand, dithered, clip, talk, endCard, fan, TPLS, start };
})();
