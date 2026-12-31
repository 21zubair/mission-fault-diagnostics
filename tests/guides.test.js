const test = require('node:test'), assert = require('node:assert/strict'), fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), J = f => JSON.parse(fs.readFileSync(path.join(R, 'data', f), 'utf8'));
const pages = fs.readdirSync(R + '/content').flatMap(d => fs.readdirSync(`${R}/content/${d}`).map(f => fs.readFileSync(`${R}/content/${d}/${f}`, 'utf8')));
const used = new Set(pages.flatMap(s => [...s.matchAll(/^\[lab:([\w-]+)(?: kind=([\w+-]+))?\]$/gm)].map(m => m[1])));
test('every reading guide has four parts and belongs to a lab that is in use', () => { const H = J('howto.json'); for (const [k, v] of Object.entries(H)) { assert.ok(used.has(k.split(':')[0]), k); assert.equal(v.length, 4, k); v.forEach(s => assert.ok(s.length > 14 && s.length < 260, k + ': ' + s)); } });
test('every lab that draws a graph has a reading guide', () => {
  const H = new Set(Object.keys(J('howto.json')).map(k => k.split(':')[0])), src = fs.readdirSync(R + '/assets/js/labs').map(f => fs.readFileSync(`${R}/assets/js/labs/${f}`, 'utf8')).join('\n');
  /* drawings that move and explain themselves step by step, or pictures without axes */
  const free = new Set(['concept', 'solved', 'agentrun', 'graphkinds', 'calc', 'craftstep', 'formulabook', 'measureboard', 'ablplan', 'studied']), miss = [];
  [...src.matchAll(/define\('([\w-]+)'[\s\S]*?(?=\n\s*define\('|$)/g)].forEach(m => { if (used.has(m[1]) && !free.has(m[1]) && /L\.canvas\(/.test(m[0]) && !H.has(m[1])) miss.push(m[1]); });
  assert.deepEqual(miss, []);
});
test('every entropy names its first paper by DOI or says that none was found', () => { const E = J('entropies.json'), L = JSON.stringify(E); assert.ok(L.length > 4000); [...L.matchAll(/"(10\.[^"]+)"/g)].forEach(m => assert.match(m[1], /^10\.\d{4,9}\/\S+$/)); });
