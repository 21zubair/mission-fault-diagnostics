/* Classification and prognosis metrics, a small neural network, PCA and t-SNE. Checked against scikit-learn in tests/metrics.test.js. */
(function (root) {
  'use strict';
  const D = root.DSP || require('./dsp.js'), sum = a => a.reduce((x, y) => x + y, 0), mean = a => sum(a) / a.length, div = (a, b) => b ? a / b : 0;
  function confusion(y, p, K) { const m = Array.from({ length: K }, () => new Array(K).fill(0)); y.forEach((t, i) => m[t][p[i]]++); return m; }
  function report(cm) {
    const K = cm.length, N = sum(cm.map(sum)), col = cm[0].map((_, j) => sum(cm.map(r => r[j]))), per = cm.map((r, k) => { const tp = r[k], n = sum(r), fp = col[k] - tp, fn = n - tp, tn = N - tp - fp - fn, P = div(tp, tp + fp), R = div(tp, n); return { tp, fp, fn, tn, support: n, precision: P, recall: R, f1: div(2 * P * R, P + R), specificity: div(tn, tn + fp) }; }), avg = k => mean(per.map(c => c[k])), w = k => sum(per.map(c => c[k] * c.support)) / N, c = sum(per.map(q => q.tp)), pe = sum(per.map((q, k) => q.support * col[k])), cov = c * N - pe, dt = Math.sqrt((N * N - sum(col.map(v => v * v))) * (N * N - sum(per.map(q => q.support ** 2))));
    return { per, N, accuracy: c / N, balanced: avg('recall'), macroP: avg('precision'), macroR: avg('recall'), macroF1: avg('f1'), weightedF1: w('f1'), mcc: div(cov, dt), kappa: div(c / N - pe / N / N, 1 - pe / N / N) };
  }
  /* s = score of the class, t = 1 if it is that class */
  function curves(s, t) {
    const o = s.map((_, i) => i).sort((a, b) => s[b] - s[a]), P = sum(t), N = t.length - P, roc = [[0, 0, Infinity]], pr = [[0, 1, Infinity]]; let tp = 0, fp = 0, auc = 0, ap = 0;
    for (let i = 0; i < o.length;) { const v = s[o[i]], a = tp, b = fp; while (i < o.length && s[o[i]] === v) { t[o[i]] ? tp++ : fp++; i++; } auc += (fp - b) * (tp + a) / 2; ap += (tp - a) / P * tp / (tp + fp); roc.push([fp / N, tp / P, v]); pr.push([tp / P, tp / (tp + fp), v]); }
    return { roc, pr, auc: auc / P / N, ap };
  }
  const logloss = (y, P) => -mean(y.map((t, i) => Math.log(Math.max(1e-15, P[i][t]))));
  /* remaining useful life: y true, p predicted, in the same unit */
  function rul(y, p) { const d = p.map((v, i) => v - y[i]), my = mean(y); return { rmse: Math.sqrt(mean(d.map(v => v * v))), mae: mean(d.map(Math.abs)), r2: 1 - sum(d.map(v => v * v)) / sum(y.map(v => (v - my) ** 2)), score: sum(d.map(v => Math.exp(v < 0 ? -v / 13 : v / 10) - 1)) }; }

  /* one hidden layer, tanh, softmax, Adam on all samples */
  function mlp(X, y, K, o = {}) {
    const r = D.rng(o.seed || 1), H = o.hidden || 12, n = X[0].length, mk = (a, b, s) => Array.from({ length: a * b }, () => r.n() * s), A = mk(H, n + 1, 1 / Math.sqrt(n)), B = mk(K, H + 1, 1 / Math.sqrt(H)), all = [A, B], m = all.map(w => w.map(() => 0)), v = all.map(w => w.map(() => 0)); let t = 0;
    const run = x => { const h = new Array(H + 1); for (let i = 0; i < H; i++) { let q = A[i * (n + 1) + n]; for (let j = 0; j < n; j++) q += A[i * (n + 1) + j] * x[j]; h[i] = Math.tanh(q); } h[H] = 1; const z = new Array(K); let mx = -Infinity; for (let k = 0; k < K; k++) { let q = 0; for (let i = 0; i <= H; i++) q += B[k * (H + 1) + i] * h[i]; z[k] = q; mx = Math.max(mx, q); } let S = 0; for (let k = 0; k < K; k++) S += z[k] = Math.exp(z[k] - mx); return [h, z.map(q => q / S)]; };
    const step = (lr = .02, l2 = o.l2 || 0) => { const G = all.map(w => w.map(q => q * l2)); X.forEach((x, i) => { const [h, p] = run(x), e = p.map((q, k) => (q - (y[i] === k ? 1 : 0)) / X.length); for (let k = 0; k < K; k++) for (let j = 0; j <= H; j++) G[1][k * (H + 1) + j] += e[k] * h[j]; for (let j = 0; j < H; j++) { let g = 0; for (let k = 0; k < K; k++) g += e[k] * B[k * (H + 1) + j]; g *= 1 - h[j] * h[j]; for (let q = 0; q < n; q++) G[0][j * (n + 1) + q] += g * x[q]; G[0][j * (n + 1) + n] += g; } }); t++; all.forEach((w, a) => { for (let i = 0; i < w.length; i++) { m[a][i] = .9 * m[a][i] + .1 * G[a][i]; v[a][i] = .999 * v[a][i] + .001 * G[a][i] ** 2; w[i] -= lr * (m[a][i] / (1 - .9 ** t)) / (Math.sqrt(v[a][i] / (1 - .999 ** t)) + 1e-8); } }); };
    return { step, prob: x => run(x)[1] };
  }

  /* first two principal components by power iteration */
  function pca(X) { const n = X[0].length, mu = X[0].map((_, j) => mean(X.map(r => r[j]))), Z = X.map(r => r.map((v, j) => v - mu[j])), C = Array.from({ length: n }, (_, a) => Array.from({ length: n }, (_, b) => mean(Z.map(r => r[a] * r[b])))), tot = sum(C.map((r, i) => r[i])), V = [], L = []; for (let k = 0; k < 2; k++) { let v = C.map((_, i) => 1 + .37 * i + k), l = 0; for (let it = 0; it < 500; it++) { let w = C.map(r => sum(r.map((c, j) => c * v[j]))); V.forEach(u => { const d = sum(w.map((q, i) => q * u[i])); w = w.map((q, i) => q - d * u[i]); }); l = Math.hypot(...w); v = w.map(q => q / (l || 1)); } V.push(v); L.push(l); } return { Y: Z.map(r => V.map(v => sum(r.map((q, j) => q * v[j])))), share: L.map(l => l / tot) }; }
  /* exact t-SNE, one gradient step per call */
  function tsne(X, perp = 20, seed = 2) {
    const N = X.length, P = new Float64Array(N * N), r = D.rng(seed), d = X.map(a => X.map(b => sum(a.map((v, j) => (v - b[j]) ** 2)))), H = Math.log(perp); for (let i = 0; i < N; i++) { let lo = 0, hi = Infinity, b = 1, row; for (let it = 0; it < 60; it++) { let S = 0, E = 0; row = d[i].map((q, j) => j === i ? 0 : Math.exp(-q * b)); S = sum(row) || 1e-300; row.forEach((q, j) => E += q * d[i][j]); const h = Math.log(S) + b * E / S; if (Math.abs(h - H) < 1e-5) break; if (h > H) { lo = b; b = hi === Infinity ? b * 2 : (b + hi) / 2; } else { hi = b; b = (b + lo) / 2; } } const S = sum(row) || 1; row.forEach((q, j) => P[i * N + j] = q / S); }
    const Q = new Float64Array(N * N), Y = X.map(() => [r.n() * 1e-2, r.n() * 1e-2]), M = X.map(() => [0, 0]), g = X.map(() => [1, 1]); let it = 0, kl = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) Q[i * N + j] = Math.max((P[i * N + j] + P[j * N + i]) / 2 / N, 1e-12);
    const step = () => { const W = new Float64Array(N * N); let S = 0; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const w = 1 / (1 + (Y[i][0] - Y[j][0]) ** 2 + (Y[i][1] - Y[j][1]) ** 2); W[i * N + j] = W[j * N + i] = w; S += 2 * w; } const ex = it < 100 ? 4 : 1, mo = it < 100 ? .5 : .8, G = X.map(() => [0, 0]); kl = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { if (i === j) continue; const p = Q[i * N + j], w = W[i * N + j], q = Math.max(w / S, 1e-12), f = 4 * (ex * p - q) * w; kl += p * Math.log(p / q); G[i][0] += f * (Y[i][0] - Y[j][0]); G[i][1] += f * (Y[i][1] - Y[j][1]); } for (let i = 0; i < N; i++) for (let c = 0; c < 2; c++) { g[i][c] = Math.max(.01, Math.sign(G[i][c]) !== Math.sign(M[i][c]) ? g[i][c] + .2 : g[i][c] * .8); M[i][c] = mo * M[i][c] - Math.max(10, N / 12) * 4 * g[i][c] * G[i][c]; Y[i][c] += M[i][c]; } for (let c = 0; c < 2; c++) { const m = mean(Y.map(q => q[c])); Y.forEach(q => q[c] -= m); } return ++it; };
    return { Y, step, get kl() { return kl; }, get it() { return it; } };
  }
  root.Metrics = { confusion, report, curves, logloss, rul, mlp, pca, tsne, mean }; if (typeof module !== 'undefined') module.exports = root.Metrics;
})(typeof window !== 'undefined' ? window : globalThis);
