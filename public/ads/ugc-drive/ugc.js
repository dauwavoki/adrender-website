// AdRender UGC "reaction" ad: UGC reaction, driving intro (phone only, 1080x1920). A sunset driving intro (drawn, game-trailer feel; no game artwork,
// logos or fonts), then the Vice heist reaction. Lettering: Titan One + Mr Dafoe (both SIL Open Font License, files in /ads/fonts).
// Voice: ElevenLabs "Joe – Cool Presenter" (one take, eleven_v4, flow EqHfAWWCyOTtTwvuAqNS), starts at 6.2s. Built by /home/claude/ugc2/make_drive.py from shared parts.
const A = AD, { W, H, clamp01, lerp, prog, bezier, ctx, begin, IMG, drawCover, words, measure, dissolve } = A;
const PHONE = true;
const SIG = bezier(0.2, 0, 0, 1), POP = bezier(0.34, 1.6, 0.64, 1), INOUT = bezier(0.65, 0, 0.35, 1);
const g = ctx;
const INK = '#0E0E14', WHITE = '#FFFFFF', YEL = '#FFE14D', GRAD = ['#4F8DF7', '#9B6BF2', '#FF8A3D'];


const INTRO = 6.2;
// ---- voice timing: start of each spoken line (seconds) ----
const T = [6.2, 10.28, 12.2, 16.76, 18.84, 21.98, 22.68, 27.56, 30.92, 33.16, 36.52];
const VOICE_END = 41.0, TOTAL = 43.2;
const WHAT_AT = 2.32;   // the reaction moment inside line 9 (seconds after T[9])
const LOGO_AT = 11.08, BOOM_AT = 22.04;
const K = {"hook": 8.36, "n100": 13.48, "already": 15.56, "use": 18.04, "brand": 19.32, "product": 20.28, "render": 21.2, "logo": 24.84, "product2": 25.72, "colors": 26.68, "done": 30.12, "video": 30.92, "under": 34.12, "free": 38.52, "url": 39.56};   // when key words are said
const WORDS = [["Alright,", 6.543], ["listen", 6.76], ["up.", 7.08], ["This", 7.64], ["is", 7.96], ["the", 8.2], ["cleanest", 8.36], ["job", 8.84], ["in", 9.12], ["advertising.", 9.24], ["The", 10.28], ["crew?", 10.36], ["AdRender.", 11.08], ["First,", 12.2], ["we", 12.76], ["case", 12.96], ["over", 13.16], ["100", 13.48], ["million", 13.72], ["real", 14.6], ["ads", 14.92], ["that", 15.24], ["are", 15.4], ["already", 15.56], ["working…", 15.96], ["pick", 16.76], ["the", 16.92], ["target…", 17.2], ["tap", 17.84], ["Use.", 18.04], ["Load", 18.84], ["in", 19.08], ["your", 19.16], ["brand,", 19.32], ["your", 19.96], ["product…", 20.28], ["hit", 20.92], ["Render…", 21.2], ["and", 21.76], ["BOOM.", 22.04], ["Clean", 23.36], ["getaway.", 23.64], ["Your", 24.6], ["logo,", 24.84], ["your", 25.48], ["product,", 25.72], ["your", 26.48], ["colors.", 26.68], ["Need", 27.56], ["a", 27.747], ["face", 27.8], ["for", 28.08], ["the", 28.16], ["job?", 28.28], ["Drop", 28.84], ["in", 29.12], ["a", 29.2], ["photo.", 29.32], ["Done.", 30.12], ["Video", 30.92], ["ads?", 31.24], ["We", 31.8], ["got", 31.96], ["those", 32.24], ["too.", 32.52], ["Hundreds", 33.16], ["of", 33.56], ["ads", 33.8], ["in", 34.0], ["under", 34.12], ["10", 34.44], ["minutes.", 34.76], ["Not", 35.48], ["bad,", 35.72], ["right?", 36.04], ["Mission", 37.16], ["complete.", 37.56], ["Free", 38.52], ["to", 38.72], ["start.", 38.84], ["adrender.app.", 39.56]];
// mouth openness, 30 values per second, from the loudness of the voice take (silent through the intro)
const ENV = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.37,0.79,1,1,1,0.92,0.62,0.25,0.04,0,0,0,0,0,0.01,0.15,0.52,0.88,1,0.95,0.84,0.79,0.87,0.91,0.89,0.86,0.59,0.18,0.01,0,0,0,0,0,0,0,0,0,0,0,0.05,0.14,0.24,0.5,0.86,1,0.83,0.6,0.6,0.65,0.63,0.49,0.2,0.18,0.47,0.54,0.36,0.16,0.24,0.57,0.53,0.16,0.03,0.08,0.08,0.03,0,0.15,0.46,0.65,0.66,0.64,0.6,0.61,0.59,0.53,0.46,0.31,0.13,0.18,0.49,0.83,0.98,1,1,0.79,0.45,0.49,0.66,0.47,0.21,0.2,0.48,0.79,0.65,0.22,0.01,0,0,0,0.02,0.04,0.05,0.03,0,0.01,0.07,0.1,0.04,0,0,0,0,0,0,0,0,0,0,0,0,0,0.1,0.19,0.1,0.01,0.02,0.2,0.61,0.92,1,0.96,0.78,0.56,0.36,0.13,0,0,0,0,0,0,0,0,0,0,0.18,0.62,0.93,0.96,0.81,0.53,0.26,0.26,0.39,0.37,0.2,0.05,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.01,0.27,0.76,1,0.85,0.52,0.34,0.4,0.41,0.25,0.09,0.05,0.02,0,0,0.04,0.21,0.54,0.77,0.58,0.22,0.12,0.31,0.5,0.47,0.49,0.64,0.65,0.58,0.58,0.52,0.3,0.16,0.32,0.49,0.47,0.3,0.13,0.13,0.3,0.45,0.46,0.45,0.53,0.5,0.25,0.07,0.19,0.44,0.49,0.35,0.26,0.32,0.31,0.17,0.2,0.38,0.47,0.46,0.41,0.37,0.37,0.39,0.43,0.44,0.4,0.36,0.41,0.52,0.53,0.45,0.34,0.23,0.14,0.22,0.46,0.62,0.69,0.74,0.62,0.4,0.25,0.36,0.64,0.67,0.53,0.43,0.34,0.21,0.15,0.13,0.1,0.3,0.53,0.55,0.61,0.5,0.18,0.02,0.02,0.12,0.27,0.42,0.57,0.56,0.37,0.39,0.59,0.53,0.39,0.44,0.42,0.25,0.17,0.28,0.44,0.39,0.17,0.02,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.05,0.29,0.43,0.19,0,0.02,0.04,0.05,0.11,0.38,0.8,1,1,0.8,0.44,0.49,0.8,0.68,0.27,0.04,0,0,0,0,0,0,0,0,0,0,0.03,0.31,0.78,0.92,0.65,0.27,0.05,0.06,0.24,0.44,0.47,0.36,0.22,0.08,0,0,0.07,0.24,0.35,0.27,0.12,0.02,0,0,0,0,0,0,0,0,0,0,0,0.08,0.42,0.83,0.96,0.75,0.56,0.66,0.7,0.55,0.37,0.24,0.16,0.08,0.02,0.09,0.41,0.82,0.99,0.95,0.78,0.56,0.42,0.35,0.28,0.23,0.19,0.14,0.06,0.02,0.01,0,0,0.04,0.08,0.04,0,0,0,0.25,0.75,1,1,0.86,0.71,0.86,0.94,0.63,0.19,0,0.09,0.22,0.17,0.05,0.01,0,0,0,0,0,0,0.05,0.36,0.67,0.49,0.12,0.07,0.39,0.82,1,0.89,0.69,0.59,0.67,0.88,0.99,0.88,0.65,0.39,0.12,0,0,0,0,0.02,0.05,0.27,0.75,0.88,0.7,0.67,0.58,0.3,0.09,0.01,0,0,0.21,0.67,0.83,0.74,0.8,0.8,0.72,0.57,0.32,0.11,0.02,0,0.01,0.02,0.01,0,0,0,0,0.02,0.1,0.16,0.07,0,0,0,0,0.01,0.02,0.02,0.01,0,0,0.04,0.21,0.3,0.13,0.2,0.57,0.68,0.59,0.54,0.51,0.44,0.37,0.34,0.32,0.37,0.65,0.93,1,0.88,0.57,0.29,0.15,0.08,0.04,0.01,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.03,0.19,0.55,0.88,0.99,0.94,0.73,0.53,0.62,0.83,0.91,0.82,0.53,0.39,0.61,0.78,0.73,0.6,0.42,0.28,0.16,0.05,0,0,0.01,0.05,0.14,0.33,0.62,0.83,0.85,0.65,0.24,0.01,0.12,0.5,0.87,0.99,0.94,0.73,0.56,0.7,0.69,0.35,0.07,0.04,0.07,0.04,0,0,0,0,0,0.02,0.09,0.2,0.34,0.48,0.64,0.74,0.58,0.22,0.04,0.04,0.14,0.4,0.54,0.3,0.06,0,0,0,0,0,0.05,0.15,0.21,0.13,0.04,0,0,0,0,0,0,0,0,0,0,0.02,0.16,0.45,0.71,0.74,0.61,0.38,0.12,0.02,0.27,0.7,0.82,0.63,0.45,0.31,0.13,0.13,0.28,0.33,0.39,0.38,0.21,0.3,0.64,0.76,0.61,0.48,0.39,0.27,0.13,0.03,0,0,0,0,0,0,0,0,0,0.13,0.45,0.74,0.85,0.66,0.26,0.28,0.57,0.59,0.52,0.37,0.13,0.11,0.41,0.7,0.71,0.61,0.53,0.45,0.28,0.08,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.12,0.49,0.87,0.88,0.54,0.18,0.03,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.14,0.46,0.78,0.95,1,0.96,0.83,0.68,0.64,0.74,0.83,0.79,0.66,0.48,0.27,0.12,0.17,0.31,0.3,0.16,0.04,0,0,0,0,0,0,0.2,0.49,0.39,0.15,0.32,0.77,0.93,0.7,0.34,0.08,0.17,0.49,0.68,0.68,0.6,0.52,0.34,0.13,0.13,0.41,0.67,0.56,0.42,0.32,0.12,0.01,0,0,0,0,0,0,0,0,0,0,0,0,0.01,0.07,0.2,0.49,0.84,0.9,0.7,0.51,0.4,0.4,0.38,0.26,0.27,0.44,0.48,0.26,0.21,0.48,0.7,0.78,0.83,0.8,0.66,0.4,0.22,0.2,0.14,0.09,0.19,0.26,0.2,0.15,0.21,0.32,0.33,0.31,0.31,0.19,0.04,0.03,0.1,0.13,0.05,0.02,0.15,0.35,0.44,0.41,0.39,0.4,0.4,0.35,0.22,0.06,0,0,0,0,0.03,0.14,0.23,0.23,0.15,0.06,0.01,0,0,0,0,0,0,0,0.25,0.7,0.82,0.66,0.4,0.12,0.08,0.41,0.83,0.97,0.94,0.97,0.87,0.53,0.2,0.07,0.15,0.35,0.61,0.88,0.9,0.64,0.3,0.07,0,0,0,0,0,0,0,0,0.03,0.13,0.16,0.06,0,0,0,0,0,0.01,0.01,0,0,0,0,0,0.05,0.21,0.37,0.58,0.87,0.95,0.91,0.92,0.89,0.88,0.81,0.59,0.43,0.27,0.35,0.7,0.78,0.57,0.26,0.08,0.15,0.37,0.54,0.36,0.09,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.09,0.37,0.76,0.96,0.79,0.57,0.62,0.67,0.65,0.5,0.44,0.77,0.97,0.94,0.89,0.66,0.26,0.03,0,0,0,0,0,0,0,0,0,0,0,0.16,0.57,0.91,1,0.89,0.56,0.22,0.23,0.55,0.71,0.52,0.28,0.24,0.42,0.53,0.43,0.24,0.07,0,0.15,0.47,0.71,0.83,0.77,0.4,0.08,0.02,0.21,0.42,0.31,0.08,0,0,0,0,0,0,0,0,0,0,0];
const C = { bg: [0, 0, 0, 0, 0, '#FF4FA0', '#5B2A86', '#19B5B0', '#FF8A3D', '#2B1055'], b1: '#FFE66D', b2: '#22D3EE', s1: '#FFE66D', s2: '#22D3EE', s3: '#FF4FA0', cap: '#FF7AC2' };
const S = { hook: 'THE JOB', working: 'ALREADY WORKING', tap: 'THE TARGET', brand: 'YOUR BRAND', product: 'YOUR PRODUCT', render: 'HIT RENDER', boom: 'BOOM', logo: 'YOUR LOGO', product2: 'YOUR PRODUCT', colors: 'YOUR COLORS', done: 'DONE', video: 'VIDEO ADS TOO', hundreds: 'HUNDREDS OF ADS', under: 'UNDER 10 MIN', what: 'NOT BAD', free: 'FREE TO START' };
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

