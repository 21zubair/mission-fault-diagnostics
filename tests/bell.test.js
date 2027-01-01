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
test('messages stand in the order of time, with the hour where it is known', () => {
  const T = B.timeline(B.collect({ papers: [{ url: 'p', title: 'P', found: '2026-12-31' }] }, [{ d: '2026-12-31', t: 'x', r: 'home', at: '2026-12-31T10:00:00Z' }], [{ n: 'M', by: 'Y', u: 'm', found: '2026-12-30' }]), { '2026-12-31': '2026-12-31T04:00:00Z' }, { a: [['N', 'n', Date.parse('2027-01-01T00:00:00Z') / 1000]] });
  assert.deepStrictEqual(T.map(e => e.k), ['news', 'site', 'papers', 'machines']); assert.deepStrictEqual(T.map(e => e.hour), [true, true, true, false]);
  const now = new Date(2027, 0, 2, 9).getTime(); assert.strictEqual(B.dayName(new Date(2027, 0, 2, 1), now), 'Today'); assert.strictEqual(B.dayName(new Date(2027, 0, 1, 23), now), 'Yesterday'); assert.match(B.dayName(new Date(2026, 11, 30), now), /30 December/); assert.strictEqual(B.ago(now - 12e4, now), '2 min ago'); assert.strictEqual(B.ago(now - 2 * 864e5, now), '');
});
