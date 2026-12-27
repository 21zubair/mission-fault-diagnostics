const test = require('node:test'), assert = require('node:assert'), M = require('../mission/engine.js'), D = require('../data/machines.json');
test('every machine, part and fault: someone sees it clearly, pictures and texts are complete, the needle gives the right decision', () => {
  let n = 0; for (const m of D.machines) for (const p of m.parts) for (const f of M.faultsOf(p)) for (const sev of [1, 2, 3]) {
    assert.ok(M.SEE[f], `${m.id} ${p.id} ${f}`); assert.ok(D.faults.some(q => q.id === f), f); const c = { ...M.makeCase(m, 5 + n), part: p.id, fault: f, sev, act: M.ACT[sev - 1][0] }; let clear = 0;
    for (const e of M.TEAM) for (const q of m.parts) { const o = M.look(c, e.id, q.id); n++; assert.ok(o.text && !/undefined|NaN/.test(o.text), `${m.id} ${p.id} ${f} ${e.id}: ${o.text}`); if (o.na) continue; assert.ok(o.k && o.d); if (o.sees) { assert.equal(q.id, p.id); assert.ok(o.needle > [0, .34, .53, .77][sev] && o.needle < [0, .53, .77, 1][sev]); if (o.sees === 2) clear++; } else assert.ok(o.needle < .34); }
    assert.ok(clear >= 1, `${m.id} ${p.id} ${f} is invisible`); }
  console.log(n + ' measurements');
});
test('two plausible faults of one part never look the same to the whole team', () => {
  for (const m of D.machines) for (const p of m.parts) { const L = M.faultsOf(p).map(f => { const c = { ...M.makeCase(m, 9), part: p.id, fault: f, sev: 2 }; return M.TEAM.map(e => M.look(c, e.id, p.id).text.replace(/[\d.,]+/g, '#')).join('|'); }); assert.equal(new Set(L).size, L.length, m.id + ' ' + p.id); }
});
test('questions: one right answer, three different options, no gaps', () => {
  let s = new Set(); for (const m of D.machines) for (let k = 0; k < 24; k++) { const q = M.ask(M.makeCase(m, 100 + m.id.length), D, k); assert.ok(q.o.length === 3 && new Set(q.o).size === 3 && q.a >= 0, JSON.stringify(q)); assert.ok(!/undefined|NaN/.test(q.q + q.o + q.why), q.q); s.add(q.q); } console.log(s.size + ' different questions'); assert.ok(s.size > 200);
});
test('points', () => { const c = M.makeCase(D.machines[0], 3), a = { part: c.part, fault: c.fault, act: c.act }; assert.equal(M.score(c, a, { left: 1, tries: 0, right: 9 }).sum, 100); assert.equal(M.score(c, a, { left: 0, tries: 1, right: 0 }).sum, 67); assert.equal(M.score(c, { part: 'x', fault: c.fault, act: 'x' }, { left: 1, tries: 0, right: 0 }).stars, 0); });
