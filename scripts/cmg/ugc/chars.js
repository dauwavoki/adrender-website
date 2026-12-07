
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
