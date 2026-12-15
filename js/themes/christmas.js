/*
 * Christmas theme. Copy this file to make a new theme (see README.md).
 * Decorations are drawn with plain canvas calls inside a fixed viewBox, so they stay
 * crisp at any size and print cleanly in black & white.
 */
(function () {
  const TAU = Math.PI * 2;

  function circle(ctx, x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); }

  function starPath(ctx, cx, cy, R, r, n = 5) {
    ctx.beginPath();
    for (let i = 0; i < n * 2; i++) {
      const a = -Math.PI / 2 + i * Math.PI / n, rad = i % 2 ? r : R;
      ctx[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
    }
    ctx.closePath();
  }

  /** Solid: fill black. Outline: white fill, black stroke. */
  function paint(ctx, o, lw = 4) {
    if (o.outline) { ctx.fillStyle = o.paper; ctx.fill(); ctx.lineWidth = lw; ctx.stroke(); ctx.fillStyle = o.ink; }
    else ctx.fill();
  }

  function hollyLeaf(ctx, L, W) {
    const up = [[L * 0.25, -W * 0.55], [L * 0.55, -W * 0.6], [L * 0.82, -W * 0.42]];
    ctx.beginPath(); ctx.moveTo(0, 0);
    let prev = [0, 0];
    for (const s of up) { ctx.quadraticCurveTo((prev[0] + s[0]) / 2, (prev[1] + s[1]) / 2 + W * 0.25, s[0], s[1]); prev = s; }
    ctx.quadraticCurveTo((prev[0] + L) / 2, prev[1] / 2 + W * 0.2, L, 0);
    prev = [L, 0];
    for (const s of up.slice().reverse().map(([x, y]) => [x, -y])) {
      ctx.quadraticCurveTo((prev[0] + s[0]) / 2, (prev[1] + s[1]) / 2 - W * 0.25, s[0], s[1]); prev = s;
    }
    ctx.quadraticCurveTo(prev[0] / 2, prev[1] / 2 - W * 0.25, 0, 0);
    ctx.closePath();
  }

  const decorations = {
    snowflake: {
      name: 'Snowflake', viewBox: [100, 100],
      draw(ctx, o) {
        ctx.translate(50, 50);
        ctx.lineWidth = o.outline ? 4 : 7;
        for (let i = 0; i < 6; i++) {
          ctx.save(); ctx.rotate(i * Math.PI / 3);
          ctx.beginPath();
          ctx.moveTo(0, 0); ctx.lineTo(0, -45);
          ctx.moveTo(0, -20); ctx.lineTo(-12, -32); ctx.moveTo(0, -20); ctx.lineTo(12, -32);
          ctx.moveTo(0, -33); ctx.lineTo(-8, -41); ctx.moveTo(0, -33); ctx.lineTo(8, -41);
          ctx.stroke(); ctx.restore();
        }
      }
    },
    crystal: {
      name: 'Ice crystal', viewBox: [100, 100],
      draw(ctx, o) {
        ctx.translate(50, 50);
        ctx.lineWidth = o.outline ? 3.5 : 6;
        for (let i = 0; i < 6; i++) {
          ctx.save(); ctx.rotate(i * Math.PI / 3);
          ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, -28);
          ctx.moveTo(-7, -14); ctx.lineTo(0, -20); ctx.lineTo(7, -14); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, -27); ctx.lineTo(7, -37); ctx.lineTo(0, -47); ctx.lineTo(-7, -37); ctx.closePath();
          paint(ctx, o, 3.5);
          ctx.restore();
        }
        circle(ctx, 0, 0, 10); paint(ctx, o, 3.5);
      }
    },
    star: {
      name: 'Star', viewBox: [100, 100],
      draw(ctx, o) { starPath(ctx, 50, 53, 48, 19); paint(ctx, o, 5); }
    },
    sparkle: {
      name: 'Sparkle', viewBox: [100, 100],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(50, 2);
        ctx.quadraticCurveTo(56, 44, 98, 50); ctx.quadraticCurveTo(56, 56, 50, 98);
        ctx.quadraticCurveTo(44, 56, 2, 50); ctx.quadraticCurveTo(44, 44, 50, 2);
        ctx.closePath(); paint(ctx, o, 4);
      }
    },
    tree: {
      name: 'Christmas tree', viewBox: [80, 100],
      draw(ctx, o) {
        const tiers = [[48, 76, 4, 86, 79], [28, 68, 12, 62, 55], [13, 61, 19, 40, 35]];
        ctx.fillRect(34, 84, 12, 14);
        for (const [top, xr, xl, yb, yc] of tiers) {
          ctx.beginPath(); ctx.moveTo(40, top); ctx.lineTo(xr, yb);
          ctx.quadraticCurveTo(40, yc, xl, yb); ctx.closePath();
          paint(ctx, o, 3.5);
        }
        ctx.fillStyle = o.outline ? o.ink : o.paper;
        for (const [x, y] of [[34, 33], [47, 50], [29, 56], [53, 74], [24, 79], [40, 67], [60, 60]]) { circle(ctx, x, y, 3.2); ctx.fill(); }
        ctx.fillStyle = o.ink; ctx.strokeStyle = o.paper; ctx.lineWidth = 2.5;
        starPath(ctx, 40, 11, 10, 4); ctx.stroke(); ctx.fill();
      }
    },
    holly: {
      name: 'Holly', viewBox: [100, 70],
      draw(ctx, o) {
        for (const [x, a] of [[54, -0.35], [46, Math.PI + 0.35]]) {
          ctx.save(); ctx.translate(x, 42); ctx.rotate(a);
          hollyLeaf(ctx, 44, 28); paint(ctx, o, 3);
          ctx.strokeStyle = o.outline ? o.ink : o.paper; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(38, 0); ctx.stroke();
          ctx.restore();
        }
        ctx.strokeStyle = o.ink;
        for (const [x, y] of [[43, 45], [57, 45], [50, 34]]) {
          ctx.fillStyle = o.paper; circle(ctx, x, y, 10); ctx.fill();
          ctx.fillStyle = o.ink; circle(ctx, x, y, 8); ctx.fill();
          ctx.fillStyle = o.paper; circle(ctx, x - 3, y - 3, 2); ctx.fill();
        }
      }
    },
    bell: {
      name: 'Bell', viewBox: [90, 100],
      draw(ctx, o) {
        ctx.lineWidth = 4; circle(ctx, 45, 9, 6); ctx.stroke();
        circle(ctx, 45, 86, 8); ctx.fill();
        ctx.beginPath(); ctx.moveTo(45, 14);
        ctx.bezierCurveTo(22, 14, 18, 36, 18, 56); ctx.quadraticCurveTo(18, 72, 6, 80);
        ctx.lineTo(84, 80); ctx.quadraticCurveTo(72, 72, 72, 56);
        ctx.bezierCurveTo(72, 36, 68, 14, 45, 14); ctx.closePath();
        paint(ctx, o, 4);
        ctx.strokeStyle = o.outline ? o.ink : o.paper; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(19, 66); ctx.quadraticCurveTo(45, 72, 71, 66); ctx.stroke();
      }
    },
    candycane: {
      name: 'Candy cane', viewBox: [60, 100],
      draw(ctx, o) {
        const path = () => { ctx.beginPath(); ctx.moveTo(38, 92); ctx.lineTo(38, 32); ctx.arc(24, 32, 14, 0, Math.PI, true); ctx.lineTo(10, 42); };
        ctx.lineCap = 'round';
        path(); ctx.lineWidth = 15; ctx.strokeStyle = o.ink; ctx.stroke();
        path(); ctx.lineWidth = 10; ctx.strokeStyle = o.paper; ctx.stroke();
        path(); ctx.lineCap = 'butt'; ctx.setLineDash(o.outline ? [5, 9] : [9, 5]); ctx.strokeStyle = o.ink; ctx.stroke();
      }
    },
    gift: {
      name: 'Gift', viewBox: [100, 100],
      draw(ctx, o) {
        ctx.lineWidth = 4;
        for (const a of [-0.45, 0.45]) {
          ctx.save(); ctx.translate(50 + Math.sign(a) * 15, 18); ctx.rotate(a);
          ctx.beginPath(); ctx.ellipse(0, 0, 15, 9, 0, 0, TAU); paint(ctx, o, 4); ctx.restore();
        }
        ctx.beginPath(); ctx.rect(12, 40, 76, 56); paint(ctx, o, 4);
        ctx.beginPath(); ctx.rect(6, 28, 88, 14); paint(ctx, o, 4);
        if (o.outline) { ctx.beginPath(); ctx.rect(44, 28, 12, 68); ctx.stroke(); }
        else { ctx.fillStyle = o.paper; ctx.fillRect(44, 28, 12, 68); ctx.fillRect(6, 33, 88, 4); ctx.fillStyle = o.ink; }
        circle(ctx, 50, 24, 7); ctx.fill();
      }
    },
    ornament: {
      name: 'Bauble', viewBox: [80, 100],
      draw(ctx, o) {
        ctx.lineWidth = 3; circle(ctx, 40, 7, 5); ctx.stroke();
        ctx.fillRect(31, 11, 18, 11);
        circle(ctx, 40, 60, 37); paint(ctx, o, 4);
        ctx.save(); circle(ctx, 40, 60, 35); ctx.clip();
        ctx.strokeStyle = o.outline ? o.ink : o.paper; ctx.fillStyle = ctx.strokeStyle; ctx.lineWidth = 3.5;
        ctx.beginPath();
        for (let x = 0, i = 0; x <= 80; x += 8, i++) ctx[i ? 'lineTo' : 'moveTo'](x, i % 2 ? 44 : 52);
        ctx.stroke();
        for (let x = 8; x < 80; x += 12) { circle(ctx, x, 68, 3.5); ctx.fill(); }
        ctx.beginPath(); ctx.moveTo(0, 80); ctx.lineTo(80, 80); ctx.stroke();
        ctx.restore();
      }
    },
    snowman: {
      name: 'Snowman', viewBox: [80, 100],
      draw(ctx, o) {
        const lw = o.outline ? 3 : 4.5;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(25, 50); ctx.lineTo(6, 36); ctx.moveTo(55, 50); ctx.lineTo(74, 36); ctx.stroke();
        ctx.fillStyle = o.paper; ctx.lineWidth = lw;
        for (const [y, r] of [[79, 19], [52, 15], [27, 12]]) { circle(ctx, 40, y, r); ctx.fill(); ctx.stroke(); }
        ctx.fillStyle = o.ink;
        ctx.fillRect(30, 1, 20, 13); ctx.fillRect(23, 12, 34, 4);
        for (const [x, y, r] of [[35, 24, 2.2], [45, 24, 2.2], [40, 46, 2.5], [40, 55, 2.5], [40, 76, 2.5]]) { circle(ctx, x, y, r); ctx.fill(); }
        ctx.beginPath(); ctx.moveTo(40, 28); ctx.lineTo(53, 30); ctx.lineTo(40, 32); ctx.closePath(); ctx.fill();
        if (!o.outline) { ctx.fillRect(27, 36, 26, 5); ctx.fillRect(45, 36, 6, 14); } // scarf
      }
    },
    stocking: {
      name: 'Stocking', viewBox: [70, 100],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(20, 14); ctx.lineTo(48, 14); ctx.lineTo(48, 58);
        ctx.quadraticCurveTo(48, 66, 58, 70); ctx.quadraticCurveTo(70, 78, 66, 88);
        ctx.quadraticCurveTo(62, 98, 48, 96); ctx.lineTo(30, 92);
        ctx.quadraticCurveTo(12, 88, 16, 72); ctx.lineTo(20, 62); ctx.closePath();
        paint(ctx, o, 4);
        ctx.strokeStyle = o.ink; ctx.lineWidth = 3.5; ctx.fillStyle = o.paper;
        LD.api.roundRect(ctx, 15, 3, 38, 16, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = o.ink;
      }
    },
    santahat: {
      name: 'Santa hat', viewBox: [100, 80],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(12, 62);
        ctx.quadraticCurveTo(28, 10, 60, 10); ctx.quadraticCurveTo(84, 12, 88, 40);
        ctx.lineTo(80, 42); ctx.quadraticCurveTo(72, 26, 60, 28);
        ctx.quadraticCurveTo(66, 40, 80, 62); ctx.closePath();
        paint(ctx, o, 4);
        ctx.lineWidth = 3.5; ctx.fillStyle = o.paper;
        LD.api.roundRect(ctx, 4, 58, 82, 18, 8); ctx.fill(); ctx.stroke();
        circle(ctx, 86, 46, 9); ctx.fill(); ctx.stroke();
        ctx.fillStyle = o.ink;
      }
    },
    gingerbread: {
      name: 'Gingerbread', viewBox: [80, 100],
      draw(ctx, o) {
        const body = (extra, style) => {
          ctx.strokeStyle = style; ctx.fillStyle = style; ctx.lineCap = 'round';
          ctx.lineWidth = 16 + extra; ctx.beginPath(); ctx.moveTo(12, 44); ctx.lineTo(68, 44); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(40, 64); ctx.lineTo(22, 90); ctx.moveTo(40, 64); ctx.lineTo(58, 90); ctx.stroke();
          ctx.lineWidth = 28 + extra; ctx.beginPath(); ctx.moveTo(40, 40); ctx.lineTo(40, 62); ctx.stroke();
          circle(ctx, 40, 18, 15 + extra / 2); ctx.fill();
        };
        if (o.outline) { body(7, o.ink); body(0, o.paper); ctx.fillStyle = o.ink; }
        else { body(0, o.ink); ctx.fillStyle = o.paper; }
        for (const [x, y, r] of [[35, 15, 2.5], [45, 15, 2.5], [40, 44, 2.8], [40, 54, 2.8]]) { circle(ctx, x, y, r); ctx.fill(); }
        ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(40, 19, 6, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
        for (const x of [16, 64]) { ctx.beginPath(); ctx.moveTo(x, 39); ctx.lineTo(x, 49); ctx.stroke(); }
      }
    },
    reindeer: {
      name: 'Antlers', viewBox: [100, 90],
      draw(ctx, o) {
        ctx.lineWidth = 6; ctx.lineCap = 'round';
        for (const s of [-1, 1]) {
          ctx.save(); ctx.translate(50, 0); ctx.scale(s, 1);
          ctx.beginPath();
          ctx.moveTo(12, 52); ctx.quadraticCurveTo(22, 30, 38, 6);
          ctx.moveTo(22, 32); ctx.lineTo(10, 14);
          ctx.moveTo(30, 20); ctx.lineTo(44, 18);
          ctx.stroke(); ctx.restore();
        }
        ctx.beginPath(); ctx.ellipse(50, 66, 20, 22, 0, 0, TAU); paint(ctx, o, 4);
        ctx.fillStyle = o.outline ? o.ink : o.paper;
        circle(ctx, 43, 60, 2.8); ctx.fill(); circle(ctx, 57, 60, 2.8); ctx.fill();
        ctx.fillStyle = o.ink; ctx.strokeStyle = o.paper; ctx.lineWidth = 2.5;
        circle(ctx, 50, 82, 7); ctx.fill(); ctx.stroke();
      }
    },
    wreath: {
      name: 'Wreath', viewBox: [100, 100],
      draw(ctx, o) {
        for (let k = 0; k < 14; k++) {
          const a = k / 14 * TAU;
          ctx.save();
          ctx.translate(50 + Math.cos(a) * 33, 48 + Math.sin(a) * 33);
          ctx.rotate(a + Math.PI / 2 + (k % 2 ? 0.5 : -0.5));
          ctx.translate(-12, 0);
          hollyLeaf(ctx, 24, 15); paint(ctx, o, 2.2);
          ctx.restore();
        }
        for (const a of [0.35, 2.2, 3.9, 5.3]) {
          for (const [dx, dy] of [[-4, 0], [4, 0], [0, -6]]) {
            const x = 50 + Math.cos(a) * 33 + dx, y = 48 + Math.sin(a) * 33 + dy;
            ctx.fillStyle = o.paper; circle(ctx, x, y, 5.2); ctx.fill();
            ctx.fillStyle = o.ink; circle(ctx, x, y, 4); ctx.fill();
          }
        }
        // bow
        ctx.lineWidth = 3;
        for (const s of [-1, 1]) {
          ctx.beginPath(); ctx.moveTo(50, 84); ctx.lineTo(50 + s * 16, 76); ctx.lineTo(50 + s * 16, 92); ctx.closePath(); paint(ctx, o, 3);
          ctx.beginPath(); ctx.moveTo(50, 86); ctx.lineTo(50 + s * 9, 99); ctx.stroke();
        }
        circle(ctx, 50, 84, 5); ctx.fill();
      }
    },
    candle: {
      name: 'Candle', viewBox: [60, 100],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(30, 3);
        ctx.bezierCurveTo(41, 16, 39, 28, 30, 30); ctx.bezierCurveTo(21, 28, 19, 16, 30, 3);
        paint(ctx, o, 3);
        ctx.lineWidth = 2.5;
        for (const [a, b, c, d] of [[12, 14, 6, 10], [48, 14, 54, 10], [10, 26, 4, 27], [50, 26, 56, 27]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }
        ctx.beginPath(); ctx.moveTo(30, 30); ctx.lineTo(30, 37); ctx.stroke();
        ctx.beginPath(); ctx.rect(18, 37, 24, 54); paint(ctx, o, 3.5);
        ctx.fillStyle = o.outline ? o.ink : o.paper;
        ctx.beginPath(); ctx.moveTo(18, 41); ctx.quadraticCurveTo(22, 50, 25, 41); ctx.quadraticCurveTo(29, 56, 33, 41); ctx.quadraticCurveTo(37, 48, 42, 41); ctx.lineTo(42, 39); ctx.lineTo(18, 39); ctx.closePath();
        o.outline ? (ctx.lineWidth = 2, ctx.stroke()) : ctx.fill();
        ctx.fillStyle = o.ink;
        ctx.beginPath(); ctx.ellipse(30, 94, 27, 5, 0, 0, TAU); ctx.fill();
      }
    },
    poinsettia: {
      name: 'Poinsettia', viewBox: [100, 100],
      draw(ctx, o) {
        const petal = (L, Wd) => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(Wd, -L * 0.55, 0, -L); ctx.quadraticCurveTo(-Wd, -L * 0.55, 0, 0); ctx.closePath(); };
        ctx.translate(50, 50);
        for (let k = 0; k < 6; k++) {
          ctx.save(); ctx.rotate(k * Math.PI / 3); petal(48, 15); paint(ctx, o, 3);
          ctx.strokeStyle = o.outline ? o.ink : o.paper; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(0, -40); ctx.stroke(); ctx.restore();
        }
        ctx.strokeStyle = o.ink;
        for (let k = 0; k < 6; k++) {
          ctx.save(); ctx.rotate(k * Math.PI / 3 + Math.PI / 6); petal(30, 10);
          ctx.fillStyle = o.paper; ctx.fill(); ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
        }
        ctx.fillStyle = o.ink;
        for (let k = 0; k < 7; k++) { const a = k / 7 * TAU; circle(ctx, k ? Math.cos(a) * 6 : 0, k ? Math.sin(a) * 6 : 0, 3); ctx.fill(); }
      }
    },
    mistletoe: {
      name: 'Mistletoe', viewBox: [90, 100],
      draw(ctx, o) {
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(45, 18); ctx.quadraticCurveTo(44, 50, 45, 74); ctx.stroke();
        for (const [y, s, a] of [[30, -1, 2.3], [30, 1, 2.3], [50, -1, 2.0], [50, 1, 2.0]]) {
          ctx.save(); ctx.translate(45, y); ctx.rotate(s * a);
          ctx.beginPath(); ctx.ellipse(0, 18, 8, 18, 0, 0, TAU); paint(ctx, o, 3);
          ctx.restore();
        }
        ctx.strokeStyle = o.ink;
        for (const [x, y] of [[39, 78], [51, 78], [45, 86], [45, 72]]) {
          ctx.fillStyle = o.paper; circle(ctx, x, y, 6); ctx.fill(); ctx.lineWidth = 2.5; ctx.stroke();
          ctx.fillStyle = o.ink; circle(ctx, x + 1.5, y + 1.5, 1.3); ctx.fill();
        }
        // bow at the top
        for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(45 + s * 10, 10, 10, 6, s * 0.4, 0, TAU); paint(ctx, o, 3); }
        circle(ctx, 45, 13, 4.5); ctx.fill();
      }
    }
  };

  /* ---------- borders ---------- */
  const inset = (el) => el.margin + el.thickness / 2;

  const borders = {
    candy: {
      name: 'Candy stripe',
      draw(ctx, W, H, el) {
        const m = el.margin, T = Math.max(6, el.thickness * 3);
        ctx.save();
        ctx.beginPath(); ctx.rect(m, m, W - 2 * m, H - 2 * m); ctx.rect(m + T, m + T, W - 2 * (m + T), H - 2 * (m + T));
        ctx.clip('evenodd');
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H);
        ctx.strokeStyle = '#000'; ctx.lineWidth = T * 0.7;
        for (let x = -H; x < W + H; x += T * 1.6) { ctx.beginPath(); ctx.moveTo(x, H); ctx.lineTo(x + H, 0); ctx.stroke(); }
        ctx.restore();
        ctx.lineWidth = 2;
        ctx.strokeRect(m + 1, m + 1, W - 2 * m - 2, H - 2 * m - 2);
        ctx.strokeRect(m + T - 1, m + T - 1, W - 2 * (m + T) + 2, H - 2 * (m + T) + 2);
      }
    },
    snowcorners: {
      name: 'Snowflake corners',
      draw(ctx, W, H, el, api) {
        const i = inset(el), s = Math.min(W, H) * 0.2;
        ctx.lineWidth = el.thickness;
        ctx.strokeRect(i, i, W - 2 * i, H - 2 * i);
        const o = s * 0.3;
        for (const [x, y] of [[i + o, i + o], [W - i - o, i + o], [i + o, H - i - o], [W - i - o, H - i - o]]) {
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, s * 0.52, 0, Math.PI * 2); ctx.fill();
          api.deco(ctx, 'snowflake', x, y, s);
        }
      }
    },
    hollycorners: {
      name: 'Holly corners',
      draw(ctx, W, H, el, api) {
        const i = inset(el), s = Math.min(W, H) * 0.22;
        ctx.lineWidth = el.thickness;
        api.roundRect(ctx, i, i, W - 2 * i, H - 2 * i, 10); ctx.stroke();
        const k = s * 0.75;
        api.deco(ctx, 'holly', i + k, i + k * 0.75, s, { rot: -30 });
        api.deco(ctx, 'holly', W - i - k, i + k * 0.75, s, { rot: 30 });
        api.deco(ctx, 'holly', i + k, H - i - k * 0.75, s, { rot: -150, flip: true });
        api.deco(ctx, 'holly', W - i - k, H - i - k * 0.75, s, { rot: 150, flip: true });
      }
    },
    lights: {
      name: 'Fairy lights',
      draw(ctx, W, H, el) {
        const m = el.margin + 2, amp = 4, step = 34;
        const row = (y0, dir) => {
          ctx.lineWidth = Math.max(1.5, el.thickness * 0.7);
          ctx.beginPath();
          for (let x = m; x <= W - m; x += 2) {
            const y = y0 + dir * amp * (1 - Math.cos((x - m) / step * Math.PI * 2)) / 2;
            x === m ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.stroke();
          let n = 0;
          for (let x = m + step / 2; x < W - m; x += step, n++) {
            const y = y0 + dir * amp;
            ctx.save(); ctx.translate(x, y); ctx.rotate((n % 2 ? 0.35 : -0.35) + (dir < 0 ? Math.PI : 0));
            ctx.fillRect(-3, 0, 6, 5);
            ctx.beginPath(); ctx.ellipse(0, 11, 5, 8, 0, 0, Math.PI * 2);
            n % 3 === 1 ? (ctx.lineWidth = 2, ctx.fillStyle = '#fff', ctx.fill(), ctx.stroke(), ctx.fillStyle = '#000') : ctx.fill();
            ctx.restore();
          }
        };
        row(m, 1); row(H - m, -1);
      }
    },
    starry: {
      name: 'Little stars',
      draw(ctx, W, H, el, api) {
        const s = 8 + el.thickness * 2, m = el.margin + s / 2, gap = s * 1.6;
        const run = (x0, y0, x1, y1) => {
          const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(len / gap));
          for (let i = 0; i < n; i++) {
            const k = i / n, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k;
            if (i % 2) { ctx.beginPath(); ctx.arc(x, y, s * 0.12, 0, Math.PI * 2); ctx.fill(); }
            else api.deco(ctx, 'star', x, y, s);
          }
        };
        run(m, m, W - m, m); run(W - m, m, W - m, H - m); run(W - m, H - m, m, H - m); run(m, H - m, m, m);
      }
    },
    ribbon: {
      name: 'Gift ribbon',
      draw(ctx, W, H, el, api) {
        const i = inset(el);
        ctx.lineWidth = el.thickness; ctx.strokeRect(i, i, W - 2 * i, H - 2 * i);
        const b = Math.max(6, el.thickness * 2.5);
        ctx.fillRect(i, H * 0.5 - b / 2, W * 0.12, b);
        ctx.fillRect(W - i - W * 0.12, H * 0.5 - b / 2, W * 0.12, b);
      }
    },
    garland: {
      name: 'Pine garland',
      draw(ctx, W, H, el, api) {
        const m = el.margin, y0 = m + 4;
        const swags = Math.max(2, Math.round(W / 120)), sw = (W - 2 * m) / swags, depth = Math.min(H * 0.09, 20);
        ctx.lineWidth = Math.max(1, el.thickness * 0.6);
        ctx.strokeRect(m + 1, m + 1, W - 2 * m - 2, H - 2 * m - 2);
        ctx.lineCap = 'round';
        for (let k = 0; k < swags; k++) {
          const x0 = m + k * sw, x1 = x0 + sw, cx = (x0 + x1) / 2, cy = y0 + depth * 2;
          const P = (t) => { const u = 1 - t; return [u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y0]; };
          ctx.lineWidth = 3;
          ctx.beginPath(); for (let t = 0; t <= 1.001; t += 0.05) { const [x, y] = P(t); t ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
          ctx.lineWidth = 1.6;
          for (let t = 0.02; t < 0.99; t += 0.03) {
            const [x, y] = P(t), [x2, y2] = P(t + 0.01), a = Math.atan2(y2 - y, x2 - x);
            for (const s of [-1, 1]) { const b = a + s * 0.9 + Math.PI * 0.15, L = 7; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(b) * L, y - Math.sin(b) * L); ctx.stroke(); }
          }
          const [bx, by] = P(0.5);
          ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + 5); ctx.stroke();
          api.deco(ctx, 'ornament', bx, by + 15, 20, { outline: k % 2 === 1 });
        }
        for (let k = 0; k <= swags; k++) api.deco(ctx, 'holly', m + k * sw + (k === 0 ? 10 : k === swags ? -10 : 0), y0 + 2, 18);
      }
    },
    snowchain: {
      name: 'Snowflake chain',
      draw(ctx, W, H, el, api) {
        const s = 10 + el.thickness * 2.5, m = el.margin + s / 2, gap = s * 1.35;
        let n = 0;
        const run = (x0, y0, x1, y1) => {
          const len = Math.hypot(x1 - x0, y1 - y0), c = Math.max(1, Math.round(len / gap));
          for (let i = 0; i < c; i++, n++) {
            const k = i / c, x = x0 + (x1 - x0) * k, y = y0 + (y1 - y0) * k;
            api.deco(ctx, n % 2 ? 'crystal' : 'snowflake', x, y, n % 2 ? s * 0.8 : s, { rot: n * 13 });
          }
        };
        run(m, m, W - m, m); run(W - m, m, W - m, H - m); run(W - m, H - m, m, H - m); run(m, H - m, m, m);
      }
    },
    treeline: {
      name: 'Tree line',
      draw(ctx, W, H, el, api) {
        const i = inset(el);
        ctx.lineWidth = el.thickness;
        api.roundRect(ctx, i, i, W - 2 * i, H - 2 * i, 8); ctx.stroke();
        const th = Math.min(H * 0.22, 46), inner = W - 2 * i - 8, n = Math.max(3, Math.floor(inner / (th * 0.62)));
        for (let k = 0; k < n; k++) {
          const h = th * (k % 3 === 1 ? 0.72 : k % 3 === 2 ? 0.86 : 1);
          api.deco(ctx, 'tree', i + 4 + (k + 0.5) * inner / n, H - i - el.thickness / 2 - 1 - h / 2, h, { outline: k % 2 === 1 });
        }
        api.deco(ctx, 'star', i + 14, i + 14, 12);
        api.deco(ctx, 'sparkle', W - i - 14, i + 14, 14);
      }
    },
    sweater: {
      name: 'Knitted sweater',
      draw(ctx, W, H, el) {
        const m = el.margin, c = Math.max(2, Math.round(el.thickness)), rows = 9, bh = rows * c;
        const cols = Math.floor((W - 2 * m) / c), x0 = Math.round((W - cols * c) / 2);
        const white = (r, q) => {
          if (r === 0 || r === 8) return false;
          if (r === 1 || r === 7) return q % 2 === 0;
          const d = Math.abs((q % 8) - 4) + Math.abs(r - 4);
          return d === 2 || d === 0;
        };
        for (const y0 of [m, H - m - bh]) {
          ctx.fillStyle = '#000'; ctx.fillRect(x0, y0, cols * c, bh);
          ctx.fillStyle = '#fff';
          for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) if (white(r, q)) ctx.fillRect(x0 + q * c, y0 + r * c, c, c);
        }
        ctx.fillStyle = '#000';
        ctx.fillRect(x0, m, Math.max(2, c), H - 2 * m); ctx.fillRect(x0 + cols * c - Math.max(2, c), m, Math.max(2, c), H - 2 * m);
      }
    },
    plaid: {
      name: 'Checked',
      draw(ctx, W, H, el) {
        const m = el.margin, T = Math.max(8, Math.round(el.thickness * 3)), c = T / 2;
        ctx.save();
        ctx.beginPath(); ctx.rect(m, m, W - 2 * m, H - 2 * m); ctx.rect(m + T, m + T, W - 2 * (m + T), H - 2 * (m + T));
        ctx.clip('evenodd');
        for (let y = m, iy = 0; y < H - m; y += c, iy++) for (let x = m, ix = 0; x < W - m; x += c, ix++) if ((ix + iy) % 2 === 0) ctx.fillRect(x, y, c, c);
        ctx.restore();
        ctx.lineWidth = 1.5;
        ctx.strokeRect(m + 0.75, m + 0.75, W - 2 * m - 1.5, H - 2 * m - 1.5);
        ctx.strokeRect(m + T - 0.75, m + T - 0.75, W - 2 * (m + T) + 1.5, H - 2 * (m + T) + 1.5);
      }
    },
    canecorners: {
      name: 'Candy cane corners',
      draw(ctx, W, H, el, api) {
        const i = inset(el), s = Math.min(W, H) * 0.4;
        ctx.lineWidth = el.thickness;
        api.roundRect(ctx, i, i, W - 2 * i, H - 2 * i, 10); ctx.stroke();
        const k = s * 0.36;
        for (const [x, y, rot, flip] of [[i + k, i + k, -40, false], [W - i - k, i + k, 40, true], [i + k, H - i - k, -140, true], [W - i - k, H - i - k, 140, false]]) {
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, s * 0.36, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#000';
          api.deco(ctx, 'candycane', x, y, s * 0.62, { rot: rot / 4, flip });
        }
      }
    },
    snowdrift: {
      name: 'Snowy hills',
      draw(ctx, W, H, el, api) {
        const i = inset(el), hh = H * 0.17;
        ctx.lineWidth = el.thickness;
        api.roundRect(ctx, i, i, W - 2 * i, H - 2 * i, 8); ctx.stroke();
        ctx.save();
        ctx.beginPath(); ctx.rect(i, i, W - 2 * i, H - 2 * i); ctx.clip();
        const hill = (base, amp, freq, ph) => {
          ctx.beginPath();
          for (let x = i; x <= W - i; x += 2) {
            const y = H - i - base - amp * Math.sin((x / W) * Math.PI * freq + ph);
            x === i ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          }
          ctx.lineTo(W - i, H); ctx.lineTo(i, H); ctx.closePath();
        };
        ctx.lineWidth = 2;
        hill(hh * 0.8, hh * 0.35, 2.2, 1.2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke();
        ctx.setLineDash([3, 4]);
        hill(hh * 0.4, hh * 0.3, 3.1, 0.2); ctx.fill(); ctx.stroke();
        ctx.setLineDash([]);
        // falling snow along the top
        let seed = 7;
        const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
        ctx.fillStyle = '#000';
        const n = Math.round(W / 9);
        for (let k = 0; k < n; k++) {
          const x = i + 4 + rnd() * (W - 2 * i - 8), y = i + 4 + rnd() * H * 0.16, r = 1.2 + rnd() * 1.6;
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
    },
    baubles: {
      name: 'Hanging baubles',
      draw(ctx, W, H, el, api) {
        const m = el.margin, lw = Math.max(2, el.thickness * 0.8);
        ctx.fillRect(m, m, W - 2 * m, lw);
        ctx.lineWidth = 1.5;
        const n = Math.max(3, Math.round((W - 2 * m) / 44)), k0 = H / 240;
        for (let k = 0; k < n; k++) {
          const x = m + (k + 0.5) * (W - 2 * m) / n, len = [8, 22, 14][k % 3] * k0 + 4, sz = [24, 20, 28][k % 3] * Math.max(0.7, k0);
          ctx.beginPath(); ctx.moveTo(x, m + lw); ctx.lineTo(x, m + len); ctx.stroke();
          if (k % 4 === 3) api.deco(ctx, 'star', x, m + len + sz * 0.4, sz * 0.8);
          else api.deco(ctx, 'ornament', x, m + len + sz / 2 - 2, sz, { outline: k % 2 === 1 });
        }
      }
    },
    hollygarland: {
      name: 'Holly garland',
      draw(ctx, W, H, el, api) {
        const i = inset(el), s = Math.min(H * 0.13, 30);
        ctx.lineWidth = Math.max(1, el.thickness * 0.6);
        ctx.strokeRect(i, i, W - 2 * i, H - 2 * i);
        const n = Math.max(2, Math.floor((W - 2 * i) / (s * 1.55)));
        for (const [y, flip] of [[i + s * 0.35, false], [H - i - s * 0.35, true]]) {
          for (let k = 0; k < n; k++) {
            const x = i + (k + 0.5) * (W - 2 * i) / n;
            ctx.fillStyle = '#fff'; ctx.fillRect(x - s * 0.75, y - s * 0.4, s * 1.5, s * 0.8); ctx.fillStyle = '#000';
            api.deco(ctx, 'holly', x, y, s, { rot: (k % 2 ? 8 : -8) + (flip ? 180 : 0) });
          }
        }
      }
    },
    scallop: {
      name: 'Scalloped',
      draw(ctx, W, H, el) {
        const m = el.margin, r = Math.max(5, el.thickness * 2), step = r * 1.8, c = m + r;
        const dots = (x0, y0, x1, y1) => {
          const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(len / step));
          for (let k = 0; k < n; k++) { const t = k / n; ctx.beginPath(); ctx.arc(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, r, 0, Math.PI * 2); ctx.fill(); }
        };
        dots(c, c, W - c, c); dots(W - c, c, W - c, H - c); dots(W - c, H - c, c, H - c); dots(c, H - c, c, c);
        ctx.fillRect(c, c, W - 2 * c, H - 2 * c);
        const g = c + r * 0.6;
        ctx.fillStyle = '#fff'; ctx.fillRect(g, g, W - 2 * g, H - 2 * g); ctx.fillStyle = '#000';
        ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
        const s2 = g + r * 0.7; ctx.strokeRect(s2, s2, W - 2 * s2, H - 2 * s2);
        ctx.setLineDash([]);
      }
    }
  };

  /* ---------- templates: build(size) returns elements; ids are assigned by the app ---------- */
  const T = (o) => Object.assign({ type: 'text', rot: 0, bold: false, italic: false, align: 'center', fit: true, invert: false, lineHeight: 1.1 }, o);
  const D = (key, cx, cy, h, vb, extra) => Object.assign({ type: 'deco', key, cx, cy, h, w: h * vb[0] / vb[1], rot: 0, outline: false, flip: false }, extra);
  const B = (key, margin = 6, thickness = 3) => ({ type: 'border', key, margin, thickness, cx: 0, cy: 0, w: 0, h: 0, rot: 0 });
  const vb = (k) => decorations[k].viewBox;

  const templates = [
    {
      name: 'Merry Christmas',
      build: ({ widthPx: W, heightPx: H }) => [
        B('candy', 4, 3),
        D('tree', W * 0.2, H * 0.52, H * 0.6, vb('tree')),
        T({ text: 'Merry\nChristmas', font: 'Snell Roundhand', bold: true, size: 60, cx: W * 0.62, cy: H * 0.5, w: W * 0.56, h: H * 0.58 })
      ]
    },
    {
      name: 'Gift tag (To / From)',
      build: ({ widthPx: W, heightPx: H }) => [
        B('hollycorners', 5, 3),
        T({ text: 'To: ______________', font: 'Georgia', fit: false, size: Math.round(H * 0.13), align: 'left', cx: W * 0.5, cy: H * 0.38, w: W * 0.72, h: H * 0.2 }),
        T({ text: 'From: ____________', font: 'Georgia', fit: false, size: Math.round(H * 0.13), align: 'left', cx: W * 0.5, cy: H * 0.62, w: W * 0.72, h: H * 0.2 })
      ]
    },
    {
      name: 'Let it snow',
      build: ({ widthPx: W, heightPx: H }) => [
        B('snowcorners', 6, 2),
        T({ text: 'Let it snow!', font: 'Chalkduster', size: 48, cx: W * 0.5, cy: H * 0.5, w: W * 0.72, h: H * 0.42 }),
        D('snowflake', W * 0.22, H * 0.2, H * 0.12, vb('snowflake'), { outline: true }),
        D('crystal', W * 0.8, H * 0.8, H * 0.13, vb('crystal')),
        D('snowflake', W * 0.62, H * 0.16, H * 0.08, vb('snowflake')),
        D('crystal', W * 0.34, H * 0.84, H * 0.09, vb('crystal'), { outline: true })
      ]
    },
    {
      name: 'Christmas cookies (jar)',
      build: ({ widthPx: W, heightPx: H }) => [
        B('double', 4, 3),
        T({ text: 'Christmas Cookies', font: 'Georgia', bold: true, invert: true, size: 40, cx: W * 0.5, cy: H * 0.3, w: W * 0.82, h: H * 0.3 }),
        T({ text: 'baked with love', font: 'Snell Roundhand', italic: false, bold: true, size: 30, cx: W * 0.5, cy: H * 0.62, w: W * 0.6, h: H * 0.2 }),
        D('holly', W * 0.5, H * 0.82, H * 0.14, vb('holly'))
      ]
    },
    {
      name: "Season's Greetings",
      build: ({ widthPx: W, heightPx: H }) => [
        B('lights', 2, 2),
        T({ text: "Season's Greetings", font: 'Apple Chancery', size: 50, cx: W * 0.5, cy: H * 0.5, w: W * 0.86, h: H * 0.34 })
      ]
    },
    {
      name: 'Name label with snowman',
      build: ({ widthPx: W, heightPx: H }) => [
        B('rounded', 5, 3),
        D('snowman', W * 0.18, H * 0.5, H * 0.66, vb('snowman')),
        T({ text: 'Your name', font: 'Marker Felt', size: 50, cx: W * 0.63, cy: H * 0.5, w: W * 0.54, h: H * 0.4 })
      ]
    },
    {
      name: 'Ugly sweater',
      build: ({ widthPx: W, heightPx: H }) => [
        B('sweater', 2, 3),
        D('reindeer', W * 0.13, H * 0.5, H * 0.34, vb('reindeer')),
        D('reindeer', W * 0.87, H * 0.5, H * 0.34, vb('reindeer')),
        T({ text: 'Ho Ho Ho!', font: 'Marker Felt', bold: true, size: 50, cx: W * 0.5, cy: H * 0.5, w: W * 0.48, h: H * 0.34 })
      ]
    },
    {
      name: 'Winter wonderland',
      build: ({ widthPx: W, heightPx: H }) => [
        B('snowdrift', 4, 3),
        T({ text: 'Winter Wonderland', font: 'Snell Roundhand', bold: true, size: 50, cx: W * 0.5, cy: H * 0.47, w: W * 0.84, h: H * 0.3 })
      ]
    },
    {
      name: 'Deck the halls',
      build: ({ widthPx: W, heightPx: H }) => [
        B('garland', 3, 2),
        T({ text: 'Deck the Halls', font: 'Apple Chancery', size: 50, cx: W * 0.5, cy: H * 0.64, w: W * 0.82, h: H * 0.3 })
      ]
    },
    {
      name: 'Happy Holidays',
      build: ({ widthPx: W, heightPx: H }) => [
        B('treeline', 4, 3),
        T({ text: 'Happy Holidays', font: 'Georgia', bold: true, size: 46, cx: W * 0.5, cy: H * 0.36, w: W * 0.76, h: H * 0.26 })
      ]
    },
    {
      name: 'Homemade treats',
      build: ({ widthPx: W, heightPx: H }) => [
        B('scallop', 2, 3),
        T({ text: 'Homemade', font: 'Snell Roundhand', bold: true, size: 50, cx: W * 0.5, cy: H * 0.4, w: W * 0.66, h: H * 0.3 }),
        T({ text: 'Christmas treats', font: 'Georgia', fit: false, size: Math.round(H * 0.1), cx: W * 0.5, cy: H * 0.64, w: W * 0.66, h: H * 0.14 }),
        D('star', W * 0.24, H * 0.64, H * 0.08, vb('star')),
        D('star', W * 0.76, H * 0.64, H * 0.08, vb('star'))
      ]
    },
    {
      name: 'Wreath tag',
      build: ({ widthPx: W, heightPx: H }) => [
        B('hollygarland', 4, 2),
        D('wreath', W * 0.2, H * 0.5, H * 0.5, vb('wreath')),
        T({ text: 'Joy', font: 'Snell Roundhand', bold: true, size: 70, cx: W * 0.6, cy: H * 0.5, w: W * 0.5, h: H * 0.42 })
      ]
    },
    { name: 'Blank', build: () => [] }
  ];

  LD.registerTheme({
    id: 'christmas',
    name: 'Christmas',
    category: 'Celebrations',
    accent: '#b3122e',
    fonts: ['Snell Roundhand', 'Apple Chancery', 'Brush Script MT', 'Chalkduster', 'Marker Felt', 'Georgia', 'Papyrus'],
    decorations, borders, templates
  });
})();
