const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), J = f => JSON.parse(fs.readFileSync(path.join(R, f), 'utf8')), X = require('../assets/js/manual.js'), Me = require('../assets/js/labs/mech.js'), D = J('data/manual.json'), F = J('data/machines.json').machines;
const near = (a, b, r = .01) => assert.ok(Math.abs(a - b) <= Math.abs(b) * r + 1e-12, `${a} is not ${b}`), one = (l, rpm, n) => X.solve(l, { rpm, n });
/* smallest and largest value that makes sense for a real machine */
const LIM = { tip: [.05, 650], force: [1, 3e6], life: [500, 3e6], film: [.01, 30], shear: [1, 320], crit: [20, 1e6], hoop: [.1, 900], press: [150, 900], expand: [1, 2e6], dn: [10, 3e6], seal: [1, 2e5], piston: [1, 25], mesh: [.01, 2e5], slip: [-.1, 8], sigma: [.05, 5], inv: [.5, 3500], road: [.05, 350], slew: [1, 20], mill: [60, 85], wind: [.1, 2e4], bpfo: [.001, 2e4], iso: [0, 70], rope: [1, 30], rcf: [10, 1e5], cut: [1, 5e4], cool: [.001, 100], gas: [10, 2e7], whirl: [.05, 1000], swing: [10, 3000] };
test('every machine and every part has its manual, and every value is plausible', () => {
  let n = 0; assert.equal(Object.keys(D).length, F.length);
  for (const m of F) { const d = D[m.id]; for (const k of ['before', 'start', 'run', 'stop', 'never']) assert.ok(d[k].length > 15, m.id + ' ' + k); assert.ok(d.energy.length > 1);
    for (const p of m.parts) { const [text, C] = d.parts[p.id]; assert.ok(text.length > 20, m.id + ' ' + p.id); assert.ok(C.length > 0, m.id + ' ' + p.id);
      for (const c of C) { const [id, a] = X.parse(c); assert.ok(X.C[id], c); assert.equal(a.length, X.C[id].in.length, c); const r = X.solve(c, p); n++; assert.ok(Number.isFinite(r.v) && r.say.length > 20, c); for (const l of r.L) { assert.ok(Number.isFinite(l[2]), c); assert.ok(!/NaN|undefined|\?/.test(X.tex(l) + r.say), c); } if (LIM[id]) assert.ok(r.v >= LIM[id][0] && r.v <= LIM[id][1], `${m.id} ${p.id} ${c}: ${r.v}`); } } }
  assert.ok(n > 600);
});
test('calculations agree with values worked out by hand', () => {
  near(one('tip 0.24', 8000).v, 100.5); near(one('torque 45', 1480).v, 290.4); near(one('slip 4 50', 1480).v, 1.333); near(one('bpfo 0.2034', 1480, 9).v, 88.4); near(one('life 14 2 3', 1480).v, 3863); near(one('head 0.028 60 0.78 1000', 2950).v, 21129); near(one('spin 0.5', 2950).v, 23860); near(one('shear 45 0.045 0', 1480).v, 16.23); near(one('hydro 150 100 0.93', 150).v, 136.8e6); near(one('wind 100 10 0.45 1.225', 12).v, 2165); near(one('gas 0.08 120', 1).v, 60319);
});
test('mechanisms', () => {
  const p = Me.planet(21, 99, 'ring', 1480); near(p.c, 259); near(p.mesh, 427.35); near((p.s - p.c) / (p.r - p.c), -99 / 21); const s = Me.planet(21, 99, 'sun', 100); near((s.s - s.c) / (s.r - s.c), -99 / 21); assert.ok(Me.planet(21, 99, 'carrier', 100).r < 0);
  const h = 1e-4, c = a => Me.crank(a, .045, .15, 314); for (let a = .05; a < 6.2; a += .1) { near((c(a + h).x - c(a - h).x) / (2 * h) * 314, c(a).v, .001); assert.ok(Math.abs((c(a + h).v - c(a - h).v) / (2 * h) * 314 - c(a).a) < 1); }
  const u = Me.pump(1, 20, 1.9); near(u.Q, 100.3); near(u.H, 60.1); near(Me.pump(.8, 20, 1.9).Q, 70.6); assert.equal(Me.pump(.5, 20, 1.9).Q, 0);
  const g = Me.governor({ kp: 20, ki: 6, load: .5 }); near(g.end, 100, .001); assert.ok(g.top < 110 && g.wave < .1); assert.ok(Me.governor({ kp: 20, ki: 0, load: .5 }).end > 101); assert.ok(Me.governor({ kp: 20, ki: 6, load: .5, dead: .05 }).wave > .15);
});
