/* Editor UI: selection, dragging, properties, layers, export, printing. */
(function () {
  const $ = (id) => document.getElementById(id);
  const STORAGE_KEY = 'ld.design.v1';
  let PAD = 40; // overlay extends this many CSS px around the label (room for handles)
  const isSmall = () => window.innerWidth <= 900;

  let design = null;
  let selId = null;
  let history = [], future = [], lastCheckpoint = 0;
  let drag = null, guides = [];
  const COARSE = matchMedia('(pointer: coarse)').matches;
  const HIT = COARSE ? 20 : 9;   // handle grab radius in CSS px

  const uid = () => Math.random().toString(36).slice(2, 9);
  const size = () => LD.getSize(design.sizeId);
  const theme = () => LD.getTheme(design.themeId);
  const sel = () => design.elements.find(e => e.id === selId) || null;
  const mm = (px) => +(px / size().dpmm).toFixed(1);
  const pxOf = (v) => v * size().dpmm;

  /* ---------------- fonts ---------------- */
  const COMMON_FONTS = ['Helvetica Neue', 'Arial', 'Arial Black', 'Avenir Next', 'Futura', 'Gill Sans', 'Georgia', 'Times New Roman',
    'Baskerville', 'Didot', 'Courier New', 'American Typewriter', 'Impact', 'Verdana', 'Trebuchet MS', 'Comic Sans MS', 'Segoe UI', 'Segoe Script', 'Roboto'];
  const fontOk = (() => {
    const c = document.createElement('canvas').getContext('2d'), probe = 'mmmmmmmmmlliWW@#0';
    const base = {};
    for (const g of ['monospace', 'serif', 'sans-serif']) { c.font = `60px ${g}`; base[g] = c.measureText(probe).width; }
    const cache = {};
    return (f) => cache[f] ??= ['monospace', 'serif', 'sans-serif'].some(g => { c.font = `60px "${f}", ${g}`; return c.measureText(probe).width !== base[g]; });
  })();
  function fontList() {
    const seen = new Set(), out = [];
    for (const f of [...theme().fonts, ...COMMON_FONTS]) if (!seen.has(f) && fontOk(f)) { seen.add(f); out.push(f); }
    if (!out.length) out.push('sans-serif');
    return out;
  }
  const defaultFont = () => fontList()[0];
  // Template fonts that are not installed fall back to the first available theme font.
  // Fonts may be given as a chain "Mac font|Windows font|generic": the first installed one wins.
  const GENERIC = ['serif', 'sans-serif', 'cursive', 'monospace', 'fantasy'];
  const resolveFont = (f) => {
    for (const c of String(f || '').split('|').map(x => x.trim()).filter(Boolean)) if (GENERIC.includes(c) || fontOk(c)) return c;
    return defaultFont();
  };

  /* ---------------- history & persistence ---------------- */
  function checkpoint(coalesceKey) {
    const now = Date.now();
    if (coalesceKey && coalesceKey === checkpoint.lastKey && now - lastCheckpoint < 800) { lastCheckpoint = now; return; }
    checkpoint.lastKey = coalesceKey; lastCheckpoint = now;
    history.push(JSON.stringify(design));
    if (history.length > 100) history.shift();
    future = [];
  }
  function undo() { if (!history.length) return; future.push(JSON.stringify(design)); load(JSON.parse(history.pop()), false); }
  function redo() { if (!future.length) return; history.push(JSON.stringify(design)); load(JSON.parse(future.pop()), false); }

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(design)); } catch (e) { console.warn('Autosave failed', e); }
  }

  function load(d, resetHistory = true) {
    design = Object.assign({ version: 1, sizeId: LD.sizes[0].id, themeId: 'christmas', elements: [], output: { mode: 'threshold', threshold: 128 } }, d);
    design.output = Object.assign({ mode: 'threshold', threshold: 128 }, design.output);
    design.elements.forEach(e => { e.id ||= uid(); });
    if (!design.elements.some(e => e.id === selId)) selId = null;
    if (resetHistory) { history = []; future = []; }
    syncTopbar();
    buildPalette();
    changed(true);
  }

  function changed(rebuildProps = false) {
    render();
    if (rebuildProps) buildProps();
    save();
  }

  /* ---------------- rendering ---------------- */
  const view = $('view'), overlay = $('overlay'), labelBox = $('labelBox'), stageWrap = $('stageWrap');

  let rafId = 0;
  /** Coalesce many render requests (e.g. while dragging) into one per frame. */
  function requestRender() {
    if (rafId) return;
    rafId = requestAnimationFrame(() => { rafId = 0; render(); });
  }

  function render() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    const s = size();
    layout();
    const dots = $('viewMode').value === 'dots';
    if (dots) {
      // exactly the printed bitmap, one screen block per printer dot
      LD.render.renderDesign(design, s, { scale: 1, canvas: view });
      view.style.imageRendering = 'pixelated';
    } else {
      // same black & white pipeline, but at screen resolution: crisp instead of blocky
      const dpr = window.devicePixelRatio || 1;
      const sc = Math.max(1, Math.min(8, labelBox.getBoundingClientRect().width * dpr / s.widthPx));
      LD.render.renderDesign(design, s, { scale: sc, supersample: sc < 3 ? 2 : 1, canvas: view });
      view.style.imageRendering = 'auto';
    }
    drawOverlay();
    buildLayers();
    $('dims').textContent = `${s.widthMm} × ${s.heightMm} mm · ${s.widthPx} × ${s.heightPx} px · 203 dpi`;
    $('exportInfo').textContent = `PNG: ${s.widthPx} × ${s.heightPx} px, 1-bit black & white, tagged 203 dpi (prints at ${s.widthMm} × ${s.heightMm} mm).`;
  }

  function layout() {
    PAD = window.innerWidth < 600 ? 24 : 40;
    const s = size(), z = $('zoomSel').value;
    if (z === 'fit') {
      const aw = stageWrap.clientWidth - PAD * 2 - (isSmall() ? 0 : 20);
      const ah = isSmall() ? window.innerHeight * 0.42 - PAD * 2 : stageWrap.clientHeight - PAD * 2 - 20;
      const k = Math.max(0.5, Math.min(aw / s.widthPx, ah / s.heightPx, 4));
      labelBox.style.width = s.widthPx * k + 'px'; labelBox.style.height = s.heightPx * k + 'px';
    } else {
      const f = z === 'actual' ? 1 : +z;
      labelBox.style.width = s.widthMm * f + 'mm'; labelBox.style.height = s.heightMm * f + 'mm';
    }
    labelBox.style.margin = PAD + 'px';
    const r = labelBox.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    overlay.width = Math.round((r.width + PAD * 2) * dpr);
    overlay.height = Math.round((r.height + PAD * 2) * dpr);
    Object.assign(overlay.style, { inset: 'auto', left: -PAD + 'px', top: -PAD + 'px', width: r.width + PAD * 2 + 'px', height: r.height + PAD * 2 + 'px' });
  }

  const scale = () => labelBox.getBoundingClientRect().width / size().widthPx;

  function corners(el) {
    const a = (el.rot || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy]) => {
      const lx = sx * el.w / 2, ly = sy * el.h / 2;
      return { sx, sy, x: el.cx + lx * c - ly * s, y: el.cy + lx * s + ly * c };
    });
  }
  function rotHandle(el, k) {
    const a = (el.rot || 0) * Math.PI / 180, d = el.h / 2 + (COARSE ? 34 : 22) / k;
    return { x: el.cx + Math.sin(a) * d, y: el.cy - Math.cos(a) * d };
  }

  /* toolbar under the label for the selected element (the only easy way to delete on a touch screen) */
  function updateSelbar() {
    const el = sel(), bar = $('selbar');
    bar.hidden = !el;
    if (!el) return;
    const d = el.type === 'deco' && LD.findDecoration(el.key);
    const b = el.type === 'border' && LD.findBorder(el.key);
    $('selName').textContent = el.type === 'text' ? '“' + String(el.text || '').split('\n')[0].slice(0, 24) + '”'
      : d ? d.name : b ? 'Border: ' + b.name : el.type === 'image' ? 'Image' : el.type === 'shape' ? 'Shape' : el.type;
    $('selDup').hidden = el.type === 'border';
  }
  $('selDel').addEventListener('click', () => { const el = sel(); if (el) removeEl(el); });
  $('selDup').addEventListener('click', () => { const el = sel(); if (el) duplicate(el); });
  $('selDone').addEventListener('click', () => { selId = null; changed(true); });

  function drawOverlay() {
    updateSelbar();
    const dpr = window.devicePixelRatio || 1, k = scale();
    const ctx = overlay.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, overlay.width, overlay.height);
    ctx.setTransform(dpr, 0, 0, dpr, PAD * dpr, PAD * dpr);
    const S = size();
    const T = (x, y) => [x * k, y * k];

    // printhead edge guide
    const head = Math.min(LD.niimbot.headDots() * S.dpmm / LD.niimbot.dpmm(), S.widthPx - 2 * (+$('btSide').value || 0) * S.dpmm); // printable width in label px
    if ($('showSafe').checked && !$('btFit').checked && S.widthPx > head) {
      const e = (S.widthPx - head) / 2;
      ctx.save(); ctx.strokeStyle = 'rgba(0,120,255,.55)'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1;
      for (const x of [e, S.widthPx - e]) { ctx.beginPath(); ctx.moveTo(...T(x, 0)); ctx.lineTo(...T(x, S.heightPx)); ctx.stroke(); }
      ctx.restore();
    }
    // snap guides
    ctx.save(); ctx.strokeStyle = '#e0007a'; ctx.lineWidth = 1;
    for (const g of guides) {
      ctx.beginPath();
      if (g.x !== undefined) { ctx.moveTo(...T(g.x, 0)); ctx.lineTo(...T(g.x, S.heightPx)); }
      else { ctx.moveTo(...T(0, g.y)); ctx.lineTo(...T(S.widthPx, g.y)); }
      ctx.stroke();
    }
    ctx.restore();

    const el = sel();
    if (!el) return;
    ctx.strokeStyle = '#1f7aff'; ctx.lineWidth = 1.5;
    if (el.type === 'border') {
      ctx.setLineDash([5, 4]); ctx.strokeRect(1, 1, S.widthPx * k - 2, S.heightPx * k - 2); return;
    }
    const cs = corners(el);
    ctx.beginPath(); cs.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p.x * k, p.y * k)); ctx.closePath(); ctx.stroke();
    const rh = rotHandle(el, k), top = { x: (cs[0].x + cs[1].x) / 2, y: (cs[0].y + cs[1].y) / 2 };
    ctx.beginPath(); ctx.moveTo(top.x * k, top.y * k); ctx.lineTo(rh.x * k, rh.y * k); ctx.stroke();
    ctx.fillStyle = '#fff';
    for (const p of cs) { ctx.beginPath(); ctx.rect(p.x * k - HIT * 0.6, p.y * k - HIT * 0.6, HIT * 1.2, HIT * 1.2); ctx.fill(); ctx.stroke(); }
    ctx.beginPath(); ctx.arc(rh.x * k, rh.y * k, HIT * 0.7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  /* ---------------- pointer interaction ---------------- */
  function toLabel(ev) {
    const r = labelBox.getBoundingClientRect(), k = r.width / size().widthPx;
    return { x: (ev.clientX - r.left) / k, y: (ev.clientY - r.top) / k, k };
  }
  function local(el, p) {
    const a = -(el.rot || 0) * Math.PI / 180, dx = p.x - el.cx, dy = p.y - el.cy;
    return { x: dx * Math.cos(a) - dy * Math.sin(a), y: dx * Math.sin(a) + dy * Math.cos(a) };
  }
  function hit(p) {
    for (let i = design.elements.length - 1; i >= 0; i--) {
      const el = design.elements[i];
      if (el.hidden || el.type === 'border' || el.locked) continue;
      const l = local(el, p);
      if (Math.abs(l.x) <= el.w / 2 + 2 && Math.abs(l.y) <= el.h / 2 + 2) return el;
    }
    return null;
  }

  overlay.addEventListener('pointerdown', (ev) => {
    const p = toLabel(ev), k = p.k;
    const el = sel();
    let mode = null;
    if (el && el.type !== 'border') {
      const near = (q) => Math.hypot((q.x - p.x) * k, (q.y - p.y) * k) < HIT;
      if (near(rotHandle(el, k))) mode = { kind: 'rotate' };
      else { const c = corners(el).find(near); if (c) mode = { kind: 'resize', sx: c.sx, sy: c.sy }; }
    }
    let target = el;
    if (!mode) {
      target = hit(p);
      if (!target) { selId = null; drawOverlay(); buildProps(); buildLayers(); return; }
      if (target.id !== selId) { selId = target.id; buildProps(); }
      mode = { kind: 'move' };
    }
    checkpoint();
    drag = Object.assign(mode, { start: p, orig: JSON.parse(JSON.stringify(target)), el: target, moved: false });
    overlay.setPointerCapture(ev.pointerId);
    render();
  });

  overlay.addEventListener('pointermove', (ev) => {
    const p = toLabel(ev);
    if (!drag) {
      const el = sel();
      let cur = hit(p) ? 'move' : 'default';
      if (el && el.type !== 'border') {
        const near = (q) => Math.hypot((q.x - p.x) * p.k, (q.y - p.y) * p.k) < HIT;
        if (near(rotHandle(el, p.k))) cur = 'grab';
        else if (corners(el).some(near)) cur = 'nwse-resize';
      }
      overlay.style.cursor = cur;
      return;
    }
    const { el, orig, start } = drag, S = size();
    drag.moved = true;
    guides = [];
    if (drag.kind === 'move') {
      let cx = orig.cx + p.x - start.x, cy = orig.cy + p.y - start.y;
      const snap = 4 / p.k * 2;
      if (Math.abs(cx - S.widthPx / 2) < snap) { cx = S.widthPx / 2; guides.push({ x: cx }); }
      if (Math.abs(cy - S.heightPx / 2) < snap) { cy = S.heightPx / 2; guides.push({ y: cy }); }
      if (ev.altKey) guides = [];
      el.cx = Math.round(cx * 2) / 2; el.cy = Math.round(cy * 2) / 2;
    } else if (drag.kind === 'rotate') {
      let a = Math.atan2(p.x - orig.cx, -(p.y - orig.cy)) * 180 / Math.PI;
      if (ev.shiftKey) a = Math.round(a / 15) * 15;
      else for (const s of [0, 90, 180, -90, -180]) if (Math.abs(a - s) < 3) a = s;
      el.rot = Math.round(a);
    } else if (drag.kind === 'resize') {
      const a = (orig.rot || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      const lp = local(orig, p);
      const opp = { x: -drag.sx * orig.w / 2, y: -drag.sy * orig.h / 2 };
      let nw = Math.max(6, Math.abs(lp.x - opp.x)), nh = Math.max(6, Math.abs(lp.y - opp.y));
      const keepRatio = (el.type === 'deco' || el.type === 'image') !== ev.shiftKey;
      if (keepRatio) { const f = Math.max(nw / orig.w, nh / orig.h); nw = orig.w * f; nh = orig.h * f; }
      const ncx = opp.x + drag.sx * nw / 2, ncy = opp.y + drag.sy * nh / 2;
      el.w = Math.round(nw); el.h = Math.round(nh);
      el.cx = orig.cx + ncx * c - ncy * s; el.cy = orig.cy + ncx * s + ncy * c;
      if (el.type === 'text' && !el.fit) el.size = Math.max(4, Math.round(orig.size * (keepRatio ? nh / orig.h : 1)));
    }
    requestRender();
  });

  function endDrag() {
    if (!drag) return;
    if (!drag.moved) history.pop(); // a click without change shouldn't add undo steps
    drag = null; guides = [];
    changed(true);
  }
  overlay.addEventListener('pointerup', endDrag);
  overlay.addEventListener('pointercancel', endDrag);
  overlay.addEventListener('dblclick', () => {
    const el = sel();
    if (el && el.type === 'text') { const ta = document.querySelector('#props textarea'); if (ta) { ta.focus(); ta.select(); } }
  });

  /* ---------------- keyboard ---------------- */
  document.addEventListener('keydown', (ev) => {
    const tag = (ev.target.tagName || '').toLowerCase();
    if (['input', 'textarea', 'select'].includes(tag)) return;
    const mod = ev.metaKey || ev.ctrlKey;
    if (mod && ev.key.toLowerCase() === 'z') { ev.preventDefault(); ev.shiftKey ? redo() : undo(); return; }
    if (mod && ev.key.toLowerCase() === 'y') { ev.preventDefault(); redo(); return; }
    const el = sel();
    if (!el) return;
    if (ev.key === 'Delete' || ev.key === 'Backspace') { ev.preventDefault(); removeEl(el); }
    else if (mod && ev.key.toLowerCase() === 'd') { ev.preventDefault(); duplicate(el); }
    else if (ev.key.startsWith('Arrow') && el.type !== 'border') {
      ev.preventDefault();
      checkpoint('nudge');
      const d = ev.shiftKey ? 8 : 1;
      if (ev.key === 'ArrowLeft') el.cx -= d; if (ev.key === 'ArrowRight') el.cx += d;
      if (ev.key === 'ArrowUp') el.cy -= d; if (ev.key === 'ArrowDown') el.cy += d;
      changed(true);
    } else if (ev.key === 'Escape') { selId = null; changed(true); }
  });

  /* ---------------- element ops ---------------- */
  function addEl(el, { bottom = false } = {}) {
    checkpoint();
    el.id = uid();
    bottom ? design.elements.unshift(el) : design.elements.push(el);
    selId = el.id;
    changed(true);
    if (isSmall()) showTab('edit');
  }
  function removeEl(el) {
    checkpoint();
    design.elements = design.elements.filter(e => e !== el);
    selId = null; changed(true);
  }
  function duplicate(el) {
    if (el.type === 'border') return;
    const c = JSON.parse(JSON.stringify(el));
    c.cx += 8; c.cy += 8;
    addEl(c);
  }
  function move(el, dir) {
    const a = design.elements, i = a.indexOf(el), j = i + dir;
    if (j < 0 || j >= a.length) return;
    checkpoint();
    [a[i], a[j]] = [a[j], a[i]];
    changed(true);
  }

  function addText() {
    const S = size();
    addEl({ type: 'text', text: 'Your text', font: defaultFont(), size: Math.round(S.heightPx * 0.2), bold: false, italic: false, align: 'center',
      fit: true, invert: false, lineHeight: 1.1, cx: S.widthPx / 2, cy: S.heightPx / 2, w: Math.round(S.widthPx * 0.7), h: Math.round(S.heightPx * 0.3), rot: 0 });
  }
  function addDeco(key) {
    const d = LD.findDecoration(key), S = size();
    const h = Math.round(S.heightPx * (key === 'line' ? 0.05 : 0.4)), w = Math.round(h * d.viewBox[0] / d.viewBox[1]);
    const k = key === 'line' ? 1 : Math.min(1, S.widthPx * 0.9 / w); // wide pieces (garlands) shrink but keep their shape
    addEl({ type: 'deco', key, cx: S.widthPx / 2, cy: S.heightPx / 2, w: key === 'line' ? Math.min(w, S.widthPx * 0.8) : w * k, h: key === 'line' ? Math.max(3, h) : h * k, rot: 0, outline: false, flip: false });
  }
  function setBorder(key) {
    const existing = design.elements.find(e => e.type === 'border');
    if (existing) { checkpoint(); existing.key = key; selId = existing.id; changed(true); }
    else addEl({ type: 'border', key, margin: 6, thickness: 3, cx: 0, cy: 0, w: 0, h: 0, rot: 0 }, { bottom: true });
  }

  function applyTemplate(tpl) {
    lastTemplate = tpl;
    const els = tpl.build(size()).map(e => {
      e.id = uid();
      if (e.type === 'text') e.font = resolveFont(e.font);
      return e;
    });
    checkpoint();
    design.elements = els;
    selId = null;
    changed(true);
  }

  $('addImage').addEventListener('change', (ev) => {
    const f = ev.target.files[0]; ev.target.value = '';
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // downscale so the design stays small enough for autosave
        const max = 1200, k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        const cx = c.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, c.width, c.height);
        cx.drawImage(img, 0, 0, c.width, c.height);
        const S = size(), h = S.heightPx * 0.7, w = h * c.width / c.height;
        const fit = Math.min(1, S.widthPx * 0.9 / w);
        addEl({ type: 'image', src: c.toDataURL('image/png'), dither: 'atkinson', brightness: 100, contrast: 100, invert: false,
          cx: S.widthPx / 2, cy: S.heightPx / 2, w: Math.round(w * fit), h: Math.round(h * fit), rot: 0 });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(f);
  });
  LD.render.onAssetLoaded = () => render();

  /* ---------------- palette (left panel) ---------------- */
  function tile(label, drawFn, onClick, w = 64, h = 64) {
    const b = document.createElement('button');
    b.className = 'tile'; b.type = 'button'; b.title = label;
    const c = document.createElement('canvas');
    c.width = w * 4; c.height = h * 4; // drawn at 4× so tiles stay sharp when the tile-size slider enlarges them
    const ctx = c.getContext('2d');
    ctx.scale(4, 4); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
    drawFn(ctx, w, h);
    b.append(c, Object.assign(document.createElement('span'), { textContent: label }));
    b.addEventListener('click', onClick);
    return b;
  }
  function decoTiles(container, decos) {
    container.innerHTML = '';
    for (const [key, d] of Object.entries(decos)) {
      container.append(tile(d.name, (ctx, w, h) => {
        const [vw, vh] = d.viewBox, f = Math.min(48 / vw, 48 / vh);
        ctx.save(); ctx.translate(w / 2, h / 2);
        LD.render.drawDeco(ctx, key, vw * f, vh * f, {});
        ctx.restore();
      }, () => addDeco(key)));
    }
  }
  function buildPalette() {
    const t = theme();
    document.documentElement.style.setProperty('--accent', t.accent);
    $('decoTitle').textContent = `${t.name} decorations`;
    decoTiles($('decoGrid'), t.decorations);
    decoTiles($('shapeGrid'), LD.getTheme('basic').decorations);
    const bg = $('borderGrid'); bg.innerHTML = '';
    const S = size();
    const all = Object.assign({}, t.borders, LD.getTheme('basic').borders);
    for (const [key, b] of Object.entries(all)) {
      bg.append(tile(b.name, (ctx, w, h) => {
        const k = Math.min(w / S.widthPx, h / S.heightPx);
        ctx.save(); ctx.translate((w - S.widthPx * k) / 2, (h - S.heightPx * k) / 2); ctx.scale(k, k);
        ctx.fillStyle = '#000'; ctx.strokeStyle = '#000';
        b.draw(ctx, S.widthPx, S.heightPx, { margin: 6, thickness: 3 }, LD.api);
        ctx.restore();
      }, () => setBorder(key), 104, 64));
    }
    bg.append(tile('No border', (ctx, w, h) => { ctx.fillStyle = '#999'; ctx.font = '11px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('none', w / 2, h / 2 + 4); }, () => {
      const b = design.elements.find(e => e.type === 'border'); if (b) removeEl(b);
    }, 104, 64));
  }

  /* ---------------- template gallery ---------------- */
  let lastTemplate = null, galJob = 0;
  function openGallery() {
    const dlg = $('gallery');
    $('galSearch').value = '';
    fillGallery();
    if (!dlg.open) dlg.showModal();
    if (!isSmall()) $('galSearch').focus();
  }
  function fillGallery() {
    const grid = $('galGrid'), S = size(), t = theme(), q = $('galSearch').value.trim().toLowerCase();
    themeChips($('galThemes'), t.id, (id) => { setTheme(id); fillGallery(); });
    const job = ++galJob, list = t.templates.filter(tpl => !q || tpl.name.toLowerCase().includes(q));
    grid.innerHTML = '';
    $('galInfo').textContent = `${list.length} for ${S.name}`;
    const cards = list.map(tpl => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'gal-card' + (tpl === lastTemplate ? ' current' : '');
      const c = document.createElement('canvas'); c.width = 2 * 220; c.height = Math.round(2 * 220 * S.heightPx / S.widthPx);
      b.append(c, Object.assign(document.createElement('span'), { textContent: tpl.name }));
      b.addEventListener('click', () => { $('gallery').close(); applyTemplate(tpl); });
      grid.append(b);
      return [tpl, c];
    });
    // Render the previews a few at a time so the dialog opens at once.
    let i = 0;
    const step = () => {
      if (job !== galJob) return;
      const end = Math.min(cards.length, i + 3);
      for (; i < end; i++) {
        const [tpl, c] = cards[i];
        try {
          const els = tpl.build(S).map((e, k) => { e.id = 'g' + k; if (e.type === 'text') e.font = resolveFont(e.font); return e; });
          const img = LD.render.renderDesign({ elements: els, output: { mode: 'sharp', threshold: 128 } }, S, { scale: c.width / S.widthPx, supersample: 2 });
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        } catch (e) { console.warn('Template preview failed', tpl.name, e); }
      }
      if (i < cards.length) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  $('openGallery').addEventListener('click', openGallery);
  $('galClose').addEventListener('click', () => $('gallery').close());
  $('galSearch').addEventListener('input', fillGallery);
  $('gallery').addEventListener('click', (e) => { if (e.target === $('gallery')) $('gallery').close(); }); // click on the backdrop

  /* ---------------- new-label wizard (guided path) ---------------- */
  const wz = { step: 0, sizeId: null, themeId: null, tpl: undefined, applied: null };
  const STEPS = 4;
  function previewTemplate(tpl, S, canvas) {
    const els = tpl ? tpl.build(S).map((e, k) => { e.id = 'w' + k; if (e.type === 'text') e.font = resolveFont(e.font); return e; }) : [];
    const img = LD.render.renderDesign({ elements: els, output: { mode: 'sharp', threshold: 128 } }, S, { scale: canvas.width / S.widthPx, supersample: 2 });
    const ctx = canvas.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  }
  function previewDesign(canvas, maxW = 900) {
    const S = size(), k = maxW / S.widthPx;
    canvas.width = maxW; canvas.height = Math.round(S.heightPx * k);
    const img = LD.render.renderDesign(design, S, { scale: k, supersample: 2 });
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
  }
  function openWizard() {
    Object.assign(wz, { step: 0, sizeId: design.sizeId, themeId: design.themeId, tpl: undefined, applied: null });
    $('wzSearch').value = '';
    showWizardStep(0);
    if (!$('wizard').open) $('wizard').showModal();
  }
  function wizardCanLeave(step) {
    if (step === 1 && wz.tpl === undefined) return 'Pick a design (or “Empty label”) to continue.';
    return '';
  }
  function applyWizardChoice() {
    const key = wz.sizeId + '|' + wz.themeId + '|' + (wz.tpl ? wz.tpl.name : '(empty)');
    if (wz.applied === key) return; // same choice as before: keep the text already typed
    wz.applied = key;
    checkpoint();
    design.sizeId = wz.sizeId; design.themeId = wz.themeId;
    syncTopbar(); buildPalette();
    if (wz.tpl) applyTemplate(wz.tpl);
    else { design.elements = []; selId = null; changed(true); }
  }
  function showWizardStep(step) {
    wz.step = step;
    document.querySelectorAll('#wizard .wz-page').forEach(p => p.classList.toggle('on', +p.dataset.page === step));
    document.querySelectorAll('#wzSteps li').forEach(li => {
      const i = +li.dataset.step;
      li.classList.toggle('on', i === step); li.classList.toggle('done', i < step);
    });
    $('wzBack').style.visibility = step === 0 ? 'hidden' : 'visible';
    $('wzNext').style.display = step === STEPS - 1 ? 'none' : '';
    $('wzNext').textContent = step === 2 ? 'Finish →' : 'Next →';
    $('wzHint').textContent = '';
    if (step === 0) fillWizardSizes();
    if (step === 1) fillWizardDesigns();
    if (step === 2) fillWizardTexts();
    if (step === 3) previewDesign($('wzFinal'));
    $('wizard').querySelector('.wz-body').scrollTop = 0;
  }
  function fillWizardSizes() {
    const box = $('wzSizes'); box.innerHTML = '';
    const maxMm = Math.max(...LD.sizes.map(s => Math.max(s.widthMm, s.heightMm)));
    for (const s of LD.sizes) {
      const b = document.createElement('button'); b.type = 'button';
      b.className = 'wz-size' + (s.id === wz.sizeId ? ' sel' : '');
      const shape = document.createElement('div'); shape.className = 'shape';
      shape.style.width = (s.widthMm / maxMm * 90) + 'px'; shape.style.height = (s.heightMm / maxMm * 90) + 'px';
      b.append(shape, Object.assign(document.createElement('b'), { textContent: s.name.split(' ')[0] }),
        Object.assign(document.createElement('span'), { className: 'muted small', textContent: `${s.widthMm} × ${s.heightMm} mm` }));
      b.addEventListener('click', () => { wz.sizeId = s.id; fillWizardSizes(); });
      b.addEventListener('dblclick', () => { wz.sizeId = s.id; showWizardStep(1); });
      box.append(b);
    }
  }
  let wzJob = 0;
  function fillWizardDesigns() {
    const grid = $('wzGrid'), S = LD.getSize(wz.sizeId), q = $('wzSearch').value.trim().toLowerCase();
    const job = ++wzJob;
    themeChips($('wzThemes'), wz.themeId, (id) => { wz.themeId = id; wz.tpl = undefined; fillWizardDesigns(); });
    const list = [null, ...LD.getTheme(wz.themeId).templates.filter(t => t.name !== 'Blank')].filter(t => !q || (t ? t.name : 'empty label').toLowerCase().includes(q));
    grid.innerHTML = '';
    const cards = list.map(tpl => {
      const b = document.createElement('button'); b.type = 'button';
      b.className = 'gal-card' + (tpl === wz.tpl ? ' sel' : '');
      const c = document.createElement('canvas'); c.width = 440; c.height = Math.round(440 * S.heightPx / S.widthPx);
      b.append(c, Object.assign(document.createElement('span'), { textContent: tpl ? tpl.name : 'Empty label (start from scratch)' }));
      b.addEventListener('click', () => { wz.tpl = tpl; grid.querySelectorAll('.gal-card').forEach(x => x.classList.toggle('sel', x === b)); $('wzHint').textContent = ''; });
      b.addEventListener('dblclick', () => { wz.tpl = tpl; next(); });
      grid.append(b); return [tpl, c];
    });
    let i = 0;
    const step = () => {
      if (job !== wzJob) return;
      for (const end = Math.min(cards.length, i + 3); i < end; i++) { try { previewTemplate(cards[i][0], S, cards[i][1]); } catch (e) { console.warn(e); } }
      if (i < cards.length) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function fillWizardTexts() {
    const box = $('wzTexts'); box.innerHTML = '';
    const texts = design.elements.filter(e => e.type === 'text');
    if (!texts.length) box.append(Object.assign(document.createElement('p'), { className: 'muted', textContent: 'This label has no text yet.' }));
    texts.forEach((el, i) => {
      const lab = document.createElement('label');
      lab.append(`Text ${i + 1}`);
      const ta = document.createElement('textarea');
      ta.value = el.text; ta.rows = Math.min(4, el.text.split('\n').length);
      ta.addEventListener('input', () => { checkpoint('wz-' + el.id); el.text = ta.value; changed(); previewDesign($('wzPreview')); });
      lab.append(ta); box.append(lab);
    });
    const add = document.createElement('button'); add.type = 'button'; add.textContent = '+ Add a line of text';
    add.addEventListener('click', () => {
      const S = size();
      addEl({ type: 'text', text: 'Your text', font: resolveFont('Georgia|serif'), size: Math.round(S.heightPx * 0.16), bold: false, italic: false, align: 'center', fit: true, invert: false, lineHeight: 1.1,
        cx: S.widthPx / 2, cy: S.heightPx * 0.5, w: S.widthPx * 0.7, h: S.heightPx * 0.22, rot: 0 });
      fillWizardTexts();
      const tas = box.querySelectorAll('textarea'); if (tas.length) { tas[tas.length - 1].focus(); tas[tas.length - 1].select(); }
    });
    box.append(add);
    previewDesign($('wzPreview'));
  }
  function next() {
    const why = wizardCanLeave(wz.step);
    if (why) { $('wzHint').textContent = why; return; }
    if (wz.step === 1) applyWizardChoice();
    showWizardStep(Math.min(STEPS - 1, wz.step + 1));
  }
  function closeWizard(tab) {
    $('wizard').close();
    if (isSmall() && tab) showTab(tab);
  }
  $('openWizard').addEventListener('click', openWizard);
  $('wzClose').addEventListener('click', () => closeWizard());
  $('wzNext').addEventListener('click', next);
  $('wzBack').addEventListener('click', () => showWizardStep(Math.max(0, wz.step - 1)));
  $('wzSearch').addEventListener('input', fillWizardDesigns);
  document.querySelectorAll('#wzSteps li').forEach(li => li.addEventListener('click', () => { if (+li.dataset.step < wz.step) showWizardStep(+li.dataset.step); }));
  $('wzExport').addEventListener('click', () => $('exportPng').click());
  $('wzEdit').addEventListener('click', () => { selId = null; changed(true); closeWizard('edit'); });
  $('wzPrint').addEventListener('click', () => {
    if (LD.niimbot.problem() && canShareFiles) { shareLabel(); return; }
    closeWizard('print');
    document.querySelector('section.print').scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Still inside the click, so the browser lets us open the Bluetooth chooser.
    if (LD.niimbot.isConnected()) $('btPrint').click(); else $('btConnect').click();
  });

  /* ---------------- resizable panels and tile size ---------------- */
  const LAYOUT_KEY = 'ld.layout.v1';
  const layoutState = Object.assign({ left: 260, right: 300, tile: 64, hideLeft: false, hideRight: false },
    (() => { try { return JSON.parse(localStorage.getItem(LAYOUT_KEY) || '{}'); } catch (e) { return {}; } })());
  function applyLayout() {
    const L = document.querySelector('.layout');
    L.style.setProperty('--left-w', layoutState.left + 'px');
    L.style.setProperty('--right-w', layoutState.right + 'px');
    L.classList.toggle('no-left', layoutState.hideLeft);
    L.classList.toggle('no-right', layoutState.hideRight);
    document.querySelector('.panel.left').style.setProperty('--tile', layoutState.tile + 'px');
    $('tileSize').value = layoutState.tile;
    localStorage.setItem(LAYOUT_KEY, JSON.stringify(layoutState));
    requestRender();
  }
  document.querySelectorAll('.gutter').forEach(g => {
    const side = g.dataset.side;
    g.addEventListener('pointerdown', (e) => {
      e.preventDefault(); g.setPointerCapture(e.pointerId); g.classList.add('drag'); document.body.classList.add('resizing');
      const startX = e.clientX, startW = layoutState[side];
      const hideKey = side === 'left' ? 'hideLeft' : 'hideRight';
      const wasHidden = layoutState[hideKey];
      const move = (ev) => {
        const dx = (ev.clientX - startX) * (side === 'left' ? 1 : -1);
        const w = (wasHidden ? 0 : startW) + dx;
        if (w < 90) { layoutState[hideKey] = true; }
        else { layoutState[hideKey] = false; layoutState[side] = Math.max(170, Math.min(Math.round(w), Math.round(innerWidth * 0.45))); }
        applyLayout();
      };
      const up = () => { g.classList.remove('drag'); document.body.classList.remove('resizing'); g.removeEventListener('pointermove', move); g.removeEventListener('pointerup', up); g.removeEventListener('pointercancel', up); };
      g.addEventListener('pointermove', move); g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
    });
    g.addEventListener('dblclick', () => {
      const hideKey = side === 'left' ? 'hideLeft' : 'hideRight';
      layoutState[hideKey] = !layoutState[hideKey]; applyLayout();
    });
  });
  $('tileSize').addEventListener('input', (e) => { layoutState.tile = +e.target.value; applyLayout(); });
  applyLayout();

  /* ---------------- top bar ---------------- */
  function syncTopbar() {
    const th = $('themeSel'); th.innerHTML = '';
    for (const [cat, list] of themeGroups()) {
      const g = document.createElement('optgroup'); g.label = cat;
      list.forEach(t => g.append(new Option(t.name, t.id)));
      th.append(g);
    }
    th.value = design.themeId;
    const sz = $('sizeSel'); sz.innerHTML = '';
    LD.sizes.forEach(s => sz.append(new Option(s.name, s.id)));
    sz.value = design.sizeId;
    document.querySelector(`input[name=mode][value=${design.output.mode}]`).checked = true;
    $('threshold').value = design.output.threshold; $('thresholdOut').textContent = design.output.threshold;
  }
  $('themeSel').addEventListener('change', (e) => setTheme(e.target.value));
  function setTheme(id) {
    if (id === design.themeId) return;
    checkpoint(); design.themeId = id; $('themeSel').value = id; buildPalette(); changed();
  }
  /** Visible themes grouped by category, in registration order: [[category, [themes]], …] */
  function themeGroups() {
    const groups = new Map();
    LD.themes.filter(t => !t.hidden).forEach(t => { if (!groups.has(t.category)) groups.set(t.category, []); groups.get(t.category).push(t); });
    return [...groups];
  }
  /** Theme chips (gallery and wizard): onPick(themeId) */
  function themeChips(box, current, onPick) {
    box.innerHTML = '';
    for (const [cat, list] of themeGroups()) {
      box.append(Object.assign(document.createElement('span'), { className: 'cat', textContent: cat }));
      for (const t of list) {
        const b = document.createElement('button'); b.type = 'button'; b.textContent = t.name;
        b.className = t.id === current ? 'on' : '';
        b.addEventListener('click', () => onPick(t.id));
        box.append(b);
      }
    }
  }
  $('sizeSel').addEventListener('change', (e) => {
    checkpoint();
    const a = size(), b = LD.getSize(e.target.value);
    const fx = b.widthPx / a.widthPx, fy = b.heightPx / a.heightPx, f = Math.min(fx, fy);
    for (const el of design.elements) {
      if (el.type === 'border') continue;
      el.cx *= fx; el.cy *= fy; el.w *= f; el.h *= f; if (el.size) el.size *= f;
    }
    design.sizeId = b.id;
    buildPalette(); changed(true);
  });
  $('undoBtn').addEventListener('click', undo);
  $('redoBtn').addEventListener('click', redo);
  $('addText').addEventListener('click', addText);
  $('zoomSel').addEventListener('change', render);
  $('viewMode').addEventListener('change', render);
  $('showSafe').addEventListener('change', drawOverlay);
  window.addEventListener('resize', requestRender);
  document.querySelectorAll('input[name=mode]').forEach(r => r.addEventListener('change', () => { checkpoint(); design.output.mode = r.value; changed(); }));
  $('threshold').addEventListener('input', (e) => { checkpoint('thr'); design.output.threshold = +e.target.value; $('thresholdOut').textContent = e.target.value; changed(); });

  /* ---------------- properties panel ---------------- */
  function field(label, input) {
    const d = document.createElement('div'); d.className = 'field';
    d.append(Object.assign(document.createElement('span'), { textContent: label }), input);
    return d;
  }
  function num(value, onInput, { step = 0.5, min, max } = {}) {
    const i = Object.assign(document.createElement('input'), { type: 'number', value, step });
    if (min !== undefined) i.min = min; if (max !== undefined) i.max = max;
    const key = 'num' + uid();
    i.addEventListener('input', () => { if (i.value === '' || isNaN(+i.value)) return; checkpoint(key); onInput(+i.value); changed(); });
    return i;
  }
  function select(options, value, onChange) {
    const s = document.createElement('select');
    for (const o of options) { const [v, t] = Array.isArray(o) ? o : [o, o]; s.append(new Option(t, v)); }
    s.value = value;
    s.addEventListener('change', () => { checkpoint(); onChange(s.value); changed(true); });
    return s;
  }
  function toggle(label, on, onChange, title) {
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: label, title: title || label });
    if (on) b.classList.add('on');
    b.addEventListener('click', () => { checkpoint(); onChange(!on); changed(true); });
    return b;
  }
  function btn(label, fn, cls) {
    const b = Object.assign(document.createElement('button'), { type: 'button', textContent: label });
    if (cls) b.className = cls;
    b.addEventListener('click', fn); return b;
  }

  function buildProps() {
    const box = $('props'); box.innerHTML = '';
    const el = sel();
    if (!el) { box.innerHTML = '<p class="muted">Click an element on the label, or add one from the left.</p>'; return; }
    const S = size();

    if (el.type === 'text') {
      const ta = Object.assign(document.createElement('textarea'), { value: el.text });
      ta.addEventListener('input', () => { checkpoint('text'); el.text = ta.value; changed(); });
      box.append(ta);
      const fonts = fontList(); if (!fonts.includes(el.font)) fonts.unshift(el.font);
      const fs = select(fonts, el.font, v => el.font = v);
      fs.querySelectorAll('option').forEach(o => o.style.fontFamily = `"${o.value}"`);
      box.append(field('Font', fs));
      const tg = document.createElement('div'); tg.className = 'toggles';
      tg.append(
        toggle('B', el.bold, v => el.bold = v, 'Bold'),
        toggle('I', el.italic, v => el.italic = v, 'Italic'),
        toggle('⟸', el.align === 'left', () => el.align = 'left', 'Align left'),
        toggle('≡', el.align === 'center', () => el.align = 'center', 'Centre'),
        toggle('⟹', el.align === 'right', () => el.align = 'right', 'Align right'),
        toggle('White on black', el.invert, v => el.invert = v)
      );
      box.append(field('Style', tg));
      const fit = toggle(el.fit ? 'Auto-fit to box: on' : 'Auto-fit to box: off', el.fit, v => el.fit = v);
      box.append(field('Size', el.fit ? fit : (() => { const d = document.createElement('div'); d.className = 'grid2'; d.append(num(el.size, v => el.size = Math.max(4, v), { step: 1, min: 4 }), fit); return d; })()));
      box.append(field('Line height', num(el.lineHeight || 1.1, v => el.lineHeight = v, { step: 0.05, min: 0.6, max: 3 })));
    }
    if (el.type === 'deco') {
      const d = LD.findDecoration(el.key);
      box.append(Object.assign(document.createElement('p'), { textContent: d ? d.name : el.key }));
      const tg = document.createElement('div'); tg.className = 'toggles';
      tg.append(toggle('Solid', !el.outline, () => el.outline = false), toggle('Outline', el.outline, () => el.outline = true), toggle('Mirror', el.flip, v => el.flip = v));
      box.append(field('Style', tg));
    }
    if (el.type === 'image') {
      box.append(field('Shading', select([['atkinson', 'Dither: crisp (Atkinson)'], ['fs', 'Dither: smooth (Floyd–Steinberg)'], ['none', 'None: black/white only']],
        LD.render.imageDither(el), v => el.dither = v)));
      const slider = (prop, min, max, def) => {
        const r = Object.assign(document.createElement('input'), { type: 'range', min, max, value: el[prop] ?? def });
        r.addEventListener('input', () => { checkpoint('img' + prop); el[prop] = +r.value; changed(); });
        return r;
      };
      box.append(field('Brightness', slider('brightness', 40, 200, 100)));
      box.append(field('Contrast', slider('contrast', 40, 250, 100)));
      const tg = document.createElement('div'); tg.className = 'toggles';
      tg.append(toggle('Invert', el.invert, v => el.invert = v));
      box.append(field('Colours', tg));
    }
    if (el.type === 'border') {
      const all = Object.assign({}, LD.getTheme('basic').borders);
      for (const t of LD.themes) Object.assign(all, t.borders);
      box.append(field('Style', select(Object.entries(all).map(([k, b]) => [k, b.name]), el.key, v => el.key = v)));
      box.append(field('Margin (mm)', num(mm(el.margin), v => el.margin = Math.max(0, pxOf(v)), { step: 0.25, min: 0 })));
      box.append(field('Thickness', num(el.thickness, v => el.thickness = Math.max(1, v), { step: 0.5, min: 1, max: 12 })));
    } else {
      const g = document.createElement('div'); g.className = 'grid2';
      const lab = (t, input) => { const l = document.createElement('label'); l.append(t, input); return l; };
      g.append(
        lab('X (mm, left)', num(mm(el.cx - el.w / 2), v => el.cx = pxOf(v) + el.w / 2)),
        lab('Y (mm, top)', num(mm(el.cy - el.h / 2), v => el.cy = pxOf(v) + el.h / 2)),
        lab('Width (mm)', num(mm(el.w), v => { const k = pxOf(v) / el.w; el.w = pxOf(v); if (el.type !== 'text') el.h *= k; })),
        lab('Height (mm)', num(mm(el.h), v => { const k = pxOf(v) / el.h; el.h = pxOf(v); if (el.type !== 'text') el.w *= k; })),
        lab('Rotation (°)', num(el.rot || 0, v => el.rot = v, { step: 1 }))
      );
      box.append(g);
      const row = document.createElement('div'); row.className = 'row';
      row.append(
        btn('Centre ↔', () => { checkpoint(); el.cx = S.widthPx / 2; changed(true); }),
        btn('Centre ↕', () => { checkpoint(); el.cy = S.heightPx / 2; changed(true); }),
        btn('Duplicate', () => duplicate(el))
      );
      box.append(row);
    }
    const row2 = document.createElement('div'); row2.className = 'row';
    row2.append(btn('Bring forward', () => move(el, 1)), btn('Send back', () => move(el, -1)), btn('Delete', () => removeEl(el)));
    box.append(row2);
  }

  /* ---------------- layers ---------------- */
  function describe(el) {
    if (el.type === 'text') return '✎ ' + (el.text.split('\n')[0] || '(empty text)');
    if (el.type === 'deco') return '❄ ' + (LD.findDecoration(el.key)?.name || el.key);
    if (el.type === 'image') return '▣ Image';
    if (el.type === 'border') return '▢ Border: ' + (LD.findBorder(el.key)?.name || el.key);
    return el.type;
  }
  function buildLayers() {
    const ul = $('layers'); ul.innerHTML = '';
    if (!design.elements.length) { ul.innerHTML = '<li class="muted">Empty label</li>'; return; }
    [...design.elements].reverse().forEach(el => {
      const li = document.createElement('li');
      if (el.id === selId) li.className = 'sel';
      const name = Object.assign(document.createElement('span'), { className: 'name', textContent: describe(el) });
      if (el.hidden) name.style.opacity = .4;
      const eye = btn(el.hidden ? 'show' : 'hide', (e) => { e.stopPropagation(); checkpoint(); el.hidden = !el.hidden; changed(); });
      li.append(name, eye);
      li.addEventListener('click', () => { selId = el.id; buildProps(); render(); });
      ul.append(li);
    });
  }

  /* ---------------- export / save ---------------- */
  const crcTable = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = (bytes) => { let c = 0xffffffff; for (const b of bytes) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };

  /** Insert a pHYs chunk so the PNG carries 203 dpi and prints at the real label size. */
  function withDpi(buf, dpi = 203) {
    const src = new Uint8Array(buf), ppm = Math.round(dpi / 0.0254);
    const chunk = new Uint8Array(21), dv = new DataView(chunk.buffer);
    dv.setUint32(0, 9); chunk.set([0x70, 0x48, 0x59, 0x73], 4); // "pHYs"
    dv.setUint32(8, ppm); dv.setUint32(12, ppm); chunk[16] = 1;
    dv.setUint32(17, crc32(chunk.subarray(4, 17)));
    const at = 8 + 25; // signature + IHDR chunk
    const out = new Uint8Array(src.length + 21);
    out.set(src.subarray(0, at)); out.set(chunk, at); out.set(src.subarray(at), at + 21);
    return out;
  }
  function download(blob, name) {
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  const stamp = () => new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');

  /** The label as a 203 dpi PNG File, made synchronously so it can be shared inside the tap (Safari requires that). */
  function labelFile() {
    const url = LD.render.renderDesign(design, size()).toDataURL('image/png');
    const bin = atob(url.slice(url.indexOf(',') + 1)), bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new File([withDpi(bytes.buffer)], `label-${size().id}-${stamp()}.png`, { type: 'image/png' });
  }
  const filesShareable = () => {
    try { return !!(navigator.share && navigator.canShare && navigator.canShare({ files: [new File([new Uint8Array(1)], 'x.png', { type: 'image/png' })] })); }
    catch (e) { return false; }
  };
  const canShareFiles = filesShareable();
  /** Opens the share sheet (Niimbot app, Save to Photos, AirDrop …); falls back to a download. */
  async function shareLabel() {
    const file = labelFile();
    if (!filesShareable()) { download(file, file.name); return; }
    try { await navigator.share({ files: [file], title: 'Label' }); }
    catch (e) { if (e.name !== 'AbortError') download(file, file.name); }
  }
  // Without Bluetooth (iPhone/iPad) the share sheet is the way to the printer: show it first.
  const noBluetooth = !!LD.niimbot.problem();
  if (canShareFiles) {
    for (const id of ['sharePng', 'btShare']) $(id).hidden = false;
    if (noBluetooth) { $('wzPrint').textContent = '⇪ Share to the Niimbot app'; }
  }
  if (LD.niimbot.isIOS() && noBluetooth) $('iosHelp').hidden = false;
  $('sharePng').addEventListener('click', shareLabel);
  $('btShare').addEventListener('click', shareLabel);
  $('btCopyLink').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href.split('#')[0]); $('btCopyLink').textContent = '✓ Link copied'; }
    catch (e) { prompt('Copy this link:', location.href.split('#')[0]); }
  });

  $('exportPng').addEventListener('click', () => {
    const c = LD.render.renderDesign(design, size());
    c.toBlob(async (blob) => {
      const out = withDpi(await blob.arrayBuffer());
      download(new Blob([out], { type: 'image/png' }), `label-${size().id}-${stamp()}.png`);
    }, 'image/png');
  });
  $('saveDesign').addEventListener('click', () => {
    download(new Blob([JSON.stringify(design, null, 1)], { type: 'application/json' }), `label-design-${stamp()}.json`);
  });
  $('openDesign').addEventListener('change', (ev) => {
    const f = ev.target.files[0]; ev.target.value = '';
    if (!f) return;
    f.text().then(t => {
      const d = JSON.parse(t);
      if (!Array.isArray(d.elements)) throw new Error('not a label design');
      checkpoint(); load(d, false);
    }).catch(e => alert('Could not open this file: ' + e.message));
  });

  /* ---------------- Bluetooth ---------------- */
  const status = (msg, cls = '') => { const s = $('btStatus'); s.textContent = msg; s.className = 'small ' + cls; };
  const logEl = $('btLog');
  LD.niimbot.onLog = (line) => { logEl.textContent += line + '\n'; if (logEl.textContent.length > 60000) logEl.textContent = logEl.textContent.slice(-40000); logEl.scrollTop = logEl.scrollHeight; };
  $('btCopyLog').addEventListener('click', async () => {
    const text = `Label Designer Bluetooth log\n${navigator.userAgent}\n${location.href}\n\n${logEl.textContent}`;
    try { await navigator.clipboard.writeText(text); status('Log copied to the clipboard.', 'ok'); }
    catch (e) { status('Could not copy; select the log text and copy it by hand.', 'err'); }
  });
  const problem = LD.niimbot.problem();
  if (problem) {
    $('btConnect').disabled = true;
    status(problem, 'err');
    LD.niimbot.onLog && logEl && (logEl.textContent += 'Not available: ' + problem + '\n');
  }
  for (const [k, v] of Object.entries(LD.niimbot.METHODS)) $('btMethod').append(new Option(v, k));
  $('btMethod').value = localStorage.getItem('ld.btMethod') || 'auto';
  $('btMethod').addEventListener('change', () => localStorage.setItem('ld.btMethod', $('btMethod').value));
  $('btConnect').addEventListener('click', async () => {
    if (LD.niimbot.isConnected()) { LD.niimbot.disconnect(); $('btConnect').textContent = 'Connect printer'; $('btPrint').disabled = true; $('btTest').disabled = true; $('btAlign').disabled = true; status('Disconnected.'); return; }
    try {
      status('Choose your B21 in the browser dialog…');
      const name = await LD.niimbot.connect({ allDevices: $('btAll').checked });
      status(`Connected to ${name}.`, 'ok');
      const auto = $('btMethod').querySelector('option[value=auto]');
      if (LD.niimbot.info.modelName) auto.textContent = `Automatic (${LD.niimbot.info.modelName})`;
      $('btConnect').textContent = 'Disconnect'; $('btPrint').disabled = false; $('btTest').disabled = false; $('btAlign').disabled = false;
      status(`Connected to ${name} · ${LD.niimbot.dpi()} dpi · printhead ${LD.niimbot.headDots()} dots.`, 'ok');
      drawOverlay();
    } catch (e) { status(e.message, 'err'); }
  });
  /** The design rendered at the printer's own resolution (203 or 300 dpi). */
  function printCanvas(d = design) {
    const S = size(), dm = LD.niimbot.dpmm(), sc = dm / S.dpmm;
    const W = Math.round(S.widthPx * sc), H = Math.round(S.heightPx * sc);
    const head = Math.floor(LD.niimbot.headDots() / 8) * 8;           // dots the printhead covers
    const side = Math.max(0, +$('btSide').value || 0);                 // measured unprintable strip per side
    const usable = Math.min(head, W - 2 * Math.round(side * dm));
    const f = $('btFit').checked && W > usable ? usable / W : 1;       // shrink so nothing falls off the sides
    const shift = Math.round((+$('btOffset').value || 0) * dm);        // feed correction, + = down
    const shiftX = Math.round((+$('btOffsetX').value || 0) * dm);      // + = right
    const inner = LD.render.renderDesign(d, S, { scale: sc * f });     // re-rendered, not resampled: stays crisp
    if (f === 1 && !shift && !shiftX) return inner;
    const out = document.createElement('canvas');
    out.width = W; out.height = H + Math.max(0, shift);   // extra rows so a downward shift isn't cut off
    const ctx = out.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, out.width, out.height);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(inner, Math.round((W - inner.width) / 2) + shiftX, Math.round((H - inner.height) / 2) + shift);
    log(`Fit ${Math.round(f * 1000) / 10}% into ${usable} dots, shift ${shiftX} right / ${shift} down (dots).`);
    return out;
  }
  const log = (line) => LD.niimbot._log(line);
  $('btFit').checked = localStorage.getItem('ld.btFit') !== '0';
  $('btFit').addEventListener('change', () => { localStorage.setItem('ld.btFit', $('btFit').checked ? '1' : '0'); drawOverlay(); });
  // Calibration measured on the user's B21 with the alignment test (sides 1.5 mm, top 0.5 mm high).
  if (!localStorage.getItem('ld.cal.v1')) {
    localStorage.setItem('ld.cal.v1', '1');
    localStorage.setItem('ld.btSide', '1.5'); localStorage.setItem('ld.btOffset', '0.5'); localStorage.setItem('ld.btOffsetX', '0');
    localStorage.setItem('ld.btFit', '1');
  }
  $('btSide').value = localStorage.getItem('ld.btSide') || '1.5';
  $('btSide').addEventListener('change', () => { localStorage.setItem('ld.btSide', $('btSide').value); drawOverlay(); });
  $('btOffsetX').value = localStorage.getItem('ld.btOffsetX') || '0';
  $('btOffsetX').addEventListener('change', () => localStorage.setItem('ld.btOffsetX', $('btOffsetX').value));
  $('btOffset').value = localStorage.getItem('ld.btOffset') || '0.5';
  $('btOffset').addEventListener('change', () => localStorage.setItem('ld.btOffset', $('btOffset').value));
  $('btDpi').value = localStorage.getItem('ld.btDpi') || 'auto';
  LD.niimbot.dpiOverride = $('btDpi').value;
  $('btDpi').addEventListener('change', () => { localStorage.setItem('ld.btDpi', $('btDpi').value); LD.niimbot.dpiOverride = $('btDpi').value; drawOverlay(); });

  /** A calibration label: frame on the exact label edge, 1 mm ruler, size text. */
  function testDesign() {
    const S = size(), m = S.dpmm, els = [];
    els.push({ id: 't0', type: 'border', key: 'line', margin: 0, thickness: 2 });
    els.push({ id: 't1', type: 'text', text: `${S.widthMm} × ${S.heightMm} mm test`, font: 'Helvetica Neue', bold: true, size: Math.round(S.heightPx * 0.12), fit: false, align: 'center', cx: S.widthPx / 2, cy: S.heightPx * 0.3, w: S.widthPx * 0.9, h: S.heightPx * 0.16, rot: 0 });
    els.push({ id: 't2', type: 'text', text: 'ruler: 20 mm', font: 'Helvetica Neue', size: Math.round(S.heightPx * 0.07), fit: false, align: 'center', cx: S.widthPx / 2, cy: S.heightPx * 0.78, w: S.widthPx * 0.6, h: S.heightPx * 0.1, rot: 0 });
    const x0 = S.widthPx / 2 - 10 * m, y = S.heightPx * 0.6;
    els.push({ id: 'r', type: 'deco', key: 'rect', cx: S.widthPx / 2, cy: y, w: 20 * m, h: 2, rot: 0 });
    for (let i = 0; i <= 20; i++) {
      const h = i % 10 === 0 ? 3 * m : i % 5 === 0 ? 2 * m : m;
      els.push({ id: 'k' + i, type: 'deco', key: 'rect', cx: x0 + i * m, cy: y - h / 2, w: 2, h, rot: 0 });
    }
    return { elements: els, output: { mode: 'threshold', threshold: 128 } };
  }
  /**
   * Oversized alignment pattern, drawn directly in printer dots: as wide as the printhead and 3 mm longer
   * than the label. Every number is the distance in mm from the nominal label edge; the first number you
   * can read on each side is how much is cut off there.
   */
  function alignmentCanvas() {
    const S = size(), dm = LD.niimbot.dpmm(), mm = (v) => Math.round(v * dm);
    const W = Math.floor(LD.niimbot.headDots() / 8) * 8, extra = 3, H = mm(S.heightMm + extra);
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#000';
    const cx = W / 2, labelLeft = cx - mm(S.widthMm / 2);          // nominal label edge (may be off the head)
    const num = (t, x, y, align = 'center', base = 'middle', size = 1.5) => {
      ctx.font = `bold ${mm(size)}px "Helvetica Neue", Arial, sans-serif`;
      ctx.textAlign = align; ctx.textBaseline = base; ctx.fillText(t, x, y);
    };
    const steps = [0, 0.5, 1, 1.5, 2, 2.5, 3, 4];
    const lw = Math.max(1, Math.round(dm * 0.25));
    // top: staircase of horizontal bars, bar k sits k mm below the label top
    const sw = mm(3.2), x0 = cx - (steps.length * sw) / 2;
    steps.forEach((k, i) => {
      const x = x0 + i * sw, y = mm(k);
      ctx.fillRect(x, y, sw - mm(0.6), lw);
      ctx.fillRect(x + sw / 2 - lw / 2, y, lw, mm(5.2) - y);   // drop line to its number
      num(String(k), x + sw / 2 - mm(0.3), mm(6.2));
    });
    // bottom: bars at label bottom −2 … +3 mm
    const bsteps = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 2, 3];
    const bx0 = cx - (bsteps.length * sw) / 2, yb = mm(S.heightMm);
    bsteps.forEach((d, i) => {
      const x = bx0 + i * sw, y = Math.min(H - lw, yb + mm(d));
      ctx.fillRect(x, y, sw - mm(0.6), lw);
      ctx.fillRect(x + sw / 2 - lw / 2, yb - mm(5.2), lw, y - (yb - mm(5.2)));
      num((d > 0 ? '+' : '') + d, x + sw / 2 - mm(0.3), yb - mm(6.2));
    });
    // sides: vertical bars k mm in from each nominal label edge, staggered down the label
    const ssteps = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5];
    const sh = mm(1.7), y0 = mm(8.5);
    for (const side of [-1, 1]) {
      ssteps.forEach((k, i) => {
        const x = side < 0 ? labelLeft + mm(k) : W - labelLeft - mm(k) - lw;
        if (x < 0 || x + lw > W) return;                           // outside the printhead: can't print
        const y = y0 + i * sh;
        ctx.fillRect(x, y, lw, sh - mm(0.3));
        const tx = side < 0 ? labelLeft + mm(6.2) : W - labelLeft - mm(6.2);
        ctx.fillRect(Math.min(x, tx), y + sh / 2 - lw / 2, Math.abs(tx - x), lw);
        num(String(k), tx + side * -mm(0.4), y + sh / 2, side < 0 ? 'left' : 'right', 'middle', 1.4);
      });
    }
    // centre cross and info
    const my = mm(S.heightMm / 2);
    ctx.fillRect(cx - lw / 2, my - mm(1.5), lw, mm(3));
    ctx.fillRect(cx - mm(1.5), my - lw / 2, mm(3), lw);
    num('First readable number at top,', cx, my - mm(5.2), 'center', 'middle', 1.15);
    num('left and right = mm cut off there', cx, my - mm(3.4), 'center', 'middle', 1.15);
    num('Bottom: 0 = nominal label end', cx, my + mm(3.4), 'center', 'middle', 1.15);
    num(`${S.widthMm}×${S.heightMm} mm · ${LD.niimbot.dpi()} dpi · ${W} dots`, cx, my + mm(5.2), 'center', 'middle', 1.15);
    // solid strip along the very edge of the printhead
    ctx.fillRect(0, mm(8.5), lw * 2, mm(13.6)); ctx.fillRect(W - lw * 2, mm(8.5), lw * 2, mm(13.6));
    return LD.render.toMono(c);
  }
  $('btAlign').addEventListener('click', async () => {
    $('btAlign').disabled = true;
    try {
      const c = alignmentCanvas();
      log(`Alignment pattern ${c.width} × ${c.height} dots.`);
      const used = await LD.niimbot.print(c, { density: +$('density').value, copies: 1, labelType: size().labelType, rotate: 0, method: $('btMethod').value, onProgress: (m) => status(m) });
      status(`Alignment pattern printed (method: ${LD.niimbot.METHODS[used] || used}). Read the first visible number on each side.`, 'ok');
    } catch (e) { status('Print failed: ' + e.message, 'err'); $('btDetails').open = true; }
    finally { $('btAlign').disabled = !LD.niimbot.isConnected(); }
  });

  $('btTest').addEventListener('click', async () => {
    $('btTest').disabled = true;
    try {
      const c = printCanvas(testDesign());
      log(`Test label rendered at ${c.width} × ${c.height} dots (${LD.niimbot.dpi()} dpi).`);
      const used = await LD.niimbot.print(c, { density: +$('density').value, copies: 1, labelType: size().labelType, rotate: size().printRotate, method: $('btMethod').value, onProgress: (m) => status(m) });
      status(`Test printed (method: ${LD.niimbot.METHODS[used] || used}). The frame should sit on the label edge and the ruler measure exactly 20 mm.`, 'ok');
    } catch (e) { status('Print failed: ' + e.message, 'err'); $('btDetails').open = true; }
    finally { $('btTest').disabled = !LD.niimbot.isConnected(); }
  });

  $('btPrint').addEventListener('click', async () => {
    $('btPrint').disabled = true;
    try {
      const c = printCanvas();
      log(`Label rendered at ${c.width} × ${c.height} dots (${LD.niimbot.dpi()} dpi).`);
      await LD.niimbot.print(c, {
        density: +$('density').value, copies: Math.max(1, Math.min(50, +$('copies').value || 1)),
        labelType: size().labelType, rotate: size().printRotate, method: $('btMethod').value, onProgress: (m) => status(m)
      }).then((used) => {
        if ($('btMethod').value === 'auto' && used) { localStorage.setItem('ld.btMethod', used); $('btMethod').value = used; }
        status(`Printed (method: ${LD.niimbot.METHODS[used] || used}).`, 'ok');
      });
    } catch (e) { status('Print failed: ' + e.message + ' — open “Bluetooth log”, press Copy log and share it.', 'err'); $('btDetails').open = true; }
    finally { $('btPrint').disabled = !LD.niimbot.isConnected(); }
  });

  /* ---------------- mobile tabs ---------------- */
  function showTab(tab) {
    document.body.dataset.tab = tab;
    document.querySelectorAll('#mobileTabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  }
  document.querySelectorAll('#mobileTabs button').forEach(b => b.addEventListener('click', () => showTab(b.dataset.tab)));
  showTab('add');

  /* ---------------- start ---------------- */
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch (e) {}
  if (saved && Array.isArray(saved.elements)) load(saved);
  else {
    load({ sizeId: LD.sizes[0].id, themeId: 'christmas', elements: [] });
    applyTemplate(theme().templates[0]);
    history = [];
  }
  // First visit: start with the guided path.
  if (!localStorage.getItem('ld.wizardSeen')) { localStorage.setItem('ld.wizardSeen', '1'); openWizard(); }
  // fonts can finish loading after first paint
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => render());
  window.LDApp = { get design() { return design; }, render, printCanvas, testDesign, alignmentCanvas, select: (id) => { selId = id; changed(true); } };
})();
