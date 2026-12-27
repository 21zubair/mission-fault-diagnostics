/* Signal processing used by every lab. Plain functions, no dependencies.
   Works in the browser (window.DSP) and in Node (require) so it can be tested. */
(function (root) {
  'use strict';
  const TAU = Math.PI * 2;

  /* Seeded random numbers, so a lab shows the same signal for the same settings. */
  function rng(seed) {
    let a = seed >>> 0;
    const u = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    u.n = () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(TAU * u());
    return u;
  }

  /* In-place radix-2 FFT. Length must be a power of two. */
  function fft(re, im, inverse) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) {
      let bit = n >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
    }
    for (let len = 2; len <= n; len <<= 1) {
      const ang = (inverse ? TAU : -TAU) / len, h = len >> 1;
      for (let k = 0; k < h; k++) {
        const c = Math.cos(ang * k), s = Math.sin(ang * k);
        for (let i = k; i < n; i += len) {
          const j = i + h, xr = re[j] * c - im[j] * s, xi = re[j] * s + im[j] * c;
          re[j] = re[i] - xr; im[j] = im[i] - xi; re[i] += xr; im[i] += xi;
        }
      }
    }
    if (inverse) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
  }
  const pow2 = n => 1 << Math.ceil(Math.log2(n));
  const mean = x => { let s = 0; for (const v of x) s += v; return s / x.length; };

  /* One-sided amplitude spectrum. A sine of amplitude A gives a peak of height A. */
  function spectrum(x, fs, opt) {
    const o = Object.assign({ window: 'hann', pad: 1 }, opt), n = x.length, N = pow2(n * o.pad), m = mean(x);
    const re = new Float64Array(N), im = new Float64Array(N);
    let g = 0;
    for (let i = 0; i < n; i++) { const w = o.window === 'hann' ? 0.5 - 0.5 * Math.cos(TAU * i / n) : 1; g += w; re[i] = (x[i] - m) * w; }
    fft(re, im);
    const half = N >> 1, f = new Float64Array(half), a = new Float64Array(half);
    for (let i = 0; i < half; i++) { f[i] = i * fs / N; a[i] = 2 * Math.hypot(re[i], im[i]) / g; }
    return { f, a };
  }

  /* Band-pass in the frequency domain with short cosine edges. */
  function bandpass(x, fs, lo, hi) {
    const N = pow2(x.length), re = new Float64Array(N), im = new Float64Array(N), m = mean(x);
    for (let i = 0; i < x.length; i++) re[i] = x[i] - m;
    fft(re, im);
    const edge = Math.max(fs / N * 4, (hi - lo) * 0.08);
    const g = f => f < lo - edge || f > hi + edge ? 0 : f < lo ? 0.5 + 0.5 * Math.cos(Math.PI * (lo - f) / edge) : f > hi ? 0.5 + 0.5 * Math.cos(Math.PI * (f - hi) / edge) : 1;
    for (let i = 0; i <= N / 2; i++) { const w = g(i * fs / N); re[i] *= w; im[i] *= w; if (i && i < N / 2) { re[N - i] *= w; im[N - i] *= w; } }
    fft(re, im, true);
    return Float64Array.from(re.subarray(0, x.length));
  }

  /* Magnitude of the analytic signal. */
  function envelope(x) {
    const N = pow2(x.length), re = new Float64Array(N), im = new Float64Array(N);
    re.set(x); fft(re, im);
    for (let i = 1; i < N / 2; i++) { re[i] *= 2; im[i] *= 2; }
    for (let i = N / 2 + 1; i < N; i++) re[i] = im[i] = 0;
    fft(re, im, true);
    const e = new Float64Array(x.length);
    for (let i = 0; i < e.length; i++) e[i] = Math.hypot(re[i], im[i]);
    return e;
  }

  function stft(x, fs, win, hop) {
    const cols = [], half = win >> 1;
    for (let s = 0; s + win <= x.length; s += hop) {
      const re = new Float64Array(win), im = new Float64Array(win);
      for (let i = 0; i < win; i++) re[i] = x[s + i] * (0.5 - 0.5 * Math.cos(TAU * i / win));
      fft(re, im);
      const c = new Float64Array(half);
      for (let i = 0; i < half; i++) c[i] = 4 * Math.hypot(re[i], im[i]) / win;
      cols.push(c);
    }
    return { cols, df: fs / win, dt: hop / fs, t0: win / 2 / fs };
  }

  /* ---------- characteristic frequencies ---------- */
  function bearingFreqs(n, dOverD, phiDeg, fr) {
    const g = dOverD * Math.cos(phiDeg * Math.PI / 180);
    return { ftf: fr / 2 * (1 - g), bpfo: n * fr / 2 * (1 - g), bpfi: n * fr / 2 * (1 + g), bsf: fr / (2 * dOverD) * (1 - g * g) };
  }
  /* Ring gear fixed, sun is input, carrier is output. */
  function planetaryFreqs(zs, zr, np, fSun) {
    const zp = (zr - zs) / 2, fc = fSun * zs / (zs + zr), fm = zr * fc;
    return { zp, fc, fm, sun: np * fm / zs, planet: fm / zp, ring: np * fm / zr };
  }

  /* ---------- synthetic signals ---------- */
  /* Repeated impacts that ring a structural resonance; slip makes them slightly irregular. */
  function bearingSignal(o) {
    o = Object.assign({ fs: 12000, dur: 0.6827, fr: 29.95, n: 9, dOverD: 0.2, phi: 0, fault: 'outer', size: 1, noise: 0.25, res: 3200, damp: 900, slip: 0.01, seed: 7 }, o);
    const N = Math.round(o.fs * o.dur), x = new Float64Array(N), r = rng(o.seed), q = bearingFreqs(o.n, o.dOverD, o.phi, o.fr), hits = [];
    const rate = { outer: q.bpfo, inner: q.bpfi, ball: 2 * q.bsf }[o.fault];
    if (rate) {
      let t = 0.3 / rate;
      while (t < o.dur) {
        let a = 1;
        if (o.fault === 'inner') a = Math.max(0.05, Math.cos(TAU * o.fr * t)) ** 1.2;
        if (o.fault === 'ball') a = Math.max(0.05, 0.55 + 0.45 * Math.cos(TAU * q.ftf * t));
        a *= 1 + 0.1 * r.n(); hits.push({ t, a });
        for (let i = Math.ceil(t * o.fs); i < N; i++) { const d = i / o.fs - t; if (d * o.damp > 7) break; x[i] += o.size * a * Math.exp(-o.damp * d) * Math.sin(TAU * o.res * d); }
        t += (1 + o.slip * r.n()) / rate;
      }
    }
    for (let i = 0; i < N; i++) { const t = i / o.fs; x[i] += 0.12 * Math.sin(TAU * o.fr * t) + 0.05 * Math.sin(TAU * 2 * o.fr * t + 1) + o.noise * r.n(); }
    return { x, fs: o.fs, freqs: q, rate, hits };
  }
  /* Gear pair: mesh harmonics; wear raises harmonics, a cracked tooth adds one bump per turn. */
  function gearSignal(o) {
    o = Object.assign({ fs: 12800, dur: 0.64, fr: 20, z1: 20, z2: 41, fault: 'crack', size: 1, noise: 0.15, seed: 5 }, o);
    const N = Math.round(o.fs * o.dur), x = new Float64Array(N), r = rng(o.seed), fm = o.fr * o.z1;
    const wear = o.fault === 'wear' ? o.size : 0, ecc = o.fault === 'eccentric' ? o.size : 0, crack = o.fault === 'crack' ? o.size : 0;
    for (let i = 0; i < N; i++) {
      const t = i / o.fs, rev = (o.fr * t) % 1, d = Math.min(rev, 1 - rev), bump = Math.exp(-((d * o.z1) ** 2) / 0.9);
      const am = 1 + 0.06 * Math.cos(TAU * o.fr * t) + 0.55 * ecc * Math.cos(TAU * o.fr * t) + 0.9 * crack * bump, pm = 0.7 * crack * bump + 0.35 * ecc * Math.sin(TAU * o.fr * t);
      x[i] = am * (0.6 * Math.cos(TAU * fm * t + pm) + (0.2 + 0.5 * wear) * Math.cos(2 * TAU * fm * t + 2 * pm + .4) + (0.1 + 0.35 * wear) * Math.cos(3 * TAU * fm * t + 3 * pm + 1.1)) + o.noise * r.n();
    }
    return { x, fs: o.fs, fm };
  }

  /* ---------- features ---------- */
  function stats(x) {
    const n = x.length, m = mean(x); let s2 = 0, s3 = 0, s4 = 0, ab = 0, pk = 0, sq = 0, rr = 0;
    for (const v of x) { const d = v - m; s2 += d * d; s3 += d ** 3; s4 += d ** 4; const a = Math.abs(v); ab += a; if (a > pk) pk = a; sq += Math.sqrt(a); rr += v * v; }
    const sd = Math.sqrt(s2 / n), rms = Math.sqrt(rr / n), av = ab / n;
    return { mean: m, std: sd, rms, peak: pk, skewness: s3 / n / sd ** 3, kurtosis: s4 / n / sd ** 4, crest: pk / rms, shape: rms / av, impulse: pk / av, clearance: pk / (sq / n) ** 2 };
  }
  const erf = z => { const t = 1 / (1 + 0.3275911 * Math.abs(z)), y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z); return z < 0 ? -y : y; };
  const ncdf = z => 0.5 * (1 + erf(z / Math.SQRT2));
  const entropyOf = p => { let h = 0; for (const v of p) if (v > 0) h -= v * Math.log(v); return h; };
  function counts(keys, size) { const c = new Float64Array(size); for (const k of keys) c[k]++; const n = keys.length; return Array.from(c, v => v / n); }

  function shannon(x, bins) {
    let lo = Infinity, hi = -Infinity; for (const v of x) { if (v < lo) lo = v; if (v > hi) hi = v; }
    const w = (hi - lo) / bins || 1, keys = Array.from(x, v => Math.min(bins - 1, Math.floor((v - lo) / w))), p = counts(keys, bins);
    return { p, h: entropyOf(p), norm: entropyOf(p) / Math.log(bins), lo, w, keys };
  }
  function perms(m) { if (m === 1) return [[0]]; const out = []; const go = (a, rest) => rest.length ? rest.forEach((v, i) => go(a.concat(v), rest.filter((_, j) => j !== i))) : out.push(a); go([], [...Array(m).keys()]); return out; }
  function permutation(x, m, tau) {
    const ps = perms(m), id = new Map(ps.map((q, i) => [q.join(), i])), keys = [];
    for (let i = 0; i + (m - 1) * tau < x.length; i++) { const v = [...Array(m).keys()].sort((a, b) => x[i + a * tau] - x[i + b * tau] || a - b); keys.push(id.get(v.join())); }
    const p = counts(keys, ps.length); return { p, h: entropyOf(p), norm: entropyOf(p) / Math.log(ps.length), keys, labels: ps };
  }
  function classes(x, c) { const s = stats(x); return Array.from(x, v => Math.max(1, Math.min(c, Math.round(c * ncdf((v - s.mean) / (s.std || 1)) + 0.5)))); }
  function dispersion(x, m, c, tau) {
    const z = classes(x, c), keys = [], K = c ** m;
    for (let i = 0; i + (m - 1) * tau < z.length; i++) { let k = 0; for (let j = 0; j < m; j++) k = k * c + z[i + j * tau] - 1; keys.push(k); }
    const p = counts(keys, K); return { p, h: entropyOf(p), norm: entropyOf(p) / Math.log(K), keys, z };
  }
  /* Sample entropy (kind 'hard') and fuzzy entropy (kind 'fuzzy'). r is a fraction of the standard deviation. */
  function sampleEntropy(x, m, r, kind) {
    const n = x.length, tol = r * stats(x).std || 1e-12, fuzzy = kind === 'fuzzy';
    const phi = mm => {
      const M = n - m; let s = 0; const base = new Float64Array(M);
      if (fuzzy) for (let i = 0; i < M; i++) { let b = 0; for (let k = 0; k < mm; k++) b += x[i + k]; base[i] = b / mm; }
      for (let i = 0; i < M - 1; i++) for (let j = i + 1; j < M; j++) {
        let d = 0; for (let k = 0; k < mm; k++) { const e = Math.abs(x[i + k] - base[i] - x[j + k] + base[j]); if (e > d) { d = e; if (!fuzzy && d > tol) break; } }
        s += fuzzy ? Math.exp(-((d / tol) ** 2)) : d <= tol ? 1 : 0;
      } return s;
    };
    const b = phi(m), a = phi(m + 1); return a && b ? -Math.log(a / b) : NaN;
  }
  /* ---------- several sensors at once; X is a list of channels ---------- */
  const zscore = x => { const s = stats(x); return Float64Array.from(x, v => (v - s.mean) / (s.std || 1)); };
  /* Ahmed and Mandic, 2011: pieces of m samples of every channel are joined; for m + 1, one channel at a time gets one sample more and all variants are compared with each other.
     kind 'fuzzy' replaces the hard limit by exp(-(d/r)^2) after removing the local mean of each channel. */
  function mvSample(X, m, r, kind) {
    const Z = X.map(zscore), p = Z.length, n = Z[0].length - m, fuzzy = kind === 'fuzzy';
    const vec = (i, k) => { const o = []; for (let c = 0; c < p; c++) { const len = m + (c === k ? 1 : 0); let b = 0; if (fuzzy) { for (let j = 0; j < len; j++) b += Z[c][i + j]; b /= len; } for (let j = 0; j < len; j++) o.push(Z[c][i + j] - b); } return Float64Array.from(o); };
    const share = V => { let s = 0; const N = V.length, L = V[0].length; for (let i = 0; i < N - 1; i++) for (let j = i + 1; j < N; j++) { const a = V[i], b = V[j]; let d = 0; for (let k = 0; k < L; k++) { const e = Math.abs(a[k] - b[k]); if (e > d) { d = e; if (!fuzzy && d > r) break; } } s += fuzzy ? Math.exp(-((d / r) ** 2)) : d <= r ? 1 : 0; } return 2 * s / (N * (N - 1)); };
    const B = share(Array.from({ length: n }, (_, i) => vec(i, -1))), A = share(Array.from({ length: p * n }, (_, i) => vec(i % n, Math.floor(i / n)))); return A && B ? -Math.log(A / B) : NaN;
  }
  /* Morabito et al., 2012: order patterns of each channel, pooled. */
  function mvPermutation(X, m, tau) { const P = X.map(x => permutation(x, m, tau).p), q = P[0].map((_, i) => mean(P.map(p => p[i]))); return entropyOf(q) / Math.log(q.length); }
  /* Azami et al., 2019, first variant: every choice of m values out of the joined classes of all channels is one pattern. */
  function mvDispersion(X, m, c, tau) {
    const Z = X.map(x => classes(x, c)), L = Z.length * m, pick = []; const go = (from, q) => { if (q.length === m) { pick.push(q); return; } for (let i = from; i < L; i++) go(i + 1, q.concat(i)); }; go(0, []);
    const cnt = new Float64Array(c ** m), n = Z[0].length - (m - 1) * tau; for (let i = 0; i < n; i++) for (const q of pick) { let k = 0; for (const j of q) k = k * c + Z[Math.floor(j / m)][i + (j % m) * tau] - 1; cnt[k]++; }
    const s = n * pick.length; return entropyOf(Array.from(cnt, v => v / s)) / Math.log(c ** m);
  }
  const coarse = (x, s) => { const n = Math.floor(x.length / s), y = new Float64Array(n); for (let i = 0; i < n; i++) { let v = 0; for (let k = 0; k < s; k++) v += x[i * s + k]; y[i] = v / s; } return y; };
  /* One Haar level: local averages and local differences. */
  function haar(x) { const n = x.length >> 1, a = new Float64Array(n), d = new Float64Array(n); for (let i = 0; i < n; i++) { a[i] = (x[2 * i] + x[2 * i + 1]) / Math.SQRT2; d[i] = (x[2 * i] - x[2 * i + 1]) / Math.SQRT2; } return { a, d }; }

  /* Variational mode decomposition (Dragomiretskiy and Zosso, 2014), without mirror extension. */
  function vmd(x, K, alpha, iters) {
    const N = pow2(x.length), re = new Float64Array(N), im = new Float64Array(N); re.set(x); fft(re, im);
    const H = N / 2, U = Array.from({ length: K }, () => [new Float64Array(H), new Float64Array(H)]), w = Array.from({ length: K }, (_, k) => 0.5 * k / K);
    const sr = new Float64Array(H), si = new Float64Array(H);
    for (let it = 0; it < iters; it++) {
      let moved = 0;
      for (let k = 0; k < K; k++) {
        const [ur, ui] = U[k]; let num = 0, den = 0;
        for (let i = 0; i < H; i++) {
          sr[i] -= ur[i]; si[i] -= ui[i];
          const f = i / N, g = 1 / (1 + 2 * alpha * (f - w[k]) ** 2), a = (re[i] - sr[i]) * g, b = (im[i] - si[i]) * g;
          ur[i] = a; ui[i] = b; sr[i] += a; si[i] += b; const p = a * a + b * b; num += f * p; den += p;
        }
        const nw = den ? num / den : w[k]; moved += Math.abs(nw - w[k]); w[k] = nw;
      }
      if (moved < 1e-7) break;
    }
    const order = w.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]);
    return order.map(([f, k]) => { const R = new Float64Array(N), I = new Float64Array(N); for (let i = 0; i < H; i++) { R[i] = U[k][0][i]; I[i] = U[k][1][i]; if (i) { R[N - i] = R[i]; I[N - i] = -I[i]; } } fft(R, I, true); return { f, x: R.slice(0, x.length) }; });
  }

  /* ---------- tiny learning tools ---------- */
  function scaler(X) { const d = X[0].length, m = Array(d).fill(0), s = Array(d).fill(0); for (const r of X) r.forEach((v, j) => m[j] += v / X.length); for (const r of X) r.forEach((v, j) => s[j] += (v - m[j]) ** 2 / X.length); const sd = s.map(v => Math.sqrt(v) || 1); return r => r.map((v, j) => (v - m[j]) / sd[j]); }
  function knn(X, y, k) { return q => { const best = []; for (let i = 0; i < X.length; i++) { let d = 0; for (let j = 0; j < q.length; j++) d += (X[i][j] - q[j]) ** 2; if (best.length < k || d < best[best.length - 1][0]) { best.push([d, y[i]]); best.sort((a, b) => a[0] - b[0]); if (best.length > k) best.pop(); } } const v = {}; for (const [, c] of best) v[c] = (v[c] || 0) + 1; return +Object.entries(v).sort((a, b) => b[1] - a[1])[0][0]; }; }
  function accuracy(f, X, y) { let c = 0; X.forEach((r, i) => c += f(r) === y[i]); return c / X.length; }
  /* Softmax regression by full-batch gradient descent. W is [classes][dims+1]. */
  function softmaxStep(W, X, y, lr, steps) {
    W = W.map(r => r.slice()); const C = W.length, D = W[0].length;
    for (let s = 0; s < steps; s++) { const G = W.map(() => Array(D).fill(0)); X.forEach((r, i) => { const z = W.map(w => w[D - 1] + r.reduce((a, v, j) => a + v * w[j], 0)), mx = Math.max(...z), e = z.map(v => Math.exp(v - mx)), S = e.reduce((a, b) => a + b); for (let c = 0; c < C; c++) { const g = e[c] / S - (y[i] === c ? 1 : 0); for (let j = 0; j < D - 1; j++) G[c][j] += g * r[j]; G[c][D - 1] += g; } }); for (let c = 0; c < C; c++) for (let j = 0; j < D; j++) W[c][j] -= lr * G[c][j] / X.length; }
    return W;
  }
  const softmaxPredict = W => r => { let b = 0, bv = -Infinity; W.forEach((w, c) => { const v = w[w.length - 1] + r.reduce((a, q, j) => a + q * w[j], 0); if (v > bv) { bv = v; b = c; } }); return b; };

  root.DSP = { TAU, rng, fft, pow2, mean, spectrum, bandpass, envelope, stft, bearingFreqs, planetaryFreqs, bearingSignal, gearSignal, stats, ncdf, shannon, permutation, classes, dispersion, sampleEntropy, mvSample, mvPermutation, mvDispersion, coarse, haar, vmd, perms, scaler, knn, accuracy, softmaxStep, softmaxPredict };
  if (typeof module !== 'undefined') module.exports = root.DSP;
})(typeof window !== 'undefined' ? window : globalThis);
