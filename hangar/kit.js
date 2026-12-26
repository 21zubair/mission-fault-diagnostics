// Building blocks for the wireframe machines. Every shape is a grid of points, drawn as lines with an optional surface.
// Axes: x runs from nose to tail, y is up, z points to the right-hand side.
import * as THREE from '../assets/vendor/three/three.module.js';
export { THREE };
export const TAU = Math.PI * 2;
const { sin, cos, abs, max, min, sign, sqrt, hypot, PI } = Math;
const fill = new THREE.MeshBasicMaterial(), line = new THREE.LineBasicMaterial();       // placeholders, the viewer swaps them

function make(pos, idx, seg) {
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const l = new THREE.BufferGeometry(); l.setAttribute('position', g.attributes.position); l.setIndex(seg);
  const o = new THREE.Group(); o.add(new THREE.Mesh(g, fill), new THREE.LineSegments(l, line)); return o;
}
/* fn(u, v) gives a point; every lu-th and lv-th grid line is drawn */
export function surf(fn, nu, nv, { lu = 1, lv = 1, cu = false, cv = false } = {}) {
  const pos = [], idx = [], seg = [], at = (i, j) => (i % (cu ? nu : nu + 1)) * (nv + 1) + (cv ? j % nv : j);
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) pos.push(...fn(i / nu, j / nv));
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) idx.push(at(i, j), at(i + 1, j), at(i, j + 1), at(i, j + 1), at(i + 1, j), at(i + 1, j + 1));
  for (let i = 0; i <= nu; i++) if (i % lu === 0 && !(cu && i === nu)) for (let j = 0; j < nv; j++) seg.push(at(i, j), at(i, j + 1));
  for (let j = 0; j <= nv; j++) if (j % lv === 0 && !(cv && j === nv)) for (let i = 0; i < nu; i++) seg.push(at(i, j), at(i + 1, j));
  return make(pos, idx, seg);
}
const ax = (a, x, r, t) => a === 'x' ? [x, r * cos(t), r * sin(t)] : a === 'y' ? [r * cos(t), x, r * sin(t)] : [r * cos(t), r * sin(t), x];
const spline = (p, u) => { const n = p.length - 1, f = min(u * n, n - 1e-9), i = Math.floor(f), t = f - i, q = k => p[max(0, min(n, k))]; return p[0].map((_, d) => { const a = q(i - 1)[d], b = q(i)[d], c = q(i + 1)[d], e = q(i + 2)[d]; return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - e) * t * t + (3 * b - a - 3 * c + e) * t ** 3); }); };
/* turned body: profile [[along, radius], …] */
export function lathe(a, prof, { seg = 32, lines = 8, smooth = 0 } = {}) { seg = Math.ceil(seg / lines) * lines; const n = smooth ? (prof.length - 1) * smooth : prof.length - 1; return surf((u, v) => { const [x, r] = smooth ? spline(prof, u) : prof[Math.round(u * n)]; return ax(a, x, max(0, r), v * TAU); }, n, seg, { lu: smooth || 1, lv: seg / lines, cv: true }); }
export const cyl = (a, r, x0, x1, o = {}) => lathe(a, o.open ? [[x0, r], [x1, r]] : [[x0, 0], [x0, r], [x1, r], [x1, 0]], { seg: 32, lines: 8, ...o });
export const pipe = (a, r0, r1, x0, x1, o = {}) => lathe(a, [[x0, r0], [x0, r1], [x1, r1], [x1, r0], [x0, r0]], { seg: 32, lines: 8, ...o });
export const ball = (r, o = {}) => surf((u, v) => ax('y', -r * cos(u * PI), r * sin(u * PI), v * TAU), o.n || 10, o.seg || 20, { lu: o.lu || 2, lv: o.lv || 4, cv: true });
export const torus = (a, R, r, o = {}) => surf((u, v) => ax(a, r * sin(v * TAU), R + r * cos(v * TAU), u * TAU), o.n || 40, 8, { lu: o.lu || 4, lv: 2, cu: true, cv: true });
export const disc = (a, r, x = 0, o = {}) => lathe(a, [[x, o.r0 || 0], [x, r]], { seg: 32, lines: o.lines || 8 });
/* skin between cross-sections [x, y centre, half width, half height, roundness 2 = ellipse, more = boxier] */
export function body(sec, { smooth = 5, seg = 32, lines = 8 } = {}) { seg = Math.ceil(seg / lines) * lines; const s = sec.map(q => [q[0], q[1], q[2], q[3], q[4] || 2]), n = (s.length - 1) * smooth; return surf((u, v) => { const [x, y, w, h, e] = spline(s, u), t = v * TAU, c = cos(t), k = sin(t); return [x, y + max(0, h) * sign(c) * abs(c) ** (2 / e), max(0, w) * sign(k) * abs(k) ** (2 / e)]; }, n, seg, { lu: smooth, lv: seg / lines, cv: true }); }
/* ordinary fuselage of length L and radius r */
export const fus = (L, r, { nose = .12, tail = .32, up = .55, x = 0, y = 0, sq = 2, w = 1, end = .1 } = {}) => body([[x, y - r * .25, .02 * r, .02 * r], [x + nose * L * .22, y - r * .16, .5 * r * w, .5 * r, sq], [x + nose * L * .6, y - r * .05, .82 * r * w, .85 * r, sq], [x + nose * L * 1.15, y, r * w, r, sq], [x + L * .35, y, r * w, r, sq], [x + L * .5, y, r * w, r, sq], [x + L * (1 - tail), y, r * w, r, sq], [x + L * (1 - tail * .45), y + r * up * .5, .66 * r * w, .62 * r, sq], [x + L, y + r * up, end * r * w, end * r]]);
/* wing panel from root leading edge to tip leading edge; chord runs along +x; `both` mirrors it */
const foil = t => 5 * (.2969 * sqrt(t) - .126 * t - .3516 * t * t + .2843 * t ** 3 - .1036 * t ** 4);
export function wing(root, tip, cr, ct, { tc = .12, n = 6, m = 16, tw = 0, lv = 4, dir = [1, 0, 0] } = {}) {
  const s = tip.map((v, i) => v - root[i]), k = [dir[1] * s[2] - dir[2] * s[1], dir[2] * s[0] - dir[0] * s[2], dir[0] * s[1] - dir[1] * s[0]], h = hypot(...k) || 1, up = k.map(v => v / h);
  return surf((u, v) => { const c = cr + (ct - cr) * u, q = v * 2 - 1, t = abs(q) ** 1.6, y = sign(q) * foil(t) * tc * c, w = tw * u, X = (t - .3) * c, a = X * cos(w) - y * sin(w) + .3 * c, b = X * sin(w) + y * cos(w); return root.map((r, i) => r + s[i] * u + dir[i] * a + up[i] * b); }, n, m, { lv, cv: false });
}
const group = o => { const g = new THREE.Group(); g.add(...[o].flat(9)); return g; };
export const mir = o => { const g = new THREE.Group(); g.add((Array.isArray(o) ? group(o) : o).clone()); g.scale.z = -1; return g; };
export const both = o => { const a = group(o); return [a, mir(a)]; };
export const at = (o, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const g = group(o); g.position.set(x, y, z); g.rotation.set(rx, ry, rz); return g; };
export const rot = (o, a, w) => { const g = group(o); g.userData.spin = [a, w]; return g; };
export const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i, i / n)).flat();
export function box(w, h, d, x = 0, y = 0, z = 0, g = 0) {      // edges only; g adds a grid on the faces
  const pos = [], idx = [], seg = [], face = (o, a, b, na, nb) => { const s = pos.length / 3; for (let i = 0; i <= na; i++) for (let j = 0; j <= nb; j++) pos.push(o[0] + a[0] * i / na + b[0] * j / nb + x, o[1] + a[1] * i / na + b[1] * j / nb + y, o[2] + a[2] * i / na + b[2] * j / nb + z); const q = (i, j) => s + i * (nb + 1) + j; for (let i = 0; i < na; i++) for (let j = 0; j < nb; j++) idx.push(q(i, j), q(i + 1, j), q(i, j + 1), q(i, j + 1), q(i + 1, j), q(i + 1, j + 1)); for (let i = 0; i <= na; i++) for (let j = 0; j < nb; j++) seg.push(q(i, j), q(i, j + 1)); for (let j = 0; j <= nb; j++) for (let i = 0; i < na; i++) seg.push(q(i, j), q(i + 1, j)); };
  const n = v => g ? max(1, Math.round(v / g)) : 1, W = w / 2, H = h / 2, D = d / 2;
  face([-W, -H, D], [w, 0, 0], [0, h, 0], n(w), n(h)); face([-W, -H, -D], [w, 0, 0], [0, h, 0], n(w), n(h)); face([-W, -H, -D], [0, 0, d], [0, h, 0], n(d), n(h)); face([W, -H, -D], [0, 0, d], [0, h, 0], n(d), n(h)); face([-W, H, -D], [w, 0, 0], [0, 0, d], n(w), n(d)); face([-W, -H, -D], [w, 0, 0], [0, 0, d], n(w), n(d));
  return make(pos, idx, seg);
}
export function tube(pts, r, { n = 0, lines = 4 } = {}) { const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), false, 'catmullrom', n ? .5 : 0.01), N = n || (pts.length - 1), f = c.computeFrenetFrames(N, false); return surf((u, v) => { const i = Math.round(u * N), p = n ? c.getPointAt(u) : new THREE.Vector3(...pts[i]), a = v * TAU; return [0, 1, 2].map(d => p.getComponent(d) + r * (cos(a) * f.normals[i].getComponent(d) + sin(a) * f.binormals[i].getComponent(d))); }, N, 8, { lv: 8 / lines, cv: true, lu: n ? 4 : 1 }); }
export const rod = (a, b, r) => tube([a, b], r);
/* flat outline [[x, y], …] given a thickness along z */
export function plate(p, d, z = 0) { const n = p.length, pos = [], idx = [], seg = []; for (const s of [-d / 2, d / 2]) for (const [x, y] of p) pos.push(x, y, z + s); const T = THREE.ShapeUtils.triangulateShape(p.map(q => new THREE.Vector2(...q)), []); for (const [a, b, c] of T) idx.push(a, b, c, a + n, c + n, b + n); for (let i = 0; i < n; i++) { const j = (i + 1) % n; idx.push(i, j, i + n, j, j + n, i + n); seg.push(i, j, i + n, j + n, i, i + n); } return make(pos, idx, seg); }

