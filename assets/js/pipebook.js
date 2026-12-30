/* The simulated machine behind "Walk the pipeline": one bearing, one sensor, and every step of the diagnosis calculated from its signal. The words are in data/pipe.json.
   Works in the browser (window.PipeBook) and in Node, so tests/pipe.test.js can check it. */
(function (root) {
  'use strict';
  const D = root.DSP || require('./dsp.js'), FS = 12000, N = 4096, TAU = Math.PI * 2, RATE = { o: 3.583, i: 5.417, b: 4.706 }, CAGE = .398, CLASS = ['h', 'o', 'i', 'b'], NAME = { h: 'Healthy', o: 'Outer ring fault', i: 'Inner ring fault', b: 'Ball fault' }, BAND = [2100, 4100];
  const mean = D.mean, median = A => { const B = Array.from(A).sort((a, b) => a - b); return B[B.length >> 1]; }, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  /* the machine: shaft, gear tone, noise, and one ringing hit each time a ball meets the damage */
  function machine({ fault = 'o', size = .6, noise = .5, fr = 29, seed = 1 }) {
    const r = D.rng(seed), x = new Float64Array(N), p = [r(), r(), r()].map(v => v * TAU); for (let i = 0; i < N; i++) { const t = i / FS; x[i] = .35 * Math.sin(TAU * fr * t + p[0]) + .12 * Math.sin(TAU * 2 * fr * t + p[1]) + .16 * Math.sin(TAU * 21 * fr * t + p[2]) + noise * .5 * r.n(); }
    if (fault !== 'h') { const T = 1 / (RATE[fault] * fr); for (let t = -T * r(); t < N / FS; t += T * (1 + .012 * r.n())) { const load = fault === 'i' ? .55 + .45 * Math.cos(TAU * fr * t + p[1]) : fault === 'b' ? .6 + .4 * Math.cos(TAU * CAGE * fr * t + p[1]) : 1, a = 2.6 * size * load * (.85 + .3 * r()), k0 = Math.max(0, Math.ceil(t * FS)); for (let k = k0; k < Math.min(N, k0 + 110); k++) { const q = k / FS - t; x[k] += a * Math.exp(-q * 780) * Math.sin(TAU * 3050 * q); } } }
    return x;
  }
  /* errors of the recording: zero line, drift, mains hum, false spikes */
  function dirt(x, seed) { const r = D.rng(seed + 99), y = Float64Array.from(x), at = [], p = r() * TAU; for (let i = 0; i < N; i++) { const u = i / N; y[i] += .7 + .9 * u * u + .55 * Math.sin(TAU * 50 * i / FS + p); } for (let k = 0; k < 4; k++) { const i = 60 + Math.floor(r() * (N - 120)); y[i] += (r() < .5 ? -1 : 1) * 7; at.push(i); } return { y, at }; }
  /* least squares with a few known curves */
  function subtract(y, B) { const n = B.length, A = B.map(a => B.map(b => a.reduce((s, v, i) => s + v * b[i], 0))), c = B.map(a => a.reduce((s, v, i) => s + v * y[i], 0)); for (let i = 0; i < n; i++) { const p = A[i][i]; for (let j = i; j < n; j++) A[i][j] /= p; c[i] /= p; for (let k = 0; k < n; k++) if (k !== i) { const f = A[k][i]; for (let j = i; j < n; j++) A[k][j] -= f * A[i][j]; c[k] -= f * c[i]; } } return { z: y.map((v, i) => v - B.reduce((s, b, k) => s + c[k] * b[i], 0)), c }; }
  function clean(y) { const z = Float64Array.from(y), m = median(z.filter((_, i) => i % 7 === 0)), sd = 1.4826 * median(z.filter((_, i) => i % 7 === 0).map(v => Math.abs(v - m))); let spikes = 0; for (let i = 2; i < N - 2; i++) { const q = median([y[i - 2], y[i - 1], y[i + 1], y[i + 2]]), a = y[i] - q; if (Math.abs(a) > 4 + 2 * sd && Math.max(Math.abs(y[i - 1] - q), Math.abs(y[i + 1] - q)) < Math.abs(a) * .4) { z[i] = (y[i - 1] + y[i + 1]) / 2; spikes++; } }
    const ix = Array.from({ length: N }, (_, i) => i), w = TAU * 50 / FS, f = subtract(Array.from(z), [ix.map(() => 1), ix.map(i => i / N), ix.map(i => (i / N) ** 2), ix.map(i => Math.sin(w * i)), ix.map(i => Math.cos(w * i))]); return { x: Float64Array.from(f.z), spikes, offset: f.c[0], hum: Math.hypot(f.c[3], f.c[4]) }; }
  function views(x) { const band = D.bandpass(x, FS, ...BAND), env = D.envelope(band), m = mean(env), s = D.spectrum(x, FS), e = D.spectrum(env.map(v => v - m), FS); return { band, env, s, e }; }
  const mag = s => s.mag || s.a || s.y, fstep = s => s.df || s.f[1];
  /* how far does a line stand above its neighbourhood? the first two multiples count */
  function line(e, f) { const A = mag(e), d = fstep(e); let v = 0; for (const k of [1, 2]) { const c = k * f, a = Math.max(1, Math.floor(c * .982 / d)), b = Math.ceil(c * 1.018 / d); let t = 0; for (let i = a; i <= b; i++) t = Math.max(t, A[i]); const lo = Math.max(1, a - 14), P = []; for (let i = lo; i < b + 14; i++) if (i < a || i > b) P.push(A[i]); v += t / (median(P) + 1e-9) / k; } return v / 1.5; }
  const FEAT = [['rms', 'Root mean square', 'time'], ['kurt', 'Kurtosis', 'time'], ['crest', 'Crest factor', 'time'], ['fc', 'Centre of the spectrum', 'freq'], ['se', 'Spectral entropy', 'freq'], ['hit', 'Hits in the band', 'tf'], ['lo', 'Line of the outer ring', 'repeat'], ['li', 'Line of the inner ring', 'repeat'], ['lb', 'Line of the balls', 'repeat'], ['gini', 'Gini index of the outline', 'sparse'], ['pe', 'Order of the ups and downs', 'complex'], ['lz', 'New words in the signal', 'complex']], ID = Object.fromEntries(FEAT.map((f, i) => [f[0], i]));
  const kurt = x => { const m = mean(x); let a = 0, b = 0; for (const v of x) { const q = (v - m) ** 2; a += q; b += q * q; } return b * x.length / (a * a); };
  function words(x) { const m = median(x.filter((_, i) => i % 5 === 0)), s = Array.from({ length: 1024 }, (_, i) => x[i * 2] > m ? '1' : '0').join(''); let c = 0, i = 0; while (i < s.length) { let l = 1; while (i + l <= s.length && s.slice(0, i + l - 1).includes(s.slice(i, i + l))) l++; c++; i += l; } return c * 10 / 1024; }
  function order(x) { const c = [0, 0, 0, 0, 0, 0]; for (let i = 0; i + 2 < x.length; i++) { const a = x[i], b = x[i + 1], d = x[i + 2]; c[a <= b ? b <= d ? 0 : a <= d ? 1 : 2 : a <= d ? 3 : b <= d ? 4 : 5]++; } const n = c.reduce((a, b) => a + b, 0); return -c.reduce((s, v) => v ? s + v / n * Math.log(v / n) : s, 0) / Math.log(6); }
  function features(x, v, fr) {
    let e = 0, top = 0; for (const a of x) { e += a * a; top = Math.max(top, Math.abs(a)); } const rms = Math.sqrt(e / N), S = mag(v.s), d = fstep(v.s), P = S.map(a => a * a), sum = P.reduce((a, b) => a + b, 0); let fc = 0, se = 0; P.forEach((p, i) => { fc += p * i * d; const q = p / sum; if (q > 0) se -= q * Math.log(q); });
    const E = Array.from(v.env.subarray ? v.env.subarray(100, N - 100) : v.env.slice(100, N - 100)).filter((_, i) => i % 3 === 0).map(a => a * a).sort((a, b) => a - b), tot = E.reduce((a, b) => a + b, 0); let g = 0; E.forEach((a, i) => g += a / tot * (E.length - i - .5) / E.length); const L = k => Math.log10(line(v.e, RATE[k] * fr));
    return [rms, kurt(x), top / rms, fc / sum, se / Math.log(P.length), Math.log10(kurt(v.band)), L('o'), L('i'), L('b'), 1 - 2 * g, order(x), words(x)];
  }
  const one = o => { const x = clean(dirt(machine(o), o.seed).y).x, v = views(x); return features(x, v, o.fr); };
  /* ---------- learning: a table of windows, a ranking without twins, and one bell curve per class and feature ---------- */
  function* school() { const X = [], y = [], r = D.rng(5); for (let k = 0; k < 14; k++) for (let c = 0; c < 4; c++) { X.push(one({ fault: CLASS[c], size: .3 + .65 * r(), noise: .25 + .6 * r(), fr: 24 + 10 * r(), seed: 1000 + k * 4 + c })); y.push(c); yield X.length / 56; } return learn(X, y); }
  function learn(X, y, keep = 4) {
    const m = X[0].length, col = j => X.map(r => r[j]), sd = (A, u = mean(A)) => Math.sqrt(mean(A.map(v => (v - u) ** 2))), H = FEAT.map((_, j) => { const A = X.filter((_, i) => y[i] === 0).map(r => r[j]); return [mean(A), sd(A) + 1e-6]; });
    const fisher = FEAT.map((_, j) => { const A = col(j), u = mean(A); let a = 0, b = 0; for (let c = 0; c < 4; c++) { const Q = A.filter((_, i) => y[i] === c), q = mean(Q); a += Q.length * (q - u) ** 2; b += Q.reduce((s, v) => s + (v - q) ** 2, 0); } return a / (b + 1e-9); });
    const corr = (i, j) => { const A = col(i), B = col(j), a = mean(A), b = mean(B); return mean(A.map((v, k) => (v - a) * (B[k] - b))) / (sd(A) * sd(B) + 1e-12); }, pick = [], twin = {}; for (const j of FEAT.map((_, j) => j).sort((a, b) => fisher[b] - fisher[a])) { const t = pick.find(k => Math.abs(corr(j, k)) > .85); if (t !== undefined) twin[j] = t; else if (pick.length < keep) pick.push(j); }
    const G = [0, 1, 2, 3].map(c => FEAT.map((_, j) => { const A = X.filter((_, i) => y[i] === c).map(r => r[j]); return [mean(A), sd(A) + 1e-6]; })); return { X, y, H, fisher, pick: pick.sort((a, b) => a - b), twin, G, corr };
  }
  function guess(M, r, use = M.pick) { const L = M.G.map(g => use.reduce((s, j) => { const [u, d] = g[j], w = Math.max(d, M.H[j][1] * .5) * 1.3; return s - .5 * Math.min(40, ((r[j] - u) / w) ** 2) - Math.log(w); }, 0)), t = Math.max(...L), P = L.map(v => Math.exp(v - t)), s = P.reduce((a, b) => a + b, 0); return P.map(v => v / s); }
  /* the fair test: other windows, faster than all windows of the training */
  function* exam(M, { size, noise }) { const C = CLASS.map(() => [0, 0, 0, 0]), r = D.rng(77); for (let k = 0; k < 10; k++) for (let c = 0; c < 4; c++) { const p = guess(M, one({ fault: CLASS[c], size: clamp(size * (.8 + .4 * r()), .05, 1), noise, fr: 36 + 6 * r(), seed: 5000 + k * 4 + c })); C[c][p.indexOf(Math.max(...p))]++; yield; } return { C, acc: C.reduce((s, q, i) => s + q[i], 0) / 40 }; }
  const run = g => { let q; do q = g.next(); while (!q.done); return q.value; };
  /* one window through all steps */
  function pass(o, M) {
    const x0 = machine(o), { y, at } = dirt(x0, o.seed), c = clean(y), v = views(c.x), f = features(c.x, v, o.fr), S = { ...o, raw: y, at, ...c, ...v, f }; if (M) { S.z = f.map((a, j) => (a - M.H[j][0]) / M.H[j][1]); S.prob = guess(M, f); S.best = S.prob.indexOf(Math.max(...S.prob)); } return S;
  }
  /* damage that grows by a fixed share each day reaches the limit 1 after this many days */
  const days = (size, share = .06) => size >= 1 ? 0 : Math.log(1 / size) / Math.log(1 + share);
  root.PipeBook = { FS, N, RATE, CAGE, BAND, CLASS, NAME, FEAT, ID, machine, dirt, clean, views, line, features, one, school, learn, guess, exam, run, pass, days, mag, fstep, median }; if (typeof module !== 'undefined') module.exports = root.PipeBook;
})(typeof window !== 'undefined' ? window : globalThis);
