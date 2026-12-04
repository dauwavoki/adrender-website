// AdRender affiliate pitch (Dec 2026). Hard colour slabs, solid motion only (no fades), voice-over + small captions.
// Scene times follow the voice-over (public/ads/audio/affiliate-pitch-vo.mp3, voice "Trevor", take 2).
(function () {
  const A = AD, { PHONE, W, H, prog, bezier, ctx: g, begin, IMG, drawCover, words } = A;
  const TOTAL = 49.5;
  const BLUE = '#1f5fd6', VIOLET = '#7340d4', ORANGE = '#e8650f', INK = '#1b1a18', CREAM = '#fbfaf7', LIME = '#c8f04a', GREEN = '#1f7a45', MUTED = '#6b665e';
  const SIG = bezier(0.2, 0, 0, 1), POP = bezier(0.34, 1.35, 0.64, 1), EXIT = bezier(0.3, 0, 1, 1);
  // voice line starts (seconds)
  const T = { s0: 0, s1: 3.38, agency: 6.75, s2: 9.11, s3: 13.92, hundreds: 15.35, cents: 16.77, s4: 18.56, you: 20.41, s5: 22.27, split: 25.31, s6: 26.78, choose: 28.0, bigger: 29.38, s7: 32.77, test: 34.88, keep: 35.57, s8: 36.87, s9: 42.64 };
  const SC = [T.s0, T.s1, T.s2, T.s3, T.s4, T.s5, T.s6, T.s7, T.s8, T.s9, TOTAL];
  const CAPTIONS = [
    [0.0, 3.1, 'Brands that run ads need new ones every week.'],
    [3.38, 6.4, 'A designer charges $15 to $60 an ad.'],
    [6.75, 8.7, 'An agency, $100 or more.'],
    [9.11, 13.6, 'AdRender takes real ads that already work, and rebuilds them for your brand.'],
    [13.92, 18.2, 'Image and video. Hundreds at a time. For about 10 cents an ad.'],
    [18.56, 22.0, 'That makes it easy to recommend. And that’s where you come in.'],
    [22.27, 26.5, 'Our affiliate program has something built just for you. It’s called split share.'],
    [26.78, 29.1, 'We give you a pool. You choose the split.'],
    [29.38, 32.5, 'A bigger discount for your customer, or more commission for you.'],
    [32.77, 36.6, 'Make as many offers as you like. Test them. Keep the ones that work.'],
    [36.87, 42.3, 'Your commission is paid every month, for up to 12 months, and it never drops below 20%.'],
    [42.64, 47.6, 'Join the AdRender affiliate program at adrender.app/affiliates'],
  ];
  const scene = t => { let i = 0; while (i < SC.length - 2 && t >= SC[i + 1]) i++; return i; };
  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const font = (w, s, fam = 'Inter', it = false) => `${it ? 'italic ' : ''}${w} ${s}px ${fam}`;
  function text(str, x, y, o = {}) {
    g.save(); g.font = font(o.w || 600, o.s || 40, o.f || 'Inter', o.it); g.letterSpacing = `${(o.tr ?? -0.02) * (o.s || 40)}px`;
    g.fillStyle = o.c || INK; g.textAlign = o.al || 'left'; g.fillText(str, x, y); const m = g.measureText(str).width; g.restore(); return m;
  }
  const mono = (str, x, y, s, c = MUTED, al = 'left') => text(str, x, y, { w: 500, s, f: 'Mono', c, tr: 0.02, al });
  // solid word slide-up (core.js solidWords)
  const slide = (str, x, y, s, t, a, o = {}) => words(g, Object.assign({ text: str, x, y, size: s, weight: 400, font: 'Newsreader', t, in: a, solid: true, color: '#fff', align: 'left', track: -0.03 }, o));
  const fill = c => { g.fillStyle = c; g.fillRect(0, 0, W, H); };
  // pop-in scale around a centre (solid, overshoot)
  function popAt(t, a, dur, cx, cy, draw) { const k = POP(prog(t, a, a + dur)); if (k <= 0) return; g.save(); g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy); draw(); g.restore(); }
  function card(im, x, y, w, h, r = 18) { g.save(); g.shadowColor = 'rgba(0,0,0,0.28)'; g.shadowBlur = 30; g.shadowOffsetY = 12; rr(x, y, w, h, r); g.fillStyle = '#fff'; g.fill(); g.restore(); drawCover(g, im, x, y, w, h, r); }
  const ADS = ['ad-01', 'ad-02', 'ad-03', 'ad-04', 'ad-05', 'ad-06', 'ad-07', 'ad-08', 'ad-09', 'ad-10', 'ad-11', 'ad-12', 'ad-13', 'vad-01', 'vad-02', 'vad-03', 'vad-04', 'vad-05'];
  const L = PHONE ? { x: 90, big: 150, mid: 96, sm: 40 } : { x: 140, big: 150, mid: 92, sm: 34 };

  // ---------- scenes ----------
  function s0(t) {   // new ads, every week
    fill(BLUE);
    // columns of ads scrolling up
    const cols = PHONE ? 4 : 3, cw = PHONE ? 230 : 250, ch = cw * 1.243, gap = 26;
    const x0 = PHONE ? (W - (cols * cw + (cols - 1) * gap)) / 2 : W - cols * (cw + gap) - 60, top = PHONE ? 880 : 0;
    g.save(); g.beginPath(); g.rect(0, top, W, H - top); g.clip();
    for (let c = 0; c < cols; c++) {
      const speed = 120 + c * 35, off = (t * speed + c * 140) % (ch + gap);
      for (let r = -1; r < 6; r++) {
        const y = top + r * (ch + gap) - off + (c % 2 ? 60 : 0), im = IMG[ADS[(c * 5 + r + 20) % ADS.length]];
        const k = POP(prog(t, 0.05 + c * 0.08, 0.5 + c * 0.08)); if (k <= 0) continue;
        g.save(); const cx = x0 + c * (cw + gap) + cw / 2, cy = y + ch / 2; g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy); card(im, x0 + c * (cw + gap), y, cw, ch, 16); g.restore();
      }
    }
    g.restore();
    const y1 = PHONE ? 420 : 460;
    slide('New ads.', L.x, y1, L.big, t, 0.15);
    slide('Every week.', L.x, y1 + L.big * 1.05, L.big, t, 1.4, { color: LIME });
  }

  function s1(t) {   // what each ad costs
    fill(INK);
    const y0 = PHONE ? 330 : 230;
    slide('Paying per ad', L.x, y0, L.mid, t, T.s1 + 0.05);
    slide('adds up fast.', L.x, y0 + L.mid * 1.05, L.mid, t, T.s1 + 0.35, { color: '#a39e98' });
    const rows = [
      { at: T.s1 + 0.5, label: 'Freelance designer', lo: 15, hi: 60, val: '$15–$60', c: '#f6b27e' },
      { at: T.agency + 0.05, label: 'Agency', lo: 100, hi: 250, val: '$100–$250+', c: ORANGE },
    ];
    const bx = L.x, bw = W - L.x * 2, by = PHONE ? 720 : 520, step = PHONE ? 440 : 230, bh = PHONE ? 70 : 56;
    rows.forEach((r, i) => {
      if (t < r.at) return;
      const y = by + i * step, k = SIG(prog(t, r.at, r.at + 0.9));
      text(r.label, bx, y, { s: PHONE ? 44 : 34, c: '#f2f0ec', w: 500, tr: -0.01 });
      const sc = PHONE ? 1 : 0.62, hiW = bw * sc * (r.hi / 260) * k, loW = bw * sc * (r.lo / 260) * k;
      rr(bx, y + 28, Math.max(hiW, 2), bh, bh / 2); g.fillStyle = 'rgba(232,101,15,0.35)'; g.fill();
      rr(bx, y + 28, Math.max(loW, 2), bh, bh / 2); g.fillStyle = r.c; g.fill();
      const vk = POP(prog(t, r.at + 0.5, r.at + 0.85));
      if (vk > 0) { g.save(); const vx = PHONE ? bx : bx + hiW + 30, vy = PHONE ? y + 28 + bh + 90 : y + 28 + bh * 0.78; g.translate(vx, vy); g.scale(vk, vk);
        text(r.val, 0, 0, { s: PHONE ? 84 : 64, f: 'Newsreader', w: 400, c: '#fff', tr: -0.02 }); g.restore();
        if (!PHONE) mono('per static ad', bx + hiW + 30, y + 28 + bh * 0.78 + 40, 22, '#a39e98'); else mono('per static ad', bx, y + 28 + bh + 140, 28, '#a39e98'); }
    });
  }

  function s2(t) {   // real ads, rebuilt for your brand
    fill(VIOLET);
    const ty = PHONE ? 300 : 230;
    slide('Real ads that work.', L.x, ty, L.mid, t, T.s2 + 0.05);
    slide('Rebuilt for your brand.', L.x, ty + L.mid * 1.08, L.mid, t, T.s2 + 2.1, { color: LIME });
    const cw = PHONE ? 430 : 430, ch = cw * 1.24, cy = PHONE ? 700 : 400;
    const lx = PHONE ? 90 : W - 2 * cw - 300, rx = PHONE ? W - 90 - cw : W - cw - 140;
    popAt(t, T.s2 + 0.4, 0.45, lx + cw / 2, cy + ch / 2, () => { card(IMG.tpl, lx, cy, cw, cw, 18); mono('A winning ad', lx, cy + cw + 50, PHONE ? 30 : 24, '#e6dcfb'); });
    // arrow
    const ak = SIG(prog(t, T.s2 + 1.9, T.s2 + 2.4));
    if (ak > 0) { const ax = lx + cw + 30, ay = cy + cw / 2, len = (rx - 30 - ax) * ak; g.save(); g.strokeStyle = '#fff'; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax + len, ay); g.stroke();
      if (ak > 0.95) { g.beginPath(); g.moveTo(ax + len - 26, ay - 22); g.lineTo(ax + len, ay); g.lineTo(ax + len - 26, ay + 22); g.stroke(); } g.restore(); }
    popAt(t, T.s2 + 2.4, 0.5, rx + cw / 2, cy + ch / 2, () => { card(IMG.out, rx, cy - (ch - cw) / 2, cw, ch, 18); mono('Your brand’s version', rx, cy + ch - (ch - cw) / 2 + 50, PHONE ? 30 : 24, '#e6dcfb'); });
  }

  function s3(t) {   // image and video, hundreds at a time, ~10 cents
    fill(LIME);
    const ty = PHONE ? 250 : 200;
    slide('Image and video.', L.x, ty, L.mid, t, T.s3 + 0.05, { color: INK });
    // grid of ads popping from the middle
    const cols = PHONE ? 7 : 14, rows = PHONE ? 9 : 5, cw = PHONE ? 128 : 118, ch = cw * 1.24, gap = 12;
    const gx = (W - (cols * cw + (cols - 1) * gap)) / 2, gy = PHONE ? 470 : 330;
    const mc = (cols - 1) / 2, mr = (rows - 1) / 2;
    let shown = 0;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const d = Math.hypot(c - mc, (r - mr) * 1.2), a = T.hundreds - 0.1 + d * 0.09, k = POP(prog(t, a, a + 0.35)); if (k <= 0) continue; shown++;
      const x = gx + c * (cw + gap), y = gy + r * (ch + gap); g.save(); g.translate(x + cw / 2, y + ch / 2); g.scale(k, k); g.translate(-x - cw / 2, -y - ch / 2);
      drawCover(g, IMG[ADS[(r * 7 + c * 3) % ADS.length]], x, y, cw, ch, 10); g.restore();
    }
    const total = Math.min(240, Math.round(shown * 240 / (cols * rows)));
    if (t > T.hundreds) { const bx = PHONE ? L.x : W - 520, by = PHONE ? 440 : ty - 10; mono(`${total} ads rendering`, bx, by - (PHONE ? 20 : 0), PHONE ? 34 : 28, INK); }
    popAt(t, T.cents, 0.45, W / 2, PHONE ? 1100 : 640, () => {
      const bw = PHONE ? 860 : 900, bh = PHONE ? 300 : 260, x = W / 2 - bw / 2, y = (PHONE ? 1100 : 640) - bh / 2;
      g.save(); g.shadowColor = 'rgba(0,0,0,0.3)'; g.shadowBlur = 40; rr(x, y, bw, bh, 32); g.fillStyle = INK; g.fill(); g.restore();
      text('≈ $0.10', W / 2, y + bh * 0.62, { s: PHONE ? 170 : 150, f: 'Newsreader', w: 400, c: LIME, al: 'center', tr: -0.03 });
      text('per image ad', W / 2, y + bh * 0.88, { s: PHONE ? 38 : 32, c: '#f2f0ec', al: 'center', w: 500, tr: -0.01 });
    });
  }

  function s4(t) {   // easy to recommend, that's where you come in
    fill(CREAM);
    const y = PHONE ? 760 : 470;
    slide('Easy to recommend.', L.x, y, L.big * (PHONE ? 0.72 : 0.9), t, T.s4 + 0.05, { color: INK });
    slide('That’s where', L.x, y + L.big * (PHONE ? 0.95 : 1.05), L.big * (PHONE ? 0.72 : 0.9), t, T.you, { color: MUTED });
    if (t > T.you + 0.25) {
      const s = L.big * (PHONE ? 0.72 : 0.9), wx = L.x + A.measure('That’s where ', s, 400, 'Newsreader', false, -0.03), yy = y + L.big * (PHONE ? 0.95 : 1.05);
      if (PHONE) slide('you come in.', L.x, yy + s * 1.08, s, t, T.you + 0.3, { color: VIOLET, italic: true });
      else slide('you come in.', wx, yy, s, t, T.you + 0.3, { color: VIOLET, italic: true });
    }
    logoMark(PHONE ? W / 2 : W - 200, PHONE ? 300 : 170, PHONE ? 120 : 90, t, T.s4 + 0.2);
  }

  function s5(t) {   // split share
    fill(VIOLET);
    const pk = POP(prog(t, T.s5 + 0.1, T.s5 + 0.45));
    if (pk > 0) { const s = PHONE ? 40 : 32, label = 'AdRender affiliate program', tw = A.measure(label, s, 500, 'Inter', false, -0.01) + s * 1.6, x = L.x, y = PHONE ? 640 : 330;
      g.save(); g.translate(x + tw / 2, y); g.scale(pk, pk); rr(-tw / 2, -s * 0.95, tw, s * 1.9, s * 0.95); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fill(); text(label, 0, s * 0.35, { s, w: 500, c: '#fff', al: 'center', tr: -0.01 }); g.restore(); }
    slide('Something built', L.x, PHONE ? 820 : 500, L.mid, t, T.s5 + 0.6);
    slide('just for you.', L.x, (PHONE ? 820 : 500) + L.mid * 1.05, L.mid, t, T.s5 + 1.4, { color: '#d9ccf7' });
    if (t >= T.split) { // hard switch to the big name
      fill(VIOLET);
      const s = PHONE ? 230 : 300, y = PHONE ? 1000 : 640;
      slide('Split', L.x, y, s, t, T.split, { color: '#fff' });
      slide('share.', L.x, y + s * 0.95, s, t, T.split + 0.15, { color: LIME });
    }
  }

  function s6(t) {   // the slider
    fill(VIOLET);
    const pw = PHONE ? 900 : 1300, ph = PHONE ? 1180 : 740, px = (W - pw) / 2, py = PHONE ? 420 : 170;
    const k = POP(prog(t, T.s6 + 0.05, T.s6 + 0.5)); if (k <= 0) return;
    g.save(); g.translate(W / 2, py + ph / 2); g.scale(k, k); g.translate(-W / 2, -(py + ph / 2));
    g.save(); g.shadowColor = 'rgba(20,10,50,0.4)'; g.shadowBlur = 60; g.shadowOffsetY = 20; rr(px, py, pw, ph, 36); g.fillStyle = CREAM; g.fill(); g.restore();
    const pad = PHONE ? 70 : 80;
    // pool pill
    const pill = 'Pool for this campaign: 70%', ps = PHONE ? 36 : 30, pwid = A.measure(pill, ps, 600, 'Inter', false, -0.01) + ps * 1.4;
    rr(px + pad, py + pad - ps * 0.2, pwid, ps * 1.8, ps * 0.9); g.fillStyle = INK; g.fill(); text(pill, px + pad + ps * 0.7, py + pad + ps * 1.0, { s: ps, c: '#fff', w: 600, tr: -0.01 });
    // discount value follows the voice: middle -> big discount -> big commission -> middle
    const m1 = SIG(prog(t, T.bigger, T.bigger + 0.6)), m2 = SIG(prog(t, T.bigger + 1.55, T.bigger + 2.15)), m3 = SIG(prog(t, T.s7 - 1.0, T.s7 - 0.5));
    let d = 35 + 15 * m1; d = d - 30 * m2; d = d + 15 * m3; d = Math.round(d); const c = 70 - d;
    const ny = py + (PHONE ? 420 : 330), ns = PHONE ? 170 : 150;
    if (t > T.choose - 0.1) {
      text(`${d}%`, px + pad, ny, { s: ns, f: 'Newsreader', w: 400, c: VIOLET, tr: -0.03 });
      text(`${c}%`, px + pw - pad, ny, { s: ns, f: 'Newsreader', w: 400, c: GREEN, al: 'right', tr: -0.03 });
      text('Customer discount', px + pad, ny + (PHONE ? 70 : 56), { s: PHONE ? 38 : 30, w: 600, tr: -0.01 });
      text('Your commission', px + pw - pad, ny + (PHONE ? 70 : 56), { s: PHONE ? 38 : 30, w: 600, al: 'right', tr: -0.01 });
      mono('first month', px + pad, ny + (PHONE ? 120 : 98), PHONE ? 28 : 22);
      mono('monthly, up to 12 months', px + pw - pad, ny + (PHONE ? 120 : 98), PHONE ? 28 : 22, MUTED, 'right');
      const sy = ny + (PHONE ? 260 : 200), sx = px + pad, sw = pw - pad * 2, f = (d - 20) / 30, th = PHONE ? 22 : 18;
      rr(sx, sy, sw, th, th / 2); g.fillStyle = '#e4e0d8'; g.fill();
      rr(sx, sy, Math.max(th, sw * f), th, th / 2); g.fillStyle = VIOLET; g.fill();
      g.beginPath(); g.arc(sx + sw * f, sy + th / 2, th * 1.6, 0, Math.PI * 2); g.fillStyle = '#fff'; g.fill(); g.beginPath(); g.arc(sx + sw * f, sy + th / 2, th * 1.05, 0, Math.PI * 2); g.fillStyle = VIOLET; g.fill();
      mono('More for you', sx, sy + (PHONE ? 90 : 70), PHONE ? 28 : 22); mono('More for your customer', sx + sw, sy + (PHONE ? 90 : 70), PHONE ? 28 : 22, MUTED, 'right');
      if (PHONE) { mono('Discount up to 50%.', sx, sy + 220, 32, INK); mono('Commission never below 20%.', sx, sy + 270, 32, INK); }
      else mono('Discount up to 50%  ·  commission never below 20%', sx, sy + 150, 24, INK);
    }
    g.restore();
  }

  function s7(t) {   // many offers, test, keep
    fill(INK);
    slide('Make your own offers.', L.x, PHONE ? 300 : 210, L.mid, t, T.s7 + 0.05);
    const offers = [{ c: BLUE, n: 'Spring launch', d: 50 }, { c: VIOLET, n: 'Newsletter deal', d: 35 }, { c: ORANGE, n: 'For my followers', d: 20, ink: true }];
    const cw = PHONE ? 820 : 500, ch = PHONE ? 350 : 470, gap = PHONE ? 30 : 40, x0 = PHONE ? (W - cw) / 2 : (W - (3 * cw + 2 * gap)) / 2, y0 = PHONE ? 440 : 330;
    offers.forEach((o, i) => {
      const x = PHONE ? x0 : x0 + i * (cw + gap), y = PHONE ? y0 + i * (ch + gap) : y0, a = T.s7 + 0.5 + i * 0.35;
      const keep = i === 1, dropK = keep ? 0 : EXIT(prog(t, T.keep + 0.25, T.keep + 0.75));
      popAt(t, a, 0.4, x + cw / 2, y + ch / 2, () => {
        g.save(); g.translate(0, dropK * H);
        const col = o.ink ? INK : '#fff'; rr(x, y, cw, ch, 28); g.fillStyle = o.c; g.fill();
        text(o.n, x + 36, y + 70, { s: PHONE ? 38 : 32, w: 600, c: col, tr: -0.01 });
        text(`${o.d}% off`, x + 36, y + (PHONE ? 170 : 210), { s: PHONE ? 100 : 96, f: 'Newsreader', w: 400, c: col, tr: -0.03 });
        text(`${70 - o.d}% for you`, x + 36, y + (PHONE ? 228 : 280), { s: PHONE ? 40 : 34, w: 500, c: col, tr: -0.01 });
        // test results bar
        if (t > T.test) { const k = SIG(prog(t, T.test, T.test + 0.6)), val = [0.45, 0.9, 0.3][i], bw = (cw - 72) * val * k; rr(x + 36, y + ch - (PHONE ? 50 : 90), cw - 72, 16, 8); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fill(); rr(x + 36, y + ch - (PHONE ? 50 : 90), Math.max(16, bw), 16, 8); g.fillStyle = o.ink ? INK : '#fff'; g.fill();
          mono(`${Math.round(val * 48 * k)} sign-ups`, x + 36, y + ch - (PHONE ? 72 : 110), PHONE ? 26 : 22, col); }
        g.restore();
      });
      if (keep) popAt(t, T.keep + 0.1, 0.4, x + cw - 90, y + 60, () => { g.save(); g.translate(x + cw - 90, y + 60); g.rotate(-0.12); rr(-90, -36, 180, 72, 36); g.fillStyle = LIME; g.fill(); text('Keep', 0, 14, { s: 38, w: 700, c: INK, al: 'center' }); g.restore(); });
    });
  }

  function s8(t) {   // paid monthly, never below 20%
    fill(ORANGE);
    slide('Paid every month.', L.x, PHONE ? 330 : 230, L.mid, t, T.s8 + 0.05, { color: INK });
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const cols = PHONE ? 4 : 12, bw = PHONE ? 200 : 128, bh = PHONE ? 150 : 150, gap = PHONE ? 26 : 14, gx = (W - (cols * bw + (cols - 1) * gap)) / 2, gy = PHONE ? 480 : 360;
    months.forEach((m, i) => {
      const a = T.s8 + 0.9 + i * 0.22, x = gx + (i % cols) * (bw + gap), y = gy + Math.floor(i / cols) * (bh + gap);
      popAt(t, a, 0.3, x + bw / 2, y + bh / 2, () => { rr(x, y, bw, bh, 18); g.fillStyle = INK; g.fill(); text(m, x + bw / 2, y + bh * 0.42, { s: PHONE ? 34 : 28, w: 600, c: '#f2f0ec', al: 'center', tr: -0.01 }); text('$', x + bw / 2, y + bh * 0.8, { s: PHONE ? 46 : 40, f: 'Newsreader', w: 400, c: LIME, al: 'center' }); });
    });
    const ny = PHONE ? 1300 : 600, at = 40.1;
    if (t > at) { const s = PHONE ? 250 : 220; slide('20%+', L.x, ny + s * 0.75, s, t, at, { color: INK });
      const sx = L.x + A.measure('20%+ ', s, 400, 'Newsreader', false, -0.03);
      if (PHONE) { slide('Never less.', L.x, ny + s * 0.75 + 110, 80, t, at + 0.3, { color: INK, font: 'Inter', weight: 600 }); }
      else slide('Never less.', sx, ny + s * 0.75 - 20, 80, t, at + 0.3, { color: INK, font: 'Inter', weight: 600 }); }
  }

  function s9(t) {   // end card
    fill(CREAM);
    const cy = PHONE ? 760 : 380;
    logoMark(W / 2, cy, PHONE ? 220 : 170, t, T.s9 + 0.05);
    const s = PHONE ? 110 : 120;
    if (t > T.s9 + 0.35) { const w = A.measure('AdRender affiliates', s, 400, 'Newsreader', false, -0.03); slide('AdRender affiliates', W / 2 - w / 2, cy + (PHONE ? 280 : 230), s, t, T.s9 + 0.35, { color: INK }); }
    popAt(t, T.s9 + 1.0, 0.45, W / 2, cy + (PHONE ? 440 : 370), () => {
      const label = 'adrender.app/affiliates', ls = PHONE ? 46 : 40, lw = A.measure(label, ls, 600, 'Inter', false, -0.01) + ls * 2, ly = cy + (PHONE ? 440 : 370);
      rr(W / 2 - lw / 2, ly - ls, lw, ls * 2, ls); g.fillStyle = INK; g.fill(); text(label, W / 2, ly + ls * 0.35, { s: ls, w: 600, c: '#fff', al: 'center', tr: -0.01 });
    });
    if (t > T.s9 + 1.6) {
      const lines = PHONE ? ['Split share campaigns', 'Commission for up to 12 months', 'Leaderboard prizes'] : ['Split share campaigns  ·  Commission for up to 12 months  ·  Leaderboard prizes'];
      lines.forEach((l, i) => mono(l, W / 2, cy + (PHONE ? 600 : 500) + i * 56, PHONE ? 32 : 26, MUTED, 'center'));
    }
  }

  function logoMark(cx, cy, h, t, a) { popAt(t, a, 0.5, cx, cy, () => { const im = IMG.logo; if (!im) return; const w = h * (im.width / im.height || 1.04); g.drawImage(im, cx - w / 2, cy - h / 2, w, h); }); }

  function captions(t, s) {
    const c = CAPTIONS.find(([a, b]) => t >= a && t < b); if (!c) return;
    const size = PHONE ? 38 : 30, maxW = PHONE ? W - 140 : 1300;
    g.save(); g.font = font(500, size); g.letterSpacing = `${-0.005 * size}px`;
    // wrap
    const out = []; let line = '';
    for (const w of c[2].split(' ')) { const test = line ? line + ' ' + w : w; if (g.measureText(test).width > maxW && line) { out.push(line); line = w; } else line = test; }
    if (line) out.push(line);
    const lh = size * 1.32, bw = Math.max(...out.map(l => g.measureText(l).width)) + size * 1.4, bh = out.length * lh + size * 0.7;
    const by = (PHONE ? H - 150 : H - 70) - bh;
    const dark = [0, 1, 2, 5, 6, 7].includes(s);
    rr(W / 2 - bw / 2, by, bw, bh, 14); g.fillStyle = dark ? 'rgba(10,10,12,0.72)' : 'rgba(27,26,24,0.88)'; g.fill();
    g.fillStyle = '#fff'; g.textAlign = 'center';
    out.forEach((l, i) => g.fillText(l, W / 2, by + size * 0.35 + lh * (i + 0.78)));
    g.restore();
  }

  const SCENES = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9];
  function render(t) { begin(g); const s = scene(t); SCENES[s](t); captions(t, s); }
  const assets = { logo: '/brand/icons/icon-color-512.png', tpl: '/showcase/shoe-template.webp', out: '/showcase/shoe-output.webp' };
  ADS.forEach(k => { assets[k] = `/showcase/${k}.webp`; });
  AD.start(TOTAL, render, assets);
})();