// GS = the girl's style, set by each ad: colours, bangs ('spiky' | 'blunt'), extra ('star' | 'buns')
let GS = { hair: '#5C3FB0', hair2: '#8F6BEA', hairD: '#3B2780', skin: '#FFE4D4', skin2: '#F4C3AE', ln: '#33203F', hood: '#FF6FA5', hood2: '#E24E88', iris: ['#3A1E7A', '#7B4FE0', '#C9A8FF'], pupil: '#1C0E3A', bangs: 'spiky', extra: 'star', blush: '#FFB0C2' };
function eye(x, y, flip, st) {
  const open = 1 - st.blink, wide = 1 + st.wide * 0.22, ew = 50 * wide, eh = 62 * wide * Math.max(open, 0.04);
  g.save(); g.translate(x, y); if (flip) g.scale(-1, 1);
  if (open < 0.2) {   // closed: a happy curve
    g.strokeStyle = GS.ln; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(-44, 6); g.quadraticCurveTo(0, -18, 44, 6); g.stroke(); g.restore(); return;
  }
  g.beginPath(); g.ellipse(0, 4, ew, eh, 0, 0, Math.PI * 2); g.fillStyle = WHITE; g.fill();
  g.save(); g.beginPath(); g.ellipse(0, 4, ew, eh, 0, 0, Math.PI * 2); g.clip();
  const lx = st.look * 12, ir = g.createLinearGradient(0, -eh, 0, eh); ir.addColorStop(0, GS.iris[0]); ir.addColorStop(0.55, GS.iris[1]); ir.addColorStop(1, GS.iris[2]);
  g.beginPath(); g.ellipse(lx, 10, 38 * wide, eh * 0.92, 0, 0, Math.PI * 2); g.fillStyle = ir; g.fill();
  g.beginPath(); g.ellipse(lx, 14, 17 * wide, eh * 0.44, 0, 0, Math.PI * 2); g.fillStyle = GS.pupil; g.fill();
  g.fillStyle = WHITE; g.beginPath(); g.arc(lx - 14, -eh * 0.3, 13, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(lx + 16, eh * 0.32, 6, 0, Math.PI * 2); g.fill();
  g.restore();
  // upper lashes (thick) with a flick at the outer corner, small lower lash
  g.strokeStyle = GS.ln; g.lineCap = 'round'; g.lineWidth = 11; g.beginPath(); g.ellipse(0, 4, ew + 2, eh + 2, 0, Math.PI * 1.08, Math.PI * 1.95); g.stroke();
  g.lineWidth = 8; g.beginPath(); g.moveTo(ew * 0.92, -eh * 0.42); g.lineTo(ew + 18, -eh * 0.62); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.ellipse(0, 4, ew, eh, 0, Math.PI * 0.25, Math.PI * 0.6); g.stroke();
  g.restore();
}
function girl(cx, cy, s, st) {
  g.save(); g.translate(cx, cy); g.rotate(st.tilt || 0); g.scale(s, s);
  if (GS.extra === 'buns') {   // two small space buns high on the head, with ribbons
    for (const sx of [-1, 1]) { g.fillStyle = GS.hairD; g.beginPath(); g.ellipse(sx * 128, -292, 70, 62, 0, 0, Math.PI * 2); g.fill();
      g.strokeStyle = GS.hair2; g.lineWidth = 8; g.beginPath(); g.arc(sx * 128, -292, 42, Math.PI * 1.05, Math.PI * 1.75); g.stroke();
      g.fillStyle = '#FF7DA8'; g.save(); g.translate(sx * 120, -240); g.beginPath(); g.moveTo(0, 0); g.lineTo(-30, -16); g.lineTo(-30, 16); g.closePath(); g.moveTo(0, 0); g.lineTo(30, -16); g.lineTo(30, 16); g.closePath(); g.fill(); g.restore(); } }
  // back hair
  g.beginPath(); g.moveTo(-250, -140); g.bezierCurveTo(-345, 120, -320, 430, -250, 600); g.lineTo(250, 600); g.bezierCurveTo(320, 430, 345, 120, 250, -140);
  g.bezierCurveTo(225, -370, -225, -370, -250, -140); g.fillStyle = GS.hairD; g.fill();
  // hoodie
  g.beginPath(); g.moveTo(-470, 1100); g.bezierCurveTo(-470, 560, -290, 450, -120, 420); g.lineTo(120, 420); g.bezierCurveTo(290, 450, 470, 560, 470, 1100); g.closePath(); g.fillStyle = GS.hood; g.fill();
  g.beginPath(); g.moveTo(-150, 425); g.quadraticCurveTo(0, 560, 150, 425); g.lineWidth = 26; g.strokeStyle = GS.hood2; g.stroke();
  g.strokeStyle = WHITE; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(-55, 500); g.lineTo(-62, 650); g.moveTo(55, 500); g.lineTo(62, 650); g.stroke();
  // neck
  g.fillStyle = GS.skin2; g.fillRect(-62, 210, 124, 230);
  // arm reaching out to the phone (the camera), bottom right
  g.lineCap = 'round'; g.strokeStyle = GS.hood2; g.lineWidth = 190; g.beginPath(); g.moveTo(330, 640); g.quadraticCurveTo(470, 860, 640, 1250); g.stroke();
  g.strokeStyle = GS.hood; g.lineWidth = 170; g.stroke();
  // ears
  g.fillStyle = GS.skin2; g.beginPath(); g.ellipse(-205, 20, 30, 48, 0, 0, Math.PI * 2); g.ellipse(205, 20, 30, 48, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = YEL; g.beginPath(); g.arc(-210, 78, 11, 0, Math.PI * 2); g.arc(210, 78, 11, 0, Math.PI * 2); g.fill();
  // face
  g.beginPath(); g.moveTo(-205, -130); g.bezierCurveTo(-215, 70, -150, 205, -42, 266); g.quadraticCurveTo(0, 290, 42, 266); g.bezierCurveTo(150, 205, 215, 70, 205, -130);
  g.bezierCurveTo(205, -310, -205, -310, -205, -130); g.fillStyle = GS.skin; g.fill();
  // blush
  g.fillStyle = GS.blush; g.beginPath(); g.ellipse(-122, 100, 48, 20, 0, 0, Math.PI * 2); g.ellipse(122, 100, 48, 20, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#FF8FA9'; g.lineWidth = 4; for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(sx * 122 - 22 + i * 18, 108); g.lineTo(sx * 122 - 14 + i * 18, 92); g.stroke(); }
  // eyes + brows
  eye(-96, 18, false, st); eye(96, 18, true, st);
  g.strokeStyle = GS.hairD; g.lineWidth = 9; g.lineCap = 'round';
  const bu = st.brow * 26;
  g.beginPath(); g.moveTo(-150, -72 - bu); g.quadraticCurveTo(-96, -98 - bu * 1.2, -44, -80 - bu); g.stroke();
  g.beginPath(); g.moveTo(150, -72 - bu); g.quadraticCurveTo(96, -98 - bu * 1.2, 44, -80 - bu); g.stroke();
  // nose
  g.strokeStyle = GS.skin2; g.lineWidth = 6; g.beginPath(); g.moveTo(4, 120); g.lineTo(-6, 138); g.stroke();
  // mouth
  const o = st.open;
  if (o > 0.06) {
    const mw = 34 + o * 26 + st.smile * 14, mh = 10 + o * 62;
    g.beginPath(); g.moveTo(-mw, 182); g.quadraticCurveTo(0, 182 + mh * 2.1, mw, 182); g.quadraticCurveTo(0, 182 - 8, -mw, 182); g.fillStyle = '#7A1838'; g.fill();
    g.save(); g.clip(); g.fillStyle = '#FF7C98'; g.beginPath(); g.ellipse(0, 182 + mh * 1.25, mw * 0.7, mh * 0.55, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = WHITE; g.fillRect(-mw, 172, mw * 2, 14); g.restore();
  } else { g.strokeStyle = '#9A2E4E'; g.lineWidth = 7; g.beginPath(); g.moveTo(-30, 182); g.quadraticCurveTo(0, 182 + 18 + st.smile * 12, 30, 182); g.stroke(); }
  // bangs
  if (GS.bangs === 'blunt') {   // straight-cut fringe with a few soft points
    g.beginPath(); g.moveTo(-238, -90); g.lineTo(-215, -30);
    [[-160, -42], [-110, -30], [-55, -44], [0, -32], [55, -44], [110, -30], [160, -42], [215, -30]].forEach(([x, y]) => g.lineTo(x, y));
    g.lineTo(238, -90); g.bezierCurveTo(250, -330, -250, -330, -238, -90); g.fillStyle = GS.hair; g.fill();
  } else {
  g.beginPath(); g.moveTo(-235, -110);
    const tips = [[-205, -20], [-160, -150], [-120, -30], [-70, -170], [-20, -50], [35, -175], [80, -40], [125, -160], [170, -30], [215, -130], [238, -110]];
    tips.forEach(([x, y]) => g.lineTo(x, y));
    g.bezierCurveTo(250, -330, -250, -330, -235, -110); g.fillStyle = GS.hair; g.fill();
  }
  // side locks
  g.beginPath(); g.moveTo(-232, -120); g.quadraticCurveTo(-250, 120, -190, 300); g.quadraticCurveTo(-200, 120, -186, -40); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(232, -120); g.quadraticCurveTo(250, 120, 190, 300); g.quadraticCurveTo(200, 120, 186, -40); g.closePath(); g.fill();
  // shine on the hair and a star clip
  g.strokeStyle = GS.hair2; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.arc(0, -120, 175, Math.PI * 1.18, Math.PI * 1.42); g.stroke(); g.beginPath(); g.arc(0, -120, 175, Math.PI * 1.55, Math.PI * 1.7); g.stroke();
  if (GS.extra === 'star') {  g.save(); g.translate(150, -215); g.rotate(0.3); g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 20 : 46; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fillStyle = YEL; g.fill(); g.lineWidth = 5; g.strokeStyle = GS.ln; g.stroke(); g.restore(); }
  g.restore();
}
// her room
function room(t) {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#FFD6EA'); gr.addColorStop(1, '#FFE8D2'); g.fillStyle = gr; g.fillRect(-60, -60, W + 120, H + 120);
  g.fillStyle = '#BFE6FF'; rr(640, 220, 380, 470, 24); g.fill(); g.strokeStyle = WHITE; g.lineWidth = 18; g.stroke(); g.fillStyle = WHITE; g.fillRect(820, 220, 16, 470); g.fillRect(640, 446, 380, 16);
  g.fillStyle = '#8FE3B5'; rr(60, 300, 220, 300, 18); g.fill(); g.fillStyle = '#FF8A3D'; g.beginPath(); g.arc(170, 420, 60, 0, Math.PI * 2); g.fill(); g.fillStyle = WHITE; g.font = '900 38px Inter'; g.textAlign = 'center'; g.fillText('GO', 170, 545);
  // fairy lights
  g.strokeStyle = '#6B5B7A'; g.lineWidth = 3; g.beginPath(); g.moveTo(-20, 140); g.quadraticCurveTo(540, 300, 1100, 120); g.stroke();
  for (let i = 0; i < 14; i++) { const u = i / 13, x = lerp(-20, 1100, u), y = (1 - u) * (1 - u) * 140 + 2 * (1 - u) * u * 300 + u * u * 120 + 16;
    g.fillStyle = ['#FFE14D', '#FF6FA5', '#7DD3FC', '#A7F3D0'][i % 4]; g.beginPath(); g.arc(x, y, 12 + (Math.sin(t * 3 + i) > 0.6 ? 4 : 0), 0, Math.PI * 2); g.fill(); }
}

// ---------- extra creators and rooms for the UGC ads ----------
// a cool guy in shades, open summer shirt and a gold chain (the "Vice heist" ad)
function guy(cx, cy, s, st) {
  const SK = '#E9B48E', SK2 = '#C98C66', HR = '#2B1E1A', LN2 = '#3A2219', SH = '#2EC4C0', SH2 = '#1E8F9C', TANK = '#F4F1EC';
  g.save(); g.translate(cx, cy); g.rotate(st.tilt || 0); g.scale(s, s);
  // shirt body (open summer shirt over a white tank)
  g.beginPath(); g.moveTo(-500, 1120); g.bezierCurveTo(-500, 560, -320, 450, -140, 420); g.lineTo(140, 420); g.bezierCurveTo(320, 450, 500, 560, 500, 1120); g.closePath(); g.fillStyle = SH; g.fill();
  g.fillStyle = '#FF6FA5'; [[-330, 640], [-260, 860], [-380, 960], [300, 700], [380, 900], [250, 1000]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 34, 0, Math.PI * 2); g.fill(); });
  g.fillStyle = '#FFE14D'; [[-300, 760], [340, 820], [-220, 1020]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 20, 0, Math.PI * 2); g.fill(); });
  g.beginPath(); g.moveTo(-150, 420); g.lineTo(-40, 1120); g.lineTo(40, 1120); g.lineTo(150, 420); g.closePath(); g.fillStyle = TANK; g.fill();
  g.strokeStyle = SH2; g.lineWidth = 14; g.beginPath(); g.moveTo(-150, 420); g.lineTo(-60, 760); g.moveTo(150, 420); g.lineTo(60, 760); g.stroke();
  // neck + gold chain
  g.fillStyle = SK2; g.fillRect(-70, 200, 140, 240);
  g.strokeStyle = '#F2C14E'; g.lineWidth = 10; g.beginPath(); g.moveTo(-80, 410); g.quadraticCurveTo(0, 520, 80, 410); g.stroke();
  // arm out to the phone (the camera), bottom right
  g.lineCap = 'round'; g.strokeStyle = SH2; g.lineWidth = 200; g.beginPath(); g.moveTo(340, 640); g.quadraticCurveTo(480, 860, 650, 1250); g.stroke();
  g.strokeStyle = SH; g.lineWidth = 180; g.stroke();
  // ears
  g.fillStyle = SK2; g.beginPath(); g.ellipse(-212, 30, 32, 50, 0, 0, Math.PI * 2); g.ellipse(212, 30, 32, 50, 0, 0, Math.PI * 2); g.fill();
  // face: squarer jaw
  g.beginPath(); g.moveTo(-210, -140); g.bezierCurveTo(-218, 60, -190, 190, -110, 262); g.quadraticCurveTo(0, 312, 110, 262); g.bezierCurveTo(190, 190, 218, 60, 210, -140);
  g.bezierCurveTo(210, -320, -210, -320, -210, -140); g.fillStyle = SK; g.fill();
  // cel shade on one side and stubble
  g.save(); g.clip(); g.fillStyle = SK2; g.beginPath(); g.moveTo(120, -300); g.lineTo(260, -300); g.lineTo(260, 320); g.lineTo(60, 320); g.quadraticCurveTo(170, 120, 120, -300); g.fill();
  g.fillStyle = 'rgba(70,45,35,0.22)'; g.beginPath(); g.moveTo(-200, 110); g.quadraticCurveTo(-150, 300, 0, 310); g.quadraticCurveTo(150, 300, 200, 110); g.quadraticCurveTo(0, 160, -200, 110); g.fill(); g.restore();
  // short hair with a fade
  g.beginPath(); g.moveTo(-222, -60); g.bezierCurveTo(-240, -250, -140, -350, 0, -352); g.bezierCurveTo(150, -352, 245, -260, 222, -60); g.quadraticCurveTo(210, -150, 160, -190);
  g.quadraticCurveTo(40, -150, -60, -200); g.quadraticCurveTo(-170, -170, -222, -60); g.fillStyle = HR; g.fill();
  g.strokeStyle = '#4A3630'; g.lineWidth = 10; g.lineCap = 'round'; g.beginPath(); g.moveTo(-120, -300); g.quadraticCurveTo(-20, -330, 90, -300); g.stroke();
  // brows (sit above the shades; jump up when surprised)
  const bu = st.brow * 22 + st.wide * 26; g.strokeStyle = HR; g.lineWidth = 16;
  g.beginPath(); g.moveTo(-160, -78 - bu); g.lineTo(-48, -88 - bu * 1.1); g.moveTo(160, -78 - bu); g.lineTo(48, -88 - bu * 1.1); g.stroke();
  // aviator shades: pink-to-cyan lenses, shine moves with the head
  const lens = (x) => { g.beginPath(); g.moveTo(x - 92, -46); g.quadraticCurveTo(x, -64, x + 92, -46); g.quadraticCurveTo(x + 96, 52, x + 10, 70); g.quadraticCurveTo(x - 86, 70, x - 92, -46); g.closePath(); };
  for (const x of [-100, 100]) { lens(x); const gr = g.createLinearGradient(0, -60, 0, 72); gr.addColorStop(0, '#FF4FA0'); gr.addColorStop(1, '#22D3EE'); g.fillStyle = gr; g.fill(); g.lineWidth = 9; g.strokeStyle = '#E8C25A'; g.stroke();
    g.save(); lens(x); g.clip(); g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); const sx = x - 60 + st.look * 30; g.moveTo(sx, -60); g.lineTo(sx + 34, -60); g.lineTo(sx - 20, 80); g.lineTo(sx - 54, 80); g.fill(); g.restore(); }
  g.strokeStyle = '#E8C25A'; g.lineWidth = 9; g.beginPath(); g.moveTo(-8, -40); g.quadraticCurveTo(0, -52, 8, -40); g.moveTo(-192, -40); g.lineTo(-214, -30); g.moveTo(192, -40); g.lineTo(214, -30); g.stroke();
  // nose
  g.strokeStyle = SK2; g.lineWidth = 8; g.beginPath(); g.moveTo(8, 80); g.lineTo(-12, 142); g.lineTo(10, 150); g.stroke();
  // mouth: smirk, opens when talking
  const o = st.open;
  if (o > 0.06) { const mw = 40 + o * 22, mh = 8 + o * 52;
    g.beginPath(); g.moveTo(-mw, 200); g.quadraticCurveTo(0, 200 + mh * 2.1, mw, 196); g.quadraticCurveTo(0, 190, -mw, 200); g.fillStyle = '#5A1A1E'; g.fill();
    g.save(); g.clip(); g.fillStyle = WHITE; g.fillRect(-mw, 190, mw * 2, 14); g.restore(); }
  else { g.strokeStyle = LN2; g.lineWidth = 8; g.beginPath(); g.moveTo(-36, 204); g.quadraticCurveTo(10, 214 + st.smile * 8, 44, 192); g.stroke(); }
  g.restore();
}

