'use strict';
const test = require('node:test'), assert = require('node:assert');
global.Lab = { el() {} }; require('../assets/js/bell.js'); const B = globalThis.Bell;
const old = { papers: [{ url: 'a', found: '2026-12-28' }, { url: 'b', found: '2026-12-29' }], datasets: [{ url: 'd', found: '2026-12-29' }] };
test('only things that came after the last visit count as new', () => {
  const seen = B.mark(old); assert.deepStrictEqual(seen, { day: '2026-12-29', ids: ['b', 'd'] }); assert.strictEqual(B.count(B.fresh(old, seen)), 0);
  const now = { papers: [...old.papers, { url: 'c', found: '2026-12-29' }, { url: 'e', found: '2026-12-30' }], datasets: old.datasets }; assert.deepStrictEqual(B.fresh(now, seen).papers.map(p => p.url), ['c', 'e']);
});
test('the first visit shows the last days, and doubles count once', () => { assert.deepStrictEqual(B.fresh({ papers: [...old.papers, old.papers[1]] }, null, '2026-12-29').papers.map(p => p.url), ['b']); });
test('the lists of the robot are understood', () => { const L = B.collect({ papers: [1], plants: { mech: [2], atom: [3] } }, [{ d: '2026-12-29', t: 'x', r: 'home' }]); assert.strictEqual(L.plants.length, 2); assert.strictEqual(L.site[0].found, '2026-12-29'); });
