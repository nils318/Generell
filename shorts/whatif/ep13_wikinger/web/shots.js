// EP13 (DE) — Wikinger: keine Hörner, Waschtag, Kämme, Amerika 1021, Bluetooth. 3D comic Viking world, 2D Quix.
window.EPISODE = {
  series: 'QUIX', badge: 'GESCHICHTE',
  title: ['KEINE HÖRNER?!', 'DIE WAHRHEIT ÜBER WIKINGER'],
  noSubsCues: [],
  followText: 'FOLG MIR FÜR MEHR GESCHICHTE',
  build() {
    const L = C;
    buildVikings();
    Object.assign(T, {
      hook2: L('hook2').s - 0.12, helmet: L('helmet').s - 0.12, roast1: L('roast1').s - 0.3, bath: L('bath').s - 0.12,
      combs: L('combs').s - 0.12, roast2: L('roast2').s - 0.3, america: L('america').s - 0.12, tree: L('tree').s - 0.12,
      storm: L('storm').s - 0.12, roast3: L('roast3').s - 0.3, blue: L('blue').s - 0.12, logo: L('logo').s - 0.12, roast4: L('roast4').s - 0.3,
    });
    const CAM = {
      fjord:   [[10, 6, 24], [0, 3, -12], 46],
      ship:    [[9, 3.5, 6], [2, 1.8, -4], 42],
      village: [[-1, 3.5, 25], [-3, 1.6, 14], 42],
      bath:    [[16, 3.0, 7], [8.5, 1.8, 12.5], 42],
      stage:   [[80, 3.4, 9], [80, 3.0, -2], 40],
      vinland: [[-78, 5, 26], [-90, 1.5, 2], 44],
      sky:     [[0, 8, 40], [0, 26, -100], 46],
    };
    const l3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
    const cam = (a, b = a, k = 0, shake = 0) => {
      const A = CAM[a], B = CAM[b], e = ease.io(clamp(k)), p = l3(A[0], B[0], e);
      if (shake) { p[0] += shake * (hash(Math.floor(T._t * 60)) - 0.5); p[1] += shake * (hash(Math.floor(T._t * 60) + 9) - 0.5); }
      Q3.look(p, l3(A[1], B[1], e), lerp(A[2], B[2], e));
    };
    const frame = (t, o = {}) => { T._t = t; vikUpdate(t, o); };
    const Q2 = (t, o) => quix(t, Object.assign({ x: 200, y: 1430, s: 0.85, expr: 'cool', pose: 'idle', outfit: 'historian', look: [0.6, -0.4] }, o));
    const BIG = { x: 540, y: 1440, s: 1.4 };
    const dim = a => { ctx.fillStyle = `rgba(10,20,40,${a})`; ctx.fillRect(0, 0, W, H); };
    const chipAt = (s, x, y, a, dot, size = 46) => chip(ctx, s, x, y, a, dot, size);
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
      txt(ctx, label, 0, 58, { size: 40, font: 'Lilita', color: '#fff', shadow: false });
      ctx.restore();
    };
    const doorFrame = (t, hit) => {           // Quix with horns gets stuck in a door frame
      ctx.save(); ctx.fillStyle = '#6A4A2A'; ctx.strokeStyle = INK; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.rect(250, 820, 70, 680); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.rect(760, 820, 70, 680); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.rect(250, 780, 580, 70); ctx.fill(); ctx.stroke(); ctx.restore();
      if (hit > 0) { for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28 + t; txt(ctx, '✶', 540 + Math.cos(a) * 160, 820 + Math.sin(a) * 40, { size: 50, color: '#FFD43B', stroke: 6, alpha: hit }); } }
    };
    const treeRings = (t, t0, tStorm) => {    // 993 cosmic-ray ring, then count 28 rings to the bark = 1021
      const a = ease.out(seg(t, t0, t0 + 0.5)); if (a <= 0) return;
      const cx = 540, cy = 820, R0 = 330, n = 40, k993 = 12;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(cx, cy);
      ctx.fillStyle = '#E8C38A'; ctx.strokeStyle = INK; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, 0, R0 + 22, 0, 7); ctx.fillStyle = '#7A4A22'; ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#E8C38A'; ctx.beginPath(); ctx.arc(0, 0, R0, 0, 7); ctx.fill();
      const cnt = Math.floor(clamp(seg(t, tStorm + 0.6, tStorm + 2.6)) * (n - k993));
      for (let i = 1; i <= n; i++) {
        const r = R0 * i / n, is993 = i === k993, counted = i > k993 && i - k993 <= cnt;
        ctx.strokeStyle = is993 && t > tStorm - 0.1 ? '#E0284A' : counted ? '#2BD47D' : 'rgba(122,74,34,0.55)';
        ctx.lineWidth = is993 && t > tStorm - 0.1 ? 9 : counted ? 5 : 3; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
      }
      ctx.restore();
      if (t > tStorm - 0.1) txt(ctx, '993: SONNENSTURM', cx, cy - R0 - 80, { size: 46, font: 'Bungee', color: '#E0284A', stroke: 10, alpha: pop(t, tStorm - 0.1, 0.35) });
      if (cnt > 0) txt(ctx, `+ ${cnt} RINGE = ${993 + cnt}`, cx, cy + R0 + 90, { size: 54, font: 'Bungee', color: '#2BD47D', stroke: 10 });
    };
    const blueLogo = (t, t0, tMerge) => {     // runes Hagall (ᚼ) + Bjarkan (ᛒ) merge into the Bluetooth logo
      const a = ease.out(seg(t, t0, t0 + 0.5)); if (a <= 0) return;
      const m = ease.io(seg(t, tMerge, tMerge + 1.0));
      ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const hag = (x, y, s) => { ctx.beginPath(); ctx.moveTo(x, y - 110 * s); ctx.lineTo(x, y + 110 * s); ctx.moveTo(x - 60 * s, y - 60 * s); ctx.lineTo(x + 60 * s, y + 60 * s); ctx.moveTo(x + 60 * s, y - 60 * s); ctx.lineTo(x - 60 * s, y + 60 * s); ctx.stroke(); };
      const bja = (x, y, s) => { ctx.beginPath(); ctx.moveTo(x, y - 110 * s); ctx.lineTo(x, y + 110 * s); ctx.moveTo(x, y - 110 * s); ctx.lineTo(x + 70 * s, y - 50 * s); ctx.lineTo(x, y); ctx.lineTo(x + 70 * s, y + 50 * s); ctx.lineTo(x, y + 110 * s); ctx.stroke(); };
      if (m > 0) { ctx.fillStyle = '#0A3D91'; ctx.strokeStyle = INK; ctx.lineWidth = 10; ctx.globalAlpha = a * m; ctx.beginPath(); ctx.ellipse(540, 820, 150, 210, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.globalAlpha = a; }
      ctx.strokeStyle = m > 0.5 ? '#FFFFFF' : '#FFD43B'; ctx.lineWidth = 22;
      hag(lerp(360, 540, m), 820, 1); bja(lerp(700, 530, m), 820, 1);
      if (m < 0.4) { txt(ctx, 'H', 360, 1010, { size: 60, font: 'Bungee', color: '#fff', stroke: 10, alpha: 1 - m * 2.5 }); txt(ctx, 'B', 720, 1010, { size: 60, font: 'Bungee', color: '#fff', stroke: 10, alpha: 1 - m * 2.5 }); }
      ctx.restore();
    };

    const shots = [
      { a: 0, b: T.hook2, name: 'hook',
        draw: t => {
          const nie = WF('hook', 'nie'), off = seg(t, nie - 0.2, nie + 0.2);
          frame(t); cam('fjord', 'fjord', 0, t < 0.5 ? 0.3 * (1 - t / 0.5) : 0); Q3.render(ctx);
          Q2(t, { ...BIG, outfit: 'viking', horns: off < 0.5, expr: t < nie - 0.2 ? 'cool' : 'smug', pose: t < nie ? 'hips' : 'point', item: 'axe', boing: boing(t, nie - 0.1, 0.6), look: [0, -0.3] });
          if (off > 0 && off < 1) for (const sx of [-1, 1]) sparkle(ctx, 540 + sx * 230, 1440 - 1.4 * 520, 120 * Math.sin(off * Math.PI), 1);
          stamp('MYTHOS', 540, 560, t, nie - 0.05, T.hook2 + 0.4, '#E0284A', 150, -0.12);
        },
        post: t => glitch(1 - seg(t, 0, 0.3), Math.floor(t * 30)) },
      { a: T.hook2, b: T.intro, name: 'hook2',
        draw: t => {
          frame(t); cam('stage', 'stage'); Q3.render(ctx);
          chipAt('OPER, BAYREUTH', 540, 330, pop(t, WF('hook2', 'oper') - 0.1, 0.35), '#B01E2E', 50);
          counter('KOSTÜME MIT HÖRNERN', '1876', 540, 520, pop(t, WF('hook2', '1876') - 0.1, 0.35));
          Q2(t, { outfit: 'historian', item: 'pointer', pose: 'point', expr: 'smug', x: 880, look: [-0.6, -0.4] });
        } },
      { a: T.intro, b: T.helmet, name: 'intro',
        draw: t => {
          const wi = WF('intro', 'wikinger');
          frame(t); cam('fjord', 'fjord'); Q3.render(ctx); dim(0.35);
          const outfit = t < wi - 0.15 ? 'historian' : 'viking';
          Q2(t, { ...BIG, outfit, item: outfit === 'historian' ? 'pointer' : 'axe', expr: 'smug', pose: t < wi - 0.15 ? 'hips' : 'cheer', look: [0, -0.2], boing: boing(t, T.intro + 0.05, 0.3) });
          if (Math.abs(t - (wi - 0.15)) < 0.35) sparkle(ctx, 540, 1100, 260 * (1 - Math.abs(t - (wi - 0.15)) / 0.35), 1);
          const tagA = pop(t, WF('intro', 'quix') - 0.1, 0.45);
          if (tagA > 0) {
            ctx.save(); ctx.translate(540, 380); ctx.scale(tagA, tagA); ctx.rotate(-0.04);
            txt(ctx, 'QUIX', 0, 0, { size: 210, font: 'Bungee', color: '#FFD43B', stroke: 26, glow: '#FFD43B', glowBlur: 40 });
            pill(ctx, 0, 150, 560, 74, '#fff', INK, 7); txt(ctx, 'ERKLÄRT GESCHICHTE', 0, 154, { size: 40, font: 'Lilita', color: INK, shadow: false });
            ctx.restore();
          }
        } },
      { a: T.helmet, b: T.roast1, name: 'helmet',
        draw: t => {
          frame(t); cam('village', 'ship', seg(t, T.helmet, T.roast1) * 0.6); Q3.render(ctx);
          chipAt('NUR 1 FAST GANZER HELM', 540, 330, pop(t, WF('helmet', 'einzigen') - 0.1, 0.35), '#AEB6C4', 46);
          chipAt('RUND. OHNE HÖRNER.', 540, 440, pop(t, WF('helmet', 'rund') - 0.1, 0.35), '#2BD47D', 50);
          Q2(t, { outfit: 'viking', pose: 'thumb', expr: 'happy' });
        } },
      { a: T.roast1, b: T.bath, name: 'roast1',
        draw: t => {
          const tr = WF('roast1', 'türrahmen'), hit = seg(t, tr - 0.1, tr + 0.1) * (1 - seg(t, tr + 0.8, tr + 1.4));
          frame(t); cam('village', 'village', 0, hit * 0.2); Q3.render(ctx); dim(0.4);
          doorFrame(t, hit);
          Q2(t, { ...BIG, y: 1500, outfit: 'viking', horns: true, expr: t < tr ? 'cool' : 'shock', pose: t < tr ? 'idle' : 'shrug', sweat: t > tr ? 1 : 0, lean: t > tr ? 0.04 * Math.sin(t * 20) : 0 });
          punchline('BLEIBT IM\nTÜRRAHMEN HÄNGEN', t, tr - 0.1, '#7B5CFF', 360, 56);
        } },
      { a: T.bath, b: T.combs, name: 'bath',
        draw: t => {
          frame(t); cam('bath', 'bath'); Q3.render(ctx);
          chipAt('SAMSTAG = LAUGARDAGUR', 540, 330, pop(t, WF('bath', 'laugardagur') - 0.2, 0.35), '#5CE1FF', 46);
          punchline('= WASCHTAG', t, WF('bath', 'waschtag') - 0.1, '#2F7FB8', 470, 62);
          Q2(t, { outfit: 'viking', pose: 'cheer', expr: 'happy' });
        } },
      { a: T.combs, b: T.roast2, name: 'combs',
        draw: t => {
          frame(t); cam('village', 'village'); Q3.render(ctx);
          const [x, y] = Q3.project(V.folk[1].head);
          bigLabel(ctx, 'KAMM', 600, 420, x + 20, y + 30, pop(t, WF('combs', 'kämme') - 0.1, 0.4), 60);
          chipAt('HÄUFIGER GRABFUND', 600, 580, pop(t, WF('combs', 'wikingergräbern') - 0.3, 0.35), '#E8D3A2', 48);
          Q2(t, { outfit: 'viking', item: 'comb', pose: 'think', expr: 'smug' });
        } },
      { a: T.roast2, b: T.america, name: 'roast2',
        draw: t => {
          const wo = WF('roast2', 'wochenende');
          frame(t); cam('village', 'village'); Q3.render(ctx); dim(0.4);
          Q2(t, { ...BIG, outfit: 'viking', item: 'comb', expr: 'smug', pose: 'point', look: [0.4, 0.3], boing: boing(t, wo - 0.1, 0.4) });
          punchline('ÖFTER GEKÄMMT\nALS DU', t, WF('roast2', 'gekämmt') - 0.15, '#E8B84A', 380);
        } },
      { a: T.america, b: T.tree, name: 'america',
        draw: t => {
          frame(t, { sail: true }); cam('ship', 'vinland', seg(t, WF('america', 'amerika') - 0.4, WF('america', 'amerika') + 0.8)); Q3.render(ctx);
          punchline('VOR KOLUMBUS!', t, WF('america', 'kolumbus') - 0.1, '#E0284A', 360, 62);
          Q2(t, { outfit: 'viking', item: 'axe', pose: 'cheer', expr: 'happy' });
        } },
      { a: T.tree, b: T.storm, name: 'tree',
        draw: t => {
          frame(t); cam('vinland', 'vinland'); Q3.render(ctx);
          chipAt('WIKINGERSIEDLUNG, KANADA', 540, 330, pop(t, WF('tree', 'kanada') - 0.1, 0.35), '#5C9A48', 44);
          counter('GEFÄLLTES HOLZ DATIERT', '1021', 540, 540, pop(t, WF('tree', '1021') - 0.1, 0.35), '#FFD43B');
          chipAt('≈ 500 JAHRE VOR KOLUMBUS', 540, 740, pop(t, WF('tree', 'fünfhundert') - 0.1, 0.35), '#E0284A', 46);
          Q2(t, { item: 'pointer', pose: 'point', expr: 'cool' });
        } },
      { a: T.storm, b: T.roast3, name: 'storm',
        draw: t => {
          frame(t); cam('vinland', 'vinland'); Q3.render(ctx); dim(0.5);
          treeRings(t, T.storm, WF('storm', '993') - 0.1);
          Q2(t, { item: 'pointer', pose: 'point', expr: 'happy', look: [0.6, -0.6] });
        } },
      { a: T.roast3, b: T.blue, name: 'roast3',
        draw: t => {
          const wb = WF('roast3', 'werbung');
          frame(t); cam('vinland', 'vinland'); Q3.render(ctx); dim(0.4);
          Q2(t, { ...BIG, outfit: 'viking', item: 'axe', expr: 'smug', pose: 'hips', boing: boing(t, wb - 0.1, 0.4) });
          punchline('KOLUMBUS HATTE NUR\nBESSERE WERBUNG', t, wb - 0.3, '#2F7FB8', 380, 54);
        } },
      { a: T.blue, b: T.roast4, name: 'blue',
        draw: t => {
          frame(t); cam('ship', 'fjord', seg(t, T.blue, T.roast4) * 0.5); Q3.render(ctx); dim(0.45);
          chipAt('HARALD BLAUZAHN', 540, 330, pop(t, WF('blue', 'harald') - 0.1, 0.35), '#2F6FB0', 50);
          chipAt('= BLUETOOTH', 540, 440, pop(t, WF('blue', 'blauzahn') - 0.1, 0.35), '#5CE1FF', 54);
          blueLogo(t, WF('logo', 'logo') - 0.2, WF('logo', 'runen') - 0.1);
          Q2(t, { outfit: 'viking', pose: 'point', expr: 'happy', look: [0.6, -0.5] });
        } },
      { a: T.roast4, b: T.outro, name: 'roast4',
        draw: t => {
          const kg = WF('roast4', 'wikingerkönig');
          frame(t); cam('fjord', 'fjord'); Q3.render(ctx); dim(0.4);
          blueLogo(t, T.roast4 - 1, T.roast4 - 1);
          Q2(t, { ...BIG, outfit: 'viking', expr: 'smug', pose: 'cheer', boing: boing(t, kg - 0.1, 0.4) });
          punchline('DU RUFST EINEN\nWIKINGERKÖNIG', t, kg - 0.2, '#0A3D91', 380, 54);
        } },
      { a: T.outro, b: T.end + 1, name: 'outro',
        draw: t => {
          frame(t); cam('fjord', 'fjord'); Q3.render(ctx); dim(0.35);
          Q2(t, { ...BIG, outfit: 'viking', item: 'axe', expr: t < WF('outro', 'volk') ? 'cool' : 'curious', pose: t < WF('outro', 'volk') ? 'hips' : 'shrug', glow: 0.5 + 0.5 * Math.sin(t * 4), boing: boing(t, T.outro + 0.05, 0.3) });
          const ea = pop(t, C('outro').e + 0.05, 0.45);
          if (ea > 0) {
            ctx.save(); ctx.translate(540, 250); ctx.scale(ea, ea); pill(ctx, 0, 0, 700, 150, '#FFD43B', INK, 10);
            txt(ctx, 'KOMMENTAR ↓', 0, 8, { size: 84, font: 'Bungee', color: INK, shadow: false }); ctx.restore();
            txt(ctx, EP.followText, 540, 385, { size: 50, font: 'Lilita', color: '#fff', stroke: 12, alpha: ea });
          }
        } },
    ];

    const sfx = [
      ['scratch', 0.05], ['hit', 0.15], ['sparkle', WF('hook', 'nie') - 0.15], ['stamp', WF('hook', 'nie') - 0.05],
      ['ding', WF('hook2', 'oper') - 0.1], ['stamp', WF('hook2', '1876') - 0.05],
      ['sparkle', WF('intro', 'wikinger') - 0.25],
      ['pop', WF('helmet', 'einzigen') - 0.1], ['ding', WF('helmet', 'rund') - 0.1],
      ['bonk', WF('roast1', 'türrahmen') - 0.05], ['scratch', L('roast1').s - 0.35], ['rimshot', C('roast1').e + 0.05],
      ['water', T.bath + 0.2, 0.6], ['pop', WF('bath', 'laugardagur') - 0.2], ['ding', WF('bath', 'waschtag') - 0.1],
      ['pop', WF('combs', 'kämme') - 0.1],
      ['scratch', L('roast2').s - 0.35], ['rimshot', C('roast2').e + 0.05],
      ['hit_big', WF('america', 'hammer') - 0.1], ['whoosh', WF('america', 'amerika') - 0.3],
      ['stamp', WF('tree', '1021') - 0.05], ['pop', WF('tree', 'fünfhundert') - 0.1],
      ['thunder', WF('storm', 'sonnensturm') - 0.2, 0.7], ['ding', WF('storm', '993') - 0.1], ['counter', WF('storm', '993') + 0.6],
      ['scratch', L('roast3').s - 0.35], ['rimshot', C('roast3').e + 0.05],
      ['pop', WF('blue', 'harald') - 0.1], ['ding', WF('blue', 'blauzahn') - 0.1], ['sparkle', WF('logo', 'runen')],
      ['scratch', L('roast4').s - 0.35], ['rimshot', C('roast4').e + 0.05],
    ];
    return { shots, sfx, music: { drops: [], radio: [] } };
  },
};
