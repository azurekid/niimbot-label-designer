/* Thanksgiving theme (Celebrations). Uses the helpers in kit.js. */
(function () {
  const K = LD.kit, d = K.draw, { circle, ellipse, rr, poly, line, paint, white, detail, reset, star, heart, leaf } = d;

  function mapleLeaf(ctx, o, cx, cy, s, rot = 0) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(s, s);
    const P = [[0, -40], [7, -26], [16, -30], [13, -12], [30, -22], [26, -12], [38, -8], [24, 2], [28, 10], [10, 6], [4, 16], [0, 14], [-4, 16], [-10, 6], [-28, 10], [-24, 2], [-38, -8], [-26, -12], [-30, -22], [-13, -12], [-16, -30], [-7, -26]];
    poly(ctx, P); paint(ctx, o, 2.6 / s);
    detail(ctx, o); ctx.lineWidth = 1.6 / s; line(ctx, [[0, 12], [0, -30]]); line(ctx, [[0, 0], [20, -12]]); line(ctx, [[0, 0], [-20, -12]]); reset(ctx, o);
    line(ctx, [[0, 14], [2, 30]], 3 / s);
    ctx.restore();
  }
  function oakLeaf(ctx, o, cx, cy, s, rot = 0) {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(0, 30);
    const lobes = [[8, 20], [14, 10], [10, 2], [16, -8], [10, -16], [12, -26], [0, -36]];
    ctx.moveTo(0, 30); lobes.forEach(([x, y], i) => ctx.quadraticCurveTo(x + 8, y + 6, x, y));
    [...lobes].reverse().slice(1).concat([[0, 30]]).forEach(([x, y]) => ctx.quadraticCurveTo(-x - 8, y + 6, -x, y));
    ctx.closePath(); paint(ctx, o, 2.4 / s);
    detail(ctx, o); line(ctx, [[0, 28], [0, -30]], 1.6 / s); reset(ctx, o);
    line(ctx, [[0, 28], [0, 38]], 3 / s);
    ctx.restore();
  }
  function pumpkin(ctx, o, cx, cy, rx, ry) {
    for (const [dx, w] of [[-0.55, 0.55], [0.55, 0.55], [0, 0.6]]) { ellipse(ctx, cx + dx * rx, cy, rx * w, ry); paint(ctx, o, 2.6); }
    detail(ctx, o); ctx.lineWidth = 1.6; for (const k of [-0.25, 0.25]) { ctx.beginPath(); ctx.ellipse(cx + k * rx * 0.6, cy, rx * 0.18, ry * 0.9, 0, -1.2, 1.2); ctx.stroke(); } reset(ctx, o);
    rr(ctx, cx - rx * 0.1, cy - ry - ry * 0.32, rx * 0.2, ry * 0.4, 2); ctx.fill();
    ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx + rx * 0.08, cy - ry - 2); ctx.bezierCurveTo(cx + rx * 0.5, cy - ry * 1.5, cx + rx * 0.7, cy - ry * 1.1, cx + rx * 0.5, cy - ry * 0.95); ctx.stroke();
    leaf(ctx, cx - rx * 0.05, cy - ry - 2, cx - rx * 0.55, cy - ry * 1.35, ry * 0.18); paint(ctx, o, 1.8);
  }
  function turkeyBody(ctx, o, cx, cy, s) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    for (let i = 0; i < 7; i++) { const a = Math.PI + (i + 0.5) / 7 * Math.PI; ctx.save(); ctx.rotate(a + Math.PI / 2); ctx.beginPath(); ctx.ellipse(0, -30, 9, 22, 0, 0, d.TAU); i % 2 ? white(ctx, o, 2.4 / s) : paint(ctx, o, 2.4 / s); if (i % 2) { ctx.beginPath(); ctx.ellipse(0, -40, 4, 8, 0, 0, d.TAU); ctx.fill(); } ctx.restore(); }
    ellipse(ctx, 0, 6, 20, 22); paint(ctx, o, 3 / s);
    circle(ctx, 0, -16, 12); white(ctx, o, 2.6 / s);
    for (const k of [-1, 1]) { circle(ctx, k * 4.5, -18, 2.2); ctx.fill(); }
    poly(ctx, [[-3.5, -13], [3.5, -13], [0, -7]]); ctx.fill();
    ctx.beginPath(); ctx.moveTo(2, -9); ctx.quadraticCurveTo(7, -4, 4, 2); ctx.quadraticCurveTo(0, -2, 1, -9); ctx.fill();
    for (const k of [-1, 1]) line(ctx, [[k * 7, 26], [k * 7, 34], [k * 12, 37]], 2.4 / s);
    ctx.restore();
  }

  const decorations = {
    tg_turkey: { name: 'Turkey', viewBox: [110, 90], draw(ctx, o) { turkeyBody(ctx, o, 55, 50, 1.05); } },
    tg_turkeyface: {
      name: 'Turkey face', viewBox: [90, 90],
      draw(ctx, o) {
        for (let i = 0; i < 9; i++) { const a = -Math.PI * 0.95 + i / 8 * Math.PI * 0.9; ctx.save(); ctx.translate(45, 56); ctx.rotate(a + Math.PI / 2); ctx.beginPath(); ctx.ellipse(0, -28, 8, 16, 0, 0, d.TAU); i % 2 ? paint(ctx, o, 2.2) : white(ctx, o, 2.2); ctx.restore(); }
        circle(ctx, 45, 58, 22); paint(ctx, o, 3);
        detail(ctx, o); for (const k of [-1, 1]) { circle(ctx, 45 + k * 8, 52, 3); ctx.fill(); } poly(ctx, [[40, 58], [50, 58], [45, 66]]); ctx.fill(); reset(ctx, o);
        ctx.beginPath(); ctx.moveTo(47, 63); ctx.quadraticCurveTo(54, 70, 50, 78); ctx.quadraticCurveTo(44, 72, 46, 63); white(ctx, o, 1.6);
      }
    },
    tg_pumpkin: { name: 'Pumpkin', viewBox: [100, 84], draw(ctx, o) { pumpkin(ctx, o, 50, 52, 42, 28); } },
    tg_pumpkins: { name: 'Pumpkin trio', viewBox: [140, 84], draw(ctx, o) { pumpkin(ctx, o, 36, 60, 30, 20); pumpkin(ctx, o, 106, 62, 26, 18); pumpkin(ctx, o, 70, 50, 34, 26); } },
    tg_pie: {
      name: 'Pie', viewBox: [110, 70],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(6, 30); ctx.lineTo(16, 60); ctx.lineTo(94, 60); ctx.lineTo(104, 30); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 1.8; for (let x = 20; x < 94; x += 10) line(ctx, [[x, 34], [x + (x - 55) * 0.12, 58]]); reset(ctx, o);
        ellipse(ctx, 55, 30, 50, 14); white(ctx, o, 3);
        ctx.save(); ellipse(ctx, 55, 30, 46, 11); ctx.clip(); ctx.lineWidth = 3.4; for (let x = -10; x < 120; x += 14) { line(ctx, [[x, 14], [x + 20, 46]]); line(ctx, [[x + 20, 14], [x, 46]]); } ctx.restore();
        ctx.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * d.TAU; ctx.lineTo(55 + Math.cos(a) * 50, 30 + Math.sin(a) * 14); } ctx.lineWidth = 4; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.setLineDash([]);
      }
    },
    tg_pieslice: {
      name: 'Pie slice', viewBox: [100, 70],
      draw(ctx, o) {
        poly(ctx, [[8, 56], [92, 56], [92, 40], [30, 16], [8, 40]]); white(ctx, o, 2.6);
        poly(ctx, [[8, 40], [92, 40], [92, 56], [8, 56]]); paint(ctx, o, 2.6);
        ctx.beginPath(); ctx.moveTo(8, 40); ctx.quadraticCurveTo(4, 24, 30, 12); ctx.quadraticCurveTo(40, 22, 30, 16); ctx.lineTo(8, 40); paint(ctx, o, 2.4);
        for (const [x, y, r] of [[60, 24, 9], [72, 22, 7], [66, 16, 6]]) { circle(ctx, x, y, r); white(ctx, o, 2); }
      }
    },
    tg_corn: {
      name: 'Corn', viewBox: [70, 110],
      draw(ctx, o) {
        ellipse(ctx, 35, 44, 16, 38); paint(ctx, o, 3);
        detail(ctx, o); for (let y = 12; y < 80; y += 8) for (let x = 25; x <= 45; x += 7) { circle(ctx, x + ((y / 8) % 2) * 3, y, 2.4); ctx.fill(); } reset(ctx, o);
        for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(35, 106); ctx.bezierCurveTo(35 + k * 30, 90, 35 + k * 30, 50, 35 + k * 14, 30); ctx.bezierCurveTo(35 + k * 18, 60, 35 + k * 10, 86, 35, 96); ctx.closePath(); white(ctx, o, 2.4); }
      }
    },
    tg_maple: { name: 'Maple leaf', viewBox: [84, 90], draw(ctx, o) { mapleLeaf(ctx, o, 42, 48, 1.05); } },
    tg_oak: { name: 'Oak leaf', viewBox: [60, 90], draw(ctx, o) { oakLeaf(ctx, o, 30, 46, 1.05, 0.15); } },
    tg_leaves: { name: 'Falling leaves', viewBox: [120, 90], draw(ctx, o) { mapleLeaf(ctx, o, 34, 40, 0.7, -0.4); oakLeaf(ctx, o, 82, 34, 0.7, 0.6); mapleLeaf(ctx, Object.assign({}, o, { outline: !o.outline }), 74, 70, 0.45, 0.8); } },
    tg_acorn: {
      name: 'Acorn', viewBox: [70, 90],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(12, 38); ctx.bezierCurveTo(12, 74, 30, 86, 35, 88); ctx.bezierCurveTo(40, 86, 58, 74, 58, 38); ctx.closePath(); white(ctx, o, 3);
        ctx.beginPath(); ctx.moveTo(6, 40); ctx.bezierCurveTo(4, 14, 66, 14, 64, 40); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 1.6; for (let x = 14; x < 60; x += 8) { line(ctx, [[x, 38], [x + 6, 24]]); line(ctx, [[x + 6, 38], [x, 24]]); } reset(ctx, o);
        line(ctx, [[35, 20], [38, 6]], 4);
      }
    },
    tg_acorns: { name: 'Acorn pair', viewBox: [100, 90], draw(ctx, o) { for (const [x, r] of [[32, -0.3], [68, 0.3]]) { ctx.save(); ctx.translate(x, 50); ctx.rotate(r); ctx.translate(-35 * 0.75, -45 * 0.75); ctx.scale(0.75, 0.75); decorations.tg_acorn.draw(ctx, o); ctx.restore(); } oakLeaf(ctx, o, 50, 16, 0.4, 1.4); } },
    tg_wheat: {
      name: 'Wheat', viewBox: [60, 110],
      draw(ctx, o) {
        line(ctx, [[30, 40], [30, 108]], 2.6);
        for (let i = 0; i < 6; i++) { const y = 14 + i * 9; for (const k of [-1, 1]) { ellipse(ctx, 30 + k * 7, y, 5, 9, k * 0.5); paint(ctx, o, 1.8); } }
        ellipse(ctx, 30, 8, 4, 8); paint(ctx, o, 1.8);
        for (const k of [-1, 1]) line(ctx, [[30 + k * 9, 14], [30 + k * 18, 2]], 1.2);
      }
    },
    tg_wheatbundle: { name: 'Wheat bundle', viewBox: [100, 110], draw(ctx, o) { for (const r of [-0.35, 0, 0.35]) { ctx.save(); ctx.translate(50, 80); ctx.rotate(r); ctx.translate(-30, -80); decorations.tg_wheat.draw(ctx, o); ctx.restore(); } d.bow(ctx, o, 50, 80, 0.9); } },
    tg_cornucopia: {
      name: 'Cornucopia', viewBox: [130, 90],
      draw(ctx, o) {
        pumpkin(ctx, o, 30, 54, 20, 15);
        for (const [x, y] of [[44, 36], [52, 62]]) { circle(ctx, x, y, 11); white(ctx, o, 2.4); }
        ctx.save(); ctx.translate(30, 30); ctx.rotate(-0.9); ctx.scale(0.42, 0.42); ctx.translate(-35, -55); decorations.tg_corn.draw(ctx, o); ctx.restore();
        ctx.beginPath(); ctx.moveTo(52, 26); ctx.bezierCurveTo(80, 28, 110, 44, 124, 68); ctx.quadraticCurveTo(116, 62, 110, 70); ctx.bezierCurveTo(96, 80, 72, 82, 54, 80); ctx.bezierCurveTo(64, 64, 64, 40, 52, 26); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 1.8; for (const t of [0.25, 0.5, 0.72]) { ctx.beginPath(); ctx.moveTo(56 + t * 50, 28 + t * 18); ctx.quadraticCurveTo(64 + t * 40, 54, 56 + t * 44, 80 - t * 6); ctx.stroke(); } reset(ctx, o);
      }
    },
    tg_apple: {
      name: 'Apple', viewBox: [80, 90],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(40, 26); ctx.bezierCurveTo(20, 12, 2, 28, 6, 52); ctx.bezierCurveTo(10, 78, 30, 90, 40, 82); ctx.bezierCurveTo(50, 90, 70, 78, 74, 52); ctx.bezierCurveTo(78, 28, 60, 12, 40, 26); ctx.closePath(); paint(ctx, o, 3);
        line(ctx, [[40, 26], [42, 8]], 3.4); leaf(ctx, 43, 14, 64, 6, 6); paint(ctx, o, 2);
        detail(ctx, o); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(24, 44, 9, Math.PI * 1.1, Math.PI * 1.5); ctx.stroke(); reset(ctx, o);
      }
    },
    tg_pear: {
      name: 'Pear', viewBox: [70, 100],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(35, 16); ctx.bezierCurveTo(22, 16, 24, 40, 16, 52); ctx.bezierCurveTo(2, 72, 12, 96, 35, 96); ctx.bezierCurveTo(58, 96, 68, 72, 54, 52); ctx.bezierCurveTo(46, 40, 48, 16, 35, 16); ctx.closePath(); paint(ctx, o, 3);
        line(ctx, [[35, 16], [38, 2]], 3.2); leaf(ctx, 37, 8, 58, 4, 5); paint(ctx, o, 2);
      }
    },
    tg_sunflower: { name: 'Sunflower', viewBox: [90, 90], draw(ctx, o) { for (let i = 0; i < 16; i++) { const a = i / 16 * d.TAU; ellipse(ctx, 45 + Math.cos(a) * 30, 45 + Math.sin(a) * 30, 13, 6, a); white(ctx, o, 2); } circle(ctx, 45, 45, 20); paint(ctx, o, 3); detail(ctx, o); for (let i = 0; i < 18; i++) { const a = i * 2.4, r = Math.sqrt(i) * 4; circle(ctx, 45 + Math.cos(a) * r, 45 + Math.sin(a) * r, 1.6); ctx.fill(); } reset(ctx, o); } },
    tg_pilgrimhat: {
      name: 'Pilgrim hat', viewBox: [100, 80],
      draw(ctx, o) {
        ellipse(ctx, 50, 66, 48, 10); paint(ctx, o, 3);
        poly(ctx, [[20, 64], [28, 8], [72, 8], [80, 64]]); paint(ctx, o, 3);
        ctx.beginPath(); ctx.rect(24, 44, 52, 12); white(ctx, o, 2.4);
        ctx.lineWidth = 3; ctx.strokeStyle = o.ink; ctx.strokeRect(42, 42, 16, 16);
      }
    },
    tg_mug: {
      name: 'Cider mug', viewBox: [90, 90],
      draw(ctx, o) {
        ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(70, 54, 12, -1.4, 1.4); ctx.stroke();
        rr(ctx, 12, 30, 58, 56, 8); paint(ctx, o, 3);
        detail(ctx, o); mapleLeaf(ctx, Object.assign({}, o, { outline: false, ink: o.outline ? o.ink : o.paper }), 41, 60, 0.45); reset(ctx, o);
        ctx.lineWidth = 2.4; for (const x of [28, 42, 56]) { ctx.beginPath(); ctx.moveTo(x, 24); ctx.bezierCurveTo(x - 6, 16, x + 6, 10, x, 2); ctx.stroke(); }
      }
    },
    tg_cranberry: { name: 'Cranberries', viewBox: [90, 70], draw(ctx, o) { leaf(ctx, 30, 20, 4, 6, 7); paint(ctx, o, 2); leaf(ctx, 56, 18, 84, 8, 7); paint(ctx, o, 2); for (const [x, y, r] of [[28, 40, 13], [52, 38, 14], [40, 56, 13], [66, 54, 11], [18, 58, 9]]) { circle(ctx, x, y, r); paint(ctx, o, 2.4); detail(ctx, o); circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.2); ctx.fill(); reset(ctx, o); } } },
    tg_mushroom: {
      name: 'Mushroom', viewBox: [80, 84],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(30, 42); ctx.quadraticCurveTo(26, 70, 24, 80); ctx.lineTo(56, 80); ctx.quadraticCurveTo(54, 70, 50, 42); ctx.closePath(); white(ctx, o, 2.6);
        ctx.beginPath(); ctx.moveTo(4, 44); ctx.bezierCurveTo(4, 6, 76, 6, 76, 44); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); for (const [x, y, r] of [[24, 26, 5], [44, 18, 6], [60, 32, 4.5], [36, 36, 3.5]]) { circle(ctx, x, y, r); o.outline ? ctx.stroke() : ctx.fill(); } reset(ctx, o);
      }
    },
    tg_gourd: {
      name: 'Gourd', viewBox: [70, 100],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(35, 14); ctx.bezierCurveTo(22, 14, 22, 40, 22, 46); ctx.bezierCurveTo(4, 56, 4, 94, 35, 94); ctx.bezierCurveTo(66, 94, 66, 56, 48, 46); ctx.bezierCurveTo(48, 40, 48, 14, 35, 14); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 1.8; for (const k of [-10, 0, 10]) { ctx.beginPath(); ctx.moveTo(35 + k * 0.5, 18); ctx.quadraticCurveTo(35 + k * 2.4, 66, 35 + k, 92); ctx.stroke(); } reset(ctx, o);
        line(ctx, [[35, 14], [40, 2]], 4);
      }
    },
    tg_cutlery: {
      name: 'Plate & cutlery', viewBox: [130, 80],
      draw(ctx, o) {
        circle(ctx, 65, 40, 36); white(ctx, o, 3); circle(ctx, 65, 40, 26); ctx.lineWidth = 2; ctx.stroke();
        heart(ctx, 65, 40, 10); paint(ctx, o, 2);
        rr(ctx, 12, 32, 6, 46, 3); ctx.fill(); for (const x of [8, 13, 18, 23]) line(ctx, [[x, 4], [x, 24]], 2.2); rr(ctx, 7, 20, 16, 14, 4); ctx.fill();
        rr(ctx, 112, 30, 6, 48, 3); ctx.fill(); ctx.beginPath(); ctx.moveTo(112, 34); ctx.lineTo(112, 4); ctx.quadraticCurveTo(126, 10, 118, 34); ctx.closePath(); paint(ctx, o, 2);
      }
    },
    tg_candle: {
      name: 'Harvest candle', viewBox: [80, 100],
      draw(ctx, o) {
        rr(ctx, 22, 38, 36, 56, 4); paint(ctx, o, 3);
        ctx.beginPath(); ctx.moveTo(40, 6); ctx.bezierCurveTo(52, 20, 48, 34, 40, 34); ctx.bezierCurveTo(32, 34, 28, 20, 40, 6); paint(ctx, o, 2);
        line(ctx, [[40, 34], [40, 40]], 2);
        for (const [x, r] of [[14, -0.6], [66, 0.6]]) { mapleLeaf(ctx, o, x, 88, 0.36, r); }
        detail(ctx, o); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(28, 50); ctx.lineTo(28, 80); ctx.stroke(); reset(ctx, o);
      }
    },
    tg_moon: { name: 'Harvest moon', viewBox: [110, 90], draw(ctx, o) { circle(ctx, 56, 42, 36); paint(ctx, o, 3); detail(ctx, o); for (const [x, y, r] of [[44, 30, 6], [66, 50, 8], [52, 58, 4], [70, 28, 3.6]]) { circle(ctx, x, y, r); o.outline ? (ctx.lineWidth = 1.6, ctx.stroke()) : ctx.fill(); } reset(ctx, o); ctx.beginPath(); ctx.moveTo(0, 90); for (let x = 0; x <= 110; x += 10) ctx.lineTo(x + 5, 76 - (x * 13 % 9)), ctx.lineTo(x + 10, 90); ctx.closePath(); ctx.fill(); } },
    tg_basket: {
      name: 'Apple basket', viewBox: [110, 90],
      draw(ctx, o) {
        for (const [x, y] of [[32, 34], [56, 28], [80, 34], [44, 42], [68, 42]]) { ctx.save(); ctx.translate(x - 16, y - 18); ctx.scale(0.4, 0.4); decorations.tg_apple.draw(ctx, o); ctx.restore(); }
        poly(ctx, [[6, 46], [104, 46], [92, 88], [18, 88]]); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2; for (const y of [58, 72]) line(ctx, [[10, y], [100, y]]); for (let x = 22; x < 92; x += 12) line(ctx, [[x, 48], [x + (x - 55) * 0.1, 86]]); reset(ctx, o);
      }
    },
    tg_thankful: {
      name: 'Thankful banner', viewBox: [180, 56],
      draw(ctx, o) {
        for (const k of [-1, 1]) { poly(ctx, [[90 + k * 70, 18], [90 + k * 88, 18], [90 + k * 80, 30], [90 + k * 88, 44], [90 + k * 70, 44]]); paint(ctx, o, 2.4); }
        ctx.beginPath(); ctx.moveTo(20, 10); ctx.quadraticCurveTo(90, 2, 160, 10); ctx.lineTo(160, 38); ctx.quadraticCurveTo(90, 30, 20, 38); ctx.closePath(); paint(ctx, o, 2.6);
        d.text(ctx, 'THANKFUL', 90, 22, 20, { font: 'Georgia, serif', color: o.outline ? o.ink : o.paper });
      }
    },
    tg_garland: {
      name: 'Leaf garland', viewBox: [200, 50],
      draw(ctx, o) {
        ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(4, 6); ctx.quadraticCurveTo(100, 26, 196, 6); ctx.stroke();
        for (let i = 0; i < 7; i++) { const t = (i + 0.5) / 7, x = 4 + t * 192, y = 6 + 40 * t * (1 - t) + 14; (i % 2 ? oakLeaf : mapleLeaf)(ctx, i % 3 === 2 ? Object.assign({}, o, { outline: !o.outline }) : o, x, y + 4, 0.34, Math.PI + (i % 2 ? 0.2 : -0.2)); }
      }
    }
  };
  K.variants(decorations, ['tg_turkey', 'tg_pumpkin', 'tg_maple', 'tg_pie', 'tg_acorn', 'tg_corn', 'tg_apple', 'tg_sunflower', 'tg_wheat', 'tg_turkeyface', 'tg_mug', 'tg_oak'], 66);

  const borders = K.borders({
    tg_cornerleaves: ['Leaf corners', 'corners', { keys: ['tg_maple', 'tg_oak'] }],
    tg_cornerpumpkin: ['Pumpkin corners', 'corners', { keys: ['tg_pumpkin'], frame: false }],
    tg_cornerwheat: ['Wheat corners', 'corners', { keys: ['tg_wheat'] }],
    tg_rowleaves: ['Leaf rows', 'rows', { keys: ['tg_maple', 'tg_oak'], tilt: true }],
    tg_rowacorns: ['Acorn rows', 'rows', { keys: ['tg_acorn'], alt: true }],
    tg_chainleaves: ['Leaf chain', 'chain', { keys: ['tg_maple', 'tg_oak'] }],
    tg_chainacorn: ['Acorn & leaf chain', 'chain', { keys: ['tg_acorn', 'tg_maple'] }],
    tg_garland: ['Leaf garland', 'garland', { keys: ['tg_maple', 'tg_oak', 'tg_acorn'], count: 8 }],
    tg_garland2: ['Harvest garland', 'garland', { keys: ['tg_pumpkin', 'tg_apple', 'tg_corn'], count: 6 }],
    tg_scatter: ['Falling leaves', 'scatter', { keys: ['tg_maple', 'tg_oak', 'tg_acorn'] }],
    tg_scatter2: ['Harvest scatter', 'scatter', { keys: ['tg_pumpkin', 'tg_wheat', 'tg_apple'] }],
    tg_frameleaf: ['Leaf frame', 'framed', { keys: ['tg_maple'] }],
    tg_frameturkey: ['Turkey frame', 'framed', { keys: ['tg_turkey', 'tg_pie'], sides: true }],
    tg_garlands: ['Leaf garlands top & bottom', 'topbottom', { keys: ['tg_garland'], height: 0.16 }],
    tg_banners: ['Thankful top & bottom', 'topbottom', { keys: ['tg_thankful'], height: 0.13, upright: true }],
    tg_dash: ['Dashed with leaves', 'dashframe', { keys: ['tg_maple', 'tg_pumpkin'] }],
    tg_dash2: ['Dashed with pie', 'dashframe', { keys: ['tg_pieslice', 'tg_mug'] }],
    tg_bunting: ['Leaf bunting', 'bunting', { keys: ['tg_maple'] }],
    tg_thanksflags: ['THANKS flags', 'bunting', { count: 6, letters: 'THANKS' }],
    tg_plaid: ['Plaid frame', (ctx, W, H, el) => {
      const m = el.margin + 2, b = Math.min(W, H) * 0.075;
      ctx.save(); ctx.beginPath(); ctx.rect(m, m, W - 2 * m, H - 2 * m); ctx.rect(m + b, m + b, W - 2 * (m + b), H - 2 * (m + b)); ctx.clip('evenodd');
      for (let x = m; x < W; x += b) ctx.fillRect(x, 0, b * 0.35, H);
      for (let y = m; y < H; y += b) ctx.fillRect(0, y, W, b * 0.35);
      ctx.lineWidth = 1; for (let x = m + b * 0.6; x < W; x += b) line(ctx, [[x, 0], [x, H]]); for (let y = m + b * 0.6; y < H; y += b) line(ctx, [[0, y], [W, y]]);
      ctx.restore(); ctx.lineWidth = 2; ctx.strokeRect(m, m, W - 2 * m, H - 2 * m); ctx.strokeRect(m + b, m + b, W - 2 * (m + b), H - 2 * (m + b));
    }],
    tg_vine: ['Twig frame', (ctx, W, H, el) => {
      const m = el.margin + 4, s = Math.min(W, H) * 0.05;
      ctx.lineWidth = 2.4; ctx.beginPath();
      const wob = (x0, y0, x1, y1) => { const n = 30; for (let i = 0; i <= n; i++) { const t = i / n, w = Math.sin(t * 19) * 1.6; ctx.lineTo(x0 + (x1 - x0) * t + (y1 - y0 ? w : 0), y0 + (y1 - y0) * t + (y1 - y0 ? 0 : w)); } };
      ctx.moveTo(m, m); wob(m, m, W - m, m); wob(W - m, m, W - m, H - m); wob(W - m, H - m, m, H - m); wob(m, H - m, m, m); ctx.stroke();
      const n = Math.round((W - 2 * m) / (s * 4));
      for (let i = 1; i < n; i++) for (const y of [m, H - m]) { const x = m + i * (W - 2 * m) / n; leaf(ctx, x, y, x + s * 1.4, y + (y === m ? -1 : 1) * s * 1.2, s * 0.45); ctx.fill(); }
      for (const [x, y] of [[m, m], [W - m, m], [m, H - m], [W - m, H - m]]) { ctx.beginPath(); ctx.arc(x, y, s * 0.6, 0, 6.3); ctx.fill(); }
    }]
  });

  const templates = K.templates([
    ['Happy Thanksgiving', 'left', 'tg_scatter', 'S', 'Happy\nThanksgiving', 'gather · give thanks', ['tg_turkey']],
    ['Give thanks', 'center', 'tg_garlands', 'S', 'Give Thanks', '', ['tg_cornucopia']],
    ['Grateful', 'right', 'tg_cornerleaves', 'H', 'Grateful &\nthankful', '', ['tg_pumpkin']],
    ['Gobble gobble', 'center', 'tg_rowleaves', 'R', 'Gobble Gobble!', '', ['tg_turkeyface']],
    ['Thanksgiving tag', 'tag', 'tg_dash', 'S', 'Thank you', '', ['tg_pie']],
    ['Pumpkin pie', 'left', 'tg_plaid', 'F', 'Pumpkin\npie', 'made with love', ['tg_pie']],
    ['Harvest', 'banner', 'tg_garland2', 'B', 'HARVEST', 'from our garden', ['tg_corn', 'tg_pumpkins', 'tg_wheat']],
    ['Thankful', 'center', 'tg_vine', 'S', 'Thankful for you', '', ['tg_thankful']],
    ['Leftovers', 'jar', 'tg_plaid', 'B', 'Leftovers', 'from the feast', ['tg_garland'], { x: 'date: ____________' }],
    ['Pumpkin spice', 'left', 'tg_scatter2', 'S', 'Pumpkin\nspice', 'and everything nice', ['tg_mug']],
    ['Fall harvest', 'left', 'tg_cornerwheat', 'P', 'Fall\nHarvest', '', ['tg_cornucopia']],
    ['Turkey day', 'right', 'tg_frameturkey', 'R', 'Turkey\nday', '', ['tg_turkey']],
    ['Place card', 'name', 'tg_garlands', 'S', 'Welcome', '', ['tg_maple'], { x: '________________' }],
    ['Friendsgiving', 'center', 'tg_thanksflags', 'S', 'Friendsgiving', 'bring a dish', ['tg_cutlery']],
    ['Gather', 'big', 'tg_scatter', 'S', 'Gather\ntogether', '', ['tg_maple', 'tg_oak']],
    ['Count your blessings', 'left', 'tg_frameleaf', 'S', 'Count your\nblessings', '', ['tg_wheatbundle']],
    ['Apple cider', 'left', 'tg_chainacorn', 'D', 'Hot apple\ncider', 'warm & spiced', ['tg_mug']],
    ['Apple picking', 'left', 'tg_rowleaves', 'D', 'Apple\npicking', '', ['tg_basket']],
    ['Cranberry sauce', 'jar', 'tg_dash2', 'F', 'Cranberry Sauce', 'homemade', ['tg_garland'], { x: 'made on: ____________' }],
    ['Fall leaves', 'row', 'tg_bunting', 'S', 'Hello Autumn', '', ['tg_maple', 'tg_oak', 'tg_acorn', 'tg_maple']],
    ['Autumn blessings', 'right', 'tg_cornerpumpkin', 'S', 'Autumn\nblessings', '', ['tg_sunflower']],
    ['Corn', 'left', 'tg_cornerwheat', 'B', 'Sweet\ncorn', '', ['tg_corn']],
    ['Pie bar', 'banner', 'tg_plaid', 'B', 'PIE BAR', 'grab a slice', ['tg_pieslice', 'tg_pie', 'tg_pieslice']],
    ['Thanks a latte', 'left', 'tg_dash2', 'H', 'Thanks a\nlatte', '', ['tg_mug_badge']],
    ['Pilgrim', 'left', 'tg_chainleaves', 'F', 'Pilgrim\nparty', '', ['tg_pilgrimhat']],
    ['Kids table', 'center', 'tg_thanksflags', 'R', 'Kids Table', 'no grown-ups allowed', ['tg_turkeyface']],
    ['Harvest moon', 'left', 'tg_scatter', 'S', 'Harvest\nmoon', '', ['tg_moon']],
    ['Mushroom', 'right', 'tg_vine', 'D', 'Forest\nfeast', '', ['tg_mushroom']],
    ['Gourd vibes', 'flank', 'tg_rowacorns', 'R', 'Oh my\ngourd!', '', ['tg_gourd', 'tg_pumpkin']],
    ['Sunflower', 'left', 'tg_cornerleaves', 'S', 'Sunny\nautumn', '', ['tg_sunflower']],
    ['Thankful hearts', 'center', 'tg_frameleaf', 'S', 'Thankful hearts', 'and full bellies', ['tg_cutlery']],
    ['Turkey trot', 'big', 'tg_rowacorns', 'B', 'Turkey\nTrot', '', ['tg_turkey', 'tg_turkeyface']],
    ['Acorns', 'left', 'tg_chainacorn', 'D', 'Little\nacorns', 'grow into mighty oaks', ['tg_acorns']],
    ['Home baked', 'tag', 'tg_dash', 'F', 'Home baked', '', ['tg_pieslice']],
    ['Cornucopia', 'ribbon', 'tg_frameturkey', 'S', 'Abundance', 'a season of plenty', ['tg_garland', 'tg_garland']],
    ['Candle', 'right', 'tg_frameleaf', 'S', 'Cozy\nautumn', '', ['tg_candle']],
    ['Leaf pile', 'center', 'tg_garlands', 'D', 'Fall in love', 'with autumn', ['tg_leaves']],
    ['Cranberries', 'left', 'tg_vine', 'F', 'Fresh\ncranberries', '', ['tg_cranberry']],
    ['Thanksgiving dinner', 'banner', 'tg_garlands', 'B', 'DINNER', 'Thursday · 5 pm', ['tg_turkey', 'tg_cutlery', 'tg_pie']],
    ['Thankful name', 'name', 'tg_cornerleaves', 'S', 'I am thankful for', '', ['tg_maple_trio']],
    ['Wheat & thanks', 'flank', 'tg_plaid', 'S', 'Give\nthanks', '', ['tg_wheat', 'tg_wheat']],
    ['Seasonal greetings', 'big', 'tg_scatter2', 'S', 'Happy\nFall Y’all', '', ['tg_pumpkin', 'tg_apple']],
    ['Apple', 'right', 'tg_rowleaves', 'F', 'Apple\nbutter', 'small batch', ['tg_apple_badge']],
    ['Pear', 'left', 'tg_dash', 'F', 'Pear\njam', '', ['tg_pear']],
    ['Pumpkin patch', 'row', 'tg_rowacorns', 'R', 'Pumpkin Patch', '', ['tg_pumpkin', 'tg_gourd', 'tg_pumpkin', 'tg_gourd']],
    ['Thankful turkey', 'duo', 'tg_scatter', 'R', 'Stuffed\n& happy', '', ['tg_turkey', 'tg_pie']],
    ['Blessed', 'center', 'tg_banners', 'S', 'Blessed', 'family · friends · food', ['tg_sunflower_spark']],
    ['Gratitude', 'right', 'tg_cornerwheat', 'P', 'Gratitude', '', ['tg_wheatbundle_badge']],
    ['Autumn wreath', 'left', 'tg_chainleaves', 'S', 'Welcome\nautumn', '', ['tg_leaves']]
  ]);

  K.theme({ id: 'thanksgiving', name: 'Thanksgiving', accent: '#b5651d', fonts: ['Snell Roundhand', 'Baskerville', 'Futura', 'Noteworthy', 'Bradley Hand', 'Georgia'], decorations, borders, templates });
})();
