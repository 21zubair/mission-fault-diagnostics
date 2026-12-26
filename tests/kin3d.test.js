// The 3D models must move with the right ratios, and every knock must fall on a real contact.
const test = require('node:test'), assert = require('node:assert'), DSP = require('../assets/js/dsp.js');
const TAU = Math.PI * 2, near = (a, b, e, m) => assert.ok(Math.abs(a - b) < e, `${m || ''} ${a} vs ${b}`), wrap = a => a - TAU * Math.round(a / TAU);
const load = () => import('../3d/kin.js');

test('3D bearing uses the textbook frequencies', async () => {
  const k = (await load()).bearing(), q = DSP.bearingFreqs(9, 0.2, 0, 29.95);
  near(k.hits.outer.rate, q.bpfo, 1e-9); near(k.hits.inner.rate, q.bpfi, 1e-9); near(k.hits.ball.rate, 2 * q.bsf, 1e-9); near(k.hits.cage.rate, q.ftf, 1e-9);
});
test('3D bearing: at each knock a ball really touches the pit', async () => {
  const k = (await load()).bearing(), when = (h, i) => (i - h.phase(0)) / h.rate;
  for (let i = 1; i < 60; i++) {
    let t = when(k.hits.outer, i); assert.ok([...Array(9).keys()].some(b => Math.abs(wrap(k.cage(t) + b * TAU / 9 - k.outerAt)) < 1e-6), 'outer');
    t = when(k.hits.inner, i); assert.ok([...Array(9).keys()].some(b => Math.abs(wrap(k.cage(t) + b * TAU / 9 - k.shaft(t) - k.innerAt)) < 1e-6), 'inner');
    t = when(k.hits.ball, i); near(Math.abs(Math.cos(k.ball(t))), 1, 1e-9, 'ball faces a race');
  }
});
test('3D gears: teeth always meet gaps', async () => {
  const m = await load(), k = m.gearPair(), p = m.planetary();
  const tooth = (angle, dir, z) => { const x = (dir - angle) * z / TAU; return x - Math.floor(x); };      // 0 is a tooth, 0.5 a gap
  for (let i = 0; i < 200; i++) {
    const t = i * 0.00137, sum = (tooth(k.pinion(t), 0, 20) + tooth(k.wheel(t), Math.PI, 41)) % 1; near(sum, 0.5, 1e-6, 'pair');
    for (let j = 0; j < 3; j++) {
      const s = p.sun(t) - p.carrier(t), a = p.at(j); near((tooth(s, a, 18) + tooth(p.planet(t, j), a + Math.PI, 24)) % 1, 0.5, 1e-6, 'sun and planet');
      const r = p.ringAt - p.carrier(t), d = (tooth(r, a, 66) - tooth(p.planet(t, j), a, 24) + 2) % 1; near(d, 0.5, 1e-6, `ring and planet ${j}`);
    }
  }
});
test('3D planetary stage: fault rates and contacts', async () => {
  const k = (await load()).planetary(), q = DSP.planetaryFreqs(18, 66, 3, 20), when = (h, i) => (i - h.phase(0)) / h.rate;
  near(k.hits.sun.rate, q.sun, 1e-9); near(k.hits.planet.rate, q.planet, 1e-9); near(k.hits.ring.rate, q.ring, 1e-9);
  for (let i = 1; i < 40; i++) {
    let t = when(k.hits.sun, i); assert.ok([0, 1, 2].some(j => Math.abs(wrap(k.sun(t) - k.carrier(t) - k.at(j))) < 1e-6), 'sun tooth meets a planet');
    t = when(k.hits.planet, i); near(wrap(k.planet(t, 0) - k.at(0)), 0, 1e-6, 'planet tooth meets the ring');
    t = when(k.hits.ring, i); assert.ok([0, 1, 2].some(j => Math.abs(wrap(k.carrier(t) + k.at(j) - k.ringTooth)) < 1e-6), 'a planet passes the ring tooth');
  }
});
test('3D wind turbine: about one to a hundred', async () => { const k = (await load()).train(); near(k.high / k.low, (1 + 66 / 18) * 4.6 * 4.6, 1e-9); });
test('3D signals: the envelope spectrum peaks at the fault rate', async () => {
  const m = await load(), S = m.SIGNALS.bearing, k = m.bearing();
  for (const f of ['outer', 'inner', 'ball']) { const x = Float64Array.from({ length: S.n }, (_, i) => S.at(k, f, i + 5000)), q = DSP.spectrum(DSP.envelope(DSP.bandpass(x, S.fs, ...S.band)), S.fs); let best = 0; for (let i = Math.ceil(60 / q.f[1]); q.f[i] < 200; i++) if (q.a[i] > q.a[best] || !best) best = i; near(q.f[best], S.rate(k, f)[0], 1.5, f); }
});
