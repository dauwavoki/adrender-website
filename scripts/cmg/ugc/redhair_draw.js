
// ---------- the drawn red-hair creator, acting out Mark's reference clip beat by beat (no footage is used) ----------
// Reference (6.08 s, two shots): (1) cafe, big headphones, screams at the camera, reaches at it, then types with her mouth open;
// (2) desk, glasses + red sweater over her shoulders: types, pushes her glasses up onto her head, hand over her mouth,
// eyes shut, then looks up and away with her hand on her chest.
const RG = { hair: '#C0482C', hair2: '#E88358', hairD: '#83301F', skin: '#FFE4D3', skin2: '#F0BFA5', ln: '#3A1F1C', iris: ['#23405E', '#4F7FAE', '#A8CBEA'], pupil: '#0F1E2E', blush: '#FFB1A3', freckle: '#D98A6A' };
const CLIP_CUT = 2.71, CLIP_END = 6.06;
const EZ = bezier(0.45, 0, 0.25, 1);
const key = (ct, pts) => {   // keyframes [[time, value], ...] -> eased value at ct
  if (ct <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) if (ct <= pts[i][0]) { const [a, va] = pts[i - 1], [b, vb] = pts[i]; return lerp(va, vb, EZ((ct - a) / (b - a))); }
  return pts[pts.length - 1][1];
};

function rgPose(ct) {
  const jit = (k, a) => noise(ct * 9, k) * a;   // small handheld / scream wobble
  if (ct < CLIP_CUT) {   // shot 1, cafe
    const scream = ct < 1.55;
    return { shot: 1,
      x: key(ct, [[0, 480], [0.32, 480], [0.55, 560], [2.7, 540]]) + jit(1, 12), y: key(ct, [[0, 900], [0.32, 900], [0.55, 820], [2.7, 800]]) + jit(2, 12),
      s: key(ct, [[0, 1.65], [0.32, 1.6], [0.55, 1.22], [1.6, 1.22], [2.7, 1.18]]), tilt: key(ct, [[0, -0.16], [0.32, -0.12], [0.6, 0.04], [1.5, 0.06], [1.9, -0.02]]),
      open: scream ? 0.92 + jit(3, 0.08) : key(ct, [[1.55, 0.9], [1.8, 0.55], [2.7, 0.5]]), wide: 1, worry: ct < 0.32 ? 1.2 : 0.9, brow: 0.2,
      look: 0, lookY: 0, blink: 0, smile: 0.2, glasses: 0,
      reach: key(ct, [[0.2, 0], [0.45, 1], [1.4, 1], [1.7, 0]]), typing: key(ct, [[1.55, 0], [1.85, 1]]), hand: null };
  }
  // shot 2, desk
  const h = ct < 3.25 ? null
    : ct < 4.35 ? { kind: 'head', k: key(ct, [[3.25, 0], [3.6, 0.45], [4.0, 1]]) }
    : ct < 5.85 ? { kind: 'mouth', k: key(ct, [[4.35, 0], [4.6, 1]]) }
    : { kind: 'chest', k: key(ct, [[5.85, 0], [6.0, 1]]) };
  return { shot: 2, x: 600, y: key(ct, [[2.71, 800], [4.0, 790], [6.06, 795]]), s: 0.95, tilt: key(ct, [[2.71, 0.03], [3.6, -0.04], [4.6, 0.05], [5.6, -0.07]]),
    open: key(ct, [[2.71, 0.18], [3.6, 0.3], [4.0, 0.55], [4.4, 0.45], [5.8, 0.2], [6.0, 0]]), wide: key(ct, [[2.71, 0.25], [3.9, 1], [4.5, 0.6], [5.5, 0.5]]),
    worry: key(ct, [[2.71, 0.3], [3.9, 0.9], [5.6, 0.6]]), brow: key(ct, [[2.71, 0.1], [4.0, 0.7], [5.0, 0.3]]),
    look: key(ct, [[2.71, -0.7], [3.4, -0.6], [3.9, 0], [5.3, -0.1], [5.5, 0.8]]), lookY: key(ct, [[2.71, 0.6], [3.9, 0.3], [5.3, 0.5], [5.5, -0.7]]),
    blink: ct > 4.62 && ct < 5.05 ? 1 : 0, smile: ct > 5.9 ? 0.5 : 0.1, glasses: key(ct, [[3.55, 0], [4.0, 1]]),
    reach: 0, typing: ct < 3.25 ? 1 : 0.5, hand: h };
}