/* ---------- turning things ---------- */
/* propeller, rotor, fan or turbine row about axis a */
export function rotor(a, n, R, { r0 = .12, c0 = .12, c1 = .07, tw = .5, tw0 = .9, tc = .1, hub = .1, hl = .16, x = 0, sweep = 0, m = 8, k = 5, lv = 4 } = {}) {
  const g = arr(n, i => { const t0 = i / n * TAU; return surf((u, v) => { const r = R * (r0 + (1 - r0) * u), c = R * (c0 + (c1 - c0) * u), q = v * 2 - 1, s = abs(q), X = (s - .35) * c + sweep * R * u * u, y = sign(q) * foil(s) * tc * c, w = tw0 + (tw - tw0) * u, e = X * cos(w) - y * sin(w), h = X * sin(w) + y * cos(w), t = t0, p = r * cos(t) - e * sin(t), o = r * sin(t) + e * cos(t); return a === 'x' ? [x + h, p, o] : a === 'y' ? [p, x + h, o] : [p, o, x + h]; }, k, m, { lv }); });
  if (hub) g.push(lathe(a, [[x - R * hl, 0], [x - R * hl * .6, R * hub * .7], [x, R * hub], [x + R * hl * .6, R * hub], [x + R * hl * .6, 0]], { seg: 16, lines: 8 })); return g;
}
export function gear(a, r, w, n = 24, x = 0, r0 = .3) { const q = n * 4, prof = i => r * [.93, 1.05, 1.05, .93][i % 4]; return [surf((u, v) => { const i = Math.round(v * q), [s, R] = [[-w / 2, r * r0], [-w / 2, prof(i)], [w / 2, prof(i)], [w / 2, r * r0]][Math.round(u * 3)]; return ax(a, x + s, R, i / q * TAU); }, 3, q, { lv: 2, cv: true })]; }
/* what sits inside: small standard machinery, size s, axis a */
export const inner = {
  bearing: (s, a = 'x', n = 9) => [pipe(a, s * .82, s, -s * .28, s * .28, { lines: 12 }), rot([pipe(a, s * .34, s * .5, -s * .28, s * .28, { lines: 8 })], a, 2), rot(arr(n, (i, f) => { const p = ax(a, 0, s * .66, f * TAU); return at(ball(s * .15, { n: 6, seg: 12, lu: 3, lv: 3 }), ...p); }), a, .8)],
  roller: (s, a = 'x', n = 14) => [pipe(a, s * .84, s, -s * .3, s * .3, { lines: 12 }), rot([pipe(a, s * .5, s * .62, -s * .3, s * .3, { lines: 12 })], a, 1.5), rot(arr(n, (i, f) => at(cyl(a, s * .1, -s * .24, s * .24, { seg: 8, lines: 4 }), ...ax(a, 0, s * .73, f * TAU))), a, .7)],
  gear: (s, a = 'x', k = .5) => { const o = (1 + k) * s, d = a === 'y' ? [o, 0, 0] : a === 'x' ? [0, o, 0] : [o, 0, 0]; return [rot(gear(a, s, s * .4, 28), a, 1.4), at(rot(gear(a, s * k, s * .44, 14), a, -1.4 / k), ...d)]; },
  planetary: (s, a = 'x') => [pipe(a, s * .92, s, -s * .25, s * .25, { lines: 24 }), rot(gear(a, s * .3, s * .45, 14), a, 3), rot(arr(3, (i, f) => at(rot(gear(a, s * .3, s * .4, 14), a, -2.6), ...ax(a, 0, s * .6, f * TAU))), a, .8)],
  motor: (s, a = 'x', l = 1) => [pipe(a, s * .72, s, -s * l, s * l, { lines: 24 }), rot([cyl(a, s * .64, -s * l * .9, s * l * .9, { seg: 24, lines: 12 }), cyl(a, s * .16, -s * l * 1.5, s * l * 1.5, { seg: 12, lines: 4 })], a, 4)],
  blisk: (s, a = 'x', n = 4, l = 1, b = 18) => [rot([lathe(a, [[-s * l, s * .3], [s * l, s * .42]], { lines: 8 }), ...arr(n, i => rotor(a, b, s * (1 - .06 * i), { r0: .4, c0: .14, c1: .12, tw: .7, hub: 0, x: s * l * (2 * i / max(1, n - 1) - 1) * .85, k: 1, m: 2, lv: 1 }))], a, 5)],
  impeller: (s, a = 'x', n = 7) => [rot([lathe(a, [[-s * .3, s * .18], [-s * .1, s * .26], [s * .08, s * .55], [s * .14, s]], { smooth: 3, lines: 12, seg: 24 }), ...arr(n, (i, f) => surf((u, v) => { const r = s * (.24 + .76 * u), x = -s * .3 + s * .44 * u ** .6 - (1 - v) * s * .28 * (1 - u * .6), t = f * TAU + u * 1.1; return ax(a, x, r, t); }, 6, 1))], a, 3)],
  crank: (s, n = 4, p = .9) => { const L = n * p * s; return [rot([...arr(n + 1, i => cyl('x', s * .16, -L / 2 + i * p * s - s * .16, -L / 2 + i * p * s + s * .16, { seg: 12, lines: 6 })), ...arr(n, i => { const x = -L / 2 + (i + .5) * p * s, t = [0, PI, PI, 0][i % 4]; return [at(cyl('x', s * .13, -s * .14, s * .14, { seg: 12, lines: 6 }), x, s * .4 * cos(t), s * .4 * sin(t)), ...[-1, 1].map(e => at(box(s * .08, s * .95, s * .36), x + e * s * .2, s * .1 * cos(t), 0))]; })], 'x', 2)]; },
  journal: (s, a = 'x') => [pipe(a, s * .72, s, -s * .6, s * .6, { lines: 12 }), rot([cyl(a, s * .66, -s, s, { seg: 24, lines: 6 })], a, 3)],
  seal: (s, a = 'x') => [...arr(4, i => at(pipe(a, s * .6, s, -s * .06, s * .06, { lines: 8 }), ...ax(a, 0, 0, 0).map((_, d) => ({ x: 0, y: 1, z: 2 })[a] === d ? (i - 1.5) * s * .3 : 0))), rot([cyl(a, s * .5, -s * .8, s * .8, { seg: 16, lines: 6 })], a, 3)],
  coupling: (s, a = 'x') => [rot([cyl(a, s, -s * .5, -s * .12, { lines: 12 }), cyl(a, s, s * .12, s * .5, { lines: 12 }), ...arr(6, (i, f) => at(cyl(a, s * .1, -s * .62, s * .62, { seg: 8, lines: 4 }), ...ax(a, 0, s * .72, f * TAU)))], a, 3)],
  screw: (s, a = 'x', l = 3, t = 4) => [rot([cyl(a, s * .55, -s * l, s * l, { seg: 16, lines: 4 }), surf((u, v) => ax(a, s * l * (2 * u - 1), s * (.55 + .45 * v), u * t * TAU), t * 20, 1)], a, 2)],
  flywheel: (s, a = 'x') => [rot([pipe(a, s * .72, s, -s * .16, s * .16, { lines: 16 }), disc(a, s * .72, 0, { lines: 8 }), cyl(a, s * .18, -s * .3, s * .3, { seg: 12, lines: 6 })], a, 3)],
  belt: (r1, r2, d, w, a = 'z') => { const g = [rot(cyl(a, r1, -w / 2, w / 2, { lines: 6 }), a, 3), at(rot(cyl(a, r2, -w / 2, w / 2, { lines: 6 }), a, 3 * r1 / r2), d, 0, 0)]; const s = Math.acos((r1 - r2) / d); g.push(surf((u, v) => { const n = 24, i = u * (2 * n + 2); let p; if (i <= n) { const t = s + (TAU - 2 * s) * i / n; p = [r1 * 1.04 * cos(t), r1 * 1.04 * sin(t)]; } else if (i < n + 2) { const t = -s + 2 * s * (i - n - 1) / n; p = [d + r2 * 1.04 * cos(t), r2 * 1.04 * sin(t)]; } else { const t = -s + 2 * s * min(1, (i - n - 1) / n); p = [d + r2 * 1.04 * cos(t), r2 * 1.04 * sin(t)]; } if (i > 2 * n + 1) p = [r1 * 1.04 * cos(s), r1 * 1.04 * sin(s)]; return [p[0], p[1], (v - .5) * w * 1.05]; }, 50, 1, { lu: 2 })); return g; },
};
/* turbofan or jet pod; returns its pieces so that each can be named */
export const pod = (r, L, { blades = 20, by = 'fan' } = {}) => ({
  cowl: lathe('x', [[0, r], [L * .06, r * 1.1], [L * .3, r * 1.14], [L * .62, r * 1.02], [L * .72, r * .9]], { smooth: 3, lines: 12 }), core: lathe('x', [[L * .3, r * .5], [L * .6, r * .55], [L * .85, r * .4], [L, r * .22]], { smooth: 3, lines: 8 }),
  fan: rot(rotor('x', blades, r * .95, { r0: .3, c0: .16, c1: .2, tw: .9, tw0: .3, x: L * .12, hub: .3, hl: .35, k: 3, m: 4, lv: 2 }), 'x', 4), comp: at(inner.blisk(r * .42, 'x', 5, 1), L * .42), turb: at(inner.blisk(r * .46, 'x', 3, .5), L * .74), bearing: at(inner.roller(r * .2, 'x', 10), L * .24), agb: at(inner.gear(r * .16, 'x'), L * .36, -r * .82) });

