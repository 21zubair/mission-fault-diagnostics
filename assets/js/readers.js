/* Reads measurement files in the browser: CSV and other text, WAV, NPY and MATLAB .mat (version 5 to 7).
   Nothing is sent anywhere. read(name, ArrayBuffer) resolves to {channels: [{name, x}], fs, rpm, table, notes}.
   Checked against SciPy and NumPy in tests/readers.test.js. */
(function (root) {
  'use strict';
  const MAX_CH = 600, bad = m => { throw new Error(m); };

  /* ---------- text ---------- */
  function text(buf) {
    const b = new Uint8Array(buf), enc = b[0] === 0xFF && b[1] === 0xFE ? 'utf-16le' : b[0] === 0xFE && b[1] === 0xFF ? 'utf-16be' : 'utf-8', s = new TextDecoder(enc).decode(b); let from = s.charCodeAt(0) === 0xFEFF ? 1 : 0; const n = s.length;
    const head = s.slice(from, from + 20000).split(/\r\n|\n|\r/); if (n > from + 20000) head.pop(); const full = head.filter(l => l.trim() && !/^\s*[#%]/.test(l));
    const cut = (l, d) => d === ' ' ? l.trim().split(/\s+/) : l.split(d).map(q => q.trim().replace(/^"(.*)"$/, '$1')), num = (t, dec) => { if (t === '') return NaN; const v = dec ? t.replace(',', '.') : t; return /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(v) ? +v : /^nan$/i.test(v) ? NaN : null; };
    /* the separator that cuts most lines into the same number of numbers wins */
    let best = null; for (const [d, dec] of [[';', true], [';', false], ['\t', true], ['\t', false], [',', false], ['|', false], [' ', false], [' ', true]]) { const c = {}; full.forEach(l => { const f = cut(l, d), k = f.filter(q => typeof num(q, dec) === 'number' && q !== '').length; if (k) { const key = f.length; c[key] = (c[key] || 0) + k / f.length; } }); for (const [w, v] of Object.entries(c)) { const sc = v * (1 + Math.min(+w, 50) / 1000); if (!best || sc > best.sc + 1e-9) best = { d, dec, w: +w, sc }; } }
    if (!best) bad('No numbers were found in this text file.');
    const { d, dec, w } = best, form = l => cut(l, d).map(q => num(q, dec) === null ? 'T' : 'N').join(''), forms = {}; full.forEach(l => { const k = form(l); if (k.length === w && k.includes('N')) forms[k] = (forms[k] || 0) + 1; }); const usual = Object.entries(forms).sort((a, b) => b[1] - a[1])[0][0]; let i = from, names = null, rows = 0, skipped = 0; const cols = Array.from({ length: w }, () => []), txt = Array.from({ length: w }, () => null);
    while (i < n) {
      let j = i; while (j < n && s.charCodeAt(j) !== 10 && s.charCodeAt(j) !== 13) j++; const line = s.slice(i, j); i = j + 1; if (s.charCodeAt(j) === 13 && s.charCodeAt(i) === 10) i++;
      if (!line.trim() || /^\s*[#%]/.test(line)) continue; const f = cut(line, d); if (f.length === w + 1 && f[w] === '') f.pop(); const v = f.map(q => num(q, dec)), k = v.filter(q => typeof q === 'number' && !Number.isNaN(q)).length;
      if (!rows && v.map(q => q === null ? 'T' : 'N').join('') !== usual) { if (f.length === w && f.some(q => /[A-Za-zµ°]/.test(q))) names = f; else skipped++; continue; }
      if (f.length !== w) { skipped++; continue; }
      for (let c = 0; c < w; c++) { if (v[c] === null) { txt[c] ??= new Map(); txt[c].set(rows, f[c]); cols[c].push(NaN); } else cols[c].push(v[c]); } if (++rows > 2e7) bad('This text file has more than 20 million rows. Please cut it first.');
    }
    if (rows < 2) bad('Fewer than two rows of numbers were found.');
    const label = c => (names && names[c]) || 'Column ' + (c + 1), channels = [], table = { names: cols.map((_, c) => label(c)), cols: cols.map((v, c) => txt[c] ? v.map((q, r) => txt[c].get(r) ?? (Number.isNaN(q) ? '' : String(q))) : v) }, notes = skipped ? [`${skipped} line${skipped > 1 ? 's' : ''} without data skipped.`] : []; let fs = null;
    cols.forEach((v, c) => { if (txt[c] && txt[c].size > rows / 2) return; const x = Float64Array.from(v); if (c === 0 && fs === null && rows > 8) { const dt = (x[rows - 1] - x[0]) / (rows - 1); let ok = dt > 0; for (let r = 1; ok && r < Math.min(rows, 4000); r++) if (Math.abs(x[r] - x[0] - r * dt) > Math.max(.6 * dt, 1e-3 * Math.abs(x[r]) * 1e-3)) ok = false; if (ok && (w > 1)) { const nm = label(c); if (/time|zeit|sec|\bt\b|\(s\)|\[s\]|ms/i.test(nm)) { fs = 1 / (/ms|milli/i.test(nm) ? dt / 1000 : dt); notes.push(`"${nm}" was read as time.`); return; } if (Math.abs(dt - 1) < 1e-9) { notes.push(`"${nm}" only counts the rows and was left out.`); return; } if (dt < .1) { fs = 1 / dt; notes.push(`The first column rises evenly and was read as time in seconds.`); return; } } } channels.push({ name: label(c), x: clean(x) }); });
    if (fs) fs = +fs.toPrecision(6); return { channels: channels.slice(0, MAX_CH), fs, rpm: null, table, notes };
  }
  const clean = x => { let l = 0, any = false; for (let i = 0; i < x.length; i++) { if (Number.isFinite(x[i])) l = x[i]; else { x[i] = l; any = true; } } x.gaps = any; return x; };

  /* ---------- WAV ---------- */
  function wav(buf) {
    const v = new DataView(buf), id = o => String.fromCharCode(v.getUint8(o), v.getUint8(o + 1), v.getUint8(o + 2), v.getUint8(o + 3)); if (id(8) !== 'WAVE') bad('This is not a WAV file.');
    let o = 12, f = null, d = null; while (o + 8 <= buf.byteLength) { const k = id(o), n = v.getUint32(o + 4, true); if (k === 'fmt ') { f = { t: v.getUint16(o + 8, true), c: v.getUint16(o + 10, true), fs: v.getUint32(o + 12, true), b: v.getUint16(o + 22, true) }; if (f.t === 0xFFFE) f.t = v.getUint16(o + 32, true); } if (k === 'data') { d = [o + 8, Math.min(n, buf.byteLength - o - 8)]; break; } o += 8 + n + n % 2; }
    if (!f || !d) bad('This WAV file has no sound data.'); const by = f.b / 8, n = Math.floor(d[1] / by / f.c), g = f.t === 3 && f.b === 32 ? p => v.getFloat32(p, true) : f.t === 3 && f.b === 64 ? p => v.getFloat64(p, true) : f.t !== 1 ? null : f.b === 16 ? p => v.getInt16(p, true) / 32768 : f.b === 24 ? p => (v.getUint16(p, true) | v.getInt8(p + 2) << 16) / 8388608 : f.b === 32 ? p => v.getInt32(p, true) / 2147483648 : f.b === 8 ? p => (v.getUint8(p) - 128) / 128 : null;
    if (!g) bad('This WAV file is compressed. Save it as PCM first.');
    return { channels: Array.from({ length: Math.min(f.c, MAX_CH) }, (_, c) => ({ name: f.c > 1 ? 'Channel ' + (c + 1) : 'Sound', x: Float64Array.from({ length: n }, (_, i) => g(d[0] + (i * f.c + c) * by)) })), fs: f.fs, rpm: null, notes: f.t === 1 ? ['Values are relative: 1 is the full scale of the file.'] : [] };
  }

  /* ---------- typed numbers ---------- */
  const read = (v, p, n, t, le) => { const [m, s] = { i1: ['getInt8', 1], u1: ['getUint8', 1], i2: ['getInt16', 2], u2: ['getUint16', 2], i4: ['getInt32', 4], u4: ['getUint32', 4], f4: ['getFloat32', 4], f8: ['getFloat64', 8], i8: ['getBigInt64', 8], u8: ['getBigUint64', 8] }[t]; const x = new Float64Array(n); for (let i = 0; i < n; i++) x[i] = Number(v[m](p + i * s, le)); return x; };
  /* a matrix becomes channels along its longer side; order "F" is column by column */
  function split(name, x, dims, order) {
    const D = dims.filter(d => d > 1); if (D.length > 2) { const long = Math.max(...D); if (long < 64) return []; D.splice(0, D.length, D[0], D.slice(1).reduce((a, b) => a * b, 1)); } if (D.length < 2) return x.length >= 16 ? [{ name, x: clean(x) }] : [];
    const [r, c] = D, byCol = r >= c, n = byCol ? r : c, k = byCol ? c : r; if (n < 16) return []; const at = order === 'F' ? (i, j) => i + j * r : (i, j) => i * c + j;
    return Array.from({ length: Math.min(k, MAX_CH) }, (_, q) => ({ name: `${name} [${q + 1}]`, x: clean(Float64Array.from({ length: n }, (_, i) => x[byCol ? at(i, q) : at(q, i)])) }));
  }

  /* ---------- NPY ---------- */
  function npy(buf) {
    const v = new DataView(buf), maj = v.getUint8(6), hl = maj > 1 ? v.getUint32(8, true) : v.getUint16(8, true), h0 = maj > 1 ? 12 : 10, h = new TextDecoder().decode(new Uint8Array(buf, h0, hl)), t = /'descr':\s*'([<>|=]?)([iuf])(\d)'/.exec(h); if (!t) bad('Only plain number arrays can be read from NPY files.');
    const dims = /'shape':\s*\(([^)]*)\)/.exec(h)[1].split(',').map(q => q.trim()).filter(Boolean).map(Number), n = dims.reduce((a, b) => a * b, 1); return { channels: split('Array', read(v, h0 + hl, n, t[2] + t[3], t[1] !== '>'), dims, /'fortran_order':\s*True/.test(h) ? 'F' : 'C'), fs: null, rpm: null, notes: [] };
  }

  /* ---------- MATLAB 5 to 7 ---------- */
  const TY = { 1: 'i1', 2: 'u1', 3: 'i2', 4: 'u2', 5: 'i4', 6: 'u4', 7: 'f4', 9: 'f8', 12: 'i8', 13: 'u8' }, SZ = { 1: 1, 2: 1, 3: 2, 4: 2, 5: 4, 6: 4, 7: 4, 9: 8, 12: 8, 13: 8 };
  const inflate = async u => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer());
  async function mat(buf) {
    const u = new Uint8Array(buf), txt = new TextDecoder('latin1').decode(u.subarray(0, 116)); if (/^MATLAB 7\.3/.test(txt) || (u[0] === 0x89 && u[1] === 0x48 && u[2] === 0x44)) bad('This is a MATLAB 7.3 file, which cannot be read here. In MATLAB load it and save it again with: save("file.mat", "-v7").'); if (!/^MATLAB 5/.test(txt)) bad('This .mat file is older than version 5 or damaged. In MATLAB save it again with: save("file.mat", "-v7").');
    const le = u[126] === 0x49, vars = {}, order = []; const tag = (v, p) => { const a = v.getUint32(p, le), sm = a >>> 16; return sm ? { t: a & 0xffff, n: sm, d: p + 4, e: p + 8 } : { t: a, n: v.getUint32(p + 4, le), d: p + 8, get e() { return p + 8 + Math.ceil(this.n / 8) * 8; } }; };
    const matrix = (v, p, end, nm, depth) => {
      if (end <= p) return; let q = tag(v, p); const fl = v.getUint32(q.d, le), cls = fl & 0xff; p = q.e; q = tag(v, p); const dims = Array.from(read(v, q.d, q.n / 4, 'i4', le)); p = q.e; q = tag(v, p); const own = new TextDecoder().decode(new Uint8Array(v.buffer, v.byteOffset + q.d, q.n)); p = q.e; const name = nm ?? own, n = dims.reduce((a, b) => a * b, 1);
      if (depth > 6) return;
      if (cls >= 6 && cls <= 15) { q = tag(v, p); if (!TY[q.t]) return; vars[name] = { dims, x: read(v, q.d, Math.min(n, q.n / SZ[q.t]), TY[q.t], le) }; order.push(name); return; }
      if (cls === 1 || cls === 2 || cls === 3) { let F = [null]; if (cls !== 1) { if (cls === 3) { q = tag(v, p); p = q.e; } q = tag(v, p); const L = v.getInt32(q.d, le); p = q.e; q = tag(v, p); F = Array.from({ length: L ? q.n / L : 0 }, (_, i) => new TextDecoder().decode(new Uint8Array(v.buffer, v.byteOffset + q.d + i * L, L)).replace(/\0.*$/s, '')); p = q.e; } for (let i = 0; i < Math.min(n, 200); i++) for (const f of F) { if (p + 8 > v.byteLength) return; q = tag(v, p); if (q.t === 14) matrix(v, q.d, q.d + q.n, name + (n > 1 || cls === 1 ? `{${i + 1}}` : '') + (f ? '.' + f : ''), depth + 1); p = q.e; } }
    };
    const v = new DataView(buf); let p = 128; while (p + 8 <= buf.byteLength) { const q = tag(v, p); if (q.t === 15) { const z = await inflate(u.subarray(q.d, q.d + q.n)), w = new DataView(z.buffer, z.byteOffset, z.byteLength), r = tag(w, 0); if (r.t === 14) matrix(w, r.d, r.d + r.n, null, 0); p = q.d + q.n; } else { if (q.t === 14) matrix(v, q.d, q.d + q.n, null, 0); p = q.e; } }
    const one = re => { const k = order.find(o => re.test(o.split('.').pop()) && vars[o].x.length === 1); return k ? vars[k].x[0] : null; }, fs = one(/^(fs|sr|samp(le|ling)?_?(rate|freq|frequency)?|f_?s(amp)?|sf)$/i), rate = one(/^rate$/i), rpm = one(/rpm/i) ?? (rate && order.some(o => /\.gs$/.test(o)) ? rate * 60 : null), channels = order.flatMap(o => split(o, vars[o].x, vars[o].dims, 'F'));
    return { channels: channels.slice(0, MAX_CH), fs, rpm, notes: channels.length > MAX_CH ? [`Only the first ${MAX_CH} of ${channels.length} channels are shown.`] : [] };
  }

  async function open(name, buf) {
    const u = new Uint8Array(buf, 0, Math.min(8, buf.byteLength)), h = String.fromCharCode(...u); let r;
    if (!buf.byteLength) bad('This file is empty.'); if (/^RIFF|^RF64/.test(h)) r = wav(buf); else if (h.slice(1, 6) === 'NUMPY') r = npy(buf); else if (/\.mat$/i.test(name) || h.startsWith('MATLAB') || h.slice(1, 4) === 'HDF') r = await mat(buf); else if (/^PK/.test(h)) bad(/\.xlsx?$/i.test(name) ? 'Excel files cannot be read here. In Excel choose Save as, CSV.' : 'Please unpack this ZIP file first and choose one file inside.'); else if (/\.(rar|7z|gz|tdms|h5|hdf5|xls|pdf|parquet)$/i.test(name)) bad('This file type cannot be read here. Export the signal as CSV, WAV, NPY or MAT.'); else r = text(buf);
    if (!r.channels.length) bad('No signal with at least 16 values was found in this file.'); return r;
  }
  root.Readers = { open, text, wav, npy, mat }; if (typeof module !== 'undefined') module.exports = root.Readers;
})(typeof window !== 'undefined' ? window : globalThis);
