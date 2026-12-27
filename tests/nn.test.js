const test = require('node:test'), assert = require('node:assert'), N = require('../assets/js/nn.js');
const r = N.rng(4), rnd = (...s) => { const q = N.zeros(...s); for (let i = 0; i < q.d.length; i++) q.d[i] = r.n(); q.need = true; return q; };
/* slope by backward against finite differences */
function check(name, make, ins) {
  const w = {}; const loss = () => { const y = make(...ins); w.w ||= Float32Array.from(y.d, () => r.n()); return N.mse(y, w.w); };
  ins.forEach(q => q.g = null); const L = loss(); N.backward(L); let bad = 0;
  for (const q of ins) for (let k = 0; k < Math.min(12, q.d.length); k++) { const i = Math.floor(r() * q.d.length), h = 5e-3, v = q.d[i]; q.d[i] = v + h; const a = loss().d[0]; q.d[i] = v - h; const b = loss().d[0]; q.d[i] = v; const num = (a - b) / 2 / h, d = Math.abs(num - q.g[i]) / (Math.abs(num) + Math.abs(q.g[i]) + .02); bad = Math.max(bad, d); }
  assert.ok(bad < .04, `${name}: ${bad}`);
}
test('gradients agree with finite differences', () => {
  check('mul', N.mul, [rnd(3, 4), rnd(4, 5)]); check('bmm', N.bmm, [rnd(2, 3, 4), rnd(2, 4, 2)]); check('bmm one', N.bmm, [rnd(3, 4), rnd(2, 4, 2)]); check('add', N.add, [rnd(3, 4), rnd(4)]); check('had', N.had, [rnd(3, 4), rnd(3, 4)]); check('tanh', N.tanh, [rnd(3, 4)]); check('sigm', N.sigm, [rnd(3, 4)]);
  check('conv', (x, w) => N.conv(x, w, { stride: 2, dilation: 2, left: 3, right: 1 }), [rnd(2, 3, 20), rnd(4, 3, 5)]); check('bias', N.bias, [rnd(2, 3, 5), rnd(3)]); check('pool', x => N.pool(x, 2), [rnd(2, 3, 8)]); check('flip', N.flip, [rnd(2, 3, 5)]); check('avg', N.avg, [rnd(2, 3, 5)]); check('cat', N.cat, [rnd(2, 3), rnd(2, 4)]); check('at', x => N.at(x, 1), [rnd(2, 3, 4)]); check('stack', (a, b) => N.stack([a, b]), [rnd(2, 3), rnd(2, 3)]);
  check('softmax', x => N.softmax(x), [rnd(3, 5)]); check('masked softmax', x => N.softmax(x, [1, 0, 1, 1, 1, 0, 0, 1, 1]), [rnd(2, 3, 3)]); check('norm', N.norm, [rnd(3, 6), rnd(6), rnd(6)]); check('bells', x => N.bells(x, [-1, 0, 1], 1), [rnd(3, 4)]); check('contrast loss', x => N.pairLoss(x, .5), [rnd(6, 4)]); check('cross entropy', x => N.ce(x, [0, 2, 1]), [rnd(3, 3)]);
});
test('convolution gives the same numbers as the sum written out', () => { const x = N.t([1, 2, 3, 4, 5], 1, 1, 5), w = N.t([1, 0, -1], 1, 1, 3); assert.deepEqual([...N.conv(x, w).d], [-2, -2, -2]); assert.deepEqual([...N.conv(x, w, { left: 2 }).d], [-1, -2, -2, -2, -2]); });
test('graph matrix of a GCN: symmetric, and 1/2 for a pair of nodes', () => { assert.deepEqual([...N.norm2([0, 1, 1, 0])], [.5, .5, .5, .5]); });
test('every network learns a simple task', () => {
  const L = 256, C = 2, n = 60, X = [], y = []; for (let i = 0; i < n; i++) { const k = i % 3, x = new Float32Array(C * L), p = r() * 6; for (let c = 0; c < C; c++) for (let j = 0; j < L; j++) x[c * L + j] = Math.sin(p + j * [.15, .5, 1.2][k] + c) + .3 * r.n(); X.push(x); y.push(k); }
  const frames = X.map(x => { const o = new Float32Array(C * L); for (let q = 0; q < 16; q++) for (let c = 0; c < C; c++) for (let j = 0; j < 16; j++) o[q * 32 + c * 16 + j] = x[c * L + q * 16 + j]; return o; }), flat = X.map((_, i) => Float32Array.from({ length: 5 }, (_, j) => (j === y[i] ? 1 : -1) + .3 * r.n())), nodes = X.map((_, i) => Float32Array.from({ length: 4 * 3 }, (_, j) => (j % 3 === y[i] ? 1 : 0) + .3 * r.n()));
  const S = { raw: [X, { C, L, item: [C, L] }], frames: [frames, { T: 16, F: 32, item: [16, 32] }], flat: [flat, { D: 5, item: [5] }], nodes: [nodes, { N: 4, F: 3, A: [0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0], item: [4, 3] }] };
  for (const [k, [name, kind]] of Object.entries(N.zoo)) { const [Q, s] = S[kind], m = N.fit(k, Q.slice(0, 42), y.slice(0, 42), 3, s, { epochs: 25, lr: 5e-3, seed: 2 }); for (let e = 0; e < 25; e++) m.epoch(); const p = m.prob(Q.slice(42)), ok = p.filter((v, i) => v.indexOf(Math.max(...v)) === y[42 + i]).length / 18; assert.ok(m.hist[24][0] < m.hist[0][0], name); assert.ok(ok > .7, `${name}: ${ok}`); }
});
test('autoencoder: strange rows are rebuilt worse', () => { const A = Array.from({ length: 80 }, () => { const u = r.n(), v = r.n(); return Float32Array.of(u, v, u + v, u - v); }), B = Array.from({ length: 20 }, () => Float32Array.of(r.n() * 2, r.n() * 2, r.n() * 2, r.n() * 2)), m = N.autoencoder(A, { code: 2, epochs: 150 }), mean = a => a.reduce((x, y) => x + y, 0) / a.length; assert.ok(mean(m.error(B)) > 4 * mean(m.error(A))); });
test('contrastive training lowers its loss', () => { const X = Array.from({ length: 24 }, (_, i) => Float32Array.from({ length: 128 }, (_, j) => Math.sin(j * (.1 + .05 * i)) + .1 * r.n())), m = N.contrast(X, { C: 1, L: 128 }); for (let i = 0; i < 12; i++) m.epoch(); assert.ok(m.hist[11] < m.hist[0]); assert.equal(m.encode(X)[0].length, 32); });