/* ---------- ship hulls ---------- */
/* length L from bow (x = 0), beam B, depth D with the keel at y = 0 */
export function hull(L, B, D, { bow = .22, stern = .12, flare = 1, transom = .75, sheer = .06, rake = .06, bulb = 0, n = 24 } = {}) {
  const half = (u, t) => { const f = u < bow ? sin(u / bow * PI / 2) ** (.75 + .9 * (1 - t) * flare) : u > 1 - stern ? 1 - (1 - transom * (.25 + .75 * t)) * ((u - 1 + stern) / stern) ** 2 : 1, e = u < bow ? .16 + .5 * (1 - u / bow) : u > 1 - stern ? .16 + .5 * (u - 1 + stern) / stern : .16; return B / 2 * f * t ** e; };
  const g = [surf((u, v) => { const q = v * 2 - 1, t = abs(q), x = L * (u + rake * (1 - t) * (1 - u) ** 6 * (1 - u)), y = D * t * (1 + sheer * max(0, 1 - u / .3) ** 2) + (u > 1 - stern ? D * .35 * ((u - 1 + stern) / stern) ** 2 * (1 - t) : 0); return [x, y, sign(q) * half(u, t)]; }, n, 16, { lu: 2, lv: 2 })];
  g.push(surf((u, v) => [L * u, D * (1 + sheer * max(0, 1 - u / .3) ** 2), (v * 2 - 1) * half(u, 1)], n, 2, { lu: 4 })); if (bulb) g.push(at(ball(D * .13), L * .05, D * .16, 0)); return g;
}
export const wheel = (r, w, a = 'z') => [torus(a, r * .86, r * .14, { n: 28, lu: 4 }), pipe(a, r * .2, r * .6, -w / 2, w / 2, { lines: 6 })];

/* ---------- a machine is a set of named components ---------- */
export class Machine {
  constructor() { this.items = new Map(); this.root = new THREE.Group(); }
  put(kind, id, objs) { const k = kind + id; if (!this.items.has(k)) this.items.set(k, { key: k, kind, id, objs: [] }); const c = this.items.get(k); for (const o of objs.flat(9)) { const h = new THREE.Group(); h.add(o); h.traverse(m => { m.userData.c = c; }); c.objs.push(h); this.root.add(h); } return this; }
  s(name, ...o) { return this.put('structure', name, o); }      // body and frame
  p(id, ...o) { return this.put('part', id, o); }               // a watched part from data/machines.json
  spot(id, key, p, t) { (this.spots ||= []).push({ id, key: 'part' + key, p, t }); return this; }   // the place of a fault on a component
}
