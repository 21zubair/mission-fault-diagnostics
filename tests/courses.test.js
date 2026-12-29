'use strict';
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), R = path.join(__dirname, '..'), { ALL, C } = require('../assets/js/labs/courses.js');
for (const c of ['maintain', 'rotating', 'mecheng', 'aeroeng']) require('../assets/js/courses/' + c + '.js');
const T = JSON.parse(fs.readFileSync(R + '/data/topics.json')), run = (k, o = {}) => { const s = ALL[k].sum[0], v = Object.fromEntries(s.in.map(i => [i.id, i.value])); Object.assign(v, o); return s.calc(v); }, near = (a, b, e = .005) => assert.ok(Math.abs(a - b) <= Math.abs(b) * e, `${a} is not ${b}`);
test('every chapter has a page, a drawing, a problem and three questions', () => {
  let n = 0; for (const s of T.sections.filter(s => ['maintain', 'rotating', 'mecheng', 'aeroeng'].includes(s.id))) for (const t of s.topics) { const k = s.id + '-' + t.id, c = ALL[k], page = fs.readFileSync(`${R}/content/${s.id}/${t.id}.md`, 'utf8'); n++; assert.ok(c && c.name && c.cap.length > 2 && c.sum.length && c.ask.length === 3, k); for (const l of ['concept', 'solved', 'ask']) assert.ok(page.includes(`[lab:${l} kind=${k}]`), k + l); c.ask.forEach(q => assert.ok(q[1].length === 3 && new Set(q[1]).size === 3 && q[2], k)); }
  assert.strictEqual(n, Object.keys(ALL).length); assert.strictEqual(n, 38);
});
test('problems give steps and a finite answer over the whole range of the sliders', () => {
  for (const k in ALL) for (const s of ALL[k].sum) for (let i = 0; i < 300; i++) { const v = Object.fromEntries(s.in.map(c => { const q = i === 0 ? c.value : i === 1 ? c.min : i === 2 ? c.max : c.min + Math.round(Math.abs(Math.sin(i * 12.9 + c.id.charCodeAt(0) * 7.7)) * (c.max - c.min) / c.step) * c.step; return [c.id, +Math.min(c.max, q).toFixed(4)]; })), r = s.calc(v), txt = s.q(v) + s.steps(v, r).join(' ') + s.mean(v, r); assert.ok(!/undefined|\[object/.test(txt), k + txt.slice(0, 200)); if (!['rotating-unbalance', 'aeroeng-engine', 'maintain-failure', 'maintain-diagnose', 'maintain-predict'].includes(k)) assert.ok(Number.isFinite(s.a(v, r)[0]), k + JSON.stringify(v)); if (i === 0) assert.ok(!/NaN|Infinity|∞/.test(txt), k); }
});
test('answers agree with values worked out by hand', () => {
  near(run('maintain-reliability', { b: 1, e: 1000, t: 1000 }).R, Math.exp(-1)); near(run('maintain-alarm', { k: 3, n: 1440, r: 1 }).F, 365 * 1440 * .0013499, .002); near(run('maintain-diagnose', { P: 1, S: 90, H: 5 }).r, .009 / (.009 + .0495));
  near(run('maintain-indicator', { A: 1, B: 0, s: 0 }).k, 1.5); near(run('rotating-power', { P: 3000, n: 15 }).T, 1909859); near(run('rotating-bearing', { z: 9, d: 7.94, D: 39.04, c: 0, n: 1772 }).o, 105.87, .001);
  near(run('rotating-planetary', { s: 21, r: 99, n: 15 }).i, 5.714, .001); near(run('rotating-motor', { F: 50, p: 2, n: 1470 }).s, .02); near(run('mecheng-heat', { a: 527, b: 27 }).c, 1 - 300.15 / 800.15); near(run('mecheng-stress', { F: 100, d: 20 }).s, 318.3);
  near(run('aeroeng-air', { h: 11000 }).p, 22632, .001); near(run('aeroeng-air', { h: 5000 }).r, .7361, .002); near(run('aeroeng-air', { h: 20000 }).r, .0880, .003); near(run('aeroeng-orbit', { h: 400 }).V, 7672, .001); near(run('aeroeng-orbit', { h: 35786 }).T, 86164, .001); near(run('aeroeng-rocket', { v: 3000, m: 100, e: 10 }).d, 6907.8);
  const u = run('rotating-unbalance', { v: 10, p: 0, w: 5, q: 0, m: 10 }); near(u.m, 20); assert.ok(Math.abs(u.an) < 1e-9 || Math.abs(u.an - 360) < 1e-9);
  near(C.kit.tail(1.96), .025, .001);
});
