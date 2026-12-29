const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), M = require('../assets/js/music.js'), LANDS = ['Africa', 'Asia', 'Europe', 'North America', 'South America', 'Oceania', 'Antarctica'];
test('pieces: complete bars, tunes in range, long tune notes do not rub against the chord', () => {
  const all = [...M.TRACKS, ...M.TAPES]; assert.equal(new Set(all.map(t => t.id)).size, all.length);
  for (const t of M.TRACKS) { if (t.id === 'calm' || t.pure) continue; assert.equal(t.ch.length, 8, t.id); assert.equal(t.tune.length, 8, t.id);
    t.tune.forEach((bar, i) => { let end = 0; for (const [b, n, d] of bar) { assert.ok(b >= end - .02 && b + d <= t.beats + .05, `${t.id} bar ${i + 1}: note at ${b}`); end = b + d; assert.ok(n >= 48 && n <= 84); const C = t.ch[i].map(x => x % 12); if (d >= 2) assert.ok(C.includes(n % 12) || !C.some(c => [1, 11].includes((n - c + 24) % 12)), `${t.id} bar ${i + 1}: note ${n} over ${t.ch[i]}`); } }); }
});
test('every part of the world has a piece, and all but Antarctica a real recording without instruments', () => {
  for (const l of LANDS) { assert.ok(M.TRACKS.some(t => t.land === l), l); if (l !== 'Antarctica') assert.ok(M.TAPES.some(t => t.land === l && t.pure), l); }
  assert.ok(M.TRACKS.filter(t => t.pure).length >= 6);
});
test('each recording has an author, a free licence, a page and a stand-in of the same kind', () => {
  for (const t of M.TAPES) { assert.ok(t.author && t.place && t.sec > 40, t.id); assert.match(t.licence, /^(CC0|Public domain|CC BY(-SA)? [34]\.0)$/); assert.ok(t.terms.startsWith('https://creativecommons.org/')); assert.ok(t.page.startsWith('https://commons.wikimedia.org/wiki/File:')); t.src.forEach(u => assert.ok(u.startsWith('https://upload.wikimedia.org/'))); assert.equal(M.TRACKS.find(x => x.id === t.stand).pure || false, t.pure, t.id); const h = require('crypto').createHash('md5').update(t.file.replace(/ /g, '_')).digest('hex'); assert.equal(t.dir, `${h[0]}/${h.slice(0, 2)}`); }
});
test('the chooser in theme.js names every piece and every recording, and marks those without instruments', () => {
  const s = fs.readFileSync(path.join(__dirname, '../assets/js/theme.js'), 'utf8'), P = eval('(' + s.match(/const PIECES = (\[[\s\S]*?\]\]\]);/)[1] + ')'), names = new Map(P.flatMap(([g, L]) => L.map(([i, n]) => [i, [g, n]]))), all = [...M.TRACKS, ...M.TAPES];
  assert.equal(names.size, all.length); for (const t of all) { assert.ok(names.has(t.id), t.id); const [g, n] = names.get(t.id); assert.ok(n.startsWith(t.name), `${n} / ${t.name}`); assert.equal(/Without instruments/.test(g), !!t.pure, t.id); }
});
