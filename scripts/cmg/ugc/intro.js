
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
