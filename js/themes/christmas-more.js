/*
 * More Christmas artwork and templates. This file extends the Christmas theme that
 * christmas.js registered (a theme can be extended from several files).
 * Templates are laid out on a 400 × 240 (50 × 30 mm) grid and scaled to the chosen size.
 */
(function () {
  const theme = LD.getTheme('christmas');
  const TAU = Math.PI * 2;
  const circle = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); };
  const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  /** Solid: fill black. Outline: white fill, black line. */
  function paint(ctx, o, lw = 3) {
    if (o.outline) { ctx.fillStyle = o.paper; ctx.fill(); ctx.lineWidth = lw; ctx.stroke(); ctx.fillStyle = o.ink; }
    else ctx.fill();
  }
  /** Always white with a black line (line-art parts). */
  function whiteFill(ctx, o, lw = 3) { ctx.fillStyle = o.paper; ctx.fill(); ctx.lineWidth = lw; ctx.stroke(); ctx.fillStyle = o.ink; }
  function spiral(ctx, cx, cy, r0, a0, turns, dir) {
    const n = Math.ceil(turns * 48);
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = a0 + dir * t * turns * TAU, r = r0 * (1 - t * 0.8);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
  }
  function heart(ctx, x, y, s) {
    ctx.beginPath(); ctx.moveTo(x, y + s * 0.8);
    ctx.bezierCurveTo(x - s * 1.1, y + s * 0.1, x - s * 0.7, y - s * 0.9, x, y - s * 0.35);
    ctx.bezierCurveTo(x + s * 0.7, y - s * 0.9, x + s * 1.1, y + s * 0.1, x, y + s * 0.8);
    ctx.closePath();
  }

  /* ================= decorations ================= */
  const decorations = {
    santa: {
      name: 'Santa', viewBox: [100, 112],
      draw(ctx, o) {
        ctx.strokeStyle = o.ink; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        // face
        ctx.beginPath(); ctx.ellipse(50, 57, 23, 17, 0, 0, TAU); whiteFill(ctx, o, 3);
        // beard: scalloped crescent around the lower face
        ctx.beginPath();
        const bx = 50, by = 56, rx = 35, ry = 50, n = 12;
        let prev = [bx - rx, by]; ctx.moveTo(...prev);
        for (let i = 1; i <= n; i++) {
          const a = Math.PI * (1 - i / n), p = [bx + Math.cos(a) * rx, by + Math.sin(a) * ry];
          const am = Math.PI * (1 - (i - 0.5) / n);
          ctx.quadraticCurveTo(bx + Math.cos(am) * rx * 1.14, by + Math.sin(am) * ry * 1.1, p[0], p[1]);
          prev = p;
        }
        ctx.bezierCurveTo(78, 76, 22, 76, bx - rx, by);
        ctx.closePath(); whiteFill(ctx, o, 3);
        ctx.lineWidth = 1.6;
        for (const [x, y, a] of [[29, 82, 0.3], [40, 94, 0.1], [60, 94, -0.1], [71, 82, -0.3], [50, 100, 0]]) {
          ctx.beginPath(); ctx.arc(x, y, 4, Math.PI * 0.15 + a, Math.PI * 0.85 + a); ctx.stroke();
        }
        // mouth and moustache
        ctx.beginPath(); ctx.ellipse(50, 80, 4.5, 3, 0, 0, TAU); ctx.fill();
        for (const s of [1, -1]) {
          ctx.save(); ctx.translate(50, 0); ctx.scale(s, 1); ctx.translate(-50, 0);
          ctx.beginPath(); ctx.moveTo(50, 70);
          ctx.bezierCurveTo(46, 64, 33, 62, 26, 69); ctx.bezierCurveTo(24, 77, 34, 80, 41, 76);
          ctx.quadraticCurveTo(46, 74, 50, 72); ctx.closePath(); whiteFill(ctx, o, 2.6);
          ctx.restore();
        }
        // nose, eyes, cheeks
        circle(ctx, 50, 64, 5); whiteFill(ctx, o, 2.6);
        ctx.lineWidth = 2.6;
        for (const x of [40, 60]) { ctx.beginPath(); ctx.arc(x, 57, 4.2, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
        ctx.lineWidth = 1.4;
        for (const x of [33, 67]) { circle(ctx, x, 64, 3.6); ctx.stroke(); }
        // hat
        ctx.beginPath(); ctx.moveTo(16, 40);
        ctx.bezierCurveTo(16, 12, 48, 0, 70, 11); ctx.quadraticCurveTo(90, 22, 91, 56);
        ctx.lineTo(83, 55); ctx.quadraticCurveTo(80, 36, 66, 30); ctx.lineTo(84, 40); ctx.closePath();
        ctx.fill();
        circle(ctx, 88, 60, 7.5); whiteFill(ctx, o, 2.6);
        LD.api.roundRect(ctx, 12, 33, 76, 15, 7.5); whiteFill(ctx, o, 3);
      }
    },
    snowglobe: {
      name: 'Snow globe', viewBox: [100, 100],
      draw(ctx, o) {
        ctx.strokeStyle = o.ink;
        ctx.beginPath(); ctx.moveTo(25, 73); ctx.lineTo(75, 73); ctx.lineTo(85, 97); ctx.lineTo(15, 97); ctx.closePath(); paint(ctx, o, 3);
        ctx.fillStyle = o.outline ? o.ink : o.paper; ctx.strokeStyle = o.outline ? o.ink : o.paper;
        circle(ctx, 50, 86, 5); o.outline ? (ctx.lineWidth = 2.5, ctx.stroke()) : ctx.fill();
        ctx.fillStyle = o.ink; ctx.strokeStyle = o.ink;
        circle(ctx, 50, 42, 35); whiteFill(ctx, o, 3);
        ctx.save(); circle(ctx, 50, 42, 33); ctx.clip();
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(12, 62); ctx.quadraticCurveTo(50, 50, 88, 62); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(35, 26); ctx.lineTo(46, 50); ctx.lineTo(24, 50); ctx.closePath(); ctx.stroke();
        poly(ctx, [[35, 50], [35, 56]]);
        circle(ctx, 63, 50, 6.5); ctx.stroke(); circle(ctx, 63, 39.5, 4.5); ctx.stroke();
        ctx.fillRect(59, 30, 8, 5); ctx.fillRect(57, 34.5, 12, 1.8);
        for (const [x, y] of [[26, 24], [70, 20], [50, 15], [80, 38], [44, 30], [20, 40], [56, 28]]) { circle(ctx, x, y, 1.8); ctx.fill(); }
        ctx.restore();
        ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(50, 42, 27, Math.PI * 1.15, Math.PI * 1.4); ctx.stroke(); // shine
      }
    },
    snowmanhat: {
      name: 'Snowman (Santa hat)', viewBox: [70, 100],
      draw(ctx, o) {
        ctx.strokeStyle = o.ink;
        ctx.beginPath(); ctx.ellipse(35, 75, 29, 24, 0, 0, TAU); whiteFill(ctx, o, 3);
        circle(ctx, 35, 39, 16); whiteFill(ctx, o, 3);
        for (const [x, y, r] of [[35, 66, 3.6], [35, 80, 3.6], [29, 37, 2.2], [41, 37, 2.2]]) { circle(ctx, x, y, r); ctx.fill(); }
        ctx.beginPath(); ctx.moveTo(35, 41); ctx.lineTo(46, 43.5); ctx.lineTo(35, 45); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(19, 30); ctx.quadraticCurveTo(26, 4, 48, 7); ctx.quadraticCurveTo(62, 11, 63, 26);
        ctx.lineTo(57, 27); ctx.quadraticCurveTo(53, 17, 44, 17); ctx.lineTo(52, 30); ctx.closePath(); paint(ctx, o, 3);
        circle(ctx, 61, 29, 5.5); whiteFill(ctx, o, 2.6);
        LD.api.roundRect(ctx, 16, 24, 38, 10, 5); whiteFill(ctx, o, 2.8);
      }
    },
    hangers: {
      name: 'Hanging baubles', viewBox: [80, 100],
      draw(ctx, o) {
        ctx.strokeStyle = o.ink; ctx.lineWidth = 2;
        poly(ctx, [[18, 0], [18, 36]]); poly(ctx, [[42, 0], [42, 62]]); poly(ctx, [[64, 0], [64, 28]]);
        // striped bauble
        ctx.fillRect(14, 35, 8, 5);
        circle(ctx, 18, 53, 14); whiteFill(ctx, o, 3);
        ctx.save(); circle(ctx, 18, 53, 13); ctx.clip(); ctx.lineWidth = 2.2;
        for (const x of [9, 14, 22, 27]) poly(ctx, [[x, 38], [x, 68]]);
        ctx.restore();
        // small ball
        circle(ctx, 42, 69, 6.5); whiteFill(ctx, o, 2.6);
        // big bauble with wave and drop
        ctx.fillRect(60, 27, 8, 5);
        circle(ctx, 64, 48, 16); whiteFill(ctx, o, 3);
        ctx.save(); circle(ctx, 64, 48, 15); ctx.clip(); ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(46, 50); ctx.bezierCurveTo(54, 40, 58, 58, 66, 48); ctx.bezierCurveTo(72, 40, 76, 56, 84, 46); ctx.stroke();
        ctx.restore();
        ctx.lineWidth = 2; poly(ctx, [[64, 64], [64, 72]]);
        ctx.beginPath(); ctx.moveTo(64, 72); ctx.lineTo(68, 80); ctx.lineTo(64, 88); ctx.lineTo(60, 80); ctx.closePath(); whiteFill(ctx, o, 2.2);
      }
    },
    mitten: {
      name: 'Mitten', viewBox: [62, 86],
      draw(ctx, o) {
        ctx.strokeStyle = o.ink; ctx.lineWidth = 2.6;
        circle(ctx, 33, 6, 4.5); ctx.stroke(); poly(ctx, [[33, 10.5], [33, 18]]);
        ctx.beginPath(); ctx.moveTo(17, 30); ctx.lineTo(17, 40);
        ctx.bezierCurveTo(7, 37, 1, 50, 5, 59); ctx.bezierCurveTo(8, 67, 16, 67, 19, 61);
        ctx.quadraticCurveTo(18, 84, 36, 84); ctx.quadraticCurveTo(53, 84, 53, 62); ctx.lineTo(53, 30); ctx.closePath(); paint(ctx, o, 3);
        ctx.strokeStyle = o.outline ? o.ink : o.paper; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(19, 61); ctx.quadraticCurveTo(21, 52, 17, 45); ctx.stroke(); ctx.strokeStyle = o.ink;
        LD.api.roundRect(ctx, 9, 17, 50, 16, 8); whiteFill(ctx, o, 3);
        ctx.lineWidth = 1.6;
        for (const x of [19, 29, 39, 49]) { ctx.beginPath(); ctx.arc(x, 27, 3, 0.2, Math.PI - 0.2); ctx.stroke(); }
        heart(ctx, 34, 58, 9); ctx.fillStyle = o.outline ? o.ink : o.paper; ctx.fill(); ctx.fillStyle = o.ink;
      }
    },
    bow: {
      name: 'Bow', viewBox: [100, 72],
      draw(ctx, o) {
        ctx.strokeStyle = o.ink;
        for (const s of [1, -1]) {
          ctx.save(); ctx.translate(50, 0); ctx.scale(s, 1); ctx.translate(-50, 0);
          ctx.beginPath(); ctx.moveTo(46, 36); ctx.lineTo(30, 70); ctx.lineTo(37, 65); ctx.lineTo(42, 71); ctx.lineTo(50, 38); ctx.closePath(); paint(ctx, o, 2.8);
          ctx.beginPath(); ctx.moveTo(48, 30); ctx.bezierCurveTo(36, 2, 4, 4, 9, 26); ctx.bezierCurveTo(12, 42, 34, 42, 48, 33); ctx.closePath(); paint(ctx, o, 3);
          ctx.strokeStyle = o.outline ? o.ink : o.paper; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(44, 30); ctx.quadraticCurveTo(30, 22, 20, 20); ctx.stroke();
          ctx.strokeStyle = o.ink;
          ctx.restore();
        }
        LD.api.roundRect(ctx, 42, 23, 16, 16, 5); whiteFill(ctx, o, 3);
      }
    },
    branch: {
      name: 'Leafy branch', viewBox: [200, 40],
      draw(ctx, o) {
        ctx.strokeStyle = o.ink; ctx.lineWidth = 3; ctx.lineCap = 'round';
        poly(ctx, [[4, 20], [196, 20]]);
        const leaf = (x, ang) => {
          const L = 17, tx = x + Math.cos(ang) * L, ty = 20 + Math.sin(ang) * L;
          const mx = (x + tx) / 2, my = (20 + ty) / 2, nx = -Math.sin(ang) * 6.5, ny = Math.cos(ang) * 6.5;
          ctx.beginPath(); ctx.moveTo(x, 20); ctx.quadraticCurveTo(mx + nx, my + ny, tx, ty); ctx.quadraticCurveTo(mx - nx, my - ny, x, 20);
          paint(ctx, o, 2);
        };
        for (let x = 14; x <= 86; x += 12) { leaf(x, Math.PI + 0.75); leaf(x, Math.PI - 0.75); }
        for (let x = 186; x >= 114; x -= 12) { leaf(x, -0.75); leaf(x, 0.75); }
        ctx.beginPath(); ctx.moveTo(100, 9); ctx.lineTo(108, 20); ctx.lineTo(100, 31); ctx.lineTo(92, 20); ctx.closePath(); paint(ctx, o, 2.4);
      }
    },
    pine: {
      name: 'Pine tree', viewBox: [70, 100],
      draw(ctx, o) {
        const cx = 35, top = 2, bot = 86, maxW = 33, n = 11, right = [];
        for (let i = 1; i <= n; i++) {
          const y = top + (bot - top) * i / n, w = maxW * Math.pow(i / n, 0.9);
          right.push([cx + w, y]);
          if (i < n) right.push([cx + w * 0.5, y - 1]);
        }
        ctx.beginPath(); ctx.moveTo(cx, top);
        for (const p of right) ctx.lineTo(...p);
        for (const [x, y] of right.slice().reverse()) ctx.lineTo(2 * cx - x, y);
        ctx.closePath(); paint(ctx, o, 2.4);
        ctx.fillRect(cx - 2.5, bot - 1, 5, 13);
      }
    },
    mug: {
      name: 'Cocoa mug', viewBox: [100, 100],
      draw(ctx, o) {
        ctx.strokeStyle = o.ink; ctx.lineCap = 'round';
        ctx.lineWidth = 3;
        for (const x of [34, 48, 62]) { ctx.beginPath(); ctx.moveTo(x, 30); ctx.bezierCurveTo(x - 8, 22, x + 8, 16, x, 6); ctx.stroke(); }
        ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(76, 62, 13, -Math.PI / 2, Math.PI / 2); ctx.stroke();
        if (o.outline) { ctx.lineWidth = 3.5; ctx.strokeStyle = o.paper; ctx.beginPath(); ctx.arc(76, 62, 13, -Math.PI / 2, Math.PI / 2); ctx.stroke(); ctx.strokeStyle = o.ink; }
        LD.api.roundRect(ctx, 16, 36, 62, 56, 9); paint(ctx, o, 3);
        // marshmallows on top
        ctx.lineWidth = 2.4;
        for (const [x, y] of [[30, 36], [44, 33], [58, 36]]) { LD.api.roundRect(ctx, x - 6, y - 5, 12, 9, 3); whiteFill(ctx, o, 2.4); }
        heart(ctx, 47, 64, 10); ctx.fillStyle = o.outline ? o.ink : o.paper; ctx.fill(); ctx.fillStyle = o.ink;
        ctx.beginPath(); ctx.ellipse(47, 95, 38, 4, 0, 0, TAU); ctx.fill();
      }
    }
  };
  Object.assign(theme.decorations, decorations);

  /* ================= borders ================= */
  function scrollCorner(ctx, s, t) {
    ctx.save(); ctx.scale(s, s);
    ctx.lineWidth = Math.max(1.6, t * 0.75) / s; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const swap of [false, true]) {
      ctx.save();
      if (swap) ctx.transform(0, 1, 1, 0, 0, 0);
      ctx.beginPath(); ctx.moveTo(1, 0.03);
      ctx.bezierCurveTo(0.72, -0.02, 0.48, -0.04, 0.37, 0.05);
      spiral(ctx, 0.37, 0.17, 0.12, -Math.PI / 2, 1.25, -1);
      ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0.62, 0.02); ctx.quadraticCurveTo(0.6, 0.16, 0.7, 0.2); ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath(); ctx.moveTo(0.2, 0.2); ctx.quadraticCurveTo(0.4, 0.24, 0.44, 0.44); ctx.quadraticCurveTo(0.24, 0.4, 0.2, 0.2); ctx.fill();
    circle(ctx, 0.08, 0.08, 0.045); ctx.fill();
    ctx.restore();
  }

  const borders = {
    flourish: {
      name: 'Ornate corners',
      draw(ctx, W, H, el) {
        const m = el.margin, t = Math.max(2, el.thickness), s = Math.min(W, H) * 0.2, g = t + 3;
        ctx.lineCap = 'butt';
        const sides = (i, lw) => {
          ctx.lineWidth = lw;
          poly(ctx, [[m + s * 0.98, i], [W - m - s * 0.98, i]]); poly(ctx, [[m + s * 0.98, H - i], [W - m - s * 0.98, H - i]]);
          poly(ctx, [[i, m + s * 0.98], [i, H - m - s * 0.98]]); poly(ctx, [[W - i, m + s * 0.98], [W - i, H - m - s * 0.98]]);
        };
        sides(m + t / 2, t);
        sides(m + t + g, Math.max(1.2, t * 0.45));
        for (const [x, y, sx, sy] of [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]]) {
          ctx.save(); ctx.translate(x, y); ctx.scale(sx, sy); scrollCorner(ctx, s, t); ctx.restore();
        }
      }
    },
    offsetframe: {
      name: 'Offset frame',
      draw(ctx, W, H, el) {
        const m = el.margin, t = Math.max(2.5, el.thickness * 1.3), d = Math.max(9, el.thickness * 3);
        ctx.lineWidth = t; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        const xL = m + t, xR = W - m - t, yT = m + H * 0.06, yB = H - m - t;
        poly(ctx, [[W * 0.34, yT], [xR, yT], [xR, H * 0.72]]);
        poly(ctx, [[xL, H * 0.3], [xL, yB], [W * 0.62, yB]]);
        poly(ctx, [[W * 0.42, yT + d], [xR - d, yT + d], [xR - d, H * 0.66]]);
        poly(ctx, [[xL + d, H * 0.36], [xL + d, yB - d], [W * 0.56, yB - d]]);
      }
    },
    bunting: {
      name: 'Bells & mittens garland',
      draw(ctx, W, H, el, api) {
        const m = el.margin, x0 = m + W * 0.11, x1 = W - m - W * 0.11, y0 = m + H * 0.07, sag = H * 0.035;
        const P = (t) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * W / 2 + t * t * x1, y0 + 2 * u * t * sag * 2]; };
        ctx.lineWidth = Math.max(2, el.thickness * 0.9); ctx.lineCap = 'round';
        ctx.beginPath(); for (let t = 0; t <= 1.0001; t += 0.02) { const [x, y] = P(t); t ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
        const S = H * 0.17;
        const items = [[0.1, 'bell', S * 0.9, 3, true], [0.24, 'mitten', S * 1.1, 0, false], [0.37, 'star', S * 0.6, 7, true], [0.5, 'bow', S * 0.8, -S * 0.42, true],
          [0.63, 'star', S * 0.6, 7, true], [0.76, 'mitten', S * 1.1, 0, false], [0.9, 'bell', S * 0.9, 3, true]];
        for (const [t, key, size, drop, outline] of items) {
          const [x, y] = P(t);
          if (drop > 0) { ctx.lineWidth = 1.6; poly(ctx, [[x, y], [x, y + drop]]); }
          api.deco(ctx, key, x, y + drop + size / 2, size, { outline, flip: key === 'mitten' && t > 0.5 });
        }
        for (const t of [0.03, 0.17, 0.3, 0.7, 0.83, 0.97]) {
          const [x, y] = P(t); ctx.lineWidth = 2;
          circle(ctx, x, y - 3.5, 3.6); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke(); ctx.fillStyle = '#000';
        }
        api.deco(ctx, 'tree', m + W * 0.065, y0 + H * 0.13, H * 0.25);
        api.deco(ctx, 'tree', W - m - W * 0.065, y0 + H * 0.13, H * 0.25);
      }
    },
    doodle: {
      name: 'Doodle garland',
      draw(ctx, W, H, el, api) {
        const m = el.margin, xa = m + W * 0.08, xb = W - m - W * 0.05, yb = m + H * 0.07;
        const keys = ['holly', 'ornament', 'stocking', 'star', 'candycane', 'gift', 'snowman'];
        const drops = [4, 6, 3, 8, 6, 4, 2], n = keys.length, S = H * 0.21;
        const Y = (x) => yb + Math.sin((x - xa) / (xb - xa) * Math.PI * n * 2) * 2.2;
        ctx.lineWidth = Math.max(2, el.thickness * 0.8); ctx.lineCap = 'round';
        ctx.beginPath(); for (let x = xa; x <= xb; x += 2) { const y = Y(x); x === xa ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
        keys.forEach((k, i) => {
          const x = xa + (i + 0.5) * (xb - xa) / n, y = Y(x), d = drops[i] * H / 240;
          ctx.lineWidth = 1.7;
          ctx.beginPath(); ctx.ellipse(x - 3.2, y - 2.5, 3.2, 2, -0.6, 0, TAU); ctx.stroke();
          ctx.beginPath(); ctx.ellipse(x + 3.2, y - 2.5, 3.2, 2, 0.6, 0, TAU); ctx.stroke();
          poly(ctx, [[x, y], [x, y + d]]);
          const size = k === 'holly' ? S * 0.8 : k === 'star' ? S * 0.8 : S;
          api.deco(ctx, k, x, y + d + size / 2, size, { outline: k !== 'holly', rot: k === 'candycane' ? 20 : 0 });
        });
        for (let i = 1; i < n; i++) {
          const x = xa + i * (xb - xa) / n, y = Y(x);
          ctx.lineWidth = 1.7; ctx.beginPath(); ctx.arc(x, y - 3, 3, 0.9, TAU - 0.4); ctx.stroke();
        }
      }
    },
    postage: {
      name: 'Postage stamp',
      draw(ctx, W, H, el) {
        const m = el.margin, T = Math.max(7, el.thickness * 2.6), r = T * 0.42, step = r * 2.7;
        ctx.beginPath(); ctx.rect(m, m, W - 2 * m, H - 2 * m); ctx.rect(m + T, m + T, W - 2 * (m + T), H - 2 * (m + T)); ctx.fill('evenodd');
        ctx.fillStyle = '#fff';
        const bites = (x0, y0, x1, y1) => {
          const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / step));
          for (let i = 0; i <= n; i++) { const k = i / n; circle(ctx, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, r); ctx.fill(); }
        };
        bites(m, m, W - m, m); bites(W - m, m, W - m, H - m); bites(W - m, H - m, m, H - m); bites(m, H - m, m, m);
        ctx.fillStyle = '#000';
        const g = m + T + 3; ctx.lineWidth = 1.5; ctx.strokeRect(g, g, W - 2 * g, H - 2 * g);
      }
    }
  };
  Object.assign(theme.borders, borders);

  /* ================= fonts ================= */
  // "A|B|C": the first one installed is used (Mac | Windows | Android/generic).
  const SERIF = 'Baskerville|Georgia|Times New Roman|serif';
  const HAND = 'Bradley Hand|Segoe Print|Comic Sans MS|cursive';
  const ROUND = 'Arial Rounded MT Bold|Nunito|Verdana|sans-serif';
  const CLEAN = 'Avenir Next|Segoe UI|Helvetica Neue|Arial|sans-serif';
  const DOODLE = 'Noteworthy|Chalkboard SE|Segoe Print|Comic Sans MS|cursive';
  const SCRIPT = 'Snell Roundhand|Apple Chancery|Segoe Script|cursive';
  const DISPLAY = 'Didot|Bodoni 72|Georgia|serif';
  const BLOCK = 'Futura|Arial Black|Impact|sans-serif';
  theme.fonts.push('Bradley Hand', 'Noteworthy', 'Chalkboard SE', 'Baskerville', 'Didot', 'Arial Rounded MT Bold', 'Avenir Next', 'Futura', 'Savoye LET', 'SignPainter');

  /* ================= templates (400 × 240 grid) ================= */
  const T = (text, font, cx, cy, w, h, o = {}) => Object.assign({ type: 'text', text, font, size: Math.round(h * 0.8), bold: false, italic: false, align: 'center', fit: true, invert: false, lineHeight: 1.1, cx, cy, w, h, rot: 0 }, o);
  const D = (key, cx, cy, h, o = {}) => { const vb = LD.findDecoration(key).viewBox; return Object.assign({ type: 'deco', key, cx, cy, h, w: h * vb[0] / vb[1], rot: 0, outline: false, flip: false }, o); };
  const B = (key, margin = 6, thickness = 3) => ({ type: 'border', key, margin, thickness, cx: 0, cy: 0, w: 0, h: 0, rot: 0 });
  /** Scale a 400 × 240 layout to the label size. */
  const L = (els) => ({ widthPx: W, heightPx: H }) => {
    const sx = W / 400, sy = H / 240, k = Math.min(sx, sy);
    return els().map(e => e.type === 'border' ? e : Object.assign(e, { cx: e.cx * sx, cy: e.cy * sy, w: e.w * k, h: e.h * k, size: e.size * k || e.size }));
  };

  const icons = () => {
    const left = [[42, 'holly', 24], [68, 'tree', 30], [96, 'santahat', 25], [124, 'holly', 24], [148, 'tree', 30]];
    const out = [];
    for (const [x, k, h] of left) { out.push(D(k, x, 150, h)); out.push(D(k, 400 - x, 150, h, { flip: true })); }
    return out;
  };

  const templates = [
    {
      name: 'Packed with care (Santa)',
      build: L(() => [
        B('flourish', 5, 3),
        T('with', SERIF, 200, 50, 104, 42),
        T('Packed', SERIF, 92, 102, 128, 48),
        T('Care', SERIF, 308, 102, 112, 48),
        D('santa', 200, 114, 110),
        ...icons(),
        T('Thank You & Happy Holidays!', HAND, 200, 191, 290, 34)
      ])
    },
    {
      name: 'Snowmen “To …” tag',
      build: L(() => [
        B('offsetframe', 4, 3),
        D('snowflake', 46, 42, 62), D('crystal', 98, 36, 40),
        D('circle', 72, 52, 12, { outline: true }), D('circle', 84, 42, 9, { outline: true }),
        D('hangers', 332, 54, 78),
        T('Merry Christmas', SERIF, 205, 94, 270, 46),
        T('To Emma', SERIF, 262, 142, 150, 38),
        D('snowman', 66, 177, 84, { outline: true }), D('snowmanhat', 124, 181, 76, { outline: true }), D('snowglobe', 188, 186, 64, { outline: true }),
        D('crystal', 298, 200, 40), D('snowflake', 354, 198, 62),
        D('circle', 322, 208, 12, { outline: true }), D('circle', 332, 196, 9, { outline: true })
      ])
    },
    {
      name: 'Gingerbread cookies (ingredients)',
      build: L(() => [
        B('bunting', 4, 3),
        T('Gingerbread Cookies', ROUND, 200, 112, 310, 40, { bold: true }),
        T('Ingredients: Wheat flour, butter, brown\nsugar, molasses, eggs, ginger, cinnamon\nContains: Wheat, milk, eggs', CLEAN, 200, 162, 324, 58, { lineHeight: 1.1 }),
        D('branch', 200, 210, 34, { w: 316 })
      ])
    },
    {
      name: 'Merry & bright doodles',
      build: L(() => [
        B('doodle', 4, 3),
        T('Merry Christmas', DOODLE, 200, 124, 300, 46),
        T('Merry & Bright', HAND, 178, 162, 150, 28),
        D('rect', 202, 214, 3, { w: 324 }),
        D('snowman', 72, 189, 48, { outline: true }),
        D('pine', 330, 185, 58)
      ])
    },
    {
      name: 'Hot cocoa',
      build: L(() => [
        B('rounded', 5, 3),
        D('mug', 94, 126, 124),
        T('Hot Cocoa', SCRIPT, 266, 92, 210, 58, { bold: true }),
        T('Stir 3 spoons into hot milk,\ntop with marshmallows', CLEAN, 266, 154, 206, 40),
        D('sparkle', 176, 52, 18), D('sparkle', 360, 196, 14), D('star', 340, 48, 12)
      ])
    },
    {
      name: 'Special delivery (North Pole)',
      build: L(() => [
        B('postage', 6, 3),
        T('SPECIAL DELIVERY', BLOCK, 200, 60, 296, 36, { bold: true }),
        T('from the North Pole', SCRIPT, 200, 108, 262, 44, { bold: true }),
        D('reindeer', 100, 172, 66), D('gift', 200, 172, 62), D('santahat', 300, 176, 54)
      ])
    },
    {
      name: 'Do not open until Christmas',
      build: L(() => [
        B('candy', 4, 3),
        T('DO NOT OPEN', BLOCK, 200, 70, 290, 46, { bold: true, invert: true }),
        T('until Christmas Day', SCRIPT, 200, 130, 280, 40, { bold: true }),
        D('gift', 100, 180, 62), D('star', 200, 182, 30), D('gift', 300, 180, 62, { outline: true })
      ])
    },
    {
      name: 'Cookies for Santa',
      build: L(() => [
        B('scallop', 3, 3),
        D('gingerbread', 82, 122, 118),
        T('Cookies\nfor Santa', SCRIPT, 248, 104, 216, 100, { bold: true }),
        T('& carrots for the reindeer', HAND, 248, 176, 212, 26)
      ])
    },
    {
      name: 'From the kitchen of',
      build: L(() => [
        B('line', 6, 2),
        D('wreath', 82, 120, 104),
        T('From the kitchen of', SCRIPT, 256, 86, 220, 40, { bold: true }),
        T('______________________', SERIF, 256, 148, 210, 24, { fit: false, size: 22 }),
        D('branch', 256, 188, 22, { w: 200 })
      ])
    },
    {
      name: 'Noël (elegant)',
      build: L(() => [
        B('flourish', 5, 3),
        T('Noël', DISPLAY, 200, 106, 220, 96),
        D('sparkle', 104, 68, 22), D('sparkle', 300, 148, 16), D('sparkle', 316, 72, 10),
        T('peace · love · joy', SERIF, 200, 182, 220, 30, { italic: true })
      ])
    },
    {
      name: 'Warm winter wishes',
      build: L(() => [
        B('snowchain', 4, 2),
        D('snowglobe', 104, 124, 118, { outline: true }),
        T('Warm winter\nwishes', SCRIPT, 262, 118, 210, 96, { bold: true })
      ])
    },
    {
      name: 'Santa’s nice list',
      build: L(() => [
        B('double', 5, 3),
        D('santa', 84, 122, 124),
        T('NICE LIST', BLOCK, 262, 74, 196, 42, { bold: true }),
        T('Approved by Santa', HAND, 262, 124, 200, 30),
        T('Name: ____________', SERIF, 262, 172, 200, 24, { fit: false, size: 20 })
      ])
    },
    {
      name: 'Mitten tag',
      build: L(() => [
        B('hollygarland', 4, 2),
        D('mitten', 84, 120, 104),
        D('mitten', 124, 128, 92, { outline: true, rot: 12, flip: true }),
        T('Stay\ncozy!', DOODLE, 270, 120, 200, 100, { bold: true })
      ])
    }
  ];
  const blank = theme.templates.findIndex(t => t.name === 'Blank');
  theme.templates.splice(blank < 0 ? theme.templates.length : blank, 0, ...templates);
})();
