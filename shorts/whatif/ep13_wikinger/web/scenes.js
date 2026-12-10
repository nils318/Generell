// EP13 — 3D comic Viking world: fjord + longship, village with longhouses and bathhouse, opera stage (horn myth), Vinland settlement.
const V = {};
const SKIN_V = 0xE8B48A;

function canvasTexV(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return new THREE.CanvasTexture(c); }
const skyV = () => canvasTexV(16, 512, g => { const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#3E8FD8'); gr.addColorStop(0.6, '#A9D8F5'); gr.addColorStop(1, '#F2F6E8'); g.fillStyle = gr; g.fillRect(0, 0, 16, 512); });

function mountain(x, z, r, h, col = 0x6B7F8E) {
  const g = new THREE.Group();
  const m = Q3.ink(new THREE.ConeGeometry(r, h, 7, 1), Q3.toon(col), 0.3); m.position.y = h / 2; g.add(m);
  const cap = Q3.ink(new THREE.ConeGeometry(r * 0.38, h * 0.38, 7, 1), Q3.toon(0xF4F8FF), 0.15); cap.position.y = h - h * 0.19 + 0.05; g.add(cap);
  g.position.set(x, -0.5, z); Q3.scene.add(g);
}
function longhouse(x, z, rot = 0, len = 7) {
  const g = new THREE.Group();
  const wall = Q3.ink(new THREE.BoxGeometry(len, 1.6, 3.2), Q3.toon(0x8A5A34), 0.04); wall.position.y = 0.8; g.add(wall);
  const roof = Q3.ink(new THREE.CylinderGeometry(2.1, 2.1, len + 0.6, 16, 1, false, 0, Math.PI), Q3.toon(0x5C9A48), 0.05);
  roof.rotation.z = Math.PI / 2; roof.rotation.y = Math.PI / 2; roof.rotation.x = 0; roof.position.y = 1.55; roof.scale.set(1, 1, 0.75); g.add(roof);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.2), new THREE.MeshBasicMaterial({ color: 0x2A1608 })); door.position.set(0, 0.6, 1.61); g.add(door);
  g.position.set(x, 0.5, z); g.rotation.y = rot; Q3.scene.add(g); return g;
}
function pineV(x, z, s = 1, y = 0.5) { const t = Q3.ink(new THREE.ConeGeometry(0.9, 3.4, 8), Q3.toon(0x2F5E3A), 0.04); t.position.set(x, y + 1.7 * s, z); t.scale.setScalar(s); Q3.scene.add(t); }

