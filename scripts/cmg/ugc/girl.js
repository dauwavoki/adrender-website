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
