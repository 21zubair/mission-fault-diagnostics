/* The courses in chapters: moving drawings with captions, worked problems (shown by the lab "solved" of physics.js), questions, and the overview with progress.
   Each course adds its chapters with Course.chapters('maintain', { why: { name, cap, draw, sum, ask } }). Works in Node too, so the numbers can be tested. */
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports, C = node ? require('../course.js') : root.Course, PI = Math.PI, TAU = 2 * PI, G = 9.80665, f = (v, n = 3) => C.fmt(v, n);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k, ease = q => (q = clamp(q), q * q * (3 - 2 * q)), N = (id, label, min, max, step, value, unit = '') => ({ id, label, min, max, step, value, unit });
  /* area under the bell curve to the right of z */
  const tail = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), q = Math.exp(-z * z / 2) / Math.sqrt(TAU) * t * (.31938153 + t * (-.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429)))); return z < 0 ? 1 - q : q; };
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
    foot(p, x, y, h) { p.fill([[x - 12, y], [x + 12, y], [x + 19, y + h], [x - 19, y + h]], 'i0'); }
  };
  if (node) { module.exports = { ALL, C }; return; }

  const { build, define, el } = root.Lab, KEY = 'mfd-chapters'; let mem = {}; const done = () => { try { return JSON.parse(localStorage.getItem(KEY)) || mem; } catch { return mem; } }, put = d => { mem = d; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* only for this visit */ } };
  /* ---------- the drawing: one caption after the other, or the one you press ---------- */
  define('concept', host => {
    const c = ALL[host.dataset.kind]; let k = 0, own = false, t0 = null; const caps = el('ol', { class: 'caps' }), L = build(host, { id: 'cc-' + host.dataset.kind, controls: [] }), p = L.canvas(w => w < 560 ? 300 : 350, 'Moving drawing: ' + c.name), P = root.Lab.pen;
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
    const T = ['maintain', 'rotating', 'mecheng', 'aeroeng'].map(s => root.App.sections.find(x => x.id === s)).filter(Boolean), d = done(); host.classList.add('cplan');
    host.append(...T.map(s => { const n = s.topics.filter(t => d[s.id + '-' + t.id]).length; return el('section', { 'data-s': s.id }, el('h3', { text: s.title }), el('p', { text: s.blurb }), el('div', { class: 'xp', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': s.topics.length, 'aria-valuenow': n, 'aria-label': s.title }, el('i', { style: `width:${n / s.topics.length * 100}%` })), el('p', { class: 'count', text: n ? `${n} of ${s.topics.length} chapters finished` : `${s.topics.length} chapters` }), el('ol', {}, ...s.topics.map(t => el('li', { class: d[s.id + '-' + t.id] ? 'won' : '' }, el('a', { href: `#${s.id}-${t.id}`, text: t.title }))))); }));
  });
})(typeof window === 'undefined' ? globalThis : window);
