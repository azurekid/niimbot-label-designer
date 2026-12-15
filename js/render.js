/*
 * Rendering: design -> pure black/white bitmap.
 *
 * Quality pipeline
 *   1. Draw everything as smooth vectors on a large canvas (label px × scale × supersample).
 *   2. Average each supersample block to grey ("how much of this dot is covered").
 *   3. Quantise to black/white: plain threshold for text and shapes; error-diffusion
 *      dithering (Atkinson or Floyd–Steinberg) for photos, or everywhere in "Dither" mode.
 * For printing scale = 1 (one pixel per printer dot, 8 per mm) and supersample = 4, so edges
 * land on the best possible dot. For the screen the same pipeline runs at display resolution.
 *
 * Element model (units are printer dots, 8 = 1 mm):
 *   common:  { id, type, cx, cy, w, h, rot }      (cx/cy = centre, rot in degrees)
 *   text:    { text, font, size, bold, italic, align, fit, invert, lineHeight }
 *   deco:    { key, outline, flip }
 *   image:   { src, dither: 'atkinson'|'fs'|'none', brightness, contrast, invert }
 *   border:  { key, margin, thickness }           (always covers the whole label)
 */
LD.render = (function () {
  const INK = '#000', PAPER = '#fff';
  const imageCache = new Map();   // src -> HTMLImageElement
  const toneCache = new Map();    // key -> greyscale, adjusted canvas
  let onAssetLoaded = () => {};

  const GENERIC = ['serif', 'sans-serif', 'cursive', 'monospace', 'fantasy'];
  const fontStack = (name) => GENERIC.includes(name) ? name : `"${name}", "Helvetica Neue", Arial, sans-serif`;
  const fontString = (el, size) => `${el.italic ? 'italic ' : ''}${el.bold ? 'bold ' : ''}${size}px ${fontStack(el.font)}`;
  const ALGO = { none: 0, atkinson: 1, fs: 2 };

  /** Older designs stored dither as boolean and `threshold`; map them to the new fields. */
  function imageDither(el) {
    if (el.dither === true || el.dither === undefined) return 'atkinson';
    if (el.dither === false) return 'none';
    return el.dither;
  }

  /* ---------- quantisation ---------- */
  function luminance(ctx, w, h) {
    const d = ctx.getImageData(0, 0, w, h).data, lum = new Float32Array(w * h);
    for (let i = 0, p = 0; p < lum.length; i += 4, p++) {
      const a = d[i + 3] / 255;
      lum[p] = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) * a + 255 * (1 - a);
    }
    return lum;
  }

  function downsample(lum, w, h, f) {
    if (f === 1) return lum;
    const ow = Math.floor(w / f), oh = Math.floor(h / f), out = new Float32Array(ow * oh), n = f * f;
    for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++) {
      let s = 0;
      for (let dy = 0; dy < f; dy++) { const row = (y * f + dy) * w + x * f; for (let dx = 0; dx < f; dx++) s += lum[row + dx]; }
      out[y * ow + x] = s / n;
    }
    return out;
  }

  /**
   * lum: grey values, mask: per-pixel algorithm (0 threshold, 1 Atkinson, 2 Floyd–Steinberg).
   * Returns Uint8Array, 1 = black.
   */
  function quantise(lum, w, h, mask, threshold = 128) {
    const out = new Uint8Array(w * h), buf = Float32Array.from(lum);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const p = y * w + x, v = buf[p], black = v < threshold;
      out[p] = black ? 1 : 0;
      const algo = mask ? mask[p] : 0;
      if (!algo) continue;
      const err = v - (black ? 0 : 255);
      const add = (dx, dy, k) => {
        const xx = x + dx, yy = y + dy;
        if (xx < 0 || xx >= w || yy >= h) return;
        const q = yy * w + xx;
        if (mask[q]) buf[q] += err * k;   // never bleed into crisp areas
      };
      if (algo === 1) { const k = 1 / 8; add(1, 0, k); add(2, 0, k); add(-1, 1, k); add(0, 1, k); add(1, 1, k); add(0, 2, k); }
      else { add(1, 0, 7 / 16); add(-1, 1, 3 / 16); add(0, 1, 5 / 16); add(1, 1, 1 / 16); }
    }
    return out;
  }

  function bitsToCanvas(bits, w, h, canvas) {
    const c = canvas || document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d'), img = ctx.createImageData(w, h), d = img.data;
    for (let p = 0, i = 0; p < bits.length; p++, i += 4) { const v = bits[p] ? 0 : 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
    ctx.putImageData(img, 0, 0);
    return c;
  }

  /** Simple threshold of any canvas (kept for callers that need it). */
  function toMono(canvas, { threshold = 128 } = {}) {
    const ctx = canvas.getContext('2d');
    const bits = quantise(luminance(ctx, canvas.width, canvas.height), canvas.width, canvas.height, null, threshold);
    return bitsToCanvas(bits, canvas.width, canvas.height, canvas);
  }

  /* ---------- elements ---------- */
  function drawText(ctx, el) {
    const lines = String(el.text ?? '').split('\n');
    const lh = el.lineHeight || 1.15;
    const pad = el.invert ? Math.max(4, Math.round(el.h * 0.08)) : 0;
    const maxW = el.w - pad * 2, maxH = el.h - pad * 2;
    let size = el.size || 24;
    ctx.textBaseline = 'middle';
    if (el.fit) {
      let lo = 4, hi = 400;
      while (hi - lo > 0.25) {
        const mid = (lo + hi) / 2;
        ctx.font = fontString(el, mid);
        const wMax = Math.max(...lines.map(l => ctx.measureText(l).width));
        if (wMax <= maxW && lines.length * mid * lh <= maxH) lo = mid; else hi = mid;
      }
      size = lo;
    }
    ctx.font = fontString(el, size);
    if (el.invert) {
      ctx.fillStyle = INK;
      roundRect(ctx, -el.w / 2, -el.h / 2, el.w, el.h, Math.min(el.h / 2, el.radius ?? 6));
      ctx.fill();
    }
    ctx.fillStyle = el.invert ? PAPER : INK;
    ctx.textAlign = el.align || 'center';
    const x = el.align === 'left' ? -el.w / 2 + pad : el.align === 'right' ? el.w / 2 - pad : 0;
    const total = lines.length * size * lh;
    lines.forEach((line, i) => ctx.fillText(line, x, -total / 2 + size * lh * (i + 0.5)));
  }

  function drawDeco(ctx, key, w, h, opts = {}) {
    const d = LD.findDecoration(key);
    if (!d) return;
    const [vw, vh] = d.viewBox;
    ctx.save();
    ctx.translate(-w / 2, -h / 2);
    if (opts.flip) { ctx.translate(w, 0); ctx.scale(-1, 1); }
    ctx.scale(w / vw, h / vh);
    ctx.fillStyle = INK; ctx.strokeStyle = INK;
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    d.draw(ctx, { outline: !!opts.outline, ink: INK, paper: PAPER });
    ctx.restore();
  }

  function getImage(src) {
    let img = imageCache.get(src);
    if (!img) {
      img = new Image();
      img.onload = () => onAssetLoaded();
      img.src = src;
      imageCache.set(src, img);
    }
    return img.complete && img.naturalWidth ? img : null;
  }

  /** Greyscale + brightness/contrast/invert, at the image's own resolution (cached). */
  function toned(img, el) {
    const b = el.brightness ?? 100, c = el.contrast ?? 100, inv = !!el.invert;
    const key = [el.src.length, el.src.slice(-40), b, c, inv].join('|');
    let cv = toneCache.get(key);
    if (cv) return cv;
    cv = document.createElement('canvas');
    cv.width = img.naturalWidth; cv.height = img.naturalHeight;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = PAPER; ctx.fillRect(0, 0, cv.width, cv.height);
    ctx.drawImage(img, 0, 0);
    const data = ctx.getImageData(0, 0, cv.width, cv.height), d = data.data;
    const bf = b / 100, cf = c / 100;
    for (let i = 0; i < d.length; i += 4) {
      const a = d[i + 3] / 255;
      let l = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) * a + 255 * (1 - a);
      l = ((l * bf) - 128) * cf + 128;
      if (inv) l = 255 - l;
      l = Math.max(0, Math.min(255, l));
      d[i] = d[i + 1] = d[i + 2] = l; d[i + 3] = 255;
    }
    ctx.putImageData(data, 0, 0);
    if (toneCache.size > 30) toneCache.clear();
    toneCache.set(key, cv);
    return cv;
  }

  function imageFit(img, el) {
    const s = Math.min(el.w / img.naturalWidth, el.h / img.naturalHeight);
    return [img.naturalWidth * s, img.naturalHeight * s];
  }

  function drawImageEl(ctx, el) {
    const img = getImage(el.src);
    if (!img) { ctx.strokeStyle = INK; ctx.setLineDash([4, 4]); ctx.strokeRect(-el.w / 2, -el.h / 2, el.w, el.h); return; }
    const [iw, ih] = imageFit(img, el);
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(toned(img, el), -iw / 2, -ih / 2, iw, ih);
  }

  function drawElement(ctx, el, size) {
    if (el.hidden) return;
    ctx.save();
    if (el.type === 'border') {
      const b = LD.findBorder(el.key);
      ctx.fillStyle = INK; ctx.strokeStyle = INK; ctx.lineJoin = 'round';
      if (b) b.draw(ctx, size.widthPx, size.heightPx, el, api);
      ctx.restore();
      return;
    }
    ctx.translate(el.cx, el.cy);
    ctx.rotate((el.rot || 0) * Math.PI / 180);
    if (el.type === 'text') drawText(ctx, el);
    else if (el.type === 'deco') drawDeco(ctx, el.key, el.w, el.h, el);
    else if (el.type === 'image') drawImageEl(ctx, el);
    ctx.restore();
  }

  /** Which pixels get dithered, and how. */
  function ditherMask(design, size, scale, w, h) {
    const globalAlgo = design.output?.mode === 'dither' ? ALGO.fs : 0;
    const images = design.elements.filter(e => e.type === 'image' && !e.hidden && imageDither(e) !== 'none');
    if (!images.length && !globalAlgo) return null;
    const mask = new Uint8Array(w * h).fill(globalAlgo);
    if (!images.length) return mask;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    for (const el of images) {
      const img = getImage(el.src);
      const [iw, ih] = img ? imageFit(img, el) : [el.w, el.h];
      ctx.save(); ctx.translate(el.cx, el.cy); ctx.rotate((el.rot || 0) * Math.PI / 180);
      ctx.fillStyle = `rgb(${ALGO[imageDither(el)]},0,0)`;
      ctx.fillRect(-iw / 2, -ih / 2, iw, ih);
      ctx.restore();
    }
    const d = ctx.getImageData(0, 0, w, h).data;
    for (let p = 0, i = 0; p < mask.length; p++, i += 4) if (d[i + 3] > 127) mask[p] = d[i] || mask[p];
    return mask;
  }

  /**
   * Render a design to a pure black & white canvas.
   * scale: output pixels per printer dot (1 = exact print). supersample: extra internal resolution.
   */
  function renderDesign(design, size, { scale = 1, supersample = 4, mono = true, canvas } = {}) {
    const ow = Math.round(size.widthPx * scale), oh = Math.round(size.heightPx * scale);
    const f = mono ? supersample : 1;
    const hi = document.createElement('canvas');
    hi.width = ow * f; hi.height = oh * f;
    const ctx = hi.getContext('2d');
    ctx.fillStyle = PAPER; ctx.fillRect(0, 0, hi.width, hi.height);
    ctx.setTransform(scale * f, 0, 0, scale * f, 0, 0);
    for (const el of design.elements) drawElement(ctx, el, size);
    if (!mono) return hi;
    const lum = downsample(luminance(ctx, hi.width, hi.height), hi.width, hi.height, f);
    const bits = quantise(lum, ow, oh, ditherMask(design, size, scale, ow, oh), design.output?.threshold ?? 128);
    return bitsToCanvas(bits, ow, oh, canvas);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Helpers handed to theme border/decoration code.
  const api = {
    INK, PAPER, roundRect,
    /** Draw decoration `key` centred at (x,y), fitting a box `size` px high. */
    deco(ctx, key, x, y, size, { rot = 0, outline = false, flip = false } = {}) {
      const d = LD.findDecoration(key);
      if (!d) return;
      const [vw, vh] = d.viewBox;
      const h = size, w = size * vw / vh;
      ctx.save();
      ctx.translate(x, y); ctx.rotate(rot * Math.PI / 180);
      drawDeco(ctx, key, w, h, { outline, flip });
      ctx.restore();
    }
  };
  LD.api = api;

  return {
    renderDesign, toMono, drawDeco, fontStack, api, imageDither,
    set onAssetLoaded(fn) { onAssetLoaded = fn; }
  };
})();
