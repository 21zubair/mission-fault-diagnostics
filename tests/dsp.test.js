// Run with: node --test tests/*.test.js
const test = require('node:test'), assert = require('node:assert');
const D = require('../assets/js/dsp.js');
const near = (a, b, tol, m) => assert.ok(Math.abs(a - b) <= tol, `${m || ''} got ${a}, expected ${b} within ${tol}`);
const sine = (f, A, fs, n) => Float64Array.from({ length: n }, (_, i) => A * Math.sin(D.TAU * f * i / fs));
const peak = (s, lo, hi) => { let b = 0; s.f.forEach((f, i) => { if (f >= lo && f <= hi && (!b || s.a[i] > s.a[b])) b = i; }); return s.f[b]; };

test('spectrum: amplitude and frequency of a sine', () => { const s = D.spectrum(sine(125, 2, 4096, 4096), 4096); near(peak(s, 1, 2000), 125, .01); near(Math.max(...s.a), 2, .01); });
test('fft: inverse returns the input', () => { const r = D.rng(1), a = Float64Array.from({ length: 64 }, r.n), re = a.slice(), im = new Float64Array(64); D.fft(re, im); D.fft(re, im, true); a.forEach((v, i) => near(re[i], v, 1e-10)); });
test('bearing frequencies match the CWRU 6205 multipliers', () => {
  // SKF 6205: 9 balls, d = 0.3126 in, D = 1.537 in; published 3.5848, 5.4152, 0.39828, 2 x BSF = 4.7135
  const q = D.bearingFreqs(9, 0.3126 / 1.537, 0, 1);
  near(q.bpfo, 3.5848, .002); near(q.bpfi, 5.4152, .002); near(q.ftf, 0.39828, .0005); near(2 * q.bsf, 4.7135, .003);
});
test('planetary frequencies are consistent', () => { const q = D.planetaryFreqs(31, 95, 3, 10); assert.equal(q.zp, 32); near(q.fc, 10 * 31 / 126, 1e-9); near(q.sun, 3 * (10 - q.fc), 1e-9, 'sun rate = planets x relative speed'); near(q.ring, 3 * q.fc, 1e-9); });
for (const fault of ['outer', 'inner', 'ball']) test('envelope spectrum finds the ' + fault + ' fault', () => {
  const s = D.bearingSignal({ fault, noise: .1, dur: 1.3653 }), e = D.spectrum(D.envelope(D.bandpass(s.x, s.fs, 2200, 4200)), s.fs);
  near(peak(e, s.rate * .8, s.rate * 1.2), s.rate, 2.5);
});
test('gaussian noise has kurtosis near 3, impacts raise it', () => { const r = D.rng(3); near(D.stats(Float64Array.from({ length: 40000 }, r.n)).kurtosis, 3, .12); assert.ok(D.stats(D.bearingSignal({ size: 2, noise: .15 }).x).kurtosis > 5); });
test('normalised entropies: near 1 for noise, low for a sine', () => {
  const r = D.rng(9), w = Float64Array.from({ length: 20000 }, r.n), s = sine(5, 1, 1000, 2000);
  near(D.permutation(w, 3, 1).norm, 1, .001); near(D.dispersion(w, 2, 6, 1).norm, 1, .01); assert.ok(D.permutation(s, 3, 1).norm < .5); assert.ok(D.dispersion(s, 3, 6, 1).norm < .75);
});
test('dispersion entropy classes follow round(c*NCDF + 0.5)', () => assert.deepEqual([...new Set(D.classes(Float64Array.from({ length: 5000 }, D.rng(2).n), 3))].sort(), [1, 2, 3]));
test('sample entropy: white noise reference value', () => { const v = D.sampleEntropy(Float64Array.from({ length: 2000 }, D.rng(4).n), 2, .2); near(v, 2.2, .25); });
test('fuzzy entropy: regular below random', () => assert.ok(D.sampleEntropy(sine(5, 1, 500, 500), 2, .2, 'fuzzy') < D.sampleEntropy(Float64Array.from({ length: 500 }, D.rng(4).n), 2, .2, 'fuzzy')));
test('haar keeps the energy', () => { const x = Float64Array.from({ length: 256 }, D.rng(5).n), h = D.haar(x), e = a => a.reduce((s, v) => s + v * v, 0); near(e(h.a) + e(h.d), e(x), 1e-9); });
test('vmd separates two tones', () => { const n = 1024, x = Float64Array.from({ length: n }, (_, i) => Math.cos(D.TAU * .03 * i) + .6 * Math.cos(D.TAU * .2 * i)), m = D.vmd(x, 2, 2000, 200); near(m[0].f, .03, .003); near(m[1].f, .2, .003); });
test('knn and softmax separate easy classes', () => { const r = D.rng(6), X = [], y = []; for (let i = 0; i < 200; i++) { const c = i % 2; X.push([r.n() + c * 6, r.n()]); y.push(c); } assert.ok(D.accuracy(D.knn(X, y, 5), X, y) > .98); assert.ok(D.accuracy(D.softmaxPredict(D.softmaxStep([[0, 0, 0], [0, 0, 0]], X, y, .3, 200)), X, y) > .98); });
