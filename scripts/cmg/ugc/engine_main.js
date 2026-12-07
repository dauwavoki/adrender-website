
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
function selfie(t, zoom = 1) {
  const bob = mouth(t) * 10;
  g.save(); g.translate(W / 2, H / 2); g.scale(zoom, zoom); g.translate(-W / 2 + noise(t * 1.3, 1) * 14, -H / 2 + noise(t * 1.1, 2) * 18);
  CFG.room(t); CFG.char(540, 1080 + bob, 1.08, creatorState(t)); g.restore();
}
// face bubble over the app (bottom right)
function bubble(t, k = 1, x = 860, y = 1560, r = 170) {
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
