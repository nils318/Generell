// EP14 — 3D comic crash-test world: test hall with barrier + high-speed lights, toon cars with crumple zones,
// crash dummy with 3-point / lap belt, VFX (glass shards, sparks, smoke), 1959 Swedish street, windshield frit close-up.
const A = {};

function texA(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.anisotropy = 4; return t; }
const chevronTex = () => texA(256, 128, (g, w, h) => {
  g.fillStyle = '#FFD43B'; g.fillRect(0, 0, w, h); g.fillStyle = '#1A1033';
  for (let i = -2; i < 6; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64 + 32, 0); g.lineTo(i * 64 + 96, h); g.lineTo(i * 64 + 64, h); g.closePath(); g.fill(); }
});
const targetTex = () => texA(128, 128, (g) => {
  g.fillStyle = '#FFD43B'; g.beginPath(); g.arc(64, 64, 62, 0, 7); g.fill(); g.fillStyle = '#1A1033';
  for (const a of [0, Math.PI]) { g.beginPath(); g.moveTo(64, 64); g.arc(64, 64, 62, a, a + Math.PI / 2); g.closePath(); g.fill(); }
  g.lineWidth = 6; g.strokeStyle = '#1A1033'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.stroke();
});
// windshield with ceramic frit: solid black band at the edge, then a halftone dot gradient fading inwards
const fritTex = () => texA(1024, 512, (g, w, h) => {
  g.clearRect(0, 0, w, h); g.fillStyle = '#0B0B12'; const band = 46;
  g.fillRect(0, 0, w, band); g.fillRect(0, h - band, w, band); g.fillRect(0, 0, band, h); g.fillRect(w - band, 0, band, h);
  const step = 15;
  for (let k = 0; k < 7; k++) {
    const r = 6.8 * (1 - k / 7), d = band + 8 + k * step;
    for (let x = d; x <= w - d; x += step) { for (const y of [d, h - d]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }
    for (let y = d; y <= h - d; y += step) { for (const x of [d, w - d]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }
  }
});

function boxA(w, h, d, col, x, y, z, parent, ink = 0.03) { const m = Q3.ink(new THREE.BoxGeometry(w, h, d), Q3.toon(col), ink); m.position.set(x, y, z); parent.add(m); return m; }

function makeDummy(lapOnly) {
  const g = new THREE.Group(), yellow = Q3.toon(0xF2C230), dark = Q3.toon(0x2A2E36);
  const hip = new THREE.Group(); hip.position.y = 0.62; g.add(hip);
  const torso = Q3.ink(new THREE.CapsuleGeometry(0.2, 0.36, 4, 10), yellow, 0.025); torso.position.y = 0.3; hip.add(torso);
  const head = Q3.ink(new THREE.SphereGeometry(0.17, 16, 12), yellow, 0.025); head.position.y = 0.78; hip.add(head);
  const tgt = new THREE.Mesh(new THREE.CircleGeometry(0.075, 20), new THREE.MeshBasicMaterial({ map: targetTex() })); tgt.position.set(0.02, 0.8, 0.17); hip.add(tgt);
  const tgt2 = tgt.clone(); tgt2.position.set(0, 0.32, 0.205); tgt2.scale.setScalar(0.9); hip.add(tgt2);
  const legs = Q3.ink(new THREE.CapsuleGeometry(0.1, 0.5, 4, 8), yellow, 0.02); legs.rotation.z = Math.PI / 2; legs.position.set(0.32, 0.58, 0); g.add(legs);
  const arm = new THREE.Group(); arm.position.set(0, 0.5, 0.2); hip.add(arm);
  const a = Q3.ink(new THREE.CapsuleGeometry(0.06, 0.38, 4, 8), yellow, 0.02); a.rotation.z = Math.PI / 2 - 0.4; a.position.set(0.2, -0.05, 0); arm.add(a);
  // belts: diagonal shoulder strap (3-point) and/or lap strap
  if (!lapOnly) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.66, 0.08), dark); s.position.set(0.205, 0.32, 0); s.rotation.x = 0.62; hip.add(s); }
  const lap = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.48), dark); lap.position.set(0.2, 0.68, 0); g.add(lap);
  const seat = boxA(0.5, 0.12, 0.5, 0x3A3F4A, -0.02, 0.5, 0, g, 0.02); const back = boxA(0.12, 0.8, 0.5, 0x3A3F4A, -0.24, 0.9, 0, g, 0.02);
  return { g, hip, head, seat, back };
}

