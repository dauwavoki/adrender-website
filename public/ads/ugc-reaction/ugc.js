// AdRender UGC "reaction" ad (phone only, 1080x1920). A drawn anime girl stands in for the creator (Mark films the real person later):
// she holds the phone up to her face and reacts, then the video jumps into the app's best moments with her face in a bubble.
// Voice: ElevenLabs "Elodie – Bubbly & Upbeat Social Media" (one take, eleven_v4, flow riwGAyizSEoDvU9T4V4R), mixed with sound effects in /ads/audio/ugc-reaction.mp3. Big pop-up captions, punch-in zooms, shakes, hard flashes. No fades.
const A = AD, { W, H, clamp01, lerp, prog, bezier, ctx, begin, IMG, drawCover, words, measure, dissolve } = A;
const PHONE = true;
const SIG = bezier(0.2, 0, 0, 1), POP = bezier(0.34, 1.6, 0.64, 1), INOUT = bezier(0.65, 0, 0.35, 1);
const g = ctx;
const INK = '#0E0E14', WHITE = '#FFFFFF', YEL = '#FFE14D', GRAD = ['#4F8DF7', '#9B6BF2', '#FF8A3D'];

// ---- voice timing: start of each spoken line (seconds) ----
const T = [0, 5.2, 7.52, 12.72, 15.12, 18.42, 19.08, 24.08, 27.47, 29.96, 33.16];
const VOICE_END = 38.24, TOTAL = 40.4;
const WHAT_AT = 2.24;   // "Like… what?" inside line 9 (seconds after T[9])
const LOGO_AT = 6.48, BOOM_AT = 18.48;   // the words "AdRender" and "BOOM"
// every spoken word and when it starts (from the ElevenLabs transcript of the take)
const WORDS = [["Okay,",0.08],["I",0.72],["HAVE",1.04],["to",1.36],["show",1.52],["you",1.68],["the",1.84],["most",2.2],["insane",2.48],["ad",3.28],["tool",3.52],["I've",3.84],["ever",4.24],["used.",4.72],["It's",5.787],["called",6.12],["AdRender.",6.48],["So",7.52],["you",7.84],["scroll",8.0],["through",8.44],["over",8.64],["100",9.04],["million",9.32],["real",10.24],["ads",10.64],["that",10.92],["are",11.04],["already",11.36],["working…",12.0],["find",12.72],["one",12.96],["you",13.12],["love…",13.28],["tap",14.04],["Use.",14.32],["Add",15.12],["your",15.28],["brand,",15.68],["your",16.08],["product…",16.52],["hit",17.16],["Render…",17.36],["and",18.16],["BOOM.",18.48],["That's",19.76],["YOUR",20.08],["ad.",20.48],["Your",21.2],["logo,",21.44],["your",22.08],["product,",22.32],["your",22.96],["colors.",23.2],["Want",24.08],["a",24.2],["real",24.36],["person",24.64],["in",24.88],["it?",25.0],["Just",25.44],["drop",25.64],["in",25.8],["a",25.88],["photo.",26.0],["Done.",26.88],["It",27.646],["even",27.76],["makes",28.16],["VIDEO",28.48],["ads.",29.04],["Hundreds",29.96],["of",30.24],["ads",30.4],["in",30.72],["under",31.0],["10",31.36],["minutes.",31.72],["Like…",32.2],["what?",32.84],["And",34.0],["it's",34.24],["free",34.48],["to",34.72],["start.",34.88],["Go",35.56],["to",35.68],["adrender.app.",35.96],["You're",37.4],["welcome.",37.76]];
const LINES = [
  'Okay, I have to show you the most insane ad tool I\'ve ever used.',
  'It\'s called AdRender.',
  'So you scroll through over 100 million real ads that are already working…',
  'find one you love… tap Use.',
  'Add your brand, your product… hit Render…',
  'and BOOM.',
  'That\'s YOUR ad. Your logo, your product, your colors.',
  'Want a real person in it? Just drop in a photo. Done.',
  'It even makes VIDEO ads.',
  'Hundreds of ads in under 10 minutes. Like… what?',
  'And it\'s free to start. Go to adrender.app. You\'re welcome.',
];
// mouth openness, 30 values per second, from the loudness of the voice take
const ENV = [0.25,0.75,1,0.91,0.62,0.4,0.57,0.88,1,0.88,0.56,0.22,0.05,0,0,0.01,0.08,0.17,0.16,0.06,0.15,0.51,0.82,0.81,0.63,0.48,0.44,0.44,0.38,0.34,0.51,0.83,1,0.99,0.72,0.24,0,0,0.16,0.57,0.89,0.72,0.24,0.06,0.35,0.8,1,1,0.85,0.54,0.4,0.43,0.36,0.17,0.27,0.55,0.47,0.3,0.26,0.23,0.31,0.57,0.79,0.81,0.63,0.3,0.05,0,0,0,0,0.05,0.16,0.25,0.24,0.21,0.22,0.18,0.06,0,0,0,0,0,0.01,0.28,0.74,0.9,0.81,0.78,0.84,0.94,0.85,0.51,0.3,0.29,0.36,0.66,0.93,0.95,0.77,0.52,0.25,0.06,0,0.13,0.51,0.87,0.97,0.98,0.92,0.62,0.32,0.39,0.57,0.57,0.35,0.09,0,0,0,0,0,0.08,0.41,0.83,0.99,1,0.84,0.47,0.26,0.46,0.83,0.89,0.57,0.25,0.08,0.07,0.13,0.15,0.11,0.07,0.03,0.01,0.02,0.03,0.02,0,0,0.06,0.19,0.19,0.06,0,0,0.1,0.32,0.33,0.12,0,0,0,0.02,0.05,0.06,0.06,0.16,0.27,0.17,0.03,0.25,0.72,0.7,0.24,0.01,0,0.01,0.01,0.05,0.22,0.51,0.79,0.95,0.94,0.64,0.24,0.07,0.03,0,0,0.02,0.15,0.4,0.59,0.74,0.85,0.75,0.41,0.11,0.04,0.13,0.27,0.28,0.15,0.05,0.01,0.01,0.02,0.04,0.03,0.01,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.22,0.69,0.92,0.83,0.68,0.44,0.15,0.01,0.04,0.18,0.37,0.36,0.14,0.01,0,0,0,0.02,0.19,0.54,0.84,0.9,0.77,0.48,0.15,0,0.06,0.3,0.55,0.6,0.56,0.47,0.42,0.49,0.4,0.15,0.11,0.29,0.41,0.37,0.26,0.15,0.05,0.01,0.04,0.17,0.38,0.54,0.58,0.5,0.33,0.16,0.09,0.07,0.19,0.41,0.4,0.21,0.19,0.44,0.54,0.37,0.3,0.37,0.35,0.3,0.3,0.3,0.26,0.22,0.17,0.16,0.2,0.19,0.12,0.07,0.06,0.04,0.01,0,0.03,0.2,0.48,0.64,0.68,0.75,0.83,0.84,0.69,0.39,0.24,0.34,0.39,0.34,0.33,0.33,0.26,0.1,0.01,0,0,0.07,0.24,0.27,0.22,0.35,0.49,0.41,0.18,0.03,0,0,0.06,0.2,0.34,0.48,0.59,0.49,0.29,0.37,0.68,0.78,0.59,0.48,0.48,0.45,0.31,0.23,0.44,0.72,0.74,0.45,0.12,0,0.01,0.07,0.15,0.12,0.03,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.03,0.12,0.23,0.26,0.21,0.13,0.09,0.17,0.34,0.42,0.36,0.32,0.36,0.4,0.36,0.33,0.5,0.71,0.72,0.62,0.56,0.54,0.5,0.4,0.23,0.07,0.01,0,0,0,0,0,0,0,0,0,0,0,0.03,0.16,0.3,0.32,0.21,0.06,0,0,0.05,0.2,0.41,0.54,0.5,0.42,0.35,0.18,0.05,0.01,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.11,0.34,0.42,0.28,0.09,0.01,0.06,0.13,0.12,0.04,0,0.02,0.28,0.71,0.91,0.93,0.93,0.94,0.95,0.91,0.81,0.7,0.57,0.42,0.3,0.17,0.05,0,0,0.02,0.08,0.09,0.03,0,0,0,0,0.08,0.35,0.69,0.88,0.8,0.56,0.47,0.67,0.83,0.77,0.52,0.21,0.04,0,0,0,0,0,0,0,0,0,0,0.11,0.34,0.36,0.14,0.01,0,0.02,0.29,0.77,1,0.93,0.71,0.52,0.48,0.59,0.85,0.97,0.91,0.83,0.66,0.37,0.11,0.01,0,0,0,0,0.21,0.62,0.66,0.56,0.81,0.86,0.59,0.42,0.29,0.15,0.08,0.02,0,0,0.04,0.32,0.79,1,1,0.99,0.96,0.92,0.74,0.38,0.11,0.02,0,0,0,0,0,0,0,0.06,0.17,0.23,0.23,0.19,0.11,0.04,0.01,0,0,0,0,0,0,0,0,0.14,0.41,0.52,0.41,0.23,0.06,0,0,0.03,0.15,0.3,0.29,0.19,0.31,0.68,0.94,0.99,0.99,0.99,1,0.98,0.85,0.54,0.27,0.31,0.45,0.48,0.48,0.55,0.59,0.61,0.55,0.35,0.14,0.04,0.01,0,0,0,0,0,0,0,0.02,0.06,0.1,0.34,0.76,0.98,1,0.94,0.73,0.46,0.44,0.65,0.84,0.88,0.79,0.56,0.24,0.18,0.48,0.71,0.75,0.75,0.68,0.55,0.38,0.18,0.04,0.01,0.01,0.08,0.32,0.58,0.75,0.83,0.62,0.2,0.01,0,0.08,0.31,0.57,0.68,0.54,0.36,0.45,0.55,0.43,0.2,0.04,0,0,0,0,0.03,0.07,0.06,0.15,0.37,0.51,0.63,0.65,0.47,0.21,0.04,0,0.03,0.14,0.31,0.34,0.22,0.1,0.03,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.02,0.23,0.64,0.86,0.68,0.47,0.4,0.29,0.21,0.34,0.51,0.61,0.64,0.42,0.11,0.06,0.36,0.76,0.74,0.35,0.07,0.03,0.18,0.32,0.31,0.36,0.45,0.39,0.32,0.4,0.45,0.31,0.12,0.02,0,0,0,0,0,0,0,0.09,0.26,0.26,0.1,0,0,0.25,0.75,0.96,0.76,0.37,0.08,0.17,0.42,0.45,0.43,0.34,0.11,0,0.25,0.73,0.85,0.62,0.53,0.62,0.59,0.38,0.17,0.05,0.01,0,0,0,0,0,0,0,0,0,0,0,0.17,0.55,0.73,0.61,0.47,0.45,0.47,0.35,0.19,0.08,0.02,0,0,0,0,0,0,0,0,0,0,0.14,0.53,0.89,0.78,0.31,0.03,0,0,0.16,0.53,0.82,0.78,0.44,0.35,0.58,0.59,0.38,0.28,0.38,0.61,0.68,0.49,0.19,0.03,0,0.07,0.22,0.26,0.19,0.12,0.06,0.17,0.45,0.74,0.88,0.89,0.95,1,1,1,1,1,0.96,0.77,0.47,0.36,0.46,0.44,0.36,0.31,0.22,0.13,0.07,0.02,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.03,0.14,0.28,0.5,0.79,0.92,0.75,0.45,0.33,0.51,0.84,0.83,0.43,0.2,0.48,0.72,0.47,0.24,0.36,0.46,0.48,0.48,0.51,0.58,0.52,0.28,0.06,0.05,0.2,0.31,0.25,0.09,0.05,0.18,0.33,0.3,0.16,0.23,0.56,0.66,0.39,0.1,0,0,0,0,0.01,0.04,0.25,0.61,0.73,0.53,0.29,0.16,0.1,0.1,0.16,0.18,0.1,0.06,0.05,0.02,0,0,0,0,0,0,0,0,0.04,0.1,0.08,0.23,0.68,0.88,0.6,0.2,0.02,0,0,0,0,0,0,0,0.02,0.04,0.03,0.02,0.27,0.76,0.92,0.75,0.68,0.64,0.43,0.13,0,0,0.01,0.02,0.01,0,0,0.03,0.19,0.28,0.13,0,0,0,0,0,0.01,0.02,0.01,0.03,0.07,0.06,0.02,0,0.03,0.29,0.74,0.95,0.91,0.83,0.74,0.66,0.51,0.3,0.17,0.17,0.23,0.4,0.4,0.14,0,0,0,0,0,0,0.13,0.4,0.54,0.47,0.36,0.39,0.38,0.14,0,0,0,0.2,0.62,0.77,0.61,0.5,0.47,0.35,0.16,0.04,0,0,0,0,0,0,0,0,0,0,0,0.06,0.32,0.62,0.62,0.47,0.49,0.49,0.27,0.06,0.11,0.42,0.75,0.93,0.93,0.68,0.31,0.15,0.33,0.58,0.58,0.4,0.23,0.21,0.37,0.48,0.42,0.24,0.07,0,0.14,0.39,0.46,0.4,0.32,0.17,0.04,0.01,0.11,0.27,0.27,0.12,0.02,0,0,0,0,0,0,0,0,0,0,0,0,0,0.06,0.27,0.49,0.48,0.38,0.39,0.55,0.65,0.47,0.19,0.03,0.02,0.13,0.26,0.26,0.19,0.13,0.08,0.04,0.01,0,0,0,0];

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
const HAIR = '#5C3FB0', HAIR2 = '#8F6BEA', HAIRD = '#3B2780', SKIN = '#FFE4D4', SKIN2 = '#F4C3AE', LN = '#33203F', HOOD = '#FF6FA5', HOOD2 = '#E24E88';
function eye(x, y, flip, st) {
  const open = 1 - st.blink, wide = 1 + st.wide * 0.22, ew = 50 * wide, eh = 62 * wide * Math.max(open, 0.04);
  g.save(); g.translate(x, y); if (flip) g.scale(-1, 1);
  if (open < 0.2) {   // closed: a happy curve
    g.strokeStyle = LN; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(-44, 6); g.quadraticCurveTo(0, -18, 44, 6); g.stroke(); g.restore(); return;
  }
  g.beginPath(); g.ellipse(0, 4, ew, eh, 0, 0, Math.PI * 2); g.fillStyle = WHITE; g.fill();
  g.save(); g.beginPath(); g.ellipse(0, 4, ew, eh, 0, 0, Math.PI * 2); g.clip();
  const lx = st.look * 12, ir = g.createLinearGradient(0, -eh, 0, eh); ir.addColorStop(0, '#3A1E7A'); ir.addColorStop(0.55, '#7B4FE0'); ir.addColorStop(1, '#C9A8FF');
  g.beginPath(); g.ellipse(lx, 10, 38 * wide, eh * 0.92, 0, 0, Math.PI * 2); g.fillStyle = ir; g.fill();
  g.beginPath(); g.ellipse(lx, 14, 17 * wide, eh * 0.44, 0, 0, Math.PI * 2); g.fillStyle = '#1C0E3A'; g.fill();
  g.fillStyle = WHITE; g.beginPath(); g.arc(lx - 14, -eh * 0.3, 13, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(lx + 16, eh * 0.32, 6, 0, Math.PI * 2); g.fill();
  g.restore();
  // upper lashes (thick) with a flick at the outer corner, small lower lash
  g.strokeStyle = LN; g.lineCap = 'round'; g.lineWidth = 11; g.beginPath(); g.ellipse(0, 4, ew + 2, eh + 2, 0, Math.PI * 1.08, Math.PI * 1.95); g.stroke();
  g.lineWidth = 8; g.beginPath(); g.moveTo(ew * 0.92, -eh * 0.42); g.lineTo(ew + 18, -eh * 0.62); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.ellipse(0, 4, ew, eh, 0, Math.PI * 0.25, Math.PI * 0.6); g.stroke();
  g.restore();
}
function girl(cx, cy, s, st) {
  g.save(); g.translate(cx, cy); g.rotate(st.tilt || 0); g.scale(s, s);
  // back hair
  g.beginPath(); g.moveTo(-250, -140); g.bezierCurveTo(-345, 120, -320, 430, -250, 600); g.lineTo(250, 600); g.bezierCurveTo(320, 430, 345, 120, 250, -140);
  g.bezierCurveTo(225, -370, -225, -370, -250, -140); g.fillStyle = HAIRD; g.fill();
  // hoodie
  g.beginPath(); g.moveTo(-470, 1100); g.bezierCurveTo(-470, 560, -290, 450, -120, 420); g.lineTo(120, 420); g.bezierCurveTo(290, 450, 470, 560, 470, 1100); g.closePath(); g.fillStyle = HOOD; g.fill();
  g.beginPath(); g.moveTo(-150, 425); g.quadraticCurveTo(0, 560, 150, 425); g.lineWidth = 26; g.strokeStyle = HOOD2; g.stroke();
  g.strokeStyle = WHITE; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(-55, 500); g.lineTo(-62, 650); g.moveTo(55, 500); g.lineTo(62, 650); g.stroke();
  // neck
  g.fillStyle = SKIN2; g.fillRect(-62, 210, 124, 230);
  // arm reaching out to the phone (the camera), bottom right
  g.lineCap = 'round'; g.strokeStyle = HOOD2; g.lineWidth = 190; g.beginPath(); g.moveTo(330, 640); g.quadraticCurveTo(470, 860, 640, 1250); g.stroke();
  g.strokeStyle = HOOD; g.lineWidth = 170; g.stroke();
  // ears
  g.fillStyle = SKIN2; g.beginPath(); g.ellipse(-205, 20, 30, 48, 0, 0, Math.PI * 2); g.ellipse(205, 20, 30, 48, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = YEL; g.beginPath(); g.arc(-210, 78, 11, 0, Math.PI * 2); g.arc(210, 78, 11, 0, Math.PI * 2); g.fill();
  // face
  g.beginPath(); g.moveTo(-205, -130); g.bezierCurveTo(-215, 70, -150, 205, -42, 266); g.quadraticCurveTo(0, 290, 42, 266); g.bezierCurveTo(150, 205, 215, 70, 205, -130);
  g.bezierCurveTo(205, -310, -205, -310, -205, -130); g.fillStyle = SKIN; g.fill();
  // blush
  g.fillStyle = '#FFB0C2'; g.beginPath(); g.ellipse(-122, 100, 48, 20, 0, 0, Math.PI * 2); g.ellipse(122, 100, 48, 20, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#FF8FA9'; g.lineWidth = 4; for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(sx * 122 - 22 + i * 18, 108); g.lineTo(sx * 122 - 14 + i * 18, 92); g.stroke(); }
  // eyes + brows
  eye(-96, 18, false, st); eye(96, 18, true, st);
  g.strokeStyle = HAIRD; g.lineWidth = 9; g.lineCap = 'round';
  const bu = st.brow * 26;
  g.beginPath(); g.moveTo(-150, -72 - bu); g.quadraticCurveTo(-96, -98 - bu * 1.2, -44, -80 - bu); g.stroke();
  g.beginPath(); g.moveTo(150, -72 - bu); g.quadraticCurveTo(96, -98 - bu * 1.2, 44, -80 - bu); g.stroke();
  // nose
  g.strokeStyle = SKIN2; g.lineWidth = 6; g.beginPath(); g.moveTo(4, 120); g.lineTo(-6, 138); g.stroke();
  // mouth
  const o = st.open;
  if (o > 0.06) {
    const mw = 34 + o * 26 + st.smile * 14, mh = 10 + o * 62;
    g.beginPath(); g.moveTo(-mw, 182); g.quadraticCurveTo(0, 182 + mh * 2.1, mw, 182); g.quadraticCurveTo(0, 182 - 8, -mw, 182); g.fillStyle = '#7A1838'; g.fill();
    g.save(); g.clip(); g.fillStyle = '#FF7C98'; g.beginPath(); g.ellipse(0, 182 + mh * 1.25, mw * 0.7, mh * 0.55, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = WHITE; g.fillRect(-mw, 172, mw * 2, 14); g.restore();
  } else { g.strokeStyle = '#9A2E4E'; g.lineWidth = 7; g.beginPath(); g.moveTo(-30, 182); g.quadraticCurveTo(0, 182 + 18 + st.smile * 12, 30, 182); g.stroke(); }
  // bangs
  g.beginPath(); g.moveTo(-235, -110);
  const tips = [[-205, -20], [-160, -150], [-120, -30], [-70, -170], [-20, -50], [35, -175], [80, -40], [125, -160], [170, -30], [215, -130], [238, -110]];
  tips.forEach(([x, y]) => g.lineTo(x, y));
  g.bezierCurveTo(250, -330, -250, -330, -235, -110); g.fillStyle = HAIR; g.fill();
  // side locks
  g.beginPath(); g.moveTo(-232, -120); g.quadraticCurveTo(-250, 120, -190, 300); g.quadraticCurveTo(-200, 120, -186, -40); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(232, -120); g.quadraticCurveTo(250, 120, 190, 300); g.quadraticCurveTo(200, 120, 186, -40); g.closePath(); g.fill();
  // shine on the hair and a star clip
  g.strokeStyle = HAIR2; g.lineWidth = 14; g.lineCap = 'round'; g.beginPath(); g.arc(0, -120, 175, Math.PI * 1.18, Math.PI * 1.42); g.stroke(); g.beginPath(); g.arc(0, -120, 175, Math.PI * 1.55, Math.PI * 1.7); g.stroke();
  g.save(); g.translate(150, -215); g.rotate(0.3); g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 20 : 46; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fillStyle = YEL; g.fill(); g.lineWidth = 5; g.strokeStyle = LN; g.stroke(); g.restore();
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
  room(t); girl(540, 1080 + bob, 1.08, creatorState(t)); g.restore();
}
// face bubble over the app (bottom right)
function bubble(t, k = 1, x = 860, y = 1560, r = 170) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k);
  g.beginPath(); g.arc(8, 10, r + 10, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
  g.beginPath(); g.arc(0, 0, r + 10, 0, Math.PI * 2); g.fillStyle = WHITE; g.fill();
  g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.clip();
  g.translate(-540 * 0.42, -1000 * 0.42); g.scale(0.42, 0.42); room(t); girl(540, 1000 + mouth(t) * 10, 1.05, creatorState(t));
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
    g.lineWidth = 18; g.strokeStyle = INK; g.strokeText(s, x, 0); g.fillStyle = on && (i === txt.length - 1 || t < c.words[i + 1].s) ? YEL : WHITE; g.fillText(s, x, 0); x += widths[i] + sp; });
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
    sticker('MOST INSANE', 540, 420, POP(prog(lt, 2.4, 2.7)), YEL, INK, 84, -0.08);
  } else if (li === 1) {   // "It's called AdRender." logo slams in
    selfie(t, punch(t, LOGO_AT, 0.1) * 1.12);
    const k = POP(prog(t, LOGO_AT - 0.05, LOGO_AT + 0.25));
    if (k > 0) { burst(540, 360, 230, k, WHITE, lt * 0.3, 14); g.save(); g.translate(540, 330); g.scale(k, k); A.logo(g, 0, 0, 180); g.restore();
      words(g, { solid: true, text: 'AdRender', x: 540, y: 600, size: 96, weight: 800, track: -0.04, grad: ['#3D6BFF', '#9B4BFF'], t: t, in: LOGO_AT + 0.1 }); }
  } else if (li === 2) {   // scroll the feed
    const sc = 2600 * SIG(prog(lt, 0, (T[3] - T[2]) + 0.6)) ;
    g.save(); g.translate(W / 2, H / 2); const z = punch(t, T[2], 0.06); g.scale(z, z); g.translate(-W / 2, -H / 2); browse(t, sc); g.restore();
    burst(310, 640, 220, POP(prog(lt, 1.4, 1.7)), YEL, -0.2 + lt * 0.15, 16);
    if (lt > 1.4) { g.save(); g.translate(310, 640); g.rotate(-0.12); g.scale(POP(prog(lt, 1.4, 1.7)), POP(prog(lt, 1.4, 1.7))); g.font = '900 92px Inter'; g.textAlign = 'center'; g.fillStyle = INK; g.fillText('100M+', 0, 10); g.font = '900 40px Inter'; g.fillText('REAL ADS', 0, 62); g.restore(); }
    sticker('ALREADY WORKING', 700, 1020, POP(prog(lt, 3.8, 4.1)), '#7CF0B4', INK, 58, 0.05);
    bubble(t, POP(prog(lt, 0, 0.3)));
  } else if (li === 3) {   // stop on the shoe ad (right column), tap its Use button
    const cw = (W - 110) / 2, rowH = cw * 1.25 + 120, cardY = 350 + 6 * rowH;   // the shoe card's top in feed coordinates
    const target = cardY - 640;   // scroll so the card sits lower on screen, fully visible
    const sc0 = 2600 * SIG(prog(T[3] - T[2], 0, (T[3] - T[2]) + 0.6)), settle = SIG(prog(lt, 0, 0.7)), sc = lerp(sc0, target, settle);
    const tapAt = 1.6, press = prog(lt, tapAt, tapAt + 0.07) * (1 - prog(lt, tapAt + 0.1, tapAt + 0.25));
    const cx = 40 + cw + 30, ux = cx + cw - 85, uy = cardY - sc + cw * 1.25 - 50;
    const z = 1;
    g.save(); g.translate(cx + cw / 2, 640 + cw * 0.62); g.scale(z, z); g.translate(-(cx + cw / 2), -(640 + cw * 0.62));
    browse(t, sc, lt > tapAt ? 1 : 0, prog(lt, tapAt, tapAt + 0.4), lt > tapAt + 0.15);
    if (lt > 0.8 && lt < 2.0) cursor(lerp(ux - 60, ux, SIG(prog(lt, 0.8, tapAt))), lerp(uy + 300, uy, SIG(prog(lt, 0.8, tapAt))), press);
    ring(ux, uy, prog(lt, tapAt, tapAt + 0.5), 20, 150, YEL);
    g.restore();
    // arrow + sticker pointing at the right card's Use button
    const sk = POP(prog(lt, tapAt - 0.2, tapAt + 0.1)); sticker('TAP USE', 560, 520, sk, YEL, INK, 72, -0.05);
    if (sk > 0) { g.save(); g.strokeStyle = YEL; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(700, 540); g.quadraticCurveTo(860, 600, 870, 760 * 1 + 0); g.stroke();
      g.beginPath(); g.moveTo(840, 730); g.lineTo(870, 780); g.lineTo(900, 730); g.stroke(); g.restore(); }
    bubble(t, 1, 180, 1430, 135);
  } else if (li === 4) {   // cockpit sheet: brand + product, then the camera pushes in on Render
    const renderAt = 17.4 - T[4], press = prog(lt, renderAt, renderAt + 0.07) * (1 - prog(lt, renderAt + 0.1, renderAt + 0.25));
    const kz = SIG(prog(lt, renderAt - 0.42, renderAt - 0.05)), z = 1 + 0.55 * kz;
    const sy0 = 900, up = SIG(prog(lt, 0, 0.4)), syy = sy0 + (1 - up) * 1100;
    const RX = W - 30 - 110, RY = H - 72;   // the Render button in the sheet
    g.fillStyle = '#1B1B1E'; g.fillRect(-60, -60, W + 120, H + 120);   // under the zoom (the camera leaves the bottom uncovered)
    g.save(); g.translate(lerp(RX, 700, kz), lerp(RY, 1480, kz)); g.scale(z, z); g.translate(-RX, -RY);
    browse(t, 350 + 6 * ((W - 110) / 2 * 1.25 + 120) - 640, 1, 1, true);
    const r = phoneSheet({ x: 0, y: syy, w: W, h: H - sy0, skill: 'Clone', brand: lt > 0.9,
      thumbs: [{ im: IMG.tpl, k: prog(lt, 0.3, 0.6) }], chips: lt > 1.5 ? ['Colours', 'Logo'] : null,
      prompt: null, hint: 'No prompt needed. Press Render.', pbH: 150, setting: 'Standard · 1K · 4:5 · 4 ads', save: 'Saving to Your Brand', tokens: '4 tokens', press, lit: lt > renderAt - 0.6 });
    const ck = SIG(prog(lt, renderAt - 0.6, renderAt));
    if (lt > renderAt - 0.6 && lt < renderAt + 0.5) cursor(lerp(r.rx - 160, r.rx, ck), lerp(r.ry - 220, r.ry, ck), press);
    ring(r.rx, r.ry, prog(lt, renderAt, renderAt + 0.5), 30, 200, YEL);
    g.restore();
    if (kz <= 0) { sticker('YOUR BRAND', 300, 800, POP(prog(lt, 0.9, 1.2)), '#7CF0B4', INK, 60, -0.06);
    sticker('YOUR PRODUCT', 760, 840, POP(prog(lt, 1.4, 1.7)), YEL, INK, 60, 0.06); }
    sticker('HIT RENDER', 520, 1120, POP(prog(lt, renderAt - 0.4, renderAt - 0.1)), YEL, INK, 92, -0.06);
    bubble(t, 1, 900, 260, 130);
  } else if (li === 5) {   // BOOM: the template becomes your ad
    g.fillStyle = YEL; g.fillRect(-60, -60, W + 120, H + 120);
    burst(540, 960, 760, POP(prog(lt, 0, 0.25)), '#FF6FA5', lt * 0.8, 18);
    burst(540, 960, 560, POP(prog(lt, 0.05, 0.3)), '#7C5CFF', -lt * 0.6, 14);
    const cw = 760, ch = cw * 1.243, z = punch(t, T[5], 0.15, 0.4);
    g.save(); g.translate(540, 960); g.scale(z, z); g.translate(-540, -960);
    rr(540 - cw / 2 + 18, 960 - ch / 2 + 18, cw, ch, 34); g.fillStyle = INK; g.fill();
    swap(IMG.tpl, IMG.out, SIG(prog(lt, 0.05, 0.7)), 540 - cw / 2, 960 - ch / 2, cw, ch, 34, 30);
    g.restore();
    sticker('BOOM', 540, 300, POP(prog(lt, 0, 0.2)), WHITE, INK, 150, -0.1);
  } else if (li === 6) {   // that's YOUR ad: callouts
    g.fillStyle = '#7C5CFF'; g.fillRect(-60, -60, W + 120, H + 120);
    const cw = 820, ch = cw * 1.243, x = 540 - cw / 2, y = 960 - ch / 2 - 40, z = punch(t, T[6], 0.06);
    g.save(); g.translate(540, 960); g.scale(z, z); g.translate(-540, -960); pic(IMG.out, x, y, cw, ch, 34, INK, 18); g.restore();
    const d = T[7] - T[6], a1 = d * 0.42, a2 = d * 0.6, a3 = d * 0.78;
    const circ = (cx, cy, r, k) => { if (k <= 0) return; g.save(); g.lineWidth = 12; g.strokeStyle = YEL; g.beginPath(); g.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); g.stroke(); g.restore(); };
    circ(x + cw * 0.87, y + ch * 0.075, 80, SIG(prog(lt, a1, a1 + 0.3))); sticker('YOUR LOGO', 760, 290, POP(prog(lt, a1, a1 + 0.25)), YEL, INK, 60, -0.06);
    circ(x + cw * 0.5, y + ch * 0.68, 210, SIG(prog(lt, a2, a2 + 0.3))); sticker('YOUR PRODUCT', 300, 1560, POP(prog(lt, a2, a2 + 0.25)), '#7CF0B4', INK, 60, 0.05);
    sticker('YOUR COLORS', 770, 1600, POP(prog(lt, a3, a3 + 0.25)), '#FF6FA5', WHITE, 60, 0.07);
    bubble(t, 1, 170, 260, 125);
  } else if (li === 7) {   // a real person: her photo + template = ad
    g.fillStyle = '#12A39A'; g.fillRect(-60, -60, W + 120, H + 120);
    const cw = 430, ch = cw * 1.25, d = T[8] - T[7];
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
    sticker('DONE', 860, by + 120, POP(prog(lt, d * 0.85, d * 0.85 + 0.25)), YEL, INK, 84, 0.1);
  } else if (li === 8) {   // video ads, playing
    g.fillStyle = '#FF5A4E'; g.fillRect(-60, -60, W + 120, H + 120);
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
    sticker('VIDEO ADS TOO', 540, 420, POP(prog(lt, 1.0, 1.25)), YEL, INK, 84, -0.06);
  } else if (li === 9) {   // hundreds of ads … "Like… what?"
    if (lt < WHAT_AT) {
      g.fillStyle = '#2F5BFF'; g.fillRect(-60, -60, W + 120, H + 120);
      const cols = 4, cw = 222, ch = cw * 1.243, gap = 24, x0 = 540 - (cols * cw + (cols - 1) * gap) / 2, top = 480 - SIG(prog(lt, 0.8, WHAT_AT)) * 500;
      const cells = []; for (let r = 0; r < 7; r++) for (let c = 0; c < cols; c++) cells.push([r, c]);
      cells.sort((a, b) => Math.hypot(a[0] - 2, a[1] - 1.5) - Math.hypot(b[0] - 2, b[1] - 1.5));
      cells.forEach(([r, c], n) => { const k = POP(prog(lt, n * 0.03, n * 0.03 + 0.25)); if (k <= 0) return; const x = x0 + c * (cw + gap), y = top + r * (ch + gap);
        g.save(); g.translate(x + cw / 2, y + ch / 2); g.scale(k, k); g.translate(-(x + cw / 2), -(y + ch / 2)); pic(IMG['a' + ((r * 5 + c * 3) % 13)], x, y, cw, ch, 18, '#1C3BC4', 10); g.restore(); });
      sticker('HUNDREDS OF ADS', 540, 330, POP(prog(lt, 0.1, 0.35)), YEL, INK, 74, -0.05);
      sticker('UNDER 10 MIN', 540, 1600, POP(prog(lt, 1.1, 1.35)), '#7CF0B4', INK, 84, 0.05);
    } else {
      selfie(t, punch(t, T[9] + WHAT_AT, 0.2, 0.5) * 1.35);
      sticker('WHAT?!', 540, 420, POP(prog(lt, WHAT_AT, WHAT_AT + 0.2)), YEL, INK, 130, -0.1);
    }
  } else {   // free to start, adrender.app
    const endAt = VOICE_END - T[10] - 0.6;
    if (lt < endAt) {
      selfie(t, 1.05);
      sticker('FREE TO START', 540, 380, POP(prog(lt, 1.3, 1.55)), '#7CF0B4', INK, 84, -0.06);
      const k = POP(prog(lt, 2.7, 3.0)); if (k > 0) { g.save(); g.translate(540, 1790); g.scale(k, k); rr(-330 + 10, -80 + 12, 660, 160, 80); g.fillStyle = INK; g.fill();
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
  flash(t, LOGO_AT); flash(t, BOOM_AT); flash(t, T[9] + WHAT_AT, YEL);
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
