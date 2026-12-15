/* Easter theme (Celebrations). Uses the helpers in kit.js. */
(function () {
  const K = LD.kit, d = K.draw, { circle, ellipse, rr, poly, line, paint, white, detail, reset, star, heart, leaf, egg } = d;

  /** A decorated egg: the pattern is clipped inside the shell. */
  function patternEgg(pattern) {
    return (ctx, o) => {
      egg(ctx, 40, 52, 32, 44); white(ctx, o, 3);
      ctx.save(); egg(ctx, 40, 52, 30, 42); ctx.clip();
      const zig = (y, a, n = 8) => { ctx.beginPath(); for (let i = 0; i <= n; i++) ctx.lineTo(i * 80 / n, y + (i % 2 ? -a : a)); ctx.stroke(); };
      ctx.lineWidth = 3.4;
      if (pattern === 'zigzag') { zig(40, 6); zig(62, 6); ctx.fillRect(0, 48, 80, 6); }
      if (pattern === 'dots') for (let y = 18; y < 96; y += 14) for (let x = (y / 14) % 2 ? 10 : 17, i = 0; x < 80; x += 14) { circle(ctx, x, y, 3.8); ctx.fill(); }
      if (pattern === 'stripes') for (const y of [26, 46, 66, 86]) ctx.fillRect(0, y, 80, 8);
      if (pattern === 'waves') for (const y of [30, 50, 70]) { ctx.beginPath(); for (let x = 0; x <= 80; x += 2) ctx.lineTo(x, y + Math.sin(x / 6) * 5); ctx.lineWidth = 4; ctx.stroke(); }
      if (pattern === 'flowers') { for (const [x, y] of [[28, 34], [54, 52], [30, 74], [56, 88], [54, 18]]) d.flower(ctx, o, x, y, 9, 5, 1.6); }
      if (pattern === 'hearts') for (const [x, y] of [[26, 30], [52, 40], [30, 58], [54, 70], [36, 86]]) { heart(ctx, x, y, 7); ctx.fill(); }
      if (pattern === 'stars') for (const [x, y] of [[26, 30], [52, 40], [30, 60], [54, 72], [38, 88]]) { star(ctx, x, y, 8, 3.4); ctx.fill(); }
      if (pattern === 'band') { ctx.fillRect(0, 44, 80, 18); ctx.fillStyle = o.paper; for (let x = 6; x < 80; x += 12) { circle(ctx, x, 53, 3.4); ctx.fill(); } ctx.fillStyle = o.ink; zig(32, 4, 10); zig(74, 4, 10); }
      if (pattern === 'solid') { ctx.fillRect(0, 0, 80, 100); }
      ctx.restore();
      if (pattern === 'solid') { if (o.outline) { egg(ctx, 40, 52, 32, 44); white(ctx, o, 3); } detail(ctx, o); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(28, 34, 10, Math.PI * 1.05, Math.PI * 1.45); ctx.stroke(); reset(ctx, o); }
    };
  }
  function bunnyHead(ctx, o, cx, cy, s) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    for (const k of [-1, 1]) { ellipse(ctx, k * 13, -40, 9, 26, k * 0.15); paint(ctx, o, 2.6 / s); ellipse(ctx, k * 13, -38, 4, 18, k * 0.15); detail(ctx, o); o.outline ? (ctx.lineWidth = 1.6 / s, ctx.stroke()) : ctx.fill(); reset(ctx, o); }
    ellipse(ctx, 0, 0, 28, 24); paint(ctx, o, 3 / s);
    detail(ctx, o); for (const k of [-1, 1]) { circle(ctx, k * 10, -4, 3); ctx.fill(); } heart(ctx, 0, 5, 3.4); ctx.fill();
    ctx.lineWidth = 1.6 / s; ctx.beginPath(); ctx.moveTo(0, 8); ctx.quadraticCurveTo(-4, 13, -8, 11); ctx.moveTo(0, 8); ctx.quadraticCurveTo(4, 13, 8, 11); ctx.stroke();
    for (const k of [-1, 1]) for (const a of [-0.15, 0.12]) line(ctx, [[k * 12, 6], [k * 26, 6 + a * 40]]);
    reset(ctx, o); ctx.restore();
  }
  function chick(ctx, o, cx, cy, s, shell = false) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    circle(ctx, 0, 0, 22); paint(ctx, o, 2.8 / s);
    detail(ctx, o); for (const k of [-1, 1]) { circle(ctx, k * 8, -5, 2.6); ctx.fill(); } reset(ctx, o);
    poly(ctx, [[-5, 2], [5, 2], [0, 9]]); white(ctx, o, 1.6 / s);
    poly(ctx, [[-4, -21], [-1, -30], [1, -22], [5, -29], [4, -20]]); paint(ctx, o, 1.6 / s);
    for (const k of [-1, 1]) { ellipse(ctx, k * 21, 4, 5, 9, k * 0.4); paint(ctx, o, 1.8 / s); }
    if (shell) { ctx.beginPath(); ctx.moveTo(-26, 6); for (let i = 0; i <= 8; i++) ctx.lineTo(-26 + i * 6.5, i % 2 ? 0 : 8); ctx.lineTo(26, 6); ctx.bezierCurveTo(28, 34, -28, 34, -26, 6); ctx.closePath(); white(ctx, o, 2.6 / s); }
    else for (const k of [-1, 1]) line(ctx, [[k * 7, 21], [k * 7, 28], [k * 12, 30]], 2.4 / s);
    ctx.restore();
  }

  const decorations = {
    es_egg: { name: 'Egg', viewBox: [80, 100], draw: patternEgg('solid') },
    es_eggzigzag: { name: 'Zigzag egg', viewBox: [80, 100], draw: patternEgg('zigzag') },
    es_eggdots: { name: 'Dotty egg', viewBox: [80, 100], draw: patternEgg('dots') },
    es_eggstripes: { name: 'Striped egg', viewBox: [80, 100], draw: patternEgg('stripes') },
    es_eggwaves: { name: 'Wavy egg', viewBox: [80, 100], draw: patternEgg('waves') },
    es_eggflowers: { name: 'Flower egg', viewBox: [80, 100], draw: patternEgg('flowers') },
    es_egghearts: { name: 'Heart egg', viewBox: [80, 100], draw: patternEgg('hearts') },
    es_eggstars: { name: 'Star egg', viewBox: [80, 100], draw: patternEgg('stars') },
    es_eggband: { name: 'Folk egg', viewBox: [80, 100], draw: patternEgg('band') },
    es_eggcracked: {
      name: 'Cracked egg', viewBox: [80, 100],
      draw(ctx, o) {
        egg(ctx, 40, 52, 32, 44); white(ctx, o, 3);
        ctx.lineWidth = 2.6; line(ctx, [[10, 52], [20, 44], [28, 56], [38, 42], [48, 56], [58, 44], [70, 52]]);
        line(ctx, [[28, 56], [24, 68]], 1.8); line(ctx, [[48, 56], [52, 66]], 1.8);
      }
    },
    es_hatching: { name: 'Hatching chick', viewBox: [80, 90], draw(ctx, o) { chick(ctx, o, 40, 40, 1.3, true); } },
    es_chick: { name: 'Chick', viewBox: [70, 80], draw(ctx, o) { chick(ctx, o, 35, 42, 1.3); } },
    es_bunnyface: { name: 'Bunny face', viewBox: [80, 110], draw(ctx, o) { bunnyHead(ctx, o, 40, 76, 1.2); } },
    es_bunny: {
      name: 'Bunny', viewBox: [90, 110],
      draw(ctx, o) {
        ellipse(ctx, 46, 82, 28, 26); paint(ctx, o, 3);
        circle(ctx, 18, 92, 9); white(ctx, o, 2.4);
        ellipse(ctx, 58, 104, 14, 5); paint(ctx, o, 2.4);
        bunnyHead(ctx, o, 50, 48, 0.85);
      }
    },
    es_bunnyback: {
      name: 'Bunny from behind', viewBox: [80, 110],
      draw(ctx, o) {
        for (const k of [-1, 1]) { ellipse(ctx, 40 + k * 11, 24, 8, 22, k * 0.12); paint(ctx, o, 2.6); }
        circle(ctx, 40, 52, 18); paint(ctx, o, 3);
        ctx.beginPath(); ctx.ellipse(40, 84, 30, 24, 0, 0, d.TAU); paint(ctx, o, 3);
        for (const k of [-1, 1]) { ellipse(ctx, 40 + k * 20, 104, 12, 5); paint(ctx, o, 2.4); }
        d.flower(ctx, Object.assign({}, o, { outline: true }), 40, 88, 9, 6, 2);
      }
    },
    es_ears: {
      name: 'Bunny ears', viewBox: [90, 90],
      draw(ctx, o) {
        for (const k of [-1, 1]) {
          ctx.save(); ctx.translate(45 + k * 16, 48); ctx.rotate(k * 0.22);
          ctx.beginPath(); ctx.moveTo(-10, 34); ctx.bezierCurveTo(-18, -10, -10, -40, 0, -40); ctx.bezierCurveTo(10, -40, 18, -10, 10, 34); ctx.closePath(); paint(ctx, o, 3);
          ctx.beginPath(); ctx.moveTo(-4, 28); ctx.bezierCurveTo(-9, -6, -5, -30, 0, -30); ctx.bezierCurveTo(5, -30, 9, -6, 4, 28); ctx.closePath(); detail(ctx, o); o.outline ? (ctx.lineWidth = 1.8, ctx.stroke()) : ctx.fill(); reset(ctx, o);
          ctx.restore();
        }
        rr(ctx, 10, 78, 70, 8, 4); paint(ctx, o, 2.4);
        d.bow(ctx, o, 45, 80, 0.8);
      }
    },
    es_tail: { name: 'Bunny tail', viewBox: [70, 70], draw(ctx, o) { for (let i = 0; i < 12; i++) { const a = i / 12 * d.TAU; circle(ctx, 35 + Math.cos(a) * 18, 35 + Math.sin(a) * 18, 12); paint(ctx, o, 2.4); } circle(ctx, 35, 35, 20); o.outline ? white(ctx, o, 0.01) : ctx.fill(); } },
    es_paws: { name: 'Bunny tracks', viewBox: [110, 60], draw(ctx, o) { for (const [x, y, r] of [[14, 40, -0.3], [40, 22, -0.1], [68, 40, 0.1], [96, 22, 0.3]]) { ctx.save(); ctx.translate(x, y); ctx.rotate(r + Math.PI / 2); ellipse(ctx, 0, 4, 7, 9); paint(ctx, o, 2); for (const k of [-6, 0, 6]) { circle(ctx, k, -9, 3); paint(ctx, o, 1.6); } ctx.restore(); } } },
    es_hen: {
      name: 'Hen', viewBox: [100, 90],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(70, 26); ctx.bezierCurveTo(90, 26, 92, 50, 84, 62); ctx.bezierCurveTo(74, 82, 30, 84, 16, 68); ctx.bezierCurveTo(6, 56, 8, 36, 4, 24);
        ctx.bezierCurveTo(16, 30, 26, 40, 40, 44); ctx.bezierCurveTo(48, 36, 54, 24, 70, 26); ctx.closePath(); paint(ctx, o, 3);
        for (const [x, y] of [[66, 14], [72, 10], [78, 14]]) { circle(ctx, x, y, 5); paint(ctx, o, 1.8); }
        poly(ctx, [[86, 32], [96, 36], [86, 40]]); white(ctx, o, 1.8);
        detail(ctx, o); circle(ctx, 76, 32, 2.6); ctx.fill(); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(36, 56); ctx.quadraticCurveTo(52, 46, 66, 58); ctx.quadraticCurveTo(52, 70, 36, 56); ctx.stroke(); reset(ctx, o);
        line(ctx, [[44, 80], [42, 88]], 2.4); line(ctx, [[56, 80], [58, 88]], 2.4);
      }
    },
    es_lamb: {
      name: 'Lamb', viewBox: [110, 84],
      draw(ctx, o) {
        for (const x of [30, 44, 66, 80]) rr(ctx, x - 4, 54, 8, 26, 3), ctx.fill();
        const fluff = (cx, cy, rx, ry, n) => { ctx.beginPath(); for (let i = 0; i < n; i++) { const a = i / n * d.TAU; ctx.moveTo(cx + Math.cos(a) * rx + 8, cy + Math.sin(a) * ry); ctx.arc(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 8, 0, d.TAU); } };
        fluff(54, 44, 34, 18, 14); o.outline ? white(ctx, o, 2.4) : ctx.fill();
        ellipse(ctx, 54, 44, 34, 18); white(ctx, o, 0.01);
        ellipse(ctx, 90, 32, 13, 15, 0.3); paint(ctx, o, 2.6);
        ellipse(ctx, 98, 26, 10, 4, 0.5); paint(ctx, o, 2);
        detail(ctx, o); circle(ctx, 94, 30, 2.2); ctx.fill(); reset(ctx, o);
        ctx.lineWidth = 1.6; for (const [x, y] of [[40, 40], [60, 48], [52, 34], [30, 50], [70, 38]]) { ctx.beginPath(); ctx.arc(x, y, 4, 0.3, 4.5); ctx.stroke(); }
      }
    },
    es_basket: {
      name: 'Easter basket', viewBox: [110, 100],
      draw(ctx, o) {
        ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(55, 50, 40, 44, 0, Math.PI, 0); ctx.stroke();
        for (const [x, r, p] of [[34, -0.3, 'dots'], [56, 0, 'zigzag'], [78, 0.3, 'stripes']]) { ctx.save(); ctx.translate(x, 46); ctx.rotate(r); ctx.translate(-40 * 0.42, -52 * 0.42); ctx.scale(0.42, 0.42); patternEgg(p)(ctx, o); ctx.restore(); }
        ctx.beginPath(); ctx.moveTo(10, 50); ctx.lineTo(100, 50); ctx.lineTo(90, 96); ctx.lineTo(20, 96); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2; for (const y of [64, 80]) line(ctx, [[14, y], [96, y]]); for (let x = 26; x < 90; x += 12) line(ctx, [[x, 52], [x + (x - 55) * 0.1, 94]]); reset(ctx, o);
        ctx.lineWidth = 1.8; for (let x = 12; x < 100; x += 6) line(ctx, [[x, 52], [x + 2, 42]]);
      }
    },
    es_carrot: {
      name: 'Carrot', viewBox: [60, 110],
      draw(ctx, o) {
        for (const [a, l] of [[-0.4, 26], [0, 32], [0.4, 26]]) { leaf(ctx, 30, 28, 30 + Math.sin(a) * l, 28 - Math.cos(a) * l, 6); paint(ctx, o, 2); }
        ctx.beginPath(); ctx.moveTo(14, 30); ctx.quadraticCurveTo(30, 22, 46, 30); ctx.quadraticCurveTo(44, 60, 30, 106); ctx.quadraticCurveTo(16, 60, 14, 30); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2; for (const [y, k] of [[44, 1], [58, -1], [72, 1], [86, -1]]) line(ctx, [[30 + k * 2, y], [30 + k * 12 - k * (y - 40) * 0.12, y + 2]]); reset(ctx, o);
      }
    },
    es_tulip: {
      name: 'Tulip', viewBox: [60, 110],
      draw(ctx, o) {
        line(ctx, [[30, 50], [30, 106]], 3); leaf(ctx, 30, 104, 10, 64, 8); paint(ctx, o, 2); leaf(ctx, 30, 100, 52, 70, 7); paint(ctx, o, 2);
        ctx.beginPath(); ctx.moveTo(10, 14); ctx.lineTo(20, 24); ctx.lineTo(30, 8); ctx.lineTo(40, 24); ctx.lineTo(50, 14); ctx.quadraticCurveTo(54, 52, 30, 54); ctx.quadraticCurveTo(6, 52, 10, 14); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(30, 20); ctx.quadraticCurveTo(26, 40, 30, 52); ctx.stroke(); reset(ctx, o);
      }
    },
    es_daffodil: {
      name: 'Daffodil', viewBox: [70, 110],
      draw(ctx, o) {
        line(ctx, [[34, 56], [34, 108]], 3); leaf(ctx, 34, 106, 12, 64, 6); paint(ctx, o, 2);
        for (let i = 0; i < 6; i++) { const a = i / 6 * d.TAU; ellipse(ctx, 34 + Math.cos(a) * 15, 34 + Math.sin(a) * 15, 13, 8, a); white(ctx, o, 2.2); }
        circle(ctx, 34, 34, 11); paint(ctx, o, 2.4);
        detail(ctx, o); ctx.lineWidth = 1.6; ctx.beginPath(); for (let i = 0; i <= 12; i++) { const a = i / 12 * d.TAU, r = i % 2 ? 7 : 9; ctx.lineTo(34 + Math.cos(a) * r, 34 + Math.sin(a) * r); } ctx.stroke(); reset(ctx, o);
      }
    },
    es_daisy: { name: 'Daisy', viewBox: [80, 80], draw(ctx, o) { d.daisy(ctx, o, 40, 40, 36, 14); } },
    es_flowers: { name: 'Spring flowers', viewBox: [120, 90], draw(ctx, o) { for (const [x, y, r] of [[28, 50, 22], [66, 36, 26], [98, 58, 18]]) { line(ctx, [[x, y + r * 0.4], [x + 2, 88]], 2.4); d.flower(ctx, o, x, y, r, 5, 2.4); } leaf(ctx, 48, 86, 36, 66, 6); paint(ctx, o, 2); leaf(ctx, 82, 86, 94, 70, 6); paint(ctx, o, 2); } },
    es_butterfly: {
      name: 'Butterfly', viewBox: [100, 84],
      draw(ctx, o) {
        for (const k of [1, -1]) {
          ctx.beginPath(); ctx.moveTo(50, 40); ctx.bezierCurveTo(50 + k * 14, 4, 50 + k * 48, 0, 50 + k * 46, 26); ctx.bezierCurveTo(50 + k * 44, 38, 50 + k * 24, 42, 50, 42); ctx.closePath(); paint(ctx, o, 2.6);
          ctx.beginPath(); ctx.moveTo(50, 44); ctx.bezierCurveTo(50 + k * 34, 44, 50 + k * 40, 66, 50 + k * 26, 76); ctx.bezierCurveTo(50 + k * 16, 80, 50 + k * 6, 62, 50, 46); ctx.closePath(); paint(ctx, o, 2.6);
          detail(ctx, o); for (const [x, y, r] of [[30, 20, 5], [40, 30, 3], [24, 60, 4]]) { circle(ctx, 50 + k * x, y, r); ctx.fill(); } reset(ctx, o);
        }
        ellipse(ctx, 50, 44, 4, 20); ctx.fill();
        ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(48, 26); ctx.quadraticCurveTo(42, 8, 34, 6); ctx.moveTo(52, 26); ctx.quadraticCurveTo(58, 8, 66, 6); ctx.stroke();
      }
    },
    es_cross: {
      name: 'Cross with lilies', viewBox: [90, 110],
      draw(ctx, o) {
        ctx.beginPath(); ctx.rect(38, 6, 14, 100); ctx.rect(14, 28, 62, 14); paint(ctx, o, 2.6);
        if (o.outline) { ctx.fillStyle = o.paper; ctx.fillRect(39.4, 29.4, 11.2, 11.2); ctx.fillStyle = o.ink; }
        for (const k of [-1, 1]) { ctx.save(); ctx.translate(45 + k * 22, 92); ctx.rotate(k * 0.5); poly(ctx, [[0, 0], [-8, -14], [-3, -10], [0, -20], [3, -10], [8, -14]]); white(ctx, o, 2); ctx.restore(); leaf(ctx, 45, 106, 45 + k * 30, 98, 5); paint(ctx, o, 1.8); }
        for (let i = 0; i < 8; i++) { const a = i / 8 * d.TAU; line(ctx, [[45 + Math.cos(a) * 30, 35 + Math.sin(a) * 30], [45 + Math.cos(a) * 38, 35 + Math.sin(a) * 38]], 2); }
      }
    },
    es_sun: { name: 'Spring sun', viewBox: [90, 90], draw(ctx, o) { for (let i = 0; i < 12; i++) { const a = i / 12 * d.TAU; poly(ctx, [[45 + Math.cos(a - 0.14) * 27, 45 + Math.sin(a - 0.14) * 27], [45 + Math.cos(a) * 42, 45 + Math.sin(a) * 42], [45 + Math.cos(a + 0.14) * 27, 45 + Math.sin(a + 0.14) * 27]]); paint(ctx, o, 1.8); } circle(ctx, 45, 45, 23); paint(ctx, o, 3); detail(ctx, o); for (const k of [-1, 1]) { circle(ctx, 45 + k * 8, 41, 2.6); ctx.fill(); } ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(45, 47, 9, 0.3, Math.PI - 0.3); ctx.stroke(); reset(ctx, o); } },
    es_nest: {
      name: 'Nest with eggs', viewBox: [110, 70],
      draw(ctx, o) {
        for (const [x, r] of [[36, -0.25], [55, 0], [74, 0.25]]) { ctx.save(); ctx.translate(x, 30); ctx.rotate(r); egg(ctx, 0, 0, 13, 18); paint(ctx, o, 2.4); ctx.restore(); }
        ctx.beginPath(); ctx.moveTo(6, 36); ctx.quadraticCurveTo(55, 30, 104, 36); ctx.quadraticCurveTo(100, 66, 55, 66); ctx.quadraticCurveTo(10, 66, 6, 36); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 1.8; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(10 + i * 10, 40 + (i % 2) * 6); ctx.quadraticCurveTo(30 + i * 8, 54, 20 + i * 10, 62); ctx.stroke(); } reset(ctx, o);
      }
    },
    es_grass: { name: 'Grass', viewBox: [160, 40], draw(ctx, o) { ctx.beginPath(); ctx.moveTo(0, 40); for (let x = 0; x <= 160; x += 8) { ctx.lineTo(x + 2, 40 - 10 - (x * 7 % 22)); ctx.lineTo(x + 8, 40); } ctx.closePath(); paint(ctx, o, 2); for (const x of [30, 90, 140]) d.flower(ctx, o, x, 12, 7, 5, 1.6); } },
    es_wateringcan: {
      name: 'Watering can', viewBox: [110, 84],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(72, 50); ctx.lineTo(100, 18); ctx.lineTo(106, 22); ctx.lineTo(80, 60); ctx.closePath(); paint(ctx, o, 2.4);
        rr(ctx, 96, 10, 12, 10, 3); paint(ctx, o, 2);
        ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(46, 34, 20, Math.PI, 0); ctx.stroke();
        rr(ctx, 18, 34, 56, 46, 6); paint(ctx, o, 3);
        detail(ctx, o); heart(ctx, 46, 57, 9); ctx.fill(); reset(ctx, o);
      }
    },
    es_rainbow: { name: 'Rainbow', viewBox: [110, 64], draw(ctx, o) { for (let i = 0; i < 4; i++) { ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(55, 58, 48 - i * 9, Math.PI, 0); i % 2 && !o.outline ? (ctx.lineWidth = 2.2) : 0; ctx.stroke(); } for (const x of [12, 98]) { for (const [dx, r] of [[-7, 7], [0, 9], [7, 7]]) { circle(ctx, x + dx, 58, r); white(ctx, o, 2); } } } },
    es_bonnet: {
      name: 'Easter bonnet', viewBox: [110, 70],
      draw(ctx, o) {
        ellipse(ctx, 55, 52, 52, 14); paint(ctx, o, 3);
        ctx.beginPath(); ctx.ellipse(55, 46, 30, 30, 0, Math.PI, 0); ctx.closePath(); paint(ctx, o, 3);
        rr(ctx, 25, 34, 60, 10, 2); white(ctx, o, 2);
        for (const x of [36, 50, 64]) d.flower(ctx, Object.assign({}, o, { outline: true }), x, 30, 7, 5, 1.6);
        d.bow(ctx, o, 80, 40, 0.6);
      }
    },
    es_eggcup: {
      name: 'Egg in a cup', viewBox: [70, 100],
      draw(ctx, o) {
        ctx.save(); ctx.translate(35 - 40 * 0.6, 4); ctx.scale(0.6, 0.6); patternEgg('dots')(ctx, o); ctx.restore();
        ctx.beginPath(); ctx.moveTo(10, 52); ctx.lineTo(60, 52); ctx.quadraticCurveTo(58, 76, 42, 78); ctx.lineTo(42, 86); ctx.lineTo(54, 94); ctx.lineTo(16, 94); ctx.lineTo(28, 86); ctx.lineTo(28, 78); ctx.quadraticCurveTo(12, 76, 10, 52); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); heart(ctx, 35, 64, 6); ctx.fill(); reset(ctx, o);
      }
    },
    es_garland: {
      name: 'Egg garland', viewBox: [200, 50],
      draw(ctx, o) {
        ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(4, 6); ctx.quadraticCurveTo(100, 26, 196, 6); ctx.stroke();
        const pats = ['dots', 'zigzag', 'stripes', 'hearts', 'waves', 'stars'];
        for (let i = 0; i < 6; i++) { const t = (i + 0.5) / 6, x = 4 + t * 192, y = 6 + 40 * t * (1 - t) + 4; ctx.save(); ctx.translate(x - 40 * 0.34, y); ctx.scale(0.34, 0.34); patternEgg(pats[i])(ctx, o); ctx.restore(); }
      }
    }
  };
  K.variants(decorations, ['es_bunnyface', 'es_chick', 'es_eggdots', 'es_carrot', 'es_tulip', 'es_basket', 'es_lamb', 'es_hatching', 'es_eggzigzag', 'es_butterfly', 'es_daffodil', 'es_bunny'], 66);

  const borders = K.borders({
    es_cornereggs: ['Egg corners', 'corners', { keys: ['es_eggdots', 'es_eggzigzag', 'es_eggstripes', 'es_egghearts'] }],
    es_cornerbunny: ['Bunny corners', 'corners', { keys: ['es_bunnyface'], frame: false }],
    es_cornertulip: ['Tulip corners', 'corners', { keys: ['es_tulip', 'es_daffodil'] }],
    es_roweggs: ['Egg rows', 'rows', { keys: ['es_eggdots', 'es_eggstripes', 'es_eggzigzag'], tilt: true }],
    es_rowcarrots: ['Carrot rows', 'rows', { keys: ['es_carrot'], alt: true }],
    es_chaineggs: ['Egg chain', 'chain', { keys: ['es_egg', 'es_eggdots'] }],
    es_chaindaisy: ['Daisy chain', 'chain', { keys: ['es_daisy'] }],
    es_garland: ['Egg garland', 'garland', { keys: ['es_eggdots', 'es_eggzigzag', 'es_eggstripes', 'es_egghearts'], count: 7 }],
    es_garland2: ['Bunny & chick garland', 'garland', { keys: ['es_bunnyface', 'es_chick'], count: 6 }],
    es_scatter: ['Spring scatter', 'scatter', { keys: ['es_eggdots', 'es_tulip', 'es_butterfly'] }],
    es_scatter2: ['Chicks & eggs', 'scatter', { keys: ['es_chick', 'es_eggzigzag', 'es_daisy'] }],
    es_frameegg: ['Egg frame', 'framed', { keys: ['es_eggflowers'] }],
    es_framebunny: ['Bunny frame', 'framed', { keys: ['es_bunnyface', 'es_carrot'], sides: true }],
    es_grassband: ['Grass top & bottom', 'topbottom', { keys: ['es_grass'], height: 0.14, upright: true }],
    es_garlands: ['Egg garlands top & bottom', 'topbottom', { keys: ['es_garland'], height: 0.16 }],
    es_dash: ['Dashed with eggs', 'dashframe', { keys: ['es_eggdots', 'es_basket'] }],
    es_dash2: ['Dashed with bunnies', 'dashframe', { keys: ['es_bunnyface', 'es_carrot'] }],
    es_bunting: ['Egg bunting', 'bunting', { keys: ['es_egg'] }],
    es_hoppyflags: ['HOPPY flags', 'bunting', { count: 5, letters: 'HOPPY' }],
    es_tracks: ['Bunny tracks', (ctx, W, H, el, api) => {
      const m = el.margin + 4, s = Math.min(W, H) * 0.08;
      ctx.lineWidth = 1.6; ctx.setLineDash([2, 5]); ctx.strokeRect(m, m, W - 2 * m, H - 2 * m); ctx.setLineDash([]);
      const n = Math.max(4, Math.round((W - 2 * m) / (s * 2.4)));
      for (let i = 0; i < n; i++) { const x = m + s + i * (W - 2 * m - 2 * s) / (n - 1); api.deco(ctx, 'es_paws', x, m + s * 0.8, s * 0.6, { rot: 0 }); api.deco(ctx, 'es_paws', x, H - m - s * 0.8, s * 0.6, { rot: 180 }); }
    }],
    es_ricrac: ['Ric-rac frame', (ctx, W, H, el) => {
      const m = el.margin + 3, a = Math.min(W, H) * 0.02, step = a * 2.4;
      const edge = (x0, y0, x1, y1) => { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(4, Math.round(L / step)), nx = -(y1 - y0) / L, ny = (x1 - x0) / L; ctx.beginPath(); for (let i = 0; i <= n; i++) { const t = i / n, k = i % 2 ? a : -a; ctx.lineTo(x0 + (x1 - x0) * t + nx * k, y0 + (y1 - y0) * t + ny * k); } ctx.stroke(); };
      ctx.lineWidth = 2.4; edge(m, m, W - m, m); edge(W - m, m, W - m, H - m); edge(W - m, H - m, m, H - m); edge(m, H - m, m, m);
      ctx.lineWidth = 1.4; ctx.strokeRect(m + a * 3, m + a * 3, W - 2 * (m + a * 3), H - 2 * (m + a * 3));
    }]
  });

  const templates = K.templates([
    ['Happy Easter', 'left', 'es_scatter', 'S', 'Happy\nEaster', 'hop into spring', ['es_bunny']],
    ['Hoppy Easter', 'center', 'es_garlands', 'R', 'Hoppy Easter!', '', ['es_bunnyface']],
    ['Some bunny loves you', 'right', 'es_cornertulip', 'H', 'Some bunny\nloves you', '', ['es_bunnyface']],
    ['Egg hunt', 'banner', 'es_roweggs', 'B', 'EGG HUNT', 'Sunday · 10 am', ['es_eggdots', 'es_basket', 'es_eggzigzag']],
    ['Easter gift tag', 'tag', 'es_dash', 'R', 'Happy Easter', '', ['es_basket']],
    ['Spring has sprung', 'left', 'es_grassband', 'S', 'Spring has\nsprung', '', ['es_flowers']],
    ['Hatched', 'left', 'es_scatter2', 'D', 'Just\nhatched', 'hello spring', ['es_hatching']],
    ['Peep peep', 'center', 'es_garland2', 'R', 'Peep Peep!', '', ['es_chick_trio']],
    ['Easter treats jar', 'jar', 'es_ricrac', 'S', 'Easter Treats', 'for my little bunny', ['es_garland'], { x: 'from the Easter bunny' }],
    ['Carrot cake', 'left', 'es_rowcarrots', 'F', 'Carrot\ncake', 'baked with love', ['es_carrot']],
    ['He is risen', 'left', 'es_cornertulip', 'S', 'He is\nrisen', 'Happy Easter', ['es_cross']],
    ['Egg-cellent', 'right', 'es_cornereggs', 'R', 'Egg-cellent\nEaster!', '', ['es_eggband']],
    ['Bunny basket', 'name', 'es_hoppyflags', 'R', 'Easter basket of', '', ['es_basket']],
    ['Hop hop', 'flank', 'es_tracks', 'R', 'Hop\nhop!', '', ['es_bunny', 'es_carrot']],
    ['Easter brunch', 'banner', 'es_grassband', 'B', 'EASTER BRUNCH', 'please join us', ['es_eggcup', 'es_flowers', 'es_lamb']],
    ['Spring flowers', 'row', 'es_chaindaisy', 'S', 'Hello Spring', '', ['es_tulip', 'es_daffodil', 'es_daisy', 'es_tulip']],
    ['Bunny ears', 'center', 'es_bunting', 'R', 'Bunny Ears', 'on standby', ['es_ears']],
    ['Easter eggs', 'row', 'es_garlands', 'R', 'Happy Easter', '', ['es_eggdots', 'es_eggzigzag', 'es_eggstripes', 'es_egghearts']],
    ['Little lamb', 'left', 'es_scatter', 'S', 'Little\nlamb', 'Easter blessings', ['es_lamb']],
    ['Busy as a bunny', 'right', 'es_tracks', 'D', 'Hoppy\nholidays', '', ['es_bunnyback']],
    ['No bunny like you', 'left', 'es_framebunny', 'H', 'No bunny\nlike you', '', ['es_bunnyface_spark']],
    ['Chick chick', 'duo', 'es_scatter2', 'R', 'Chick\nchick!', '', ['es_chick', 'es_hatching']],
    ['Easter bonnet', 'left', 'es_garland', 'S', 'Easter\nparade', '', ['es_bonnet']],
    ['Nest', 'center', 'es_grassband', 'S', 'Home tweet home', '', ['es_nest']],
    ['Hen party', 'left', 'es_chaineggs', 'D', 'Farm\nfresh eggs', 'free range', ['es_hen']],
    ['Easter egg dye', 'jar', 'es_dash', 'B', 'Egg Dye', 'for decorating', ['es_garland'], { x: 'colour: ____________' }],
    ['Garden party', 'left', 'es_grassband', 'S', 'Garden\nparty', '', ['es_wateringcan']],
    ['Butterfly kisses', 'right', 'es_scatter', 'S', 'Butterfly\nkisses', '', ['es_butterfly']],
    ['Sunshine', 'left', 'es_ricrac', 'R', 'Hello\nsunshine', '', ['es_sun']],
    ['Rainbow', 'center', 'es_frameegg', 'S', 'Spring rainbow', '', ['es_rainbow']],
    ['Easter wishes', 'big', 'es_scatter2', 'S', 'Easter\nwishes', '', ['es_egg', 'es_chick']],
    ['Hoppy birthday', 'big', 'es_garland2', 'R', 'Hoppy\nBirthday', '', ['es_bunnyface', 'es_carrot']],
    ['Bunny tail', 'left', 'es_dash2', 'R', 'Cotton\ntail', '', ['es_tail']],
    ['Egg cup', 'left', 'es_roweggs', 'F', 'Breakfast\nat Easter', '', ['es_eggcup']],
    ['Cracking good', 'right', 'es_cornereggs', 'D', 'Cracking\nEaster!', '', ['es_eggcracked']],
    ['Tulips', 'flank', 'es_ricrac', 'S', 'Spring\nblooms', '', ['es_tulip', 'es_daffodil']],
    ['Basket name', 'name', 'es_cornerbunny', 'S', 'Easter basket', '', ['es_eggdots_trio']],
    ['Easter brunch place', 'name', 'es_grassband', 'S', 'Welcome', '', ['es_flowers'], { x: '________________' }],
    ['Bunny bait', 'jar', 'es_rowcarrots', 'B', 'Bunny Bait', 'leave out for the bunny', ['es_garland'], { x: 'yum!' }],
    ['Hip hop hooray', 'center', 'es_tracks', 'R', 'Hip hop hooray!', '', ['es_bunny_pair']],
    ['Easter blessings', 'ribbon', 'es_frameegg', 'S', 'Easter blessings', 'peace and joy', ['es_garland', 'es_grass']],
    ['Spring fling', 'right', 'es_cornertulip', 'S', 'Spring\nfling', '', ['es_flowers_badge']],
    ['Sweet chick', 'left', 'es_bunting', 'H', 'Sweet\nlittle chick', '', ['es_chick']],
    ['Hello Easter', 'banner', 'es_ricrac', 'B', 'HELLO EASTER', '', ['es_eggstars', 'es_bunnyface', 'es_eggwaves']],
    ['Egg-stra special', 'right', 'es_framebunny', 'R', 'Egg-stra\nspecial', '', ['es_eggflowers']],
    ['Somebunny special', 'tag', 'es_dash2', 'H', 'Somebunny', '', ['es_bunnyface']],
    ['Easter crafts', 'left', 'es_chaindaisy', 'D', 'Easter\ncrafts', 'paint · glue · glitter', ['es_eggstripes_badge']],
    ['Bunny kisses', 'left', 'es_cornereggs', 'S', 'Bunny kisses,\nEaster wishes', '', ['es_bunnyback']],
    ['Lamb of God', 'center', 'es_cornertulip', 'S', 'Blessed Easter', '', ['es_lamb_badge']]
  ]);

  K.theme({ id: 'easter', name: 'Easter', accent: '#7b5ea7', fonts: ['Snell Roundhand', 'Arial Rounded MT Bold', 'Noteworthy', 'Bradley Hand', 'Marker Felt', 'Chalkboard SE'], decorations, borders, templates });
})();