function personV(o = {}) {
  const g = new THREE.Group(); g.rotation.order = 'YXZ';
  const skin = Q3.toon(SKIN_V), tunic = Q3.toon(o.tunic || 0x4A6FA5), hairC = Q3.toon(o.hair || 0xC9762E);
  const torso = Q3.ink(new THREE.CapsuleGeometry(0.26, 0.45, 4, 10), tunic, 0.03); torso.position.y = 1.15; g.add(torso);
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.08, 14), Q3.toon(0x3A2414)); belt.position.y = 0.95; g.add(belt);
  const head = Q3.ink(new THREE.SphereGeometry(0.21, 14, 10), skin, 0.03); head.position.y = 1.7; g.add(head);
  const beard = Q3.ink(new THREE.ConeGeometry(0.17, 0.32, 8), hairC, 0.02); beard.rotation.x = Math.PI; beard.position.set(0, 1.5, 0.12); g.add(beard);
  if (o.helmet || o.horns) {
    const hm = Q3.ink(new THREE.SphereGeometry(0.24, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), Q3.toon(0xAEB6C4), 0.03); hm.position.y = 1.72; g.add(hm);
    if (o.horns) for (const sx of [-1, 1]) { const h = Q3.ink(new THREE.ConeGeometry(0.07, 0.45, 8), Q3.toon(0xF3E6C8), 0.02); h.position.set(0.25 * sx, 1.98, 0); h.rotation.z = -0.6 * sx; g.add(h); }
  } else { const hair = new THREE.Mesh(new THREE.SphereGeometry(0.215, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), hairC); hair.position.y = 1.72; g.add(hair); }
  if (o.cape) { const c = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.2), Q3.toon(o.cape, { side: THREE.DoubleSide })); c.position.set(0, 1.1, -0.28); c.rotation.x = 0.12; g.add(c); }
  const legs = [], arms = [];
  for (const sx of [-1, 1]) {
    const lp = new THREE.Group(); lp.position.set(0.12 * sx, 0.78, 0); g.add(lp);
    const l = Q3.ink(new THREE.CapsuleGeometry(0.09, 0.55, 4, 8), Q3.toon(0x5A4632), 0.02); l.position.y = -0.38; lp.add(l); legs.push(lp);
    const ap = new THREE.Group(); ap.position.set(0.3 * sx, 1.42, 0); g.add(ap);
    const a = Q3.ink(new THREE.CapsuleGeometry(0.07, 0.45, 4, 8), tunic, 0.02); a.position.y = -0.3; ap.add(a); arms.push(ap);
  }
  if (o.comb) { const cb = Q3.ink(new THREE.BoxGeometry(0.22, 0.06, 0.04), Q3.toon(0xE8D3A2), 0.01); cb.position.set(0, -0.6, 0.08); arms[1].add(cb); }
  if (o.oar) { const oar = Q3.ink(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 6), Q3.toon(0x8A5A2B), 0.01); oar.position.set(0, -0.6, 0.6); oar.rotation.x = 1.2; arms[1].add(oar); }
  Q3.scene.add(g);
  const P = { g, legs, arms, head };
  P.update = (t, mode = 'idle', ph = 0) => {
    const w = t * 6 + ph; legs.forEach(l => l.rotation.x = 0); arms.forEach(a => { a.rotation.x = 0; a.rotation.z = 0; }); g.position.y = P.baseY ?? 0;
    if (mode === 'sing') { arms[1].rotation.x = -2.2 + 0.2 * Math.sin(t * 3); arms[1].rotation.z = -0.5; arms[0].rotation.x = -1.2; arms[0].rotation.z = 0.6; }
    else if (mode === 'comb') { arms[1].rotation.x = -2.6; arms[1].rotation.z = -0.3 + 0.25 * Math.sin(t * 7 + ph); }
    else if (mode === 'row') { arms.forEach(a => a.rotation.x = -1.0 + 0.5 * Math.sin(w * 0.7)); }
    else if (mode === 'walk') { legs[0].rotation.x = 0.5 * Math.sin(w); legs[1].rotation.x = -0.5 * Math.sin(w); arms[0].rotation.x = -0.4 * Math.sin(w); arms[1].rotation.x = 0.4 * Math.sin(w); }
    else if (mode === 'cheer') { arms.forEach((a, i) => { a.rotation.x = Math.PI - 0.2; a.rotation.z = (i ? -0.4 : 0.4) + 0.15 * Math.sin(t * 9 + ph); }); g.position.y = (P.baseY ?? 0) + 0.12 * Math.max(0, Math.sin(t * 9 + ph)); }
    else arms.forEach(a => a.rotation.x = 0.1 * Math.sin(t * 2 + ph));
  };
  return P;
}