function rgEye(x, y, flip, st) {
  const open = 1 - st.blink, wide = 1 + st.wide * 0.2, ew = 48 * wide, eh = 58 * wide * Math.max(open, 0.04);
  g.save(); g.translate(x, y); if (flip) g.scale(-1, 1);
  if (open < 0.2) { g.strokeStyle = RG.ln; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(-44, 10); g.quadraticCurveTo(0, 26, 44, 10); g.stroke(); g.restore(); return; }   // squeezed shut
  g.beginPath(); g.ellipse(0, 4, ew, eh, 0, 0, Math.PI * 2); g.fillStyle = WHITE; g.fill();
  g.save(); g.beginPath(); g.ellipse(0, 4, ew, eh, 0, 0, Math.PI * 2); g.clip();
  const lx = st.look * 16 * (flip ? -1 : 1), ly = st.lookY * 14, irs = 1 - st.wide * 0.18;   // shocked = smaller irises
  const ir = g.createLinearGradient(0, -eh, 0, eh); ir.addColorStop(0, RG.iris[0]); ir.addColorStop(0.55, RG.iris[1]); ir.addColorStop(1, RG.iris[2]);
  g.beginPath(); g.ellipse(lx, 10 + ly, 36 * irs, eh * 0.86 * irs, 0, 0, Math.PI * 2); g.fillStyle = ir; g.fill();
  g.beginPath(); g.ellipse(lx, 14 + ly, 15 * irs, eh * 0.38 * irs, 0, 0, Math.PI * 2); g.fillStyle = RG.pupil; g.fill();
  g.fillStyle = WHITE; g.beginPath(); g.arc(lx - 12, -eh * 0.28 + ly, 11, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(lx + 14, eh * 0.3 + ly, 5, 0, Math.PI * 2); g.fill();
  g.restore();
  g.strokeStyle = RG.ln; g.lineCap = 'round'; g.lineWidth = 11; g.beginPath(); g.ellipse(0, 4, ew + 2, eh + 2, 0, Math.PI * 1.08, Math.PI * 1.95); g.stroke();
  g.lineWidth = 8; g.beginPath(); g.moveTo(ew * 0.92, -eh * 0.42); g.lineTo(ew + 16, -eh * 0.6); g.stroke();
  g.lineWidth = 4; g.beginPath(); g.ellipse(0, 4, ew, eh, 0, Math.PI * 0.25, Math.PI * 0.6); g.stroke();
  g.restore();
}

function hand(x, y, s, rot, fingersUp = true) {   // a simple open hand (palm + four fingers + thumb), skin coloured
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = RG.skin;
  g.beginPath(); g.roundRect(-58, -40, 116, 110, 40); g.fill();
  for (let i = 0; i < 4; i++) { g.beginPath(); g.roundRect(-56 + i * 29, fingersUp ? -118 + Math.abs(i - 1.5) * 10 : -40, 26, 96, 13); g.fill(); }
  g.beginPath(); g.ellipse(-70, 6, 22, 48, -0.6, 0, Math.PI * 2); g.fill();
  g.strokeStyle = RG.skin2; g.lineWidth = 5; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(-56 + i * 29 - 2, -30); g.lineTo(-56 + i * 29 - 2, -6); g.stroke(); }
  g.fillStyle = '#4FA3D9'; for (let i = 0; i < 4; i++) { g.beginPath(); g.roundRect(-52 + i * 29, (fingersUp ? -114 + Math.abs(i - 1.5) * 10 : 30), 18, 20, 7); g.fill(); }   // painted nails
  g.restore();
}
function arm(x0, y0, x1, y1, w = 118, sleeve = null) {   // forearm as a thick round stroke, optional short sleeve at the shoulder end
  g.save(); g.lineCap = 'round'; g.strokeStyle = RG.skin2; g.lineWidth = w + 10; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  g.strokeStyle = RG.skin; g.lineWidth = w; g.stroke();
  if (sleeve) { g.strokeStyle = sleeve; g.lineWidth = w + 26; g.beginPath(); g.moveTo(x0, y0); g.lineTo(lerp(x0, x1, 0.12), lerp(y0, y1, 0.12)); g.stroke(); }
  g.restore();
}

