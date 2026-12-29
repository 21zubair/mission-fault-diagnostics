// Calculates all satellites in the background (SGP4). Each answer holds place and speed at two moments; the graphics card draws the way between them.
// Numbers for one satellite: place 1, speed 1, place 2, speed 2, in Earth radii, on axes turning with the Earth: x to 90° east, y to the north pole, z to 0°.
import { json2satrec, sgp4, gstime } from '../assets/vendor/satellite/satellite.mjs';
const R = 6371.0088, W = 7.292115e-5; let L = [];
export const build = list => list.map(o => { try { return [json2satrec({ MEAN_MOTION_DDOT: 0, EPHEMERIS_TYPE: 0, CLASSIFICATION_TYPE: 'U', ELEMENT_SET_NO: 999, REV_AT_EPOCH: 0, ...o }), Date.parse(o.EPOCH + 'Z')]; } catch { return null; } });
export function state(L, t0, t1, a = new Float32Array(L.length * 12)) {
  [t0, t1].forEach((t, k) => { const g = gstime(new Date(t)), c = Math.cos(g), s = Math.sin(g); L.forEach((q, i) => { const n = i * 12 + k * 6; let r = null; try { r = q && sgp4(q[0], (t - q[1]) / 6e4); } catch { } const p = r && r.position, v = r && r.velocity; if (!p || !Number.isFinite(p.x) || !Number.isFinite(v.x)) { a.fill(0, n, n + 6); return; }
    const x = p.x * c + p.y * s, y = p.y * c - p.x * s, u = v.x * c + v.y * s + W * y, w = v.y * c - v.x * s - W * x, f = 1 + .00674 * R / Math.hypot(p.x, p.y, p.z);   // f: the Earth is flattened, the drawn globe is not
    a[n] = y / R; a[n + 1] = p.z * f / R; a[n + 2] = x / R; a[n + 3] = w / R; a[n + 4] = v.z * f / R; a[n + 5] = u / R; }); }); return a; }
if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) onmessage = ({ data: d }) => { if (d.list) { L = build(d.list); return; } const a = state(L, d.t0, d.t1); postMessage({ key: d.key, t0: d.t0, t1: d.t1, a }, [a.buffer]); };
