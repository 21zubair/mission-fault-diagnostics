const test = require('node:test'), assert = require('node:assert'), M = require('../assets/js/music.js');
test('seven pieces: complete bars, tunes in range, long tune notes do not rub against the chord', () => {
  assert.equal(M.TRACKS.length, 7); assert.equal(new Set(M.TRACKS.map(t => t.id)).size, 7);
  for (const t of M.TRACKS) { if (t.id === 'calm') continue; assert.equal(t.ch.length, 8, t.id); assert.equal(t.tune.length, 8, t.id);
    t.tune.forEach((bar, i) => { let end = 0; for (const [b, n, d] of bar) { assert.ok(b >= end - .02 && b + d <= t.beats + .05, `${t.id} bar ${i + 1}: note at ${b}`); end = b + d; assert.ok(n >= 48 && n <= 84); const C = t.ch[i].map(x => x % 12); if (d >= 2) assert.ok(C.includes(n % 12) || !C.some(c => [1, 11].includes((n - c + 24) % 12)), `${t.id} bar ${i + 1}: note ${n} over ${t.ch[i]}`); } }); }
});
