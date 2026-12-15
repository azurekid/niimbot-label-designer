/* Valentine's Day theme (Celebrations). Uses the helpers in kit.js. */
(function () {
  const K = LD.kit, d = K.draw, { circle, ellipse, rr, poly, line, paint, white, detail, reset, star, heart, leaf } = d;
  const ROUNDFONT = 'Arial Rounded MT Bold, Arial Black, Arial, sans-serif';

  /** A big heart with a pattern clipped inside it. */
  function patternHeart(pattern) {
    return (ctx, o) => {
      heart(ctx, 50, 46, 42); white(ctx, o, 3);
      ctx.save(); heart(ctx, 50, 46, 40); ctx.clip();
      if (pattern === 'stripes') { ctx.lineWidth = 7; for (let k = -100; k < 140; k += 16) line(ctx, [[k, 0], [k + 90, 92]]); }
      if (pattern === 'dots') for (let y = 6; y < 92; y += 13) for (let x = (y / 13) % 2 ? 6 : 12.5; x < 100; x += 13) { circle(ctx, x, y, 3.6); ctx.fill(); }
      if (pattern === 'check') for (let y = 0; y < 92; y += 12) for (let x = (y / 12) % 2 ? 0 : 12; x < 100; x += 24) ctx.fillRect(x, y, 12, 12);
      if (pattern === 'mini') for (let y = 12; y < 92; y += 18) for (let x = (y / 18) % 2 ? 8 : 17, i = 0; x < 100; x += 18, i++) { heart(ctx, x, y, 5); ctx.fill(); }
      if (pattern === 'solid') { ctx.fillRect(0, 0, 100, 100); }
      ctx.restore();
      if (pattern === 'solid' && o.outline) { heart(ctx, 50, 46, 42); white(ctx, o, 3); heart(ctx, 50, 46, 32); ctx.lineWidth = 2; ctx.stroke(); }
    };
  }
  /** Conversation candy heart with a short message. */
  function candy(text) {
    return {
      name: 'Candy heart “' + text + '”', viewBox: [100, 92],
      draw(ctx, o) {
        heart(ctx, 50, 46, 42); paint(ctx, o, 3);
        heart(ctx, 50, 46, 36); detail(ctx, o); ctx.lineWidth = 1.6; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]);
        const lines = text.split(' '), longest = Math.max(...lines.map(w => w.length)), size = Math.min(lines.length > 1 ? 15 : 19, 52 / (longest * 0.68));
        lines.forEach((w, i) => d.text(ctx, w, 50, 42 + (i - (lines.length - 1) / 2) * 16, size, { font: ROUNDFONT, color: o.outline ? o.ink : o.paper }));
        reset(ctx, o);
      }
    };
  }

  const decorations = {
    vl_heart: { name: 'Heart', viewBox: [100, 92], draw: patternHeart('solid') },
    vl_heartstripes: { name: 'Striped heart', viewBox: [100, 92], draw: patternHeart('stripes') },
    vl_heartdots: { name: 'Polka-dot heart', viewBox: [100, 92], draw: patternHeart('dots') },
    vl_heartcheck: { name: 'Checked heart', viewBox: [100, 92], draw: patternHeart('check') },
    vl_heartmini: { name: 'Heart of hearts', viewBox: [100, 92], draw: patternHeart('mini') },
    vl_heartarrow: {
      name: 'Heart & arrow', viewBox: [120, 92],
      draw(ctx, o) {
        line(ctx, [[8, 80], [112, 12]], 3.4);
        poly(ctx, [[112, 12], [96, 14], [104, 26]]); ctx.fill();
        for (const t of [0, 7, 14]) { line(ctx, [[8 + t, 80 - t * 0.65], [2 + t, 70 - t * 0.65]], 2.4); line(ctx, [[8 + t, 80 - t * 0.65], [18 + t, 82 - t * 0.65]], 2.4); }
        heart(ctx, 60, 44, 34); paint(ctx, o, 3);
        line(ctx, [[48, 52], [84, 28]], 3.4);
      }
    },
    vl_wingheart: {
      name: 'Winged heart', viewBox: [130, 80],
      draw(ctx, o) {
        for (const k of [1, -1]) {
          ctx.beginPath(); ctx.moveTo(65 + k * 18, 34); ctx.bezierCurveTo(65 + k * 40, 8, 65 + k * 58, 6, 65 + k * 62, 14);
          ctx.bezierCurveTo(65 + k * 54, 28, 65 + k * 50, 40, 65 + k * 22, 48); ctx.closePath(); white(ctx, o, 2.4);
          ctx.lineWidth = 1.6; for (const t of [0.35, 0.6]) line(ctx, [[65 + k * 22, 44], [65 + k * (22 + 36 * t), 16 + 20 * (1 - t)]]);
        }
        heart(ctx, 65, 40, 26); paint(ctx, o, 3);
      }
    },
    vl_heartlock: {
      name: 'Heart lock', viewBox: [90, 104],
      draw(ctx, o) {
        ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(26, 50); ctx.lineTo(26, 30); ctx.arc(45, 30, 19, Math.PI, 0); ctx.lineTo(64, 50); ctx.stroke();
        heart(ctx, 45, 66, 38); paint(ctx, o, 3);
        detail(ctx, o); circle(ctx, 45, 62, 6); ctx.fill(); poly(ctx, [[42, 64], [48, 64], [50, 80], [40, 80]]); ctx.fill(); reset(ctx, o);
      }
    },
    vl_key: {
      name: 'Heart key', viewBox: [56, 110],
      draw(ctx, o) {
        heart(ctx, 28, 24, 22); paint(ctx, o, 3); heart(ctx, 28, 24, 10); detail(ctx, o); ctx.fill(); reset(ctx, o);
        rr(ctx, 24, 40, 8, 66, 3); paint(ctx, o, 2.4);
        for (const y of [84, 96]) { ctx.beginPath(); ctx.rect(32, y, 14, 7); paint(ctx, o, 2); }
      }
    },
    vl_stitched: {
      name: 'Stitched heart', viewBox: [100, 92],
      draw(ctx, o) {
        heart(ctx, 50, 46, 42); paint(ctx, o, 3);
        heart(ctx, 50, 46, 34); detail(ctx, o); ctx.lineWidth = 2.4; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.setLineDash([]); reset(ctx, o);
      }
    },
    vl_broken: {
      name: 'Mended heart', viewBox: [100, 92],
      draw(ctx, o) {
        heart(ctx, 50, 46, 42); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 3; line(ctx, [[50, 18], [42, 34], [56, 48], [44, 62], [50, 84]]);
        for (const y of [30, 46, 60]) line(ctx, [[42, y], [58, y + 4]], 2); reset(ctx, o);
      }
    },
    vl_rose: {
      name: 'Red rose', viewBox: [70, 110],
      draw(ctx, o) {
        ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(35, 52); ctx.quadraticCurveTo(40, 80, 34, 108); ctx.stroke();
        leaf(ctx, 37, 80, 60, 70, 7); paint(ctx, o, 2); leaf(ctx, 36, 94, 12, 88, 7); paint(ctx, o, 2);
        ctx.beginPath(); ctx.moveTo(12, 22); ctx.bezierCurveTo(10, 50, 26, 58, 35, 58); ctx.bezierCurveTo(44, 58, 60, 50, 58, 22); ctx.quadraticCurveTo(48, 30, 35, 18); ctx.quadraticCurveTo(22, 30, 12, 22); ctx.closePath(); paint(ctx, o, 2.6);
        ctx.beginPath(); ctx.moveTo(20, 20); ctx.bezierCurveTo(18, 4, 52, 4, 50, 20); ctx.bezierCurveTo(48, 34, 22, 34, 20, 20); ctx.closePath(); white(ctx, o, 2.4);
        ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(35, 20, 8, 0.2, Math.PI * 1.6); ctx.stroke();
      }
    },
    vl_bouquet: {
      name: 'Rose bouquet', viewBox: [90, 110],
      draw(ctx, o) {
        poly(ctx, [[14, 40], [76, 40], [52, 104], [38, 104]]); white(ctx, o, 2.6);
        ctx.lineWidth = 1.4; line(ctx, [[30, 44], [42, 100]]); line(ctx, [[60, 44], [48, 100]]);
        for (const [x, y] of [[28, 30], [62, 30], [45, 18], [45, 40]]) { circle(ctx, x, y, 14); paint(ctx, o, 2.4); detail(ctx, o); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, 7, 0.3, Math.PI * 1.7); ctx.stroke(); reset(ctx, o); }
        heart(ctx, 45, 78, 9); paint(ctx, o, 2);
      }
    },
    vl_cupid: {
      name: 'Bow & arrow', viewBox: [110, 100],
      draw(ctx, o) {
        ctx.lineWidth = 4.5; ctx.beginPath(); ctx.arc(10, 50, 46, -1.05, 1.05); ctx.stroke();
        line(ctx, [[33, 10], [33, 90]], 1.6);
        line(ctx, [[33, 50], [100, 50]], 3);
        heart(ctx, 98, 50, 9); ctx.save(); ctx.translate(98, 50); ctx.rotate(-Math.PI / 2); heart(ctx, 0, 0, 10); paint(ctx, o, 2); ctx.restore();
        for (const t of [0, 7]) { poly(ctx, [[36 + t, 50], [30 + t, 40], [26 + t, 40], [32 + t, 50], [26 + t, 60], [30 + t, 60]]); ctx.fill(); }
      }
    },
    vl_letter: {
      name: 'Love letter', viewBox: [100, 70],
      draw(ctx, o) {
        rr(ctx, 4, 6, 92, 58, 4); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 3; poly(ctx, [[6, 8], [50, 40], [94, 8]], false); ctx.stroke(); reset(ctx, o);
        heart(ctx, 50, 40, 12); white(ctx, o, 2.4);
      }
    },
    vl_lips: {
      name: 'Kiss', viewBox: [110, 64],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(4, 30); ctx.bezierCurveTo(20, 6, 40, 4, 55, 16); ctx.bezierCurveTo(70, 4, 90, 6, 106, 30);
        ctx.bezierCurveTo(90, 60, 20, 60, 4, 30); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(8, 30); ctx.bezierCurveTo(30, 36, 44, 28, 55, 32); ctx.bezierCurveTo(66, 28, 80, 36, 102, 30); ctx.stroke(); reset(ctx, o);
      }
    },
    vl_xoxo: { name: 'XOXO', viewBox: [130, 50], draw(ctx, o) { ctx.save(); ctx.font = `bold 46px ${ROUNDFONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if (o.outline) { ctx.lineWidth = 2.4; ctx.strokeText('XOXO', 65, 27); } else ctx.fillText('XOXO', 65, 27); ctx.restore(); } },
    vl_chocolates: {
      name: 'Chocolate box', viewBox: [110, 100],
      draw(ctx, o) {
        heart(ctx, 55, 52, 50); paint(ctx, o, 3);
        heart(ctx, 55, 52, 42); white(ctx, o, 2);
        for (const [x, y] of [[40, 34], [70, 34], [32, 52], [55, 50], [78, 52], [44, 70], [66, 70], [55, 86]]) { circle(ctx, x, y, 7.5); paint(ctx, o, 2); detail(ctx, o); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(x, y, 3.5, 3.6, 5.6); ctx.stroke(); reset(ctx, o); }
        d.bow(ctx, o, 26, 22, 0.8);
      }
    },
    vl_teddy: {
      name: 'Teddy with heart', viewBox: [90, 100],
      draw(ctx, o) {
        for (const x of [20, 70]) { circle(ctx, x, 14, 9); paint(ctx, o, 2.4); }
        ellipse(ctx, 45, 74, 26, 24); paint(ctx, o, 3);
        for (const [x, y] of [[22, 94], [68, 94]]) { circle(ctx, x, y, 9); paint(ctx, o, 2.4); }
        circle(ctx, 45, 32, 23); paint(ctx, o, 3);
        ellipse(ctx, 45, 40, 10, 7); white(ctx, o, 2); ellipse(ctx, 45, 37, 3.6, 2.6); ctx.fill();
        detail(ctx, o); for (const x of [37, 53]) { circle(ctx, x, 27, 2.6); ctx.fill(); } reset(ctx, o);
        heart(ctx, 45, 74, 17); white(ctx, o, 2.6); heart(ctx, 45, 74, 10); ctx.fill();
      }
    },
    vl_lovebirds: {
      name: 'Lovebirds', viewBox: [120, 80],
      draw(ctx, o) {
        for (const k of [1, -1]) {
          ctx.save(); ctx.translate(60, 0); ctx.scale(k, 1); ctx.translate(-60, 0);
          ellipse(ctx, 38, 50, 22, 17, -0.2); paint(ctx, o, 2.6);
          circle(ctx, 52, 30, 12); paint(ctx, o, 2.6);
          poly(ctx, [[62, 28], [70, 32], [62, 35]]); white(ctx, o, 1.8);
          poly(ctx, [[18, 52], [4, 44], [8, 58]]); paint(ctx, o, 2);
          detail(ctx, o); circle(ctx, 55, 27, 2); ctx.fill(); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(26, 46); ctx.quadraticCurveTo(38, 40, 44, 54); ctx.stroke(); reset(ctx, o);
          line(ctx, [[36, 66], [34, 76]], 2.2); line(ctx, [[44, 66], [44, 76]], 2.2);
          ctx.restore();
        }
        heart(ctx, 60, 12, 8); paint(ctx, o, 2);
        line(ctx, [[10, 77], [110, 77]], 3);
      }
    },
    vl_potion: {
      name: 'Love potion', viewBox: [70, 100],
      draw(ctx, o) {
        rr(ctx, 26, 4, 18, 12, 3); paint(ctx, o, 2.4);
        ctx.beginPath(); ctx.moveTo(28, 16); ctx.lineTo(42, 16); ctx.lineTo(42, 34); ctx.bezierCurveTo(66, 42, 66, 96, 35, 96); ctx.bezierCurveTo(4, 96, 4, 42, 28, 34); ctx.closePath(); white(ctx, o, 3);
        ctx.save(); ctx.beginPath(); ctx.rect(0, 58, 70, 40); ctx.clip(); ctx.beginPath(); ctx.moveTo(28, 16); ctx.lineTo(42, 16); ctx.lineTo(42, 34); ctx.bezierCurveTo(66, 42, 66, 96, 35, 96); ctx.bezierCurveTo(4, 96, 4, 42, 28, 34); ctx.closePath(); paint(ctx, o, 3); ctx.restore();
        heart(ctx, 35, 74, 10); detail(ctx, o); ctx.fill(); reset(ctx, o);
        for (const [x, y, r] of [[26, 48, 3], [40, 44, 2.2], [34, 52, 1.8]]) { circle(ctx, x, y, r); ctx.lineWidth = 1.4; ctx.stroke(); }
      }
    },
    vl_balloon: {
      name: 'Heart balloon', viewBox: [70, 104],
      draw(ctx, o) {
        ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(35, 66); ctx.bezierCurveTo(26, 78, 44, 88, 35, 102); ctx.stroke();
        heart(ctx, 35, 34, 32); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(22, 22, 9, Math.PI * 1.05, Math.PI * 1.5); ctx.stroke(); reset(ctx, o);
        d.bow(ctx, o, 35, 66, 0.55);
      }
    },
    vl_cupcake: {
      name: 'Love cupcake', viewBox: [70, 92],
      draw(ctx, o) {
        poly(ctx, [[10, 52], [60, 52], [53, 90], [17, 90]]); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2; for (const x of [24, 35, 46]) line(ctx, [[x, 54], [x, 88]]); reset(ctx, o);
        ctx.beginPath(); ctx.moveTo(6, 52); ctx.bezierCurveTo(4, 30, 20, 26, 35, 28); ctx.bezierCurveTo(50, 26, 66, 30, 64, 52); ctx.closePath(); white(ctx, o, 3);
        heart(ctx, 35, 22, 13); paint(ctx, o, 2.4);
        for (const [x, y] of [[20, 44], [48, 42], [32, 46], [56, 48], [14, 48]]) { ctx.fillRect(x - 2.5, y - 1, 5, 2.4); }
      }
    },
    vl_ring: {
      name: 'Promise ring', viewBox: [70, 92],
      draw(ctx, o) {
        ctx.lineWidth = 7; circle(ctx, 35, 60, 26); ctx.stroke(); if (o.outline) { ctx.lineWidth = 3; ctx.strokeStyle = o.paper; ctx.stroke(); ctx.strokeStyle = o.ink; }
        heart(ctx, 35, 22, 17); paint(ctx, o, 2.6);
        d.sparkle(ctx, 62, 12, 6); d.sparkle(ctx, 8, 20, 4);
      }
    },
    vl_mailbox: {
      name: 'Love mail', viewBox: [100, 100],
      draw(ctx, o) {
        rr(ctx, 46, 60, 8, 38, 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(14, 64); ctx.lineTo(14, 34); ctx.arc(36, 34, 22, Math.PI, 0); ctx.lineTo(86, 12); ctx.lineTo(86, 64); ctx.closePath();
        ctx.beginPath(); ctx.moveTo(14, 64); ctx.lineTo(14, 34); ctx.arc(36, 34, 22, Math.PI, 1.5 * Math.PI); ctx.lineTo(70, 12); ctx.arc(70, 34, 22, 1.5 * Math.PI, 0); ctx.lineTo(92, 64); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(36, 34, 16, Math.PI, 0); ctx.stroke(); reset(ctx, o);
        rr(ctx, 26, 2, 30, 22, 2); white(ctx, o, 2.4); heart(ctx, 41, 13, 6); ctx.fill();
        line(ctx, [[84, 30], [84, 6]], 2.4); poly(ctx, [[84, 6], [96, 10], [84, 14]]); ctx.fill();
      }
    },
    vl_sparkheart: {
      name: 'Shining heart', viewBox: [100, 100],
      draw(ctx, o) {
        for (let i = 0; i < 12; i++) { const a = i / 12 * d.TAU; line(ctx, [[50 + Math.cos(a) * 38, 52 + Math.sin(a) * 38], [50 + Math.cos(a) * 48, 52 + Math.sin(a) * 48]], 3); }
        heart(ctx, 50, 52, 30); paint(ctx, o, 3);
      }
    },
    vl_garland: {
      name: 'Heart garland', viewBox: [200, 50],
      draw(ctx, o) {
        ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(4, 8); ctx.quadraticCurveTo(100, 30, 196, 8); ctx.stroke();
        for (let i = 0; i < 7; i++) { const t = (i + 0.5) / 7, x = 4 + t * 192, y = 8 + 4 * t * (1 - t) * 11 + 12; line(ctx, [[x, y - 10], [x, y - 4]], 1.4); heart(ctx, x, y + 6, 10); i % 2 ? white(ctx, o, 2) : paint(ctx, o, 2); }
      }
    }
  };
  for (const msg of ['LOVE', 'XOXO', 'BE MINE', 'HUG ME', 'KISS ME', 'CUTIE', 'SWEET', 'MY BAE']) decorations['vl_candy_' + msg.replace(' ', '').toLowerCase()] = candy(msg);
  K.variants(decorations, ['vl_heart', 'vl_rose', 'vl_heartarrow', 'vl_teddy', 'vl_lips', 'vl_balloon', 'vl_letter', 'vl_chocolates', 'vl_cupcake', 'vl_ring', 'vl_lovebirds', 'vl_heartdots'], 66);

  const borders = K.borders({
    vl_cornerhearts: ['Heart corners', 'corners', { keys: ['vl_heart', 'vl_heartdots', 'vl_heartstripes', 'vl_heartmini'] }],
    vl_cornerroses: ['Rose corners', 'corners', { keys: ['vl_rose'] }],
    vl_cornerarrows: ['Arrow corners', 'corners', { keys: ['vl_heartarrow'], frame: false }],
    vl_rowhearts: ['Heart rows', 'rows', { keys: ['vl_heart'], alt: true, tilt: true }],
    vl_rowkisses: ['Kisses rows', 'rows', { keys: ['vl_lips', 'vl_heart'] }],
    vl_chainhearts: ['Heart chain', 'chain', { keys: ['vl_heart', 'vl_stitched'] }],
    vl_chaincandy: ['Candy heart chain', 'chain', { keys: ['vl_candy_love', 'vl_candy_xoxo', 'vl_candy_bemine'] }],
    vl_garland: ['Heart garland', 'garland', { keys: ['vl_heart', 'vl_heartdots', 'vl_heartstripes'], count: 9 }],
    vl_garland2: ['Love letters garland', 'garland', { keys: ['vl_letter', 'vl_balloon'], count: 5 }],
    vl_scatter: ['Scattered hearts', 'scatter', { keys: ['vl_heart', 'vl_heartdots', 'vl_stitched'] }],
    vl_scatter2: ['Roses & kisses', 'scatter', { keys: ['vl_rose', 'vl_lips', 'vl_sparkheart'] }],
    vl_frameheart: ['Heart frame', 'framed', { keys: ['vl_heart'] }],
    vl_framewing: ['Winged frame', 'framed', { keys: ['vl_wingheart', 'vl_heartlock'], sides: true }],
    vl_garlands: ['Heart garlands top & bottom', 'topbottom', { keys: ['vl_garland'], height: 0.16 }],
    vl_xoxoband: ['XOXO top & bottom', 'topbottom', { keys: ['vl_xoxo'], height: 0.12 }],
    vl_dash: ['Dashed with hearts', 'dashframe', { keys: ['vl_heart', 'vl_heartarrow'] }],
    vl_dash2: ['Dashed with roses', 'dashframe', { keys: ['vl_rose', 'vl_bouquet'] }],
    vl_bunting: ['Heart bunting', 'bunting', { keys: ['vl_heart'] }],
    vl_loveflags: ['LOVE flags', 'bunting', { count: 4, letters: 'LOVE' }],
    vl_scallophearts: ['Scalloped hearts', (ctx, W, H, el) => {
      const m = el.margin + 2, s = Math.min(W, H) * 0.045;
      ctx.lineWidth = 2; LD.api.roundRect(ctx, m + s * 2.4, m + s * 2.4, W - 2 * (m + s * 2.4), H - 2 * (m + s * 2.4), 6); ctx.stroke();
      const edge = (x0, y0, x1, y1, rot) => { const n = Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / (s * 2.6))); for (let i = 0; i <= n; i++) { ctx.save(); ctx.translate(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n); ctx.rotate(rot); d.heart(ctx, 0, 0, s); i % 2 ? ctx.stroke() : ctx.fill(); ctx.restore(); } };
      const a = m + s, b = W - m - s, c = m + s, e = H - m - s;
      edge(a, c, b, c, 0); edge(a, e, b, e, Math.PI); edge(a, c, a, e, -Math.PI / 2); edge(b, c, b, e, Math.PI / 2);
    }],
    vl_lace: ['Doily lace', (ctx, W, H, el) => {
      const m = el.margin, r = Math.min(W, H) * 0.06;
      ctx.lineWidth = 1.6;
      const edge = (x0, y0, x1, y1, a) => { const n = Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / (r * 1.6))); for (let i = 0; i < n; i++) { const cx = x0 + (x1 - x0) * (i + 0.5) / n, cy = y0 + (y1 - y0) * (i + 0.5) / n;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.8, a - Math.PI / 2, a + Math.PI / 2); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, r * 0.35, 0, 6.3); ctx.stroke(); } };
      const a = m + r, b = W - m - r, c = m + r, e = H - m - r;
      edge(a, c, b, c, -Math.PI / 2); edge(a, e, b, e, Math.PI / 2); edge(a, c, a, e, Math.PI); edge(b, c, b, e, 0);
      ctx.lineWidth = 2; ctx.strokeRect(a, c, b - a, e - c);
    }]
  });

  const templates = K.templates([
    ['Be my Valentine', 'left', 'vl_scatter', 'S', 'Be my\nValentine', 'will you?', ['vl_heartarrow']],
    ['Happy Valentine’s Day', 'big', 'vl_garlands', 'S', 'Happy\nValentine’s Day', '', ['vl_sparkheart', 'vl_heart']],
    ['Love you', 'big', 'vl_scallophearts', 'S', 'I love\nyou', '', ['vl_heart', 'vl_heartdots']],
    ['XOXO', 'center', 'vl_chainhearts', 'B', 'XOXO', 'hugs & kisses', ['vl_lips']],
    ['Valentine gift tag', 'tag', 'vl_dash', 'S', 'Be Mine', '', ['vl_heart']],
    ['Sweet on you', 'right', 'vl_chaincandy', 'R', 'Sweet\non you', '', ['vl_cupcake']],
    ['Love letter', 'left', 'vl_garland2', 'S', 'Love\nletter', 'open with a smile', ['vl_letter']],
    ['You have my heart', 'left', 'vl_framewing', 'S', 'You have\nmy heart', '', ['vl_heartlock']],
    ['Key to my heart', 'left', 'vl_cornerhearts', 'S', 'Key to\nmy heart', '', ['vl_key']],
    ['Roses are red', 'right', 'vl_cornerroses', 'S', 'Roses are\nred…', '…and so are my cheeks', ['vl_rose']],
    ['Beary much', 'left', 'vl_rowhearts', 'R', 'Love you\nbeary much', '', ['vl_teddy']],
    ['Lovebirds', 'center', 'vl_scatter', 'S', 'Lovebirds', '', ['vl_lovebirds']],
    ['Candy hearts', 'row', 'vl_bunting', 'R', 'Sweet Talk', '', ['vl_candy_love', 'vl_candy_bemine', 'vl_candy_hugme', 'vl_candy_cutie']],
    ['Chocolates', 'left', 'vl_dash2', 'S', 'Something\nsweet', 'for my sweetheart', ['vl_chocolates']],
    ['Galentine', 'center', 'vl_loveflags', 'S', 'Happy Galentine’s', 'friends forever', ['vl_heart_trio']],
    ['Love potion', 'left', 'vl_scatter2', 'D', 'Love\npotion', 'no. 9', ['vl_potion']],
    ['Cupid', 'right', 'vl_cornerarrows', 'S', 'Cupid\napproved', '', ['vl_cupid']],
    ['Kiss me', 'center', 'vl_rowkisses', 'B', 'KISS ME', '', ['vl_lips']],
    ['Valentine treats jar', 'jar', 'vl_rowhearts', 'R', 'Love Bugs', 'valentine treats', ['vl_garland'], { x: 'From: ____________' }],
    ['You & me', 'duo', 'vl_scallophearts', 'S', 'You\n& me', '', ['vl_heart', 'vl_heartstripes']],
    ['My Valentine', 'name', 'vl_garlands', 'S', 'My Valentine', '', ['vl_wingheart']],
    ['Love is in the air', 'left', 'vl_garland', 'S', 'Love is in\nthe air', '', ['vl_balloon']],
    ['Heart of gold', 'center', 'vl_lace', 'P', 'Heart of Gold', '', ['vl_heartmini']],
    ['Promise', 'left', 'vl_framewing', 'P', 'Promise\nme forever', '', ['vl_ring']],
    ['Love mail', 'left', 'vl_dash', 'D', 'Special\ndelivery', 'love mail', ['vl_mailbox']],
    ['Hugs & kisses', 'banner', 'vl_scatter', 'B', 'HUGS & KISSES', 'for you', ['vl_heart', 'vl_lips', 'vl_heart']],
    ['Mended heart', 'right', 'vl_chainhearts', 'H', 'You fixed\nmy heart', '', ['vl_broken']],
    ['Valentine cupcakes', 'jar', 'vl_bunting', 'S', 'Cupcakes', 'baked with love', ['vl_cupcake_trio']],
    ['Forever yours', 'big', 'vl_lace', 'S', 'Forever\nyours', '', ['vl_rose', 'vl_heart']],
    ['Cutie', 'center', 'vl_cornerhearts', 'R', 'Hey cutie!', '', ['vl_candy_cutie']],
    ['Love bug', 'left', 'vl_scallophearts', 'D', 'Love\nbug', 'happy valentine’s', ['vl_heartdots']],
    ['Classroom valentine', 'tag', 'vl_chaincandy', 'R', 'Happy V-Day!', '', ['vl_candy_bemine']],
    ['Smitten', 'left', 'vl_rowhearts', 'S', 'Totally\nsmitten', '', ['vl_stitched']],
    ['All my love', 'right', 'vl_dash2', 'S', 'All my\nlove', '', ['vl_bouquet']],
    ['Heart balloon', 'flank', 'vl_garland', 'R', 'Love\nyou', '', ['vl_balloon', 'vl_balloon_spark']],
    ['Kisses jar', 'jar', 'vl_rowkisses', 'B', 'Jar of Kisses', 'take one a day', ['vl_lips'], { x: 'love, ____________' }],
    ['Sweetheart', 'center', 'vl_frameheart', 'S', 'Sweetheart', '', ['vl_heartstripes']],
    ['Love you to the moon', 'big', 'vl_scatter2', 'S', 'Love you to\nthe moon', 'and back', ['vl_sparkheart', 'vl_heart']],
    ['Be mine banner', 'ribbon', 'vl_lace', 'S', 'Be Mine', 'today and always', ['vl_garland', 'vl_garland']],
    ['Wild about you', 'left', 'vl_cornerroses', 'M', 'Wild\nabout you', '', ['vl_rose_badge']],
    ['Secret admirer', 'left', 'vl_dash', 'S', 'From your\nsecret admirer', '', ['vl_letter_spark']],
    ['Love you more', 'right', 'vl_scallophearts', 'H', 'Love you\nmore', '', ['vl_heartmini']],
    ['Date night', 'banner', 'vl_cornerhearts', 'B', 'DATE NIGHT', 'just you and me', ['vl_rose', 'vl_heart', 'vl_rose']],
    ['Heart eyes', 'center', 'vl_chainhearts', 'R', 'You make my heart smile', '', ['vl_heart_pair']],
    ['Valentine card', 'name', 'vl_cornerroses', 'S', 'To my Valentine', '', ['vl_heartarrow']],
    ['Lovely', 'big', 'vl_bunting', 'S', 'Lovely\nday', '', ['vl_balloon', 'vl_heart']],
    ['Crush', 'left', 'vl_scatter', 'B', 'Crush', 'you’re my favourite', ['vl_candy_kissme']],
    ['Chocolate box', 'right', 'vl_framewing', 'S', 'Box of\nlove', '', ['vl_chocolates_badge']],
    ['Mine', 'flank', 'vl_frameheart', 'S', 'Be\nmine', '', ['vl_wingheart', 'vl_heartlock']]
  ]);

  K.theme({ id: 'valentine', name: 'Valentine’s Day', accent: '#c2185b', fonts: ['Snell Roundhand', 'Arial Rounded MT Bold', 'Noteworthy', 'Bradley Hand', 'Didot', 'Marker Felt'], decorations, borders, templates });
})();