// her room for the Asian girl ad: mint and peach, shelf, round lamp, plant, string lights
function roomCozy(t) {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#CFF3E8'); gr.addColorStop(1, '#FFE3D3'); g.fillStyle = gr; g.fillRect(-60, -60, W + 120, H + 120);
  // round lamp glow (solid rings, no fade)
  [['#FFF1C9', 190], ['#FFE6A3', 140], ['#FFD86B', 96]].forEach(([c, r]) => { g.fillStyle = c; g.beginPath(); g.arc(860, 430, r, 0, Math.PI * 2); g.fill(); });
  // shelf with books and a small cactus
  g.fillStyle = '#B98A66'; g.fillRect(40, 560, 330, 18);
  ['#FF7DA8', '#7CC8FF', '#FFD166', '#9B8CFF', '#5ED3A5'].forEach((c, i) => { g.fillStyle = c; g.fillRect(60 + i * 46, 430 - (i % 2) * 24, 36, 130 + (i % 2) * 24); });
  g.fillStyle = '#4FB286'; rr(300, 470, 50, 90, 22); g.fill(); g.fillStyle = '#E07A5F'; g.fillRect(290, 540, 70, 22);
  // string lights
  g.strokeStyle = '#7A6B7F'; g.lineWidth = 3; g.beginPath(); g.moveTo(-20, 170); g.quadraticCurveTo(540, 300, 1100, 150); g.stroke();
  for (let i = 0; i < 14; i++) { const u = i / 13, x = lerp(-20, 1100, u), y = (1 - u) * (1 - u) * 170 + 2 * (1 - u) * u * 300 + u * u * 150 + 16;
    g.fillStyle = ['#FFE14D', '#FF8FB1', '#9AE6FF', '#B8F2D0'][i % 4]; g.beginPath(); g.arc(x, y, 12 + (Math.sin(t * 3 + i) > 0.6 ? 4 : 0), 0, Math.PI * 2); g.fill(); }
}

