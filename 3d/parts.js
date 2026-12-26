// Shapes of the machine parts, built from their dimensions. Every part turns about its own z axis.
import * as THREE from '../assets/vendor/three/three.module.js';
import { TAU } from './kin.js';
const { sin, cos, hypot, atan2, acos, tan, max, min, PI } = Math;
export const RED = '#e2331f';
export const metal = (color, rough = .34, metalness = .72) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness });
export const red = () => new THREE.MeshStandardMaterial({ color: RED, roughness: .75, metalness: 0, emissive: RED, emissiveIntensity: .35, side: THREE.DoubleSide });
export const mesh = (g, m) => new THREE.Mesh(g, m);
const rnd = s => () => { s = Math.imul(s ^ (s >>> 15), 0x2C1B3C6D) + 0x9E3779B9 | 0; return ((s ^ (s >>> 13)) >>> 0) / 4294967296; };
const geo = (pos, idx) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; };

/* turned part: outline as [radius, z], sharp corners kept by doubling points */
export function turned(outline, seg = 128) {
  const pts = []; outline.forEach((p, i) => { pts.push(new THREE.Vector2(...p)); });
  const g = new THREE.LatheGeometry(pts, seg); g.rotateX(PI / 2);
  const flat = g.toNonIndexed(); flat.computeVertexNormals();
  return crease(flat, .55);
}
/* smooth normals only across shallow angles */
export function crease(g, limit) {
  const p = g.attributes.position, n = g.attributes.normal, map = new Map(), key = i => [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 2e4)).join();
  for (let i = 0; i < p.count; i++) { const k = key(i); (map.get(k) || map.set(k, []).get(k)).push(i); }
  const out = new Float32Array(p.count * 3), c = cos(limit), a = n.array;
  for (const l of map.values()) for (const i of l) { let x = 0, y = 0, z = 0; for (const j of l) if (a[i * 3] * a[j * 3] + a[i * 3 + 1] * a[j * 3 + 1] + a[i * 3 + 2] * a[j * 3 + 2] > c) { x += a[j * 3]; y += a[j * 3 + 1]; z += a[j * 3 + 2]; } const h = hypot(x, y, z) || 1; out.set([x / h, y / h, z / h], i * 3); }
  g.setAttribute('normal', new THREE.BufferAttribute(out, 3)); return g;
}
export const shaft = (r, z0, z1, m, ch = r * .1) => mesh(turned([[0, z0], [r - ch, z0], [r, z0 + ch], [r, z1 - ch], [r - ch, z1], [0, z1]], 64), m);
export const tube = (r0, r1, z0, z1, m, ch = .03) => mesh(turned([[r0, z0 + ch], [r0 + ch, z0], [r1 - ch, z0], [r1, z0 + ch], [r1, z1 - ch], [r1 - ch, z1], [r0 + ch, z1], [r0, z1 - ch], [r0, z0 + ch]], 96), m);

/* irregular red patch lying on a surface; surf(du, dv) returns a point */
export function patch(surf, ru, rv, seed = 1, lift = .004) {
  const r = rnd(seed), N = 26, R = 5, edge = Array.from({ length: N }, () => .72 + .5 * r()), pos = [], idx = [], e = 1e-3;
  const put = (u, v) => { const p = surf(u, v), a = surf(u + e, v), b = surf(u, v + e), x = [0, 1, 2].map(i => a[i] - p[i]), y = [0, 1, 2].map(i => b[i] - p[i]);
    const n = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], h = hypot(...n) || 1; pos.push(...p.map((q, i) => q + n[i] / h * lift)); };
  put(0, 0);
  for (let k = 1; k <= R; k++) for (let i = 0; i < N; i++) { const s = k / R * edge[i], a = i / N * TAU; put(ru * s * cos(a), rv * s * sin(a)); }
  for (let i = 0; i < N; i++) { const j = (i + 1) % N; idx.push(0, 1 + i, 1 + j); for (let k = 0; k < R - 1; k++) { const a = 1 + k * N + i, b = 1 + k * N + j; idx.push(a, a + N, b, b, a + N, b + N); } }
  return geo(pos, idx);
}
export function merge(list) {
  const pos = [], idx = []; let o = 0;
  for (const g of list) { pos.push(...g.attributes.position.array); for (const i of g.index.array) idx.push(i + o); o += g.attributes.position.count; }
  return geo(pos, idx);
}

