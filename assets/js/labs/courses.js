/* The course in chapters: moving drawings with captions, worked problems (shown by the lab "solved" of physics.js), questions, new research beside a subject, and the overview with progress.
   A file adds chapters with Course.chapters('course', { bearing: { name, cap, draw, sum, ask } }). The files rotating, maintain and mecheng hold building blocks; course.js puts them together. Works in Node too, so the numbers can be tested. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports, C = node ? require('../course.js') : root.Course, PI = Math.PI, TAU = 2 * PI, G = 9.80665, f = (v, n = 3) => C.fmt(v, n);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k, ease = q => (q = clamp(q), q * q * (3 - 2 * q)), N = (id, label, min, max, step, value, unit = '') => ({ id, label, min, max, step, value, unit });
  /* area under the bell curve to the right of z */
  const tail = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), q = Math.exp(-z * z / 2) / Math.sqrt(TAU) * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z < 0 ? 1 - q : q; };
  /* the example machine: speed, teeth, blades and the bearing 6205, with all its frequencies in Hz */
  const RIG = (() => { const n = 1470, r = n / 60, z1 = 21, z2 = 64, b = 8, z = 9, d = 7.94, D = 39.04, q = d / D, fan = r * z1 / z2; return { n, r, z1, z2, b, z, d, D, fan, mesh: r * z1, blade: b * fan, bpfo: z / 2 * r * (1 - q), bpfi: z / 2 * r * (1 + q), bsf: D / (2 * d) * r * (1 - q * q), ftf: r / 2 * (1 - q) }; })();
  const ALL = root.Chapters = root.Chapters || {};
  C.chapters = (course, set) => { for (const k in set) { const c = set[k]; ALL[course + '-' + k] = c; if (root.Lab?.solved) root.Lab.solved[course + '-' + k] = c.sum; } };
  C.kit = { PI, TAU, G, f, clamp, mix, ease, N, tail, sq: Math.sqrt,
    /* axes with names, returns the box */
    ax(g, p, x, y, w, h, xl = '', yl = '') { p.arrow(x, y + h, 0, -h - 6, 'il', 1.6); p.arrow(x, y + h, w + 6, 0, 'il', 1.6); if (yl) p.text(yl, x - 4, y - 13, 'ink', 'left', 14); if (xl) p.text(xl, x + w, y + h + 19, 'ink', 'right', 14); return [x, y, w, h]; },
    /* a curve in a box: u and v run from 0 to 1 */
    curve(p, [x, y, w, h], fn, c = 'accent', lw = 2.6, dash, to = 1, from = 0) { const L = []; for (let i = 0; i <= 80; i++) { const u = mix(from, to, i / 80); L.push([x + u * w, y + h - clamp(fn(u), -.05, 1.04) * h]); } if (to > from) p.line(L, c, lw, dash); return L.at(-1); },
    at: ([x, y, w, h], u, v) => [x + u * w, y + h - v * h],
    bar(g, p, x, y, w, k, t, c = 'accent') { p.text(t, x, y - 7, 'ink', 'left', 14); p.fill([[x, y], [x + w, y], [x + w, y + 12], [x, y + 12]], 'grid', null); const q = clamp(k) * w; if (q > 1) p.fill([[x, y], [x + q, y], [x + q, y + 12], [x, y + 12]], c, null); },
    rect(p, x, y, w, h, c = 'i1', s = 'il', lw) { p.fill([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], c, s, lw); },
    /* springs, ground, bearings seen from the side */
    spring(p, x, y0, y1, r = 9, n = 6) { const L = [[x, y0]]; for (let i = 0; i <= n * 2; i++) L.push([x + (i === 0 || i === n * 2 ? 0 : i % 2 ? r : -r), mix(y0, y1, (i + 1) / (n * 2 + 2))]); L.push([x, y1]); p.line(L, 'il', 2); },
    ground(p, x, y, w) { p.line([[x, y], [x + w, y]], 'il', 2.2); for (let i = 6; i < w; i += 11) p.line([[x + i, y], [x + i - 6, y + 7]], 'im', 1.2); },
    foot(p, x, y, h) { p.fill([[x - 12, y], [x + 12, y], [x + 19, y + h], [x - 19, y + h]], 'i0'); },
    /* two pictures in one: the machine left (on a phone above), its signal right (below). Each one gets a box of its own in g.w and g.h */
    both: (left, right, q = .39) => { const d = (g, p, t, k, u) => { const W = g.w, H = g.h, wide = W >= 560, box = (x, y, w, h, fn) => { g.save(); g.translate(x, y); g.w = w; g.h = h; fn(g, p, t, k, u); g.restore(); g.w = W; g.h = H; }; if (wide) { box(8, 0, W * q - 8, H, left); box(W * (q + .02), 0, W * (.97 - q), H, right); } else { box(6, 0, W - 12, H * .42, left); box(0, H * .42, W, H * .58, right); } }; d.tall = true; return d; },
    /* the machine of the course: motor, coupling, gearbox, fan. o.hot marks a part, o.shake moves it, o.see shows the sensor */
    RIG,
    rig(g, p, t, o = {}) { const K = C.kit, w = Math.min(g.w * .97, g.h * 1.75), u = w / 10, x = o.x ?? (g.w - w) / 2, y = o.y ?? g.h * .5 + u * .55, a = t * (o.speed ?? 2.4), c = (n, d) => o.hot === n ? 'iw' : d, j = n => o.hot === n && o.shake ? Math.sin(t * 41) * o.shake : 0, y2 = y - u, R = (n, X, Y, W, H, d) => K.rect(p, x + X * u, y + Y * u + j(n), W * u, H * u, c(n, d), o.hot === n ? 'fault' : 'il', 1.6);
      K.ground(p, x, y + 1.9 * u, w); R('gearbox', 4.5, -2, 2, 3.9, 'i1'); R('motor', .1, -1.1, 2.7, 2.2, 'i1'); for (let i = 1; i < 6; i++) p.line([[x + (.1 + i * .4) * u, y - .8 * u + j('motor')], [x + (.1 + i * .4) * u, y + .8 * u + j('motor')]], 'im', 1.2); p.fill([[x + .4 * u, y + 1.1 * u], [x + 2.4 * u, y + 1.1 * u], [x + 2.7 * u, y + 1.9 * u], [x + .1 * u, y + 1.9 * u]], 'i0');
      R('x', 2.8, -.15, 1.9, .3, 'i0'); R('coupling', 3.35, -.5, .22, 1, 'i2'); R('coupling', 3.68, -.5, .22, 1, 'i2'); R('gearbox', 5.1, -.36, .8, .72, 'i2'); R('gearbox', 5.1, -1.82, .8, 1.46, 'i2'); for (let i = 0; i < 5; i++) { const v = Math.sin(a + i * TAU / 5), q = Math.sin(-a * RIG.z1 / RIG.z2 + i * TAU / 5); if (Math.cos(a + i * TAU / 5) > 0) p.line([[x + 5.1 * u, y + .33 * v * u], [x + 5.9 * u, y + .33 * v * u]], 'il', 1.1); if (Math.cos(-a * RIG.z1 / RIG.z2 + i * TAU / 5) > 0) p.line([[x + 5.1 * u, y2 - (.09 + .66 * q) * u], [x + 5.9 * u, y2 - (.09 + .66 * q) * u]], 'il', 1.1); }
      R('x', 6.5, -1.15, 2.4, .3, 'i0'); p.fill([[x + 7.05 * u, y2 + .3 * u], [x + 7.55 * u, y2 + .3 * u], [x + 7.85 * u, y + 1.9 * u], [x + 6.75 * u, y + 1.9 * u]], 'i0'); R('support', 6.95, -1.4, .7, .8, 'i2'); const b = a * RIG.z1 / RIG.z2; for (let i = 0; i < RIG.b; i++) { const q = Math.cos(b + i * TAU / RIG.b), d = Math.sin(b + i * TAU / RIG.b); if (d >= -.05) p.fill([[x + 8.72 * u, y2 + j('fan')], [x + (8.72 + .22 * d) * u, y2 - 1.9 * q * u + j('fan')], [x + (8.95 + .25 * d) * u, y2 - 1.9 * q * u + j('fan')], [x + 9.05 * u, y2 + j('fan')]], c('fan', 'i1'), o.hot === 'fan' ? 'fault' : 'il', 1.2); } R('fan', 8.6, -1.32, .6, .64, 'i2');
      p.disc(x + 2.8 * u, y + j('bearing'), .3 * u, c('bearing', 'i2'), o.hot === 'bearing' ? 'fault' : 'il', 1.6); if (o.hot === 'bearing') p.disc(x + 2.8 * u, y, (.42 + .16 * Math.sin(t * 6)) * u, null, 'fault', 1.6); if (o.see) { K.rect(p, x + 2.25 * u, y - 1.45 * u, .42 * u, .35 * u, 'c2', null); p.line(Array.from({ length: 13 }, (_, i) => [x + (2.46 + i * .06) * u, y - (1.45 + i * .1 + .06 * Math.sin(i * .9 + t * 3)) * u]), 'c2', 1.8); }
      if (u > 23 && !o.plain) [['motor', 1.45], ['gearbox', 5.5], ['fan', 8.9]].forEach(([n, X]) => p.text(n, x + X * u, y + 1.9 * u + 22, o.hot === n ? 'fault' : 'muted', 'center', 13)); return { x, y, u, y2 }; },
    /* a ball bearing from the front with a damage on the outer ring: size from 0 to 1 */
    ball(g, p, x, y, R, a, size = 0, where = Math.PI / 2) { const n = 9, r = R * .15, rc = R * .665; p.disc(x, y, R, 'i1'); p.disc(x, y, R * .82, 'bg'); p.disc(x, y, R * .51, 'i2'); p.disc(x, y, R * .33, 'bg'); let near = 0; for (let i = 0; i < n; i++) { const q = a * .4 + i * TAU / n, d = Math.abs(((q - where + 9 * PI) % TAU) - PI); if (size && d < .13) near = 1; p.disc(x + rc * Math.cos(q), y + rc * Math.sin(q), r, 'i0'); } p.line([[x + R * .34 * Math.cos(a), y + R * .34 * Math.sin(a)], [x + R * .5 * Math.cos(a), y + R * .5 * Math.sin(a)]], 'il', 3); if (size > 0) { const X = x + R * .84 * Math.cos(where), Y = y + R * .84 * Math.sin(where); p.disc(X, Y, R * (.03 + .12 * size), 'fault', null); if (near) p.disc(X, Y, R * (.12 + .14 * size), null, 'fault', 2); } return near; },
    /* a spectrum: lines [place 0 to 1, height, colour, name] over a floor of noise */
    lines(g, p, b, L, floor = .03) { const [x, y, w, h] = b; p.line(Array.from({ length: 91 }, (_, i) => [x + w * i / 90, y + h - h * floor * (.5 + .5 * Math.abs(Math.sin(i * 12.9898) * 43758.5 % 1))]), 'im', 1.3); L.forEach(([u, v, c = 'accent', n]) => { if (v < .004) return; p.line([[x + u * w, y + h], [x + u * w, y + h - clamp(v) * h]], c, 3.6); if (n) p.text(n, x + u * w, y + h - clamp(v) * h - 7, c === 'fault' ? 'fault' : 'ink', 'center', 13); }); },
    /* a wave from -1 to 1 around the middle of a box */
    wave(p, [x, y, w, h], fn, c = 'accent', lw = 2, n = 260) { p.line(Array.from({ length: n + 1 }, (_, i) => [x + w * i / n, y + h / 2 - h * .48 * clamp(fn(i / n), -1.05, 1.05)]), c, lw); },
    /* short ringing hits; ph counts the hits */
    ring: (ph, n = 9, d = 7) => { const s = ph - Math.floor(ph); return Math.exp(-s * d) * Math.sin(s * n * TAU); }
  };
  if (node) { module.exports = { ALL, C }; return; }

  const { build, define, el } = root.Lab, KEY = 'mfd-chapters'; let mem = {}; const done = () => { try { return JSON.parse(localStorage.getItem(KEY)) || mem; } catch { return mem; } }, put = d => { mem = d; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* only for this visit */ } };
  /* ---------- the drawing: one caption after the other, or the one you press ---------- */
  define('concept', host => {
    const c = ALL[host.dataset.kind]; let k = 0, own = false, t0 = null; const caps = el('ol', { class: 'caps' }), L = build(host, { id: 'cc-' + host.dataset.kind, controls: [] }), p = L.canvas(w => w < 560 ? (c.draw.tall ? 440 : 300) : 350, 'Moving drawing: ' + c.name), P = root.Lab.pen;
    L.layout(null, p); L.say?.remove(); host.append(caps); const set = n => { k = n; [...caps.children].forEach((x, i) => x.firstChild.setAttribute('aria-pressed', String(i === n))); };
    c.cap.forEach((t, i) => caps.append(el('li', {}, el('button', { type: 'button', text: t, onclick: () => { own = true; t0 = null; set(i); L.wake(); } })))); set(0);
    L.draw = t => { const g = L.begin(p); if (t0 === null) t0 = t; let u = (t - t0) / 7; if (!own && u >= 1) { t0 = t; u = 0; set((k + 1) % c.cap.length); } c.draw(g, P(g), t + .8, k, L.playing === false && u === 0 ? 1 : clamp(u * 1.6)); };
  });
  /* ---------- three questions; all right means: chapter finished ---------- */
  define('ask', host => {
    const id = host.dataset.kind, c = ALL[id], ok = new Set(); host.classList.add('lab', 'askq'); const end = el('p', { class: 'say', 'aria-live': 'polite' }), say = () => { end.innerHTML = done()[id] ? '<b>Chapter finished.</b> It has a tick in the <a href="#university-courses">overview</a> now.' : `${ok.size} of ${c.ask.length} right. When all are right, the chapter gets a tick.`; };
    c.ask.forEach(([q, A, why], i) => { const out = el('p', { class: 'why', 'aria-live': 'polite' }), order = A.map((_, j) => j).sort((a, b) => ((a * 7 + i * 5 + id.length) % 3) - ((b * 7 + i * 5 + id.length) % 3)), row = el('div', { class: 'qa' }); order.forEach(j => { const b = el('button', { type: 'button', class: 'btn', text: A[j], onclick: () => { row.querySelectorAll('button').forEach(x => x.classList.remove('yes', 'no')); b.classList.add(j ? 'no' : 'yes'); out.textContent = j ? 'Not quite. Think again, or look at the drawing.' : 'Right. ' + why; if (!j) { ok.add(i); if (ok.size === c.ask.length) put({ ...done(), [id]: 1 }); say(); } } }); row.append(b); }); host.append(el('div', { class: 'q1' }, el('b', { text: `${i + 1}. ${q}` }), row, out)); });
    host.append(end); say();
  });
  /* ---------- the overview ---------- */
  define('courseplan', host => {
    const s = root.App.sections.find(x => x.id === 'course'), d = done(), won = t => d['course-' + t.id], n = s.topics.filter(won).length, all = s.topics.length, next = s.topics.find(t => !won(t)), parts = [...new Set(s.topics.map(t => t.group))]; host.classList.add('cplan', 'one'); host.dataset.s = 'course';
    host.append(el('div', { class: 'cptop' }, el('div', { class: 'xp', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': all, 'aria-valuenow': n, 'aria-label': s.title }, el('i', { style: `width:${n / all * 100}%` })), el('p', {}, `${n} of ${all} chapters finished. `, next && el('a', { class: 'btn main', href: '#course-' + next.id, text: n ? 'Go on with chapter ' + next.title : 'Begin with chapter 1' }))),
      ...parts.map((g, i) => el('section', {}, el('h4', { text: `Part ${i + 1}: ${g}` }), el('p', { class: 'cpex' }, el('a', { href: 'account/', text: 'Exam and certificate' })), el('ol', {}, ...s.topics.filter(t => t.group === g).map(t => el('li', { class: won(t) ? 'won' : '' }, el('a', { href: '#course-' + t.id, text: t.title })))))));
  });
})(typeof window === 'undefined' ? globalThis : window);