function longship() {
  const g = new THREE.Group();
  const geo = new THREE.BoxGeometry(10, 1.1, 2.6, 24, 2, 4), pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), u = x / 5, taper = 1 - Math.pow(Math.abs(u), 2.2);
    pos.setZ(i, pos.getZ(i) * Math.max(0.05, taper)); pos.setY(i, pos.getY(i) + 0.9 * Math.pow(Math.abs(u), 3));
    if (pos.getY(i) < 0) pos.setY(i, pos.getY(i) * (0.4 + 0.6 * taper));
  }
  geo.computeVertexNormals();
  const hull = Q3.ink(geo, Q3.toon(0x8A5A2B), 0.05); hull.position.y = 0.5; g.add(hull);
  for (const sd of [-1, 1]) {
    const curve = new THREE.CatmullRomCurve3([[4.8, 1.3], [5.5, 2.2], [5.6, 3.1], [5.1, 3.6]].map(([x, y]) => new THREE.Vector3(x * sd, y, 0)));
    const neck = Q3.ink(new THREE.TubeGeometry(curve, 20, 0.16, 8), Q3.toon(0x7A4A22), 0.03); g.add(neck);
    if (sd > 0) {
      const head = Q3.ink(new THREE.ConeGeometry(0.28, 0.8, 8), Q3.toon(0xC9442E), 0.03); head.position.set(4.7, 3.65, 0); head.rotation.z = Math.PI / 2; g.add(head);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshBasicMaterial({ color: 0xFFD43B })); eye.position.set(4.85, 3.78, 0.2); g.add(eye);
    }
  }
  const mast = Q3.ink(new THREE.CylinderGeometry(0.1, 0.12, 6, 8), Q3.toon(0x6A4A2A), 0.02); mast.position.y = 3.6; g.add(mast);
  const sailT = canvasTexV(256, 256, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#F4EEDC' : '#C9442E'; c.fillRect(i * w / 8, 0, w / 8, h); } });
  V.sail = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.4, 8, 4), new THREE.MeshToonMaterial({ map: sailT, side: THREE.DoubleSide })); V.sail.position.set(0, 4.3, 0.05); V.sail.rotation.y = Math.PI / 2; g.add(V.sail);
  const cols = [0xFFD43B, 0xC9442E, 0x2F6FB0, 0xF4EEDC];
  for (let i = 0; i < 7; i++) for (const sd of [-1, 1]) {
    const sh = Q3.ink(new THREE.CylinderGeometry(0.34, 0.34, 0.06, 16), Q3.toon(cols[(i + (sd > 0 ? 1 : 0)) % 4]), 0.02);
    sh.rotation.x = Math.PI / 2; sh.position.set(-3 + i, 1.25, sd * (1.0 + 0.1 * (1 - Math.abs((-3 + i) / 5)))); g.add(sh);
  }
  Q3.scene.add(g); return g;
}