/* ---------- ball bearing, pitch radius 1 ---------- */
export const B = { r: .2, groove: .208, w: .29, landO: 1.13, landI: .87, R1: 1.36, R0: .64 };
const arc = (side, n = 18) => { const land = side > 0 ? B.landO : B.landI, a = acos((land - 1) * side / B.groove); return Array.from({ length: n + 1 }, (_, i) => { const t = -a + 2 * a * i / n; return [1 + side * B.groove * cos(t), B.groove * sin(t)]; }); };
export function outerRing(m) { const c = .035, { w, R1, landO } = B; return mesh(turned([[landO, -w + c], [landO + c, -w], [R1 - c, -w], [R1, -w + c], [R1, w - c], [R1 - c, w], [landO + c, w], [landO, w - c], ...arc(1).reverse(), [landO, -w + c]], 160), m); }
export function innerRing(m) { const c = .035, { w, R0, landI } = B; return mesh(turned([[R0, -w + c], [R0 + c, -w], [landI - c, -w], [landI, -w + c], ...arc(-1), [landI, w - c], [landI - c, w], [R0 + c, w], [R0, w - c], [R0, -w + c]], 160), m); }
export const racePit = (side, at, seed) => patch((u, v) => { const r = 1 + side * B.groove * cos(v); return [r * cos(at + u), r * sin(at + u), B.groove * sin(v)]; }, .1, .42, seed, side > 0 ? -.006 : .006);
export const ballPit = () => patch((u, v) => [B.r * cos(u) * cos(v), B.r * sin(u) * cos(v), B.r * sin(v)], .42, .42, 5, .004);
/* pressed cage: two wavy ribbons that hug the balls, riveted between them */
export function cage(n, m, broken) {
  const g = new THREE.Group(), R = .222, flat = .02, th = .018, r0 = .955, r1 = 1.045, step = TAU / n, a0 = Math.asin(flat / R), path = [];
  const cut = step / 2, gap = .055;                                     // broken: opened in the middle of one bridge
  for (let k = 0; k < n; k++) { const c = k * step; for (let i = 0; i <= 22; i++) { const t = PI - a0 - (PI - 2 * a0) * i / 22; path.push([c + R * cos(t), R * sin(t), cos(t), sin(t)]); } }
  path.push(broken ? [n * step - cut - gap, flat, 0, 1] : [n * step - R * cos(a0), flat, -cos(a0), sin(a0)]);
  if (broken) path.unshift([-cut + gap, flat, 0, 1]);
  for (const s of [1, -1]) {
    const pos = [], idx = [];
    path.forEach(([a, z, na, nz]) => { for (const [r, o] of [[r0, 0], [r1, 0], [r1, th], [r0, th]]) { const q = a + na * o / 1; pos.push(r * cos(q), r * sin(q), s * (z + nz * o)); } });
    for (let i = 0; i < path.length - 1; i++) for (let j = 0; j < 4; j++) { const a = i * 4 + j, b = i * 4 + (j + 1) % 4; idx.push(...(s > 0 ? [a, b, a + 4, b, b + 4, a + 4] : [a, a + 4, b, b, a + 4, b + 4])); }
    if (broken) for (const e of [0, path.length - 1]) idx.push(e * 4, e * 4 + 1, e * 4 + 2, e * 4, e * 4 + 2, e * 4 + 3);
    const f = geo(pos, idx).toNonIndexed(); f.computeVertexNormals(); m.side = THREE.DoubleSide; g.add(mesh(crease(f, .5), m));
  }
  for (let k = 0; k < n; k++) { if (broken && k === n - 1) continue; const a = (k + .5) * step, q = mesh(new THREE.CylinderGeometry(.026, .026, .11, 14).rotateX(PI / 2), m); q.position.set(cos(a), sin(a), 0); g.add(q); }
  if (broken) for (const e of [-cut + gap, -cut - gap]) { const q = mesh(new THREE.BoxGeometry(.11, .024, .086), red()); q.position.set(cos(e), sin(e), 0); q.rotation.z = e; g.add(q); }
  return g;
}

