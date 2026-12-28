const test = require('node:test'), assert = require('node:assert'), R = require('../data/register.json'), Q = require('../data/dims.json'), M = require('../data/machines.json').machines;
test('every machine by name gets a 3D shape with its real size, finite and with watched parts', async () => {
  const B = await import('../hangar/byname.js'), { Machine, THREE } = await import('../hangar/kit.js'), S = new Set(), names = new Set(R.items.map(i => i[0])); let none = 0, sized = 0; for (const n in Q.items) assert.ok(names.has(n), 'size without a name: ' + n);
  for (const i of R.items) {
    const s = B.slug(i[0]); assert.ok(s && !S.has(s), 'slug ' + i[0]); S.add(s); const m = new Machine(), P = M.find(q => q.id === i[5]).parts.map(p => p.id), q = Q.items[i[0]]; B.build(i, q, P)(m); let bad = 0; m.root.updateMatrixWorld(true); m.root.traverse(o => { if (o.isMesh) { const a = o.geometry.attributes.position.array; for (let k = 0; k < a.length; k++) if (!Number.isFinite(a[k])) { bad++; break; } } }); assert.equal(bad, 0, i[0]);
    const parts = [...m.items.values()].filter(x => x.kind === 'part'); assert.ok(parts.every(x => P.includes(x.id)), i[0] + ' ' + parts.map(x => x.id)); if (!parts.length) none++; if (!q?.[1]?.length) continue; sized++;
    const box = new THREE.Box3(); for (const x of m.items.values()) if (!/ m$/.test(x.id)) for (const o of x.objs) box.expandByObject(o); const z = box.getSize(new THREE.Vector3()), D = q[1], fixed = ['airliner', 'cargo', 'turboprop', 'fighter', 'bizjet', 'awacs', 'trainer', 'amphibian'].includes(i[5]);
    if (fixed) { assert.ok(Math.abs(z.z / D[0] - 1) < .06, `${i[0]} span ${z.z} ${D[0]}`); assert.ok(z.x / D[1] > .93 && z.x / D[1] < 1.25, `${i[0]} length ${z.x} ${D[1]}`); assert.ok(Math.abs(z.y / D[2] - 1) < .3, `${i[0]} height ${z.y} ${D[2]}`); }
  }
  console.log(sized + ' with sizes, ' + none + ' without turning parts');
});