function makeCar(o = {}) {
  const col = o.color ?? 0xE0284A, g = new THREE.Group(), retro = !!o.retro;
  const cab = new THREE.Group(); g.add(cab);
  boxA(1.8, 0.62, 1.8, col, -0.3, 0.66, 0, cab);                       // cabin lower body
  boxA(0.08, 0.08, 1.62, retro ? 0xF4F1E8 : 0x1A1033, 0.5, 1.02, 0, cab, 0.01);
  const roof = boxA(1.25, 0.1, 1.62, retro ? 0xF4F1E8 : col, -0.45, 1.68, 0, cab);
  for (const [x, z] of [[0.48, 0.78], [0.48, -0.78], [-1.1, 0.78], [-1.1, -0.78]]) { const p = boxA(0.08, 0.66, 0.08, retro ? 0xF4F1E8 : 0x2A2E36, x, 1.33, z, cab, 0.01); if (x > 0) p.rotation.z = 0.42; }
  const glassM = new THREE.MeshBasicMaterial({ color: 0x9FD8F0, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide });
  for (const sd of [-1, 1]) { const gl = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.62), glassM); gl.position.set(-0.32, 1.33, 0.8 * sd); cab.add(gl); }
  // windshield with frit (also used for the close-up)
  A.fritMat = A.fritMat || new THREE.MeshBasicMaterial({ map: fritTex(), transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const ws = new THREE.Group(); ws.position.set(0.62, 1.34, 0); ws.rotation.z = 0.42; cab.add(ws);
  const wsGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 1.62), glassM); wsGlass.rotation.y = Math.PI / 2; ws.add(wsGlass);
  const wsFrit = new THREE.Mesh(new THREE.PlaneGeometry(0.74, 1.62), A.fritMat); wsFrit.rotation.y = Math.PI / 2; wsFrit.rotation.z = Math.PI / 2; wsFrit.scale.set(1.62 / 0.74, 0.74 / 1.62, 1); wsFrit.position.x = 0.004; ws.add(wsFrit);
  // steering wheel
  const sw = Q3.ink(new THREE.TorusGeometry(0.17, 0.035, 8, 20), Q3.toon(0x2A2E36), 0.01); sw.position.set(0.22, 1.12, 0.4); sw.rotation.y = Math.PI / 2; sw.rotation.x = 0.0; sw.rotation.z = 0; sw.rotation.order = 'YXZ'; sw.rotation.x = -0.5; cab.add(sw);
  // nose = front crumple zone, scaled along x from the cabin front
  const nose = new THREE.Group(); nose.position.x = 0.6; g.add(nose);
  const front = boxA(1.6, 0.55, 1.8, col, 0.8, 0.62, 0, nose);
  const hood = boxA(1.62, 0.1, 1.72, col, 0.8, 0.95, 0, nose);
  const bumper = boxA(0.16, 0.24, 1.9, retro ? 0xD8DEE6 : 0x2A2E36, 1.62, 0.45, 0, nose, 0.02);
  const grille = boxA(0.04, 0.22, 0.9, 0x2A2E36, 1.6, 0.72, 0, nose, 0.01);
  A.headGlows = A.headGlows || [];
  for (const sd of [-1, 1]) {
    const hl = Q3.ink(retro ? new THREE.CylinderGeometry(0.13, 0.13, 0.06, 18) : new THREE.BoxGeometry(0.06, 0.12, 0.34), Q3.toon(0xFFF6D0, { emissive: 0x806A30 }), 0.015);
    if (retro) hl.rotation.z = Math.PI / 2; hl.position.set(1.6, 0.74, 0.62 * sd); nose.add(hl);
    const gs = Q3.glowSprite('#FFF2B0'); gs.scale.setScalar(0.7); gs.position.set(1.7, 0.74, 0.62 * sd); nose.add(gs);
  }
  // tail = rear crumple zone
  const tail = new THREE.Group(); tail.position.x = -1.2; g.add(tail);
  boxA(1.0, 0.66, 1.8, col, -0.5, 0.66, 0, tail);
  boxA(0.14, 0.22, 1.9, retro ? 0xD8DEE6 : 0x2A2E36, -1.02, 0.45, 0, tail, 0.02);
  for (const sd of [-1, 1]) boxA(0.04, 0.12, 0.3, 0xE0284A, -1.0, 0.8, 0.62 * sd, tail, 0.01);
  // wheels
  const wheels = [];
  for (const [x, z] of [[1.35, 0.9], [1.35, -0.9], [-1.45, 0.9], [-1.45, -0.9]]) {
    const w = new THREE.Group(); w.position.set(x, 0.38, z); g.add(w);
    const tyre = Q3.ink(new THREE.CylinderGeometry(0.38, 0.38, 0.28, 20), Q3.toon(0x23252B), 0.02); tyre.rotation.x = Math.PI / 2; w.add(tyre);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.3, 14), Q3.toon(retro ? 0xF4F1E8 : 0xC9D2DC)); hub.rotation.x = Math.PI / 2; w.add(hub);
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.05, 0.31), Q3.toon(0x6A707C)); w.add(spoke);
    wheels.push(w);
  }
  const dummy = makeDummy(!!o.lapOnly); dummy.g.position.set(-0.45, 0.05, 0.4); dummy.g.scale.setScalar(1.0); cab.add(dummy.g);
  Q3.scene.add(g);
  const car = { g, nose, tail, hood, bumper, front, wheels, dummy, ws, cab, sw };
  // k: front crumple 0..1, kr: rear crumple 0..1, lean: dummy forward lean (rad)
  car.pose = (x, k = 0, kr = 0, lean = 0, spin = 0, z = 0) => {
    g.position.set(x, 0, z);
    nose.scale.set(1 - 0.62 * k, 1 - 0.08 * k, 1);
    hood.rotation.z = 0.5 * k; hood.position.y = 0.95 + 0.22 * k; hood.position.x = 0.8 - 0.1 * k;
    bumper.rotation.y = 0.25 * k; front.rotation.x = 0.06 * k;
    tail.scale.set(1 - 0.55 * kr, 1, 1);
    wheels.forEach(w => w.rotation.z = -spin);
    dummy.hip.rotation.z = -lean; dummy.head.rotation.z = -lean * 0.6;
  };
  return car;
}

