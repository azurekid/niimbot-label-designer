/* Back to School theme (Celebrations). Uses the helpers in kit.js. */
(function () {
  const K = LD.kit, d = K.draw, { circle, ellipse, rr, poly, line, paint, white, detail, reset, star, heart, leaf } = d;
  const BLOCK = 'Arial Rounded MT Bold, Arial Black, Arial, sans-serif';

  function pencil(ctx, o, x0, y0, len, w, rot = 0) {
    ctx.save(); ctx.translate(x0, y0); ctx.rotate(rot);
    rr(ctx, 0, -w / 2, w * 0.9, w, w * 0.3); white(ctx, o, 2.4);
    ctx.beginPath(); ctx.rect(w * 0.7, -w / 2, w * 0.55, w); paint(ctx, o, 2.4);
    ctx.beginPath(); ctx.rect(w * 1.25, -w / 2, len - w * 2.6, w); paint(ctx, o, 2.6);
    detail(ctx, o); ctx.lineWidth = 1.4; line(ctx, [[w * 1.3, 0], [len - w * 1.4, 0]]); reset(ctx, o);
    poly(ctx, [[len - w * 1.35, -w / 2], [len, 0], [len - w * 1.35, w / 2]]); white(ctx, o, 2.4);
    poly(ctx, [[len - w * 0.45, -w * 0.17], [len, 0], [len - w * 0.45, w * 0.17]]); ctx.fill();
    ctx.restore();
  }
  function book(ctx, o, x, y, w, h, label) {
    rr(ctx, x, y, w, h, 3); paint(ctx, o, 2.6);
    ctx.beginPath(); ctx.rect(x + w * 0.12, y, w * 0.08, h); detail(ctx, o); ctx.fill(); reset(ctx, o);
    if (label) { rr(ctx, x + w * 0.3, y + h * 0.18, w * 0.58, h * 0.24, 2); white(ctx, o, 1.6); }
  }

  const decorations = {
    sc_pencil: { name: 'Pencil', viewBox: [140, 34], draw(ctx, o) { pencil(ctx, o, 4, 17, 132, 24); } },
    sc_pencils: { name: 'Crossed pencils', viewBox: [100, 100], draw(ctx, o) { pencil(ctx, o, 10, 14, 110, 18, Math.PI / 4); pencil(ctx, o, 90, 14, 110, 18, Math.PI * 3 / 4); } },
    sc_crayon: {
      name: 'Crayon', viewBox: [130, 34],
      draw(ctx, o) {
        rr(ctx, 4, 6, 92, 22, 4); paint(ctx, o, 2.6);
        ctx.beginPath(); ctx.rect(22, 6, 56, 22); white(ctx, o, 2);
        d.text(ctx, 'CRAYON', 50, 17, 11, { font: BLOCK });
        for (const x of [14, 86]) line(ctx, [[x, 8], [x, 26]], 2.2);
        poly(ctx, [[96, 8], [124, 14], [124, 20], [96, 26]]); paint(ctx, o, 2.4);
      }
    },
    sc_crayons: { name: 'Crayon box', viewBox: [90, 100], draw(ctx, o) { for (let i = 0; i < 5; i++) { const x = 14 + i * 13; rr(ctx, x, 8 + (i % 2) * 6, 10, 50, 2); i % 2 ? white(ctx, o, 2) : paint(ctx, o, 2); poly(ctx, [[x, 9 + (i % 2) * 6], [x + 5, (i % 2) * 6], [x + 10, 9 + (i % 2) * 6]]); paint(ctx, o, 1.6); } poly(ctx, [[6, 40], [84, 40], [80, 96], [10, 96]]); paint(ctx, o, 3); ctx.beginPath(); ctx.ellipse(45, 64, 24, 12, 0, 0, d.TAU); white(ctx, o, 2); d.text(ctx, 'Crayons', 45, 64, 11, { font: BLOCK }); } },
    sc_ruler: {
      name: 'Ruler', viewBox: [160, 34],
      draw(ctx, o) {
        rr(ctx, 4, 4, 152, 26, 3); white(ctx, o, 2.6);
        ctx.lineWidth = 1.6; for (let i = 0; i <= 28; i++) { const x = 10 + i * 5.2; line(ctx, [[x, 4], [x, 4 + (i % 5 ? 6 : i % 10 ? 9 : 12)]]); }
        for (const [i, n] of [[10, '1'], [20, '2']]) d.text(ctx, n, 10 + i * 5.2, 23, 9, { font: BLOCK });
      }
    },
    sc_scissors: {
      name: 'Scissors', viewBox: [110, 70],
      draw(ctx, o) {
        for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(44, 35); ctx.lineTo(106, 35 + k * 22); ctx.lineTo(104, 35 + k * 16); ctx.lineTo(50, 35 - k * 2); ctx.closePath(); white(ctx, o, 2.4); }
        for (const k of [-1, 1]) { ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(22, 35 + k * 18, 15, 11, 0, 0, d.TAU); ctx.stroke(); if (o.outline) { ctx.lineWidth = 3; ctx.strokeStyle = o.paper; ctx.stroke(); ctx.strokeStyle = o.ink; } line(ctx, [[36, 35 + k * 12], [48, 35]], 6); }
        circle(ctx, 48, 35, 3.4); ctx.fill();
      }
    },
    sc_backpack: {
      name: 'Backpack', viewBox: [90, 110],
      draw(ctx, o) {
        ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(45, 22, 14, Math.PI, 0); ctx.stroke();
        rr(ctx, 10, 20, 70, 86, 16); paint(ctx, o, 3);
        rr(ctx, 20, 60, 50, 38, 8); white(ctx, o, 2.6);
        line(ctx, [[20, 74], [70, 74]], 2); rr(ctx, 40, 70, 10, 8, 2); ctx.fill();
        detail(ctx, o); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(18, 40); ctx.quadraticCurveTo(45, 50, 72, 40); ctx.stroke(); reset(ctx, o);
      }
    },
    sc_book: { name: 'Book', viewBox: [80, 100], draw(ctx, o) { book(ctx, o, 10, 6, 60, 88, true); ctx.beginPath(); ctx.rect(14, 88, 56, 8); white(ctx, o, 2); } },
    sc_books: {
      name: 'Book stack', viewBox: [110, 100],
      draw(ctx, o) {
        rr(ctx, 10, 72, 90, 22, 3); paint(ctx, o, 2.6); detail(ctx, o); line(ctx, [[22, 78], [88, 78]], 2); line(ctx, [[22, 88], [88, 88]], 2); reset(ctx, o);
        rr(ctx, 18, 50, 78, 22, 3); white(ctx, o, 2.6); line(ctx, [[30, 61], [84, 61]], 2);
        rr(ctx, 14, 28, 84, 22, 3); paint(ctx, o, 2.6); detail(ctx, o); ctx.fillRect(70, 28, 8, 22); reset(ctx, o);
        ctx.save(); ctx.translate(60, 14); ctx.scale(0.36, 0.36); ctx.translate(-40, -45); decorations.sc_apple.draw(ctx, o); ctx.restore();
      }
    },
    sc_openbook: {
      name: 'Open book', viewBox: [120, 80],
      draw(ctx, o) {
        for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(60, 18); ctx.quadraticCurveTo(60 + k * 30, 6, 60 + k * 56, 12); ctx.lineTo(60 + k * 56, 66); ctx.quadraticCurveTo(60 + k * 30, 60, 60, 72); ctx.closePath(); white(ctx, o, 2.6); ctx.lineWidth = 1.6; for (const y of [26, 36, 46, 56]) { ctx.beginPath(); ctx.moveTo(60 + k * 8, y + 2); ctx.quadraticCurveTo(60 + k * 30, y - 8, 60 + k * 48, y - 2); ctx.stroke(); } }
        ctx.beginPath(); ctx.moveTo(4, 18); ctx.lineTo(4, 74); ctx.quadraticCurveTo(32, 66, 60, 78); ctx.quadraticCurveTo(88, 66, 116, 74); ctx.lineTo(116, 18); ctx.lineWidth = 3; ctx.stroke();
      }
    },
    sc_notebook: {
      name: 'Notebook', viewBox: [80, 100],
      draw(ctx, o) {
        rr(ctx, 12, 6, 62, 88, 4); white(ctx, o, 2.6);
        ctx.lineWidth = 1.4; for (let y = 22; y < 90; y += 9) line(ctx, [[22, y], [70, y]]); line(ctx, [[30, 8], [30, 92]]);
        for (let y = 14; y < 92; y += 12) { ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(12, y, 6, 3.4, 0, 0, d.TAU); ctx.stroke(); }
        if (!o.outline) { ctx.fillRect(32, 22, 32, 10); }
      }
    },
    sc_apple: {
      name: 'Teacher’s apple', viewBox: [80, 90],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(40, 26); ctx.bezierCurveTo(20, 12, 2, 28, 6, 52); ctx.bezierCurveTo(10, 78, 30, 90, 40, 82); ctx.bezierCurveTo(50, 90, 70, 78, 74, 52); ctx.bezierCurveTo(78, 28, 60, 12, 40, 26); ctx.closePath(); paint(ctx, o, 3);
        line(ctx, [[40, 26], [42, 8]], 3.4); leaf(ctx, 43, 14, 64, 6, 6); paint(ctx, o, 2);
        detail(ctx, o); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(24, 44, 9, Math.PI * 1.1, Math.PI * 1.5); ctx.stroke(); reset(ctx, o);
      }
    },
    sc_bus: {
      name: 'School bus', viewBox: [150, 80],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(6, 62); ctx.lineTo(6, 14); ctx.quadraticCurveTo(6, 6, 14, 6); ctx.lineTo(116, 6); ctx.quadraticCurveTo(126, 6, 128, 16); ctx.lineTo(132, 34); ctx.lineTo(144, 38); ctx.lineTo(144, 62); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); for (let i = 0; i < 5; i++) rr(ctx, 14 + i * 22, 14, 16, 16, 2), ctx.fill(); poly(ctx, [[120, 14], [126, 14], [130, 32], [120, 32]]); ctx.fill(); ctx.lineWidth = 2; line(ctx, [[8, 40], [140, 40]]); reset(ctx, o);
        for (const x of [32, 114]) { circle(ctx, x, 64, 11); white(ctx, o, 3); circle(ctx, x, 64, 4); ctx.fill(); }
        d.text(ctx, 'SCHOOL BUS', 64, 51, 10, { font: BLOCK, color: o.outline ? o.ink : o.paper });
      }
    },
    sc_globe: {
      name: 'Globe', viewBox: [80, 100],
      draw(ctx, o) {
        ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(40, 42, 36, -2.2, 0.9); ctx.stroke();
        line(ctx, [[40, 78], [40, 88]], 4); rr(ctx, 18, 88, 44, 8, 3); paint(ctx, o, 2.4);
        circle(ctx, 40, 42, 29); white(ctx, o, 3);
        ctx.save(); circle(ctx, 40, 42, 28); ctx.clip();
        ctx.beginPath(); ctx.moveTo(18, 22); ctx.bezierCurveTo(30, 16, 40, 26, 34, 36); ctx.bezierCurveTo(28, 44, 36, 52, 30, 62); ctx.bezierCurveTo(20, 60, 12, 40, 18, 22); ctx.fill();
        ctx.beginPath(); ctx.moveTo(48, 20); ctx.bezierCurveTo(62, 22, 70, 34, 62, 40); ctx.bezierCurveTo(56, 44, 60, 56, 52, 66); ctx.bezierCurveTo(44, 56, 46, 44, 50, 38); ctx.bezierCurveTo(44, 34, 42, 26, 48, 20); ctx.fill();
        ctx.restore();
      }
    },
    sc_calculator: {
      name: 'Calculator', viewBox: [70, 100],
      draw(ctx, o) {
        rr(ctx, 8, 4, 54, 92, 8); paint(ctx, o, 3);
        rr(ctx, 15, 12, 40, 20, 3); white(ctx, o, 2);
        d.text(ctx, '123', 37, 22, 12, { font: BLOCK });
        detail(ctx, o); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) rr(ctx, 16 + c * 14, 40 + r * 13, 10, 9, 2), o.outline ? ctx.stroke() : ctx.fill(); reset(ctx, o);
      }
    },
    sc_palette: {
      name: 'Paint palette', viewBox: [110, 90],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(56, 6); ctx.bezierCurveTo(100, 6, 112, 50, 96, 72); ctx.bezierCurveTo(84, 90, 60, 84, 56, 72); ctx.bezierCurveTo(52, 60, 40, 66, 32, 76); ctx.bezierCurveTo(10, 84, 2, 56, 6, 40); ctx.bezierCurveTo(10, 18, 30, 6, 56, 6); ctx.closePath(); white(ctx, o, 3);
        circle(ctx, 42, 54, 7); white(ctx, o, 2.4);
        for (const [x, y, k] of [[30, 26, 0], [52, 20, 1], [76, 26, 2], [88, 48, 3], [80, 70, 4]]) { circle(ctx, x, y, 8); [ctx.fill, () => { ctx.lineWidth = 2; ctx.stroke(); }][k % 2].call(ctx); }
      }
    },
    sc_brush: { name: 'Paintbrush', viewBox: [140, 34], draw(ctx, o) { rr(ctx, 4, 12, 74, 10, 5); paint(ctx, o, 2.4); ctx.beginPath(); ctx.rect(78, 9, 22, 16); white(ctx, o, 2.4); ctx.beginPath(); ctx.moveTo(100, 8); ctx.quadraticCurveTo(126, 6, 136, 17); ctx.quadraticCurveTo(126, 28, 100, 26); ctx.closePath(); paint(ctx, o, 2.4); } },
    sc_glue: {
      name: 'Glue bottle', viewBox: [60, 100],
      draw(ctx, o) {
        poly(ctx, [[26, 4], [34, 4], [38, 24], [22, 24]]); paint(ctx, o, 2.2);
        rr(ctx, 16, 22, 28, 10, 2); paint(ctx, o, 2.2);
        rr(ctx, 8, 32, 44, 64, 8); white(ctx, o, 3);
        rr(ctx, 12, 50, 36, 28, 3); paint(ctx, o, 2);
        d.text(ctx, 'GLUE', 30, 64, 12, { font: BLOCK, color: o.outline ? o.ink : o.paper });
      }
    },
    sc_eraser: { name: 'Eraser', viewBox: [100, 60], draw(ctx, o) { ctx.save(); ctx.translate(50, 30); ctx.rotate(-0.25); rr(ctx, -42, -16, 84, 32, 6); white(ctx, o, 3); ctx.beginPath(); ctx.rect(-42, -16, 34, 32); paint(ctx, o, 3); ctx.restore(); ctx.lineWidth = 1.6; for (const [x, y] of [[80, 46], [88, 40], [86, 52]]) { circle(ctx, x, y, 1.8); ctx.fill(); } } },
    sc_abc: {
      name: 'ABC blocks', viewBox: [120, 100],
      draw(ctx, o) {
        const blk = (x, y, s, ch, r, fill) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r); rr(ctx, -s / 2, -s / 2, s, s, 4); fill ? paint(ctx, o, 3) : white(ctx, o, 3); rr(ctx, -s / 2 + 5, -s / 2 + 5, s - 10, s - 10, 3); ctx.lineWidth = 1.4; detail(ctx, o); if (!o.outline && fill) ctx.strokeStyle = o.paper; ctx.stroke(); d.text(ctx, ch, 0, 1, s * 0.5, { font: BLOCK, color: fill && !o.outline ? o.paper : o.ink }); reset(ctx, o); ctx.restore(); };
        blk(30, 72, 40, 'A', -0.05, true); blk(76, 72, 40, 'B', 0.06, false); blk(54, 32, 38, 'C', 0.1, true);
      }
    },
    sc_owl: {
      name: 'Wise owl', viewBox: [80, 100],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(14, 16); ctx.lineTo(24, 26); ctx.quadraticCurveTo(40, 20, 56, 26); ctx.lineTo(66, 16); ctx.quadraticCurveTo(76, 50, 70, 74); ctx.quadraticCurveTo(62, 96, 40, 96); ctx.quadraticCurveTo(18, 96, 10, 74); ctx.quadraticCurveTo(4, 50, 14, 16); ctx.closePath(); paint(ctx, o, 3);
        for (const x of [28, 52]) { circle(ctx, x, 42, 11); white(ctx, o, 2.4); circle(ctx, x, 42, 4.5); ctx.fill(); }
        poly(ctx, [[36, 50], [44, 50], [40, 60]]); white(ctx, o, 1.8);
        detail(ctx, o); ctx.lineWidth = 1.8; for (const [x, y] of [[30, 72], [40, 76], [50, 72], [35, 84], [45, 84]]) { ctx.beginPath(); ctx.arc(x, y, 4, 0.2, Math.PI - 0.2); ctx.stroke(); } reset(ctx, o);
        ctx.save(); ctx.translate(40, 6); poly(ctx, [[-22, 4], [0, -4], [22, 4], [0, 12]]); ctx.fill(); ctx.restore(); line(ctx, [[18, 10], [14, 22]], 1.6);
      }
    },
    sc_gradcap: {
      name: 'Graduation cap', viewBox: [110, 80],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(28, 36); ctx.lineTo(28, 58); ctx.quadraticCurveTo(55, 72, 82, 58); ctx.lineTo(82, 36); ctx.closePath(); paint(ctx, o, 3);
        poly(ctx, [[4, 28], [55, 8], [106, 28], [55, 48]]); paint(ctx, o, 3);
        line(ctx, [[55, 28], [92, 36], [92, 60]], 2.4); rr(ctx, 88, 58, 8, 14, 2); ctx.fill();
        circle(ctx, 55, 28, 3.4); detail(ctx, o); ctx.fill(); reset(ctx, o);
      }
    },
    sc_lunchbox: {
      name: 'Lunchbox', viewBox: [100, 84],
      draw(ctx, o) {
        ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(36, 22); ctx.lineTo(36, 10); ctx.lineTo(64, 10); ctx.lineTo(64, 22); ctx.stroke();
        rr(ctx, 6, 20, 88, 60, 8); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2; line(ctx, [[8, 38], [92, 38]]); reset(ctx, o);
        rr(ctx, 44, 33, 12, 10, 2); white(ctx, o, 2);
        ctx.save(); ctx.translate(50, 60); ctx.scale(0.24, 0.24); ctx.translate(-40, -45); const c = o.outline ? o.ink : o.paper; ctx.fillStyle = ctx.strokeStyle = c; decorations.sc_apple.draw(ctx, { outline: false, ink: c, paper: o.outline ? o.paper : o.ink }); ctx.restore(); reset(ctx, o);
      }
    },
    sc_clock: { name: 'Clock', viewBox: [90, 90], draw(ctx, o) { circle(ctx, 45, 45, 40); paint(ctx, o, 3); circle(ctx, 45, 45, 32); white(ctx, o, 2); for (let i = 0; i < 12; i++) { const a = i / 12 * d.TAU; line(ctx, [[45 + Math.cos(a) * 26, 45 + Math.sin(a) * 26], [45 + Math.cos(a) * (i % 3 ? 29 : 31), 45 + Math.sin(a) * (i % 3 ? 29 : 31)]], i % 3 ? 1.6 : 3); } line(ctx, [[45, 45], [45, 24]], 3.4); line(ctx, [[45, 45], [60, 52]], 3.4); circle(ctx, 45, 45, 3.4); ctx.fill(); } },
    sc_bell: {
      name: 'School bell', viewBox: [90, 100],
      draw(ctx, o) {
        line(ctx, [[45, 4], [45, 16]], 4);
        ctx.beginPath(); ctx.moveTo(45, 14); ctx.bezierCurveTo(22, 14, 20, 40, 18, 60); ctx.quadraticCurveTo(16, 72, 6, 78); ctx.lineTo(84, 78); ctx.quadraticCurveTo(74, 72, 72, 60); ctx.bezierCurveTo(70, 40, 68, 14, 45, 14); ctx.closePath(); paint(ctx, o, 3);
        circle(ctx, 45, 86, 8); paint(ctx, o, 2.4);
        detail(ctx, o); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(30, 40, 10, Math.PI * 0.9, Math.PI * 1.4); ctx.stroke(); reset(ctx, o);
        for (const k of [-1, 1]) { ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(45, 52, 44, k < 0 ? Math.PI - 0.3 : -0.3, k < 0 ? Math.PI + 0.3 : 0.3); ctx.stroke(); }
      }
    },
    sc_star: { name: 'Gold star', viewBox: [90, 90], draw(ctx, o) { star(ctx, 45, 48, 42, 18); paint(ctx, o, 3); star(ctx, 45, 48, 30, 13); detail(ctx, o); ctx.lineWidth = 2; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]); reset(ctx, o); } },
    sc_chalkboard: {
      name: 'Chalkboard', viewBox: [130, 90],
      draw(ctx, o) {
        rr(ctx, 4, 4, 122, 76, 4); paint(ctx, o, 3);
        rr(ctx, 12, 12, 106, 60, 2); detail(ctx, o); ctx.lineWidth = 2; ctx.stroke(); reset(ctx, o);
        d.text(ctx, 'A B C', 65, 32, 18, { font: 'Chalkduster, Comic Sans MS, cursive', color: o.outline ? o.ink : o.paper });
        d.text(ctx, '1+2=3', 65, 56, 15, { font: 'Chalkduster, Comic Sans MS, cursive', color: o.outline ? o.ink : o.paper });
        rr(ctx, 90, 78, 22, 6, 2); white(ctx, o, 1.6); rr(ctx, 20, 78, 14, 5, 2); ctx.fill();
      }
    },
    sc_microscope: {
      name: 'Microscope', viewBox: [80, 100],
      draw(ctx, o) {
        rr(ctx, 10, 88, 60, 8, 3); paint(ctx, o, 2.4);
        ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(30, 58, 24, -1.2, 1.4); ctx.stroke();
        rr(ctx, 30, 60, 30, 6, 2); ctx.fill();
        ctx.save(); ctx.translate(38, 30); ctx.rotate(-0.5); rr(ctx, -8, -26, 16, 44, 3); paint(ctx, o, 2.6); rr(ctx, -10, -30, 20, 8, 2); ctx.fill(); rr(ctx, -4, 18, 8, 10, 2); ctx.fill(); ctx.restore();
        line(ctx, [[46, 88], [46, 66]], 4);
      }
    },
    sc_magnifier: { name: 'Magnifying glass', viewBox: [90, 90], draw(ctx, o) { ctx.save(); ctx.translate(66, 66); ctx.rotate(Math.PI / 4); rr(ctx, -6, -4, 12, 32, 5); ctx.fill(); ctx.restore(); ctx.lineWidth = 7; circle(ctx, 36, 36, 26); ctx.stroke(); if (o.outline) { ctx.lineWidth = 2.6; ctx.strokeStyle = o.paper; ctx.stroke(); ctx.strokeStyle = o.ink; } ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(36, 36, 16, Math.PI * 1.1, Math.PI * 1.5); ctx.stroke(); } },
    sc_paperclip: { name: 'Paper clip', viewBox: [40, 100], draw(ctx, o) { ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(26, 30); ctx.lineTo(26, 76); ctx.arc(18, 76, 8, 0, Math.PI); ctx.lineTo(10, 18); ctx.arc(20, 18, 10, Math.PI, 0); ctx.lineTo(30, 86); ctx.arc(18, 86, 12, 0, Math.PI); ctx.lineTo(6, 36); ctx.stroke(); } },
    sc_pin: { name: 'Push pin', viewBox: [70, 90], draw(ctx, o) { line(ctx, [[35, 56], [35, 88]], 2.4); ellipse(ctx, 35, 56, 26, 7); paint(ctx, o, 2.4); poly(ctx, [[24, 54], [26, 22], [44, 22], [46, 54]]); paint(ctx, o, 2.6); ellipse(ctx, 35, 16, 20, 10); paint(ctx, o, 2.6); detail(ctx, o); ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(28, 14, 6, Math.PI * 1.1, Math.PI * 1.6); ctx.stroke(); reset(ctx, o); } },
    sc_bulb: {
      name: 'Bright idea', viewBox: [80, 100],
      draw(ctx, o) {
        for (let i = 0; i < 7; i++) { const a = Math.PI + (i + 0.5) / 7 * Math.PI; line(ctx, [[40 + Math.cos(a) * 32, 36 + Math.sin(a) * 32], [40 + Math.cos(a) * 40, 36 + Math.sin(a) * 40]], 3); }
        ctx.beginPath(); ctx.arc(40, 36, 24, Math.PI * 0.8, Math.PI * 0.2); ctx.quadraticCurveTo(54, 62, 52, 70); ctx.lineTo(28, 70); ctx.quadraticCurveTo(26, 62, 21, 50); ctx.closePath(); paint(ctx, o, 3);
        for (const y of [74, 82]) { rr(ctx, 28, y, 24, 6, 2); paint(ctx, o, 2); }
        detail(ctx, o); ctx.lineWidth = 2; line(ctx, [[34, 68], [34, 52], [40, 46], [46, 52], [46, 68]]); reset(ctx, o);
      }
    },
    sc_trophy: {
      name: 'Trophy', viewBox: [90, 100],
      draw(ctx, o) {
        for (const k of [-1, 1]) { ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(45 + k * 26, 28, 12, k < 0 ? Math.PI * 0.5 : -Math.PI * 0.5, k < 0 ? Math.PI * 1.5 : Math.PI * 0.5, k > 0); ctx.stroke(); }
        ctx.beginPath(); ctx.moveTo(20, 12); ctx.lineTo(70, 12); ctx.bezierCurveTo(70, 50, 56, 58, 45, 60); ctx.bezierCurveTo(34, 58, 20, 50, 20, 12); ctx.closePath(); paint(ctx, o, 3);
        rr(ctx, 40, 58, 10, 16, 2); ctx.fill(); rr(ctx, 24, 74, 42, 18, 3); paint(ctx, o, 2.6);
        star(ctx, 45, 32, 11, 4.6); detail(ctx, o); ctx.fill(); reset(ctx, o);
      }
    },
    sc_aplus: { name: 'A+ grade', viewBox: [90, 90], draw(ctx, o) { circle(ctx, 45, 45, 40); ctx.lineWidth = 4; ctx.stroke(); ctx.save(); ctx.font = `bold 44px ${BLOCK}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if (o.outline) { ctx.lineWidth = 2; ctx.strokeText('A+', 45, 48); } else ctx.fillText('A+', 45, 48); ctx.restore(); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(45, 45, 34, 0.4, 1.4); ctx.stroke(); } },
    sc_numbers: { name: '1 2 3', viewBox: [130, 50], draw(ctx, o) { ['1', '2', '3'].forEach((n, i) => { ctx.save(); ctx.font = `bold 44px ${BLOCK}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.translate(26 + i * 40, 26); ctx.rotate((i - 1) * 0.15); if (o.outline || i === 1) { ctx.lineWidth = 2.2; ctx.strokeText(n, 0, 0); } else ctx.fillText(n, 0, 0); ctx.restore(); }); } },
    sc_atom: { name: 'Atom', viewBox: [90, 90], draw(ctx, o) { ctx.lineWidth = 3; for (const a of [0, Math.PI / 3, -Math.PI / 3]) { ellipse(ctx, 45, 45, 40, 14, a); ctx.stroke(); } circle(ctx, 45, 45, 7); paint(ctx, o, 2); for (const [x, y] of [[85, 45], [25, 11], [25, 79]]) { circle(ctx, x, y, 4); ctx.fill(); } } },
    sc_flask: { name: 'Science flask', viewBox: [70, 100], draw(ctx, o) { ctx.beginPath(); ctx.moveTo(26, 6); ctx.lineTo(44, 6); ctx.lineTo(44, 36); ctx.lineTo(66, 88); ctx.quadraticCurveTo(68, 96, 60, 96); ctx.lineTo(10, 96); ctx.quadraticCurveTo(2, 96, 4, 88); ctx.lineTo(26, 36); ctx.closePath(); white(ctx, o, 3); ctx.save(); ctx.clip(); ctx.beginPath(); ctx.moveTo(0, 64); for (let x = 0; x <= 70; x += 5) ctx.lineTo(x, 64 + Math.sin(x / 6) * 3); ctx.lineTo(70, 100); ctx.lineTo(0, 100); ctx.closePath(); paint(ctx, o, 2); ctx.restore(); for (const [x, y, r] of [[30, 50, 3], [40, 42, 2.4], [36, 26, 2]]) { circle(ctx, x, y, r); ctx.lineWidth = 1.6; ctx.stroke(); } rr(ctx, 22, 2, 26, 6, 2); ctx.fill(); } },
    sc_pencilrow: { name: 'Pencil row', viewBox: [200, 40], draw(ctx, o) { for (let i = 0; i < 5; i++) pencil(ctx, i % 2 ? Object.assign({}, o, { outline: !o.outline }) : o, 4 + i * 40, 20, 38, 12); } }
  };
  K.variants(decorations, ['sc_apple', 'sc_pencil', 'sc_backpack', 'sc_bus', 'sc_book', 'sc_owl', 'sc_star', 'sc_crayon', 'sc_gradcap', 'sc_abc', 'sc_bulb', 'sc_globe'], 66);

  const borders = K.borders({
    sc_cornerapples: ['Apple corners', 'corners', { keys: ['sc_apple'] }],
    sc_cornerstars: ['Gold star corners', 'corners', { keys: ['sc_star'], frame: false }],
    sc_cornersupplies: ['Supply corners', 'corners', { keys: ['sc_pencils', 'sc_scissors', 'sc_glue', 'sc_eraser'] }],
    sc_rowpencils: ['Pencil rows', 'rows', { keys: ['sc_crayon'], alt: true }],
    sc_rowapples: ['Apple rows', 'rows', { keys: ['sc_apple', 'sc_star'] }],
    sc_chainstars: ['Star chain', 'chain', { keys: ['sc_star'] }],
    sc_chainapples: ['Apple & book chain', 'chain', { keys: ['sc_apple', 'sc_book'] }],
    sc_garland: ['Supplies garland', 'garland', { keys: ['sc_apple', 'sc_book', 'sc_star', 'sc_bell'], count: 7 }],
    sc_garland2: ['ABC garland', 'garland', { keys: ['sc_abc', 'sc_apple'], count: 5 }],
    sc_scatter: ['School scatter', 'scatter', { keys: ['sc_pencil', 'sc_apple', 'sc_star'] }],
    sc_scatter2: ['Science scatter', 'scatter', { keys: ['sc_atom', 'sc_flask', 'sc_bulb'] }],
    sc_frameapple: ['Apple frame', 'framed', { keys: ['sc_apple'] }],
    sc_framebook: ['Book frame', 'framed', { keys: ['sc_openbook', 'sc_star'], sides: true }],
    sc_pencilband: ['Pencils top & bottom', 'topbottom', { keys: ['sc_pencilrow'], height: 0.12, upright: true }],
    sc_rulers: ['Rulers top & bottom', 'topbottom', { keys: ['sc_ruler'], height: 0.12, upright: true }],
    sc_dash: ['Dashed with apples', 'dashframe', { keys: ['sc_apple', 'sc_pencils'] }],
    sc_dash2: ['Dashed with books', 'dashframe', { keys: ['sc_books', 'sc_backpack'] }],
    sc_bunting: ['Star bunting', 'bunting', { keys: ['sc_star'] }],
    sc_abcflags: ['ABC flags', 'bunting', { count: 6, letters: 'ABC123' }],
    sc_notebookpaper: ['Notebook paper', (ctx, W, H, el) => {
      const m = el.margin + 2;
      ctx.lineWidth = 2; ctx.strokeRect(m, m, W - 2 * m, H - 2 * m);
      ctx.lineWidth = 1; for (const y of [m + H * 0.07, m + H * 0.12, H - m - H * 0.07]) line(ctx, [[m + W * 0.1, y], [W - m - 4, y]]);
      ctx.lineWidth = 2; line(ctx, [[m + W * 0.1, m], [m + W * 0.1, H - m]]);
      for (const y of [0.25, 0.5, 0.75]) { ctx.beginPath(); ctx.arc(m + W * 0.045, H * y, Math.min(W, H) * 0.025, 0, 6.3); ctx.stroke(); }
    }, {}, { t: 0.08, b: 0.05, x: 0.08 }],
    sc_chalk: ['Chalkboard frame', (ctx, W, H, el) => {
      const m = el.margin + 2, b = Math.min(W, H) * 0.06;
      ctx.beginPath(); ctx.rect(m, m, W - 2 * m, H - 2 * m); ctx.rect(m + b, m + b, W - 2 * (m + b), H - 2 * (m + b)); ctx.fill('evenodd');
      ctx.fillStyle = LD.api.PAPER; ctx.lineWidth = 1; ctx.strokeStyle = LD.api.PAPER;
      for (let x = m + b; x < W - m - b; x += b * 1.6) { ctx.beginPath(); ctx.moveTo(x, m + b * 0.3); ctx.lineTo(x + b * 0.5, m + b * 0.7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, H - m - b * 0.3); ctx.lineTo(x + b * 0.5, H - m - b * 0.7); ctx.stroke(); }
      ctx.fillStyle = LD.api.INK; ctx.strokeStyle = LD.api.INK;
    }]
  });

  const templates = K.templates([
    ['Back to school', 'left', 'sc_scatter', 'R', 'Back to\nSchool', 'let the adventure begin', ['sc_backpack']],
    ['First day of school', 'center', 'sc_pencilband', 'R', 'First Day of School', '', ['sc_bus']],
    ['Teacher thanks', 'left', 'sc_cornerapples', 'S', 'Thank you,\nteacher', 'for helping me grow', ['sc_apple']],
    ['Property of', 'name', 'sc_notebookpaper', 'R', 'This belongs to', '', ['sc_pencil']],
    ['Book label', 'name', 'sc_framebook', 'F', 'This book belongs to', '', ['sc_books']],
    ['Lunch label', 'tag', 'sc_dash', 'R', 'Lunch box', '', ['sc_lunchbox']],
    ['Class of', 'big', 'sc_cornerstars', 'B', 'Class of\n2026', '', ['sc_gradcap', 'sc_star']],
    ['Smart cookie', 'right', 'sc_chainstars', 'D', 'Smart\ncookie', '', ['sc_bulb']],
    ['ABC', 'row', 'sc_abcflags', 'R', 'Learning is fun', '', ['sc_abc', 'sc_numbers', 'sc_crayons']],
    ['Star student', 'center', 'sc_chainstars', 'R', 'Star Student', 'great job!', ['sc_star']],
    ['School supplies', 'banner', 'sc_rulers', 'B', 'SUPPLIES', 'pencils · crayons · glue', ['sc_crayon', 'sc_scissors', 'sc_glue']],
    ['Homework', 'left', 'sc_notebookpaper', 'H', 'Homework', 'due: ________', ['sc_notebook']],
    ['Chalkboard', 'center', 'sc_chalk', 'K', 'Welcome back!', 'class ________', ['sc_bell']],
    ['A+', 'left', 'sc_cornerstars', 'R', 'You\nrock!', 'A+ work', ['sc_aplus']],
    ['Pencil case', 'tag', 'sc_rowpencils', 'R', 'Pencil case', '', ['sc_pencils']],
    ['Art class', 'left', 'sc_dash', 'D', 'Art\nclass', 'be creative', ['sc_palette']],
    ['Science lab', 'left', 'sc_scatter2', 'B', 'Science\nlab', 'experiment & explore', ['sc_microscope']],
    ['Bright idea', 'right', 'sc_scatter2', 'R', 'Bright\nideas', '', ['sc_bulb']],
    ['Bookworm', 'left', 'sc_framebook', 'D', 'Book\nworm', 'read every day', ['sc_openbook']],
    ['Wise owl', 'right', 'sc_cornerstars', 'R', 'Whoo’s\nready?', '', ['sc_owl']],
    ['Bus rider', 'name', 'sc_rulers', 'B', 'BUS RIDER', '', ['sc_bus'], { x: 'Bus no. ______' }],
    ['Teacher’s pet', 'center', 'sc_frameapple', 'S', 'Teacher’s Pet', '', ['sc_apple_badge']],
    ['Best teacher', 'big', 'sc_cornerapples', 'S', 'Best Teacher\nEver', '', ['sc_apple', 'sc_star']],
    ['Classroom treat', 'jar', 'sc_rowapples', 'R', 'Class Treats', 'from ____________', ['sc_pencilrow'], { x: 'enjoy!' }],
    ['Graduation', 'left', 'sc_cornerstars', 'S', 'Congrats\nGrad!', '', ['sc_gradcap']],
    ['Kindergarten', 'flank', 'sc_abcflags', 'R', 'Kinder-\ngarten', '', ['sc_abc', 'sc_crayons']],
    ['Math whiz', 'left', 'sc_notebookpaper', 'B', 'Math\nwhiz', '1 + 1 = fun', ['sc_calculator']],
    ['Geography', 'left', 'sc_dash2', 'F', 'Explore\nthe world', '', ['sc_globe']],
    ['Ready set learn', 'center', 'sc_pencilband', 'B', 'Ready, Set, Learn!', '', ['sc_clock']],
    ['School rocks', 'right', 'sc_scatter', 'M', 'School\nrocks!', '', ['sc_backpack_spark']],
    ['Locker', 'name', 'sc_cornersupplies', 'B', 'LOCKER', '', ['sc_pin'], { x: 'no. ______' }],
    ['Supply list', 'left', 'sc_notebookpaper', 'H', 'Supply\nlist', '', ['sc_paperclip']],
    ['Trophy', 'left', 'sc_chainstars', 'B', 'Champion', 'well done!', ['sc_trophy']],
    ['Look closer', 'right', 'sc_scatter2', 'D', 'Look\ncloser', 'science is everywhere', ['sc_magnifier']],
    ['Art supplies', 'banner', 'sc_dash', 'B', 'ART BOX', '', ['sc_brush', 'sc_palette', 'sc_crayon']],
    ['Teacher gift tag', 'tag', 'sc_frameapple', 'S', 'For my teacher', '', ['sc_apple']],
    ['Pencil pusher', 'ribbon', 'sc_rulers', 'R', 'Sharpen up!', 'a new year begins', ['sc_pencilrow', 'sc_ruler']],
    ['Lunch money', 'jar', 'sc_dash2', 'R', 'Snacks', 'for ____________', ['sc_pencilrow'], { x: 'nut free' }],
    ['Last day', 'center', 'sc_garland', 'R', 'Last Day of School', 'hello summer!', ['sc_bell_badge']],
    ['Book club', 'right', 'sc_dash2', 'F', 'Book\nclub', '', ['sc_books']],
    ['School spirit', 'center', 'sc_bunting', 'B', 'School Spirit', 'go team!', ['sc_trophy_badge']],
    ['Brain power', 'duo', 'sc_scatter2', 'B', 'Brain\npower', '', ['sc_atom', 'sc_flask']],
    ['Preschool', 'big', 'sc_garland2', 'R', 'Pre-\nschool', '', ['sc_abc', 'sc_crayon']],
    ['Notebook', 'name', 'sc_notebookpaper', 'H', 'Notebook', '', ['sc_notebook_badge'], { x: 'subject: ________' }],
    ['Class picture day', 'center', 'sc_cornersupplies', 'R', 'Picture Day', 'say cheese!', ['sc_star_trio']],
    ['Time to learn', 'right', 'sc_chalk', 'K', 'Time to\nlearn', '', ['sc_clock']],
    ['Welcome class', 'big', 'sc_chalk', 'K', 'Welcome\nClass', '', ['sc_apple', 'sc_pencil']],
    ['Grade level', 'banner', 'sc_cornerapples', 'B', '____ GRADE', 'here I come!', ['sc_pencils', 'sc_backpack', 'sc_books']],
    ['Owl always love school', 'left', 'sc_garland', 'H', 'Owl always\nlove school', '', ['sc_owl_badge']]
  ]);

  K.theme({ id: 'school', name: 'Back to School', accent: '#2f7d32', fonts: ['Arial Rounded MT Bold', 'Chalkduster', 'Marker Felt', 'Noteworthy', 'Futura', 'Bradley Hand'], decorations, borders, templates });
})();
