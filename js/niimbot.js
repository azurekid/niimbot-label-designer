/*
 * EXPERIMENTAL direct printing to Niimbot B21-family printers over Web Bluetooth.
 *
 * Re-implementation of the community-documented protocol in niimbluelib
 * (github.com/MultiMote/niimbluelib, main, Dec 2026). Frame:
 *   55 55 CMD LEN DATA.. CHK AA AA, CHK = CMD ^ LEN ^ each data byte; integers big-endian.
 *
 * B21 printers differ by hardware revision, so there are several "print methods"
 * (niimbluelib calls them print tasks):
 *   B21_V1   classic B21:    density, label type, PrintStart[1]; PageStart, SetPageSize(rows, cols), rows, PageEnd; poll PrintEnd
 *   B21_L2B  newer B21:      same start, but PageStart must be repeated until the printer answers 1,
 *                            PageEnd repeated until it answers 1, then PrintEnd
 *   B1       B21_C2B and others: PrintStart(7 bytes), SetPageSize(rows, cols, copies), poll PrintStatus 0xA3
 *   V4       B21_PRO:        PrintStart(9 bytes), SetPageSize(13 bytes), poll PrintStatus
 * "Auto" picks by the model ID the printer reports and falls back to B21_L2B when
 * a B21_V1 PageStart gets no answer.
 */
