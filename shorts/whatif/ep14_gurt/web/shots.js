// EP14 (DE) — Der Gurt, den Volvo verschenkt hat: Dreipunktgurt (Nils Bohlin 1959), Knautschzone (Béla Barényi), Frit-Punkte.
// 3D comic crash-test hall with slow-motion crashes + VFX, 2D Quix as engineer / crash-test dummy.
window.EPISODE = {
  series: 'QUIX', badge: 'AUTO',
  title: ['VERSCHENKT?!', 'DIE ERFINDUNG IN JEDEM AUTO'],
  noSubsCues: [],
  followText: 'FOLG MIR FÜR MEHR AUTO-WISSEN',
  build() {
    const L = C;
    buildCrash();
    Object.assign(T, {
      hook2: L('hook2').s - 0.12, old: L('old').s - 0.12, bohlin: L('bohlin').s - 0.12, roast1: L('roast1').s - 0.3,
      belt: L('belt').s - 0.12, free: L('free').s - 0.12, lives: L('lives').s - 0.12, roast2: L('roast2').s - 0.3,
      crumple: L('crumple').s - 0.12, crash: L('crash').s - 0.12, roast3: L('roast3').s - 0.3, dots: L('dots').s - 0.12,
      dots2: L('dots2').s - 0.12, roast4: L('roast4').s - 0.3,
    });
    const l3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
    const look = (p, tg, fov, shake = 0) => {
      p = p.slice(); if (shake) { p[0] += shake * (hash(Math.floor(T._t * 60)) - 0.5); p[1] += shake * (hash(Math.floor(T._t * 60) + 9) - 0.5); }
      Q3.look(p, tg, fov);
    };
    const CAM = {
      hall:   [[-7.5, 3.4, 11], [-2.6, 1.0, 0], 40],
      side:   [[-2.6, 1.5, 7.6], [-2.6, 0.9, 0], 38],
      low:    [[-11, 0.55, 2.6], [-2.2, 0.9, 0], 42],
      street: [[-86, 2.2, 10], [-80, 1.1, 0], 40],
      shield: [[-4.6, 1.95, 1.75], [-7.35, 1.32, 0.25], 30],
    };
    const cam = (a, b = a, k = 0, shake = 0) => { const A_ = CAM[a], B_ = CAM[b], e = ease.io(clamp(k)); look(l3(A_[0], B_[0], e), l3(A_[1], B_[1], e), lerp(A_[2], B_[2], e), shake); };
    // park both cars out of the way, then pose the ones a shot needs
    const park = () => { A.car.pose(-30, 0, 0, 0, 0, -8); A.car.g.rotation.z = 0; A.old.pose(-40, 0, 0, 0, 0, -8); A.old.g.rotation.z = 0; vfx(-1, new THREE.Vector3(), false); };
    const frame = t => { T._t = t; crashUpdate(t); park(); };
    // slow-mo crash clock: real time until impact, then `slow`
    const clock = (t, tImp, slow = 0.16) => t < tImp ? Math.max(-1.3, t - tImp) : (t - tImp) * slow;
    const bang = (t, tImp, word = 'KRACH!') => {   // comic impact burst
      const a = seg(t, tImp, tImp + 0.12) * (1 - seg(t, tImp + 0.9, tImp + 1.2)); if (a <= 0) return;
      ctx.save(); ctx.translate(560, 820); ctx.rotate(-0.12); ctx.scale(ease.back(clamp(a)), ease.back(clamp(a)));
      ctx.beginPath(); for (let i = 0; i < 28; i++) { const r = i % 2 ? 150 : 270 + 30 * hash(i); const an = i / 28 * Math.PI * 2; ctx.lineTo(Math.cos(an) * r * 1.3, Math.sin(an) * r); }
      ctx.closePath(); ctx.fillStyle = '#FFD43B'; ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.fill(); ctx.stroke();
      txt(ctx, word, 0, 10, { size: 120, font: 'Bungee', color: '#FF3B5C', stroke: 16 }); ctx.restore();
    };
    const flash = (t, tImp) => { const a = 1 - seg(t, tImp, tImp + 0.18); if (t >= tImp && a > 0) { ctx.fillStyle = `rgba(255,255,255,${0.85 * a})`; ctx.fillRect(0, 0, W, H); } };
    const Q2 = (t, o) => quix(t, Object.assign({ x: 200, y: 1430, s: 0.85, expr: 'cool', pose: 'idle', outfit: 'engineer', look: [0.6, -0.4] }, o));
    const BIG = { x: 540, y: 1440, s: 1.4 };
    const dim = a => { ctx.fillStyle = `rgba(10,14,28,${a})`; ctx.fillRect(0, 0, W, H); };
    const chipAt = (s, x, y, a, dot, size = 46) => chip(ctx, s, x, y, a, dot, size);
    const P3 = (x, y, z) => Q3.project(new THREE.Vector3(x, y, z));
    const punchline = (s, t, t0, col = '#FF3B5C', y = 360, size = 60) => {
      const a = pop(t, t0, 0.35); if (a <= 0) return;
      ctx.save(); ctx.translate(540, y); ctx.rotate(-0.05 + 0.02 * Math.sin(t * 9)); ctx.scale(a, a);
      ctx.font = `${size}px Bungee`; const lines = s.split('\n'); const w = Math.max(...lines.map(l => ctx.measureText(l).width)) + 90, h = size * 1.5 * lines.length + 40;
      ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 36); ctx.fill(); ctx.stroke();
      lines.forEach((l, i) => txt(ctx, l, 0, -h / 2 + size * 1.1 + i * size * 1.5, { size, font: 'Bungee', color: '#fff', stroke: 10 }));
      ctx.restore();
    };
    const counter = (label, value, x, y, a, col = '#FFD43B') => {
      if (a <= 0) return;
      ctx.save(); ctx.translate(x, y); ctx.scale(Math.min(1, a), Math.min(1, a));
      ctx.font = '96px Bungee'; const cw = Math.max(620, Math.min(1000, ctx.measureText(value).width + 110));
      pill(ctx, 0, 0, cw, 190, '#0E1A2E', col, 10);
      txt(ctx, value, 0, -16, { size: 96, font: 'Bungee', color: col, shadow: false });
      txt(ctx, label, 0, 58, { size: 38, font: 'Lilita', color: '#fff', shadow: false });
      ctx.restore();
    };
    const recDot = t => {   // high-speed camera HUD
      ctx.save(); ctx.globalAlpha = 0.9; if (Math.floor(t * 2) % 2 === 0) { ctx.fillStyle = '#FF2E4D'; ctx.beginPath(); ctx.arc(840, 250, 16, 0, 7); ctx.fill(); }
      txt(ctx, '1000 FPS', 940, 252, { size: 34, font: 'Bungee', color: '#fff', stroke: 8 }); ctx.restore();
    };
    const jetGag = (t, t0) => {   // fighter jet, canopy pops, seat + pilot shoot up, parachute opens
      const a = ease.out(seg(t, t0, t0 + 0.3)); if (a <= 0) return;
      const u = t - t0, jx = 540 + 120 * Math.sin(u * 0.8), jy = 700;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(jx, jy); ctx.lineJoin = 'round';
      ctx.fillStyle = '#9AA6B8'; ctx.strokeStyle = INK; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(-260, 10); ctx.lineTo(200, -10); ctx.quadraticCurveTo(280, 0, 200, 22); ctx.lineTo(-260, 34); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-40, 20); ctx.lineTo(-170, 120); ctx.lineTo(-110, 120); ctx.lineTo(40, 22); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-230, 10); ctx.lineTo(-280, -80); ctx.lineTo(-230, -80); ctx.lineTo(-180, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
      const e = seg(t, t0 + 0.5, t0 + 1.6), sy = jy - 30 - 520 * ease.out(e), sx = jx + 60 - 40 * e;
      if (e > 0) {
        ctx.save(); ctx.translate(sx, sy);
        if (e > 0.55) { const pa = ease.back(seg(e, 0.55, 0.85)); ctx.save(); ctx.scale(pa, pa); ctx.fillStyle = '#FF7A1A'; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, -170, 150, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#F4F1E8'; ctx.beginPath(); ctx.arc(0, -170, 150, Math.PI * 1.33, Math.PI * 1.66); ctx.lineTo(0, -170); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.lineWidth = 4; for (const x of [-140, 0, 140]) { ctx.beginPath(); ctx.moveTo(x, -170); ctx.lineTo(0, -10); ctx.stroke(); } ctx.restore(); }
        ctx.fillStyle = '#3A3F4A'; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-40, -40, 80, 90, 12); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#F2C230'; ctx.beginPath(); ctx.arc(0, -55, 30, 0, 7); ctx.fill(); ctx.stroke();
        if (e < 0.5) { ctx.fillStyle = 'rgba(255,170,40,0.9)'; ctx.beginPath(); ctx.moveTo(-26, 50); ctx.lineTo(0, 140 + 30 * Math.sin(t * 40)); ctx.lineTo(26, 50); ctx.closePath(); ctx.fill(); }
        ctx.restore();
      }
    };
    const patentDoc = (t, t0, tStamp) => {
      const a = ease.out(seg(t, t0, t0 + 0.4)); if (a <= 0) return;
      ctx.save(); ctx.translate(540, 800 + 60 * (1 - a)); ctx.rotate(-0.04); ctx.globalAlpha = a;
      ctx.fillStyle = '#F6F0DE'; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(-300, -380, 600, 760, 18); ctx.fill(); ctx.stroke();
      txt(ctx, 'PATENT', 0, -290, { size: 74, font: 'Bungee', color: INK, shadow: false });
      txt(ctx, 'DREIPUNKT-', 0, -200, { size: 44, font: 'Lilita', color: '#5A4A3A', shadow: false });
      txt(ctx, 'SICHERHEITSGURT', 0, -150, { size: 44, font: 'Lilita', color: '#5A4A3A', shadow: false });
      ctx.strokeStyle = '#3A3F4A'; ctx.lineWidth = 6;   // little belt diagram
      ctx.beginPath(); ctx.arc(0, -40, 34, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.roundRect(-55, 0, 110, 170, 30); ctx.stroke();
      ctx.lineWidth = 14; ctx.strokeStyle = '#E0284A'; ctx.beginPath(); ctx.moveTo(48, 10); ctx.lineTo(-48, 160); ctx.moveTo(-60, 150); ctx.lineTo(60, 150); ctx.stroke();
      ctx.fillStyle = 'rgba(90,74,58,0.35)'; for (let i = 0; i < 5; i++) ctx.fillRect(-230, 230 + i * 26, 460 - (i % 2) * 120, 10);
      ctx.restore();
      stamp('FREI FÜR ALLE', 540, 820, t, tStamp, 999, '#2BD47D', 92, -0.16);
    };
    const shieldDiagram = (t, t0, tHeat) => {   // cross-section of the windshield edge: sun, black frit, glue bead; then heat gradient
      const a = ease.out(seg(t, t0, t0 + 0.4)); if (a <= 0) return;
      ctx.save(); ctx.globalAlpha = a;
      ctx.fillStyle = 'rgba(14,26,46,0.94)'; ctx.strokeStyle = '#5CE1FF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(70, 520, 940, 720, 40); ctx.fill(); ctx.stroke();
      const gx0 = 150, gx1 = 930, gy = 900;
      // body flange + glue
      ctx.fillStyle = '#E0284A'; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.rect(gx0, gy + 70, 330, 50); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#F2D46B'; ctx.beginPath(); ctx.ellipse(gx0 + 170, gy + 52, 70, 26, 0, 0, 7); ctx.fill(); ctx.stroke();
      txt(ctx, 'KLEBER', gx0 + 170, gy + 175, { size: 40, font: 'Bungee', color: '#F2D46B', stroke: 8 });
      // glass slab
      ctx.fillStyle = 'rgba(160,220,245,0.55)'; ctx.beginPath(); ctx.rect(gx0, gy, gx1 - gx0, 26); ctx.fill(); ctx.stroke();
      // frit band + dots on the underside
      ctx.fillStyle = '#0B0B12'; ctx.fillRect(gx0, gy + 26, 260, 10);
      for (let i = 0; i < 9; i++) { const r = 9 * (1 - i / 9); ctx.beginPath(); ctx.arc(gx0 + 280 + i * 26, gy + 31, r, 0, 7); ctx.fill(); }
      txt(ctx, 'SCHWARZER RAND + PUNKTE', 540, gy - 210, { size: 40, font: 'Bungee', color: '#fff', stroke: 8 });
      // sun rays: blocked at the band, pass through the clear glass
      const sunX = 230, sunY = 620; ctx.fillStyle = '#FFD43B'; ctx.beginPath(); ctx.arc(sunX, sunY, 48, 0, 7); ctx.fill(); ctx.stroke();
      for (let i = 0; i < 4; i++) {
        const tx = gx0 + 70 + i * 200, k = clamp((t - t0 - 0.3 - i * 0.12) * 1.6), blocked = tx < gx0 + 270;
        const ex = lerp(sunX, tx, k), ey = lerp(sunY, blocked ? gy - 2 : gy + 140, k);
        ctx.strokeStyle = blocked ? '#FFB020' : 'rgba(255,212,59,0.6)'; ctx.lineWidth = 8; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(sunX, sunY); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash([]);
        if (blocked && k >= 1) txt(ctx, '✕', tx, gy - 30, { size: 54, font: 'Bungee', color: '#FF3B5C', stroke: 8 });
      }
      // heat gradient bar
      const h = ease.out(seg(t, tHeat, tHeat + 0.6));
      if (h > 0) {
        ctx.globalAlpha = a * h; const g = ctx.createLinearGradient(gx0, 0, gx1, 0); g.addColorStop(0, '#FF3B5C'); g.addColorStop(0.35, '#FFB020'); g.addColorStop(1, '#5CE1FF');
        ctx.fillStyle = g; ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(gx0, gy + 230, gx1 - gx0, 40, 20); ctx.fill(); ctx.stroke();
        txt(ctx, 'HEISS', gx0 + 70, gy + 310, { size: 34, font: 'Bungee', color: '#FF3B5C', stroke: 7 });
        txt(ctx, 'SANFTER ÜBERGANG', 560, gy + 310, { size: 34, font: 'Bungee', color: '#FFD43B', stroke: 7 });
        txt(ctx, 'KÜHL', gx1 - 60, gy + 310, { size: 34, font: 'Bungee', color: '#5CE1FF', stroke: 7 });
      }
      ctx.restore();
    };

    // crash timings
    const tImpHook = 1.05;
    const tImpOld = WF('old', 'unfall') - 0.05;
    const tImpCrash = WF('crash', 'zerknautschen') - 0.1;

    const shots = [
      { a: 0, b: T.hook2, name: 'hook',
        draw: t => {
          frame(t); const ct = clock(t, tImpHook, 0.14); const s = crashSim(A.car, ct); vfx(ct, A.car.impact, true);
          const k = seg(t, 0, tImpHook);
          if (t < tImpHook) cam('low', 'side', ease.in(k) * 0.4, 0); else cam('side', 'side', 0, (1 - seg(t, tImpHook, tImpHook + 0.6)) * 0.35);
          Q3.render(ctx); recDot(t); flash(t, tImpHook); bang(t, tImpHook);
          if (t > tImpHook) speedLines(0.25 * (1 - seg(t, tImpHook, tImpHook + 1)), t, true);
          stamp('VERSCHENKT', 540, 560, t, WF('hook', 'verschenkt') - 0.05, T.hook2 + 0.4, '#2BD47D', 130, -0.12);
        },
        post: t => glitch(1 - seg(t, 0, 0.25), Math.floor(t * 30)) },
      { a: T.hook2, b: T.intro, name: 'hook2',
        draw: t => {
          frame(t); const ct = 0.12 + (t - T.hook2) * 0.12; crashSim(A.car, ct); vfx(clock(t, tImpHook, 0.14), A.car.impact, true, 0.6);
          const cx = A.car.g.position.x - 0.45;
          look([cx + 1.0, 1.8, 4.8], [cx + 0.1, 1.15, 0.4], 30); Q3.render(ctx); recDot(t);
          const [hx, hy] = P3(cx + 0.12, 1.0, 0.62);
          bigLabel(ctx, 'GURT HÄLT', 760, 1180, hx, hy, pop(t, T.hook2 + 0.2, 0.4), 56);
          chipAt('DU LEBST NOCH', 540, 720, pop(t, WF('hook2', 'lebst') - 0.1, 0.35), '#2BD47D', 54);
        } },
      { a: T.intro, b: T.old, name: 'intro',
        draw: t => {
          const cd = WF('intro', 'crashtestdummy');
          frame(t); A.car.pose(-2.9, 0); cam('hall', 'hall'); Q3.render(ctx); dim(0.4);
          const outfit = t < cd - 0.15 ? 'engineer' : 'dummy';
          Q2(t, { ...BIG, outfit, expr: outfit === 'dummy' ? 'shock' : 'smug', pose: outfit === 'dummy' ? 'shrug' : 'hips', belt: outfit === 'dummy' ? clamp((t - cd) * 2) : 0, look: [0, -0.2], boing: boing(t, T.intro + 0.05, 0.3) });
          if (Math.abs(t - (cd - 0.15)) < 0.35) sparkle(ctx, 540, 1100, 260 * (1 - Math.abs(t - (cd - 0.15)) / 0.35), 1);
          const tagA = pop(t, WF('intro', 'quix') - 0.1, 0.45);
          if (tagA > 0) {
            ctx.save(); ctx.translate(540, 380); ctx.scale(tagA, tagA); ctx.rotate(-0.04);
            txt(ctx, 'QUIX', 0, 0, { size: 210, font: 'Bungee', color: '#FFD43B', stroke: 26, glow: '#FFD43B', glowBlur: 40 });
            pill(ctx, 0, 150, 520, 74, '#fff', INK, 7); txt(ctx, 'ERKLÄRT AUTOS', 0, 154, { size: 40, font: 'Lilita', color: INK, shadow: false });
            ctx.restore();
          }
        } },
      { a: T.old, b: T.bohlin, name: 'old',
        draw: t => {
          frame(t); const ct = clock(t, tImpOld, 0.18); crashSim(A.old, ct, { rigid: true, v: 7 }); vfx(ct, A.old.impact, true, 0.8);
          const cx = A.old.g.position.x;
          if (t < tImpOld) cam('hall', 'side', seg(t, T.old, tImpOld)); else look([cx + 0.6, 1.6, 4.6], [cx - 0.1, 1.15, 0.3], 34, (1 - seg(t, tImpOld, tImpOld + 0.5)) * 0.3);
          Q3.render(ctx); flash(t, tImpOld); recDot(t); bang(t, tImpOld, 'AUTSCH!');
          chipAt('FRÜHER: NUR BECKENGURT', 540, 330, pop(t, WF('old', 'beckengurt') - 0.15, 0.35), '#5FA3C8', 46);
          if (t > tImpOld + 0.2) { const [hx, hy] = P3(cx - 0.3, 1.5, 0.45); bigLabel(ctx, 'KLAPPT NACH VORNE', 540, 520, hx, hy, pop(t, WF('old', 'oberkörper') - 0.1, 0.4), 50); }
          Q2(t, { outfit: 'engineer', pose: 'think', expr: 'worried', x: 880, look: [-0.6, -0.3] });
        } },
      { a: T.bohlin, b: T.roast1, name: 'bohlin',
        draw: t => {
          frame(t); const dx = -96 + (t - T.bohlin) * 4.5; A.old.pose(dx, 0, 0, 0, (t - T.bohlin) * 12, 1.4); A.old.g.rotation.z = 0;
          cam('street', 'street'); Q3.render(ctx);
          counter('VOLVO HOLT NILS BOHLIN', '1958', 540, 420, pop(t, WF('bohlin', 'volvo') - 0.1, 0.35));
          const ts = WF('bohlin', 'schleudersitze');
          if (t > ts - 0.3) { dim(0.45 * ease.out(seg(t, ts - 0.3, ts))); jetGag(t, ts - 0.2); chipAt('VORHER: SCHLEUDERSITZE', 540, 330, pop(t, ts - 0.1, 0.35), '#FF7A1A', 46); }
          Q2(t, { outfit: 'engineer', pose: 'point', expr: 'happy', look: [0.6, -0.5] });
        } },
      { a: T.roast1, b: T.belt, name: 'roast1',
        draw: t => {
          const gk = WF('roast1', 'geklappt');
          frame(t); cam('street', 'street'); Q3.render(ctx); dim(0.45);
          Q2(t, { ...BIG, outfit: 'engineer', expr: t < gk ? 'curious' : 'smug', pose: t < gk ? 'shrug' : 'thumb', boing: boing(t, gk - 0.1, 0.4) });
          punchline('VOM SCHLEUDERSITZ\nZUM GURT', t, WF('roast1', 'autos') - 0.2, '#FF7A1A', 380, 56);
        } },
      { a: T.belt, b: T.free, name: 'belt',
        draw: t => {
          frame(t); A.car.pose(-2.9, 0); const cx = -2.9 - 0.45;
          look([cx + 0.3, 1.6, 3.3], [cx, 1.2, 0.4], 32); Q3.render(ctx); dim(0.35);
          const tb = WF('belt', 'gurt'), td = WF('belt', 'drei');
          Q2(t, { ...BIG, outfit: 'dummy', expr: 'happy', pose: 'thumb', belt: clamp((t - tb + 0.1) * 1.5) });
          const pts = [[540 + 1.4 * 132, 1440 - 60 * 1.4 - 1.4 * 300 + 60 * 1.4], [540 - 1.4 * 125, 1440 - 1.4 * 70], [540 + 1.4 * 140, 1440 - 1.4 * 80]];
          pts.forEach(([x, y], i) => { const a = pop(t, td - 0.1 + i * 0.25, 0.35); if (a <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(a, a); ctx.fillStyle = '#2BD47D'; ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, 44, 0, 7); ctx.fill(); ctx.stroke(); txt(ctx, String(i + 1), 0, 4, { size: 52, font: 'Bungee', color: '#fff', stroke: 8 }); ctx.restore(); });
          chipAt('SCHULTER + BECKEN', 540, 330, pop(t, WF('belt', 'schulter') - 0.1, 0.35), '#E0284A', 50);
          chipAt('3 PUNKTE', 540, 440, pop(t, td - 0.1, 0.35), '#2BD47D', 54);
          chipAt('MIT EINER HAND ZU', 540, 550, pop(t, WF('belt', 'hand') - 0.1, 0.35), '#FFD43B', 46);
        } },
      { a: T.free, b: T.lives, name: 'free',
        draw: t => {
          frame(t); cam('street', 'street'); Q3.render(ctx); dim(0.5);
          patentDoc(t, WF('free', 'patent') - 0.3, WF('free', 'kostenlos') - 0.1);
          chipAt('JEDER HERSTELLER', 540, 330, pop(t, WF('free', 'hersteller') - 0.1, 0.35), '#2BD47D', 50);
          Q2(t, { outfit: 'engineer', pose: 'cheer', expr: 'happy' });
        } },
      { a: T.lives, b: T.roast2, name: 'lives',
        draw: t => {
          frame(t); A.car.pose(-2.9, 0); cam('hall', 'low', seg(t, T.lives, T.roast2) * 0.5); Q3.render(ctx); dim(0.35);
          const tm = WF('lives', 'million'), n = Math.round(1000000 * ease.out(seg(t, tm - 1.0, tm + 0.3)));
          counter('GERETTETE LEBEN (SCHÄTZUNG VOLVO)', (n >= 1000000 ? 'ÜBER ' : '') + n.toLocaleString('de-DE'), 540, 520, pop(t, tm - 1.1, 0.35), '#2BD47D');
          if (n >= 1000000) for (let i = 0; i < 6; i++) sparkle(ctx, 540 + 420 * Math.cos(i + t * 2), 520 + 140 * Math.sin(i * 1.7 + t * 2), 30 + 20 * Math.sin(t * 9 + i), 1);
          Q2(t, { outfit: 'dummy', belt: 1, pose: 'cheer', expr: 'happy' });
        } },
      { a: T.roast2, b: T.crumple, name: 'roast2',
        draw: t => {
          const lk = WF('roast2', 'ladekabel');
          frame(t); cam('hall', 'hall'); Q3.render(ctx); dim(0.45);
          Q2(t, { ...BIG, outfit: 'engineer', expr: 'smug', pose: 'point', look: [0.4, 0.3], boing: boing(t, lk - 0.1, 0.4) });
          punchline('GELD FÜRS\nLADEKABEL?!', t, lk - 0.25, '#7B5CFF', 380);
        } },
      { a: T.crumple, b: T.crash, name: 'crumple',
        draw: t => {
          frame(t); A.car.pose(-2.9, 0); cam('hall', 'side', seg(t, T.crumple, T.crash) * 0.7); Q3.render(ctx);
          chipAt('IM SELBEN JAHR: 1959', 540, 330, pop(t, WF('crumple', 'jahr') - 0.1, 0.35), '#FFD43B', 48);
          chipAt('KNAUTSCHZONE', 540, 440, pop(t, WF('crumple', 'knautschzone') - 0.1, 0.35), '#E0284A', 58);
          chipAt('BÉLA BARÉNYI · MERCEDES', 540, 550, pop(t, WF('crumple', 'barényi') - 0.2, 0.35), '#C9D2DC', 44);
          Q2(t, { outfit: 'engineer', pose: 'point', expr: 'cool', x: 880, look: [-0.6, -0.4] });
        } },
      { a: T.crash, b: T.roast3, name: 'crash',
        draw: t => {
          frame(t); const ct = clock(t, tImpCrash, 0.1); crashSim(A.car, ct, { v: 6 }); vfx(ct, A.car.impact, true);
          cam('side', 'side', 0, (t > tImpCrash ? 1 - seg(t, tImpCrash, tImpCrash + 0.5) : 0) * 0.3); Q3.render(ctx); flash(t, tImpCrash); recDot(t); bang(t, tImpCrash, 'KNIRSCH!');
          const x = A.car.g.position.x, k = clamp(ct / 0.12);
          const zA = pop(t, WF('crash', 'vorne') - 0.1, 0.4), cA = pop(t, WF('crash', 'kabine') - 0.1, 0.4);
          const [fx, fy] = P3(x + 0.6 + 1.0 * (1 - 0.62 * k), 0.8, 0.95), [rx, ry] = P3(x - 1.75, 0.8, 0.95), [mx, my] = P3(x - 0.3, 1.2, 0.95);
          bigLabel(ctx, 'KNAUTSCHT', 720, 520, fx, fy, zA, 46);
          bigLabel(ctx, 'KNAUTSCHT', 300, 640, rx, ry, pop(t, WF('crash', 'hinten') - 0.1, 0.4), 46);
          bigLabel(ctx, 'KABINE BLEIBT HART', 540, 1160, mx, my, cA, 46);
          chipAt('SCHLUCKT DIE WUCHT', 540, 330, pop(t, WF('crash', 'wucht') - 0.1, 0.35), '#FFB020', 50);
        } },
      { a: T.roast3, b: T.dots, name: 'roast3',
        draw: t => {
          const pm = WF('roast3', 'pommes');
          frame(t); crashSim(A.car, 1.5, { v: 6 }); cam('side', 'hall', 0.3); Q3.render(ctx); dim(0.4);
          Q2(t, { ...BIG, outfit: 'dummy', belt: 1, expr: t < pm ? 'happy' : 'smug', pose: t < pm ? 'cheer' : 'hips', boing: boing(t, pm - 0.1, 0.4) });
          punchline('DEIN AUTO OPFERT\nSICH FÜR DICH', t, WF('roast3', 'opfert') - 0.15, '#E0284A', 360, 54);
          if (t > pm - 0.2) chipAt('DEIN KUMPEL: KEINE POMMES', 540, 560, pop(t, pm - 0.2, 0.35), '#FFD43B', 44);
        } },
      { a: T.dots, b: T.roast4, name: 'dots',
        draw: t => {
          frame(t); A.car.pose(-8, 0); cam('shield', 'shield');
          const z = ease.io(seg(t, T.dots, T.dots + 1.2)); Q3.cam.fov = lerp(36, 26, z); Q3.cam.updateProjectionMatrix(); Q3.render(ctx);
          const [ex, ey] = [560, 760];
          bigLabel(ctx, 'SCHWARZE PUNKTE', 540, 420, ex, ey, pop(t, WF('dots', 'punkte') - 0.1, 0.4), 52);
          if (t < T.dots2) chipAt('DARUNTER: KLEBER', 540, 600, pop(t, WF('dots', 'klebt') - 0.15, 0.35), '#F2D46B', 48);
          if (t > T.dots2) shieldDiagram(t, T.dots2, WF('dots2', 'gleichmäßig') - 0.2);
          Q2(t, { outfit: 'engineer', pose: 'point', expr: 'curious', x: 880, look: [-0.6, -0.5] });
        } },
      { a: T.roast4, b: T.outro, name: 'roast4',
        draw: t => {
          const ga = WF('roast4', 'gruppenarbeit');
          frame(t); A.car.pose(-8, 0); cam('shield', 'shield'); Q3.cam.fov = 26; Q3.cam.updateProjectionMatrix(); Q3.render(ctx); dim(0.45);
          Q2(t, { ...BIG, outfit: 'engineer', expr: 'smug', pose: 'hips', boing: boing(t, ga - 0.1, 0.4) });
          punchline('PUNKTE ARBEITEN\nHÄRTER ALS DU', t, WF('roast4', 'härter') - 0.2, '#0B0B12', 380, 56);
        } },
      { a: T.outro, b: T.end + 1, name: 'outro',
        draw: t => {
          frame(t); A.car.pose(-2.9, 0); cam('hall', 'hall'); Q3.render(ctx); dim(0.35);
          Q2(t, { ...BIG, outfit: 'engineer', expr: t < WF('outro', 'detail') ? 'cool' : 'curious', pose: t < WF('outro', 'detail') ? 'hips' : 'shrug', glow: 0.5 + 0.5 * Math.sin(t * 4), boing: boing(t, T.outro + 0.05, 0.3) });
          const ea = pop(t, C('outro').e + 0.05, 0.45);
          if (ea > 0) {
            ctx.save(); ctx.translate(540, 250); ctx.scale(ea, ea); pill(ctx, 0, 0, 700, 150, '#FFD43B', INK, 10);
            txt(ctx, 'KOMMENTAR ↓', 0, 8, { size: 84, font: 'Bungee', color: INK, shadow: false }); ctx.restore();
            txt(ctx, EP.followText, 540, 385, { size: 50, font: 'Lilita', color: '#fff', stroke: 12, alpha: ea });
          }
        } },
    ];

    const sfx = [
      ['whoosh', 0.2, 0.8], ['hit_big', tImpHook - 0.02], ['crunch', tImpHook], ['glass', tImpHook + 0.02], ['stamp', WF('hook', 'verschenkt') - 0.05],
      ['ding', WF('hook2', 'lebst') - 0.1],
      ['sparkle', WF('intro', 'crashtestdummy') - 0.25],
      ['pop', WF('old', 'beckengurt') - 0.15], ['hit_big', tImpOld - 0.02], ['crunch', tImpOld], ['glass', tImpOld + 0.02], ['bonk', tImpOld + 0.25],
      ['stamp', WF('bohlin', 'volvo') - 0.05], ['whoosh', WF('bohlin', 'schleudersitze') + 0.3], ['pop', WF('bohlin', 'schleudersitze') + 1.0],
      ['scratch', L('roast1').s - 0.35], ['rimshot', C('roast1').e + 0.05],
      ['click', WF('belt', 'gurt')], ['pop', WF('belt', 'drei') - 0.1], ['pop', WF('belt', 'drei') + 0.15], ['pop', WF('belt', 'drei') + 0.4], ['click', WF('belt', 'hand')],
      ['whoosh', WF('free', 'patent') - 0.3], ['stamp', WF('free', 'kostenlos') - 0.05],
      ['counter', WF('lives', 'million') - 1.0], ['ding', WF('lives', 'million') + 0.3],
      ['scratch', L('roast2').s - 0.35], ['rimshot', C('roast2').e + 0.05],
      ['pop', WF('crumple', 'jahr') - 0.1], ['ding', WF('crumple', 'knautschzone') - 0.1],
      ['hit_big', tImpCrash - 0.02], ['crunch', tImpCrash], ['glass', tImpCrash + 0.02], ['pop', WF('crash', 'kabine') - 0.1],
      ['scratch', L('roast3').s - 0.35], ['rimshot', C('roast3').e + 0.05],
      ['whoosh', T.dots + 0.1], ['pop', WF('dots', 'punkte') - 0.1], ['ding', WF('dots2', 'gleichmäßig') - 0.2],
      ['scratch', L('roast4').s - 0.35], ['rimshot', C('roast4').e + 0.05],
    ];
    return { shots, sfx, music: { drops: [], radio: [] } };
  },
};
