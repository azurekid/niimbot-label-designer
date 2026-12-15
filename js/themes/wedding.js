/* Wedding theme (Celebrations). Uses the helpers in kit.js. */
(function () {
  const K = LD.kit, d = K.draw, { circle, ellipse, rr, poly, line, paint, white, detail, reset, star, heart, leaf } = d;
  const SCRIPTFONT = 'Snell Roundhand, Apple Chancery, Segoe Script, cursive';

  function rose(ctx, o, cx, cy, r) {
    circle(ctx, cx, cy, r); paint(ctx, o, 2.6);
    detail(ctx, o); ctx.lineWidth = Math.max(1.4, r * 0.09); ctx.beginPath();
    for (let i = 0; i <= 80; i++) { const a = i / 80 * 2.6 * d.TAU, rr2 = r * 0.82 * (1 - i / 95); ctx.lineTo(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2 * 0.9); }
    ctx.stroke(); reset(ctx, o);
  }
  function ring(ctx, o, cx, cy, r, lw) { ctx.lineWidth = lw; circle(ctx, cx, cy, r); ctx.stroke(); if (o.outline) { ctx.strokeStyle = o.paper; ctx.lineWidth = lw * 0.45; ctx.stroke(); ctx.strokeStyle = o.ink; } }
  function gem(ctx, o, cx, cy, s) {
    poly(ctx, [[cx - s, cy - s * 0.4], [cx - s * 0.5, cy - s], [cx + s * 0.5, cy - s], [cx + s, cy - s * 0.4], [cx, cy + s]]); paint(ctx, o, 2.2);
    detail(ctx, o); ctx.lineWidth = 1.4; line(ctx, [[cx - s, cy - s * 0.4], [cx + s, cy - s * 0.4]]); line(ctx, [[cx - s * 0.5, cy - s], [cx - s * 0.2, cy - s * 0.4], [cx, cy + s]]); line(ctx, [[cx + s * 0.5, cy - s], [cx + s * 0.2, cy - s * 0.4], [cx, cy + s]]); reset(ctx, o);
  }
  function dove(ctx, o, x, y, s, flip = false) {
    ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
    ctx.beginPath(); ctx.moveTo(-30, 6); ctx.bezierCurveTo(-18, 14, 6, 16, 18, 4); ctx.quadraticCurveTo(26, -4, 30, -2); ctx.lineTo(24, -8); ctx.quadraticCurveTo(16, -14, 10, -6);
    ctx.bezierCurveTo(0, -2, -14, 0, -30, 6); ctx.closePath(); paint(ctx, o, 2.4 / s);
    ctx.beginPath(); ctx.moveTo(-4, 2); ctx.bezierCurveTo(-10, -18, -2, -30, 12, -34); ctx.bezierCurveTo(10, -22, 8, -10, 6, 2); ctx.closePath(); white(ctx, o, 2.2 / s);
    ctx.lineWidth = 1.4 / s; for (const k of [-24, -16]) line(ctx, [[4 + k / 6, -2], [6 + k / 4, k]]);
    poly(ctx, [[-30, 6], [-40, 0], [-38, 10]]); paint(ctx, o, 2 / s);
    circle(ctx, 20, -6, 1.6); detail(ctx, o); ctx.fill(); reset(ctx, o);
    ctx.restore();
  }

  const decorations = {
    wd_rings: { name: 'Wedding rings', viewBox: [100, 80], draw(ctx, o) { ring(ctx, o, 38, 44, 26, 7); ring(ctx, o, 62, 44, 26, 7); gem(ctx, o, 62, 14, 7); } },
    wd_diamondring: { name: 'Diamond ring', viewBox: [70, 90], draw(ctx, o) { ring(ctx, o, 35, 58, 26, 7); rr(ctx, 27, 26, 16, 8, 2); ctx.fill(); gem(ctx, o, 35, 14, 13); } },
    wd_diamond: { name: 'Diamond', viewBox: [90, 76], draw(ctx, o) { gem(ctx, o, 45, 40, 34); d.sparkle(ctx, 84, 10, 7); d.sparkle(ctx, 6, 64, 5); } },
    wd_hearts2: { name: 'Two hearts', viewBox: [100, 80], draw(ctx, o) { heart(ctx, 36, 40, 28); paint(ctx, o, 3); heart(ctx, 64, 42, 26); white(ctx, o, 3); } },
    wd_cake: {
      name: 'Wedding cake', viewBox: [90, 116],
      draw(ctx, o) {
        ellipse(ctx, 45, 112, 42, 4); ctx.fill();
        [[4, 80, 82, 30], [14, 54, 62, 26], [24, 32, 42, 22]].forEach(([x, y, w, h], i) => {
          ctx.beginPath(); ctx.rect(x, y, w, h); white(ctx, o, 2.6);
          ctx.lineWidth = 1.4; const n = Math.round(w / 8); ctx.beginPath(); for (let k = 0; k < n; k++) ctx.arc(x + (k + 0.5) * w / n, y + 4, w / n / 2, 0, Math.PI); ctx.stroke();
          for (let k = 0; k < n; k++) { circle(ctx, x + (k + 0.5) * w / n, y + h - 4, 1.6); ctx.fill(); }
          if (!o.outline && i === 1) { ctx.fillRect(x, y + h / 2 - 2, w, 4); }
        });
        heart(ctx, 38, 20, 8); paint(ctx, o, 2); heart(ctx, 52, 22, 7); white(ctx, o, 2);
      }
    },
    wd_toast: {
      name: 'Champagne toast', viewBox: [100, 100],
      draw(ctx, o) {
        for (const k of [1, -1]) {
          ctx.save(); ctx.translate(50 - k * 16, 54); ctx.rotate(k * 0.28);
          ctx.beginPath(); ctx.moveTo(-11, -42); ctx.lineTo(11, -42); ctx.quadraticCurveTo(12, -8, 0, -2); ctx.quadraticCurveTo(-12, -8, -11, -42); ctx.closePath(); white(ctx, o, 2.6);
          ctx.beginPath(); ctx.moveTo(-10, -28); ctx.lineTo(10, -28); ctx.quadraticCurveTo(10, -8, 0, -4); ctx.quadraticCurveTo(-10, -8, -10, -28); ctx.closePath(); paint(ctx, o, 1.6);
          line(ctx, [[0, -2], [0, 30]], 3); line(ctx, [[-10, 32], [10, 32]], 3.4);
          ctx.restore();
        }
        for (const [x, y, r] of [[50, 6, 6], [36, 12, 3.5], [64, 10, 4]]) d.sparkle(ctx, x, y, r);
      }
    },
    wd_bottle: {
      name: 'Champagne', viewBox: [56, 110],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(22, 4); ctx.lineTo(34, 4); ctx.lineTo(34, 30); ctx.quadraticCurveTo(48, 40, 48, 58); ctx.lineTo(48, 104); ctx.lineTo(8, 104); ctx.lineTo(8, 58); ctx.quadraticCurveTo(8, 40, 22, 30); ctx.closePath(); paint(ctx, o, 2.6);
        rr(ctx, 12, 60, 32, 26, 3); white(ctx, o, 2); heart(ctx, 28, 72, 6); ctx.fill();
        rr(ctx, 20, 2, 16, 14, 2); white(ctx, o, 2);
        d.bow(ctx, o, 28, 32, 0.7);
      }
    },
    wd_dove: { name: 'Dove', viewBox: [90, 70], draw(ctx, o) { dove(ctx, o, 48, 44, 1.1); } },
    wd_doveheart: { name: 'Doves & heart', viewBox: [140, 80], draw(ctx, o) { dove(ctx, o, 36, 48, 0.85); dove(ctx, o, 104, 48, 0.85, true); heart(ctx, 70, 26, 13); paint(ctx, o, 2.4); } },
    wd_bouquet: {
      name: 'Bouquet', viewBox: [90, 110],
      draw(ctx, o) {
        ctx.lineWidth = 2.4; for (const x of [36, 42, 48, 54]) line(ctx, [[45, 70], [x, 106]]);
        leaf(ctx, 30, 50, 8, 64, 6); paint(ctx, o, 2); leaf(ctx, 60, 50, 82, 64, 6); paint(ctx, o, 2);
        rose(ctx, o, 30, 34, 15); rose(ctx, o, 60, 34, 15); rose(ctx, o, 45, 18, 15); rose(ctx, o, 45, 48, 14);
        for (const [x, y] of [[16, 22], [74, 22], [20, 50], [70, 50]]) { circle(ctx, x, y, 3); white(ctx, o, 1.6); }
        poly(ctx, [[30, 64], [60, 64], [52, 84], [38, 84]]); white(ctx, o, 2.4);
        d.bow(ctx, o, 45, 76, 0.8);
      }
    },
    wd_rose: {
      name: 'Rose', viewBox: [70, 110],
      draw(ctx, o) {
        ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(35, 52); ctx.quadraticCurveTo(30, 80, 36, 108); ctx.stroke();
        leaf(ctx, 33, 76, 10, 66, 7); paint(ctx, o, 2); leaf(ctx, 34, 90, 58, 82, 7); paint(ctx, o, 2);
        ctx.beginPath(); ctx.moveTo(14, 26); ctx.quadraticCurveTo(10, 52, 35, 56); ctx.quadraticCurveTo(60, 52, 56, 26); ctx.closePath(); paint(ctx, o, 2.6);
        rose(ctx, o, 35, 24, 20);
      }
    },
    wd_peony: {
      name: 'Peony', viewBox: [100, 90],
      draw(ctx, o) {
        for (let i = 0; i < 8; i++) { const a = i / 8 * d.TAU; ellipse(ctx, 50 + Math.cos(a) * 26, 46 + Math.sin(a) * 22, 18, 14, a); white(ctx, o, 2.4); }
        for (let i = 0; i < 6; i++) { const a = i / 6 * d.TAU + 0.4; ellipse(ctx, 50 + Math.cos(a) * 13, 46 + Math.sin(a) * 11, 13, 10, a); paint(ctx, o, 2.2); }
        circle(ctx, 50, 46, 8); white(ctx, o, 2);
        detail(ctx, o); for (let i = 0; i < 5; i++) { const a = i / 5 * d.TAU; circle(ctx, 50 + Math.cos(a) * 4, 46 + Math.sin(a) * 4, 1.4); ctx.fillStyle = o.ink; ctx.fill(); } reset(ctx, o);
      }
    },
    wd_daisy: { name: 'Daisy', viewBox: [80, 80], draw(ctx, o) { d.daisy(ctx, o, 40, 40, 36, 14); } },
    wd_sprig: {
      name: 'Leafy sprig', viewBox: [70, 110],
      draw(ctx, o) {
        ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(36, 108); ctx.quadraticCurveTo(30, 60, 36, 4); ctx.stroke();
        for (let i = 0; i < 6; i++) { const y = 92 - i * 15, k = i % 2 ? 1 : -1; leaf(ctx, 34, y, 34 + k * 26, y - 12, 7); paint(ctx, o, 2); }
        leaf(ctx, 36, 8, 36, -6, 5); paint(ctx, o, 2);
      }
    },
    wd_laurel: {
      name: 'Laurel wreath', viewBox: [100, 100],
      draw(ctx, o) {
        for (const k of [1, -1]) {
          ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(50, 50, 38, Math.PI / 2 + k * 0.15, Math.PI / 2 + k * 2.8, k < 0); ctx.stroke();
          for (let i = 0; i < 8; i++) { const a = Math.PI / 2 + k * (0.35 + i * 0.32), x = 50 + Math.cos(a) * 38, y = 50 + Math.sin(a) * 38, t = a + k * Math.PI / 2;
            leaf(ctx, x, y, x + Math.cos(t - k * 0.8) * 16, y + Math.sin(t - k * 0.8) * 16, 5); paint(ctx, o, 1.8);
            leaf(ctx, x, y, x + Math.cos(t + k * 2.2) * 13, y + Math.sin(t + k * 2.2) * 13, 4); paint(ctx, o, 1.8); }
        }
        d.bow(ctx, o, 50, 90, 0.7);
      }
    },
    wd_arch: {
      name: 'Flower arch', viewBox: [100, 110],
      draw(ctx, o) {
        ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(14, 108); ctx.lineTo(14, 50); ctx.arc(50, 50, 36, Math.PI, 0); ctx.lineTo(86, 108); ctx.stroke();
        if (o.outline) { ctx.strokeStyle = o.paper; ctx.lineWidth = 2; ctx.stroke(); ctx.strokeStyle = o.ink; }
        for (let i = 0; i <= 8; i++) { const a = Math.PI + i / 8 * Math.PI, x = 50 + Math.cos(a) * 36, y = 50 + Math.sin(a) * 36; i % 2 ? (leaf(ctx, x, y, x + Math.cos(a) * 12, y + Math.sin(a) * 12 - 4, 4), paint(ctx, o, 1.6)) : rose(ctx, o, x, y, 7); }
        for (const y of [64, 84]) { rose(ctx, o, 14, y, 6); rose(ctx, o, 86, y, 6); }
        heart(ctx, 50, 66, 10); paint(ctx, o, 2.2);
      }
    },
    wd_bells: {
      name: 'Wedding bells', viewBox: [110, 90],
      draw(ctx, o) {
        for (const [x, r] of [[36, -0.3], [74, 0.3]]) {
          ctx.save(); ctx.translate(x, 50); ctx.rotate(r);
          ctx.beginPath(); ctx.moveTo(0, -28); ctx.bezierCurveTo(-16, -28, -16, -6, -18, 10); ctx.quadraticCurveTo(-20, 18, -28, 22); ctx.lineTo(28, 22); ctx.quadraticCurveTo(20, 18, 18, 10); ctx.bezierCurveTo(16, -6, 16, -28, 0, -28); ctx.closePath(); paint(ctx, o, 3);
          detail(ctx, o); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-17, 6); ctx.quadraticCurveTo(0, 12, 17, 6); ctx.stroke(); reset(ctx, o);
          circle(ctx, 0, 27, 5); ctx.fill(); ctx.restore();
        }
        d.bow(ctx, o, 55, 18, 1.2);
      }
    },
    wd_gown: {
      name: 'Wedding dress', viewBox: [80, 110],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(30, 8); ctx.quadraticCurveTo(40, 14, 50, 8); ctx.lineTo(52, 30); ctx.quadraticCurveTo(46, 40, 48, 46); ctx.bezierCurveTo(60, 70, 76, 90, 78, 106);
        ctx.lineTo(2, 106); ctx.bezierCurveTo(4, 90, 20, 70, 32, 46); ctx.quadraticCurveTo(34, 40, 28, 30); ctx.closePath(); white(ctx, o, 2.6);
        ctx.lineWidth = 1.6; for (const x of [16, 30, 50, 64]) { ctx.beginPath(); ctx.moveTo(40, 50); ctx.quadraticCurveTo(x, 80, x - 2 + (x - 40) * 0.2, 104); ctx.stroke(); }
        ctx.beginPath(); ctx.rect(30, 44, 20, 5); ctx.fill();
        if (!o.outline) { poly(ctx, [[30, 8], [50, 8], [52, 30], [48, 44], [32, 44], [28, 30]]); ctx.fill(); }
        line(ctx, [[30, 8], [26, 2]], 2); line(ctx, [[50, 8], [54, 2]], 2);
      }
    },
    wd_bowtie: {
      name: 'Bow tie', viewBox: [100, 56],
      draw(ctx, o) {
        for (const k of [1, -1]) { ctx.beginPath(); ctx.moveTo(50, 28); ctx.bezierCurveTo(50 + k * 20, 12, 50 + k * 40, 0, 50 + k * 46, 8); ctx.lineTo(50 + k * 46, 48); ctx.bezierCurveTo(50 + k * 40, 56, 50 + k * 20, 44, 50, 28); ctx.closePath(); paint(ctx, o, 3); }
        detail(ctx, o); ctx.lineWidth = 1.8; for (const k of [1, -1]) { line(ctx, [[50 + k * 14, 22], [50 + k * 34, 14]]); line(ctx, [[50 + k * 14, 34], [50 + k * 34, 42]]); } reset(ctx, o);
        rr(ctx, 42, 18, 16, 20, 4); white(ctx, o, 2.6);
      }
    },
    wd_tophat: {
      name: 'Top hat', viewBox: [90, 80],
      draw(ctx, o) {
        ellipse(ctx, 45, 68, 42, 9); paint(ctx, o, 3);
        ctx.beginPath(); ctx.moveTo(20, 66); ctx.lineTo(24, 10); ctx.quadraticCurveTo(45, 2, 66, 10); ctx.lineTo(70, 66); ctx.closePath(); paint(ctx, o, 3);
        ctx.beginPath(); ctx.moveTo(21.5, 50); ctx.lineTo(68.5, 50); ctx.lineTo(69.3, 60); ctx.lineTo(20.7, 60); ctx.closePath(); white(ctx, o, 2);
      }
    },
    wd_lace: {
      name: 'Lace heart', viewBox: [100, 92],
      draw(ctx, o) {
        heart(ctx, 50, 46, 44); white(ctx, o, 2.4);
        ctx.save(); heart(ctx, 50, 46, 44); ctx.clip();
        for (let y = 0; y < 100; y += 12) for (let x = (y / 12) % 2 ? 6 : 0; x < 100; x += 12) { circle(ctx, x, y, 3.4); o.outline ? (ctx.lineWidth = 1.4, ctx.stroke()) : ctx.fill(); }
        ctx.restore();
        heart(ctx, 50, 46, 26); white(ctx, o, 2.4);
        heart(ctx, 50, 46, 44); ctx.lineWidth = 3; ctx.setLineDash([2, 4]); ctx.stroke(); ctx.setLineDash([]);
      }
    },
    wd_envelope: {
      name: 'Invitation', viewBox: [100, 70],
      draw(ctx, o) {
        rr(ctx, 4, 6, 92, 58, 4); white(ctx, o, 3);
        poly(ctx, [[6, 8], [50, 40], [94, 8]], false); ctx.lineWidth = 3; ctx.stroke();
        line(ctx, [[6, 62], [38, 34]], 2); line(ctx, [[94, 62], [62, 34]], 2);
        circle(ctx, 50, 40, 11); paint(ctx, o, 2.4); heart(ctx, 50, 40, 6); detail(ctx, o); ctx.fill(); reset(ctx, o);
      }
    },
    wd_amp: { name: 'Ampersand', viewBox: [80, 90], draw(ctx, o) { ctx.save(); ctx.font = `92px ${SCRIPTFONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if (o.outline) { ctx.lineWidth = 2; ctx.strokeText('&', 40, 46); } else ctx.fillText('&', 40, 46); ctx.restore(); } },
    wd_infinity: {
      name: 'Infinity', viewBox: [110, 56],
      draw(ctx, o) {
        ctx.lineWidth = 8; ctx.beginPath(); for (let i = 0; i <= 100; i++) { const t = i / 100 * d.TAU, s = 1 + Math.sin(t) ** 2; ctx.lineTo(55 + 44 * Math.cos(t) / s, 28 + 44 * Math.sin(t) * Math.cos(t) / s); } ctx.closePath(); ctx.stroke();
        if (o.outline) { ctx.strokeStyle = o.paper; ctx.lineWidth = 3.5; ctx.stroke(); ctx.strokeStyle = o.ink; }
        heart(ctx, 86, 18, 6); ctx.fill();
      }
    },
    wd_butterfly: {
      name: 'Butterfly', viewBox: [100, 84],
      draw(ctx, o) {
        for (const k of [1, -1]) {
          ctx.beginPath(); ctx.moveTo(50, 40); ctx.bezierCurveTo(50 + k * 18, 2, 50 + k * 50, 0, 50 + k * 46, 24); ctx.bezierCurveTo(50 + k * 44, 36, 50 + k * 24, 42, 50, 42); ctx.closePath(); paint(ctx, o, 2.6);
          ctx.beginPath(); ctx.moveTo(50, 44); ctx.bezierCurveTo(50 + k * 30, 44, 50 + k * 42, 62, 50 + k * 30, 74); ctx.bezierCurveTo(50 + k * 20, 82, 50 + k * 6, 64, 50, 46); ctx.closePath(); paint(ctx, o, 2.6);
          detail(ctx, o); circle(ctx, 50 + k * 30, 22, 6); ctx.fill(); circle(ctx, 50 + k * 26, 60, 4.5); ctx.fill(); reset(ctx, o);
        }
        ellipse(ctx, 50, 44, 4, 20); ctx.fill();
        ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(48, 26); ctx.quadraticCurveTo(42, 10, 36, 8); ctx.moveTo(52, 26); ctx.quadraticCurveTo(58, 10, 64, 8); ctx.stroke();
      }
    },
    wd_candles: {
      name: 'Unity candles', viewBox: [100, 100],
      draw(ctx, o) {
        for (const [x, h] of [[22, 54], [50, 74], [78, 54]]) {
          rr(ctx, x - 9, 96 - h, 18, h, 3); white(ctx, o, 2.6);
          ctx.beginPath(); ctx.moveTo(x, 80 - h); ctx.bezierCurveTo(x + 7, 88 - h, x + 5, 94 - h, x, 94 - h); ctx.bezierCurveTo(x - 5, 94 - h, x - 7, 88 - h, x, 80 - h); paint(ctx, o, 1.8);
        }
        heart(ctx, 50, 70, 6); ctx.fill();
        ctx.beginPath(); ctx.rect(4, 94, 92, 4); ctx.fill();
      }
    },
    wd_car: {
      name: 'Just married car', viewBox: [140, 76],
      draw(ctx, o) {
        ctx.beginPath(); ctx.moveTo(30, 56); ctx.lineTo(30, 40); ctx.quadraticCurveTo(46, 16, 70, 16); ctx.lineTo(92, 16); ctx.quadraticCurveTo(108, 18, 116, 36); ctx.lineTo(132, 40); ctx.lineTo(134, 56); ctx.closePath(); paint(ctx, o, 3);
        detail(ctx, o); poly(ctx, [[52, 36], [64, 22], [80, 22], [80, 36]]); ctx.fill(); poly(ctx, [[86, 22], [100, 22], [108, 36], [86, 36]]); ctx.fill(); reset(ctx, o);
        for (const x of [52, 112]) { circle(ctx, x, 58, 11); white(ctx, o, 3); circle(ctx, x, 58, 4); ctx.fill(); }
        ctx.lineWidth = 1.6; for (const [y, x] of [[52, 8], [60, 14], [46, 2]]) { line(ctx, [[30, 48], [x + 6, y]]); rr(ctx, x, y - 4, 7, 9, 1); white(ctx, o, 1.6); }
        heart(ctx, 122, 30, 6); detail(ctx, o); ctx.fill(); reset(ctx, o);
        d.text(ctx, 'JUST MARRIED', 82, 47, 9, { color: o.outline ? o.ink : o.paper });
      }
    },
    wd_mrmrs: {
      name: 'Mr & Mrs', viewBox: [220, 64],
      draw(ctx, o) {
        ctx.save(); ctx.font = `54px ${SCRIPTFONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        if (o.outline) { ctx.lineWidth = 1.6; ctx.strokeText('Mr & Mrs', 110, 34); } else ctx.fillText('Mr & Mrs', 110, 34);
        ctx.restore();
      }
    },
    wd_flourish: {
      name: 'Flourish divider', viewBox: [200, 40],
      draw(ctx, o) {
        ctx.lineWidth = 2.6; ctx.lineCap = 'round';
        for (const k of [1, -1]) {
          ctx.beginPath(); ctx.moveTo(100 + k * 12, 20); ctx.bezierCurveTo(100 + k * 40, 4, 100 + k * 60, 36, 100 + k * 86, 18);
          ctx.quadraticCurveTo(100 + k * 94, 12, 100 + k * 90, 8); ctx.stroke();
          ctx.beginPath(); ctx.arc(100 + k * 30, 20, 7, 0, d.TAU); ctx.lineWidth = 1.8; ctx.stroke(); ctx.lineWidth = 2.6;
          leaf(ctx, 100 + k * 58, 24, 100 + k * 70, 34, 4); paint(ctx, o, 1.6);
        }
        heart(ctx, 100, 20, 8); paint(ctx, o, 2);
      }
    },
    wd_vine: {
      name: 'Leafy vine', viewBox: [200, 40],
      draw(ctx, o) {
        ctx.lineWidth = 2.4; ctx.beginPath(); for (let x = 4; x <= 196; x += 2) { const y = 20 + Math.sin(x / 16) * 7; x === 4 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke();
        for (let i = 0; i < 12; i++) { const x = 12 + i * 16, y = 20 + Math.sin(x / 16) * 7, k = i % 2 ? 1 : -1; leaf(ctx, x, y, x + 8, y + k * 14, 4); paint(ctx, o, 1.6); }
        for (const x of [50, 100, 150]) rose(ctx, o, x, 20 + Math.sin(x / 16) * 7, 7);
      }
    },
    wd_savedate: {
      name: 'Save the date', viewBox: [90, 96],
      draw(ctx, o) {
        rr(ctx, 6, 14, 78, 78, 6); white(ctx, o, 3);
        ctx.beginPath(); ctx.rect(6, 14, 78, 18); ctx.fill();
        for (const x of [24, 66]) { rr(ctx, x - 3, 4, 6, 18, 3); white(ctx, o, 2); }
        heart(ctx, 45, 62, 18); paint(ctx, o, 2.6);
      }
    }
  };
  K.variants(decorations, ['wd_rings', 'wd_rose', 'wd_hearts2', 'wd_dove', 'wd_bouquet', 'wd_diamondring', 'wd_cake', 'wd_peony', 'wd_bells', 'wd_butterfly', 'wd_toast', 'wd_lace'], 66);

  const borders = K.borders({
    wd_cornerroses: ['Rose corners', 'corners', { keys: ['wd_rose'] }],
    wd_cornerpeony: ['Peony corners', 'corners', { keys: ['wd_peony'], frame: false }],
    wd_cornersprig: ['Sprig corners', 'corners', { keys: ['wd_sprig'] }],
    wd_rowhearts: ['Heart rows', 'rows', { keys: ['wd_hearts2'], alt: true }],
    wd_chainhearts: ['Heart chain', 'chain', { keys: ['wd_lace', 'wd_hearts2'], outline: true }],
    wd_chaindaisy: ['Daisy chain', 'chain', { keys: ['wd_daisy'] }],
    wd_garland: ['Flower garland', 'garland', { keys: ['wd_rose', 'wd_hearts2', 'wd_peony'] }],
    wd_garland2: ['Doves & bells garland', 'garland', { keys: ['wd_dove', 'wd_bells'], count: 5 }],
    wd_scatter: ['Romantic scatter', 'scatter', { keys: ['wd_rose', 'wd_butterfly', 'wd_hearts2'] }],
    wd_scatter2: ['Sparkle & sprigs', 'scatter', { keys: ['wd_diamond', 'wd_sprig', 'wd_daisy'] }],
    wd_framerings: ['Rings frame', 'framed', { keys: ['wd_rings'] }],
    wd_frameheart: ['Heart frame', 'framed', { keys: ['wd_hearts2', 'wd_infinity'], sides: true }],
    wd_flourishes: ['Flourishes top & bottom', 'topbottom', { keys: ['wd_flourish'], height: 0.13 }],
    wd_vines: ['Vines top & bottom', 'topbottom', { keys: ['wd_vine'], height: 0.13 }],
    wd_dash: ['Dashed with roses', 'dashframe', { keys: ['wd_rose', 'wd_bouquet'] }],
    wd_dash2: ['Dashed with rings', 'dashframe', { keys: ['wd_diamondring', 'wd_rings'] }],
    wd_bunting: ['Heart bunting', 'bunting', { keys: ['wd_hearts2'] }],
    wd_mrmrsflags: ['MR & MRS flags', 'bunting', { count: 6, letters: 'MR&MRS' }],
    wd_lacescallop: ['Lace scallops', (ctx, W, H, el) => {
      const m = el.margin, r = Math.min(W, H) * 0.05;
      const edge = (x0, y0, x1, y1, nx, ny) => { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(3, Math.round(L / (r * 2))); for (let i = 0; i < n; i++) { const cx = x0 + (x1 - x0) * (i + 0.5) / n, cy = y0 + (y1 - y0) * (i + 0.5) / n, a = Math.atan2(ny, nx);
        ctx.beginPath(); ctx.arc(cx, cy, L / n / 2, a - Math.PI / 2, a + Math.PI / 2); ctx.lineWidth = 2; ctx.stroke(); ctx.beginPath(); ctx.arc(cx + nx * r * 0.3, cy + ny * r * 0.3, 1.6, 0, 6.3); ctx.fill(); } };
      const a = m + r, b = W - m - r, c = m + r, e = H - m - r;
      edge(a, c, b, c, 0, -1); edge(a, e, b, e, 0, 1); edge(a, c, a, e, -1, 0); edge(b, c, b, e, 1, 0);
      ctx.lineWidth = 1.4; ctx.strokeRect(a + 4, c + 4, b - a - 8, e - c - 8);
    }],
    wd_pearls: ['Pearl border', (ctx, W, H, el) => {
      const m = el.margin + 4, r = Math.min(W, H) * 0.022, step = r * 2.6;
      const edge = (x0, y0, x1, y1) => { const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / step)); for (let i = 0; i <= n; i++) { ctx.beginPath(); ctx.arc(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, i % 4 === 0 ? r * 1.4 : r, 0, 6.3); ctx.fill(); } };
      edge(m, m, W - m, m); edge(W - m, m, W - m, H - m); edge(W - m, H - m, m, H - m); edge(m, H - m, m, m);
      ctx.lineWidth = 1.2; ctx.strokeRect(m + r * 3, m + r * 3, W - 2 * (m + r * 3), H - 2 * (m + r * 3));
    }],
    wd_deco: ['Art deco corners', (ctx, W, H, el) => {
      const m = el.margin + 2, s = Math.min(W, H) * 0.2;
      ctx.lineWidth = 2; ctx.strokeRect(m, m, W - 2 * m, H - 2 * m);
      for (const [x, y, sx, sy] of [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]]) {
        ctx.save(); ctx.translate(x, y); ctx.scale(sx, sy); ctx.lineWidth = 1.6;
        for (let k = 1; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(k * 5, s); ctx.lineTo(k * 5, k * 5); ctx.lineTo(s, k * 5); ctx.stroke(); }
        ctx.beginPath(); ctx.moveTo(22, 22); ctx.lineTo(32, 22); ctx.lineTo(22, 32); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    }]
  });

  const templates = K.templates([
    ['Mr & Mrs', 'center', 'wd_flourishes', 'S', 'Mr & Mrs', 'Est. 2026', ['wd_rings']],
    ['Just married', 'left', 'wd_deco', 'S', 'Just\nMarried', 'and happily ever after', ['wd_car']],
    ['Save the date', 'left', 'wd_frameheart', 'P', 'Save the\nDate', '__ · __ · 20__', ['wd_savedate']],
    ['Thank you for celebrating', 'right', 'wd_cornerroses', 'S', 'Thank you', 'for celebrating with us', ['wd_bouquet']],
    ['Wedding favor', 'jar', 'wd_pearls', 'S', 'With Love', 'thank you for sharing our day', ['wd_flourish'], { x: '________ & ________' }],
    ['Love is sweet', 'left', 'wd_dash', 'S', 'Love is\nsweet', 'take a treat', ['wd_cake']],
    ['Happily ever after', 'big', 'wd_lacescallop', 'S', 'Happily\nEver After', '', ['wd_hearts2', 'wd_dove']],
    ['Cheers to love', 'center', 'wd_scatter2', 'P', 'Cheers to Love', 'let’s raise a glass', ['wd_toast']],
    ['Bride & groom', 'flank', 'wd_deco', 'S', 'Bride\n& Groom', '', ['wd_gown', 'wd_tophat']],
    ['Two hearts', 'center', 'wd_garland', 'S', 'Two hearts, one love', '', ['wd_hearts2']],
    ['Doves of love', 'center', 'wd_vines', 'S', 'Love & Peace', 'on our wedding day', ['wd_doveheart']],
    ['She said yes', 'left', 'wd_scatter2', 'S', 'She said\nyes!', '', ['wd_diamondring']],
    ['Engaged', 'center', 'wd_framerings', 'P', 'ENGAGED', 'put a ring on it', ['wd_diamond']],
    ['Bridal shower', 'right', 'wd_scatter', 'S', 'Bridal\nShower', 'in honour of ________', ['wd_gown']],
    ['Bride to be', 'name', 'wd_mrmrsflags', 'S', 'Bride to Be', '', ['wd_diamondring']],
    ['Table number', 'center', 'wd_deco', 'P', 'Table ____', '', ['wd_flourish']],
    ['Place card', 'name', 'wd_vines', 'S', 'Welcome', '', ['wd_sprig'], { x: '________________' }],
    ['Our wedding', 'banner', 'wd_pearls', 'P', 'OUR WEDDING', '________ & ________', ['wd_rose', 'wd_rings', 'wd_rose']],
    ['Wedding bells', 'left', 'wd_garland2', 'S', 'Wedding\nBells', 'ring out the news', ['wd_bells']],
    ['Forever & always', 'center', 'wd_frameheart', 'S', 'Forever & Always', '', ['wd_infinity']],
    ['Love blooms', 'left', 'wd_cornersprig', 'S', 'Love\nblooms', 'here', ['wd_peony']],
    ['Wedding cake', 'right', 'wd_rowhearts', 'P', 'Let them\neat cake', '', ['wd_cake']],
    ['Wedding guest gift', 'tag', 'wd_dash2', 'S', 'With love', '', ['wd_envelope']],
    ['You’re invited', 'row', 'wd_bunting', 'S', 'You’re invited', 'to the wedding of ________ & ________', ['wd_rose', 'wd_rings', 'wd_bouquet']],
    ['RSVP', 'left', 'wd_flourishes', 'P', 'RSVP', 'kindly reply by ________', ['wd_envelope']],
    ['Mr & Mrs script', 'center', 'wd_lacescallop', 'S', '________ & ________', 'are getting married', ['wd_mrmrs']],
    ['Anniversary', 'center', 'wd_frameheart', 'S', 'Happy Anniversary', '__ years of love', ['wd_hearts2_spark']],
    ['Golden anniversary', 'big', 'wd_deco', 'P', '50 Golden\nYears', 'with love, the family', ['wd_rings', 'wd_diamond']],
    ['Silver anniversary', 'big', 'wd_pearls', 'P', '25 Silver\nYears', '', ['wd_rings_badge', 'wd_diamond']],
    ['Love you more', 'left', 'wd_chainhearts', 'S', 'Love you\nmore', '', ['wd_lace']],
    ['Butterfly kisses', 'right', 'wd_scatter', 'S', 'Butterfly\nkisses', '', ['wd_butterfly']],
    ['Rose favor', 'flank', 'wd_lacescallop', 'S', 'Thank\nyou', '', ['wd_rose', 'wd_rose']],
    ['Honeymoon fund', 'jar', 'wd_dash2', 'P', 'Honeymoon Fund', 'every coin helps', ['wd_hearts2'], { x: 'thank you!' }],
    ['Bridesmaid', 'name', 'wd_cornerpeony', 'S', 'Bridesmaid', '', ['wd_bouquet']],
    ['Best man', 'name', 'wd_deco', 'B', 'BEST MAN', '', ['wd_bowtie']],
    ['Groom', 'center', 'wd_framerings', 'P', 'The Groom', '', ['wd_tophat']],
    ['Bride', 'center', 'wd_lacescallop', 'S', 'The Bride', '', ['wd_gown']],
    ['Candle favor', 'left', 'wd_frameheart', 'S', 'Love is\nlight', '', ['wd_candles']],
    ['Wedding wishes', 'big', 'wd_scatter', 'S', 'Wedding\nWishes', 'for ________ & ________', ['wd_dove', 'wd_rose']],
    ['Laurel monogram', 'left', 'wd_pearls', 'P', 'A & B', 'forever begins today', ['wd_laurel']],
    ['Under the arch', 'left', 'wd_vines', 'S', 'I do', 'under the flower arch', ['wd_arch']],
    ['Daisy love', 'row', 'wd_chaindaisy', 'S', 'Love grows here', '', ['wd_daisy', 'wd_hearts2', 'wd_daisy']],
    ['Elegant thanks', 'ribbon', 'wd_deco', 'P', 'Thank you', 'for being part of our story', ['wd_vine', 'wd_flourish']],
    ['Love letter', 'left', 'wd_dash', 'S', 'Love\nletters', 'for the newlyweds', ['wd_envelope']],
    ['Sweet love', 'duo', 'wd_garland', 'S', 'Sweet\nLove', 'candy bar', ['wd_hearts2', 'wd_lace']],
    ['Champagne bar', 'left', 'wd_deco', 'P', 'Champagne\nBar', 'pop, fizz, clink', ['wd_bottle']],
    ['Our love story', 'big', 'wd_flourishes', 'S', 'Our love\nstory', 'chapter one', ['wd_infinity', 'wd_hearts2']],
    ['Diamond sparkle', 'center', 'wd_scatter2', 'P', 'Shine bright', 'like a diamond', ['wd_diamond_spark']],
    ['Wedding bouquet', 'right', 'wd_cornerroses', 'S', 'Something\nborrowed', 'something blue', ['wd_bouquet_badge']]
  ]);

  K.theme({ id: 'wedding', name: 'Wedding', accent: '#8a6d3b', fonts: ['Snell Roundhand', 'Didot', 'Baskerville', 'Apple Chancery', 'Savoye LET', 'Bodoni 72'], decorations, borders, templates });
})();