function bentArm(sx, sy, ex, ey, wx, wy, sleeve) {   // shoulder -> elbow -> wrist, with a sleeve on the upper arm
  g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
  g.strokeStyle = RG.skin2; g.lineWidth = 128; g.beginPath(); g.moveTo(sx, sy); g.lineTo(ex, ey); g.lineTo(wx, wy); g.stroke();
  g.strokeStyle = RG.skin; g.lineWidth = 116; g.stroke();
  if (sleeve) { g.strokeStyle = sleeve; g.lineWidth = 150; g.beginPath(); g.moveTo(sx, sy); g.lineTo(lerp(sx, ex, 0.4), lerp(sy, ey, 0.4)); g.stroke(); }
  g.restore();
}
function handAt(wx, wy, s, rot, up = true) {   // place a hand by its wrist point
  const d = 70 * s; hand(wx + d * Math.sin(rot), wy - d * Math.cos(rot), s, rot, up);
}
function redGirl(st) {
  const desk = st.shot === 2;
  // long wavy back hair, falling past the shoulders
  g.fillStyle = RG.hairD; g.beginPath(); g.moveTo(-250, -150);
  g.bezierCurveTo(-360, 120, -300, 420, -380, 760); for (let i = 0; i <= 6; i++) g.quadraticCurveTo(-380 + i * 127 - 60, 860 + (i % 2) * 60, -380 + i * 127, 800 + (i % 2 ? 70 : 0));
  g.bezierCurveTo(300, 420, 360, 120, 250, -150); g.bezierCurveTo(230, -390, -230, -390, -250, -150); g.fill();
  // body
  if (!desk) {   // bare shoulders + burgundy sleeveless top with a light pattern, gold necklace
    g.fillStyle = RG.skin; g.beginPath(); g.moveTo(-520, 1300); g.bezierCurveTo(-520, 560, -300, 450, -120, 420); g.lineTo(120, 420); g.bezierCurveTo(300, 450, 520, 560, 520, 1300); g.closePath(); g.fill();
    g.fillStyle = '#5B2331'; g.beginPath(); g.moveTo(-330, 1300); g.lineTo(-300, 560); g.quadraticCurveTo(-200, 470, -120, 430); g.quadraticCurveTo(0, 560, 120, 430); g.quadraticCurveTo(200, 470, 300, 560); g.lineTo(330, 1300); g.closePath(); g.fill();
    g.save(); g.clip(); g.strokeStyle = '#94566A'; g.lineWidth = 10; g.lineCap = 'round';
    for (let i = 0; i < 9; i++) { const x = -300 + i * 75; g.beginPath(); g.moveTo(x, 560 + (i % 3) * 60); g.quadraticCurveTo(x + 50, 700, x - 10, 860 + (i % 2) * 80); g.stroke(); } g.restore();
    g.strokeStyle = '#E6B94A'; g.lineWidth = 6; g.beginPath(); g.moveTo(-70, 425); g.quadraticCurveTo(0, 560, 70, 425); g.stroke(); g.fillStyle = '#E6B94A'; g.beginPath(); g.arc(0, 548, 12, 0, Math.PI * 2); g.fill();
    g.fillStyle = RG.freckle; for (let i = 0; i < 26; i++) { g.beginPath(); g.arc(-470 + hash(i) * 130 + (i % 2) * 810, 640 + hash(i + 9) * 420, 4, 0, Math.PI * 2); g.fill(); }
  } else {   // white blouse with a collar, red sweater draped over the shoulders and knotted at the chest
    g.fillStyle = '#F7F1F2'; g.beginPath(); g.moveTo(-520, 1300); g.bezierCurveTo(-520, 560, -300, 450, -120, 420); g.lineTo(120, 420); g.bezierCurveTo(300, 450, 520, 560, 520, 1300); g.closePath(); g.fill();
    g.fillStyle = '#E4D9DC'; g.beginPath(); g.moveTo(-120, 425); g.lineTo(0, 560); g.lineTo(-60, 600); g.lineTo(-150, 470); g.closePath(); g.moveTo(120, 425); g.lineTo(0, 560); g.lineTo(60, 600); g.lineTo(150, 470); g.closePath(); g.fill();
    g.fillStyle = RG.skin2; g.beginPath(); g.moveTo(-40, 440); g.lineTo(0, 600); g.lineTo(40, 440); g.closePath(); g.fill();
    g.lineCap = 'round'; g.strokeStyle = '#A21E25'; g.lineWidth = 120; g.beginPath(); g.moveTo(-430, 600); g.quadraticCurveTo(-250, 470, -60, 720); g.moveTo(430, 600); g.quadraticCurveTo(250, 470, 60, 720); g.stroke();
    g.strokeStyle = '#CF2A31'; g.lineWidth = 96; g.stroke(); g.fillStyle = '#B82329'; g.beginPath(); g.ellipse(0, 735, 80, 60, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#CF2A31'; g.lineWidth = 80; g.beginPath(); g.moveTo(-20, 760); g.lineTo(-90, 1000); g.moveTo(20, 760); g.lineTo(80, 1010); g.stroke();
  }
  g.fillStyle = RG.skin2; g.fillRect(-60, 210, 120, 230);   // neck
  g.fillStyle = RG.skin2; g.beginPath(); g.ellipse(-203, 20, 30, 48, 0, 0, Math.PI * 2); g.ellipse(203, 20, 30, 48, 0, 0, Math.PI * 2); g.fill();
  if (desk) { g.fillStyle = '#E6B94A'; g.beginPath(); g.arc(-206, 70, 14, 0, Math.PI * 2); g.arc(206, 70, 14, 0, Math.PI * 2); g.fill(); }
  // face
  g.beginPath(); g.moveTo(-205, -130); g.bezierCurveTo(-215, 70, -150, 205, -42, 266); g.quadraticCurveTo(0, 290, 42, 266); g.bezierCurveTo(150, 205, 215, 70, 205, -130);
  g.bezierCurveTo(205, -310, -205, -310, -205, -130); g.fillStyle = RG.skin; g.fill();
  g.fillStyle = RG.blush; g.beginPath(); g.ellipse(-120, 104, 46, 18, 0, 0, Math.PI * 2); g.ellipse(120, 104, 46, 18, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = RG.freckle; [[-150, 88], [-128, 112], [-104, 92], [-84, 116], [-60, 98], [-30, 120], [30, 120], [60, 98], [84, 116], [104, 92], [128, 112], [150, 88], [-12, 104], [12, 104]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.fill(); });
  rgEye(-96, 18, false, st); rgEye(96, 18, true, st);
  // brows: up when shocked, inner ends lifted when worried
  const bu = st.brow * 26 + st.wide * 10, wo = st.worry * 22; g.strokeStyle = RG.hairD; g.lineWidth = 10; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-152, -70 - bu); g.quadraticCurveTo(-100, -96 - bu, -46, -84 - bu - wo); g.stroke();
  g.beginPath(); g.moveTo(152, -70 - bu); g.quadraticCurveTo(100, -96 - bu, 46, -84 - bu - wo); g.stroke();
  g.strokeStyle = RG.skin2; g.lineWidth = 6; g.beginPath(); g.moveTo(4, 120); g.lineTo(-6, 138); g.stroke();
  // mouth: a tall scream, a small "o", or closed
  const o = st.open;
  if (o > 0.06) {
    const mw = 26 + o * 34, mh = 12 + o * 92;
    g.beginPath(); g.ellipse(0, 196 + mh * 0.35, mw, mh * 0.62, 0, 0, Math.PI * 2); g.fillStyle = '#6E1530'; g.fill();
    g.save(); g.clip(); g.fillStyle = '#FF7C98'; g.beginPath(); g.ellipse(0, 196 + mh * 0.85, mw * 0.72, mh * 0.34, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = WHITE; g.fillRect(-mw, 196 + mh * 0.35 - mh * 0.62, mw * 2, 12 + o * 6); g.restore();
  } else { g.strokeStyle = '#9A2E4E'; g.lineWidth = 7; g.beginPath(); g.moveTo(-28, 186); g.quadraticCurveTo(0, 186 + 10 + st.smile * 14, 28, 186); g.stroke(); }
  // hair on top: centre part, soft waves framing the face
  g.fillStyle = RG.hair;
  g.beginPath(); g.moveTo(0, -290); g.bezierCurveTo(-150, -300, -250, -200, -246, -40); g.bezierCurveTo(-245, 140, -300, 320, -230, 520);
  g.quadraticCurveTo(-200, 320, -190, 160); g.bezierCurveTo(-190, -40, -150, -170, 0, -230); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(0, -290); g.bezierCurveTo(150, -300, 250, -200, 246, -40); g.bezierCurveTo(245, 140, 300, 320, 230, 520);
  g.quadraticCurveTo(200, 320, 190, 160); g.bezierCurveTo(190, -40, 150, -170, 0, -230); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(-250, -150); g.bezierCurveTo(-250, -340, 250, -340, 250, -150); g.bezierCurveTo(200, -250, 40, -260, 0, -232); g.bezierCurveTo(-40, -260, -200, -250, -250, -150); g.fill();
  for (const sx of [-1, 1]) {   // wavy front locks over the shoulders
    g.beginPath(); g.moveTo(sx * 230, 300); g.bezierCurveTo(sx * 300, 420, sx * 250, 520, sx * 310, 640); g.bezierCurveTo(sx * 350, 740, sx * 280, 820, sx * 320, 900);
    g.lineTo(sx * 250, 900); g.bezierCurveTo(sx * 220, 800, sx * 280, 720, sx * 240, 630); g.bezierCurveTo(sx * 200, 520, sx * 250, 420, sx * 190, 300); g.closePath(); g.fill(); }
  g.strokeStyle = RG.hair2; g.lineWidth = 12; g.lineCap = 'round';
  g.beginPath(); g.arc(-60, -110, 170, Math.PI * 1.2, Math.PI * 1.42); g.stroke(); g.beginPath(); g.arc(60, -110, 170, Math.PI * 1.58, Math.PI * 1.8); g.stroke();
  g.beginPath(); g.moveTo(-270, 420); g.quadraticCurveTo(-300, 520, -275, 620); g.moveTo(270, 420); g.quadraticCurveTo(300, 520, 275, 620); g.stroke();
  if (!desk) {   // big over-ear headphones
    g.strokeStyle = '#1B1B20'; g.lineWidth = 34; g.beginPath(); g.arc(0, -60, 262, Math.PI * 1.08, Math.PI * 1.92); g.stroke();
    for (const sx of [-1, 1]) { g.fillStyle = '#1B1B20'; g.beginPath(); g.ellipse(sx * 238, 10, 62, 108, sx * 0.08, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#34343C'; g.beginPath(); g.ellipse(sx * 244, 4, 36, 70, sx * 0.08, 0, Math.PI * 2); g.fill(); }
  }
  // glasses: on her eyes, then pushed up onto her head
  if (desk) {
    const gy = lerp(14, -300, st.glasses), gs = lerp(1, 0.86, st.glasses);
    g.save(); g.translate(0, gy); g.scale(gs, gs); g.strokeStyle = '#2A1A18'; g.lineWidth = 11;
    for (const sx of [-1, 1]) { g.beginPath(); g.roundRect(sx * 96 - 74, -60, 148, 128, 40); g.stroke(); if (st.glasses < 0.5) { g.fillStyle = 'rgba(255,255,255,0.18)'; g.fill(); } }
    g.beginPath(); g.moveTo(-22, -6); g.quadraticCurveTo(0, -20, 22, -6); g.stroke(); g.beginPath(); g.moveTo(-170, -30); g.lineTo(-206, -20); g.moveTo(170, -30); g.lineTo(206, -20); g.stroke(); g.restore();
  }
}

function cafeRoom(t, sh) {   // industrial cafe: high grey ceiling, white beams, hanging planters, warm windows
  g.fillStyle = '#B9B4AE'; g.fillRect(-60, -60, W + 120, H + 120);
  g.fillStyle = '#D8D2C9'; g.fillRect(-60, 900, W + 120, 800);
  g.strokeStyle = '#F2F0EC'; g.lineWidth = 26; for (let i = -2; i < 8; i++) { g.beginPath(); g.moveTo(i * 200 + sh * 0.3, 0); g.lineTo(i * 200 + 420 + sh * 0.3, 620); g.stroke(); }
  g.lineWidth = 14; g.beginPath(); g.moveTo(-60, 300); g.lineTo(W + 60, 220); g.moveTo(-60, 560); g.lineTo(W + 60, 470); g.stroke();
  g.fillStyle = '#FFF2CC'; [[150, 690], [480, 650], [820, 680]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 90, 26, 0, 0, Math.PI * 2); g.fill(); });
  [[170, 260, 1], [860, 180, 1.2], [600, 340, 0.8]].forEach(([x, y, s]) => { g.strokeStyle = '#3A3A3A'; g.lineWidth = 4; g.beginPath(); g.moveTo(x, -20); g.lineTo(x, y); g.stroke();
    g.fillStyle = '#2E2E30'; g.beginPath(); g.ellipse(x, y + 30 * s, 90 * s, 46 * s, 0, 0, Math.PI); g.fill(); g.fillStyle = '#5E8C4A'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(x - 70 * s + i * 28 * s, y + 10 * s, 26 * s, 14 * s, -0.5 + i * 0.2, 0, Math.PI * 2); g.fill(); } });
  g.fillStyle = '#8E8A86'; [[90, 1050, 70], [960, 1010, 60]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r * 0.55, 0, Math.PI * 2); g.fill(); g.fillRect(x - r * 0.7, y + r * 0.5, r * 1.4, 400); });
}
function deskRoom() {   // bright room: pale wall, white door on the left, shelf with flowers on the right
  g.fillStyle = '#ECE6E1'; g.fillRect(-60, -60, W + 120, H + 120);
  g.fillStyle = '#F8F6F3'; g.fillRect(-60, 260, 300, 1500); g.strokeStyle = '#D9D3CD'; g.lineWidth = 8; g.strokeRect(-20, 300, 240, 1400); g.fillStyle = '#C9C2BB'; g.beginPath(); g.arc(190, 1060, 16, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#F4EFE9'; g.fillRect(760, 380, 400, 34); g.fillStyle = '#D8D0C8'; g.fillRect(760, 414, 400, 10);
  g.fillStyle = '#E9E2DA'; g.fillRect(820, 300, 50, 80); g.strokeStyle = '#3D7A3A'; g.lineWidth = 6; g.beginPath(); g.moveTo(845, 300); g.lineTo(845, 220); g.stroke(); g.fillStyle = '#FF7A2F'; g.beginPath(); g.arc(845, 205, 26, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#3D7A3A'; g.beginPath(); g.moveTo(980, 380); g.quadraticCurveTo(990, 250, 1060, 200); g.stroke(); g.fillStyle = '#F4D7E6'; [[1010, 250], [1040, 220], [1068, 196], [1090, 214]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 18, 0, Math.PI * 2); g.fill(); });
  g.fillStyle = '#F4A7B0'; g.beginPath(); g.ellipse(1060, 560, 40, 70, 0.2, 0, Math.PI * 2); g.fill();
}
function laptop(lx, ly, w, dark = '#3A3A40') {   // laptop lid edge seen from behind-left plus keyboard deck
  g.fillStyle = dark; g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx + w * 0.9, ly + w * 0.55); g.lineTo(lx + w * 0.9, ly + w * 0.62); g.lineTo(lx - 40, ly + w * 1.4); g.lineTo(lx - 120, ly + w * 1.4); g.closePath(); g.fill();
  g.fillStyle = '#55555C'; g.beginPath(); g.moveTo(lx + w * 0.9, ly + w * 0.6); g.lineTo(lx + w * 1.7, ly + w * 0.95); g.lineTo(lx + w * 1.3, ly + w * 1.5); g.lineTo(lx - 40, ly + w * 1.5); g.closePath(); g.fill();
  g.fillStyle = '#2C2C31'; for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const u = (c + 0.5) / 9, v = (r + 0.5) / 4; const x = lerp(lerp(lx + w * 0.9, lx + w * 1.6, v), lerp(lx + w * 0.1, lx + w * 1.25, v), u * 0.9), y = lerp(ly + w * 0.68, ly + w * 1.35, v) + u * 10; g.beginPath(); g.roundRect(x - 18, y - 9, 36, 18, 4); g.fill(); }
}

