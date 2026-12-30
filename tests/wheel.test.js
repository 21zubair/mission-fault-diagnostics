'use strict';
/* The wheel of parts on the start page: every part has eight ways, every way has a branch, every link leads to a page that exists, and the boxes do not lie on each other. */
const test = require('node:test'), assert = require('node:assert'), fs = require('node:fs'), path = require('node:path');
const root = path.join(__dirname, '..'), read = f => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8')), B = require('../assets/js/wheelbook.js');
const C = read('data/components.json'), parts = Object.fromEntries(C.components.map(c => [c.id, c])), M = read('data/machines.json'), fleet = Object.fromEntries((M.machines || M).map(m => [m.id, m.name]));
const units = new Set(read('data/units.json').components.map(u => u.id)), T = read('data/topics.json'), pages = new Set(); (T.sections || T).forEach(s => (s.topics || []).forEach(t => pages.add(s.id + '-' + t.id)));
const ways = id => B.ways(parts[id], C.use, x => fleet[x], 99);

test('28 parts, each in one family only', () => { assert.equal(B.ORDER.length, 28); assert.equal(new Set(B.ORDER).size, 28); B.ORDER.forEach(id => { assert.ok(parts[id], id); assert.ok(fs.existsSync(path.join(root, `hangar/thumbs/part-${id}.webp`)), id); B.P[id].near.forEach(n => assert.ok(B.P[n] && n !== id, id + ' ' + n)); }); });
test('eight ways, each with a branch of two to eight links', () => B.ORDER.forEach(id => { const L = ways(id); assert.equal(L.length, 8); assert.equal(new Set(L.map(w => w.id)).size, 8); L.forEach(w => { assert.ok(['tree', 'chain'].includes(w.shape)); assert.ok(w.L.length >= 2 && w.L.length <= 8, `${id} ${w.id} ${w.L.length}`); assert.equal(new Set(w.L.map(l => l.t)).size, w.L.length, `${id} ${w.id} twice the same words`); w.L.forEach(l => { assert.ok(l.t && !/undefined|null/.test(l.t + (l.u || '')), `${id} ${w.id} ${l.t} ${l.u}`); assert.ok(l.p ? parts[l.p] : l.u); }); }); }));
test('every link leads to something that exists', () => {
  const bad = new Set(); B.ORDER.forEach(id => ways(id).forEach(w => w.L.forEach(l => {
    if (l.p) return void (B.P[l.p] || bad.add(l.p)); const u = l.u; let m;
    if ((m = u.match(/^#machine-(.+)$/))) return void (fleet[m[1]] || bad.add(u)); if ((m = u.match(/^#manual-(.+)$/)) && fleet[m[1]]) return void (fleet[m[1]] || bad.add(u));
    if ((m = u.match(/^hangar\/#part-([^-]+)(?:-(.+?)-(.+))?$/))) return void ((parts[m[1]] || units.has(m[1])) && (!m[2] || C.use[m[2] + ':' + m[3]] === m[1]) || bad.add(u)); if ((m = u.match(/^(hangar|mission)\/(#.*)?$/))) return void (fs.existsSync(path.join(root, m[1], 'index.html')) || bad.add(u));
    if (u[0] === '#') return void (pages.has(u.slice(1).split('?')[0]) || ['home', 'machines', 'datasets', 'papers', 'glossary'].includes(u.slice(1)) || bad.add(u)); bad.add(u);
  }))); assert.deepEqual([...bad], []);
});
test('the boxes of a branch do not lie on each other', () => { for (const h of [350, 400, 420]) for (let i = 0; i < 8; i++) for (let n = 2; n <= 8; n++) { const r = Math.max(196, h * .665), F = B.fan(-Math.PI / 2 + i / 8 * 2 * Math.PI, n, r, 130, 54).map(a => [Math.cos(a) * r, Math.sin(a) * r]); F.forEach((p, j) => F.slice(j + 1).forEach(q => assert.ok(Math.abs(p[0] - q[0]) >= 122 || Math.abs(p[1] - q[1]) >= 50, `h ${h} way ${i} of ${n}`))); } });