function buildCrash() {
  Q3.init(0xDDE3EA);
  const S = Q3.scene; S.background = new THREE.Color(0x2A2F3A); S.fog = new THREE.Fog(0x2A2F3A, 40, 120);
  Q3.sun.position.set(-6, 18, 14); Q3.sun.intensity = 1.05;
  Object.assign(Q3.sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 80 }); Q3.sun.shadow.camera.updateProjectionMatrix();
  // --- test hall
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(160, 60), Q3.toon(0x8A909B)); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
  const lane = new THREE.Mesh(new THREE.PlaneGeometry(40, 3.2), Q3.toon(0x6A707C)); lane.rotation.x = -Math.PI / 2; lane.position.set(-18, 0.005, 0); lane.receiveShadow = true; S.add(lane);
  for (let i = 0; i < 16; i++) for (const sd of [-1, 1]) { const st = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.14), Q3.toon(0xFFD43B)); st.rotation.x = -Math.PI / 2; st.position.set(-36 + i * 2.4, 0.01, 1.7 * sd); S.add(st); }
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(160, 30), Q3.toon(0xE9ECEF)); wall.position.set(0, 15, -14); wall.receiveShadow = true; S.add(wall);
  const tgtM = new THREE.MeshBasicMaterial({ map: targetTex() });
  for (let i = 0; i < 9; i++) { const t = new THREE.Mesh(new THREE.CircleGeometry(1.1, 24), tgtM); t.position.set(-28 + i * 7, 6, -13.9); S.add(t); }
  const wallStripe = new THREE.Mesh(new THREE.PlaneGeometry(160, 1.2), new THREE.MeshBasicMaterial({ map: chevronTex() })); wallStripe.material.map.wrapS = THREE.RepeatWrapping; wallStripe.material.map.repeat.set(40, 1); wallStripe.position.set(0, 1.2, -13.9); S.add(wallStripe);
  // barrier block (face at x = -0.6)
  const bar = new THREE.Group(); S.add(bar);
  const blk = Q3.ink(new THREE.BoxGeometry(1.2, 1.8, 4.2), Q3.toon(0x9AA0AA), 0.05); blk.position.set(0, 0.9, 0); bar.add(blk);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.2), new THREE.MeshBasicMaterial({ map: chevronTex() })); face.rotation.y = -Math.PI / 2; face.position.set(-0.61, 0.9, 0); bar.add(face);
  // overhead high-speed lights + camera tripods
  A.lamps = [];
  for (let i = 0; i < 5; i++) {
    const lp = boxA(1.6, 0.25, 0.6, 0x2A2E36, -12 + i * 4, 9, 0, S, 0.02);
    const gl = Q3.glowSprite('#FFFFFF'); gl.scale.setScalar(4); gl.position.set(-12 + i * 4, 8.7, 0); S.add(gl); A.lamps.push(gl);
  }
  for (const [x, z] of [[2.5, -5], [-6, -6], [-12, -5]]) {
    const tri = new THREE.Group(); tri.position.set(x, 0, z); S.add(tri);
    for (let i = 0; i < 3; i++) { const l = Q3.ink(new THREE.CylinderGeometry(0.03, 0.03, 1.6, 6), Q3.toon(0x2A2E36), 0.01); l.position.set(0.3 * Math.cos(i * 2.1), 0.75, 0.3 * Math.sin(i * 2.1)); l.rotation.z = 0.2 * Math.cos(i * 2.1); l.rotation.x = -0.2 * Math.sin(i * 2.1); tri.add(l); }
    boxA(0.5, 0.35, 0.35, 0x1A1033, 0, 1.65, 0, tri, 0.02);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.2, 14), Q3.toon(0x3A6FD8)); lens.rotation.z = Math.PI / 2; lens.position.set(0, 1.65, 0); lens.lookAt(0, 1, 0); tri.add(lens);
    tri.lookAt(-1, 0, 0);
  }
  // --- cars
  A.car = makeCar({ color: 0xE0284A });                 // modern, 3-point belt
  A.old = makeCar({ color: 0x5FA3C8, retro: true, lapOnly: true }); // 1950s, lap belt only, rigid
  // --- VFX pools
  A.shards = []; const shardM = new THREE.MeshBasicMaterial({ color: 0xCFF3FF, transparent: true, opacity: 0.9, side: THREE.DoubleSide });
  for (let i = 0; i < 46; i++) { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.14 + hash(i) * 0.14, 0.03); sh.lineTo(0.05, 0.15 + hash(i + 7) * 0.12); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), shardM); m.visible = false; S.add(m); A.shards.push(m); }
  A.sparks = []; for (let i = 0; i < 40; i++) { const s = Q3.glowSprite(i % 3 ? '#FFB020' : '#FFF2B0'); s.visible = false; S.add(s); A.sparks.push(s); }
  A.smoke = []; for (let i = 0; i < 14; i++) { const s = Q3.glowSprite('#D8DCE2'); s.material.blending = THREE.NormalBlending; s.visible = false; S.add(s); A.smoke.push(s); }
  // --- 1959 Swedish street far left (falu-red houses, pines, sunny sky dome)
  const st = new THREE.Group(); st.position.set(-80, 0, 0); S.add(st); A.street = st;
  const sky = new THREE.Mesh(new THREE.SphereGeometry(45, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ map: texA(16, 256, (g) => { const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#3E8FD8'); gr.addColorStop(1, '#CDEBFA'); g.fillStyle = gr; g.fillRect(0, 0, 16, 256); }), side: THREE.BackSide, fog: false }));
  st.add(sky);
  const grass = new THREE.Mesh(new THREE.CircleGeometry(44, 32), Q3.toon(0x7FB565)); grass.rotation.x = -Math.PI / 2; grass.position.y = 0.01; grass.receiveShadow = true; st.add(grass);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(80, 6), Q3.toon(0x5A5F69)); road.rotation.x = -Math.PI / 2; road.position.y = 0.02; road.receiveShadow = true; st.add(road);
  for (let i = 0; i < 14; i++) { const d = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.16), Q3.toon(0xF4F1E8)); d.rotation.x = -Math.PI / 2; d.position.set(-26 + i * 4, 0.03, 0); st.add(d); }
  for (let i = 0; i < 6; i++) {
    const h = new THREE.Group(); h.position.set(-15 + i * 6, 0, -7 - (i % 2) * 1.5); st.add(h);
    boxA(4.2, 3, 3.2, 0xA8332A, 0, 1.5, 0, h, 0.04);
    const r = Q3.ink(new THREE.ConeGeometry(3.2, 1.6, 4), Q3.toon(0x3A2A2A), 0.04); r.rotation.y = Math.PI / 4; r.scale.set(1, 1, 0.8); r.position.y = 3.8; h.add(r);
    for (const x of [-1.1, 1.1]) { const w = boxA(0.8, 0.8, 0.06, 0xF4F1E8, x, 1.8, 1.62, h, 0.01); const wi = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshBasicMaterial({ color: 0x2F5E8A })); wi.position.set(x, 1.8, 1.66); h.add(wi); }
  }
  for (const [x, z] of [[-20, -9], [18, -10], [22, -6], [-24, -5]]) { const p = Q3.ink(new THREE.ConeGeometry(1.1, 4, 8), Q3.toon(0x2F5E3A), 0.04); p.position.set(x, 2, z); st.add(p); }
}

