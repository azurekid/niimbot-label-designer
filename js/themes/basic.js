/*
 * Basic shapes and borders available in every theme (hidden from the theme picker).
 * Decoration contract: draw(ctx, o) in viewBox units, ink already set to black.
 *   o.outline -> user picked "outline" style; o.ink / o.paper -> '#000' / '#fff'.
 */
LD.registerTheme({
  id: 'basic',
  name: 'Basic',
  hidden: true,
  decorations: {
    rect: {
      name: 'Rectangle', viewBox: [100, 60],
      draw(ctx, o) { if (o.outline) { ctx.lineWidth = 4; ctx.strokeRect(2, 2, 96, 56); } else ctx.fillRect(0, 0, 100, 60); }
    },
    circle: {
      name: 'Circle', viewBox: [100, 100],
      draw(ctx, o) { ctx.beginPath(); ctx.arc(50, 50, o.outline ? 47 : 50, 0, Math.PI * 2); o.outline ? (ctx.lineWidth = 5, ctx.stroke()) : ctx.fill(); }
    },
    line: {
      name: 'Line', viewBox: [200, 10],
      draw(ctx, o) {
        if (o.outline) ctx.setLineDash([10, 8]);
        ctx.lineWidth = 4; ctx.lineCap = 'butt';
        ctx.beginPath(); ctx.moveTo(0, 5); ctx.lineTo(200, 5); ctx.stroke();
      }
    },
    heart: {
      name: 'Heart', viewBox: [100, 90],
      draw(ctx, o) {
        ctx.beginPath();
        ctx.moveTo(50, 86);
        ctx.bezierCurveTo(10, 60, 0, 40, 4, 24);
        ctx.bezierCurveTo(10, 2, 42, 0, 50, 22);
        ctx.bezierCurveTo(58, 0, 90, 2, 96, 24);
        ctx.bezierCurveTo(100, 40, 90, 60, 50, 86);
        ctx.closePath();
        o.outline ? (ctx.lineWidth = 5, ctx.stroke()) : ctx.fill();
      }
    }
  },
  borders: {
    line: {
      name: 'Line',
      draw(ctx, W, H, el) {
        const m = el.margin, t = el.thickness;
        ctx.lineWidth = t; ctx.strokeRect(m + t / 2, m + t / 2, W - 2 * m - t, H - 2 * m - t);
      }
    },
    double: {
      name: 'Double',
      draw(ctx, W, H, el) {
        const m = el.margin, t = el.thickness;
        ctx.lineWidth = t; ctx.strokeRect(m + t / 2, m + t / 2, W - 2 * m - t, H - 2 * m - t);
        const g = m + t + Math.max(3, t);
        ctx.lineWidth = Math.max(1.5, t / 2);
        ctx.strokeRect(g, g, W - 2 * g, H - 2 * g);
      }
    },
    rounded: {
      name: 'Rounded',
      draw(ctx, W, H, el, api) {
        const m = el.margin, t = el.thickness;
        ctx.lineWidth = t;
        api.roundRect(ctx, m + t / 2, m + t / 2, W - 2 * m - t, H - 2 * m - t, Math.min(H / 4, 20));
        ctx.stroke();
      }
    },
    dashed: {
      name: 'Dashed',
      draw(ctx, W, H, el) {
        const m = el.margin, t = el.thickness;
        ctx.lineWidth = t; ctx.setLineDash([t * 3, t * 2]);
        ctx.strokeRect(m + t / 2, m + t / 2, W - 2 * m - t, H - 2 * m - t);
      }
    },
    dotted: {
      name: 'Dotted',
      draw(ctx, W, H, el) {
        const r = Math.max(1.5, el.thickness / 2 + 0.5), m = el.margin + r;
        const step = r * 3.2;
        const dots = (x0, y0, x1, y1) => {
          const len = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(len / step));
          for (let i = 0; i < n; i++) {
            const k = i / n;
            ctx.beginPath(); ctx.arc(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, r, 0, Math.PI * 2); ctx.fill();
          }
        };
        dots(m, m, W - m, m); dots(W - m, m, W - m, H - m); dots(W - m, H - m, m, H - m); dots(m, H - m, m, m);
      }
    }
  }
});