// sunset balcony for the "Vice heist" ad: banded sun, skyline, sea and palm silhouettes
function palm(x, y, s, flip = 1) {
  g.save(); g.translate(x, y); g.scale(s * flip, s); g.fillStyle = '#3A1A5C'; g.strokeStyle = '#3A1A5C'; g.lineCap = 'round';
  g.lineWidth = 26; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(40, -260, 10, -520); g.stroke();
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.42; g.save(); g.translate(10, -520); g.rotate(a + Math.PI / 2);
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(110, -50, 230, 30); g.quadraticCurveTo(110, -10, 0, 18); g.fill(); g.restore(); }
  g.restore();
}
function roomVice(t) {
  const gr = g.createLinearGradient(0, 0, 0, 1150); gr.addColorStop(0, '#2B1055'); gr.addColorStop(0.5, '#C2367F'); gr.addColorStop(1, '#FF9A62'); g.fillStyle = gr; g.fillRect(-60, -60, W + 120, 1220);
  // banded sun
  g.save(); g.beginPath(); g.arc(540, 820, 300, Math.PI, 0); g.closePath(); g.clip();
  const sg = g.createLinearGradient(0, 520, 0, 820); sg.addColorStop(0, '#FFE66D'); sg.addColorStop(1, '#FF5E9C'); g.fillStyle = sg; g.fillRect(200, 500, 700, 330);
  g.fillStyle = '#E0517F'; for (let i = 0; i < 6; i++) g.fillRect(200, 690 + i * 22, 700, 4 + i * 2.2); g.restore();
  // skyline
  g.fillStyle = '#4A1E6E'; [[0, 760, 90], [100, 700, 70], [180, 740, 60], [760, 690, 80], [850, 740, 70], [930, 660, 90], [1010, 720, 80]].forEach(([x, y, w]) => g.fillRect(x, y, w, 820 - y + 400));
  // sea with light lines
  g.fillStyle = '#5B2A86'; g.fillRect(-60, 820, W + 120, H);
  g.fillStyle = '#FF9AC5'; for (let i = 0; i < 9; i++) { const y = 850 + i * 34, w = 300 - i * 18, x = 540 - w / 2 + Math.sin(t * 1.5 + i) * 20; g.fillRect(x, y, w, 5); }
  palm(70, 1300, 1.25, 1); palm(1030, 1350, 1.4, -1);
  // balcony rail
  g.fillStyle = '#F7E8F3'; g.fillRect(-60, 1400, W + 120, 16); for (let x = 0; x < W; x += 70) g.fillRect(x, 1400, 12, 520);
}

