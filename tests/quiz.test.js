const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), J = f => JSON.parse(fs.readFileSync(path.join(root, 'data', f + '.json')));
const M = require('../mission/engine.js'), T = require('../mission/tongues.js'), Q = require('../mission/quiz.js'), w = {}; new Function('window', fs.readFileSync(path.join(root, 'app/lessons.js'), 'utf8'))(w);
const D = J('machines'), X = { history: J('history'), manual: J('manual'), register: J('register').items, lessons: w.LESSONS }, run = (n, mode, seed, c = null) => { const r = M.rng(seed), seen = new Set(), L = []; let last = ''; for (let i = 0; i < n; i++) { const q = Q.next({ r, D, X, c, mode, seen, last }); L.push([q, seen.has(q.key)]); seen.add(q.key); last = q.kind; } return L; };

test('two thousand questions in a row without a repetition, each with one right answer', () => {
  const L = run(2000, 'all', 31); assert.equal(L.filter(l => l[1]).length, 0); const kinds = new Set();
  for (const [q] of L) { kinds.add(q.kind); assert.equal(q.o.length, 3, q.q); assert.equal(new Set(q.o.map(Q.label)).size, 3, q.q); assert.ok(q.a >= 0 && q.a < 3); assert.ok(q.why.length > 3, q.q); assert.ok(!/undefined|NaN|null|\$|\*\*/.test(q.q + q.o.map(Q.label).join() + q.why), q.q + q.why); }
  assert.ok(kinds.size >= 14, [...kinds].join());
});
test('two visitors get different questions, and the language can be chosen', () => {
  const a = run(10, 'all', 1).map(l => l[0].key), b = run(10, 'all', 2).map(l => l[0].key); assert.ok(a.filter(k => b.includes(k)).length < 3);
  assert.ok(run(300, 'en', 5).every(([q]) => !Q.TALK.includes(q.kind) && !q.phrase)); const ur = run(300, 'ur', 5).filter(([q]) => ['word', 'phrase'].includes(q.kind)); assert.ok(ur.length > 10 && ur.every(([q]) => (q.phrase || q.met[0]).tag === T.LANG.ur[1])); assert.ok(run(300, 'ur', 6).every(([q]) => !q.phrase || q.phrase.tag === T.LANG.ur[1]));
  assert.ok(run(200, 'all', 9, M.makeCase(D.machines[3], 4)).some(([q]) => q.kind === 'engine'));
});
test('in the first thousand questions engineering stays the larger part', () => { const L = run(300, 'all', 77), t = L.filter(([q]) => Q.TALK.includes(q.kind)).length; assert.ok(t > 60 && t < 150, String(t)); });
test('every crew member speaks at every moment, always with English beside it', () => {
  const r = M.rng(3); for (const who of ['boss', ...M.TEAM.map(t => t.id)]) for (const k of Object.keys(T.LINES)) { for (const mode of ['all', ...Object.keys(T.LANG)]) { const l = T.line(k, who, mode, r); assert.ok(l && l.t && l.e && l.name && l.tag && /ltr|rtl/.test(l.dir), who + k + mode); if (l.lang !== 'it') assert.ok(l.s, 'sound is missing: ' + l.t); assert.match(l.e, /^[\x20-\x7e’“”]+$/); } assert.equal(T.line(k, who, 'en', r), null); }
});
test('Chinese idioms carry characters, sound, word for word, meaning and use', () => {
  assert.ok(T.IDIOMS.length >= 50); assert.equal(new Set(T.IDIOMS.map(i => i[0])).size, T.IDIOMS.length);
  for (const [h, p, lit, mean, use] of T.IDIOMS) { assert.match(h, /^[\u4e00-\u9fff，]+$/); assert.match(p, /[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/); assert.ok(lit && mean && use, h); assert.equal(p.match(/[aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+/g).length, h.replace(/，/g, '').length, h + ' ' + p); }
});
