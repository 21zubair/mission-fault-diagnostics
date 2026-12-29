/* A small frame for the interactive labs: controls, canvases, plots, play and pause. */
(function () {
  'use strict';
  const defs = {}, live = new Set(), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, attrs, ...kids) => { const e = document.createElement(tag); for (const k in attrs || {}) k === 'text' ? e.textContent = attrs[k] : k.startsWith('on') ? e.addEventListener(k.slice(2), attrs[k]) : attrs[k] != null && e.setAttribute(k, attrs[k]); e.append(...kids.filter(k => k != null)); return e; };
  /* Resolve CSS colour tokens (light-dark included) into plain colours a canvas can use. */
  let cache = {};
  const probe = el('i', { hidden: '' });
  function color(name) { if (cache[name]) return cache[name]; if (!probe.isConnected) document.body.append(probe); probe.style.color = 'var(--' + name + ')'; return cache[name] = getComputedStyle(probe).color; }
  /* Moving pictures: the drawing code names a few fixed colours; here they become the tones of the chosen look. */
  const TONE = { '#3f5c8f': 'il', '#4a6ca3': 'il', '#4a5f8f': 'il', '#2f4a7d': 'ink', '#26304f': 'ink', '#8fb3dc': 'im', '#8a97b3': 'im', '#ffffff': 'i0', '#eef2fb': 'i0', '#fffbe9': 'i0', '#a4d4fb': 'i1', '#a9d6fa': 'i1', '#b9d2ec': 'i1', '#a4e6cd': 'i1', '#8fe0c4': 'i1', '#ffe08f': 'i1', '#ffd98a': 'i1', '#c9d3e6': 'i1', '#c9bdff': 'i2', '#c3b5fd': 'i2', '#6fbcf7': 'i1', '#7fbdf2': 'i2', '#b9a7f5': 'i2', '#ff9fbd': 'i2', '#ffc24d': 'i2', '#ffc48f': 'i2', '#ffb48f': 'i2', '#5aa9f0': 'accent', '#2f86e8': 'accent', '#ff4d40': 'fault', '#ff8a5c': 'fault', '#ffb3a8': 'iw', '#ffc2b8': 'iw', '#ff8f84': 'iw' };
  const tone = c => { if (typeof c !== 'string' || c[0] !== '#') return c; if (TONE[c]) return color(TONE[c]); const b = c.length === 9 && TONE[c.slice(0, 7)]; return b ? `color-mix(in srgb, ${color(b)} ${Math.round(parseInt(c.slice(7), 16) / 2.55)}%, transparent)` : c; }, P2 = CanvasRenderingContext2D.prototype;
  const toned = g => { if (g._toned) return; g._toned = true; for (const k of ['fillStyle', 'strokeStyle']) { const d = Object.getOwnPropertyDescriptor(P2, k); Object.defineProperty(g, k, { get() { return d.get.call(g); }, set(v) { d.set.call(g, tone(v)); } }); } const fd = Object.getOwnPropertyDescriptor(P2, 'font'); Object.defineProperty(g, 'font', { get() { return fd.get.call(g); }, set(v) { fd.set.call(g, /Barlow$/.test(v) ? v + ', sans-serif' : v); } }); const rad = g.createRadialGradient; g.createRadialGradient = (...a) => { const s = rad.apply(g, a), add = s.addColorStop; s.addColorStop = (o, c) => add.call(s, o, tone(c)); return s; }; };
  function repaint() { cache = {}; live.forEach(l => l.dirty = true); kick(); }
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', repaint);
  new MutationObserver(repaint).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-tone'] });

  if (document.fonts) Promise.all(['14px', '600 14px'].map(s => document.fonts.load(s + ' Barlow'))).then(() => repaint(), () => { });
  let raf = 0, last = 0;
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  function loop(now) {
    raf = 0; const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; let again = false;
    live.forEach(l => { if (!l.host.isConnected) { if (l.owner && l.owner.isConnected) return; l.io.disconnect(); l.ro.disconnect(); live.delete(l); return; } if (!l.seen) return; if (l.playing) { l.t += dt; again = true; } if (l.playing || l.dirty) { l.dirty = false; l.draw(l.t, dt); } });
    if (again) kick();
  }

  function build(host, opt) {
    const hero = opt.hero, L = { host, owner: opt.owner, t: opt.t0 || 0, playing: !still && opt.animate !== false, dirty: true, seen: false, v: {}, draw() { } };
    host.classList.add('lab'); if (hero) host.classList.add('hero'); host.textContent = '';
    L.canvas = (h, label, cls) => {
      const c = el('canvas', { role: 'img', 'aria-label': label }); c._h = h; c._p = null;
      c.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); c._p = { x: e.clientX - b.left, y: e.clientY - b.top }; L.dirty = true; kick(); });
      c.addEventListener('pointerleave', () => { c._p = null; L.dirty = true; kick(); });
      L.ro.observe(c); if (cls) c.className = cls; return c;
    };
    L.ro = new ResizeObserver(() => { L.dirty = true; kick(); });
    L.begin = c => { const w = c.clientWidth || 300, h = typeof c._h === 'function' ? c._h(w) : c._h, r = Math.min(2, devicePixelRatio || 1); if (c.width !== Math.round(w * r) || c.height !== Math.round(h * r)) { c.width = Math.round(w * r); c.height = Math.round(h * r); c.style.height = h + 'px'; } const g = c.getContext('2d'); toned(g); g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, h); g.w = w; g.h = h; g.p = c._p; g.font = '14px Barlow, sans-serif'; g.lineJoin = 'round'; return g; };
    const bar = el('div', { class: 'controls' });
    const changed = id => { L.onchange && L.onchange(id); L.dirty = true; kick(); };
    (opt.controls || []).forEach(c => {
      L.v[c.id] = c.value;
      const uid = 'c-' + opt.id + '-' + c.id;
      if (c.type === 'seg') {
        const box = el('div', {}); c.options.forEach(([val, name]) => { const i = el('input', { type: 'radio', name: uid, id: uid + '-' + val, value: val, onchange: () => { L.v[c.id] = val; changed(c.id); } }); i.checked = val === c.value; box.append(el('label', {}, i, el('span', { text: name }))); });
        bar.append(el('fieldset', { class: 'seg' }, el('legend', { text: c.label }), box));
      } else if (c.type === 'select') {
        const s = el('select', { id: uid, onchange: () => { L.v[c.id] = s.value; changed(c.id); } }, ...c.options.map(([v, n]) => Array.isArray(n) ? el('optgroup', { label: v }, ...n.map(([a, b]) => el('option', { value: a, text: b }))) : el('option', { value: v, text: n }))); s.value = c.value; L['set_' + c.id] = v => { s.value = v; L.v[c.id] = v; changed(c.id); }; bar.append(el('label', { class: 'ctl' }, el('span', { text: c.label }), s));
      } else {
        const f = c.fmt || (v => v + (c.unit ? ' ' + c.unit : '')), o = el('output', { text: f(c.value) }), i = el('input', { type: 'range', id: uid, min: c.min, max: c.max, step: c.step, oninput: () => { L.v[c.id] = +i.value; o.textContent = f(+i.value); i.setAttribute('aria-valuetext', f(+i.value)); changed(c.id); } }); i.value = c.value; i.setAttribute('aria-valuetext', f(c.value));
        L['set_' + c.id] = v => { i.value = v; L.v[c.id] = v; o.textContent = f(v); };
        bar.append(el('label', { class: 'ctl' }, el('span', {}, c.label, o), i));
      }
    });
    (opt.buttons || []).forEach(([name, fn]) => bar.append(el('button', { class: 'btn', type: 'button', text: name, onclick: () => { fn(L); L.dirty = true; kick(); } })));
    if (opt.animate !== false && !hero) { const b = el('button', { class: 'btn play', type: 'button', text: L.playing ? 'Pause' : 'Play', onclick: () => { L.playing = !L.playing; b.textContent = L.playing ? 'Pause' : 'Play'; kick(); } }); bar.append(b); }
    L.bar = bar; L.say = el('p', { class: 'say', 'aria-live': 'off' });
    L.tell = html => { if (L._s !== html) { L._s = html; L.say.innerHTML = html; } };
    L.layout = (left, right) => { const rows = el('div', { class: 'rows' + (left && right ? '' : ' one') }); if (left) rows.append(el('div', { class: 'machine' }, left)); if (right) rows.append(el('div', { class: 'plots' }, ...[].concat(right))); host.append(rows, bar, L.say); };
    L.io = new IntersectionObserver(es => { L.seen = es[es.length - 1].isIntersecting; kick(); }, { rootMargin: '80px' }); L.io.observe(host);
    L.wake = () => { L.dirty = true; kick(); }; live.add(L); return L;
  }

  /* ---------- plotting ---------- */
  const tick = (a, b, n) => { const s = (b - a) / n, p = 10 ** Math.floor(Math.log10(s)), k = [1, 2, 2.5, 5, 10].find(k => k * p >= s) * p, out = []; for (let v = Math.ceil(a / k - 1e-9) * k; v <= b + k * 1e-6; v += k) out.push(Math.abs(v) < k * 1e-6 ? 0 : v); return out; };
  const short = v => Math.abs(v) >= 1000 ? (v / 1000).toLocaleString('en', { maximumFractionDigits: 1 }) + 'k' : (+v.toPrecision(3)).toString();
  /* o: x, y, w, h box; xs/ys or series; xlim, ylim; title, xlabel; marks [{x, label, color}] */
  function plot(g, o) {
    const L = o.left ?? 46, T = o.title ? 27 : 8, B = o.xlabel === undefined ? 8 : 38, x0 = o.x + L, y0 = o.y + T, w = o.w - L - 14, h = o.h - T - B, [xa, xb] = o.xlim, [ya, yb] = o.ylim, X = v => x0 + (v - xa) / (xb - xa) * w, Y = v => y0 + h - (v - ya) / (yb - ya) * h;
    const ink = o.ink || color('ink'), mut = o.ink || color('muted'), grid = o.gridc || color('grid');
    g.textBaseline = 'alphabetic'; g.textAlign = 'left'; g.font = '600 15px Barlow, sans-serif'; g.fillStyle = ink; if (o.title) g.fillText(o.title, o.x + 14, o.y + 18);
    g.font = '13.5px Barlow, sans-serif'; g.lineWidth = 1; g.strokeStyle = grid; g.fillStyle = mut;
    if (o.yticks !== 0) { g.textAlign = 'right'; tick(ya, yb, o.yticks || 3).forEach(v => { const y = Math.round(Y(v)) + .5; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + w, y); g.stroke(); g.fillText(o.yfmt ? o.yfmt(v) : short(v), x0 - 7, y + 4.5); }); }
    if (o.xlabel !== undefined) { g.textAlign = 'center'; const tk = tick(xa, xb, Math.max(2, Math.min(7, w / 84))); tk.forEach(v => g.fillText(o.xfmt ? o.xfmt(v) : short(v), X(v), y0 + h + 16)); g.fillText(o.xlabel, x0 + w / 2, y0 + h + 32); }
    g.strokeStyle = mut; g.beginPath(); g.moveTo(x0, y0 + h + .5); g.lineTo(x0 + w, y0 + h + .5); g.stroke();
    g.save(); g.beginPath(); g.rect(x0, y0 - 2, w, h + 4); g.clip();
    (o.marks || []).forEach(m => { if (m.x < xa || m.x > xb) return; g.strokeStyle = m.color || color('fault'); g.lineWidth = m.width || 1.5; g.setLineDash(m.dash || [5, 4]); g.beginPath(); g.moveTo(X(m.x), y0); g.lineTo(X(m.x), y0 + h); g.stroke(); g.setLineDash([]); });
    (o.series || (o.ys ? [{ xs: o.xs, ys: o.ys, color: o.color }] : [])).forEach(s => {
      g.strokeStyle = s.color || color('c1'); g.lineWidth = s.width || 1.4; g.beginPath(); const n = s.ys.length, xv = i => s.xs ? s.xs[i] : xa + (xb - xa) * i / (n - 1);
      if (n > w * 3) { let px = -1, lo = 0, hi = 0; for (let i = 0; i < n; i++) { const vx = xv(i); if (vx < xa || vx > xb) continue; const p = Math.floor(X(vx)), v = s.ys[i]; if (p !== px) { if (px >= 0) { g.lineTo(px, Y(hi)); g.lineTo(px, Y(lo)); } px = p; lo = hi = v; } else { if (v < lo) lo = v; if (v > hi) hi = v; } } if (px >= 0) { g.lineTo(px, Y(hi)); g.lineTo(px, Y(lo)); } }
      else { let on = false; for (let i = 0; i < n; i++) { const vx = xv(i); if (vx < xa || vx > xb) continue; on ? g.lineTo(X(vx), Y(s.ys[i])) : g.moveTo(X(vx), Y(s.ys[i])); on = true; } }
      g.stroke();
    });
    g.restore();
    g.font = '600 13.5px Barlow, sans-serif'; let used = [];
    (o.marks || []).forEach(m => { if (!m.label || m.x < xa || m.x > xb) return; const tw = g.measureText(m.label).width; let lx = X(m.x) + 5; if (lx + tw > x0 + w) lx = X(m.x) - tw - 5; let row = 0; while (used.some(u => u.row === row && lx < u.b + 8 && lx + tw > u.a - 8)) row++; used.push({ a: lx, b: lx + tw, row }); g.textAlign = 'left'; const ly = y0 + 12 + row * 17; g.fillStyle = color('bg'); g.globalAlpha = .85; g.fillRect(lx - 3, ly - 12, tw + 6, 16); g.globalAlpha = 1; g.fillStyle = o.ink || color('ink'); g.fillText(m.label, lx, ly); });
    if (g.p && o.hover !== false && g.p.x > x0 && g.p.x < x0 + w && g.p.y > y0 && g.p.y < y0 + h) {
      const s = (o.series || [{ xs: o.xs, ys: o.ys }])[0]; if (s && s.ys) { const v = xa + (g.p.x - x0) / w * (xb - xa), n = s.ys.length; let i = s.xs ? Math.round((v - s.xs[0]) / (s.xs[1] - s.xs[0])) : Math.round((v - xa) / (xb - xa) * (n - 1)); if (o.snap) { const r = Math.ceil(6 / w * (xb - xa) / ((s.xs ? s.xs[1] - s.xs[0] : (xb - xa) / n))); let b = i; for (let k = i - r; k <= i + r; k++) if (s.ys[k] > (s.ys[b] ?? -1)) b = k; i = b; } i = Math.max(0, Math.min(n - 1, i)); const xx = s.xs ? s.xs[i] : xa + (xb - xa) * i / (n - 1), t = (o.tip || ((a, b) => short(a) + ', ' + short(b)))(xx, s.ys[i]); g.strokeStyle = mut; g.lineWidth = 1; g.beginPath(); g.moveTo(X(xx), y0); g.lineTo(X(xx), y0 + h); g.stroke(); tag(g, t, X(xx) + 8, Math.max(y0 + 14, g.p.y - 12), x0 + w); }
    }
    return { X, Y, x0, y0, w, h };
  }
  function tag(g, t, x, y, right) { g.font = '600 14px Barlow, sans-serif'; const w = g.measureText(t).width + 14; if (x + w > right) x -= w + 16; g.fillStyle = color('ink'); g.beginPath(); g.roundRect(x, y - 14, w, 24, 4); g.fill(); g.fillStyle = color('bg'); g.textAlign = 'left'; g.fillText(t, x + 7, y + 3); }
  /* vertical bars; items [{label, v, color}] */
  function bars(g, o) {
    const L = 46, T = o.title ? 27 : 8, B = o.tilt ? 62 : 36, x0 = o.x + L, y0 = o.y + T, w = o.w - L - 12, h = o.h - T - B, top = o.max || Math.max(...o.items.map(i => i.v), 1e-9) * 1.1, n = o.items.length, bw = w / n;
    g.textAlign = 'left'; g.font = '600 15px Barlow, sans-serif'; g.fillStyle = color('ink'); if (o.title) g.fillText(o.title, o.x + 14, o.y + 18);
    g.font = '13.5px Barlow, sans-serif'; g.lineWidth = 1; tick(0, top, 3).forEach(v => { const y = Math.round(y0 + h - v / top * h) + .5; g.strokeStyle = color('grid'); g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + w, y); g.stroke(); g.fillStyle = color('muted'); g.textAlign = 'right'; g.fillText(o.fmt ? o.fmt(v) : short(v), x0 - 7, y + 4.5); });
    let hit = null; o.items.forEach((it, i) => { const pad = Math.min(bw * .14, 14), bh = Math.max(0, Math.min(1, it.v / top)) * h, x = x0 + i * bw + pad; g.fillStyle = it.color || color('c1'); g.beginPath(); g.roundRect(x, y0 + h - bh, Math.max(1, bw - 2 * pad), bh, bw > 12 ? [4, 4, 0, 0] : 0); g.fill(); if (it.label != null && (it.keep || bw > 22 || i % Math.ceil(24 / bw) === 0)) { g.fillStyle = color('muted'); g.textAlign = 'center'; const parts = String(it.label).split('\n'); parts.forEach((p, k) => g.fillText(p, x0 + (i + .5) * bw, y0 + h + 17 + k * 15)); } if (it.show) { g.fillStyle = color('ink'); g.textAlign = 'center'; g.font = '600 14px Barlow, sans-serif'; g.fillText(it.show, x0 + (i + .5) * bw, y0 + h - bh - 6); g.font = '13.5px Barlow, sans-serif'; } if (g.p && g.p.x >= x0 + i * bw && g.p.x < x0 + (i + 1) * bw && g.p.y > y0 && g.p.y < y0 + h) hit = [it, x0 + (i + .5) * bw]; });
    g.strokeStyle = color('muted'); g.beginPath(); g.moveTo(x0, y0 + h + .5); g.lineTo(x0 + w, y0 + h + .5); g.stroke();
    if (hit) tag(g, (hit[0].name || String(hit[0].label ?? '').replace('\n', ' ')) + ': ' + (o.fmt || short)(hit[0].v), hit[1] + 6, g.p.y, x0 + w);
    return { x0, y0, w, h };
  }
  const legend = (g, items, x, y) => { g.font = '14px Barlow, sans-serif'; g.textAlign = 'left'; items.forEach(([n, c]) => { g.fillStyle = c; g.beginPath(); g.arc(x + 5, y - 4.5, 5, 0, 7); g.fill(); g.fillStyle = color('ink'); g.fillText(n, x + 15, y); x += g.measureText(n).width + 34; }); };

  function heat(g, box, cols, ymax, dy) { // one hue: page background to blue to ink
    const parse = s => (s.match(/[\d.]+/g) || [0, 0, 0]).slice(0, 3).map(Number), A = parse(color('bg')), B = parse(color('c1')), C = parse(color('ink')), rows = Math.min(cols[0].length, Math.floor(ymax / dy)), im = new ImageData(cols.length, rows); let mx = 0; cols.forEach(c => { for (let i = 2; i < rows; i++) if (c[i] > mx) mx = c[i]; });
    cols.forEach((c, i) => { for (let j = 0; j < rows; j++) { let v = Math.max(0, 1 + Math.log10(c[j] / mx + 1e-6) / 1.7), k = 4 * ((rows - 1 - j) * cols.length + i); const u = v < .6 ? v / .6 : 1, w = v < .6 ? 0 : (v - .6) / .4; for (let z = 0; z < 3; z++) im.data[k + z] = (A[z] + (B[z] - A[z]) * u) * (1 - w) + C[z] * w; im.data[k + 3] = 255; } });
    const o = document.createElement('canvas'); o.width = cols.length; o.height = rows; o.getContext('2d').putImageData(im, 0, 0); g.imageSmoothingEnabled = true; g.drawImage(o, box.x0, box.y0, box.w, box.h);
  }

  window.Lab = { heat, reset: () => { cache = {}; }, define: (id, fn) => defs[id] = fn, build, color, plot, bars, legend, el, short, still, mount(rootEl) { rootEl.querySelectorAll('[data-lab]').forEach(h => { const f = defs[h.dataset.lab]; if (f) try { f(h, h.dataset); } catch (e) { console.error(h.dataset.lab, e); h.textContent = 'This lab could not start. Reload the page to try again.'; } }); kick(); } };
})();