LD.niimbot = (function () {
  const SERVICE = 'e7810a71-73ae-499d-8c15-faa9aef0c3f2';
  const RESP = { 0x21: 0x31, 0x23: 0x33, 0x01: 0x02, 0x03: 0x04, 0x13: 0x14, 0x15: 0x16, 0x86: 0xd3, 0xe3: 0xe4, 0xf3: 0xf4, 0xa3: 0xb3, 0xc1: 0xc2, 0xdc: 0xdf };
  const ERRORS = { 1: 'cover open', 2: 'out of labels', 3: 'battery low', 6: 'data error (try another print method)', 9: 'printer busy', 0x0d: 'no ribbon', 0x10: 'wrong labels', 0x34: 'data timeout' };
  // model ID -> [name, print method, dpi]
  const MODELS = { 768: ['B21', 'B21_V1', 203], 769: ['B21 (L2B)', 'B21_L2B', 203], 771: ['B21 (C2B)', 'B21_V1', 203], 775: ['B21 (C2B)', 'B1', 203], 785: ['B21 Pro', 'V4', 300] };
  const METHODS = { auto: 'Automatic', B21_V1: 'B21 classic (V1)', B21_L2B: 'B21 newer (L2B)', B1: 'B1-style (B21 C2B)', V4: 'B21 Pro (V4)' };

  let device = null, ch = null, rx = [], waiters = [], log = () => {}, busy = false;
  let info = { printheadWidth: null, model: null, modelName: null, resolutionClass: null };
  let dpiOverride = 'auto';

  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const hex = (u8) => Array.from(u8, b => b.toString(16).padStart(2, '0')).join(' ');
  const u16 = (n) => [(n >> 8) & 0xff, n & 0xff];

  function frame(cmd, data = [1]) {
    const len = data.length;
    const out = new Uint8Array(len + 7);
    out[0] = 0x55; out[1] = 0x55; out[2] = cmd; out[3] = len;
    let chk = cmd ^ len;
    for (let i = 0; i < len; i++) { out[4 + i] = data[i]; chk ^= data[i]; }
    out[4 + len] = chk; out[5 + len] = 0xaa; out[6 + len] = 0xaa;
    return out;
  }

  function onNotify(ev) {
    const v = new Uint8Array(ev.target.value.buffer.slice(0));
    rx.push(...v);
    for (;;) {
      let start = -1;
      for (let i = 0; i + 1 < rx.length; i++) if (rx[i] === 0x55 && rx[i + 1] === 0x55) { start = i; break; }
      if (start < 0) { if (rx.length > 256) rx = []; return; }
      if (start > 0) rx = rx.slice(start);
      if (rx.length < 7) return;
      const cmd = rx[2], len = rx[3];
      if (rx.length < len + 7) return;
      const data = rx.slice(4, 4 + len);
      rx = rx.slice(len + 7);
      log('← ' + hex([0x55, 0x55, cmd, len, ...data]));
      dispatch(cmd, data);
    }
  }

  function dispatch(cmd, data) {
    if (cmd === 0xdb || cmd === 0x00) {
      const msg = cmd === 0xdb ? 'Printer error: ' + (ERRORS[data[0]] || ('code ' + (data[0] || 0))) : 'Command not supported by this printer';
      waiters.splice(0).forEach(w => w.reject(Object.assign(new Error(msg), { printer: true })));
      return;
    }
    const i = waiters.findIndex(w => w.cmd === cmd);
    if (i >= 0) waiters.splice(i, 1)[0].resolve(data);
  }

  async function write(bytes) {
    await sleep(10); // niimbluelib packetIntervalMs
    await ch.writeValueWithoutResponse(bytes);
  }

  /** Send a command and (unless oneWay) wait for its answer. */
  async function send(cmd, data, { timeout = 1000, prefix = false, oneWay = false, resp } = {}) {
    let bytes = frame(cmd, data);
    if (prefix) { const p = new Uint8Array(bytes.length + 1); p[0] = 0x03; p.set(bytes, 1); bytes = p; }
    const respCmd = resp ?? RESP[cmd];
    let promise = null;
    if (!oneWay && respCmd !== undefined) {
      promise = new Promise((resolve, reject) => {
        const w = { cmd: respCmd, resolve, reject };
        waiters.push(w);
        setTimeout(() => {
          const i = waiters.indexOf(w);
          if (i >= 0) { waiters.splice(i, 1); reject(Object.assign(new Error(`No answer to 0x${cmd.toString(16).padStart(2, '0')} within ${timeout} ms`), { timeout: true, cmd })); }
        }, timeout);
      });
    }
    log('→ ' + hex(bytes));
    await write(bytes);
    return promise;
  }
  const ok = (r) => r && r.length >= 1 && r[0] === 1;

  /** iPhone, iPad (also iPadOS asking for the desktop site) or iPod. */
  function isIOS() {
    const ua = navigator.userAgent;
    return /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  }
  /** Why Web Bluetooth can't be used here, or null. */
  function problem() {
    const ua = navigator.userAgent;
    // Browsers with Web Bluetooth (Chrome, Edge, and on iPhone/iPad the Bluefy app) are fine.
    if (window.isSecureContext && navigator.bluetooth && navigator.bluetooth.requestDevice) return null;
    if (isIOS()) return 'Safari and the other iPhone/iPad browsers can’t use Bluetooth (Apple doesn’t allow it). Use “Share” to send the label to the Niimbot app or Photos, or open this page in the Bluefy browser app.';
    if (!window.isSecureContext) return `Bluetooth only works on a secure page, and this one is ${location.origin}. On the computer running the server, open http://localhost:${location.port || 80}. On a phone, the app must be served over https.`;
    if (!navigator.bluetooth) {
      if (/Firefox\//.test(ua)) return 'Firefox doesn’t support Web Bluetooth. Open the app in Chrome or Edge.';
      if (/Safari\//.test(ua) && !/Chrome\/|Chromium\/|Edg\//.test(ua)) return 'Safari doesn’t support Web Bluetooth. Open the app in Chrome or Edge.';
      return 'This browser has no Web Bluetooth. Open the app in Chrome or Edge (on Linux, enable chrome://flags/#enable-web-bluetooth).';
    }
    return null;
  }

  function withTimeout(p, ms, msg) {
    return Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(msg)), ms))]);
  }

  async function connect({ allDevices = false } = {}) {
    const why = problem();
    if (why) throw new Error(why);
    try {
      device = await navigator.bluetooth.requestDevice(allDevices
        ? { acceptAllDevices: true, optionalServices: [SERVICE] }
        : { filters: [{ namePrefix: 'B21' }, { namePrefix: 'B' , services: [SERVICE] }, { services: [SERVICE] }], optionalServices: [SERVICE] });
    } catch (e) {
      if (e.name === 'NotFoundError') throw new Error('No printer was chosen. Is the B21 switched on, and disconnected from the Niimbot phone app? You can also tick “Show all devices”.');
      if (e.name === 'SecurityError' || e.name === 'NotAllowedError') throw new Error('Bluetooth permission was refused. On a Mac, allow Bluetooth for your browser in System Settings › Privacy & Security › Bluetooth.');
      throw e;
    }
    log(`Chosen device: ${device.name || '(no name)'}`);
    device.addEventListener('gattserverdisconnected', () => { ch = null; log('Disconnected.'); });
    let gatt;
    for (let attempt = 1; ; attempt++) {
      try { gatt = await withTimeout(device.gatt.connect(), 15000, 'Connecting took too long.'); break; }
      catch (e) { log(`Connect attempt ${attempt} failed: ${e.message}`); if (attempt >= 3) throw e; await sleep(600); }
    }
    let services;
    try { services = await gatt.getPrimaryServices(); }
    catch (e) { throw new Error('This device does not offer the Niimbot printer service. Did you pick the right device?'); }
    ch = null;
    for (const s of services) {
      if (s.uuid.length < 5) continue;
      for (const c of await s.getCharacteristics()) {
        if (c.properties.notify && c.properties.writeWithoutResponse) { ch = c; break; }
      }
      if (ch) break;
    }
    if (!ch) throw new Error('Printer characteristic not found.');
    ch.addEventListener('characteristicvaluechanged', onNotify);
    await ch.startNotifications();
    log(`Connected (service ${ch.service.uuid}, characteristic ${ch.uuid}).`);
    try { const r = await send(0xc1, [1], { prefix: true }); log('Handshake result: ' + r[0]); }
    catch (e) { log('Handshake: ' + e.message + ' (continuing)'); }
    try {
      const r = await send(0x40, [8], { resp: 0x48 }); // device type / model ID
      info.model = r.length >= 2 ? (r[0] << 8) | r[1] : r[0] << 8;
      info.modelName = (MODELS[info.model] || [`model ${info.model}`])[0];
      log(`Model ID ${info.model} (${info.modelName}).`);
    } catch (e) { log('Model ID: ' + e.message); }
    try {
      const r = await send(0xdc, [3]); // printer info heartbeat
      if (r.length >= 6) { const w = (r[4] << 8) | r[5]; if (w >= 96 && w <= 2048) info.printheadWidth = w; }
      if (r.length >= 7) info.resolutionClass = r[6];
      log(`Printer info: printhead ${info.printheadWidth ?? '?'} dots, resolution class ${info.resolutionClass ?? '?'}.`);
    } catch (e) { log('Printer info: ' + e.message); }
    log(`Using ${dpi()} dpi, printhead ${headDots()} dots.`);
    return info.modelName || device.name || 'printer';
  }

  /** Printer resolution: manual choice, else model table, else inferred from the printhead width. */
  function dpi() {
    if (dpiOverride !== 'auto') return +dpiOverride;
    const m = MODELS[info.model];
    if (m) return m[2];
    if (info.resolutionClass === 3) return 300;
    if (info.printheadWidth && info.printheadWidth > 400) return 300;
    return 203;
  }
  const dpmm = () => dpi() === 203 ? 8 : dpi() / 25.4;
  /** Printable width in dots (reported by the printer, else 48 mm). */
  const headDots = () => info.printheadWidth || Math.round(48 * dpmm());

  function disconnect() { if (device && device.gatt.connected) device.gatt.disconnect(); }
  const isConnected = () => !!(ch && device && device.gatt.connected);

  /* ---------- image encoding ---------- */
  function encode(canvas, rotate = 0) {
    let src = canvas;
    if (rotate) {
      const r = document.createElement('canvas');
      const swap = rotate % 180 !== 0;
      r.width = swap ? canvas.height : canvas.width; r.height = swap ? canvas.width : canvas.height;
      const c = r.getContext('2d');
      c.translate(r.width / 2, r.height / 2); c.rotate(rotate * Math.PI / 180);
      c.drawImage(canvas, -canvas.width / 2, -canvas.height / 2);
      src = r;
    }
    const W = src.width, H = src.height;
    // Wider than the printhead: keep the centre (the edges can't be printed anyway).
    const cols = Math.min(Math.ceil(W / 8) * 8, Math.floor(headDots() / 8) * 8);
    const x0 = Math.floor((W - cols) / 2);
    const px = src.getContext('2d').getImageData(0, 0, W, H).data;
    const bpr = cols / 8, rows = [];
    for (let y = 0; y < H; y++) {
      const row = new Uint8Array(bpr);
      for (let x = 0; x < cols; x++) {
        const sx = x + x0;
        if (sx < 0 || sx >= W) continue;
        const i = (y * W + sx) * 4;
        if (px[i + 3] > 127 && px[i] < 128) row[x >> 3] |= 0x80 >> (x & 7); // transparent = paper
      }
      rows.push(row);
    }
    return { rows, cols, height: H };
  }

  const popcount = (row) => { let n = 0; for (const b of row) { let v = b; while (v) { n += v & 1; v >>= 1; } } return n; };
  const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);

  /** Row packets: [cmd, data, awaitsAnswer]. */
  function rowPackets({ rows }, { checkLine = true } = {}) {
    const out = [];
    let y = 0;
    while (y < rows.length) {
      let n = 1;
      while (y + n < rows.length && n < 255 && same(rows[y], rows[y + n]) && !(checkLine && (y + n - 1) % 200 === 199)) n++;
      const row = rows[y], total = popcount(row), pos = u16(y);
      if (total === 0) out.push([0x84, [...pos, n]]);
      else if (total <= 6) {
        const idx = [];
        for (let x = 0; x < row.length * 8; x++) if (row[x >> 3] & (0x80 >> (x & 7))) idx.push(...u16(x));
        out.push([0x83, [...pos, 0, total & 0xff, total >> 8, n, ...idx]]);
      } else out.push([0x85, [...pos, 0, total & 0xff, (total >> 8) & 0xff, n, ...row]]);
      const last = y + n - 1;
      if (checkLine && last % 200 === 199) out.push([0x86, [...u16(last), 1], true]);
      y += n;
    }
    return out;
  }

  async function sendRows(packets, onProgress, label) {
    let k = 0;
    for (const [cmd, data, waits] of packets) {
      await send(cmd, data, { timeout: 10000, oneWay: !waits });
      if (++k % 20 === 0) onProgress(`${label}: sending ${Math.round(k / packets.length * 100)}%`);
    }
  }

  async function repeatUntilOk(cmd, attempts, delay, what) {
    for (let i = 1; i <= attempts; i++) {
      try { if (ok(await send(cmd, [1], { timeout: 1000 }))) return; log(`${what}: printer said not ready (${i}/${attempts})`); }
      catch (e) { if (e.printer) throw e; log(`${what}: ${e.message} (${i}/${attempts})`); }
      await sleep(delay);
    }
    throw new Error(`${what} was not accepted by the printer after ${attempts} tries.`);
  }

  async function pollPrintEnd(timeoutMs = 20000) {
    const t0 = Date.now();
    while (Date.now() - t0 < timeoutMs) {
      try { if (ok(await send(0xf3, [1], { timeout: 5000 }))) return; }
      catch (e) { if (e.printer) throw e; }
      await sleep(300);
    }
    throw new Error('The printer did not report the end of the job.');
  }

  async function pollStatus(pages, timeoutMs = 30000) {
    const t0 = Date.now();
    while (Date.now() - t0 < timeoutMs) {
      try {
        const r = await send(0xa3, [1], { timeout: 1000 });
        if (r.length >= 4) {
          if (r.length === 10 && r[6]) throw Object.assign(new Error('Printer error: ' + (ERRORS[r[6]] || 'code ' + r[6])), { printer: true });
          if (((r[0] << 8) | r[1]) >= pages) return;
        }
      } catch (e) { if (e.printer) throw e; }
      await sleep(300);
    }
    throw new Error('The printer did not report the end of the job.');
  }

  /* ---------- print methods ---------- */
  const TASKS = {
    async B21_V1(img, o) {
      await send(0x21, [o.density]); await send(0x23, [o.labelType]); await send(0x01, [1]);
      for (let c = 1; c <= o.copies; c++) {
        await send(0x03, [1], { timeout: 4000 });   // the L2B fallback catches a timeout here
        await send(0x13, [...u16(img.height), ...u16(img.cols)], { timeout: 10000 });
        await sendRows(rowPackets(img), o.onProgress, `Label ${c}/${o.copies}`);
        await send(0xe3, [1], { timeout: 10000 });
        o.onProgress(`Label ${c}/${o.copies}: printing`);
        await pollPrintEnd();
      }
    },
    async B21_L2B(img, o) {
      await send(0x21, [o.density]); await send(0x23, [o.labelType]); await send(0x01, [1]);
      for (let c = 1; c <= o.copies; c++) {
        await repeatUntilOk(0x03, 5, 500, 'Page start');
        await send(0x13, [...u16(img.height), ...u16(img.cols)], { timeout: 10000 });
        await sendRows(rowPackets(img), o.onProgress, `Label ${c}/${o.copies}`);
        o.onProgress(`Label ${c}/${o.copies}: printing`);
        await repeatUntilOk(0xe3, 20, 500, 'Page end');
      }
      await pollPrintEnd();
    },
    async B1(img, o) {
      await send(0x21, [o.density]); await send(0x23, [o.labelType]);
      await send(0x01, [...u16(o.copies), 0, 0, 0, 0, 0]);
      await send(0x03, [1], { timeout: 10000 });
      await send(0x13, [...u16(img.height), ...u16(img.cols), ...u16(o.copies)], { timeout: 10000 });
      await sendRows(rowPackets(img, { checkLine: false }), o.onProgress, 'Label');
      await send(0xe3, [1], { timeout: 10000 });
      o.onProgress('Printing');
      await pollStatus(o.copies);
      await send(0xf3, [1], { timeout: 5000 }).catch(() => {});
    },
    async V4(img, o) {
      await send(0x23, [o.labelType]); await send(0x21, [o.density]);
      await send(0x01, [...u16(o.copies), 0, 0, 0, 0, 0, 1, 0]);
      await send(0xa3, [1], { oneWay: true });  // B21 Pro ignores the first packet after PrintStart
      await send(0x13, [...u16(img.height), ...u16(img.cols), ...u16(o.copies), 0, 0, 0, 0, 0, 0, 0], { timeout: 10000 });
      await sendRows(rowPackets(img, { checkLine: false }), o.onProgress, 'Label');
      await send(0xe3, [1], { timeout: 10000 });
      o.onProgress('Printing');
      await pollStatus(o.copies);
      await send(0xf3, [1], { timeout: 5000 }).catch(() => {});
      await send(0xdc, [1], { oneWay: true });
    }
  };

  async function abort() {
    try { await send(0xf3, [1], { timeout: 1500 }); } catch (e) { /* ignore */ }
  }

  function autoMethod() { return (MODELS[info.model] || [null, 'B21_V1'])[1]; }

  /**
   * Print a black/white canvas. opts: { density 1..5, labelType, copies, rotate, method, onProgress }
   */
  async function print(canvas, { density = 3, labelType = 1, copies = 1, rotate = 0, method = 'auto', onProgress = () => {} } = {}) {
    if (!isConnected()) throw new Error('Not connected.');
    if (busy) throw new Error('Already printing.');
    busy = true;
    const img = encode(canvas, rotate);
    const o = { density, labelType, copies, onProgress };
    let m = method === 'auto' ? autoMethod() : method;
    try {
      log(`Printing ${copies}× ${img.cols}×${img.height} px with method ${m}.`);
      try { await TASKS[m](img, o); }
      catch (e) {
        // Newer B21s ignore the first PageStart: retry the job with the L2B method.
        if (method === 'auto' && m === 'B21_V1' && e.timeout && e.cmd === 0x03) {
          log('No answer to PageStart: retrying with method B21_L2B.');
          onProgress('Retrying with the newer B21 method…');
          await abort(); await sleep(500);
          m = 'B21_L2B';
          await TASKS[m](img, o);
        } else throw e;
      }
      onProgress('Done.');
      return m;
    } catch (e) {
      await abort();
      throw e;
    } finally { busy = false; }
  }

  return {
    connect, disconnect, isConnected, print, problem, isIOS, METHODS, dpi, dpmm, headDots,
    set dpiOverride(v) { dpiOverride = v; },
    _frame: frame, _encode: encode, _rowPackets: rowPackets,
    get info() { return info; },
    set onLog(fn) { log = fn; },
    _log: (line) => log(line),
    supported: () => !problem()
  };
})();