// deterministic crash simulation; ct = sim seconds relative to impact (negative = approaching)
function crashSim(car, ct, o = {}) {
  const v = o.v ?? 9, len = 1.72 + 0.6, face = -0.6, rigid = !!o.rigid;
  const x0 = face - len;                            // car centre at the moment the bumper touches
  const K = rigid ? 0.12 : 1, dur = 0.12;
  let x, k = 0, lean = 0, spin, pitch = 0;
  if (ct < 0) { x = x0 + v * ct; spin = (v * ct) / 0.38; }
  else {
    const u = clamp(ct / dur), ue = ease.out(u);
    k = K * ue; x = x0 + 1.6 * 0.62 * k;
    const rb = ease.out(seg(ct, dur, dur + 0.5)); x -= (rigid ? 0.9 : 0.35) * rb;
    pitch = 0.07 * Math.sin(Math.PI * clamp(ct / 0.45)) * (rigid ? 1.8 : 1);
    spin = -rb * 2;
    const peak = rigid ? 1.25 : 0.5, tp = rigid ? 0.1 : 0.16;
    lean = peak * Math.sin(Math.PI / 2 * clamp(ct / tp)) * (1 - 0.7 * ease.io(seg(ct, tp + 0.15, tp + 0.7)));
  }
  car.pose(x + (o.dx || 0), k, 0, lean, spin, o.z || 0); car.g.rotation.z = -pitch;
  car.impact = new THREE.Vector3(face - 0.05, 0.8, o.z || 0);
  return { k, lean, x };
}

