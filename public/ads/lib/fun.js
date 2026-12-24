// Shared helpers for the "fun" motion ads (match, recipe, forecast). Loaded after core.js.
// Flat cards with hard offset shadows, words that slide up from a clip, pops, cell-by-cell swaps. No fades.
(function () {
  const A = AD, { PHONE, W, H, clamp01, lerp, prog, bezier, ctx: g, IMG, drawCover, words, measure, dissolve } = A;
  const SIG = bezier(0.2, 0, 0, 1), POP = bezier(0.34, 1.45, 0.64, 1), INOUT = bezier(0.65, 0, 0.35, 1), EXIT = bezier(0.3, 0, 1, 1);
  const INK = '#0E0E14', WHITE = '#FFFFFF', GRAD = ['#4F8DF7', '#9B6BF2', '#FF8A3D'];

  // Titan One (SIL OFL) for the playful headlines
  const st = document.createElement('style');
  st.textContent = "@font-face{font-family:Titan;src:url(/ads/fonts/titan-one.woff2) format('woff2')}";
  document.head.appendChild(st);
  const titanReady = document.fonts.load('400 40px Titan').catch(() => {});

  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  function box(x, y, w, h, r, fill, shade, off = 14) {
    if (shade) { rr(x + off, y + off, w, h, r); g.fillStyle = shade; g.fill(); }
    rr(x, y, w, h, r); g.fillStyle = fill; g.fill();
  }
  function pic(im, x, y, w, h, r, shade, off = 14) {
    if (shade) { rr(x + off, y + off, w, h, r); g.fillStyle = shade; g.fill(); }
    drawCover(g, im, x, y, w, h, r);
  }
  function small(text, x, y, size, color, weight = 500, align = 'center', font = 'Inter') {
    g.save(); g.font = `${weight} ${size}px ${font}`; g.textAlign = align; g.fillStyle = color; g.letterSpacing = `${-0.01 * size}px`; g.fillText(text, x, y); g.restore();
  }
  // a headline line made of segments: [['Swipe for'], ['your next ad.', 1]]: second segment is italic serif
  function line(segs, x, y, size, o) {
    const sp = measure(' ', size, 700), parts = segs.map(([t, it]) => ({ t, it, w: it ? measure(t, size * 1.08, 400, 'Newsreader', true, -0.02) : measure(t, size, 700) }));
    const total = parts.reduce((a, p) => a + p.w, 0) + sp * (parts.length - 1);
    let cx = o.align === 'left' ? x : x - total / 2, n = 0;
    parts.forEach(p => {
      words(g, { solid: true, text: p.t, x: cx, y, size: p.it ? size * 1.08 : size, weight: p.it ? 400 : 700, font: p.it ? 'Newsreader' : 'Inter', italic: !!p.it, track: p.it ? -0.02 : -0.04,
        color: p.it ? (o.accent || o.color) : o.color, align: 'left', t: o.t, in: o.in + n * 0.06, out: o.out, stagger: 0.06, dur: 0.42 });
      n += p.t.split(' ').length; cx += p.w + sp;
    });
    return total;
  }
  // Titan One sticker text: thick outline, hard drop, pops in with a small tilt
  function sticker(text, x, y, size, k, o = {}) {
    if (k <= 0) return; g.save(); g.translate(x, y); g.rotate((o.rot || 0) + (1 - Math.min(1, k)) * -0.25); g.scale(k, k);
    g.font = `400 ${size}px Titan`; g.textAlign = 'center'; g.lineJoin = 'round'; g.letterSpacing = `${0.01 * size}px`;
    g.fillStyle = o.shade || INK; g.fillText(text, size * 0.06, size * 0.36 + size * 0.08);
    g.lineWidth = size * 0.16; g.strokeStyle = o.stroke || INK; g.strokeText(text, 0, size * 0.36);
    g.fillStyle = o.color || WHITE; g.fillText(text, 0, size * 0.36); g.restore();
  }
  function bolt(x, y, h, color) {
    const s = h / 24; g.save(); g.translate(x, y - h / 2); g.scale(s, s); g.beginPath();
    g.moveTo(13, 1); g.lineTo(3, 14); g.lineTo(11, 14); g.lineTo(9, 23); g.lineTo(20, 9); g.lineTo(12, 9); g.closePath();
    g.fillStyle = color; g.fill(); g.restore();
  }
  function cursor(x, y, press) {
    g.save(); g.translate(x, y);
    if (PHONE) { const s = 1 - 0.18 * press; g.beginPath(); g.arc(0, 0, 38 * s, 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,0.92)'; g.fill(); g.lineWidth = 6; g.strokeStyle = INK; g.stroke(); }
    else {
      const s = 1.5 * (1 - 0.15 * press); g.scale(s, s);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 34); g.lineTo(9, 26); g.lineTo(16, 41); g.lineTo(22, 38); g.lineTo(15, 24); g.lineTo(27, 24); g.closePath();
      g.fillStyle = WHITE; g.fill(); g.lineWidth = 2.6; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke();
    }
    g.restore();
  }
  function ring(x, y, k, r0, r1, color) {
    if (k <= 0 || k >= 1) return; g.save(); g.beginPath(); g.arc(x, y, lerp(r0, r1, SIG(k)), 0, Math.PI * 2); g.lineWidth = 12 * (1 - k); g.strokeStyle = color; g.stroke(); g.restore();
  }
  // switch image a into image b cell by cell (a and b: images or canvases)
  const swapC = document.createElement('canvas'), swapG = swapC.getContext('2d');
  function swap(a, b, k, x, y, w, h, r, cell = 22, dir = [0.25, 1]) {
    drawCover(g, a, x, y, w, h, r); if (k <= 0) return; if (k >= 1) { drawCover(g, b, x, y, w, h, r); return; }
    const sc = A.SCALE; swapC.width = Math.ceil(w * sc); swapC.height = Math.ceil(h * sc);
    swapG.setTransform(sc, 0, 0, sc, 0, 0); drawCover(swapG, b, 0, 0, w, h, r);
    swapG.globalCompositeOperation = 'destination-in'; swapG.fillStyle = '#000';
    const cols = Math.ceil(w / cell), rows = Math.ceil(h / cell); swapG.beginPath();
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) if (dissolve(k, (i + .5) / cols, (j + .5) / rows, i, j, dir, 0.5)) swapG.rect(i * cell, j * cell, cell + 0.5, cell + 0.5);
    swapG.fill(); swapG.globalCompositeOperation = 'source-over';
    g.drawImage(swapC, x, y, w, h);
  }
  // other brands' ads always show as two-tone pixel dither (no real logos readable)
  function dither(im, on, off, key, w = 320, h = 400, cell = 5) {
    const c = A.mk(w, h, 1), x = c.getContext('2d'); drawCover(x, im, 0, 0, w, h, 0);
    const o = A.mk(w, h, 1), ox = o.getContext('2d'); ox.fillStyle = off; ox.fillRect(0, 0, w, h);
    A.ditherSource(ox, c, { x: 0, y: 0, w, h, cell, on, gain: 1.25, bias: -0.04, key }); return o;
  }
  // scale around a point
  function at(x, y, s, fn, rot = 0) { g.save(); g.translate(x, y); if (rot) g.rotate(rot); g.scale(s, s); fn(); g.restore(); }
  function heart(x, y, s, color) {
    g.save(); g.translate(x, y); g.scale(s / 32, s / 32); g.beginPath();
    g.moveTo(0, 10); g.bezierCurveTo(-28, -8, -14, -30, 0, -14); g.bezierCurveTo(14, -30, 28, -8, 0, 10); g.closePath();
    g.fillStyle = color; g.fill(); g.restore();
  }
  function star(x, y, r, color, k = 1) {   // four-point sparkle
    if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); g.beginPath();
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rad = i % 2 ? r * 0.28 : r; g.lineTo(Math.cos(a) * rad, Math.sin(a) * rad); }
    g.closePath(); g.fillStyle = color; g.fill(); g.restore();
  }

  // colour slab that slides in (hard edge) before a cut. Bottom-up on phone, right-to-left on desktop.
  function slab(t, cut, wipe, bg, shade) {
    const k = INOUT(prog(t, cut - wipe, cut)); if (k <= 0) return;
    if (PHONE) { const h = H * k; g.fillStyle = shade; g.fillRect(0, H - h - 40 * (1 - k), W, h + 40 * (1 - k)); g.fillStyle = bg; g.fillRect(0, H - h, W, h); }
    else { const w = W * k; g.fillStyle = shade; g.fillRect(W - w - 60 * (1 - k), 0, w + 60 * (1 - k), H); g.fillStyle = bg; g.fillRect(W - w, 0, w, H); }
  }

  // the shared end card: logo, wordmark, line, Start free, adrender.app, free line. lt = seconds since the card started.
  function endCard(lt, o = {}) {
    const CX = W / 2, accent = o.accent || '#7C3AED';
    g.fillStyle = o.bg || '#FFF6EA'; g.fillRect(0, 0, W, H);
    const ly = PHONE ? 640 : 260, lh = PHONE ? 300 : 220;
    const k = POP(prog(lt, 0.05, 0.6)), rot = (1 - SIG(prog(lt, 0.05, 0.7))) * -0.5;
    at(CX, ly, k, () => A.logo(g, 0, 0, lh), rot);
    const ws = PHONE ? 150 : 140, wy = ly + lh / 2 + (PHONE ? 210 : 170);
    words(g, { solid: true, text: 'AdRender', x: CX, y: wy, size: ws, weight: 700, track: -0.05, grad: ['#3D6BFF', '#9B4BFF'], t: lt, in: 0.35 });
    const tag = o.tag || [['Remix 100M+ real ads'], ['into your brand.', 1]];
    if (PHONE && o.tagPhone) { line(o.tagPhone[0], CX, wy + 120, 54, { t: lt, in: 0.7, color: INK, accent }); line(o.tagPhone[1], CX, wy + 190, 54, { t: lt, in: 0.85, color: INK, accent }); }
    else line(tag, CX, wy + (PHONE ? 120 : 100), PHONE ? 54 : 50, { t: lt, in: 0.7, color: INK, accent });
    const extra = PHONE && o.tagPhone ? 70 : 0;
    const bw = PHONE ? 480 : 400, bh = PHONE ? 120 : 100, bx = CX - bw / 2, by = wy + (PHONE ? 220 : 175) + extra;
    const bk = POP(prog(lt, 1.1, 1.5));
    if (bk > 0) at(CX, by + bh / 2, bk, () => {
      rr(-bw / 2 + 12, -bh / 2 + 12, bw, bh, bh / 2); g.fillStyle = INK; g.fill();
      const gr = g.createLinearGradient(-bw / 2, 0, bw / 2, 0); GRAD.forEach((c, i) => gr.addColorStop(i / 2, c));
      rr(-bw / 2, -bh / 2, bw, bh, bh / 2); g.fillStyle = gr; g.fill();
      small('Start free', 0, PHONE ? 16 : 14, PHONE ? 46 : 40, WHITE, 700);
    });
    const press = prog(lt, 2.15, 2.22) * (1 - prog(lt, 2.25, 2.4));
    if (lt > 1.6 && lt < 2.9) { const ck = SIG(prog(lt, 1.6, 2.15)); cursor(lerp(CX + bw * 0.9, CX + bw * 0.36, ck), lerp(by + bh * 2.4, by + bh * 0.66, ck), press); }
    ring(CX + bw * 0.36, by + bh * 0.66, prog(lt, 2.2, 2.7), 20, 140, accent);
    line([['adrender.app']], CX, by + bh + (PHONE ? 130 : 105), PHONE ? 60 : 52, { t: lt, in: 1.4, color: INK });
    line([['Free to start. No credit card needed.']], CX, by + bh + (PHONE ? 210 : 165), PHONE ? 36 : 30, { t: lt, in: 1.6, color: '#7A6E62' });
  }

  // start: wait for Titan too, then hand over to core's player
  function start(TOTAL, render, assets, build) {
    let built = false;
    const go = t => { if (!built) { build && build(); built = true; } render(t); };
    window.TOTAL = TOTAL;
    window.renderAt = () => {};
    window.ready = Promise.resolve(titanReady).then(() => { A.start(TOTAL, go, assets); return window.ready; });
  }

  window.FUN = { SIG, POP, INOUT, EXIT, INK, WHITE, GRAD, rr, box, pic, small, line, sticker, bolt, cursor, ring, swap, dither, at, heart, star, slab, endCard, start };
})();
