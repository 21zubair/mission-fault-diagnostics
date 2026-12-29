// Writes assets/js/featmenu.js: every calculated feature, in groups, for the lists in the labs. Source: data/features.json.  Run: node tools/build_featmenu.js
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), F = require('../assets/js/feat.js'), X = require('../assets/js/featx.js'), M = JSON.parse(fs.readFileSync(path.join(root, 'data/features.json')));
const have = new Set([...F.LIST.map(f => f.id), ...X.IDS]), name = Object.fromEntries(M.items.map(f => [f.id, f.name])), G = [];
for (const t of M.tree) {
  const subs = t.subs.map(u => [u.title, u.ids.filter(i => have.has(i))]).filter(u => u[1].length); if (!subs.length) continue;
  if (t.id === 'entropy') subs.forEach(([s, ids]) => G.push([/^Entropy that|^Multi|^Hier|^Other/.test(s) ? 'Entropy: ' + s.replace('Entropy that counts ', '').replace('Other views of disorder', 'other views').toLowerCase() : s, ids]));
  else if (t.id === 'env') subs.forEach(([s, ids]) => G.push(['Envelope: ' + s.toLowerCase(), ids]));
  else G.push([t.title, subs.flatMap(u => u[1])]);
}
const out = `/* Every calculated feature in groups, for the lists in the labs. Written by tools/build_featmenu.js from data/features.json; do not edit by hand. */
(function (root) {
  'use strict';
  const GROUPS = ${JSON.stringify(G.map(([t, ids]) => [t, ids.map(i => [i, name[i]])]))};
  const NAME = Object.fromEntries(GROUPS.flatMap(g => g[1])), only = ids => GROUPS.map(([t, L]) => [t, L.filter(q => ids.includes(q[0]))]).filter(g => g[1].length);
  root.FeatMenu = { GROUPS, only, name: id => NAME[id], count: Object.keys(NAME).length }; if (typeof module !== 'undefined') module.exports = root.FeatMenu;
})(typeof window !== 'undefined' ? window : globalThis);
`;
fs.writeFileSync(path.join(root, 'assets/js/featmenu.js'), out); console.log(G.length, 'groups,', G.reduce((s, g) => s + g[1].length, 0), 'features');