function vfx(ct, at, on = true, strength = 1) {
  const dt = ct, G = -9.8;
  A.shards.forEach((m, i) => {
    m.visible = on && dt > 0 && dt < 2.5;
    if (!m.visible) return;
    const vx = -1.5 - 3.5 * hash(i + 1), vy = 1 + 4 * hash(i + 2), vz = (hash(i + 3) - 0.5) * 6;
    let y = at.y + 0.6 + vy * dt + 0.5 * G * dt * dt; const yb = Math.max(0.02, y);
    m.position.set(at.x + vx * dt * (y > 0.02 ? 1 : 0.6), yb, at.z + vz * dt);
    m.rotation.set(dt * 9 * hash(i + 4), dt * 7 * hash(i + 5), dt * 5);
  });
  A.sparks.forEach((s, i) => {
    const life = 0.25 + 0.4 * hash(i + 11), u = dt / life;
    s.visible = on && dt > 0 && u < 1; if (!s.visible) return;
    const vx = -2 - 6 * hash(i + 12), vy = 1 + 5 * hash(i + 13), vz = (hash(i + 14) - 0.5) * 9;
    s.position.set(at.x + vx * dt, Math.max(0.05, at.y - 0.3 + vy * dt + 0.5 * G * dt * dt), at.z + vz * dt);
    s.scale.setScalar(0.7 * strength * (1 - u)); s.material.opacity = 1 - u;
  });
  A.smoke.forEach((s, i) => {
    const t0 = 0.05 + 0.08 * i * hash(i + 21), u = (dt - t0) / 2.2;
    s.visible = on && u > 0 && u < 1; if (!s.visible) return;
    s.position.set(at.x - 0.4 - 1.4 * u * hash(i + 22), 0.4 + 1.6 * u + 0.5 * hash(i + 23), at.z + (hash(i + 24) - 0.5) * 3 * u);
    s.scale.setScalar(0.8 + 3.2 * u); s.material.opacity = 0.55 * (1 - u) * strength;
  });
}

function crashUpdate(t) { A.lamps.forEach((l, i) => l.material.opacity = 0.75 + 0.25 * Math.sin(t * 3 + i)); }
