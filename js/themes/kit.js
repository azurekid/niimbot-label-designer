/*
 * Theme kit: shared drawing helpers and builders used by the Celebrations themes.
 *
 *   LD.kit.draw      – canvas helpers (heart, star, flower, bow, balloon …)
 *   LD.kit.variants  – generated decorations: a motif in a badge, a trio, with sparkles, a mirrored pair
 *   LD.kit.borders   – borders built from a theme's motifs (corners, rows, chain, garland, bunting …)
 *   LD.kit.templates – templates from one-line specs and a set of layouts (400 × 240 grid, scaled to any size)
 *   LD.kit.theme     – registers it all as a theme
 *
 * Decorations draw in viewBox units; o.outline is the user's style choice; ink = black, o.paper = white.
 */
LD.kit = (function () {
  const TAU = Math.PI * 2;

  /* ---------------- drawing helpers ---------------- */
  const d = {
    TAU,
    circle(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); },
    ellipse(ctx, x, y, rx, ry, a = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, a, 0, TAU); },
    rr(ctx, x, y, w, h, r) { LD.api.roundRect(ctx, x, y, w, h, r); },
    poly(ctx, pts, close = true) { ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); if (close) ctx.closePath(); },
    line(ctx, pts, lw) { if (lw) ctx.lineWidth = lw; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); },
    /** Solid: black fill. Outline: white fill + black line. */
    paint(ctx, o, lw = 3) { if (o.outline) d.white(ctx, o, lw); else ctx.fill(); },
    /** White fill + black line in both styles. */
    white(ctx, o, lw = 3) { ctx.fillStyle = o.paper; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = o.ink; ctx.stroke(); ctx.fillStyle = o.ink; },
    /** Black fill in both styles. */
    ink(ctx, o) { ctx.fillStyle = o.ink; ctx.fill(); },
    /** Use the colour that contrasts with paint(): white on solid, black on outline. */
    detail(ctx, o) { const c = o.outline ? o.ink : o.paper; ctx.fillStyle = c; ctx.strokeStyle = c; },
    reset(ctx, o) { ctx.fillStyle = o.ink; ctx.strokeStyle = o.ink; },
    star(ctx, cx, cy, R, r, n = 5, a0 = -Math.PI / 2) {
      ctx.beginPath();
      for (let i = 0; i < n * 2; i++) { const a = a0 + i * Math.PI / n, k = i % 2 ? r : R; ctx.lineTo(cx + Math.cos(a) * k, cy + Math.sin(a) * k); }
      ctx.closePath();
    },
    heart(ctx, x, y, s) { // centred roughly on (x, y), about 2s wide
      ctx.beginPath(); ctx.moveTo(x, y + s * 0.85);
      ctx.bezierCurveTo(x - s * 1.15, y + s * 0.1, x - s * 0.75, y - s * 0.95, x, y - s * 0.35);
      ctx.bezierCurveTo(x + s * 0.75, y - s * 0.95, x + s * 1.15, y + s * 0.1, x, y + s * 0.85);
      ctx.closePath();
    },
    leaf(ctx, x0, y0, x1, y1, w) {
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L * w, ny = (x1 - x0) / L * w;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx + nx, my + ny, x1, y1); ctx.quadraticCurveTo(mx - nx, my - ny, x0, y0); ctx.closePath();
    },
    /** Flower: n round petals around a centre. */
    flower(ctx, o, cx, cy, r, n = 5, lw = 2.4) {
      for (let i = 0; i < n; i++) {
        const a = i / n * TAU - Math.PI / 2;
        d.ellipse(ctx, cx + Math.cos(a) * r * 0.55, cy + Math.sin(a) * r * 0.55, r * 0.5, r * 0.32, a); d.paint(ctx, o, lw);
      }
      d.circle(ctx, cx, cy, r * 0.3); d.white(ctx, o, lw);
      if (!o.outline) { d.circle(ctx, cx, cy, r * 0.12); ctx.fill(); }
    },
    /** Daisy: many thin petals. */
    daisy(ctx, o, cx, cy, r, n = 12, lw = 2) {
      for (let i = 0; i < n; i++) { const a = i / n * TAU; d.ellipse(ctx, cx + Math.cos(a) * r * 0.6, cy + Math.sin(a) * r * 0.6, r * 0.42, r * 0.14, a); d.white(ctx, o, lw); }
      d.circle(ctx, cx, cy, r * 0.3); ctx.fill();
    },
    bow(ctx, o, cx, cy, s, lw = 2) {
      ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
      for (const k of [1, -1]) {
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(k * 6, -10, k * 16, -8, k * 14, 0); ctx.bezierCurveTo(k * 16, 8, k * 6, 8, 0, 0); ctx.closePath();
        d.white(ctx, o, lw / s);
        ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(k * 6, 14); ctx.lineTo(k * 9, 11); ctx.closePath(); d.white(ctx, o, lw / s);
      }
      d.circle(ctx, 0, 0, 3); ctx.fill();
      ctx.restore();
    },
    /** Balloon with knot and string; pattern: 'plain' | 'stripes' | 'dots' | 'shine'. */
    balloon(ctx, o, cx, cy, rx, ry, pattern = 'shine', string = 30) {
      ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(cx, cy + ry + 4);
      ctx.bezierCurveTo(cx - 8, cy + ry + string * 0.4, cx + 8, cy + ry + string * 0.7, cx, cy + ry + string); ctx.stroke();
      d.poly(ctx, [[cx, cy + ry - 1], [cx - 4, cy + ry + 5], [cx + 4, cy + ry + 5]]); ctx.fill();
      d.ellipse(ctx, cx, cy, rx, ry); d.paint(ctx, o, 3);
      ctx.save(); d.ellipse(ctx, cx, cy, rx - 1.5, ry - 1.5); ctx.clip(); d.detail(ctx, o);
      if (pattern === 'stripes') { ctx.lineWidth = rx * 0.22; for (let k = -2; k <= 2; k++) d.line(ctx, [[cx + k * rx * 0.55 - ry, cy - ry * 1.2], [cx + k * rx * 0.55 + ry, cy + ry * 1.2]]); }
      if (pattern === 'dots') { for (let yy = -1; yy <= 1; yy++) for (let xx = -1; xx <= 1; xx++) { d.circle(ctx, cx + xx * rx * 0.55 + (yy % 2 ? rx * 0.27 : 0), cy + yy * ry * 0.55, rx * 0.11); ctx.fill(); } }
      ctx.restore(); d.reset(ctx, o);
      if (pattern === 'shine' || pattern === 'plain') { ctx.lineWidth = 2.4; d.detail(ctx, o); ctx.beginPath(); ctx.arc(cx, cy, Math.min(rx, ry) * 0.7, Math.PI * 1.1, Math.PI * 1.4); ctx.stroke(); d.reset(ctx, o); }
    },
    /** Text drawn inside a decoration (used for number candles, candy hearts …). */
    text(ctx, s, x, y, size, { font = 'Arial Rounded MT Bold, Arial Black, Arial, sans-serif', bold = true, color } = {}) {
      ctx.save(); if (color) ctx.fillStyle = color;
      ctx.font = `${bold ? 'bold ' : ''}${size}px ${font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(s, x, y); ctx.restore();
    },
    /** Sparkle (4-point star). */
    sparkle(ctx, x, y, r) { d.star(ctx, x, y, r, r * 0.28, 4); ctx.fill(); },
    /** A 2.6s-wide egg shape centred at (cx, cy). */
    egg(ctx, cx, cy, rx, ry) {
      ctx.beginPath(); ctx.moveTo(cx, cy - ry);
      ctx.bezierCurveTo(cx + rx * 0.95, cy - ry, cx + rx * 1.05, cy + ry * 0.2, cx + rx, cy + ry * 0.35);
      ctx.bezierCurveTo(cx + rx * 0.9, cy + ry, cx - rx * 0.9, cy + ry, cx - rx, cy + ry * 0.35);
      ctx.bezierCurveTo(cx - rx * 1.05, cy + ry * 0.2, cx - rx * 0.95, cy - ry, cx, cy - ry); ctx.closePath();
    },
    deco(ctx, key, x, y, h, opt = {}) { LD.api.deco(ctx, key, x, y, h, opt); },
    /** Height that makes decoration `key` fit a w × h box. */
    fitH(key, w, h) { const dd = LD.findDecoration(key); if (!dd) return h; const [vw, vh] = dd.viewBox; return Math.min(h, w * vh / vw); }
  };

  /* ---------------- generated variants ---------------- */
  const VARIANTS = {
    badge: (key, name) => ({
      name: name + ' badge', viewBox: [100, 100],
      draw(ctx, o) {
        d.circle(ctx, 50, 50, 46); d.white(ctx, o, 3);
        d.circle(ctx, 50, 50, 40); ctx.setLineDash([3, 3]); ctx.lineWidth = 1.6; ctx.stroke(); ctx.setLineDash([]);
        d.deco(ctx, key, 50, 50, d.fitH(key, 54, 54), { outline: o.outline });
      }
    }),
    trio: (key, name) => ({
      name: name + ' trio', viewBox: [130, 84],
      draw(ctx, o) {
        const h1 = d.fitH(key, 40, 46), h2 = d.fitH(key, 54, 66);
        d.deco(ctx, key, 28, 52, h1, { outline: !o.outline, rot: -14 });
        d.deco(ctx, key, 102, 52, h1, { outline: !o.outline, rot: 14, flip: true });
        d.deco(ctx, key, 65, 42, h2, { outline: o.outline });
      }
    }),
    spark: (key, name) => ({
      name: name + ' & sparkles', viewBox: [100, 100],
      draw(ctx, o) {
        d.deco(ctx, key, 50, 56, d.fitH(key, 70, 70), { outline: o.outline });
        d.sparkle(ctx, 14, 18, 10); d.sparkle(ctx, 88, 28, 7); d.sparkle(ctx, 86, 88, 9); d.sparkle(ctx, 22, 90, 5);
      }
    }),
    pair: (key, name) => ({
      name: name + ' pair', viewBox: [120, 80],
      draw(ctx, o) {
        const h = d.fitH(key, 56, 74);
        d.deco(ctx, key, 34, 42, h, { outline: o.outline, rot: -8 });
        d.deco(ctx, key, 86, 42, h, { outline: !o.outline, rot: 8, flip: true });
      }
    })
  };
  /**
   * Adds generated variants of `keys` to `decos` until it holds `target` decorations.
   * Cycles badge → trio → sparkles → pair over the keys.
   */
  function variants(decos, keys, target) {
    const kinds = Object.keys(VARIANTS);
    for (let k = 0; Object.keys(decos).length < target && k < kinds.length * keys.length; k++) {
      const kind = kinds[Math.floor(k / keys.length)], key = keys[k % keys.length];
      if (!decos[key]) continue;
      decos[`${key}_${kind}`] = VARIANTS[kind](key, decos[key].name);
    }
    return decos;
  }

  /* ---------------- borders built from motifs ---------------- */
  const motif = (api, ctx, key, x, y, h, opt = {}) => api.deco(ctx, key, x, y, Math.min(h, d.fitH(key, h * 1.4, h)), opt);
  const STYLES = {
    corners: (m) => (ctx, W, H, el, api) => {
      const s = Math.min(W, H) * 0.32, g = el.margin + s * 0.42;
      if (m.frame !== false) { ctx.lineWidth = Math.max(1.5, el.thickness * 0.6); ctx.strokeRect(el.margin + 3, el.margin + 3, W - 2 * el.margin - 6, H - 2 * el.margin - 6); }
      [[g, g, -20, false], [W - g, g, 20, true], [g, H - g, 20, false], [W - g, H - g, -20, true]].forEach(([x, y, r, f], i) => {
        if (m.frame !== false) { ctx.fillStyle = '#fff'; ctx.fillRect(x - s * 0.42, y - s * 0.42, s * 0.84, s * 0.84); ctx.fillStyle = '#000'; }
        motif(api, ctx, m.keys[i % m.keys.length], x, y, s * 0.78, { rot: r, flip: f, outline: !!m.outline });
      });
    },
    rows: (m) => (ctx, W, H, el, api) => {
      const s = H * 0.14, n = Math.max(4, Math.round((W - 2 * el.margin) / (s * 1.5)));
      for (const y of [el.margin + s * 0.6, H - el.margin - s * 0.6]) for (let i = 0; i < n; i++) {
        const x = el.margin + (i + 0.5) * (W - 2 * el.margin) / n;
        motif(api, ctx, m.keys[i % m.keys.length], x, y, s, { outline: m.outline ? true : (i % 2 === 1 && m.alt), rot: m.tilt ? (i % 2 ? 10 : -10) : 0 });
      }
    },
    chain: (m) => (ctx, W, H, el, api) => {
      const s = Math.min(W, H) * 0.1, i0 = el.margin + s * 0.6;
      const pts = [];
      const nx = Math.max(3, Math.round((W - 2 * i0) / (s * 1.35))), ny = Math.max(2, Math.round((H - 2 * i0) / (s * 1.35)));
      for (let i = 0; i <= nx; i++) { const x = i0 + i * (W - 2 * i0) / nx; pts.push([x, i0], [x, H - i0]); }
      for (let j = 1; j < ny; j++) { const y = i0 + j * (H - 2 * i0) / ny; pts.push([i0, y], [W - i0, y]); }
      pts.forEach(([x, y], i) => motif(api, ctx, m.keys[(Math.floor(i / 2) + i) % m.keys.length], x, y, s, { outline: !!m.outline }));
    },
    garland: (m) => (ctx, W, H, el, api) => {
      const x0 = el.margin + W * 0.04, x1 = W - el.margin - W * 0.04, y0 = el.margin + H * 0.05, sag = H * 0.07, n = m.count || 7;
      const P = (t) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * W / 2 + t * t * x1, y0 + 2 * u * t * sag * 2]; };
      ctx.lineWidth = Math.max(1.8, el.thickness * 0.7);
      ctx.beginPath(); for (let t = 0; t <= 1.0001; t += 0.02) { const [x, y] = P(t); t ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      const s = H * 0.16;
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n, [x, y] = P(t), drop = (i % 2 ? 0.25 : 0.1) * s;
        ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + drop); ctx.stroke();
        motif(api, ctx, m.keys[i % m.keys.length], x, y + drop + s * 0.5, s, { outline: m.outline ? true : i % 2 === 1 });
      }
    },
    scatter: (m) => (ctx, W, H, el, api) => {
      // fixed pseudo-random spots around the edge, never in the middle
      const spots = [[0.07, 0.15, 1], [0.2, 0.08, 0.6], [0.36, 0.1, 0.45], [0.64, 0.09, 0.5], [0.82, 0.1, 0.7], [0.93, 0.22, 0.9],
        [0.94, 0.55, 0.5], [0.91, 0.86, 1], [0.74, 0.92, 0.55], [0.5, 0.93, 0.4], [0.27, 0.91, 0.6], [0.08, 0.82, 0.85], [0.06, 0.5, 0.5]];
      const s = Math.min(W, H) * 0.2;
      spots.forEach(([fx, fy, k], i) => motif(api, ctx, m.keys[i % m.keys.length], el.margin + fx * (W - 2 * el.margin), el.margin + fy * (H - 2 * el.margin), s * k,
        { rot: (i * 37 % 50) - 25, outline: m.outline ? true : i % 3 === 1 }));
    },
    framed: (m) => (ctx, W, H, el, api) => {
      const t = Math.max(2, el.thickness), mm = el.margin, s = Math.min(W, H) * 0.15;
      ctx.lineWidth = t; ctx.strokeRect(mm + t / 2, mm + t / 2, W - 2 * mm - t, H - 2 * mm - t);
      ctx.lineWidth = Math.max(1, t * 0.4); ctx.strokeRect(mm + t + 3, mm + t + 3, W - 2 * (mm + t + 3), H - 2 * (mm + t + 3));
      const c = [[W / 2, mm + t / 2], [W / 2, H - mm - t / 2]];
      if (m.sides) c.push([mm + t / 2, H / 2], [W - mm - t / 2, H / 2]);
      c.forEach(([x, y], i) => {
        const h = s, w = h * 1.6;
        ctx.fillStyle = '#fff'; ctx.fillRect(x - w / 2, y - h / 2, w, h); ctx.fillStyle = '#000';
        motif(api, ctx, m.keys[i % m.keys.length], x, y, h * 0.95, { outline: !!m.outline });
      });
    },
    bunting: (m) => (ctx, W, H, el, api) => {
      const x0 = el.margin + 2, x1 = W - el.margin - 2, y0 = el.margin + 3, n = m.count || 9, sag = H * 0.06, fh = H * 0.17;
      const P = (t) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * W / 2 + t * t * x1, y0 + 2 * u * t * sag * 2]; };
      ctx.lineWidth = 2; ctx.beginPath(); for (let t = 0; t <= 1.0001; t += 0.02) { const [x, y] = P(t); t ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      for (let i = 0; i < n; i++) {
        const ta = i / n + 0.01, tb = (i + 1) / n - 0.01, [ax, ay] = P(ta), [bx, by] = P(tb), mx = (ax + bx) / 2, my = (ay + by) / 2;
        ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.lineTo(mx, my + fh); ctx.closePath();
        const style = i % 3;
        if (style === 0) ctx.fill();
        else { ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#000'; }
        if (style === 2) { ctx.save(); ctx.clip(); for (let k = -3; k < 6; k++) { ctx.fillRect(ax - 4 + k * 7, ay - 2, 3, fh + 4); } ctx.restore(); }
        if (style === 1 && m.keys && m.keys.length) motif(api, ctx, m.keys[(i >> 1) % m.keys.length], mx, my + fh * 0.36, fh * 0.42, {});
        if (m.letters) { const ch = m.letters[i]; if (ch && ch !== ' ') { ctx.save(); ctx.fillStyle = style === 0 ? '#fff' : '#000'; ctx.font = `bold ${fh * 0.42}px Arial Black, Arial, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(ch, mx, my + fh * 0.36); ctx.restore(); } }
      }
      if (m.bottom) for (let i = 0; i < n; i++) {
        const x = el.margin + (i + 0.5) * (W - 2 * el.margin) / n, y = H - el.margin - H * 0.06;
        motif(api, ctx, m.bottom[i % m.bottom.length], x, y, H * 0.09, { outline: i % 2 === 1 });
      }
    },
    topbottom: (m) => (ctx, W, H, el, api) => {
      // repeat the motif along the top and the bottom edge (the bottom one turned round)
      const band = (key, top) => {
        const dd = LD.findDecoration(key); if (!dd) return;
        const [vw, vh] = dd.viewBox, avail = W - 2 * el.margin - 4, maxH = H * (m.height || 0.2);
        const n = vw / vh >= 3 ? 1 : Math.max(1, Math.round(avail / (maxH * vw / vh))), w = n === 1 ? Math.min(avail, maxH * vw / vh) : avail / n, h = Math.min(maxH, w * vh / vw);
        for (let i = 0; i < n; i++) {
          const x = n === 1 ? W / 2 : el.margin + 2 + (i + 0.5) * w, y = top ? el.margin + h / 2 + 2 : H - el.margin - h / 2 - 2;
          api.deco(ctx, key, x, y, h, { rot: top || m.keys[1] || m.upright ? 0 : 180 });
        }
      };
      band(m.keys[0], true); band(m.keys[1] || m.keys[0], false);
    },
    dashframe: (m) => (ctx, W, H, el, api) => {
      const mm = el.margin, t = Math.max(1.6, el.thickness * 0.7), s = Math.min(W, H) * 0.24;
      ctx.lineWidth = t; ctx.setLineDash([t * 3, t * 2.4]); LD.api.roundRect(ctx, mm + t, mm + t, W - 2 * (mm + t), H - 2 * (mm + t), 10); ctx.stroke(); ctx.setLineDash([]);
      [[mm + s * 0.55, mm + s * 0.55], [W - mm - s * 0.55, H - mm - s * 0.55]].forEach(([x, y], i) => {
        ctx.fillStyle = '#fff'; d.circle(ctx, x, y, s * 0.6); ctx.fill(); ctx.fillStyle = '#000';
        motif(api, ctx, m.keys[i % m.keys.length], x, y, s, { rot: i ? 15 : -15, outline: !!m.outline });
      });
    }
  };
  /** borders({ key: [name, style, { keys: [...], …options }] }) or { key: [name, drawFunction] } */
  // Room each style takes at the label edges (fractions of height; x = each side, of width).
  const INSET = { corners: { x: 0.07 }, dashframe: { x: 0.05 }, garland: { t: 0.3 }, bunting: { t: 0.27 }, topbottom: { t: 0.19, b: 0.19 }, rows: { t: 0.16, b: 0.16 }, scatter: { t: 0.1, b: 0.1, x: 0.08 }, chain: { t: 0.13, b: 0.13, x: 0.07 } };
  function borders(specs) {
    const out = {};
    for (const [key, [name, style, m = {}, inset]] of Object.entries(specs)) {
      const ins = Object.assign({ t: 0, b: 0, x: 0 }, typeof style === 'string' ? INSET[style] : null, m.bottom ? { b: 0.12 } : null, style === 'framed' ? { t: 0.08, b: 0.08, x: m.sides ? 0.08 : 0 } : null, m.height ? { t: m.height + 0.03, b: m.height + 0.03 } : null, inset);
      out[key] = { name, inset: ins, draw: typeof style === 'function' ? style : STYLES[style](m) };
    }
    return out;
  }

  /* ---------------- templates ---------------- */
  const FONTS = {
    F: 'Baskerville|Georgia|Times New Roman|serif',            // serif
    H: 'Bradley Hand|Segoe Print|Comic Sans MS|cursive',       // handwriting
    R: 'Arial Rounded MT Bold|Nunito|Verdana|sans-serif',      // rounded bold
    C: 'Avenir Next|Segoe UI|Helvetica Neue|Arial|sans-serif', // clean
    D: 'Noteworthy|Chalkboard SE|Segoe Print|Comic Sans MS|cursive', // doodle
    S: 'Snell Roundhand|Apple Chancery|Segoe Script|cursive',  // script
    P: 'Didot|Bodoni 72|Georgia|serif',                        // elegant display
    B: 'Futura|Arial Black|Impact|sans-serif',                 // bold block
    K: 'Chalkduster|Segoe Print|Comic Sans MS|cursive',        // chalk
    M: 'Marker Felt|Segoe Print|Comic Sans MS|cursive'         // marker
  };
  const BOLD = { S: true, R: true, B: true };
  const SUBFONT = { S: 'F', P: 'F', F: 'H', H: 'C', R: 'H', C: 'H', D: 'C', B: 'C', K: 'C', M: 'C' };
  const T = (text, f, cx, cy, w, h, o = {}) => Object.assign({ type: 'text', text, font: FONTS[f] || f, size: Math.round(h * 0.8), bold: !!BOLD[f], italic: f === 'F' && o.sub, align: 'center', fit: true, invert: false, lineHeight: 1.08, cx, cy, w, h, rot: 0 }, o, { sub: undefined });
  const D = (key, cx, cy, w, h, o = {}) => {
    const dd = LD.findDecoration(key); if (!dd) { console.warn('Unknown decoration', key); return null; }
    const [vw, vh] = dd.viewBox, hh = Math.min(h, w * vh / vw);
    return Object.assign({ type: 'deco', key, cx, cy, h: hh, w: hh * vw / vh, rot: 0, outline: false, flip: false }, o);
  };
  const B = (key, margin = 5, thickness = 3) => key ? ({ type: 'border', key, margin, thickness, cx: 0, cy: 0, w: 0, h: 0, rot: 0 }) : null;
  const lines = (n) => n.split('\n').length;

  /* Each layout gets a spec { t: title, s: subtitle, f: font letter, d: [decoration keys], o: outline first deco, x: extra line } */
  const LAYOUTS = {
    left: (p) => [D(p.d[0], 92, 122, 140, 160, { outline: !!p.o }), T(p.t, p.f, 272, p.s ? 102 : 120, 196, lines(p.t) > 1 ? 104 : 70), p.s && T(p.s, SUBFONT[p.f], 272, 178, 190, 26, { sub: true })],
    right: (p) => [D(p.d[0], 308, 122, 140, 160, { outline: !!p.o, flip: true }), T(p.t, p.f, 128, p.s ? 102 : 120, 196, lines(p.t) > 1 ? 104 : 70), p.s && T(p.s, SUBFONT[p.f], 128, 178, 190, 26, { sub: true })],
    center: (p) => [D(p.d[0], 200, 66, 170, 82, { outline: !!p.o }), T(p.t, p.f, 200, 144, 330, 56), p.s && T(p.s, SUBFONT[p.f], 200, 192, 280, 24, { sub: true })],
    flank: (p) => [D(p.d[0], 66, 122, 100, 140, { outline: !!p.o }), D(p.d[1] || p.d[0], 334, 122, 100, 140, { flip: !p.d[1], outline: p.d[1] ? !!p.o : !p.o }),
      T(p.t, p.f, 200, p.s ? 108 : 122, 180, lines(p.t) > 1 ? 104 : 72), p.s && T(p.s, SUBFONT[p.f], 200, 182, 180, 24, { sub: true })],
    banner: (p) => [T(p.t, p.f === 'S' ? 'B' : p.f, 200, 70, 320, 50, { invert: true, bold: true }), p.s && T(p.s, 'S', 200, 124, 280, 34, { bold: true }),
      ...p.d.slice(0, 3).map((k, i, a) => D(k, 200 + (i - (a.length - 1) / 2) * 92, 184, 80, 58, { outline: i === 1 }))],
    row: (p) => [T(p.t, p.f, 200, 64, 330, 58), p.s && T(p.s, SUBFONT[p.f], 200, 112, 280, 24, { sub: true }),
      ...p.d.slice(0, 4).map((k, i, a) => D(k, 200 + (i - (a.length - 1) / 2) * 80, 176, 72, 66, { outline: i % 2 === 1 }))],
    big: (p) => [T(p.t, p.f, 200, p.s ? 106 : 120, 320, lines(p.t) > 1 ? 130 : 84), p.s && T(p.s, SUBFONT[p.f], 200, 184, 250, 26, { sub: true }),
      D(p.d[0], 64, 52, 54, 46, { rot: -12 }), D(p.d[1] || p.d[0], 336, 190, 54, 46, { rot: 12, outline: true })],
    tag: (p) => [D(p.d[0], 84, 122, 120, 140, { outline: !!p.o }), T(p.t, p.f, 270, 56, 210, 40),
      T('To: ______________', 'C', 270, 118, 210, 28, { fit: false, size: 22, align: 'left' }), T('From: ____________', 'C', 270, 164, 210, 28, { fit: false, size: 22, align: 'left' })],
    name: (p) => [D(p.d[0], 200, 60, 150, 70, { outline: !!p.o }), T(p.t, p.f, 200, 128, 320, 46), T(p.x || '________________', 'F', 200, 184, 260, 30, { fit: false, size: 24 })],
    ribbon: (p) => [D(p.d[0], 200, 42, 384, 72), T(p.t, p.f, 200, 126, 320, 58), p.s && T(p.s, SUBFONT[p.f], 200, 176, 260, 26, { sub: true }), p.d[1] && D(p.d[1], 200, 212, 260, 26)],
    jar: (p) => [T(p.t, p.f === 'S' ? 'F' : p.f, 200, 56, 320, 44, { invert: true, bold: true }), p.s && T(p.s, 'S', 200, 104, 290, 34, { bold: true }),
      T(p.x || 'Made on: ____________', 'C', 200, 152, 260, 24), D(p.d[0], 200, 198, 120, 52)],
    duo: (p) => [D(p.d[0], 62, 122, 76, 140, { outline: !!p.o, rot: -6 }), D(p.d[1] || p.d[0], 136, 122, 76, 140, { outline: p.d[1] ? !!p.o : !p.o, rot: 6 }),
      T(p.t, p.f, 284, p.s ? 104 : 120, 196, lines(p.t) > 1 ? 104 : 70), p.s && T(p.s, SUBFONT[p.f], 284, 178, 186, 26, { sub: true })]
  };
  /**
   * templates([[name, layout, border, font, title, subtitle, [decos], {extra}], …])
   * Border '' = no border. Layout names: see LAYOUTS.
   */
  function templates(specs) {
    return specs.map(([name, layout, border, f, t, s, decos, extra = {}]) => ({
      name,
      build: ({ widthPx: W, heightPx: H }) => {
        const p = Object.assign({ t, s, f, d: decos }, extra);
        const els = [B(border, extra.margin, extra.thickness), ...LAYOUTS[layout](p)].filter(Boolean);
        // keep the content clear of borders that fill the edges (garlands, rows …)
        const bo = border && LD.findBorder(border), ins = (bo && bo.inset) || { t: 0, b: 0, x: 0 };
        const fy = 1 - ins.t - ins.b, fx = 1 - 2 * ins.x, fk = Math.min(fx, fy);
        const sx = W / 400, sy = H / 240, k = Math.min(sx, sy);
        return els.map(e => {
          if (e.type === 'border') return e;
          const cx = 200 + (e.cx - 200) * fx, cy = 240 * ins.t + e.cy * fy;
          return Object.assign(e, { cx: cx * sx, cy: cy * sy, w: e.w * fk * k, h: e.h * fk * k, size: e.size ? e.size * fk * k : e.size });
        });
      }
    })).concat([{ name: 'Blank', build: () => [] }]);
  }

  function theme(def) {
    LD.registerTheme(Object.assign({ category: 'Celebrations' }, def));
  }

  return { draw: d, variants, borders, templates, theme, FONTS, LAYOUTS: Object.keys(LAYOUTS) };
})();
