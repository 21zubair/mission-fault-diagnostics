/* Isometric charts that can be turned: boxes, sheets, balls and lines are sorted by depth and painted from back to front.
   World: x and y lie on the floor, z goes up, the middle of the floor is (0, 0). At a turn of 45 degrees x runs to the lower right and y to the lower left, as in iso.js.
   The arithmetic has no browser in it and is tested in tests/iso3.test.js. */
(function (root) {
  'use strict';
  const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

  /* ---- colours: any CSS colour becomes [r, g, b] ---- */
  let one = null, memo = {};
  const rgb = c => { if (Array.isArray(c)) return c; if (memo[c]) return memo[c]; const m = /^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)\)$/.exec(c); if (m) return memo[c] = [+m[1], +m[2], +m[3]]; one ||= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true }); one.fillStyle = '#000'; one.fillStyle = c; one.fillRect(0, 0, 1, 1); const d = one.getImageData(0, 0, 1, 1).data; return memo[c] = [d[0], d[1], d[2]]; };
  const css = a => `rgb(${a.map(v => Math.round(clamp(v, 0, 255))).join(',')})`, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const pal = name => root.Lab.color(name);
  const through = (S, v) => { v = clamp(v) * (S.length - 1); const i = Math.min(S.length - 2, Math.floor(v)); return mix(S[i], S[i + 1], v - i); };
  /* one hue for more and more; two hues around a quiet middle for less and more */
  const ramp = v => css(through(['iq-l0', 'iq-l2', 'iq-a2', 'iq-a3'].map(k => rgb(pal(k))), v)), split = v => css(through(['iq-a3', 'iq-a0', 'iq-m0', 'iq-h0', 'iq-h2', 'iq-h3'].map(k => rgb(pal(k))), v < .5 ? v * .8 : .4 + (v - .5) * 1.2));
  const shade = (c, k) => css(k < 0 ? mix(rgb(c), [0, 0, 0], -k) : mix(rgb(c), [255, 255, 255], k));

  /* ---- projection ---- */
  function lens({ cx = 0, cy = 0, s = 1, yaw = 45, tilt = 32 }) {
    const a = yaw * TAU / 360, b = tilt * TAU / 360, ca = Math.cos(a), sa = Math.sin(a), sb = Math.sin(b), cb = Math.cos(b);
    return { cx, cy, s, ca, sa, sb, cb, at: (x, y, z = 0) => { const v = x * sa + y * ca; return [cx + s * (x * ca - y * sa), cy + s * (v * sb - z * cb)]; }, depth: (x, y, z = 0) => (x * sa + y * ca) * cb + z * sb, far: { x: sa >= 0 ? -1 : 1, y: ca >= 0 ? -1 : 1 } };
  }
  const inside = (Q, x, y) => { let on = false; for (let i = 0, j = Q.length - 1; i < Q.length; j = i++) { const [a, b] = Q[i], [c, d] = Q[j]; if ((b > y) !== (d > y) && x < (c - a) * (y - b) / (d - b) + a) on = !on; } return on; };

  /* ---- one picture ---- */
  function scene(g, o) {
    /* the size fits the view without the sway (fit), so the picture does not breathe */
    const [X0, X1] = o.x || [-50, 50], [Y0, Y1] = o.y || [-50, 50], [Z0, Z1] = o.z || [0, 60], p = { l: 18, r: 18, t: 12, b: 26, ...o.pad }, F0 = lens({ yaw: o.fit ?? o.yaw ?? 45, tilt: o.tilt ?? 32 }), K = [X0, X1].flatMap(x => [Y0, Y1].flatMap(y => [Z0, Z1].map(z => F0.at(x, y, z)))), box = [0, 1].map(i => [Math.min(...K.map(q => q[i])), Math.max(...K.map(q => q[i]))]), W = box[0][1] - box[0][0], H = box[1][1] - box[1][0], s = Math.min((o.W - p.l - p.r) / W, (o.H - p.t - p.b) / H, o.max || 1e9);
    const L = lens({ s, yaw: o.yaw ?? 45, tilt: o.tilt ?? 32, cx: (o.X || 0) + p.l + (o.W - p.l - p.r - s * W) / 2 - s * box[0][0], cy: (o.Y || 0) + p.t + (o.H - p.t - p.b - s * H) / 2 - s * box[1][0] }), A = [], C = k => /^(iq-)?[lmah][0-3]$/.test(k) ? pal(k.startsWith('iq-') ? k : 'iq-' + k) : /^(line|floor)$/.test(k) ? pal('iq-' + k) : /^--/.test(k) ? pal(k.slice(2)) : k;
    const add = (d, layer, fn, hit) => A.push({ d, layer, fn, hit, n: A.length }), mid = Q => L.depth(...[0, 1, 2].map(i => Q.reduce((a, q) => a + (q[i] || 0), 0) / Q.length));
    const S = { L, C, s, at: L.at, list: A, tone: C };
    const path = Q => { g.beginPath(); Q.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); };
    S.quad = (Q, fill, { al = 1, line = 'line', w = 1, id, layer = 0, d } = {}) => { const F = Q.map(q => L.at(...q)); add(d ?? mid(Q), layer, () => { g.globalAlpha = al; if (fill) { g.fillStyle = C(fill); path(F); g.closePath(); g.fill(); } if (line) { g.globalAlpha = Math.min(1, al + .25); g.strokeStyle = C(line); g.lineWidth = w * .8; path(F); g.closePath(); g.stroke(); } g.globalAlpha = 1; }, id == null ? null : { id, F: [F] }); return S; };
    /* t: a tone (l, m, a, h) or any colour; the three visible sides get three shades */
    S.box = (x, y, z, w, d, h, { t = 'l', al = 1, id, line = 'line', lw = .8, layer = 0, dd = 0 } = {}) => {
      if (h < 0) { z += h; h = -h; } h = Math.max(h, .25); const fx = -L.far.x > 0 ? x + w : x, fy = -L.far.y > 0 ? y + d : y, tone = /^[lmah]$/.test(t), top = [[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], a = [[fx, y, z], [fx, y + d, z], [fx, y + d, z + h], [fx, y, z + h]], b = [[x, fy, z], [x + w, fy, z], [x + w, fy, z + h], [x, fy, z + h]];
      const right = Math.abs(L.ca) > .001 ? (-L.far.x) * L.ca > 0 : L.sa * -L.far.y < 0, ka = tone ? t + (right ? 2 : 1) : shade(C(t), right ? -.26 : -.12), kb = tone ? t + (right ? 1 : 2) : shade(C(t), right ? -.12 : -.26), F = [[a, ka], [b, kb], [top, tone ? t + 0 : C(t)]].map(([Q, c]) => [Q.map(q => L.at(...q)), C(c)]);
      add(L.depth(x + w / 2, y + d / 2, z + h / 2) + dd, layer, () => { g.globalAlpha = al; F.forEach(([Q, c]) => { g.fillStyle = c; path(Q); g.closePath(); g.fill(); if (line) { g.strokeStyle = C(line); g.lineWidth = lw; g.stroke(); } }); g.globalAlpha = 1; }, id == null ? null : { id, F: F.map(q => q[0]) }); return S;
    };
    S.ball = (x, y, z, r, fill = 'a1', { id, line = 'line', al = 1, layer = 0, px, dd = 0, shape } = {}) => { const [a, b] = L.at(x, y, z), q = px || r * s; add(L.depth(x, y, z) + r + dd, layer, () => { g.globalAlpha = al; g.fillStyle = C(fill); g.beginPath(); if (shape === 'sq') g.rect(a - q * .9, b - q * .9, q * 1.8, q * 1.8); else if (shape === 'tri') { g.moveTo(a, b - q * 1.2); g.lineTo(a + q * 1.1, b + q * .8); g.lineTo(a - q * 1.1, b + q * .8); g.closePath(); } else g.arc(a, b, q, 0, TAU); g.fill(); if (line) { g.strokeStyle = C(line); g.lineWidth = Math.min(.9, q * .3); g.stroke(); } if (q > 5 && !shape) { g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(a - q * .3, b - q * .34, q * .26, 0, TAU); g.fill(); } g.globalAlpha = 1; }, id == null ? null : { id, c: [a, b, Math.max(q, 7)] }); return S; };
    S.line = (Q, c = 'line', w = 1.6, { dash, layer = 0, al = 1, d, piece } = {}) => { if (piece) { for (let i = 1; i < Q.length; i++) S.line([Q[i - 1], Q[i]], c, w, { dash, layer, al }); return S; } const F = Q.map(q => L.at(...q)); add(d ?? mid(Q), layer, () => { g.globalAlpha = al; g.strokeStyle = C(c); g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; if (dash) g.setLineDash(dash === true ? [5, 5] : dash); path(F); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; }); return S; };
    S.arrow = (a, b, c = 'a3', w = 2.4, q = {}) => { S.line([a, b], c, w, q); const P = L.at(...a), Q = L.at(...b), r = Math.atan2(Q[1] - P[1], Q[0] - P[0]), n = q.head || 10; if (Math.hypot(Q[0] - P[0], Q[1] - P[1]) > 5) add(L.depth(...b) + .5, q.layer || 0, () => { g.fillStyle = C(c); g.beginPath(); g.moveTo(Q[0] + 2 * Math.cos(r), Q[1] + 2 * Math.sin(r)); g.lineTo(Q[0] - n * Math.cos(r - .42), Q[1] - n * Math.sin(r - .42)); g.lineTo(Q[0] - n * Math.cos(r + .42), Q[1] - n * Math.sin(r + .42)); g.fill(); }); return S; };
    S.text = (str, x, y, z, { c = '--ink', size = 14, bold, align = 'center', layer = 2, halo = true, dx = 0, dy = 0, up } = {}) => { const [a, b] = L.at(x, y, z || 0); add(L.depth(x, y, z || 0), layer, () => { g.font = `${bold ? '600 ' : ''}${size}px Barlow, sans-serif`; g.textAlign = align; g.textBaseline = 'middle'; const q = String(str).split('\n'), k = size * 1.15, y0 = b + dy - (q.length - 1) * k * (up ? 1 : .5); if (halo) { g.lineJoin = 'round'; g.lineWidth = 4; g.strokeStyle = pal('bg'); g.globalAlpha = .82; q.forEach((v, i) => g.strokeText(v, a + dx, y0 + i * k)); g.globalAlpha = 1; } g.fillStyle = C(c); q.forEach((v, i) => g.fillText(v, a + dx, y0 + i * k)); g.textBaseline = 'alphabetic'; }); return S; };
    /* floor with lines; the two walls behind the scene */
    S.floor = ({ x = [X0, X1], y = [Y0, Y1], nx = 5, ny = 5, z = Z0, fill = 'floor' } = {}) => { S.quad([[x[0], y[0], z], [x[1], y[0], z], [x[1], y[1], z], [x[0], y[1], z]], fill, { layer: -3, line: null }); for (let i = 0; i <= nx; i++) { const a = x[0] + (x[1] - x[0]) * i / nx; S.line([[a, y[0], z], [a, y[1], z]], '--grid', 1, { layer: -2 }); } for (let i = 0; i <= ny; i++) { const a = y[0] + (y[1] - y[0]) * i / ny; S.line([[x[0], a, z], [x[1], a, z]], '--grid', 1, { layer: -2 }); } return S; };
    S.walls = ({ n = 4, nx = 5, ny = 5 } = {}) => { const fx = L.far.x < 0 ? X0 : X1, fy = L.far.y < 0 ? Y0 : Y1; for (let i = 1; i <= n; i++) { const z = Z0 + (Z1 - Z0) * i / n; S.line([[X0, fy, z], [X1, fy, z]], '--grid', 1, { layer: -2 }); S.line([[fx, Y0, z], [fx, Y1, z]], '--grid', 1, { layer: -2 }); } [[X0, fy], [X1, fy], [fx, Y0], [fx, Y1]].forEach(([a, b]) => S.line([[a, b, Z0], [a, b, Z1]], '--grid', 1, { layer: -2 })); return S; };
    /* labels stand at the near edges: x: { label, ticks: [[value, text]] }, the same for y; z stands at the left corner */
    S.axes = ({ x, y, z, size = 14 } = {}) => {
      const ny = L.far.y < 0 ? Y1 : Y0, nx = L.far.x < 0 ? X1 : X0, off = 7 / s, ex = [0, L.far.y < 0 ? off : -off], ey = [L.far.x < 0 ? off : -off, 0];
      const put = (T, at, e, name, m) => { const [a, b] = L.at(...at(0)), [c, d] = L.at(at(0)[0] + e[0], at(0)[1] + e[1]), side = c - a > 3 ? 'left' : c - a < -3 ? 'right' : 'center', al = { align: side, layer: 1, size, c: '--muted', halo: false }; (T || []).forEach(([v, str]) => { const q = at(v); S.text(str, q[0] + e[0] * 1.7, q[1] + e[1] * 1.7, Z0, al); }); if (name) { const q = at(m), A = L.at(...at(0)), B = L.at(...at(1)), n = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, wide = Math.max(0, ...(T || []).flatMap(([, k]) => String(k).split('\n').map(v => v.length))) * size * .5; let u = [(B[1] - A[1]) / n, -(B[0] - A[0]) / n]; if (u[0] * (c - a) + u[1] * (d - b) < 0) u = [-u[0], -u[1]]; const far = T ? 16 + wide * Math.abs(u[0]) + 15 * Math.abs(u[1]) : 14, P = L.at(...q); add(1e3, 1, () => { g.font = `600 ${size}px Barlow, sans-serif`; const w = g.measureText(name).width / 2, d = far + w * Math.abs(u[0]) * .7, x = clamp(P[0] + u[0] * d, (o.X || 0) + w + 4, (o.X || 0) + o.W - w - 4), y = Math.min((o.Y || 0) + o.H - 6, P[1] + u[1] * d + 5); g.textAlign = 'center'; g.fillStyle = pal('ink'); g.fillText(name, x, y); }); } };
      if (x) put(x.ticks, v => [v, ny], ex, x.label, (X0 + X1) / 2); if (y) put(y.ticks, v => [nx, v], ey, y.label, (Y0 + Y1) / 2);
      if (z) { const K = [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]].sort((a, b) => L.at(...a)[0] - L.at(...b)[0])[0]; S.line([[...K, Z0], [...K, Z1]], '--muted', 1.2, { layer: -1 }); (z.ticks || []).forEach(([v, str]) => S.text(str, K[0], K[1], v, { align: 'right', dx: -7, size, c: '--muted', layer: 1, halo: false })); if (z.label) S.text(z.label, K[0], K[1], Z1, { align: 'left', dy: -24, dx: -10, bold: true, size, layer: 1, halo: false }); }
      return S;
    };
    /* paint everything; returns the thing under the pointer */
    S.pick = pt => { if (pt) for (let i = A.length - 1; i >= 0; i--) { const h = A[i].hit; if (h && (h.c ? Math.hypot(pt.x - h.c[0], pt.y - h.c[1]) <= h.c[2] : h.F.some(F => inside(F, pt.x, pt.y)))) return h.id; } return null; };
    S.done = pt => { A.sort((a, b) => a.layer - b.layer || a.d - b.d || a.n - b.n); A.forEach(q => q.fn()); g.globalAlpha = 1; return S.pick(pt); };
    return S;
  }

  /* ---- turning with the hand, the slider or the arrow keys; a slow sway while the lab plays ---- */
  function turn(L, c, o = {}) {
    const V = { yaw: o.yaw ?? 45, tilt: o.tilt ?? 32, sway: o.sway ?? 5, ph: 0, grab: null, now: o.yaw ?? 45 }; c.style.touchAction = 'pan-y'; c.style.cursor = 'grab'; c.tabIndex = 0;
    c.addEventListener('pointerdown', e => { V.grab = { x: e.clientX, y: e.clientY, yaw: V.now, tilt: V.tilt, far: 0 }; V.yaw = V.now; V.ph = 0; try { c.setPointerCapture(e.pointerId); } catch { /* the pointer is gone */ } });
    c.addEventListener('pointermove', e => { const q = V.grab; if (!q) return; const dx = e.clientX - q.x, dy = e.clientY - q.y; q.far = Math.max(q.far, Math.hypot(dx, dy)); if (q.far < 5) return; V.yaw = q.yaw - dx * .4; if (e.pointerType !== 'touch') V.tilt = clamp(q.tilt + dy * .2, 12, 78); c.style.cursor = 'grabbing'; V.moved = true; L.wake(); });
    const up = e => { const q = V.grab; V.grab = null; c.style.cursor = 'grab'; if (q && q.far < 5 && V.click && e.type === 'pointerup') { const b = c.getBoundingClientRect(); V.click({ x: e.clientX - b.left, y: e.clientY - b.top }); } }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
    c.addEventListener('keydown', e => { const k = { ArrowLeft: 6, ArrowRight: -6 }[e.key]; if (k) { V.yaw += k; V.moved = true; } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') V.tilt = clamp(V.tilt + (e.key === 'ArrowUp' ? 4 : -4), 12, 78); else return; e.preventDefault(); L.wake(); });
    V.step = dt => { if (L.playing && !V.grab && !c._p) V.ph += dt; return V.now = V.yaw + V.sway * Math.sin(V.ph * .55); };
    V.at = dt => ({ yaw: V.step(dt), tilt: V.tilt, fit: V.yaw });
    V.reset = () => { V.yaw = o.yaw ?? 45; V.tilt = o.tilt ?? 32; V.ph = 0; L.wake(); };
    return V;
  }
  /* a small note beside the pointer */
  const tip = (g, str, p) => { if (!str || !p) return; g.font = '600 14px Barlow, sans-serif'; const q = String(str).split('\n'), w = Math.max(...q.map(v => g.measureText(v).width)) + 18, h = q.length * 18 + 10; let x = p.x + 14, y = p.y - h - 8; if (x + w > g.w - 4) x = Math.max(4, p.x - w - 12); if (y < 4) y = Math.min(g.h - h - 4, p.y + 16); g.fillStyle = pal('ink'); g.beginPath(); g.roundRect(x, y, w, h, 6); g.fill(); g.fillStyle = pal('bg'); g.textAlign = 'left'; q.forEach((v, i) => g.fillText(v, x + 9, y + 20 + i * 18)); };

  /* ---- shapes made of numbers ---- */
  /* density of a sample at the points at[] (normal kernel, width by Silverman's rule) */
  const density = (v, at, h) => { const n = v.length, m = v.reduce((a, b) => a + b, 0) / n, s = Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / Math.max(1, n - 1)), q = [...v].sort((a, b) => a - b), iq = quant(q, .75) - quant(q, .25); h ||= .9 * Math.min(s || 1e-6, (iq || s * 1.34) / 1.34 || 1e-6) * n ** -.2 || 1e-6; return at.map(x => v.reduce((a, b) => a + Math.exp(-.5 * ((x - b) / h) ** 2), 0) / (n * h * Math.sqrt(TAU))); };
  /* quantile of a sorted list, linear between two values (type 7) */
  const quant = (q, p) => { const k = (q.length - 1) * p, i = Math.floor(k); return q[i] + (q[Math.min(q.length - 1, i + 1)] - q[i]) * (k - i); };

  root.Iso3 = { scene, turn, tip, lens, inside, ramp, split, shade, mix, rgb, css, density, quant, clamp, fresh: () => { memo = {}; } }; if (typeof module !== 'undefined') module.exports = root.Iso3;
})(typeof window !== 'undefined' ? window : globalThis);
