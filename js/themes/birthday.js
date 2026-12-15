/* Birthday theme (Celebrations). Uses the helpers in kit.js. */
(function () {
  const K = LD.kit, d = K.draw, { circle, ellipse, rr, poly, line, paint, white, detail, reset, star, heart } = d;
  const NUMFONT = 'Arial Rounded MT Bold, Arial Black, Arial, sans-serif';

  function flame(ctx, o, x, y, s = 1) {
    ctx.beginPath(); ctx.moveTo(x, y - 12 * s); ctx.bezierCurveTo(x + 7 * s, y - 4 * s, x + 5 * s, y + 2 * s, x, y + 2 * s);
    ctx.bezierCurveTo(x - 5 * s, y + 2 * s, x - 7 * s, y - 4 * s, x, y - 12 * s); ctx.closePath(); paint(ctx, o, 1.8);
  }

  const decorations = {
    bd_balloon: { name: 'Balloon', viewBox: [60, 100], draw(ctx, o) { d.balloon(ctx, o, 30, 34, 24, 30, 'shine', 34); } },
    bd_balloonstripe: { name: 'Striped balloon', viewBox: [60, 100], draw(ctx, o) { d.balloon(ctx, o, 30, 34, 24, 30, 'stripes', 34); } },
    bd_balloondots: { name: 'Polka-dot balloon', viewBox: [60, 100], draw(ctx, o) { d.balloon(ctx, o, 30, 34, 24, 30, 'dots', 34); } },
    bd_heartballoon: {
      name: 'Heart balloon', viewBox: [70, 100],
      draw(ctx, o) {
        ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(35, 60); ctx.bezierCurveTo(28, 72, 42, 84, 35, 98); ctx.stroke();
        poly(ctx, [[35, 56], [31, 62], [39, 62]]); ctx.fill();
        heart(ctx, 35, 32, 30); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(24, 22, 9, Math.PI * 1.05, Math.PI * 1.5); ctx.stroke(); reset(ctx, o);
      }
    },
    bd_starballoon: {
      name: 'Star balloon', viewBox: [80, 104],
      draw(ctx, o) {
        ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(40, 70); ctx.bezierCurveTo(32, 80, 48, 90, 40, 102); ctx.stroke();
        ctx.lineJoin = 'round'; star(ctx, 40, 38, 36, 17); ctx.lineWidth = 7; ctx.stroke(); paint(ctx, o, 3);
        if (!o.outline) { ctx.lineWidth = 7; ctx.stroke(); }
        star(ctx, 40, 38, 22, 10); detail(ctx, o); ctx.lineWidth = 2; ctx.stroke(); reset(ctx, o);
      }
    },
    bd_balloons: {
      name: 'Balloon bunch', viewBox: [100, 112],
      draw(ctx, o) {
        ctx.lineWidth = 1.6;
        for (const [x, y] of [[26, 58], [50, 48], [74, 58]]) line(ctx, [[x, y], [50, 108]]);
        d.balloon(ctx, { ...o, outline: !o.outline }, 26, 34, 20, 25, 'stripes', 2);
        d.balloon(ctx, { ...o, outline: !o.outline }, 74, 34, 20, 25, 'dots', 2);
        d.balloon(ctx, o, 50, 24, 21, 26, 'shine', 2);
        d.bow(ctx, o, 50, 100, 0.6);
      }
    },
    bd_cake: {
      name: 'Birthday cake', viewBox: [100, 96],
      draw(ctx, o) {
        ellipse(ctx, 50, 90, 46, 5); ctx.fill();
        rr(ctx, 12, 48, 76, 40, 4); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2.4; line(ctx, [[14, 70], [86, 70]]); reset(ctx, o);
        ctx.beginPath(); ctx.moveTo(10, 46); ctx.lineTo(90, 46); ctx.lineTo(90, 54);
        for (let i = 0; i < 6; i++) { const x = 90 - i * 80 / 6; ctx.quadraticCurveTo(x - 6.6, i % 2 ? 58 : 66, x - 13.3, 54); }
        ctx.closePath(); white(ctx, o, 2.6);
        for (const x of [30, 50, 70]) { rr(ctx, x - 3, 26, 6, 20, 2); white(ctx, o, 2); line(ctx, [[x, 26], [x, 23]], 1.6); flame(ctx, o, x, 18, 0.8); }
        detail(ctx, o); for (const [x, y] of [[24, 80], [40, 78], [60, 80], [76, 78]]) { circle(ctx, x, y, 2); ctx.fill(); } reset(ctx, o);
      }
    },
    bd_tiercake: {
      name: 'Tiered cake', viewBox: [90, 112],
      draw(ctx, o) {
        ellipse(ctx, 45, 108, 42, 4); ctx.fill();
        [[6, 78, 78, 28], [16, 52, 58, 26], [26, 30, 38, 22]].forEach(([x, y, w, h]) => {
          ctx.beginPath(); ctx.rect(x, y, w, h); paint(ctx, o, 3);
          ctx.beginPath(); ctx.moveTo(x - 2, y); ctx.lineTo(x + w + 2, y); ctx.lineTo(x + w + 2, y + 5);
          const n = Math.round(w / 12); for (let i = 0; i < n; i++) { const xx = x + w + 2 - i * (w + 4) / n; ctx.quadraticCurveTo(xx - (w + 4) / n / 2, y + 12, xx - (w + 4) / n, y + 5); }
          ctx.closePath(); white(ctx, o, 2.2);
        });
        rr(ctx, 42, 12, 6, 18, 2); white(ctx, o, 2); flame(ctx, o, 45, 8, 0.8);
      }
    },
    bd_cupcake: {
      name: 'Cupcake', viewBox: [70, 92],
      draw(ctx, o) {
        poly(ctx, [[10, 52], [60, 52], [53, 90], [17, 90]]); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2; for (const x of [22, 30, 38, 46]) line(ctx, [[x + 1, 54], [x + (x < 35 ? 3 : -1), 88]]); reset(ctx, o);
        ellipse(ctx, 35, 50, 30, 9); white(ctx, o, 3); ellipse(ctx, 35, 38, 24, 9); white(ctx, o, 3); ellipse(ctx, 35, 27, 16, 8); white(ctx, o, 3);
        for (const [x, y, a] of [[24, 38, 0.6], [44, 36, -0.5], [34, 46, 0], [30, 27, 1], [48, 47, 0.3], [20, 48, -0.4]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillRect(-3, -1, 6, 2.4); ctx.restore(); }
        circle(ctx, 35, 14, 6); paint(ctx, o, 2.4); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(35, 8); ctx.quadraticCurveTo(38, 2, 44, 2); ctx.stroke();
      }
    },
    bd_candle: {
      name: 'Candle', viewBox: [30, 92],
      draw(ctx, o) {
        rr(ctx, 7, 24, 16, 66, 3); white(ctx, o, 2.6);
        ctx.save(); rr(ctx, 7, 24, 16, 66, 3); ctx.clip();
        for (let y = 20; y < 96; y += 14) poly(ctx, [[5, y], [25, y - 10], [25, y - 4], [5, y + 6]]), ctx.fill();
        ctx.restore(); line(ctx, [[15, 24], [15, 18]], 2); flame(ctx, o, 15, 14);
      }
    },
    bd_partyhat: {
      name: 'Party hat', viewBox: [70, 92],
      draw(ctx, o) {
        poly(ctx, [[35, 12], [62, 80], [8, 80]]); paint(ctx, o, 3);
        ctx.save(); poly(ctx, [[35, 12], [62, 80], [8, 80]]); ctx.clip(); detail(ctx, o);
        for (const [x, y] of [[35, 32], [28, 50], [44, 52], [20, 70], [36, 68], [52, 72]]) { circle(ctx, x, y, 3.6); ctx.fill(); }
        ctx.restore(); reset(ctx, o);
        ctx.beginPath(); for (let i = 0; i <= 10; i++) ctx.lineTo(6 + i * 5.8, i % 2 ? 76 : 88); for (let i = 10; i >= 0; i--) ctx.lineTo(6 + i * 5.8, 80); ctx.closePath(); white(ctx, o, 2);
        for (let i = 0; i < 8; i++) { const a = i / 8 * d.TAU; line(ctx, [[35, 9], [35 + Math.cos(a) * 9, 9 + Math.sin(a) * 9]], 2.2); }
      }
    },
    bd_gift: {
      name: 'Present', viewBox: [80, 86],
      draw(ctx, o) {
        ctx.beginPath(); ctx.rect(8, 36, 64, 48); paint(ctx, o, 3);
        ctx.beginPath(); ctx.rect(4, 26, 72, 12); paint(ctx, o, 3);
        detail(ctx, o); ctx.fillRect(35, 26, 10, 58); reset(ctx, o);
        if (o.outline) { ctx.lineWidth = 2; ctx.strokeRect(35, 26, 10, 58); }
        d.bow(ctx, o, 40, 22, 1.2);
      }
    },
    bd_popper: {
      name: 'Party popper', viewBox: [96, 96],
      draw(ctx, o) {
        poly(ctx, [[8, 90], [22, 48], [50, 76]]); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2.4; line(ctx, [[14, 72], [32, 86]]); line(ctx, [[18, 60], [42, 80]]); reset(ctx, o);
        ctx.lineWidth = 2.6;
        for (const [a, r] of [[-0.9, 30], [-0.6, 40], [-0.25, 34], [0.05, 42], [-1.25, 36]]) line(ctx, [[42, 54], [42 + Math.cos(a) * r, 54 + Math.sin(a) * r]]);
        for (const [x, y, k] of [[80, 10, 0], [92, 40, 1], [60, 6, 2], [88, 66, 0], [70, 26, 1], [50, 22, 2]]) {
          if (k === 0) { circle(ctx, x, y, 3.5); ctx.fill(); } else if (k === 1) { star(ctx, x, y, 6, 2.6); ctx.fill(); } else { ctx.fillRect(x - 3, y - 3, 6, 6); }
        }
      }
    },
    bd_confetti: {
      name: 'Confetti', viewBox: [110, 80],
      draw(ctx, o) {
        const items = [[10, 12, 'r', 0.4], [30, 30, 'c'], [52, 10, 's'], [74, 26, 'r', -0.6], [96, 12, 'c'], [18, 52, 's'], [44, 50, 'w'], [66, 60, 'c'], [90, 52, 'r', 0.9], [100, 72, 's'], [34, 72, 'c'], [8, 74, 'r', -0.3], [60, 36, 'c'], [82, 78, 'w']];
        for (const [x, y, t, a = 0] of items) {
          ctx.save(); ctx.translate(x, y); ctx.rotate(a);
          if (t === 'r') { ctx.fillRect(-6, -2.5, 12, 5); } else if (t === 'c') { circle(ctx, 0, 0, 4); o.outline ? (ctx.lineWidth = 2, ctx.stroke()) : ctx.fill(); }
          else if (t === 's') { star(ctx, 0, 0, 6, 2.6); ctx.fill(); } else { ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(-8, 0); ctx.quadraticCurveTo(-4, -6, 0, 0); ctx.quadraticCurveTo(4, 6, 8, 0); ctx.stroke(); }
          ctx.restore();
        }
      }
    },
    bd_streamer: {
      name: 'Streamers', viewBox: [120, 56],
      draw(ctx, o) {
        ctx.lineCap = 'round';
        for (const [y, lw, ph] of [[16, 5, 0], [34, 3.5, 1.5], [46, 2.5, 3]]) {
          ctx.lineWidth = lw; ctx.beginPath();
          for (let x = 4; x <= 116; x += 2) { const yy = y + Math.sin(x / 9 + ph) * 7; x === 4 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
          ctx.stroke();
        }
      }
    },
    bd_horn: {
      name: 'Party horn', viewBox: [120, 56],
      draw(ctx, o) {
        rr(ctx, 2, 22, 18, 12, 4); paint(ctx, o, 2.4);
        poly(ctx, [[20, 24], [66, 18], [66, 38], [20, 32]]); paint(ctx, o, 2.6);
        detail(ctx, o); ctx.lineWidth = 2; for (const x of [32, 44, 56]) line(ctx, [[x, 22], [x, 35]]); reset(ctx, o);
        ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(66, 28); ctx.lineTo(90, 28);
        for (let i = 0; i <= 60; i++) { const a = -Math.PI / 2 + i / 60 * 1.6 * d.TAU, r = 16 * (1 - i / 75); ctx.lineTo(96 + Math.cos(a) * r * 0.9, 28 + r + Math.sin(a) * r); }
        ctx.stroke();
        ctx.lineWidth = 2; for (const [x, y] of [[110, 8], [114, 18], [104, 4]]) line(ctx, [[92, 16], [x, y]]);
      }
    },
    bd_crown: {
      name: 'Crown', viewBox: [96, 72],
      draw(ctx, o) {
        poly(ctx, [[8, 64], [4, 18], [26, 38], [48, 8], [70, 38], [92, 18], [88, 64]]); paint(ctx, o, 3);
        rr(ctx, 6, 54, 84, 12, 3); white(ctx, o, 2.6);
        for (const [x, y] of [[4, 16], [48, 6], [92, 16]]) { circle(ctx, x, y, 5); white(ctx, o, 2.2); }
        detail(ctx, o); for (const x of [26, 48, 70]) { d.poly(ctx, [[x, 36], [x + 6, 44], [x, 52], [x - 6, 44]]); ctx.fill(); } reset(ctx, o);
        for (const x of [20, 34, 48, 62, 76]) { circle(ctx, x, 60, 2.2); ctx.fill(); }
      }
    },
    bd_icecream: {
      name: 'Ice cream', viewBox: [60, 104],
      draw(ctx, o) {
        poly(ctx, [[10, 52], [50, 52], [30, 102]]); white(ctx, o, 3);
        ctx.save(); poly(ctx, [[10, 52], [50, 52], [30, 102]]); ctx.clip(); ctx.lineWidth = 1.6;
        for (let k = -40; k < 60; k += 9) { line(ctx, [[k, 52], [k + 50, 102]]); line(ctx, [[k + 50, 52], [k, 102]]); }
        ctx.restore();
        circle(ctx, 30, 44, 19); paint(ctx, o, 3);
        circle(ctx, 30, 24, 15); white(ctx, o, 3);
        ctx.beginPath(); ctx.moveTo(12, 50); for (let i = 0; i < 4; i++) ctx.quadraticCurveTo(16 + i * 9.5, 62, 21 + i * 9.5, 52); white(ctx, o, 2);
        circle(ctx, 30, 7, 5); paint(ctx, o, 2.2);
        for (const [x, y, a] of [[24, 22, 0.5], [36, 20, -0.4], [30, 30, 1.2]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillRect(-3, -1, 6, 2.4); ctx.restore(); }
      }
    },
    bd_donut: {
      name: 'Donut', viewBox: [84, 84],
      draw(ctx, o) {
        circle(ctx, 42, 42, 38); white(ctx, o, 3);
        ctx.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * d.TAU, r = 33 + (i % 2 ? -3 : 2); ctx.lineTo(42 + Math.cos(a) * r, 42 + Math.sin(a) * r); }
        ctx.closePath(); ctx.arc(42, 42, 16, 0, d.TAU, true); o.outline ? (ctx.lineWidth = 2.4, ctx.stroke()) : ctx.fill();
        circle(ctx, 42, 42, 12); white(ctx, o, 3);
        detail(ctx, o);
        for (let i = 0; i < 14; i++) { const a = i / 14 * d.TAU + 0.2, r = 24 + (i % 3) * 3; ctx.save(); ctx.translate(42 + Math.cos(a) * r, 42 + Math.sin(a) * r); ctx.rotate(a * 3); ctx.fillRect(-3, -1.2, 6, 2.4); ctx.restore(); }
        reset(ctx, o);
      }
    },
    bd_pennants: {
      name: 'Pennant string', viewBox: [140, 52],
      draw(ctx, o) {
        ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(2, 6); ctx.quadraticCurveTo(70, 22, 138, 6); ctx.stroke();
        for (let i = 0; i < 6; i++) {
          const t0 = (i + 0.08) / 6, t1 = (i + 0.92) / 6, P = (t) => [2 + t * 136, 6 + 4 * t * (1 - t) * 16];
          const [ax, ay] = P(t0), [bx, by] = P(t1);
          poly(ctx, [[ax, ay], [bx, by], [(ax + bx) / 2, (ay + by) / 2 + 30]]);
          i % 2 ? white(ctx, o, 2) : paint(ctx, o, 2);
        }
      }
    },
    bd_slice: {
      name: 'Cake slice', viewBox: [100, 74],
      draw(ctx, o) {
        poly(ctx, [[6, 40], [80, 22], [94, 40], [94, 68], [6, 68]]); paint(ctx, o, 3);
        poly(ctx, [[6, 40], [80, 22], [94, 40]]); white(ctx, o, 2.6);
        detail(ctx, o); ctx.lineWidth = 3; line(ctx, [[8, 54], [92, 54]]); reset(ctx, o);
        ctx.beginPath(); ctx.moveTo(6, 40); ctx.lineTo(94, 40); for (let i = 0; i < 5; i++) { const x = 94 - i * 17.6; ctx.quadraticCurveTo(x - 8.8, i % 2 ? 44 : 50, x - 17.6, 40); } white(ctx, o, 2);
        circle(ctx, 78, 16, 6); paint(ctx, o, 2.2); line(ctx, [[78, 10], [84, 2]], 1.8);
      }
    },
    bd_notes: {
      name: 'Music notes', viewBox: [90, 80],
      draw(ctx, o) {
        ellipse(ctx, 16, 64, 10, 7, -0.4); paint(ctx, o, 2.4); line(ctx, [[25, 62], [25, 14]], 3);
        ctx.beginPath(); ctx.moveTo(25, 14); ctx.quadraticCurveTo(38, 22, 36, 38); ctx.lineWidth = 3; ctx.stroke();
        ellipse(ctx, 52, 70, 9, 6.5, -0.4); paint(ctx, o, 2.4); ellipse(ctx, 78, 60, 9, 6.5, -0.4); paint(ctx, o, 2.4);
        line(ctx, [[60, 68], [60, 22]], 3); line(ctx, [[86, 58], [86, 12]], 3);
        poly(ctx, [[60, 22], [86, 12], [86, 20], [60, 30]]); ctx.fill();
      }
    },
    bd_banner: {
      name: 'Happy Birthday banner', viewBox: [220, 64],
      draw(ctx, o) {
        for (const k of [1, -1]) { poly(ctx, [[110 + k * 80, 18], [110 + k * 108, 18], [110 + k * 96, 32], [110 + k * 108, 48], [110 + k * 80, 48]]); paint(ctx, o, 2.6); }
        ctx.beginPath(); ctx.moveTo(26, 8); ctx.quadraticCurveTo(110, 0, 194, 8); ctx.lineTo(194, 42); ctx.quadraticCurveTo(110, 34, 26, 42); ctx.closePath(); white(ctx, o, 3);
        d.text(ctx, 'HAPPY BIRTHDAY', 110, 24, 20, { font: NUMFONT });
      }
    },
    bd_firework: {
      name: 'Firework', viewBox: [100, 100],
      draw(ctx, o) {
        ctx.lineCap = 'round';
        for (let i = 0; i < 12; i++) { const a = i / 12 * d.TAU, r0 = 12, r1 = i % 2 ? 34 : 44; line(ctx, [[50 + Math.cos(a) * r0, 50 + Math.sin(a) * r0], [50 + Math.cos(a) * r1, 50 + Math.sin(a) * r1]], i % 2 ? 2.4 : 3.4); circle(ctx, 50 + Math.cos(a) * (r1 + 5), 50 + Math.sin(a) * (r1 + 5), 2.4); ctx.fill(); }
        star(ctx, 50, 50, 9, 4); paint(ctx, o, 2);
      }
    }
  };
  // Number candles and number balloons, 0–9.
  for (let n = 0; n <= 9; n++) {
    decorations['bd_candle' + n] = {
      name: 'Number candle ' + n, viewBox: [50, 110],
      draw(ctx, o) {
        ctx.save(); ctx.font = `bold 88px ${NUMFONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round';
        if (o.outline) { ctx.lineWidth = 3; ctx.fillStyle = o.paper; ctx.fillText(String(n), 25, 106); ctx.strokeText(String(n), 25, 106); }
        else ctx.fillText(String(n), 25, 106);
        ctx.restore(); line(ctx, [[25, 40], [25, 32]], 2); flame(ctx, o, 25, 26, 1.1);
      }
    };
    decorations['bd_num' + n] = {
      name: 'Number balloon ' + n, viewBox: [70, 110],
      draw(ctx, o) {
        ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(35, 84); ctx.bezierCurveTo(28, 92, 42, 100, 35, 108); ctx.stroke();
        ctx.save(); ctx.font = `bold 96px ${NUMFONT}`; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
        ctx.lineWidth = 12; ctx.strokeText(String(n), 35, 82);
        if (o.outline) { ctx.lineWidth = 6; ctx.strokeStyle = o.paper; ctx.strokeText(String(n), 35, 82); ctx.fillStyle = o.paper; ctx.fillText(String(n), 35, 82); }
        else { ctx.fillText(String(n), 35, 82); ctx.lineWidth = 2; ctx.strokeStyle = o.paper; ctx.strokeText(String(n), 35, 82); }
        ctx.restore();
      }
    };
  }
  K.variants(decorations, ['bd_balloon', 'bd_cake', 'bd_cupcake', 'bd_gift', 'bd_partyhat', 'bd_crown', 'bd_icecream', 'bd_starballoon', 'bd_heartballoon', 'bd_donut', 'bd_popper', 'bd_balloons'], 66);

  const borders = K.borders({
    bd_bunting: ['Party bunting', 'bunting', { keys: ['bd_candle'] }],
    bd_party: ['PARTY flags', 'bunting', { count: 5, letters: 'PARTY' }],
    bd_cornerballoons: ['Balloon corners', 'corners', { keys: ['bd_balloon', 'bd_balloonstripe', 'bd_balloondots', 'bd_heartballoon'] }],
    bd_cornercakes: ['Cupcake corners', 'corners', { keys: ['bd_cupcake'] }],
    bd_cornergifts: ['Present corners', 'corners', { keys: ['bd_gift', 'bd_partyhat'], frame: false }],
    bd_rowballoons: ['Balloon rows', 'rows', { keys: ['bd_balloon', 'bd_balloondots', 'bd_balloonstripe'] }],
    bd_rowcandles: ['Candle rows', 'rows', { keys: ['bd_candle'] }],
    bd_rowhats: ['Party hat rows', 'rows', { keys: ['bd_partyhat'], alt: true, tilt: true }],
    bd_chaingifts: ['Gift & balloon chain', 'chain', { keys: ['bd_gift', 'bd_balloon'] }],
    bd_chaindonuts: ['Donut chain', 'chain', { keys: ['bd_donut'], outline: true }],
    bd_garland: ['Balloon garland', 'garland', { keys: ['bd_balloon', 'bd_starballoon', 'bd_heartballoon'] }],
    bd_garland2: ['Hats & gifts garland', 'garland', { keys: ['bd_partyhat', 'bd_gift'] }],
    bd_scatter: ['Confetti scatter', 'scatter', { keys: ['bd_confetti', 'bd_popper', 'bd_balloon'] }],
    bd_scatter2: ['Crowns & fireworks', 'scatter', { keys: ['bd_crown', 'bd_firework', 'bd_notes'] }],
    bd_framecake: ['Cake frame', 'framed', { keys: ['bd_cake'], sides: false }],
    bd_framecrown: ['Crown frame', 'framed', { keys: ['bd_crown'], sides: true }],
    bd_pennantsbd: ['Pennants top & bottom', 'topbottom', { keys: ['bd_pennants'] }],
    bd_streamers: ['Streamers top & bottom', 'topbottom', { keys: ['bd_streamer'] }],
    bd_dash: ['Dashed with treats', 'dashframe', { keys: ['bd_cupcake', 'bd_gift'] }],
    bd_dash2: ['Dashed with ice cream', 'dashframe', { keys: ['bd_icecream', 'bd_donut'] }],
    bd_confettiband: ['Confetti band', (ctx, W, H, el) => {
      const m = el.margin, t = Math.min(W, H) * 0.09;
      ctx.lineWidth = 2; ctx.strokeRect(m + 1, m + 1, W - 2 * m - 2, H - 2 * m - 2); ctx.strokeRect(m + t, m + t, W - 2 * (m + t), H - 2 * (m + t));
      let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
      const per = 2 * (W + H) / 9;
      for (let i = 0; i < per; i++) {
        const side = i % 4, u = rnd(), v = m + 4 + rnd() * (t - 8);
        const [x, y] = side === 0 ? [m + u * (W - 2 * m), v] : side === 1 ? [m + u * (W - 2 * m), H - v] : side === 2 ? [v, m + u * (H - 2 * m)] : [W - v, m + u * (H - 2 * m)];
        ctx.save(); ctx.translate(x, y); ctx.rotate(rnd() * 3);
        const k = i % 3; if (k === 0) ctx.fillRect(-3.5, -1.5, 7, 3); else if (k === 1) { ctx.beginPath(); ctx.arc(0, 0, 2.2, 0, 6.3); ctx.fill(); } else { d.star(ctx, 0, 0, 4, 1.8); ctx.fill(); }
        ctx.restore();
      }
    }]
  });

  const templates = K.templates([
    ['Happy Birthday (balloons)', 'left', 'bd_confettiband', 'S', 'Happy\nBirthday!', 'have a wonderful day', ['bd_balloons']],
    ['Birthday cake', 'center', 'bd_cornerballoons', 'R', 'Happy Birthday', 'make a wish!', ['bd_cake']],
    ['Party time', 'banner', 'bd_scatter', 'B', 'PARTY TIME!', 'let’s celebrate', ['bd_partyhat', 'bd_gift', 'bd_popper']],
    ['Hip hip hooray', 'flank', 'bd_streamers', 'D', 'Hip Hip\nHooray!', 'it’s your birthday', ['bd_balloon', 'bd_balloonstripe']],
    ['Birthday gift tag', 'tag', 'bd_dash', 'S', 'Happy Birthday', '', ['bd_gift']],
    ['Cupcake wishes', 'right', 'bd_cornergifts', 'H', 'Sweet\nwishes', 'for a sweet day', ['bd_cupcake']],
    ['Make a wish', 'left', 'bd_framecake', 'S', 'Make a\nwish', 'and blow out the candles', ['bd_candle']],
    ['You’re one!', 'left', 'bd_garland2', 'R', 'Happy 1st\nBirthday', 'our little one', ['bd_candle1'], { o: false }],
    ['Sweet sixteen', 'flank', 'bd_framecrown', 'P', 'Sweet\nSixteen', '', ['bd_num1', 'bd_num6']],
    ['Big 18', 'duo', 'bd_bunting', 'B', 'Finally\n18!', 'cheers to you', ['bd_num1', 'bd_num8']],
    ['Thirty & flirty', 'duo', 'bd_scatter2', 'S', 'Thirty\n& Flirty', '', ['bd_num3', 'bd_num0']],
    ['Fabulous forty', 'duo', 'bd_framecrown', 'P', 'Forty &\nFabulous', '', ['bd_num4', 'bd_num0']],
    ['Fifty and nifty', 'duo', 'bd_confettiband', 'R', 'Nifty\nFifty', 'still got it!', ['bd_num5', 'bd_num0']],
    ['Sixty years young', 'duo', 'bd_rowballoons', 'F', '60 years\nyoung', '', ['bd_num6', 'bd_num0']],
    ['Birthday queen', 'center', 'bd_scatter2', 'S', 'Birthday Queen', 'all hail the queen', ['bd_crown']],
    ['Birthday king', 'center', 'bd_framecrown', 'B', 'BIRTHDAY KING', 'long live the king', ['bd_crown'], { o: true }],
    ['Let’s party', 'row', 'bd_party', 'D', 'Let’s Party!', 'Saturday · 3 pm', ['bd_balloon', 'bd_cake', 'bd_gift']],
    ['Party favor bag', 'jar', 'bd_rowhats', 'R', 'Thank you!', 'for coming to my party', ['bd_pennants'], { x: 'Love, ____________' }],
    ['Thanks for coming', 'right', 'bd_scatter', 'S', 'Thanks for\ncoming!', 'it was a blast', ['bd_popper']],
    ['Ice cream party', 'left', 'bd_dash2', 'D', 'Ice Cream\nParty', 'two scoops of fun', ['bd_icecream']],
    ['Donut grow up', 'left', 'bd_chaindonuts', 'R', 'Donut\ngrow up!', 'happy birthday', ['bd_donut']],
    ['Cake slice', 'right', 'bd_cornercakes', 'H', 'Have your\ncake…', 'and eat it too', ['bd_slice']],
    ['Birthday bash', 'banner', 'bd_streamers', 'B', 'BIRTHDAY BASH', 'you’re invited', ['bd_horn', 'bd_cake', 'bd_horn']],
    ['Another year awesome', 'big', 'bd_confettiband', 'S', 'Another year\nmore awesome', '', ['bd_firework', 'bd_starballoon']],
    ['Star of the day', 'left', 'bd_scatter2', 'P', 'Star of\nthe day', 'shine bright!', ['bd_starballoon']],
    ['Birthday girl', 'name', 'bd_rowballoons', 'S', 'Birthday Girl', '', ['bd_heartballoon']],
    ['Birthday boy', 'name', 'bd_rowhats', 'B', 'BIRTHDAY BOY', '', ['bd_partyhat']],
    ['Party invitation', 'row', 'bd_bunting', 'S', 'You’re invited!', 'Date: _______  Time: _______', ['bd_balloon', 'bd_gift', 'bd_cake', 'bd_partyhat']],
    ['Birthday treats jar', 'jar', 'bd_rowcandles', 'F', 'Birthday Treats', 'baked with love', ['bd_cupcake_trio']],
    ['Cheers', 'center', 'bd_framecrown', 'P', 'Cheers to you!', 'and many more', ['bd_firework']],
    ['Happy B-day doodles', 'row', 'bd_garland', 'D', 'Happy B-day!', '', ['bd_cupcake', 'bd_candle', 'bd_icecream', 'bd_gift']],
    ['Balloon party', 'flank', 'bd_party', 'R', 'Balloon\nParty', '', ['bd_balloons', 'bd_balloondots']],
    ['Music & dancing', 'left', 'bd_streamers', 'D', 'Dance\nParty!', 'turn it up', ['bd_notes']],
    ['Present for you', 'left', 'bd_chaingifts', 'S', 'A present\nfor you', 'open me!', ['bd_gift_spark']],
    ['Old but gold', 'big', 'bd_framecrown', 'P', 'Not old,\nvintage', 'aged to perfection', ['bd_crown', 'bd_firework']],
    ['Count the candles', 'duo', 'bd_rowcandles', 'R', 'Happy\nBirthday', 'Age: ______', ['bd_candle', 'bd_cake']],
    ['First birthday', 'left', 'bd_cornerballoons', 'S', 'My first\nbirthday', '', ['bd_num1']],
    ['Kids party', 'banner', 'bd_party', 'D', 'PARTY!', 'games · cake · fun', ['bd_balloon', 'bd_icecream', 'bd_partyhat']],
    ['Birthday wishes', 'big', 'bd_scatter', 'S', 'Birthday\nWishes', 'with love from ________', ['bd_heartballoon', 'bd_confetti']],
    ['Celebrate', 'center', 'bd_garland2', 'B', 'CELEBRATE', 'good times', ['bd_popper_trio']],
    ['Party hats on', 'right', 'bd_rowhats', 'K', 'Hats on!', 'it’s party time', ['bd_partyhat']],
    ['Cake topper', 'center', 'bd_pennantsbd', 'S', 'Happy Birthday', '', ['bd_tiercake']],
    ['Little prince', 'left', 'bd_framecrown', 'S', 'Little\nPrince', 'is turning ____', ['bd_crown_badge']],
    ['Little princess', 'left', 'bd_cornerballoons', 'S', 'Little\nPrincess', 'is turning ____', ['bd_crown_spark']],
    ['Best day ever', 'flank', 'bd_scatter2', 'M', 'Best Day\nEver!', '', ['bd_firework', 'bd_starballoon']],
    ['Birthday banner', 'ribbon', 'bd_confettiband', 'S', 'Have a great day', 'from all of us', ['bd_banner', 'bd_streamer']],
    ['Treat yourself', 'right', 'bd_dash2', 'H', 'Treat\nyourself', 'you deserve it', ['bd_icecream']],
    ['Number balloon', 'left', 'bd_garland', 'R', 'Happy\nBirthday', '________ is turning ___', ['bd_num5']],
    ['Birthday checklist', 'jar', 'bd_rowballoons', 'R', 'Party Box', 'balloons · candles · hats', ['bd_balloon_trio'], { x: 'For: ______________' }]
  ]);

  K.theme({ id: 'birthday', name: 'Birthday', accent: '#d6336c', fonts: ['Arial Rounded MT Bold', 'Marker Felt', 'Noteworthy', 'Snell Roundhand', 'Chalkboard SE', 'Futura'], decorations, borders, templates });
})();