// the whole reference moment at clip time ct (screen space)
function drawClip(ct, t = ct) {
  const st = rgPose(ct), sh = noise(ct * 6, 5) * 20;
  if (st.shot === 1) cafeRoom(t, sh); else deskRoom();
  g.save(); g.translate(st.x, st.y); g.rotate(st.tilt); g.scale(st.s, st.s);
  redGirl(st);
  // laptop + typing hands (in her space, so they move with her)
  if (st.shot === 1) { g.fillStyle = '#B98A5C'; g.fillRect(-900, 980, 1800, 600); laptop(-640, 640, 430); }
  else { g.fillStyle = '#F4F2EF'; g.fillRect(-1000, 1000, 2000, 700); laptop(-760, 760, 420); }
  const tk = st.typing; if (tk > 0) {
    const tap = i => Math.abs(Math.sin(ct * 15 + i * 1.7)) * 22;
    const sl = st.shot === 2 ? '#F7F1F2' : null;
    bentArm(-330, 560, -420, 900, -250, 1010 - tap(0), sl); handAt(-250, 1010 - tap(0), 1.35, 0.5, true);
    if (tk > 0.75) { bentArm(330, 560, 420, 900, 240, 1020 - tap(1), sl); handAt(240, 1020 - tap(1), 1.35, -0.5, true); }
  }
  // a raised hand: up to the glasses / on the head, over the mouth, or on the chest
  if (st.hand) {
    const k = st.hand.k, kind = st.hand.kind;
    const tgt = kind === 'head' ? (ct < 3.75 ? [150, 60, -0.35] : [lerp(150, 120, st.glasses), lerp(60, -250, st.glasses), -0.35])
      : kind === 'mouth' ? [150, 250, -1.45] : [180, 620, -1.1];   // wrist x, y and hand angle
    const wx = lerp(260, tgt[0], k), wy = lerp(1030, tgt[1], k), rot = lerp(-0.5, tgt[2], k);
    const ex = lerp(430, 400, k), ey = lerp(900, kind === 'chest' ? 900 : 780, k);
    bentArm(330, 560, ex, ey, wx, wy, '#F7F1F2'); handAt(wx, wy, 1.5, rot, true);
  }
  g.restore();
  // shot 1: her freckled forearm reaching at the camera, big in the foreground on the right
  if (st.reach > 0) { const r = st.reach, x = lerp(1500, 1180, r), y = lerp(2300, 1180, r);
    g.save(); g.lineCap = 'round'; g.strokeStyle = RG.skin2; g.lineWidth = 400; g.beginPath(); g.moveTo(560, 2350); g.lineTo(x, y); g.stroke(); g.strokeStyle = RG.skin; g.lineWidth = 380; g.stroke();
    g.restore(); handAt(x + 40, y - 40, 3.2, 0.6, true); g.save();
    g.fillStyle = RG.freckle; for (let i = 0; i < 40; i++) { const u = hash(i + 3), v = hash(i + 41) - 0.5; g.beginPath(); g.arc(lerp(560, x, u) + v * 220, lerp(2350, y, u) + v * 60, 6, 0, Math.PI * 2); g.fill(); }
    g.strokeStyle = '#E6B94A'; g.lineWidth = 16; g.beginPath(); g.moveTo(lerp(560, x, 0.75) - 170, lerp(2350, y, 0.75) + 10); g.lineTo(lerp(560, x, 0.75) + 150, lerp(2350, y, 0.75) + 110); g.stroke(); g.restore(); }
}