/* ---------- involute gears ---------- */
const PHI = 20 * PI / 180, inv = a => tan(a) - a;
export function tooth(z, m, internal) {
  const r = m * z / 2, rb = r * cos(PHI), ra = r + m * (internal ? 1.2 : 1), rf = r - m * (internal ? .95 : 1.25);
  const half = q => { const s = max(q, rb); return PI / (2 * z) + inv(PHI) - inv(acos(min(1, rb / s))) - (internal ? -.018 : .018) * m / r; };
  return { z, m, r, ra, rf, half };
}
export function gearPath(k, cut) {
  const { z, ra, rf, half } = k, p = [], N = 7, P = TAU / z, polar = (q, a) => p.push([q * cos(a), q * sin(a)]);
  for (let i = 0; i < z; i++) {
    const c = i * P, h0 = half(rf), foot = min(h0 * 1.16, P / 2 * .96);
    if (cut && i === 0) { const top = rf + (ra - rf) * .32; polar(rf, c - foot); polar(rf + (top - rf) * .5, c - h0); for (let j = 0; j <= 8; j++) { const u = j / 8; polar(top + (ra - rf) * [0, .1, -.03, .16, .04, .2, .06, .12, 0][j], c + half(top) * (2 * u - 1)); } polar(rf + (top - rf) * .5, c + h0); polar(rf, c + foot); }
    else { polar(rf, c - foot); for (let j = 1; j <= N; j++) { const q = rf + (ra - rf) * j / N; polar(q, c - half(q)); } for (let j = N; j >= 1; j--) { const q = rf + (ra - rf) * j / N; polar(q, c + half(q)); } polar(rf, c + foot); }
    if (z < 40) polar(rf, c + P / 2);
  }
  return p;
}
const loop = (T, pts) => { const s = new T(); pts.forEach(([x, y], i) => i ? s.lineTo(x, y) : s.moveTo(x, y)); s.closePath(); return s; };
const extrude = (s, w, bevel) => { const g = new THREE.ExtrudeGeometry(s, { depth: w - 2 * bevel, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 1, curveSegments: 48 }); g.translate(0, 0, -w / 2 + bevel); return crease(g, .45); };
export function gear(z, m, w, mat, { bore = .3, cut = false, holes = 0, hub = 0 } = {}) {
  const k = tooth(z, m), s = loop(THREE.Shape, gearPath(k, cut)), g = new THREE.Group();
  if (bore) s.holes.push(new THREE.Path().absarc(0, 0, bore, 0, TAU, true));
  for (let i = 0; i < holes; i++) { const mid = (max(hub, bore) + k.rf) / 2, a = TAU * (i + .5) / holes, r = min((k.rf - max(hub, bore)) * .3, mid * sin(PI / holes) * .72); s.holes.push(new THREE.Path().absarc(mid * cos(a), mid * sin(a), r, 0, TAU, true)); }
  g.add(mesh(extrude(s, w, m * .09), mat));
  if (hub) g.add(tube(bore, hub, -w * .68, w * .68, mat, .03));
  g.k = k; g.w = w; return g;
}
export function ringGear(z, m, w, outer, mat) {
  const k = tooth(z, m, true), s = new THREE.Shape().absarc(0, 0, outer, 0, TAU, false), h = gearPath(k);
  // the hole is a gear shape turned half a pitch, so tooth 0 of the ring sits at angle 0
  const c = cos(PI / z), n = sin(PI / z); s.holes.push(loop(THREE.Path, h.map(([x, y]) => [x * c - y * n, x * n + y * c]).reverse()));
  const g = new THREE.Group(); g.add(mesh(extrude(s, w, m * .09), mat)); g.k = k; g.w = w; return g;
}
/* pits on one flank of tooth i; side +1 or -1 */
export function flankPits(k, w, i, side, count, seed, size = 1) {
  const r = rnd(seed), out = [], c = i * TAU / k.z, on = (q, z) => { const a = c + side * k.half(q); return [q * cos(a), q * sin(a), z]; };
  for (let j = 0; j < count; j++) { const z0 = count === 1 ? 0 : (r() - .5) * w * .8, q0 = k.r - k.m * .15 + (count === 1 ? 0 : (r() - .5) * k.m * .7), s = size * (count === 1 ? 1 : .55 + .6 * r()); out.push(patch((u, v) => on(q0 + u, z0 + v), k.m * .42 * s, w * .12 * s, seed * 31 + j, -.012 * k.m * side)); }
  return merge(out);
}
/* the same on a tooth of the ring gear: its flanks are those of the gap */
export function ringPits(k, w, i, seed) {
  const c = i * TAU / k.z, on = s => (q, z) => { const a = c + s * (PI / k.z - k.half(q)); return [q * cos(a), q * sin(a), z]; };
  return merge([1, -1].map(s => patch((u, v) => on(s)(k.r + u, v), k.m * .5, w * .24, seed + s, .02 * k.m * -s)));
}
/* crack from the foot of tooth 0 into the body, across the full width */
export function crack(k, w) {
  const { rf, m, half } = k, a = -half(rf) * 1.02, x = rf * cos(a), y = rf * sin(a), L = m * 1.25, line = [], n = 9;
  for (let i = 0; i <= n; i++) { const u = i / n; line.push([x + m * .16 - u * m * .34 - u * u * m * .1, y - m * .06 + u * L + (i % 2 ? .05 : -.05) * m, (1 - u) * .11 * m + .02 * m]); }
  const s = loop(THREE.Shape, [...line.map(([p, q, t]) => [p + t, q]), ...line.reverse().map(([p, q, t]) => [p - t, q])]), g = new THREE.ExtrudeGeometry(s, { depth: w * 1.012, bevelEnabled: false });
  g.translate(0, 0, -w * .506); return g;
}
/* red broken face on the stump of tooth 0 */
export function stump(k, w) {
  const { ra, rf, half } = k, top = rf + (ra - rf) * .32, up = [], dn = [];
  for (let j = 0; j <= 8; j++) { const a = half(top) * (2 * j / 8 - 1) * 1.02, q = top + (ra - rf) * [0, .1, -.03, .16, .04, .2, .06, .12, 0][j]; up.push([(q + k.m * .03) * cos(a), q * sin(a)]); dn.push([(q - k.m * .16) * cos(a), q * sin(a)]); }
  const g = new THREE.ExtrudeGeometry(loop(THREE.Shape, [...dn, ...up.reverse()]), { depth: w * 1.01, bevelEnabled: false }); g.translate(0, 0, -w * .505); return g;
}
export { THREE, atan2 };
