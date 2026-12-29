// The room: a real 3D laptop on a console in a small spaceship, a window with space flying past, and a phone-like camera.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';

export const SW = 34.4, SH = 21.5, PX = SW / 1440;   // screen size in cm; one app pixel in cm
const TILT = THREE.MathUtils.degToRad(-17);           // how far the lid leans back
const mkc = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const seedRand = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

export function buildScene({ W, H, uiCanvas, tex }) {
  RectAreaLightUniformsLib.init();
  const R = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  R.setPixelRatio(1); R.setSize(W, H, false); R.toneMapping = THREE.NoToneMapping; R.outputColorSpace = THREE.LinearSRGBColorSpace; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = true;
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, W / H, 1, 900);
  const T2 = (img, srgb = true, rep = false) => { const t = new THREE.Texture(img); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 16; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; return t; };

  // ---------- what the shiny parts reflect ----------
  const [ec, eg] = mkc(1024, 512); eg.fillStyle = '#0a0a0c'; eg.fillRect(0, 0, 1024, 512);
  { const g0 = eg.createLinearGradient(0, 0, 0, 512); g0.addColorStop(0, '#1b1916'); g0.addColorStop(0.45, '#15151a'); g0.addColorStop(1, '#050506'); eg.fillStyle = g0; eg.fillRect(0, 0, 1024, 512);
    // three.js equirect: the middle of the picture is +x... the back wall (-z) sits at u = 0.25 here
    const cx = 256; eg.drawImage(tex.cabin, cx - 200, 110, 400, 300); eg.save(); eg.globalCompositeOperation = 'destination-over'; eg.restore();
    eg.fillStyle = '#e9a06a'; eg.beginPath(); eg.roundRect(cx - 114, 202, 228, 118, 18); eg.fill(); const pg = eg.createLinearGradient(cx - 110, 0, cx + 110, 0); pg.addColorStop(0, '#ffd2a0'); pg.addColorStop(0.55, '#c3623c'); pg.addColorStop(1, '#141626'); eg.fillStyle = pg; eg.beginPath(); eg.roundRect(cx - 114, 202, 228, 118, 18); eg.fill();
    eg.fillStyle = '#fff3dc'; eg.fillRect(cx - 150, 118, 300, 12);
    const soft = (x, y, r, c) => { const q = eg.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c); q.addColorStop(1, 'rgba(0,0,0,0)'); eg.fillStyle = q; eg.fillRect(x - r, y - r, r * 2, r * 2); };
    soft(700, 130, 190, 'rgba(150,175,220,.55)'); soft(930, 210, 120, 'rgba(255,190,130,.35)'); soft(560, 60, 150, 'rgba(210,220,255,.4)'); }
  const envT = new THREE.CanvasTexture(ec); envT.mapping = THREE.EquirectangularReflectionMapping; envT.colorSpace = THREE.SRGBColorSpace;
  const pm = new THREE.PMREMGenerator(R); const env = pm.fromEquirectangular(envT).texture; S.environment = env; S.environmentIntensity = 0.62;

  // ---------- the console it stands on ----------
  const rnd = seedRand(42), [dc, dg] = mkc(2048, 1024); dg.fillStyle = '#3d4148'; dg.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 26000; i++) { const v = rnd(); dg.fillStyle = `rgba(${v > .5 ? '255,255,255' : '0,0,0'},${0.02 + 0.035 * rnd()})`; dg.fillRect(rnd() * 2048, rnd() * 1024, 1 + rnd() * 2, 1 + rnd() * 2); }
  for (let i = 0; i < 60; i++) { const x = rnd() * 2048, y = rnd() * 1024, r = 60 + rnd() * 220, q = dg.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${rnd() > .5 ? '0,0,0' : '120,120,125'},.10)`); q.addColorStop(1, 'rgba(0,0,0,0)'); dg.fillStyle = q; dg.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (let i = 0; i < 90; i++) { dg.strokeStyle = `rgba(190,190,200,${0.05 + 0.12 * rnd()})`; dg.lineWidth = 0.6 + rnd(); const x = rnd() * 2048, y = rnd() * 1024, a = (rnd() - .5) * 1.2; dg.beginPath(); dg.moveTo(x, y); dg.lineTo(x + Math.cos(a) * (20 + rnd() * 130), y + Math.sin(a) * (20 + rnd() * 60)); dg.stroke(); }
  dg.strokeStyle = 'rgba(0,0,0,.7)'; dg.lineWidth = 4; [[0, 150, 2048, 150], [330, 150, 330, 1024], [1718, 150, 1718, 1024]].forEach(l => { dg.beginPath(); dg.moveTo(l[0], l[1]); dg.lineTo(l[2], l[3]); dg.stroke(); }); dg.strokeStyle = 'rgba(255,255,255,.10)'; dg.lineWidth = 1.5; [[0, 153, 2048, 153], [333, 153, 333, 1024], [1721, 153, 1721, 1024]].forEach(l => { dg.beginPath(); dg.moveTo(l[0], l[1]); dg.lineTo(l[2], l[3]); dg.stroke(); });
  for (const [x, y] of [[40, 190], [290, 190], [370, 190], [1678, 190], [1758, 190], [2008, 190], [40, 980], [290, 980], [1758, 980], [2008, 980]]) { dg.fillStyle = 'rgba(0,0,0,.55)'; dg.beginPath(); dg.arc(x, y, 11, 0, 7); dg.fill(); dg.fillStyle = '#6d7076'; dg.beginPath(); dg.arc(x, y - 1, 8, 0, 7); dg.fill(); dg.strokeStyle = '#2a2b2e'; dg.lineWidth = 3; dg.beginPath(); dg.moveTo(x - 5, y - 4); dg.lineTo(x + 5, y + 2); dg.stroke(); }
  const desk = new THREE.Mesh(new RoundedBoxGeometry(190, 6, 80, 5, 2.2), new THREE.MeshStandardMaterial({ color: 0xb9c4d6, roughness: 0.66, metalness: 0.0, envMapIntensity: 0.55 })); desk.position.set(0, -3.02, -10);
  { const p = desk.geometry.attributes.position, uv = desk.geometry.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 190 + .5, .5 - p.getZ(i) / 80); desk.material.map = T2(dc); desk.material.bumpMap = desk.material.map; desk.material.bumpScale = 0.6; } desk.receiveShadow = true; S.add(desk);
  { const [c, g] = mkc(512, 384), q = g; q.filter = 'blur(16px)'; q.fillStyle = 'rgba(0,0,0,.9)'; q.beginPath(); q.roundRect(60, 60, 392, 264, 30); q.fill(); const m = new THREE.Mesh(new THREE.PlaneGeometry(47, 36), new THREE.MeshBasicMaterial({ map: T2(c), transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.02, 0.3); S.add(m); }

  // ---------- laptop: base ----------
  const L = new THREE.Group(); L.rotation.y = 0; S.add(L);
  const metal = new THREE.MeshPhysicalMaterial({ color: 0x55575c, metalness: 0.92, roughness: 0.38, clearcoat: 0.12, clearcoatRoughness: 0.5 });
  const slab = (w, d, h, r, bev) => { const s = new THREE.Shape(), x = w / 2 - bev, y = d / 2 - bev; r -= bev; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5); return new THREE.ExtrudeGeometry(s, { depth: h - 2 * bev, bevelEnabled: true, bevelThickness: bev, bevelSize: bev, bevelSegments: 5, curveSegments: 14 }); };
  const base = new THREE.Mesh(slab(35.6, 24.8, 1.05, 1.15, 0.16), metal); base.rotation.x = -Math.PI / 2; base.position.y = 0.36; base.castShadow = base.receiveShadow = true; L.add(base);
  const topY = 0.2 + 1.05 - 0.0 + 0.0; // top face
  // deck picture: keyboard well, speakers, trackpad groove
  const DW = 35.6, DD = 24.8, K = 60, [kc, kg] = mkc(DW * K, DD * K); const cm = v => v * K, X = x => (x + DW / 2) * K, Z = z => (z + DD / 2) * K;
  const kx0 = -13.78, kz0 = -9.5, U = 1.9, kw = 27.56, kh = U * 5 + 1.25;
  kg.clearRect(0, 0, kc.width, kc.height); kg.fillStyle = '#0c0c0e'; kg.beginPath(); kg.roundRect(X(kx0 - .12), Z(kz0 - .12), cm(kw + .24), cm(kh + .24), cm(.35)); kg.fill(); kg.strokeStyle = 'rgba(255,255,255,.10)'; kg.lineWidth = 3; kg.stroke();
  for (const sx of [-1, 1]) for (let i = 0; i < 8; i++) for (let j = 0; j < 62; j++) { kg.fillStyle = 'rgba(0,0,0,.72)'; kg.beginPath(); kg.arc(X(sx * (14.55 + i * .26)), Z(kz0 + j * .17), 2.1, 0, 7); kg.fill(); }
  const tp = [-6.9, 2.3, 13.8, 8.6]; kg.strokeStyle = 'rgba(0,0,0,.75)'; kg.lineWidth = 5; kg.beginPath(); kg.roundRect(X(tp[0]), Z(tp[1]), cm(tp[2]), cm(tp[3]), cm(.55)); kg.stroke(); kg.strokeStyle = 'rgba(255,255,255,.16)'; kg.lineWidth = 2; kg.beginPath(); kg.roundRect(X(tp[0]) + 4, Z(tp[1]) + 4, cm(tp[2]) - 8, cm(tp[3]) - 8, cm(.5)); kg.stroke();
  const deck = new THREE.Mesh(new THREE.PlaneGeometry(DW, DD), new THREE.MeshStandardMaterial({ map: T2(kc), transparent: true, roughness: .7, metalness: .1, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 })); deck.rotation.x = -Math.PI / 2; deck.position.y = topY + 0.004; deck.receiveShadow = true; L.add(deck);
  // keys: [label, width in units]
  const rows = [[['esc', 1.5], ['', 1], ['', 1], ['', 1], ['', 1], ['', 1], ['', 1], ['', 1], ['', 1], ['', 1], ['', 1], ['', 1], ['', 1], ['', 1]], [['`', 1], ...'1234567890-='.split('').map(c => [c, 1]), ['delete', 1.5]], [['tab', 1.5], ...'QWERTYUIOP[]'.split('').map(c => [c, 1]), ['\\', 1]], [['caps', 1.75], ...'ASDFGHJKL;\''.split('').map(c => [c, 1]), ['return', 1.75]], [['shift', 2.25], ...'ZXCVBNM,./'.split('').map(c => [c, 1]), ['shift', 2.25]], [['fn', 1], ['ctrl', 1], ['alt', 1], ['cmd', 1.25], ['', 5], ['cmd', 1.25], ['alt', 1], ['‹', 1], ['›', 1], ['▾', 1]]];
  const [lc, lg] = mkc(2048, Math.round(2048 * kh / kw)); const lk = 2048 / kw; lg.fillStyle = '#f3f0ea'; lg.textAlign = 'center'; lg.textBaseline = 'middle';
  const geoCache = {}, keyM = new THREE.MeshPhysicalMaterial({ color: 0x17181b, roughness: 0.52, metalness: 0.0, clearcoat: 0.25, clearcoatRoughness: 0.55 }), byW = {}; let z = 0;
  rows.forEach((row, ri) => { const h = ri === 0 ? 1.25 : U; let x = 0; const sum = row.reduce((a, b) => a + b[1], 0), u = kw / sum; row.forEach(([lab, w], i) => { const ww = w * u, key = ww.toFixed(2) + '|' + h; (byW[key] ||= { w: ww - .3, d: h - .3, at: [] }).at.push([kx0 + x + ww / 2, kz0 + z + h / 2]);
      const lx = (x + ww / 2) * lk, ly = (z + h / 2) * lk; if (lab) { lg.font = `${lab.length > 1 ? 500 : 500} ${lab.length > 1 ? 24 : 46}px Inter`; lg.fillText(lab, lx, ly); } else if (ri === 0) { lg.globalAlpha = .85; lg.lineWidth = 3; lg.strokeStyle = '#f3f0ea'; lg.beginPath(); if (i % 3 === 0) lg.arc(lx, ly, 9, 0, 7); else if (i % 3 === 1) { lg.moveTo(lx - 8, ly - 9); lg.lineTo(lx + 9, ly); lg.lineTo(lx - 8, ly + 9); lg.closePath(); } else lg.rect(lx - 9, ly - 7, 18, 14); lg.stroke(); lg.globalAlpha = 1; } x += ww; }); z += h; });
  for (const { w, d, at } of Object.values(byW)) { const g = new RoundedBoxGeometry(w, .22, d, 3, .1), m = new THREE.InstancedMesh(g, keyM, at.length), q = new THREE.Matrix4(); at.forEach((p, i) => { q.makeTranslation(p[0], topY + .07, p[1]); m.setMatrixAt(i, q); }); m.castShadow = false; m.receiveShadow = true; L.add(m); }
  const leg = new THREE.Mesh(new THREE.PlaneGeometry(kw, kh), new THREE.MeshBasicMaterial({ map: T2(lc), transparent: true, depthWrite: false, opacity: .8, polygonOffset: true, polygonOffsetFactor: -2 })); leg.rotation.x = -Math.PI / 2; leg.position.set(kx0 + kw / 2, topY + .186, kz0 + kh / 2); L.add(leg);
  const pad = new THREE.Mesh(new THREE.PlaneGeometry(tp[2] - .16, tp[3] - .16), new THREE.MeshPhysicalMaterial({ color: 0x4d4f54, metalness: .7, roughness: .3, clearcoat: .3, clearcoatRoughness: .25 })); pad.rotation.x = -Math.PI / 2; pad.position.set(tp[0] + tp[2] / 2, topY + .006, tp[1] + tp[3] / 2); pad.receiveShadow = true; L.add(pad);
  for (const [x, zz] of [[-15.5, -10.5], [15.5, -10.5], [-15.5, 10], [15.5, 10]]) { const f = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, .22, 24), new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: .9 })); f.position.set(x, .1, zz); L.add(f); }

  // ---------- laptop: lid and screen ----------
  const lid = new THREE.Group(); lid.position.set(0, topY + .12, -11.75); lid.rotation.x = TILT; L.add(lid);
  const LW = 35.6, LH = 23.3, back = new THREE.Mesh(slab(LW, LH, .46, 1.05, .12), metal); back.position.set(0, LH / 2 + .1, -.34); back.castShadow = true; lid.add(back);
  const rrPlane = (w, h, r) => { const s = new THREE.Shape(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5); return new THREE.ShapeGeometry(s, 12); };
  const glass = new THREE.Mesh(rrPlane(LW - .22, LH - .22, .95), new THREE.MeshPhysicalMaterial({ color: 0x040405, roughness: .09, metalness: 0, clearcoat: 1, clearcoatRoughness: .04, reflectivity: .5 })); glass.position.set(0, LH / 2 + .1, .245); lid.add(glass);
  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, 28, 24), new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: .6, metalness: .4 })); hinge.rotation.z = Math.PI / 2; hinge.position.set(0, .02, -.06); lid.add(hinge);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(.13, 24), new THREE.MeshPhysicalMaterial({ color: 0x0b1020, roughness: .05, clearcoat: 1 })); lens.position.set(0, LH - .42, .25); lid.add(lens);
  const scr = new THREE.Group(); scr.position.set(0, .1 + LH - .88 - SH / 2, .252); lid.add(scr); // middle of the picture area
  const uiT = new THREE.CanvasTexture(uiCanvas); uiT.colorSpace = THREE.NoColorSpace; uiT.minFilter = THREE.LinearFilter; uiT.magFilter = THREE.LinearFilter; uiT.generateMipmaps = false; uiT.anisotropy = 16;
  const [sc, sg] = mkc(1024, 640); { const q = seedRand(9); sg.fillStyle = '#000'; sg.fillRect(0, 0, 1024, 640); sg.filter = 'blur(5px)'; for (let i = 0; i < 26; i++) { const x = q() * 1024, y = q() * 640; sg.save(); sg.translate(x, y); sg.rotate(q() * 6); sg.fillStyle = `rgba(255,255,255,${.05 + .12 * q()})`; sg.beginPath(); sg.ellipse(0, 0, 12 + q() * 60, 7 + q() * 16, 0, 0, 7); sg.fill(); sg.restore(); } sg.filter = 'none'; for (let i = 0; i < 420; i++) { sg.fillStyle = `rgba(255,255,255,${.15 + .5 * q()})`; const r = .4 + q() * .8; sg.fillRect(q() * 1024, q() * 640, r, r); } }
  const scrM = new THREE.ShaderMaterial({ uniforms: { ui: { value: uiT }, reg: { value: new THREE.Vector4(0, 0, 1, 1) }, smudge: { value: T2(sc, false) }, envMap: { value: envT }, time: { value: 0 }, gain: { value: 1.16 }, smear: { value: new THREE.Vector3(0, 0, 1) }, pic: { value: null }, picR: { value: new THREE.Vector4() }, picS: { value: new THREE.Vector2(1, 1) }, picOn: { value: 0 } },
    vertexShader: 'varying vec2 vUv; varying vec3 vW; varying vec3 vN; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `uniform sampler2D ui,smudge,envMap,pic; uniform vec4 reg,picR; uniform vec2 picS; uniform float picOn; uniform vec3 smear; uniform float time,gain; varying vec2 vUv; varying vec3 vW,vN;
      vec3 lin(vec3 c){ return mix(c/12.92, pow((c+.055)/1.055, vec3(2.4)), step(.04045,c)); }
      // sharp enlarging (Catmull-Rom); when the picture is smaller than its pixels, normal mipmaps
      vec3 big(vec2 uv){ vec2 px=uv*picS, w=fwidth(px); vec3 m=texture2D(pic,uv,-.6).rgb; float k=1.-smoothstep(.75,1.05,max(w.x,w.y)); if(k<=0.) return m;
        vec2 a=floor(px-.5)+.5, f=px-a, w0=f*(-.5+f*(1.-.5*f)), w1=1.+f*f*(-2.5+1.5*f), w2=f*(.5+f*(2.-1.5*f)), w3=f*f*(-.5+.5*f), w12=w1+w2, t0=(a-1.)/picS, t3=(a+2.)/picS, t12=(a+w2/w12)/picS;
        vec3 c=textureLod(pic,vec2(t12.x,t0.y),0.).rgb*w12.x*w0.y+textureLod(pic,vec2(t0.x,t12.y),0.).rgb*w0.x*w12.y+textureLod(pic,t12,0.).rgb*w12.x*w12.y+textureLod(pic,vec2(t3.x,t12.y),0.).rgb*w3.x*w12.y+textureLod(pic,vec2(t12.x,t3.y),0.).rgb*w12.x*w3.y;
        c/=w12.x*w0.y+w0.x*w12.y+w12.x*w12.y+w3.x*w12.y+w12.x*w3.y; return mix(m,clamp(c,0.,1.),k); }
      void main(){ vec2 p=vec2(vUv.x,1.-vUv.y); vec2 q=(p-reg.xy)/(reg.zw-reg.xy); vec3 c=lin(texture2D(ui,vec2(q.x,1.-q.y)).rgb); if(smear.x>.004&&p.y>smear.y&&p.y<smear.z){ c=vec3(0.); float sw=0.; for(int i=0;i<18;i++){ float py=p.y+smear.x*((float(i)+.5)/18.-.5); if(py>smear.y&&py<smear.z){ float qy=(py-reg.y)/(reg.w-reg.y); if(qy>0.&&qy<1.){ c+=lin(texture2D(ui,vec2(q.x,1.-qy)).rgb); sw+=1.; } } } c/=max(sw,1.); }
        if(picOn>.5){ vec2 a=p*vec2(1440.,900.), h=picR.zw*.5, d=abs(a-picR.xy-h)-h+10.; float e=length(max(d,0.))+min(max(d.x,d.y),0.)-10., k=clamp(.5-e/max(fwidth(a.x),1e-4),0.,1.); vec2 g=(a-picR.xy)/picR.zw; vec3 b=big(vec2(g.x,1.-g.y)); c=mix(c,lin(b),k); }
        vec3 V=normalize(cameraPosition-vW), N=normalize(vN); float nv=clamp(dot(N,V),0.,1.);
        // the screen's own pixels, seen when the camera gets very close
        vec2 d=p*vec2(2880.,1800.), f=fwidth(d); float w=max(f.x,f.y), a=1.-smoothstep(.10,.26,w); vec2 s=fract(d);
        vec3 sub=vec3(smoothstep(.36,.1,abs(s.x-.2)),smoothstep(.36,.1,abs(s.x-.5)),smoothstep(.36,.1,abs(s.x-.8))); float gy=smoothstep(.5,.34,abs(s.y-.5)); c*=mix(vec3(1.),(.62+.9*sub)*(.72+.28*gy),a*.55);
        c*=1.-.015*smoothstep(-.4,1.,sin(p.y*4.2-time*3.1)); // faint refresh band a phone picks up
        c*=gain*mix(.72,1.06,pow(nv,.55)); c+=vec3(.0035,.0035,.0042);
        vec3 Rr=reflect(-V,N); vec2 e=vec2(atan(Rr.z,Rr.x)*.15915494+.5,asin(clamp(Rr.y,-1.,1.))*.31830989+.5); vec3 env=lin(textureLod(envMap,e,4.5).rgb); float fr=.028+.6*pow(1.-nv,5.); float sm=texture2D(smudge,p).r;
        c+=env*(fr+sm*.03); gl_FragColor=vec4(c,0.); }` });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), scrM); scr.add(screen);

  // ---------- light ----------
  const sl = new THREE.RectAreaLight(0xffffff, 3, SW, SH); sl.position.set(0, 0, .3); sl.rotation.y = Math.PI; scr.add(sl);
  const strip = new THREE.RectAreaLight(0xfff0dc, 4.2, 120, 5); strip.position.set(0, 74, -66); strip.lookAt(0, 0, -5); S.add(strip);
  const sun = new THREE.DirectionalLight(0xffcba6, 0.8); sun.position.set(-46, 58, -78); sun.target.position.set(0, 0, 0); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -60, right: 60, top: 60, bottom: -50, near: 10, far: 220 }); sun.shadow.radius = 6; sun.shadow.bias = -.0006; S.add(sun, sun.target);
  const fill = new THREE.DirectionalLight(0xa9c0f0, .62); fill.position.set(30, 50, 60); S.add(fill);

  // ---------- back wall, window, space ----------
  const PW = 214, PH = PW * 1533 / 2048, WZ = -88, WY = 40;
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.ShaderMaterial({ transparent: true, uniforms: { m: { value: T2(tex.cabin, false) }, k: { value: 1 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform sampler2D m; uniform float k; varying vec2 vUv; void main(){ vec4 c=texture2D(m,vUv); vec3 l=pow(c.rgb,vec3(2.2)); l*=k*(1.+1.4*smoothstep(.75,1.,c.r)); gl_FragColor=vec4(l,c.a); }' })); wall.position.set(0, WY, WZ); wall.renderOrder = 2; S.add(wall);
  for (const sx of [-1, 1]) { const w = PW * .19, g = new THREE.PlaneGeometry(w, PH), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, sx < 0 ? .19 * (1 - uv.getX(i)) : 1 - .19 * uv.getX(i)); const m = new THREE.Mesh(g, wall.material); m.position.set(sx * (PW / 2 + w / 2), WY, WZ); m.renderOrder = 2; S.add(m); }
  const room = new THREE.Mesh(new THREE.BoxGeometry(520, 420, 300), new THREE.MeshBasicMaterial({ color: 0x08080a, side: THREE.BackSide })); room.position.set(0, 40, 40); S.add(room);
  const skyM = new THREE.ShaderMaterial({ uniforms: { sky: { value: T2(tex.sky, true, true) }, planet: { value: T2(tex.planet, true, true) }, t: { value: 0 }, pc: { value: new THREE.Vector3(-.16, .0, .3) } },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
    fragmentShader: `uniform sampler2D sky,planet; uniform float t; uniform vec3 pc; varying vec3 vW;
      float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      vec3 dust(vec2 q,vec2 cell,float sp,float len,float th,float br){ q.x+=t*sp; vec2 id=floor(q/cell), f=fract(q/cell); float r=h1(id); if(r<th) return vec3(0.); float y=.15+.7*h1(id+7.), x=.1+.6*h1(id+3.); float dx=(f.x-x)*cell.x, dy=(f.y-y)*cell.y; float sz=mix(.0007,.0017,h1(id+11.)); float b=smoothstep(sz,sz*.2,abs(dy))*smoothstep(-.0004,len*.25,dx)*smoothstep(len,len*.3,dx); return br*b*mix(vec3(.75,.85,1.),vec3(1.,.86,.7),h1(id+5.)); }
      void main(){ vec3 d=normalize(vW-cameraPosition); vec2 q=d.xy/max(.05,-d.z); vec3 c=texture2D(sky,vec2(q.x*.42+t*.004+.44,q.y*.95+.5)).rgb*vec3(1.05,1.1,1.35);
        c+=dust(q,vec2(.22,.036),.10,.012,.80,1.6)+dust(q+3.1,vec2(.5,.06),.42,.06,.82,1.5)+dust(q+7.7,vec2(1.3,.11),1.5,.26,.80,1.1);
        vec2 p=(q-pc.xy)/pc.z; float r2=dot(p,p); vec3 L=normalize(vec3(-.62,.42,.5));
        // ring behind and in front
        vec2 rp=mat2(.94,.34,-.34,.94)*p; float ry=rp.y/.17, rr=sqrt(rp.x*rp.x+ry*ry); float ring=smoothstep(1.35,1.42,rr)*smoothstep(2.12,2.0,rr)*(.35+.65*smoothstep(.2,.8,h1(vec2(floor(rr*46.),3.))))*(1.-.85*smoothstep(.03,.0,abs(rr-1.77))); bool front=rp.y<0.; float shade=smoothstep(-.2,.5,-rp.x+.9*rr-.6+.8); vec3 rc=vec3(.95,.78,.60)*ring*.55*shade;
        if(r2<1.){ vec3 n=vec3(p,sqrt(1.-r2)); mat2 a=mat2(.94,.34,-.34,.94); vec2 nn=a*n.xy; float lon=atan(nn.x,n.z)/6.2831853+t*.006+.32, lat=asin(clamp(nn.y,-1.,1.))/3.14159+.5; vec3 tx=textureGrad(planet,vec2(lon,lat),vec2(dFdx(nn.x),0.)*.16,vec2(0.,dFdy(nn.y))*.32).rgb; float l=dot(n,L), lit=smoothstep(-.12,.75,l); vec3 pcol=tx*(lit*1.75+.008); pcol+=vec3(1.,.55,.32)*pow(1.-n.z,3.)*smoothstep(-.15,.6,l)*.8; float edge=smoothstep(1.,.985,r2); c=mix(c,pcol,edge); if(front) c=mix(c,rc*1.1,ring*.75*step(1.35,rr)); }
        else { float g=exp(-(sqrt(r2)-1.)*13.); c+=vec3(1.,.5,.28)*g*.32*smoothstep(-.3,.8,dot(normalize(p),L.xy)); c=mix(c,rc*1.1,ring*.8); }
        // small moon
        vec2 mp=(q-pc.xy-vec2(.46,.17))/.03; float m2=dot(mp,mp); if(m2<1.){ vec3 n=vec3(mp,sqrt(1.-m2)); c=vec3(.62,.6,.63)*smoothstep(-.1,.8,dot(n,L))*(.8+.2*h1(floor(mp*9.))); }
        gl_FragColor=vec4(c,1.); }` });
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(150, 80), skyM); sky.position.set(0, WY, WZ - 4); sky.renderOrder = 1; S.add(sky);

  // ---------- things that float ----------
  const pen = new THREE.Group(); { const m = new THREE.MeshPhysicalMaterial({ color: 0x15161a, roughness: .3, metalness: .5, clearcoat: .6 }), s = new THREE.MeshStandardMaterial({ color: 0xc9ccd2, roughness: .22, metalness: 1 }); const a = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, 9, 24), m), b = new THREE.Mesh(new THREE.ConeGeometry(.42, 1.7, 24), s), c = new THREE.Mesh(new THREE.CylinderGeometry(.43, .43, .5, 24), s), d = new THREE.Mesh(new THREE.BoxGeometry(.14, 3.6, .24), s); b.position.y = -5.35; b.rotation.x = Math.PI; c.position.y = -2; d.position.set(0, 2.6, .52); pen.add(a, b, c, d); } S.add(pen);
  const blobG = new THREE.IcosahedronGeometry(1, 24), blob = new THREE.Mesh(blobG, new THREE.MeshPhysicalMaterial({ color: 0x3a1608, roughness: .04, metalness: 0, clearcoat: 1, clearcoatRoughness: .02, reflectivity: .9 })), drops = [.34, .22, .15].map(r => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), blob.material); S.add(m); return m; }); S.add(blob);
  const wob = { value: 0 }; blob.material.onBeforeCompile = s => { s.uniforms.wob = wob; s.vertexShader = 'uniform float wob;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position*(1.+.10*sin(position.x*2.6+wob*2.1)+.08*sin(position.y*3.1-wob*1.7)+.06*sin(position.z*2.2+wob*2.6));'); };
  const note = new THREE.Mesh(new THREE.PlaneGeometry(7, 7, 8, 8), new THREE.MeshStandardMaterial({ color: 0xf2d95c, roughness: .95, side: THREE.DoubleSide })); { const p = note.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, .5 * Math.pow((3.5 - p.getY(i)) / 7, 2)); note.geometry.computeVertexNormals(); } note.rotation.set(-Math.PI / 2, 0, .22); note.position.set(25.5, .06, 1); note.castShadow = true; note.receiveShadow = true; S.add(note);

  // ---------- phone lens: depth blur, movement blur, bloom, grain ----------
  const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(W, H, THREE.UnsignedIntType) }), q1 = new THREE.WebGLRenderTarget(W >> 2, H >> 2, { type: THREE.HalfFloatType }), q2 = q1.clone();
  const fs = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), FS = new THREE.Scene(), FC = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); fs.frustumCulled = false; FS.add(fs);
  const VS = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
  const mB = dirv => new THREE.ShaderMaterial({ depthTest: false, uniforms: { m: { value: null }, d: { value: dirv }, th: { value: 0 } }, vertexShader: VS, fragmentShader: 'uniform sampler2D m; uniform vec2 d; uniform float th; varying vec2 vUv; void main(){ vec3 s=vec3(0.); float w=0.; for(int i=-8;i<=8;i++){ float k=exp(-float(i*i)/26.); vec3 c=texture2D(m,vUv+d*float(i)).rgb; if(th>0.) c=max(c-th,0.)/(1.+max(c.r,max(c.g,c.b))*.25); s+=c*k; w+=k; } gl_FragColor=vec4(s/w,1.); }' });
  const b1 = mB(new THREE.Vector2(1.5 / (W >> 2), 0)), b2 = mB(new THREE.Vector2(0, 1.5 / (H >> 2)));
  const post = new THREE.ShaderMaterial({ depthTest: false, uniforms: { c: { value: rt.texture }, z: { value: rt.depthTexture }, bl: { value: q2.texture }, res: { value: new THREE.Vector2(W, H) }, nf: { value: new THREE.Vector2(1, 900) }, foc: { value: 60 }, ap: { value: 1500 }, vel: { value: new THREE.Vector2() }, exp_: { value: 1 }, time: { value: 0 }, mx: { value: 24 }, taps: { value: 44 }, hold: { value: 1 } }, vertexShader: VS,
    fragmentShader: `uniform sampler2D c,z,bl; uniform vec2 res,nf,vel; uniform float foc,ap,exp_,time,mx,taps,hold; varying vec2 vUv;
      float hash(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
      float dep(vec2 u){ float d=texture2D(z,u).r; return nf.x*nf.y/(nf.y-d*(nf.y-nf.x)); }
      float coc(float d){ return clamp(ap*(d-foc)/(d*foc),-mx,mx); }
      vec3 enc(vec3 x){ x=max(x,0.); vec3 k=x*(1.+x*.055)/(1.+x*.22); k=mix(x,k,smoothstep(.55,1.2,max(x.r,max(x.g,x.b)))); k=min(k,1.); return mix(k*12.92,1.055*pow(k,vec3(1./2.4))-.055,step(.0031308,k)); }
      void main(){ vec2 u=vUv, cc=u-.5, px=1./res; float r2=dot(cc,cc), mv=length(vel*res), n=hash(gl_FragCoord.xy+fract(time*7.)*91.); vec4 c4=texture2D(c,u); float onS=(1.-c4.a)*hold; vec3 col;
        if(onS>.99&&mv<1.5){ vec3 a=texture2D(c,u+vec2(px.x,0.)).rgb+texture2D(c,u-vec2(px.x,0.)).rgb+texture2D(c,u+vec2(0.,px.y)).rgb+texture2D(c,u-vec2(0.,px.y)).rgb; col=max(c4.rgb*2.-a*.25,c4.rgb*.6); col=min(mix(c4.rgb,col,.38),c4.rgb*1.5+.02); } // the laptop screen in focus: no blur at all, a touch of sharpening
        else {
        float d0=dep(u), c0=abs(coc(d0))*(1.-onS); vec3 s=vec3(0.); float w=0.; float R=c0;
        for(int i=0;i<8;i++){ float a=float(i)*.7854+n*.78; vec2 q=u+vec2(cos(a),sin(a))*px*mx*(i%2==0?.45:.9); float dd=dep(q); if(dd<d0-.6) R=max(R,abs(coc(dd))*(1.-onS)); }
        R=max(R,.6); for(int i=0;i<44;i++){ if(float(i)>=taps) break; float k=(float(i)+.5)/taps; float a=float(i)*2.39996+n*6.2831, r=sqrt(k)*R; vec2 v=vel*(fract(float(i)*.618+n)-.5); vec2 o=vec2(cos(a),sin(a))*r; vec2 q=u+o*px+v; float dd=dep(q), cs=abs(coc(dd)); cs=dd>d0+1.?min(cs,c0*1.2+.4):cs; float ww=smoothstep(r-1.8,r+.8,cs)+1e-4;
          vec2 ca=cc*r2*.010; vec3 t=vec3(texture2D(c,q+ca).r,texture2D(c,q).g,texture2D(c,q-ca).b); t=min(t,vec3(6.)); s+=t*ww; w+=ww; }
        vec3 sharp=vec3(texture2D(c,u+cc*r2*.0045).r,texture2D(c,u).g,texture2D(c,u-cc*r2*.0045).b); vec3 b=s/w; col=mix(sharp,b,smoothstep(.5,1.4,R));
        if(mv>1.5){ vec3 m=vec3(0.); for(int i=0;i<14;i++) m+=texture2D(c,u+vel*((float(i)+n)/14.-.5)).rgb; m/=14.; col=mix(col,mix(m,b,smoothstep(1.5,5.,c0)),smoothstep(1.5,5.,mv)); } }
        col+=texture2D(bl,u).rgb*.14; col*=exp_*(1.-.45*r2); float g=hash(gl_FragCoord.xy*1.13+fract(time*13.)*317.)-.5, g2=hash(gl_FragCoord.xy*.71+fract(time*11.)*171.)-.5; vec3 o=enc(col); float lum=dot(o,vec3(.3,.59,.11)); o+=(g*.018+vec3(g2,-g2*.5,g)*.005)*(1.-.55*lum); gl_FragColor=vec4(o,1.); }` });
  const pics = {}; const setPic = (k, img, r) => { const U = scrM.uniforms; if (!k) { U.picOn.value = 0; return; } if (!pics[k]) { const t = pics[k] = new THREE.Texture(img); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 16; t.needsUpdate = true; } U.pic.value = pics[k]; U.picS.value.set(img.width, img.height); U.picR.value.set(...r); U.picOn.value = 1; };
  const pass = (m, target) => { fs.material = m; R.setRenderTarget(target); R.render(FS, FC); };

  // sharpness steps down by itself on a slow graphics card
  const setQ = k => { const w = Math.round(W * k), h = Math.round(H * k); R.setSize(w, h, false); rt.setSize(w, h); q1.setSize(w >> 2, h >> 2); q2.setSize(w >> 2, h >> 2); post.uniforms.res.value.set(w, h); b1.uniforms.d.value.set(1.5 / (w >> 2), 0); b2.uniforms.d.value.set(0, 1.5 / (h >> 2)); };
  const api = { setQ, setPic, R, S, cam, scr, scrM, uiT, sl, strip, sun, wall, skyM, pen, blob, drops, wob, post, metal, L,
    render() { R.setRenderTarget(rt); R.render(S, cam); b1.uniforms.m.value = rt.texture; b1.uniforms.th.value = .75; pass(b1, q1); b2.uniforms.m.value = q1.texture; pass(b2, q2); b1.uniforms.m.value = q2.texture; b1.uniforms.th.value = 0; pass(b1, q1); b2.uniforms.m.value = q1.texture; pass(b2, q2); post.uniforms.nf.value.set(cam.near, cam.far); pass(post, null); } };
  return api;
}