// Vice heist extras: a "MISSION COMPLETE" banner and palm silhouettes on the colour scenes
function viceOverlay(t, li) {
  if (li >= 5 && li <= 8) { palm(-40, H + 120, 1.6, 1); palm(W + 40, H + 160, 1.8, -1); }
  const m = 37.16, k = SIG(prog(t, m - 0.05, m + 0.3)), out = t > m + 1.6 ? 1 : 0;
  if (k > 0 && !out) { const y = 330; g.fillStyle = '#120626'; g.fillRect(-60, y - 120 + (1 - k) * 240, W + 120, 240 * k);
    g.save(); g.beginPath(); g.rect(0, y - 120, W, 240); g.clip(); g.font = '400 84px Titan'; g.textAlign = 'center'; g.lineJoin = 'round';
    g.lineWidth = 16; g.strokeStyle = '#FF4FA0'; g.strokeText('MISSION COMPLETE', 540, y + 40 + (1 - k) * 200); g.fillStyle = '#FFE66D'; g.fillText('MISSION COMPLETE', 540, y + 40 + (1 - k) * 200); g.restore(); }
}

// ---- driving intro (game-trailer feel, drawn here; no game artwork) ----
const SHOT_B = 2.4, SHOT_C = 4.1;
function sunsetSky(hz) {
  const gr = g.createLinearGradient(0, 0, 0, hz); gr.addColorStop(0, '#2B1055'); gr.addColorStop(0.55, '#C2367F'); gr.addColorStop(1, '#FF9A62');
  g.fillStyle = gr; g.fillRect(-80, -80, W + 160, hz + 80);
  g.save(); g.beginPath(); g.arc(540, hz, 330, Math.PI, 0); g.closePath(); g.clip();
  const sg = g.createLinearGradient(0, hz - 330, 0, hz); sg.addColorStop(0, '#FFE66D'); sg.addColorStop(1, '#FF5E9C'); g.fillStyle = sg; g.fillRect(150, hz - 340, 780, 340);
  g.fillStyle = '#E0517F'; for (let i = 0; i < 6; i++) g.fillRect(150, hz - 150 + i * 24, 780, 4 + i * 2.4); g.restore();
  g.fillStyle = '#4A1E6E'; [[0, 70, 90], [100, 120, 60], [170, 80, 50], [800, 110, 70], [880, 60, 80], [970, 130, 110]].forEach(([x, h, w]) => g.fillRect(x, hz - h, w, h + 2));
}
function glowText(text, x, y, size, fam, fill, stroke, sw, blur, glow) {
  g.save(); g.font = `400 ${size}px ${fam}`; g.textAlign = 'center'; g.lineJoin = 'round';
  if (stroke) { g.lineWidth = sw; g.strokeStyle = stroke; g.strokeText(text, x, y); }
  if (blur) { g.shadowColor = glow; g.shadowBlur = blur; }
  g.fillStyle = fill; g.fillText(text, x, y); g.restore();
}
function gradText(text, x, y, size, rot, k) {   // heavy rounded title with a sunset fill and a thick black outline
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.font = `400 ${size}px Titan`; g.textAlign = 'center'; g.lineJoin = 'round';
  g.lineWidth = size * 0.2; g.strokeStyle = '#0B0614'; g.strokeText(text, 0, 0);
  const gr = g.createLinearGradient(0, -size * 0.8, 0, size * 0.1); gr.addColorStop(0, '#FFF2A8'); gr.addColorStop(0.45, '#FFB04A'); gr.addColorStop(1, '#FF4FA0');
  g.fillStyle = gr; g.fillText(text, 0, 0); g.restore();
}
function carRear(cx, cy, s, t, tilt) {
  g.save(); g.translate(cx, cy + Math.sin(t * 23) * 3); g.rotate(tilt); g.scale(s, s);
  g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(0, 150, 330, 40, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#121018'; [-230, 230].forEach(x => g.fillRect(x - 50, 70, 100, 90));
  // two heads in the open-top car
  [[-95, '#1B1424', 0], [95, '#3A2A1E', 1]].forEach(([x, c, b]) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, -150, 58, 66, 0, 0, Math.PI * 2); g.fill(); if (b) { g.beginPath(); g.arc(x + 10, -218, 30, 0, Math.PI * 2); g.fill(); } });
  g.fillStyle = 'rgba(180,240,255,.35)'; g.beginPath(); g.moveTo(-250, -60); g.lineTo(-210, -150); g.lineTo(210, -150); g.lineTo(250, -60); g.fill();
  g.fillStyle = '#FF4FA0'; g.beginPath(); g.roundRect(-320, -70, 640, 190, 46); g.fill();
  g.fillStyle = '#22D3EE'; g.fillRect(-320, -8, 640, 18);
  g.fillStyle = '#C42A78'; g.beginPath(); g.roundRect(-300, 70, 600, 40, 14); g.fill();
  g.save(); g.shadowColor = '#FF2A3D'; g.shadowBlur = 40; g.fillStyle = '#FF3346'; [-1, 1].forEach(sx => { g.beginPath(); g.roundRect(sx * 230 - 55, -40, 110, 34, 12); g.fill(); }); g.restore();
  g.fillStyle = '#F7F3E8'; g.beginPath(); g.roundRect(-80, 30, 160, 52, 8); g.fill();
  g.font = '400 34px Titan'; g.textAlign = 'center'; g.fillStyle = '#2B1055'; g.fillText('ADRNDR', 0, 70);
  g.restore();
}
function carSide(cx, cy, t) {
  g.save(); g.translate(cx, cy + Math.sin(t * 30) * 2);
  // driver: the creator, shades on
  g.save(); g.beginPath(); g.rect(-400, -600, 800, 560); g.clip(); guy(-30, -170, 0.42, {}); g.restore();
  g.fillStyle = 'rgba(180,240,255,.4)'; g.beginPath(); g.moveTo(-60, -40); g.lineTo(10, -170); g.lineTo(30, -170); g.lineTo(-20, -40); g.fill();
  g.fillStyle = '#FF4FA0'; g.beginPath(); g.moveTo(-430, -40); g.lineTo(380, -40); g.quadraticCurveTo(460, -36, 470, 40); g.lineTo(470, 90); g.lineTo(-450, 90); g.quadraticCurveTo(-470, 20, -430, -40); g.fill();
  g.fillStyle = '#22D3EE'; g.fillRect(-440, 10, 900, 16);
  [-270, 290].forEach(x => { g.fillStyle = '#121018'; g.beginPath(); g.arc(x, 95, 82, 0, Math.PI * 2); g.fill(); g.fillStyle = '#D9D4E8'; g.beginPath(); g.arc(x, 95, 44, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#6B6680'; g.lineWidth = 8; for (let i = 0; i < 5; i++) { const a = -t * 40 + i * 1.2566; g.beginPath(); g.moveTo(x, 95); g.lineTo(x + Math.cos(a) * 42, 95 + Math.sin(a) * 42); g.stroke(); } });
  g.restore();
}
function intro(t) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#2B1055'; g.fillRect(0, 0, W, H); g.restore();
  if (t < SHOT_B || t >= SHOT_C) {
    // behind the car, road running to the sun
    const hz = 900, sp = t < SHOT_C ? 1.6 : 1.6 * Math.max(0, 1 - (t - SHOT_C) / 0.5);
    const d = t < SHOT_C ? t * 1.6 : SHOT_C * 1.6 + 0.4 * (1 - Math.pow(Math.max(0, 1 - (t - SHOT_C) / 0.5), 2));
    sunsetSky(hz); g.fillStyle = '#5B2A86'; g.fillRect(-80, hz, W + 160, H);
    g.fillStyle = '#FF9AC5'; for (let i = 0; i < 5; i++) g.fillRect(540 - 260 + i * 30, hz + 14 + i * 14, 520 - i * 60, 4);
    g.fillStyle = '#2A2236'; g.beginPath(); g.moveTo(520, hz); g.lineTo(560, hz); g.lineTo(1500, H); g.lineTo(-420, H); g.fill();
    const P = z => [hz + (H - hz) * z * z, z];   // depth 0..1 -> screen y
    g.fillStyle = '#FFE66D'; for (let i = 0; i < 9; i++) { const z0 = ((d + i / 9) % 1), z1 = Math.min(1, z0 + 0.045);
      const [y0] = P(z0), [y1] = P(z1), w0 = 4 + 30 * z0 * z0, w1 = 4 + 30 * z1 * z1; g.beginPath(); g.moveTo(540 - w0, y0); g.lineTo(540 + w0, y0); g.lineTo(540 + w1, y1); g.lineTo(540 - w1, y1); g.fill(); }
    const palms = []; for (let i = 0; i < 6; i++) { const z = (d * 0.8 + i / 6) % 1; palms.push(z); }
    palms.sort((a, b) => a - b).forEach(z => { const [y] = P(z), off = 60 + 1300 * z * z, sc = 0.08 + 1.5 * z * z; palm(540 - off, y, sc, 1); palm(540 + off, y, sc, -1); });
    if (t >= SHOT_C) {   // skid smoke
      const e = Math.min(t - SHOT_C, 1.2); g.fillStyle = 'rgba(255,240,250,.32)'; for (let i = 0; i < 6; i++) { const sx = i < 3 ? -1 : 1, j = i % 3, r = 28 + e * 55 + j * 8; g.beginPath(); g.arc(540 + sx * (230 + j * 40 + e * 60), 1700 - e * 90 - j * 22, r, 0, Math.PI * 2); g.fill(); }
    }
    carRear(540, 1560, t < SHOT_C ? 1 : 1.05, t * (sp > 0.1 ? 1 : 0), t >= SHOT_C ? -0.09 * Math.min(1, (t - SHOT_C) / 0.25) : Math.sin(t * 2.2) * 0.02);
    if (t < SHOT_B && t > 0.35) { const k = POP(prog(t, 0.35, 0.75)); g.save(); g.translate(540, 330); g.scale(k, k);
      glowText('AdRender presents', 0, 0, 120, 'Dafoe', '#FFD1EC', null, 0, 34, '#FF4FA0'); g.restore(); }
    if (t >= SHOT_C) {   // title card
      const k = POP(prog(t, SHOT_C + 0.12, SHOT_C + 0.42)), sh = t < SHOT_C + 0.6 ? Math.sin(t * 90) * 10 * (1 - (t - SHOT_C - 0.12) / 0.5) : 0;
      g.save(); g.translate(sh, 0);
      g.fillStyle = 'rgba(11,6,20,.55)'; g.fillRect(-80, 300, W + 160, 560 * Math.min(1, k));
      if (t > SHOT_C + 0.12) { glowText('AdRender', 540, 470, 150, 'Dafoe', '#FFD1EC', null, 0, 40, '#FF4FA0'); gradText('THE AD JOB', 540, 680, 178, -0.05, k); }
      if (t > SHOT_C + 0.7) { const k2 = POP(prog(t, SHOT_C + 0.7, SHOT_C + 0.95)); g.save(); g.translate(540, 800); g.scale(k2, k2); glowText('A HEIST IN UNDER 10 MINUTES', 0, 0, 44, 'Titan', '#FFFFFF', '#0B0614', 10); g.restore(); }
      g.restore();
    }
  } else {
    // side view at speed
    const e = t - SHOT_B, hz = 1080; sunsetSky(hz); g.fillStyle = '#5B2A86'; g.fillRect(-80, hz, W + 160, 200);
    g.fillStyle = '#FF9AC5'; for (let i = 0; i < 5; i++) g.fillRect(((i * 260 - e * 600) % 1300 + 1300) % 1300 - 200, hz + 30 + i * 30, 240, 5);
    g.fillStyle = '#2A2236'; g.fillRect(-80, 1280, W + 160, 700); g.fillStyle = '#FFE66D'; for (let i = 0; i < 6; i++) g.fillRect(((i * 380 - e * 3200) % 2280 + 2280) % 2280 - 400, 1700, 200, 18);
    for (let i = 0; i < 4; i++) palm(((i * 560 - e * 2600) % 2240 + 2240) % 2240 - 400, 1300, 1.25, 1);
    g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 6; g.lineCap = 'round'; for (let i = 0; i < 9; i++) { const y = 1000 + (i * 97) % 520, x = ((i * 311 - e * 4200) % 1600 + 1600) % 1600 - 200; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 260, y); g.stroke(); }
    carSide(540, 1520, t);
    const k = POP(prog(t, SHOT_B + 0.25, SHOT_B + 0.55)); if (k > 0) { g.save(); g.translate(540, 470); g.rotate(-0.05); g.scale(k, k);
      g.font = '400 120px Titan'; g.textAlign = 'center'; g.lineJoin = 'round'; g.lineWidth = 22; g.strokeStyle = '#0B0614';
      g.strokeText('NO STUDIO.', 0, 0); g.fillStyle = '#FFFFFF'; g.fillText('NO STUDIO.', 0, 0);
      if (t > SHOT_B + 0.8) { const k2 = POP(prog(t, SHOT_B + 0.8, SHOT_B + 1.1)); g.scale(k2, k2); g.strokeText('NO TEAM.', 0, 150); g.fillStyle = '#22D3EE'; g.fillText('NO TEAM.', 0, 150); }
      g.restore(); }
  }
}

const CFG = { char: guy, room: roomVice, overlay: viceOverlay };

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
  g.font = `400 ${size}px Titan`; const w = g.measureText(text).width + size * 0.9, h = size * 1.45;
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
  g.save(); g.translate(W / 2, y); g.scale(k, k); g.font = `400 ${size}px Titan`; g.textAlign = 'left'; g.lineJoin = 'round';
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
    if (t > K.n100) { g.save(); g.translate(310, 640); g.rotate(-0.12); g.scale(POP(prog(t, K.n100, K.n100 + 0.3)), POP(prog(t, K.n100, K.n100 + 0.3))); g.font = '400 86px Titan'; g.textAlign = 'center'; g.fillStyle = INK; g.fillText('100M+', 0, 10); g.font = '900 40px Inter'; g.fillText('REAL ADS', 0, 62); g.restore(); }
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
  if (t < INTRO) { intro(t); return; }
  scene(t);
}
window.TOTAL = TOTAL;
const FONTS2 = Promise.all(['400 40px Titan', '400 40px Dafoe'].map(f => document.fonts.load(f).catch(() => {})));
window.ready = FONTS2.then(() => { A.start(TOTAL, render, assets); return window.ready; });
