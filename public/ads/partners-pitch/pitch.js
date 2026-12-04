// AdRender partners / agencies pitch (Dec 2026). Hard colour slabs, solid motion only (no fades), voice-over + small captions.
// Scene times follow the voice-over (public/ads/audio/partners-pitch.mp3, voice "Trevor").
(function () {
  const A = AD, { PHONE, W, H, prog, bezier, ctx: g, begin, IMG, drawCover, words } = A;
  const BLUE = '#1f5fd6', VIOLET = '#7340d4', ORANGE = '#e8650f', INK = '#1b1a18', CREAM = '#fbfaf7', LIME = '#c8f04a', MUTED = '#6b665e';
  const SIG = bezier(0.2, 0, 0, 1), POP = bezier(0.34, 1.35, 0.64, 1);
  // voice line starts (seconds) — set from the voice take
  const T = window.PP_TIMES || { s0: 0, ten: 2.89, s1: 7.72, rates: 10.61, s2: 15.02, s3: 20.72, team: 22.55, hundreds: 24.95, track: 27.83, s4: 30.76, deal: 32.15, aff: 33.67, s5: 35.42, end: 38.5 };
  const TOTAL = T.end + 2.2;
  const SC = [T.s0, T.s1, T.s2, T.s3, T.s4, T.s5, TOTAL];
  const CAPTIONS = window.PP_CAPTIONS || [
    [0.0, 2.44, 'Your clients need new ads every week.'],
    [2.89, 7.11, 'Ten clients can mean 100 new ads, or more, every single week.'],
    [7.72, 10.11, 'Designing each one by hand doesn’t scale.'],
    [10.61, 14.43, 'At agency rates, that’s $100 or more, per ad.'],
    [15.02, 20.31, 'AdRender starts from real ads that already work, and rebuilds them for each client’s brand.'],
    [20.72, 24.59, 'One brand per client. Your whole team in one workspace.'],
    [24.95, 27.42, 'Hundreds of image and video ads at a time.'],
    [27.83, 30.19, 'And you can track the brands your clients compete with.'],
    [30.76, 34.91, 'Use it in-house. Build a partner deal with us. Or earn as an affiliate.'],
    [35.42, 38.6, 'Let’s talk at adrender.app/partners'],
  ];
  const scene = t => { let i = 0; while (i < SC.length - 2 && t >= SC[i + 1]) i++; return i; };
  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const font = (w, s, fam = 'Inter') => `${w} ${s}px ${fam}`;
  function text(str, x, y, o = {}) {
    g.save(); g.font = font(o.w || 600, o.s || 40, o.f || 'Inter'); g.letterSpacing = `${(o.tr ?? -0.02) * (o.s || 40)}px`;
    g.fillStyle = o.c || INK; g.textAlign = o.al || 'left'; g.fillText(str, x, y); g.restore();
  }
  const mono = (str, x, y, s, c = MUTED, al = 'left') => text(str, x, y, { w: 500, s, f: 'Mono', c, tr: 0.02, al });
  const slide = (str, x, y, s, t, a, o = {}) => words(g, Object.assign({ text: str, x, y, size: s, weight: 400, font: 'Newsreader', t, in: a, solid: true, color: '#fff', align: 'left', track: -0.03 }, o));
  const fill = c => { g.fillStyle = c; g.fillRect(0, 0, W, H); };
  function popAt(t, a, dur, cx, cy, draw) { const k = POP(prog(t, a, a + dur)); if (k <= 0) return; g.save(); g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy); draw(); g.restore(); }
  function card(im, x, y, w, h, r = 18) { g.save(); g.shadowColor = 'rgba(0,0,0,0.28)'; g.shadowBlur = 30; g.shadowOffsetY = 12; rr(x, y, w, h, r); g.fillStyle = '#fff'; g.fill(); g.restore(); drawCover(g, im, x, y, w, h, r); }
  const ADS = ['ad-01', 'ad-02', 'ad-03', 'ad-04', 'ad-05', 'ad-06', 'ad-07', 'ad-08', 'ad-09', 'ad-10', 'ad-11', 'ad-12', 'ad-13', 'vad-01', 'vad-02', 'vad-03', 'vad-04', 'vad-05'];
  const L = PHONE ? { x: 90, big: 150, mid: 96 } : { x: 140, big: 150, mid: 92 };
  const CLIENTS = ['Trail Co.', 'Glow Lab', 'Brewhouse', 'Kinetic', 'Nest & Oak', 'Pawsome', 'Lumen', 'Saltline', 'Verde', 'Mono Studio'];
  const CC = [BLUE, VIOLET, ORANGE, '#1f7a45', '#c23b6b', '#0e8a8a', '#7a5c1f', '#3d4bd6', '#b0452a', '#55606e'];

  function s0(t) {   // every client, every week
    fill(BLUE);
    const ty = PHONE ? 300 : 230;
    slide('Every client.', L.x, ty, L.big * (PHONE ? 0.8 : 0.8), t, 0.1);
    slide('Every week.', L.x, ty + L.big * 0.84, L.big * 0.8, t, 1.0, { color: LIME });
    // client rows with ads stacking up
    const rows = PHONE ? 10 : 10, rh = PHONE ? 80 : 64, gx = PHONE ? L.x : 980, gy = PHONE ? 560 : 110, nameW = PHONE ? 260 : 220, cw = PHONE ? 54 : 40, ch = rh - 16;
    let count = 0;
    for (let r = 0; r < rows; r++) {
      const a = T.ten - 0.3 + r * 0.12; if (t < a) continue;
      const y = gy + r * rh;
      popAt(t, a, 0.3, gx + nameW / 2, y + rh / 2, () => { rr(gx, y + 8, nameW - 16, rh - 16, 12); g.fillStyle = '#fff'; g.fill();
        g.beginPath(); g.arc(gx + 30, y + rh / 2, PHONE ? 13 : 10, 0, Math.PI * 2); g.fillStyle = CC[r]; g.fill();
        text(CLIENTS[r], gx + (PHONE ? 54 : 48), y + rh / 2 + (PHONE ? 11 : 8), { s: PHONE ? 30 : 22, w: 600, c: INK, tr: -0.01 }); });
      const n = Math.min(PHONE ? 12 : 14, Math.floor(prog(t, a + 0.3, T.s1 - 0.3) * (PHONE ? 12 : 14) * (0.7 + (r % 3) * 0.15)));
      for (let i = 0; i < n; i++) { const x = gx + nameW + i * (cw + 6); drawCover(g, IMG[ADS[(r * 5 + i) % ADS.length]], x, y + 8, cw, ch, 6); count++; }
    }
    if (t > T.ten) { const cnt = Math.round(count * (100 / ((PHONE ? 12 : 14) * 10 * 0.85))); const bx = L.x, by = PHONE ? 1640 : 900;
      text(`${Math.min(cnt, 120)}${cnt >= 100 ? '+' : ''}`, bx, by, { s: PHONE ? 180 : 170, f: 'Newsreader', w: 400, c: '#fff', tr: -0.03 });
      mono('new ads this week', bx, by + (PHONE ? 60 : 56), PHONE ? 32 : 28, '#dbe6ff'); }
  }

  function s1(t) {   // doesn't scale
    fill(INK);
    slide('By hand,', L.x, PHONE ? 330 : 260, L.big * 0.8, t, T.s1 + 0.05);
    slide('it doesn’t scale.', L.x, (PHONE ? 330 : 260) + L.big * 0.84, L.big * 0.8, t, T.s1 + 0.6, { color: '#a39e98' });
    const y0 = PHONE ? 900 : 640, s = PHONE ? 120 : 120;
    const parts = PHONE
      ? [['100 ads', '#f2f0ec', 0], ['× $100', ORANGE, 0.35], ['= $10,000', LIME, 0.9]]
      : [['100 ads', '#f2f0ec', 0], ['×  $100', ORANGE, 0.35], ['=  $10,000', LIME, 0.9]];
    let x = L.x;
    parts.forEach(([str, c, d], i) => {
      const a = T.rates + d; if (t < a) return;
      const yy = PHONE ? y0 + i * s * 1.05 : y0;
      slide(str, PHONE ? L.x : x, yy, s, t, a, { color: c });
      if (!PHONE) x += A.measure(str + '   ', s, 400, 'Newsreader', false, -0.03);
    });
    if (t > T.rates + 1.4) mono('a week, for one agency at agency rates', L.x, PHONE ? y0 + 3 * s * 1.05 : y0 + 70, PHONE ? 30 : 26, '#a39e98');
  }

  function s2(t) {   // rebuilt for each client
    fill(VIOLET);
    const ty = PHONE ? 290 : 200;
    slide('One winning ad.', L.x, ty, L.mid, t, T.s2 + 0.05);
    slide('Rebuilt for every client.', L.x, ty + L.mid * 1.08, L.mid, t, T.s2 + 1.6, { color: LIME });
    const cw = PHONE ? 300 : 330, gap = PHONE ? 40 : 60;
    const tplX = PHONE ? (W - cw) / 2 : L.x, tplY = PHONE ? 560 : 470;
    popAt(t, T.s2 + 0.3, 0.45, tplX + cw / 2, tplY + cw / 2, () => { card(IMG.tpl, tplX, tplY, cw, cw); mono('A winning ad', tplX, tplY + cw + 44, PHONE ? 28 : 22, '#e6dcfb'); });
    const outs = [['out', 'Trail Co.'], ['ad-02', 'Kinetic'], ['ad-05', 'Saltline']];
    outs.forEach(([k, name], i) => {
      const a = T.s2 + 2.2 + i * 0.35, oh = cw * 1.24;
      const x = PHONE ? 90 + i * ((W - 180 - cw * 0.0) / 3) : tplX + cw + 160 + i * (cw + gap), y = PHONE ? 1080 : tplY - (oh - cw) / 2, w = PHONE ? (W - 180 - 2 * 30) / 3 : cw, h = w * 1.24;
      const xx = PHONE ? 90 + i * (w + 30) : x;
      popAt(t, a, 0.4, xx + w / 2, y + h / 2, () => { card(IMG[k], xx, y, w, h); mono(name, xx, y + h + 42, PHONE ? 26 : 22, '#e6dcfb'); });
    });
    // connector line
    const ak = SIG(prog(t, T.s2 + 1.7, T.s2 + 2.2));
    if (ak > 0 && !PHONE) { const ax = tplX + cw + 24, ay = tplY + cw / 2; g.save(); g.strokeStyle = '#fff'; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax + 110 * ak, ay); g.stroke(); g.restore(); }
  }

  function s3(t) {   // what the team gets
    fill(CREAM);
    slide('Built for agencies.', L.x, PHONE ? 280 : 200, L.mid, t, T.s3 + 0.05, { color: INK });
    const items = [
      { at: T.s3 + 0.2, title: 'One brand per client', sub: 'Logo, colours, products, ad copy', c: BLUE },
      { at: T.team, title: 'Your whole team, one workspace', sub: 'Share brands, ads and tokens', c: VIOLET },
      { at: T.hundreds, title: 'Hundreds of ads at a time', sub: 'Image and video, every size', c: ORANGE },
      { at: T.track, title: 'Track competitor brands', sub: 'See their new ads', c: '#1f7a45' },
    ];
    const cw = PHONE ? W - 180 : 700, ch = PHONE ? 230 : 160, gap = PHONE ? 34 : 26, x0 = L.x, y0 = PHONE ? 420 : 300;
    items.forEach((it, i) => {
      const y = y0 + i * (ch + gap);
      popAt(t, it.at, 0.4, x0 + cw / 2, y + ch / 2, () => {
        rr(x0, y, cw, ch, 24); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(27,26,24,0.08)'; g.stroke();
        rr(x0 + 28, y + ch / 2 - 32, 64, 64, 16); g.fillStyle = it.c; g.fill();
        text(String(i + 1), x0 + 60, y + ch / 2 + 15, { s: 40, f: 'Newsreader', w: 400, c: '#fff', al: 'center' });
        text(it.title, x0 + 120, y + ch / 2 - 4, { s: PHONE ? 42 : 36, w: 600, c: INK, tr: -0.015 });
        text(it.sub, x0 + 120, y + ch / 2 + (PHONE ? 46 : 38), { s: PHONE ? 30 : 24, w: 400, c: MUTED, tr: -0.005 });
      });
    });
    // right side (desktop): ads grid filling when "hundreds"
    if (!PHONE) {
      const cols = 6, rows = 4, w = 130, h = w * 1.24, gp = 12, gx = W - 140 - cols * (w + gp), gy = 280;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const a = T.hundreds + 0.1 + (r * cols + c) * 0.035, k = POP(prog(t, a, a + 0.3)); if (k <= 0) continue;
        const x = gx + c * (w + gp), y = gy + r * (h + gp); g.save(); g.translate(x + w / 2, y + h / 2); g.scale(k, k); g.translate(-x - w / 2, -y - h / 2);
        drawCover(g, IMG[ADS[(r * 7 + c * 3) % ADS.length]], x, y, w, h, 10); g.restore();
      }
    }
  }

  function s4(t) {   // three ways
    fill(ORANGE);
    slide('Three ways to work with us.', L.x, PHONE ? 300 : 220, PHONE ? 80 : L.mid, t, T.s4 + 0.05, { color: INK });
    const ways = [
      { at: T.s4 + 0.3, n: '01', title: 'Use it in-house', sub: 'Pro and Scale plans for agencies' },
      { at: T.deal, n: '02', title: 'Build a partner deal', sub: 'Volume, tokens or pricing, in writing' },
      { at: T.aff, n: '03', title: 'Earn as an affiliate', sub: 'Commission for up to 12 months' },
    ];
    const cw = PHONE ? W - 180 : 520, ch = PHONE ? 330 : 440, gap = 40, x0 = PHONE ? L.x : (W - (3 * cw + 2 * gap)) / 2, y0 = PHONE ? 440 : 340;
    ways.forEach((w, i) => {
      const x = PHONE ? x0 : x0 + i * (cw + gap), y = PHONE ? y0 + i * (ch + 34) : y0;
      popAt(t, w.at, 0.4, x + cw / 2, y + ch / 2, () => {
        rr(x, y, cw, ch, 28); g.fillStyle = CREAM; g.fill();
        mono(w.n, x + 36, y + 64, PHONE ? 30 : 26, MUTED);
        text(w.title, x + 36, y + (PHONE ? 170 : 230), { s: PHONE ? 64 : 54, f: 'Newsreader', w: 400, c: INK, tr: -0.02 });
        text(w.sub, x + 36, y + (PHONE ? 240 : 300), { s: PHONE ? 32 : 26, w: 500, c: '#4a463f', tr: -0.01 });
      });
    });
  }

  function s5(t) {   // end card
    fill(CREAM);
    const cy = PHONE ? 760 : 380;
    popAt(t, T.s5 + 0.05, 0.5, W / 2, cy, () => { const im = IMG.logo; if (!im) return; const h = PHONE ? 220 : 170, w = h * (im.width / im.height || 1.04); g.drawImage(im, W / 2 - w / 2, cy - h / 2, w, h); });
    const s = PHONE ? 110 : 120;
    if (t > T.s5 + 0.35) { const w = A.measure('AdRender for agencies', s, 400, 'Newsreader', false, -0.03); slide('AdRender for agencies', W / 2 - Math.min(w, W - 120) / 2, cy + (PHONE ? 280 : 230), Math.min(s, s * (W - 120) / w), t, T.s5 + 0.35, { color: INK }); }
    popAt(t, T.s5 + 1.0, 0.45, W / 2, cy + (PHONE ? 440 : 370), () => {
      const label = 'adrender.app/partners', ls = PHONE ? 46 : 40, lw = A.measure(label, ls, 600, 'Inter', false, -0.01) + ls * 2, ly = cy + (PHONE ? 440 : 370);
      rr(W / 2 - lw / 2, ly - ls, lw, ls * 2, ls); g.fillStyle = INK; g.fill(); text(label, W / 2, ly + ls * 0.35, { s: ls, w: 600, c: '#fff', al: 'center', tr: -0.01 });
    });
    if (t > T.s5 + 1.6) mono('Free plan, no card needed  ·  No watermarks on any plan', W / 2, cy + (PHONE ? 600 : 500), PHONE ? 26 : 26, MUTED, 'center');
  }

  function captions(t, s) {
    const c = CAPTIONS.find(([a, b]) => t >= a && t < b); if (!c) return;
    const size = PHONE ? 38 : 30, maxW = PHONE ? W - 140 : 1300;
    g.save(); g.font = font(500, size); g.letterSpacing = `${-0.005 * size}px`;
    const out = []; let line = '';
    for (const w of c[2].split(' ')) { const test = line ? line + ' ' + w : w; if (g.measureText(test).width > maxW && line) { out.push(line); line = w; } else line = test; }
    if (line) out.push(line);
    const lh = size * 1.32, bw = Math.max(...out.map(l => g.measureText(l).width)) + size * 1.4, bh = out.length * lh + size * 0.7;
    const by = (PHONE ? H - 150 : H - 70) - bh;
    rr(W / 2 - bw / 2, by, bw, bh, 14); g.fillStyle = [0, 1, 2].includes(s) ? 'rgba(10,10,12,0.72)' : 'rgba(27,26,24,0.88)'; g.fill();
    g.fillStyle = '#fff'; g.textAlign = 'center';
    out.forEach((l, i) => g.fillText(l, W / 2, by + size * 0.35 + lh * (i + 0.78)));
    g.restore();
  }

  const SCENES = [s0, s1, s2, s3, s4, s5];
  function render(t) { begin(g); const s = scene(t); SCENES[s](t); captions(t, s); }
  const assets = { logo: '/brand/icons/icon-color-512.png', tpl: '/showcase/shoe-template.webp', out: '/showcase/shoe-output.webp' };
  ADS.forEach(k => { assets[k] = `/showcase/${k}.webp`; });
  AD.start(TOTAL, render, assets);
})();
