/*
 * Even more Christmas decorations, plus the "Gingerbread garland" ribbon and each of its parts
 * as separate decorations. Extends the Christmas theme registered in christmas.js.
 * Decorations draw in their own viewBox coordinates; ink is black, o.paper is white.
 */
(function () {
  const theme = LD.getTheme('christmas');
  const TAU = Math.PI * 2;
  const rr = (...a) => LD.api.roundRect(...a);
  const circle = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); };
  const line = (ctx, pts, lw) => { if (lw) ctx.lineWidth = lw; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  /** Solid: black fill. Outline: white fill + black line. */
  const paint = (ctx, o, lw = 3) => { if (o.outline) { white(ctx, o, lw); } else ctx.fill(); };
  /** White fill + black line, in both styles. */
  const white = (ctx, o, lw = 3) => { ctx.fillStyle = o.paper; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = o.ink; ctx.stroke(); ctx.fillStyle = o.ink; };
  /** Detail colour that contrasts with what paint() produced underneath. */
  const detail = (ctx, o) => { const c = o.outline ? o.ink : o.paper; ctx.fillStyle = c; ctx.strokeStyle = c; };
  const reset = (ctx, o) => { ctx.fillStyle = o.ink; ctx.strokeStyle = o.ink; };
  function star(ctx, cx, cy, R, r, n = 5, a0 = -Math.PI / 2) {
    ctx.beginPath();
    for (let i = 0; i < n * 2; i++) {
      const a = a0 + i * Math.PI / n, d = i % 2 ? r : R;
      ctx.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d);
    }
    ctx.closePath();
  }
  function heart(ctx, x, y, s) {
    ctx.beginPath(); ctx.moveTo(x, y + s * 0.8);
    ctx.bezierCurveTo(x - s * 1.1, y + s * 0.1, x - s * 0.7, y - s * 0.9, x, y - s * 0.35);
    ctx.bezierCurveTo(x + s * 0.7, y - s * 0.9, x + s * 1.1, y + s * 0.1, x, y + s * 0.8);
    ctx.closePath();
  }
  function leaf(ctx, x0, y0, x1, y1, wdt) {
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L * wdt, ny = (x1 - x0) / L * wdt;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx + nx, my + ny, x1, y1); ctx.quadraticCurveTo(mx - nx, my - ny, x0, y0); ctx.closePath();
  }
  function bow(ctx, o, cx, cy, s) {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
    for (const k of [1, -1]) {
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(k * 6, -10, k * 16, -8, k * 14, 0); ctx.bezierCurveTo(k * 16, 8, k * 6, 8, 0, 0); ctx.closePath();
      white(ctx, o, 2 / s);
    }
    circle(ctx, 0, 0, 3); ctx.fill();
    ctx.restore();
  }

  /* ===================== ribbon parts ===================== */
  const parts = {
    bellline: {
      name: 'Bell (line)', viewBox: [70, 82],
      draw(ctx, o) {
        ctx.lineWidth = 3;
        circle(ctx, 35, 7, 5); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(35, 12);
        ctx.bezierCurveTo(19, 12, 16, 30, 15, 46); ctx.quadraticCurveTo(14, 58, 5, 64);
        ctx.lineTo(65, 64); ctx.quadraticCurveTo(56, 58, 55, 46); ctx.bezierCurveTo(54, 30, 51, 12, 35, 12); ctx.closePath();
        paint(ctx, o, 3.4);
        detail(ctx, o); ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(15, 50); ctx.quadraticCurveTo(35, 56, 55, 50); ctx.stroke();
        reset(ctx, o);
        ctx.beginPath(); ctx.arc(35, 66, 8, 0, Math.PI); ctx.closePath(); paint(ctx, o, 3);
        rr(ctx, 3, 61, 64, 8, 4); white(ctx, o, 3);
      }
    },
    polkatree: {
      name: 'Polka-dot tree', viewBox: [72, 96],
      draw(ctx, o) {
        const tiers = [[42, 80, 34], [22, 58, 26], [2, 36, 18]];
        for (const [top, bot, hw] of tiers) {
          ctx.beginPath(); ctx.moveTo(36, top);
          ctx.quadraticCurveTo(36 + hw * 0.55, top + (bot - top) * 0.55, 36 + hw, bot);
          const n = 3, step = 2 * hw / n;
          for (let i = 0; i < n; i++) { const x = 36 + hw - i * step; ctx.quadraticCurveTo(x - step / 2, bot + 6, x - step, bot); }
          ctx.quadraticCurveTo(36 - hw * 0.55, top + (bot - top) * 0.55, 36, top); ctx.closePath();
          if (o.outline) white(ctx, o, 3); else { ctx.fill(); ctx.strokeStyle = o.paper; ctx.lineWidth = 2; ctx.stroke(); ctx.strokeStyle = o.ink; }
        }
        rr(ctx, 31, 83, 10, 12, 2); paint(ctx, o, 2.5);
        detail(ctx, o);
        for (const [x, y, r] of [[36, 20, 2.6], [30, 30, 2.4], [42, 44, 2.6], [28, 50, 2.4], [40, 56, 2.2], [22, 70, 2.6], [36, 66, 2.6], [50, 72, 2.6], [44, 30, 2], [52, 62, 2]]) { circle(ctx, x, y, r); ctx.fill(); }
        reset(ctx, o);
      }
    },
    puffystar: {
      name: 'Puffy star', viewBox: [80, 78],
      draw(ctx, o) {
        ctx.lineJoin = 'round';
        star(ctx, 40, 42, 34, 16);
        ctx.lineWidth = 9; ctx.stroke(); // round, puffy corners
        if (o.outline) { ctx.fillStyle = o.paper; ctx.fill(); ctx.strokeStyle = o.paper; ctx.lineWidth = 3; ctx.stroke(); reset(ctx, o); }
        else ctx.fill();
      }
    },
    loop: {
      name: 'Garland loop', viewBox: [40, 40],
      draw(ctx, o) { circle(ctx, 20, 20, 15); if (o.outline) { ctx.lineWidth = 5; ctx.stroke(); } else { ctx.lineWidth = 7; ctx.stroke(); } }
    },
    bulb: {
      name: 'Light bulb', viewBox: [40, 66],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(20, 18);
        ctx.bezierCurveTo(4, 26, 4, 50, 20, 64); ctx.bezierCurveTo(36, 50, 36, 26, 20, 18); ctx.closePath();
        paint(ctx, o, 3);
        rr(ctx, 12, 4, 16, 16, 3); ctx.fill();
        detail(ctx, o); ctx.lineWidth = 2; line(ctx, [[12, 10], [28, 10]]); line(ctx, [[12, 15], [28, 15]]);
        ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(20, 44, 9, Math.PI * 0.95, Math.PI * 1.3); ctx.stroke();
        reset(ctx, o);
      }
    }
  };

  /* ===================== the ribbon (gingerbread cookies garland) ===================== */
  const ribbon = {
    gingerribbon: {
      name: 'Gingerbread garland', viewBox: [400, 82],
      draw(ctx, o) {
        const x0 = 50, x1 = 350, y0 = 10, sag = 12;
        const P = (t) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * 200 + t * t * x1, y0 + 2 * u * t * sag * 2]; };
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x0 - 8, y0 + 2);
        for (let t = 0; t <= 1.0001; t += 0.02) ctx.lineTo(...P(t));
        ctx.lineTo(x1 + 8, y0 + 2); ctx.stroke();
        const D = (key, x, y, h, opt = {}) => LD.api.deco(ctx, key, x, y, h, Object.assign({ outline: o.outline }, opt));
        // hanging items: [t, key, height, drop, keepOutline]
        const items = [[0.08, 'bellline', 34, 6, true], [0.22, 'mitten', 40, 0, false], [0.36, 'puffystar', 24, 10, true],
          [0.5, 'bow', 30, -6, true], [0.64, 'puffystar', 24, 10, true], [0.78, 'mitten', 40, 0, false], [0.92, 'bellline', 34, 6, true]];
        for (const [t, key, h, drop, keep] of items) {
          const [x, y] = P(t);
          if (drop > 0) line(ctx, [[x, y], [x, y + drop]], 2);
          D(key, x, y + drop + h / 2 - (key === 'bow' ? 6 : 0), h, { outline: keep || o.outline, flip: key === 'mitten' && t > 0.5 });
        }
        for (const t of [0, 0.15, 0.29, 0.43, 0.57, 0.71, 0.85, 1]) {
          const [x, y] = P(t); D('loop', x, y - 7, 13, { outline: true });
        }
        D('polkatree', 20, 44, 70, { outline: o.outline }); D('polkatree', 380, 44, 70, { outline: o.outline });
      }
    },
    leafribbon: {
      name: 'Leaf garland', viewBox: [400, 50],
      draw(ctx, o) { LD.api.deco(ctx, 'branch', 200, 25, 50, { outline: o.outline }); }
    }
  };

  /* ===================== more decorations ===================== */
  const more = {
    lollipop: {
      name: 'Lollipop', viewBox: [56, 100],
      draw(ctx, o) {
        rr(ctx, 25, 50, 6, 48, 3); paint(ctx, o, 2);
        circle(ctx, 28, 28, 26); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 3.4; ctx.beginPath();
        for (let i = 0; i <= 120; i++) { const a = i / 120 * 3.2 * TAU, r = 22 * i / 120; ctx.lineTo(28 + Math.cos(a) * r, 28 + Math.sin(a) * r); }
        ctx.stroke(); reset(ctx, o);
        bow(ctx, o, 28, 56, 0.9);
      }
    },
    sweet: {
      name: 'Wrapped sweet', viewBox: [110, 56],
      draw(ctx, o) {
        for (const k of [1, -1]) {
          ctx.beginPath(); ctx.moveTo(55 - k * 22, 28); ctx.lineTo(55 - k * 52, 6); ctx.quadraticCurveTo(55 - k * 44, 28, 55 - k * 52, 50); ctx.closePath(); paint(ctx, o, 3);
          detail(ctx, o); ctx.lineWidth = 1.8; line(ctx, [[55 - k * 30, 24], [55 - k * 44, 14]]); line(ctx, [[55 - k * 30, 32], [55 - k * 44, 42]]); reset(ctx, o);
        }
        ctx.beginPath(); ctx.ellipse(55, 28, 26, 20, 0, 0, TAU); white(ctx, o, 3);
        ctx.save(); ctx.beginPath(); ctx.ellipse(55, 28, 25, 19, 0, 0, TAU); ctx.clip();
        for (let x = 22; x < 92; x += 14) { ctx.beginPath(); ctx.moveTo(x, 50); ctx.lineTo(x + 18, 6); ctx.lineTo(x + 25, 6); ctx.lineTo(x + 7, 50); ctx.closePath(); ctx.fill(); }
        ctx.restore();
      }
    },
    moon: {
      name: 'Moon & stars', viewBox: [90, 86],
      draw(ctx, o) {
        // crescent = big circle minus an offset circle, built from their two intersection points
        const [x1, y1, r1, x2, y2, r2] = [40, 46, 36, 60, 34, 31];
        const d = Math.hypot(x2 - x1, y2 - y1), a = (r1 * r1 - r2 * r2 + d * d) / (2 * d), hh = Math.sqrt(r1 * r1 - a * a);
        const ux = (x2 - x1) / d, uy = (y2 - y1) / d, mx = x1 + a * ux, my = y1 + a * uy;
        const pA = [mx - hh * uy, my + hh * ux], pB = [mx + hh * uy, my - hh * ux];
        const ang = (cx, cy, p) => Math.atan2(p[1] - cy, p[0] - cx);
        ctx.beginPath();
        ctx.arc(x1, y1, r1, ang(x1, y1, pA), ang(x1, y1, pB), false);
        ctx.arc(x2, y2, r2, ang(x2, y2, pB), ang(x2, y2, pA), true);
        ctx.closePath(); paint(ctx, o, 3);
        star(ctx, 74, 14, 9, 4); paint(ctx, o, 2.2);
        star(ctx, 70, 62, 6, 2.6); paint(ctx, o, 2);
        star(ctx, 84, 40, 4, 1.8); ctx.fill();
      }
    },
    shootingstar: {
      name: 'Shooting star', viewBox: [110, 66],
      draw(ctx, o) {
        ctx.lineCap = 'round';
        line(ctx, [[8, 54], [62, 30]], 4); line(ctx, [[14, 64], [66, 38]], 3); line(ctx, [[4, 40], [58, 24]], 2.5);
        star(ctx, 82, 26, 24, 10, 5, -Math.PI / 2 + 0.3); paint(ctx, o, 3);
      }
    },
    northstar: {
      name: 'North star', viewBox: [70, 104],
      draw(ctx, o) {
        ctx.beginPath();
        const pts = [[35, 0], [41, 30], [70, 36], [41, 42], [35, 104], [29, 42], [0, 36], [29, 30]];
        pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); paint(ctx, o, 2.6);
        ctx.beginPath(); [[35, 18], [44, 36], [35, 54], [26, 36]].forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
        ctx.save(); ctx.translate(35, 36); ctx.rotate(Math.PI / 4); ctx.translate(-35, -36); paint(ctx, o, 2); ctx.restore();
      }
    },
    cottage: {
      name: 'Snowy cottage', viewBox: [100, 86],
      draw(ctx, o) {
        rr(ctx, 64, 6, 12, 26, 1); paint(ctx, o, 2.6);
        ctx.fillRect(61, 4, 18, 5);
        ctx.beginPath(); ctx.rect(16, 40, 68, 44); paint(ctx, o, 3);
        ctx.beginPath(); ctx.moveTo(4, 44); ctx.lineTo(50, 8); ctx.lineTo(96, 44); ctx.closePath(); paint(ctx, o, 3);
        // snow on the roof
        ctx.beginPath(); ctx.moveTo(2, 46); ctx.lineTo(50, 6); ctx.lineTo(98, 46);
        ctx.quadraticCurveTo(92, 52, 86, 46); ctx.quadraticCurveTo(80, 54, 72, 44); ctx.lineTo(50, 24); ctx.lineTo(28, 44);
        ctx.quadraticCurveTo(20, 54, 14, 46); ctx.quadraticCurveTo(8, 52, 2, 46); ctx.closePath(); white(ctx, o, 2.6);
        detail(ctx, o);
        rr(ctx, 42, 58, 16, 26, 7); ctx.fill();
        reset(ctx, o);
        for (const x of [22, 64]) { ctx.beginPath(); ctx.rect(x, 54, 14, 14); white(ctx, o, 2.4); line(ctx, [[x + 7, 54], [x + 7, 68]], 1.6); line(ctx, [[x, 61], [x + 14, 61]], 1.6); }
        circle(ctx, 54, 72, 1.6); ctx.fillStyle = o.outline ? o.paper : o.ink; ctx.fill(); reset(ctx, o);
      }
    },
    gingerhouse: {
      name: 'Gingerbread house', viewBox: [94, 92],
      draw(ctx, o) {
        ctx.beginPath(); ctx.rect(14, 42, 66, 48); paint(ctx, o, 3);
        ctx.beginPath(); ctx.moveTo(4, 48); ctx.lineTo(47, 6); ctx.lineTo(90, 48); ctx.closePath(); paint(ctx, o, 3);
        // icing scallops along the roof edges
        detail(ctx, o); ctx.lineWidth = 2.6;
        ctx.beginPath(); for (let i = 0; i < 6; i++) { const t0 = i / 6, t1 = (i + 1) / 6; const a = [4 + 43 * t0, 48 - 42 * t0], b = [4 + 43 * t1, 48 - 42 * t1]; ctx.moveTo(...a); ctx.quadraticCurveTo((a[0] + b[0]) / 2 + 3, (a[1] + b[1]) / 2 + 3, ...b); } ctx.stroke();
        ctx.beginPath(); for (let i = 0; i < 6; i++) { const t0 = i / 6, t1 = (i + 1) / 6; const a = [47 + 43 * t0, 6 + 42 * t0], b = [47 + 43 * t1, 6 + 42 * t1]; ctx.moveTo(...a); ctx.quadraticCurveTo((a[0] + b[0]) / 2 - 3, (a[1] + b[1]) / 2 + 3, ...b); } ctx.stroke();
        ctx.beginPath(); for (let x = 14; x < 80; x += 11) { ctx.moveTo(x, 50); ctx.quadraticCurveTo(x + 5.5, 57, x + 11, 50); } ctx.stroke();
        rr(ctx, 38, 64, 18, 26, 9); ctx.lineWidth = 2.4; ctx.stroke();
        heart(ctx, 47, 74, 4); ctx.fill();
        for (const x of [20, 62]) { circle(ctx, x + 6, 70, 6); ctx.lineWidth = 2.2; ctx.stroke(); line(ctx, [[x + 6, 64], [x + 6, 76]], 1.6); line(ctx, [[x, 70], [x + 12, 70]], 1.6); }
        circle(ctx, 47, 32, 5); ctx.lineWidth = 2.4; ctx.stroke();
        reset(ctx, o);
      }
    },
    sleigh: {
      name: 'Sleigh', viewBox: [120, 76],
      draw(ctx, o) {
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(6, 68); ctx.lineTo(98, 68); ctx.bezierCurveTo(112, 68, 116, 58, 110, 52); ctx.stroke();
        line(ctx, [[30, 68], [30, 54]], 3.4); line(ctx, [[80, 68], [80, 54]], 3.4);
        ctx.beginPath(); ctx.moveTo(14, 54); ctx.lineTo(96, 54); ctx.bezierCurveTo(108, 54, 110, 36, 104, 26);
        ctx.bezierCurveTo(100, 18, 92, 22, 94, 30); ctx.lineTo(86, 38); ctx.lineTo(36, 38); ctx.bezierCurveTo(30, 20, 18, 14, 10, 20);
        ctx.bezierCurveTo(2, 26, 6, 40, 14, 54); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(22, 46); ctx.bezierCurveTo(40, 50, 70, 50, 92, 44); ctx.stroke(); reset(ctx, o);
        // presents in the sleigh
        ctx.beginPath(); ctx.rect(42, 18, 20, 20); white(ctx, o, 2.6); line(ctx, [[52, 18], [52, 38]], 2.2);
        ctx.beginPath(); ctx.rect(62, 24, 18, 14); paint(ctx, o, 2.6);
        bow(ctx, o, 52, 16, 0.5);
      }
    },
    sled: {
      name: 'Sled', viewBox: [110, 56],
      draw(ctx, o) {
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(10, 48); ctx.lineTo(92, 48); ctx.bezierCurveTo(106, 48, 108, 34, 98, 32); ctx.stroke();
        for (const x of [26, 52, 78]) line(ctx, [[x, 48], [x, 32]], 3);
        rr(ctx, 8, 20, 88, 12, 3); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 1.6; for (const x of [30, 52, 74]) line(ctx, [[x, 22], [x, 30]]); reset(ctx, o);
        ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(96, 24); ctx.bezierCurveTo(108, 10, 96, 2, 86, 8); ctx.stroke();
      }
    },
    giftstack: {
      name: 'Gift stack', viewBox: [84, 96],
      draw(ctx, o) {
        const box = (x, y, w, h, solid) => {
          ctx.beginPath(); ctx.rect(x, y, w, h);
          if (solid && !o.outline) { ctx.fill(); detail(ctx, o); } else { white(ctx, o, 3); }
          ctx.fillRect(x + w / 2 - 3, y, 6, h); ctx.fillRect(x, y + h / 2 - 3, w, 6);
          reset(ctx, o);
        };
        box(4, 56, 76, 38, true);
        box(14, 26, 54, 30, false);
        box(24, 6, 34, 20, true);
        bow(ctx, o, 41, 5, 0.6);
      }
    },
    lights: {
      name: 'Light string', viewBox: [210, 64],
      draw(ctx, o) {
        ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(2, 10);
        for (let i = 0; i < 5; i++) ctx.quadraticCurveTo(21 + i * 42, 26, 42 + i * 42, 10);
        ctx.stroke();
        for (let i = 0; i < 5; i++) {
          const x = 21 + i * 42, y = 18;
          ctx.save(); ctx.translate(x, y); ctx.rotate((i % 2 ? -1 : 1) * 0.25); ctx.translate(-20, -4);
          parts.bulb.draw(ctx, { outline: o.outline ? true : i % 2 === 1, ink: o.ink, paper: o.paper });
          ctx.restore();
        }
      }
    },
    pinecone: {
      name: 'Pine cone', viewBox: [64, 96],
      draw(ctx, o) {
        ctx.lineWidth = 2.4;
        line(ctx, [[32, 2], [32, 12]], 3);
        leaf(ctx, 32, 10, 12, 0, 5); paint(ctx, o, 2); leaf(ctx, 32, 10, 54, 2, 5); paint(ctx, o, 2);
        const rows = [[14, 12, 2], [26, 18, 3], [40, 22, 3], [54, 22, 4], [68, 18, 3], [80, 12, 2]];
        for (let r = rows.length - 1; r >= 0; r--) {
          const [y, hw, n] = rows[r];
          for (let i = 0; i < n; i++) {
            const x = 32 - hw + (n === 1 ? hw : i * 2 * hw / (n - 1));
            ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.quadraticCurveTo(x - 9, y + 13, x, y + 15); ctx.quadraticCurveTo(x + 9, y + 13, x + 9, y); ctx.closePath();
            white(ctx, o, 2.4);
            if (!o.outline) { ctx.beginPath(); ctx.moveTo(x - 6, y + 4); ctx.quadraticCurveTo(x, y + 14, x + 6, y + 4); ctx.closePath(); ctx.fill(); }
          }
        }
      }
    },
    nutcracker: {
      name: 'Nutcracker', viewBox: [56, 118],
      draw(ctx, o) {
        ctx.beginPath(); ctx.rect(14, 4, 28, 22); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2; line(ctx, [[14, 14], [42, 14]]); circle(ctx, 28, 9, 2.4); ctx.fill(); reset(ctx, o);
        ctx.fillRect(10, 24, 36, 5);
        ctx.beginPath(); ctx.rect(16, 29, 24, 20); white(ctx, o, 3);
        for (const x of [23, 33]) { circle(ctx, x, 36, 2); ctx.fill(); }
        ctx.beginPath(); ctx.moveTo(18, 42); ctx.lineTo(38, 42); ctx.lineTo(36, 50); ctx.lineTo(20, 50); ctx.closePath(); ctx.fill(); // beard / jaw
        rr(ctx, 12, 50, 32, 30, 4); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2; line(ctx, [[28, 52], [28, 78]]); for (const y of [58, 66, 74]) { circle(ctx, 28, y, 2); ctx.fill(); } reset(ctx, o);
        for (const x of [2, 44]) { rr(ctx, x, 52, 10, 24, 4); paint(ctx, o, 2.6); }
        ctx.beginPath(); ctx.rect(12, 78, 32, 6); ctx.fill();
        for (const x of [14, 30]) { ctx.beginPath(); ctx.rect(x, 84, 12, 24); white(ctx, o, 2.6); }
        for (const x of [12, 28]) { rr(ctx, x, 106, 16, 10, 3); ctx.fill(); }
      }
    },
    angel: {
      name: 'Angel', viewBox: [100, 96],
      draw(ctx, o) {
        for (const k of [1, -1]) {
          ctx.beginPath(); ctx.moveTo(50, 38); ctx.bezierCurveTo(50 + k * 18, 16, 50 + k * 44, 14, 50 + k * 48, 26);
          ctx.bezierCurveTo(50 + k * 44, 42, 50 + k * 40, 56, 50 + k * 18, 62); ctx.closePath(); white(ctx, o, 3);
          ctx.lineWidth = 1.8; for (const d of [26, 34]) { ctx.beginPath(); ctx.moveTo(50 + k * 14, 44); ctx.quadraticCurveTo(50 + k * d, 34, 50 + k * (d + 10), 28); ctx.stroke(); }
        }
        ctx.beginPath(); ctx.moveTo(50, 30); ctx.lineTo(74, 94); ctx.lineTo(26, 94); ctx.closePath(); paint(ctx, o, 3);
        circle(ctx, 50, 24, 11); white(ctx, o, 3);
        ctx.beginPath(); ctx.ellipse(50, 8, 13, 4, 0, 0, TAU); ctx.lineWidth = 2.6; ctx.stroke();
        ctx.lineWidth = 2; for (const x of [46, 54]) { ctx.beginPath(); ctx.arc(x, 24, 2.4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
        detail(ctx, o); ctx.lineWidth = 2.4; line(ctx, [[36, 62], [64, 62]]); star(ctx, 50, 76, 6, 2.6); ctx.fill(); reset(ctx, o);
      }
    },
    penguin: {
      name: 'Penguin', viewBox: [76, 100],
      draw(ctx, o) {
        for (const x of [24, 52]) { ctx.beginPath(); ctx.ellipse(x, 95, 10, 4, 0, 0, TAU); ctx.fill(); }
        ctx.beginPath(); ctx.ellipse(38, 62, 28, 34, 0, 0, TAU); paint(ctx, o, 3);
        for (const k of [1, -1]) { ctx.beginPath(); ctx.ellipse(38 + k * 28, 64, 6, 18, -k * 0.35, 0, TAU); paint(ctx, o, 2.6); }
        ctx.beginPath(); ctx.ellipse(38, 68, 18, 24, 0, 0, TAU); white(ctx, o, 2.4);
        ctx.beginPath(); ctx.moveTo(38, 46); ctx.bezierCurveTo(26, 34, 24, 56, 38, 52); ctx.bezierCurveTo(52, 56, 50, 34, 38, 46);
        ctx.fillStyle = o.paper; ctx.fill(); reset(ctx, o);
        for (const x of [31, 45]) { circle(ctx, x, 40, 2.8); ctx.fillStyle = o.outline ? o.ink : o.paper; ctx.fill(); }
        reset(ctx, o);
        ctx.beginPath(); ctx.moveTo(33, 47); ctx.lineTo(43, 47); ctx.lineTo(38, 54); ctx.closePath(); white(ctx, o, 2);
        // Santa hat
        ctx.beginPath(); ctx.moveTo(14, 30); ctx.quadraticCurveTo(24, 2, 48, 6); ctx.quadraticCurveTo(64, 10, 68, 24); ctx.lineTo(60, 26); ctx.quadraticCurveTo(54, 16, 46, 16); ctx.lineTo(58, 30); ctx.closePath(); paint(ctx, o, 2.6);
        circle(ctx, 66, 27, 5.5); white(ctx, o, 2.4);
        rr(ctx, 10, 24, 52, 10, 5); white(ctx, o, 2.6);
      }
    },
    starcookie: {
      name: 'Star cookie', viewBox: [84, 82],
      draw(ctx, o) {
        ctx.lineJoin = 'round';
        star(ctx, 42, 44, 38, 19); ctx.lineWidth = 8; ctx.stroke(); paint(ctx, o, 3);
        if (!o.outline) { ctx.lineWidth = 8; ctx.stroke(); }
        star(ctx, 42, 44, 27, 13); detail(ctx, o); ctx.lineWidth = 2.4; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]);
        for (const [x, y] of [[42, 38], [34, 48], [50, 48]]) { circle(ctx, x, y, 2.6); ctx.fill(); }
        reset(ctx, o);
      }
    },
    roundcookie: {
      name: 'Iced cookie', viewBox: [80, 80],
      draw(ctx, o) {
        circle(ctx, 40, 40, 36); paint(ctx, o, 3);
        ctx.beginPath(); for (let i = 0; i <= 16; i++) { const a = i / 16 * TAU, r = i % 2 ? 22 : 26; ctx.lineTo(40 + Math.cos(a) * r, 40 + Math.sin(a) * r); } ctx.closePath();
        white(ctx, o, 2.4);
        for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; circle(ctx, 40 + Math.cos(a) * 31, 40 + Math.sin(a) * 31, 2.2); detail(ctx, o); ctx.fill(); }
        reset(ctx, o);
        LD.api.deco(ctx, 'snowflake', 40, 40, 30, {});
      }
    },
    pudding: {
      name: 'Christmas pudding', viewBox: [84, 84],
      draw(ctx, o) {
        ctx.beginPath(); ctx.ellipse(42, 81, 36, 3, 0, 0, TAU); ctx.fill();
        circle(ctx, 42, 50, 32); paint(ctx, o, 3);
        ctx.beginPath(); ctx.moveTo(10, 46); ctx.bezierCurveTo(12, 14, 72, 14, 74, 46);
        for (let i = 0; i < 6; i++) { const x = 74 - i * 64 / 6; ctx.quadraticCurveTo(x - 5.3, i % 2 ? 50 : 60, x - 10.7, 46); }
        ctx.closePath(); white(ctx, o, 2.6);
        if (!o.outline) { detail(ctx, o); for (const [x, y] of [[26, 66], [46, 70], [60, 62], [36, 58], [56, 74]]) { circle(ctx, x, y, 2.2); ctx.fill(); } reset(ctx, o); }
        leaf(ctx, 42, 22, 24, 12, 6); paint(ctx, o, 2.2); leaf(ctx, 42, 22, 60, 12, 6); paint(ctx, o, 2.2);
        for (const [x, y] of [[38, 20], [46, 20], [42, 14]]) { circle(ctx, x, y, 4); white(ctx, o, 2); circle(ctx, x, y, 1.6); ctx.fill(); }
      }
    },
    drum: {
      name: 'Drum', viewBox: [96, 86],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(10, 30); ctx.lineTo(10, 70); ctx.ellipse(48, 70, 38, 12, 0, Math.PI, 0, true); ctx.lineTo(86, 30); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2.4; ctx.beginPath();
        for (let i = 0; i <= 6; i++) { const x = 10 + i * 76 / 6, y = i % 2 ? 76 : 38; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); reset(ctx, o);
        ctx.beginPath(); ctx.ellipse(48, 30, 38, 12, 0, 0, TAU); white(ctx, o, 3);
        line(ctx, [[30, 2], [52, 26]], 3.6); line(ctx, [[72, 0], [50, 26]], 3.6);
        circle(ctx, 30, 3, 4.5); ctx.fill(); circle(ctx, 72, 2, 4.5); ctx.fill();
      }
    },
    skate: {
      name: 'Ice skate', viewBox: [96, 92],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(22, 4); ctx.lineTo(50, 4); ctx.lineTo(52, 40); ctx.quadraticCurveTo(82, 46, 86, 60);
        ctx.quadraticCurveTo(88, 70, 76, 70); ctx.lineTo(20, 70); ctx.quadraticCurveTo(14, 70, 16, 60); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2;
        for (let y = 14; y < 42; y += 8) { line(ctx, [[30, y], [46, y + 4]]); line(ctx, [[46, y], [30, y + 4]]); }
        reset(ctx, o);
        rr(ctx, 18, 2, 36, 9, 4); white(ctx, o, 2.6);
        line(ctx, [[28, 70], [28, 82]], 3); line(ctx, [[72, 70], [72, 82]], 3);
        ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(8, 84); ctx.lineTo(80, 84); ctx.quadraticCurveTo(94, 84, 90, 74); ctx.stroke();
      }
    },
    beanie: {
      name: 'Bobble hat', viewBox: [84, 78],
      draw(ctx, o) {
        circle(ctx, 42, 12, 10); white(ctx, o, 2.6);
        ctx.lineWidth = 1.6; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; line(ctx, [[42 + Math.cos(a) * 4, 12 + Math.sin(a) * 4], [42 + Math.cos(a) * 9, 12 + Math.sin(a) * 9]]); }
        ctx.beginPath(); ctx.moveTo(12, 60); ctx.bezierCurveTo(10, 22, 74, 22, 72, 60); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); ctx.lineWidth = 2.4;
        ctx.beginPath(); for (let x = 14; x <= 70; x += 8) { ctx.moveTo(x, 50); ctx.lineTo(x + 4, 44); ctx.lineTo(x + 8, 50); } ctx.stroke();
        reset(ctx, o);
        rr(ctx, 6, 56, 72, 18, 7); white(ctx, o, 3);
        ctx.lineWidth = 2; for (let x = 13; x < 76; x += 7) line(ctx, [[x, 59], [x, 71]]);
      }
    },
    elfhat: {
      name: 'Elf hat', viewBox: [100, 70],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(8, 54); ctx.bezierCurveTo(14, 20, 40, 6, 70, 8); ctx.bezierCurveTo(86, 9, 92, 22, 88, 30);
        ctx.bezierCurveTo(80, 22, 70, 20, 62, 26); ctx.bezierCurveTo(70, 34, 74, 44, 74, 54); ctx.closePath(); paint(ctx, o, 3);
        circle(ctx, 88, 34, 6); white(ctx, o, 2.4); line(ctx, [[84, 34], [92, 34]], 1.6);
        ctx.beginPath(); for (let i = 0; i <= 8; i++) { const x = 4 + i * 74 / 8; ctx.lineTo(x, i % 2 ? 52 : 46); }
        for (let i = 8; i >= 0; i--) { const x = 4 + i * 74 / 8; ctx.lineTo(x, i % 2 ? 66 : 70); } ctx.closePath(); white(ctx, o, 2.6);
        for (let i = 1; i < 8; i += 2) { circle(ctx, 4 + i * 74 / 8, 64, 2.4); ctx.fill(); }
      }
    },
    letter: {
      name: 'Letter to Santa', viewBox: [100, 70],
      draw(ctx, o) {
        rr(ctx, 4, 6, 92, 60, 4); white(ctx, o, 3);
        ctx.beginPath(); ctx.moveTo(6, 9); ctx.lineTo(50, 42); ctx.lineTo(94, 9); ctx.lineWidth = 3; ctx.stroke();
        line(ctx, [[6, 63], [38, 34]], 2); line(ctx, [[94, 63], [62, 34]], 2);
        heart(ctx, 50, 42, 9); paint(ctx, o, 2.4);
        rr(ctx, 74, 12, 16, 18, 1); ctx.lineWidth = 1.8; ctx.setLineDash([2, 2]); ctx.stroke(); ctx.setLineDash([]);
        star(ctx, 82, 21, 5.5, 2.4); ctx.fill();
      }
    },
    lantern: {
      name: 'Lantern', viewBox: [56, 100],
      draw(ctx, o) {
        ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(28, 12, 9, Math.PI, 0); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(10, 26); ctx.lineTo(28, 12); ctx.lineTo(46, 26); ctx.closePath(); paint(ctx, o, 3);
        ctx.beginPath(); ctx.rect(12, 26, 32, 56); white(ctx, o, 3);
        line(ctx, [[22, 26], [22, 82]], 2); line(ctx, [[34, 26], [34, 82]], 2);
        ctx.beginPath(); ctx.moveTo(28, 44); ctx.bezierCurveTo(18, 58, 22, 70, 28, 70); ctx.bezierCurveTo(34, 70, 38, 58, 28, 44); ctx.closePath();
        ctx.fillStyle = o.paper; ctx.fill(); paint(ctx, o, 2.2);
        rr(ctx, 8, 82, 40, 8, 2); ctx.fill(); rr(ctx, 14, 90, 28, 6, 2); ctx.fill();
        leaf(ctx, 12, 28, 0, 40, 4); paint(ctx, o, 1.8); leaf(ctx, 44, 28, 56, 40, 4); paint(ctx, o, 1.8);
      }
    },
    snowmanface: {
      name: 'Snowman face', viewBox: [84, 92],
      draw(ctx, o) {
        circle(ctx, 42, 58, 32); white(ctx, o, 3);
        rr(ctx, 22, 2, 40, 26, 3); paint(ctx, o, 3);
        detail(ctx, o); ctx.fillRect(22, 18, 40, 5); reset(ctx, o);
        rr(ctx, 10, 26, 64, 7, 3); ctx.fill();
        for (const x of [31, 53]) { circle(ctx, x, 50, 3.6); ctx.fill(); }
        ctx.beginPath(); ctx.moveTo(42, 56); ctx.lineTo(66, 62); ctx.lineTo(42, 63); ctx.closePath(); paint(ctx, o, 2.2);
        for (let i = 0; i < 5; i++) { const a = Math.PI * (0.3 + i * 0.1); circle(ctx, 42 + Math.cos(a) * 16, 62 + Math.sin(a) * 12, 2.2); ctx.fill(); }
        ctx.lineWidth = 1.6; for (const x of [22, 62]) { circle(ctx, x, 64, 4); ctx.stroke(); }
      }
    },
    reindeerface: {
      name: 'Reindeer', viewBox: [100, 100],
      draw(ctx, o) {
        ctx.lineWidth = 4;
        for (const k of [1, -1]) {
          ctx.beginPath(); ctx.moveTo(50 + k * 12, 34); ctx.bezierCurveTo(50 + k * 18, 18, 50 + k * 28, 10, 50 + k * 34, 2); ctx.stroke();
          line(ctx, [[50 + k * 22, 18], [50 + k * 40, 16]]); line(ctx, [[50 + k * 27, 11], [50 + k * 26, 2]]); line(ctx, [[50 + k * 18, 26], [50 + k * 30, 30]]);
          ctx.beginPath(); ctx.ellipse(50 + k * 26, 42, 11, 5, k * 0.5, 0, TAU); paint(ctx, o, 2.6);
        }
        ctx.beginPath(); ctx.moveTo(50, 30); ctx.bezierCurveTo(74, 30, 72, 60, 64, 76); ctx.quadraticCurveTo(50, 96, 36, 76); ctx.bezierCurveTo(28, 60, 26, 30, 50, 30); ctx.closePath();
        paint(ctx, o, 3);
        ctx.beginPath(); ctx.ellipse(50, 80, 15, 12, 0, 0, TAU); white(ctx, o, 2.6);
        circle(ctx, 50, 74, 8); ctx.fill();
        detail(ctx, o); circle(ctx, 47, 71, 2.2); ctx.fill(); reset(ctx, o);
        ctx.fillStyle = o.outline ? o.ink : o.paper;
        for (const x of [42, 58]) { circle(ctx, x, 52, 4); ctx.fill(); }
        reset(ctx, o);
        ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(50, 84, 4, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
      }
    },
    jinglebells: {
      name: 'Jingle bells', viewBox: [116, 90],
      draw(ctx, o) {
        for (const [x, r] of [[32, -0.28], [84, 0.28]]) {
          ctx.save(); ctx.translate(x, 52); ctx.rotate(r); ctx.scale(0.8, 0.8); ctx.translate(-35, -41);
          parts.bellline.draw(ctx, o);
          ctx.restore();
        }
        ctx.lineWidth = 2.4; line(ctx, [[56, 14], [40, 20]]); line(ctx, [[60, 14], [76, 20]]);
        bow(ctx, o, 58, 13, 1.25);
      }
    },
    flake2: {
      name: 'Lace snowflake', viewBox: [100, 100],
      draw(ctx, o) {
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
          ctx.save(); ctx.translate(50, 50); ctx.rotate(i * Math.PI / 3);
          line(ctx, [[0, 0], [0, -46]], 4);
          line(ctx, [[0, -20], [-10, -30]], 3); line(ctx, [[0, -20], [10, -30]], 3);
          line(ctx, [[0, -32], [-8, -40]], 2.6); line(ctx, [[0, -32], [8, -40]], 2.6);
          ctx.beginPath(); ctx.moveTo(0, -42); ctx.lineTo(4, -46); ctx.lineTo(0, -50); ctx.lineTo(-4, -46); ctx.closePath(); ctx.fill();
          ctx.restore();
        }
        star(ctx, 50, 50, 14, 7, 6, 0); paint(ctx, o, 2.6);
        circle(ctx, 50, 50, 3.4); detail(ctx, o); ctx.fill(); reset(ctx, o);
      }
    },
    gifttag: {
      name: 'Gift tag', viewBox: [100, 56],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(26, 4); ctx.lineTo(94, 4); ctx.lineTo(94, 52); ctx.lineTo(26, 52); ctx.lineTo(4, 28); ctx.closePath(); white(ctx, o, 3);
        circle(ctx, 22, 28, 4.5); ctx.lineWidth = 2.6; ctx.stroke();
        ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(18, 28); ctx.bezierCurveTo(8, 36, 2, 46, 8, 54); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(32, 10); ctx.lineTo(88, 10); ctx.lineTo(88, 46); ctx.lineTo(32, 46); ctx.lineTo(16, 28); ctx.closePath();
        ctx.setLineDash([3, 3]); ctx.lineWidth = 1.4; ctx.stroke(); ctx.setLineDash([]);
        LD.api.deco(ctx, 'holly', 60, 28, 30, { outline: o.outline });
      }
    },
    teddy: {
      name: 'Teddy bear', viewBox: [84, 96],
      draw(ctx, o) {
        for (const x of [16, 68]) { circle(ctx, x, 14, 10); paint(ctx, o, 2.6); }
        ctx.beginPath(); ctx.ellipse(42, 74, 26, 22, 0, 0, TAU); paint(ctx, o, 3);
        for (const [x, y] of [[14, 64], [70, 64], [24, 90], [60, 90]]) { circle(ctx, x, y, 10); paint(ctx, o, 2.6); }
        circle(ctx, 42, 32, 24); paint(ctx, o, 3);
        ctx.beginPath(); ctx.ellipse(42, 40, 11, 8, 0, 0, TAU); white(ctx, o, 2.2);
        ctx.beginPath(); ctx.ellipse(42, 36, 4, 3, 0, 0, TAU); ctx.fill();
        detail(ctx, o); for (const x of [33, 51]) { circle(ctx, x, 27, 3); ctx.fill(); }
        ctx.beginPath(); ctx.ellipse(42, 76, 13, 12, 0, 0, TAU); ctx.lineWidth = 2; ctx.stroke(); reset(ctx, o);
        bow(ctx, o, 42, 56, 0.9);
      }
    },
    cardinal: {
      name: 'Robin', viewBox: [100, 80],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(18, 40); ctx.lineTo(2, 30); ctx.lineTo(6, 46); ctx.closePath(); paint(ctx, o, 2.4); // tail
        ctx.beginPath(); ctx.ellipse(46, 44, 30, 22, -0.15, 0, TAU); paint(ctx, o, 3);
        circle(ctx, 70, 30, 15); paint(ctx, o, 3);
        ctx.beginPath(); ctx.ellipse(54, 52, 18, 13, 0.3, 0, TAU); white(ctx, o, 2.4); // breast
        ctx.beginPath(); ctx.moveTo(83, 26); ctx.lineTo(96, 31); ctx.lineTo(83, 35); ctx.closePath(); white(ctx, o, 2.2);
        detail(ctx, o); circle(ctx, 74, 27, 2.6); ctx.fill();
        ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(30, 36); ctx.quadraticCurveTo(44, 30, 50, 46); ctx.stroke(); reset(ctx, o);
        line(ctx, [[42, 64], [40, 76]], 2.6); line(ctx, [[52, 64], [52, 76]], 2.6);
        line(ctx, [[20, 77], [80, 77]], 3);
      }
    }
  };

  Object.assign(theme.decorations, parts, ribbon, more);

  /* The garland border uses the same parts as the ribbon. */
  const bunting = theme.borders.bunting;
  if (bunting) bunting.draw = function (ctx, W, H, el, api) {
    const m = el.margin, h = Math.min(H * 0.36, (W - 2 * m) * 82 / 400);
    api.deco(ctx, 'gingerribbon', W / 2, m + h / 2 + 2, h);
  };
  if (bunting) bunting.name = 'Gingerbread garland (top)';
})();