function buildVikings() {
  Q3.init(0xA9D8F5);
  const S = Q3.scene; S.background = skyV(); S.fog = new THREE.Fog(0xDCEBF2, 70, 260);
  Q3.sun.position.set(-20, 30, 25); Q3.sun.intensity = 1.0; Q3.sun.color.setHex(0xFFF4E0);
  Object.assign(Q3.sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 140 }); Q3.sun.shadow.camera.updateProjectionMatrix();
  // water + shore
  V.water = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), Q3.toon(0x2F7FB8)); V.water.rotation.x = -Math.PI / 2; S.add(V.water);
  const shore = new THREE.Mesh(new THREE.BoxGeometry(70, 1, 26), Q3.toon(0x6FA35A)); shore.position.set(0, 0, 22); shore.receiveShadow = true; S.add(shore);
  const beach = new THREE.Mesh(new THREE.BoxGeometry(70, 0.8, 3), Q3.toon(0xD9C49A)); beach.position.set(0, -0.05, 8.5); S.add(beach);
  for (const [x, z, r, h] of [[-40, -55, 22, 34], [-12, -75, 26, 42], [22, -62, 22, 36], [48, -50, 18, 28], [-55, -20, 16, 22], [58, -18, 16, 24]]) mountain(x, z, r, h);
  // village
  V.houses = [longhouse(-8, 16, 0.1), longhouse(4, 19, -0.15, 8), longhouse(-16, 22, 0.3, 6)];
  for (const [x, z] of [[-24, 14], [14, 16], [18, 24], [-28, 26]]) pineV(x, z, 1.2);
  // bathhouse with steam
  const bath = Q3.ink(new THREE.BoxGeometry(3, 2, 3), Q3.toon(0x6A4A2A), 0.04); bath.position.set(9, 1.5, 12.5); S.add(bath);
  const bRoof = Q3.ink(new THREE.ConeGeometry(2.4, 1.4, 4), Q3.toon(0x5C9A48), 0.04); bRoof.rotation.y = Math.PI / 4; bRoof.position.set(9, 3.2, 12.5); S.add(bRoof);
  V.steam = []; for (let i = 0; i < 6; i++) { const s = Q3.glowSprite('#FFFFFF'); s.material.blending = THREE.NormalBlending; s.material.opacity = 0.6; S.add(s); V.steam.push(s); }
  V.tub = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.8, 0.7, 18), Q3.toon(0x8A5A2B)); V.tub.position.set(6.4, 0.85, 12.6); S.add(V.tub);
  // villagers (one combing)
  V.folk = [personV({ tunic: 0x4A6FA5 }), personV({ tunic: 0x8A3A2A, hair: 0xE8C468, comb: true }), personV({ tunic: 0x4F7A3A, helmet: true })];
  V.folk[0].g.position.set(-3, 0.5, 13); V.folk[1].g.position.set(-1, 0.5, 12.5); V.folk[1].g.rotation.y = 0.4; V.folk[2].g.position.set(1.5, 0.5, 13.5); V.folk[2].g.rotation.y = -0.4;
  // longship with rowers
  V.ship = longship(); V.ship.position.set(2, 0, -4); V.ship.rotation.y = 0.25;
  V.rowers = []; for (let i = 0; i < 3; i++) { const p = personV({ tunic: [0x4A6FA5, 0x8A3A2A, 0x4F7A3A][i], helmet: true, oar: true }); p.g.position.set(-2 + i * 1.6, 0.6, 0); p.g.rotation.y = -Math.PI / 2; V.ship.add(p.g); V.rowers.push(p); }
  // opera stage (horn myth) far to the right, own dark backdrop
  const st = new THREE.Group(); st.position.set(80, 0, 0); S.add(st); V.stage = st;
  const back = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), new THREE.MeshBasicMaterial({ color: 0x1A0E22, fog: false })); back.position.set(0, 10, -8); st.add(back);
  const floor = Q3.ink(new THREE.BoxGeometry(16, 1, 8), Q3.toon(0x6A3A1A), 0.05); floor.position.set(0, 0.5, -2); st.add(floor);
  for (const sd of [-1, 1]) { const cur = new THREE.Mesh(new THREE.BoxGeometry(4, 12, 0.4), Q3.toon(0xB01E2E)); cur.position.set(sd * 7, 6, -1); st.add(cur); }
  const valance = new THREE.Mesh(new THREE.BoxGeometry(18, 2, 0.4), Q3.toon(0xB01E2E)); valance.position.set(0, 11.5, -1); st.add(valance);
  V.spot = new THREE.SpotLight(0xFFF2C4, 2.2, 40, 0.35, 0.5); V.spot.position.set(0, 14, 10); V.spot.target.position.set(80, 1, -2); st.add(V.spot); S.add(V.spot.target);
  V.singer = personV({ tunic: 0x7A1FA2, horns: true, cape: 0xC9442E }); V.singer.g.position.set(80, 1, -2); V.singer.g.scale.setScalar(1.5); V.singer.baseY = 1;
  // Vinland (Canada) far left: turf houses on a green coast
  const vin = new THREE.Mesh(new THREE.BoxGeometry(50, 1, 40), Q3.toon(0x7FB565)); vin.position.set(-90, 0, 4); vin.receiveShadow = true; S.add(vin);
  V.turf = [];
  for (const [x, z, s] of [[-92, 2, 1.2], [-86, -2, 1], [-97, -4, 0.9]]) {
    const m = Q3.ink(new THREE.SphereGeometry(2.2, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), Q3.toon(0x5C9A48), 0.05); m.scale.set(1.6 * s, 0.8 * s, 1 * s); m.position.set(x, 0.5, z); S.add(m); V.turf.push(m);
    const d = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.0), new THREE.MeshBasicMaterial({ color: 0x2A1608 })); d.position.set(x, 1.0, z + 2.15 * s); S.add(d);
  }
  for (const [x, z] of [[-104, -8], [-80, -10], [-100, 10], [-76, 6]]) pineV(x, z, 1.4);
  V.vship = longship(); V.vship.position.set(-86, 0, 18); V.vship.rotation.y = 1.3; V.vship.scale.setScalar(0.7);
}

function vikUpdate(t, o = {}) {
  V.ship.position.y = 0.08 * Math.sin(t * 1.4); V.ship.rotation.z = 0.02 * Math.sin(t * 1.1); V.ship.position.x = 2 + (o.sail ? t * 0.3 % 8 : 0);
  V.sail.scale.z = 1; V.rowers.forEach((p, i) => p.update(t, 'row', i));
  V.folk[0].update(t, o.cheer ? 'cheer' : 'idle', 0); V.folk[1].update(t, 'comb', 1); V.folk[2].update(t, o.cheer ? 'cheer' : 'idle', 2);
  V.singer.update(t, 'sing');
  V.steam.forEach((s, i) => { const ph = (t * 0.35 + i / 6) % 1; s.position.set(9 + 0.5 * Math.sin(i * 2 + t), 3.6 + ph * 4, 12.5); s.scale.setScalar(1.5 + ph * 3); s.material.opacity = 0.55 * (1 - ph); });
}
