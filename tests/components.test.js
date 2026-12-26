const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
test('every component has a model, a picture and a text for each piece and each fault mark', async () => {
  const { components } = await import('../hangar/components.js'), { Machine } = await import('../hangar/kit.js'), D = JSON.parse(fs.readFileSync(path.join(root, 'data/components.json'))); Machine.prototype.spot = function (i, k) { (this.spots ??= []).push(i + '@' + k); };
  assert.deepEqual(Object.keys(components).sort(), D.components.map(c => c.id).sort());
  for (const c of D.components) { const m = new Machine(); components[c.id](m); assert.deepEqual([...m.items.values()].map(i => i.id).sort(), c.pieces.map(p => p.id).sort(), c.id); assert.deepEqual([...m.spots].sort(), c.faults.map(f => f.id + '@' + f.piece).sort(), c.id); m.root.traverse(o => { if (o.geometry) for (const v of o.geometry.attributes.position.array) assert.ok(Number.isFinite(v), c.id); }); assert.ok(fs.existsSync(path.join(root, `hangar/thumbs/part-${c.id}.webp`)), c.id); }
});
