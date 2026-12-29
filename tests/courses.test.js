'use strict';
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), { ALL, C } = require('../assets/js/labs/courses.js');
const G = require('../assets/js/courses/course2.js'), D = require('../assets/js/dsp.js'); require('../assets/js/courses/aeroeng.js');
const T = JSON.parse(fs.readFileSync(R + '/data/topics.json')), run = (k, o = {}) => { const s = ALL[k].sum[0], v = Object.fromEntries(s.in.map(i => [i.id, i.value])); Object.assign(v, o); return s.calc(v); }, near = (a, b, e = .005) => assert.ok(Math.abs(a - b) <= Math.abs(b) * e, `${a} is not ${b}`);
test('every chapter has a page, a drawing, a problem and three questions', () => {
  let n = 0; for (const s of T.sections.filter(s => ['course', 'aeroeng'].includes(s.id))) for (const t of s.topics) { const k = s.id + '-' + t.id, c = ALL[k], page = fs.readFileSync(`${R}/content/${s.id}/${t.id}.md`, 'utf8'); n++; assert.ok(c && c.name && c.cap.length > 2 && c.sum.length && c.ask.length === 3, k); for (const l of ['concept', 'solved', 'ask']) assert.ok(page.includes(`[lab:${l} kind=${k}]`), k + l); c.ask.forEach(q => assert.ok(q[1].length === 3 && new Set(q[1]).size === 3 && q[2], k)); }
  assert.strictEqual(n, 47); assert.strictEqual(Object.keys(ALL).filter(k => /^(course|aeroeng)-/.test(k)).length, 47);
});
test('problems give steps and a finite answer over the whole range of the sliders', () => {
  for (const k in ALL) for (const s of ALL[k].sum) for (let i = 0; i < 300; i++) { const v = Object.fromEntries(s.in.map(c => { const q = i === 0 ? c.value : i === 1 ? c.min : i === 2 ? c.max : c.min + Math.round(Math.abs(Math.sin(i * 12.9 + c.id.charCodeAt(0) * 7.7)) * (c.max - c.min) / c.step) * c.step; return [c.id, +Math.min(c.max, q).toFixed(4)]; })), r = s.calc(v), txt = s.q(v) + s.steps(v, r).join(' ') + s.mean(v, r); assert.ok(!/undefined|\[object/.test(txt), k + txt.slice(0, 200)); if (!/-(unbalance|engine|failure|diagnose|predict|truth|rul)$/.test(k)) assert.ok(Number.isFinite(s.a(v, r)[0]), k + JSON.stringify(v)); if (i === 0) assert.ok(!/NaN|Infinity|∞/.test(txt), k); }
});
test('answers agree with values worked out by hand', () => {
  near(run('maintain-reliability', { b: 1, e: 1000, t: 1000 }).R, Math.exp(-1)); near(run('maintain-alarm', { k: 3, n: 1440, r: 1 }).F, 365 * 1440 * .0013499, .002); near(run('maintain-diagnose', { P: 1, S: 90, H: 5 }).r, .009 / (.009 + .0495));
  near(run('maintain-indicator', { A: 1, B: 0, s: 0 }).k, 1.5); near(run('rotating-power', { P: 3000, n: 15 }).T, 1909859); near(run('rotating-bearing', { z: 9, d: 7.94, D: 39.04, c: 0, n: 1772 }).o, 105.87, .001);
  near(run('rotating-planetary', { s: 21, r: 99, n: 15 }).i, 5.714, .001); near(run('rotating-motor', { F: 50, p: 2, n: 1470 }).s, .02); near(run('mecheng-stress', { F: 100, d: 20 }).s, 318.3);
  near(run('aeroeng-air', { h: 11000 }).p, 22632, .001); near(run('aeroeng-air', { h: 5000 }).r, .7361, .002); near(run('aeroeng-air', { h: 20000 }).r, .0880, .003); near(run('aeroeng-orbit', { h: 400 }).V, 7672, .001); near(run('aeroeng-orbit', { h: 35786 }).T, 86164, .001); near(run('aeroeng-rocket', { v: 3000, m: 100, e: 10 }).d, 6907.8);
  const u = run('rotating-unbalance', { v: 10, p: 0, w: 5, q: 0, m: 10 }); near(u.m, 20); assert.ok(Math.abs(u.an) < 1e-9 || Math.abs(u.an - 360) < 1e-9);
  near(C.kit.tail(1.96), .025, .001);
});

const at = (k, i, o) => { const s = ALL['course-' + k].sum[i], v = Object.fromEntries(s.in.map(c => [c.id, c.value])); return s.calc(Object.assign(v, o)); };
test('new problems of the course agree with values worked out by hand', () => {
  near(at('power', 1, { P: 1000, a: 97, b: 96 }).d, 10); near(at('spectrum', 0, { x: 24.5, s: 5120, e: 12 }).d, 1.25); near(at('spectrum', 0, { x: 5.625, s: 5120, e: 12 }).r, 2 / Math.PI, 1e-6); near(at('spectrum', 0, { x: 5.625, s: 5120, e: 12 }).h, .8488, .001);
  near(at('envelope', 0, { r: 3500, z: 4, o: 88, m: 4 }).tau, .0011368, .001); near(at('speed', 0, { a: 1400, b: 1500, o: 21, T: 4 }).w, 35); near(at('loose', 1, { c: 3600, s: 19, n: 1500 }).h, 1620);
  assert.strictEqual(at('detective', 0, { x: 88, n: 1470 }).a.n, 'outer ring'); near(at('fair', 0, { n: 10, k: 90 }).lo, 59.6, .002); near(at('fair', 0, { n: 10, k: 90 }).hi, 98.2, .002);
  assert.strictEqual(at('deep', 0, { n: 2048, k: 64, s: 16, c: 16 }).l, 125); assert.strictEqual(at('deep', 0, { k: 64, c: 16 }).w, 1040); near(at('transfer', 0, { x: 7.5, m: 6, s: .5, L: 4.1 }).h, 4.1);
  near(at('update', 0, { m: 4, a: 1, z: 5, b: 1 }).x, 4.5); near(at('update', 0, { a: 1, b: 1 }).s, Math.SQRT1_2); near(at('lives', 0, { a: 60, b: 50 }).s, Math.E - 1); near(at('research', 0, { d: 1, s: 1, n: 10 }).c, 2.262, .002); near(at('research', 0, { d: 1, s: 1, n: 4 }).c, 3.182, .01);
  /* Paris: add the crack up cycle by cycle and compare with the formula */
  const g = at('growth', 0, { a: 1, s: 120, K: 60, n: 482 }); let a = 1e-3, n = 0; const d = 200; while (a < g.c) { a += d * 6.9e-12 * (1.12 * 120 * Math.sqrt(Math.PI * a)) ** 3; n += d; } near(n, g.n, .003);
});
test('the example machine has the frequencies that stand in the text', () => {
  const R = C.kit.RIG; near(R.fan, 8.04, .001); near(R.mesh, 514.5); near(R.blade, 64.3, .001); near(R.bpfo, 87.8, .001); near(R.bpfi, 132.7, .001); near(R.bsf, 57.7, .002); near(R.ftf, 9.76, .001); near(R.bpfo + R.bpfi, 9 * R.r, 1e-9);
});
test('each mystery fault shows its own sign and no other', () => {
  const high = (q, f, w = .8) => { let m = 0; for (let i = 0; i < q.f.length; i++) if (Math.abs(q.f[i] - f) < w) m = Math.max(m, q.a[i]); return m; };
  for (let seed = 1; seed < 7; seed++) for (const [k] of G.SUSPECTS) { const n = 1455 + seed * 5, s = G.record(k, n, seed), a = D.spectrum(s.x, s.fs), e = G.envSpectrum(s), q = G.address(n), m = q.motor, sign = { motor: high(a, m) > 2, fan: high(a, q.fan) > 2, align: high(a, 2 * m) > 1.2 && high(a, 3 * m) > .4, loose: high(a, m / 2) > .25 && high(a, 2 * m) > .2, outer: high(e, q['outer ring'], 2) > .15, inner: high(e, q['inner ring'], 2.5) > .1 && high(e, q['outer ring'], 2) < .1, tooth: high(a, q.teeth - m) > .06 && high(a, q.teeth + m) > .06, mains: high(a, 100, .5) > 1 };
    for (const j in sign) assert.strictEqual(sign[j], j === k, `${k} with seed ${seed}: sign of ${j}`); }
});
test('the year game: a fault grows to the limit, forecasts are mostly right, and costs add up', () => {
  let hit = 0, n = 0; for (let s = 1; s < 260; s++) { const y = G.year(s); assert.strictEqual(y.rd.length, 53); if (y.kind === 'healthy') { assert.ok(y.rd.every(r => r.rms < 1.5)); continue; } assert.ok(y.rd.filter(r => r.w < y.start).every(r => r.s === 0)); if (y.end > 52) continue; assert.ok(y.rd[y.end].rms > G.LIMIT - .4); const f = G.forecast(y.rd, y.end - 4); if (f) { n++; hit += f.lo <= 4.6 && f.hi >= 3; } }
  assert.ok(n > 60 && hit / n > .8, `${hit} of ${n}`); assert.strictEqual(G.result({ end: 30 }, 30, 2, false).cost, 40.6); assert.strictEqual(G.result({ end: 30 }, 20, 1, true).cost, 6.3); assert.strictEqual(G.result({ end: Infinity }, 52, 0, false).cost, 0);
});
test('paper lists name subjects that exist', () => {
  const src = fs.readFileSync(R + '/assets/js/labs/courselab.js', 'utf8'), refs = new Set(JSON.parse(fs.readFileSync(R + '/data/refs.json')).topics.map(t => t.id)), sub = new Map([...src.matchAll(/(\w+): \['(\w+)', '/g)].map(m => [m[1], m[2]]));
  for (const f of fs.readdirSync(R + '/content/course')) for (const m of fs.readFileSync(`${R}/content/course/${f}`, 'utf8').matchAll(/\[lab:newest kind=(\w+)\]/g)) { assert.ok(sub.has(m[1]), f + m[1]); assert.ok(refs.has(sub.get(m[1])), m[1]); }
});
