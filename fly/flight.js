// How aircraft fly, as plain numbers: air, lift, drag, thrust, weight and the motion that follows. No drawing here, so that it can be tested.
export const G0 = 9.80665, R = 287.05, GAM = 1.4, DEG = Math.PI / 180;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), { sin, cos, sqrt, exp, abs, max, min, PI } = Math;
/* standard atmosphere: temperature K, pressure Pa, density kg/m³, speed of sound m/s at height h in m */
export function air(h) { h = max(0, h); let T, p; if (h < 11000) { T = 288.15 - .0065 * h; p = 101325 * (T / 288.15) ** 5.25588; } else if (h < 20000) { T = 216.65; p = 22632 * exp(-G0 * (h - 11000) / (R * T)); } else { T = 216.65 + .001 * (h - 20000); p = 5474.9 * (T / 216.65) ** -34.1632; } return { T, p, rho: p / (R * T), a: sqrt(GAM * R * T) }; }

/* ---------- aircraft with wings ---------- */
export const aspect = c => c.b * c.b / c.S;
/* lift curve: slope per radian (Helmbold, with the effect of Mach), angle where the wing stalls */
export function wing(c, M = 0) { const A = aspect(c), b2 = M < .85 ? 1 - M * M : M > 1.2 ? 0 : .2775, a0 = 2 * PI / sqrt(max(.2775, b2)), sub = a0 / (sqrt(1 + (a0 / (PI * A)) ** 2) + a0 / (PI * A)), slope = M > 1.2 ? min(sub, 4 / sqrt(M * M - 1)) : sub; return { A, slope, stall: c.a0 + c.clm / slope / DEG + (c.delta ? 4 : 2) }; }
/* lift coefficient at angle of attack a (degrees): straight line, round top, then the flow leaves the wing. k: share of the wing where the flow has left it */
export function lift(c, a, flap = 0, M = 0) {
  const w = wing(c, M), a0 = c.a0 - flap * c.flap / w.slope / DEG, top = c.clm + flap * c.flap, line = w.slope * (a - a0) * DEG, bend = .82, soft = x => x < bend * top ? x : top * (bend + (1 - bend) * (1 - exp(-(x / top - bend) / (1 - bend)))), peak = a0 + (top / w.slope) / DEG * (c.delta ? 1.7 : 1.32), k = clamp((a - peak) / 6, 0, 1);
  if (a < a0) return { cl: max(-.7 * top, line), k: 0, peak, top }; const full = soft(line), flat = 1.05 * sin(2 * min(a, 60) * DEG); return { cl: full * (1 - k) + min(full, .55 * top + flat * .25) * k, k, peak, top };
}
/* drag coefficient in its parts: skin and shape, the price of lift, shock waves, separated flow */
export function drag(c, cl, k, M, { flap = 0, gear = 0, brake = 0 } = {}) {
  const e = c.e, base = c.cd0 + .035 * flap * (c.flap > 0) + .018 * gear + .05 * brake, induced = cl * cl / (PI * aspect(c) * e) * (M > 1 ? 1 + .7 * min(1, M - 1) : 1), md = c.mdd - .08 * abs(cl), top = c.fast ? c.wave ?? c.cd0 + .004 : 9 * c.cd0 + .03; let wave = 0; if (M > md) { const x = (M - md) / .15; wave = x < 1 ? top * x * x * .75 : M < 1.12 ? top * (.75 + .25 * min(1, x - 1)) : c.fast ? top * .92 / sqrt(max(.25, M * M - 1)) * .55 + top * .35 : top; } const sep = .12 * k + .5 * k * cl * cl * .3;
  return { base, induced, wave, sep, cd: base + induced + wave + sep };
}
/* largest thrust at this height and speed, N */
export function power(c, h, V) { const s = air(h).rho / 1.225, M = V / air(h).a; if (c.T) return c.T * s ** .75 * (c.fast ? 1 - .25 * min(M, .5) + .45 * max(0, M - .5) - .28 * max(0, M - 1.7) * 2 : max(.25, 1 - .35 * min(M, .8) - 1.5 * max(0, M - .86))); return min(c.Ts * s ** .9, .8 * c.P * s ** .85 / max(V, 5)); }
/* speeds that matter at one height: stall, best glide, best L/D */
export function speeds(c, h, flap = 0, n = 1) { const q = 2 * c.m * G0 * n / (air(h).rho * c.S), K = 1 / (PI * aspect(c) * c.e), best = sqrt(c.cd0 / K); return { stall: sqrt(q / (c.clm + flap * c.flap)), glide: sqrt(q / best), ld: 1 / (2 * sqrt(c.cd0 * K)) }; }
/* angle of attack that gives a wanted lift coefficient, below the stall */
export function angle(c, cl, flap = 0, M = 0) { let a = c.a0 - 25, b = lift(c, 0, flap, M).peak; for (let i = 0; i < 32; i++) { const m = (a + b) / 2; lift(c, m, flap, M).cl < cl ? a = m : b = m; } return (a + b) / 2; }
/* all forces of one moment, N */
export function forces(c, s) { const A = air(s.h), M = s.V / A.a, q = .5 * A.rho * s.V * s.V, L = lift(c, s.a, s.flap, M), D = drag(c, L.cl, L.k, M, s), ge = s.h < c.b ? 1 - .55 * exp(-4.5 * (s.h + .1 * c.b) / c.b) : 1; return { L: q * c.S * L.cl, D: q * c.S * (D.cd - D.induced * (1 - ge)), parts: D, T: power(c, s.h, s.V) * s.thr, W: c.m * G0, M, q, rho: A.rho, sound: A.a, k: L.k, cl: L.cl, peak: L.peak, top: L.top }; }
/* steady level flight at height h and speed V: angle, throttle */
export function trim(c, h, V, flap = 0) { const A = air(h), M = V / A.a, q = .5 * A.rho * V * V; let a = 0, T = 0; for (let i = 0; i < 12; i++) { a = angle(c, (c.m * G0 - T * sin(a * DEG)) / (q * c.S), flap, M); const L = lift(c, a, flap, M); T = q * c.S * drag(c, L.cl, L.k, M, { flap }).cd / cos(a * DEG); } return { a, thr: T / power(c, h, V), T }; }
export function start(c, h = c.h, V = c.v) { const t = trim(c, h, V); return { h, V, g: 0, psi: 0, phi: 0, a: t.a, thr: clamp(t.thr, 0, 1), want: { g: 0 }, x: 0, z: 0, flap: 0, gear: 0, brake: 0, n: 1, t: 0, free: false, ground: false }; }
/* one step of dt seconds. u: pitch, roll from −1 to 1; free: the computer does not protect against the stall */
export function step(c, s, u, dt) {
  s.t += dt; const f = forces(c, s), V = max(s.V, .5), big = clamp(Math.cbrt(c.m / 1000) / 6, .15, 1.2), lim = c.n; const roll = u.roll || 0, pitch = u.pitch || 0;
  /* bank: follows the stick, levels itself when the stick is let go */
  const maxb = 75 * DEG, want = u.bank != null ? u.bank * DEG : roll * maxb; s.phi += clamp((want - s.phi) * 2.2, -c.roll, c.roll) * dt;
  if (s.ground) s.phi = 0;
  /* path: the stick moves the wished climb angle, limited by load factor */
  const rate = min(.35, (lim - 1) * G0 / V * .55); s.want.g = clamp(s.want.g + pitch * rate * dt * 1.2, -1.2, 1.2); if (u.g != null) s.want.g = u.g * DEG;
  let n = (cos(s.g) + V / G0 * clamp((s.want.g - s.g) * 1.6, -rate, rate)) / max(.26, cos(s.phi)); n = clamp(n, -1, lim); const q = max(f.q, 1), clw = (n * f.W - f.T * sin(s.a * DEG)) / (q * c.S); let aw = clw > f.top * .97 ? f.peak + (s.free ? 12 * clamp(clw / f.top - .97, 0, 1) : -1.2) : angle(c, clw, s.flap, f.M); if (!s.free) aw = min(aw, f.peak - 1.2); if (u.a != null) aw = u.a; if (s.ground) aw = u.a != null ? u.a : clamp(2 + max(0, pitch) * 12, 0, 13);
  s.a += clamp((aw - s.a) * 2.6 / big ** .4, -28, 28) * dt; const F = forces(c, s), ar = s.a * DEG, up = F.L + F.T * sin(ar);
  s.n = up / F.W; let dV = (F.T * cos(ar) - F.D) / c.m - G0 * sin(s.g), dg = (up * cos(s.phi) - F.W * cos(s.g)) / (c.m * V), touch = null;
  if (s.ground) { const N = max(0, F.W - up); dV -= N / c.m * (.02 + (s.brake ? .32 : 0)); if (up > F.W * 1.01 && s.V > speeds(c, 0, s.flap).stall * 1.02) { s.ground = false; s.want.g = max(s.want.g, .06); } else { dg = 0; s.g = 0; s.want.g = max(0, s.want.g); } }
  s.V = max(0, s.V + dV * dt); s.g = clamp(s.g + dg * dt, -1.5, 1.5); s.psi += up * sin(s.phi) / (c.m * V * max(.15, cos(s.g))) * dt; s.h += s.V * sin(s.g) * dt; s.x += s.V * cos(s.g) * cos(s.psi) * dt; s.z += s.V * cos(s.g) * sin(s.psi) * dt;
  if (s.h <= 0 && !s.ground) { const sink = -s.V * sin(s.g); touch = { sink, bank: abs(s.phi) / DEG, soft: sink < 3.5 && abs(s.phi) < 12 * DEG }; s.h = 0; s.g = 0; s.want.g = 0; s.ground = true; } if (s.h < 0) s.h = 0;
  return { ...F, n: s.n, dV, touch, vs: s.V * sin(s.g), turn: up * sin(s.phi) / (c.m * V) };
}
/* ---------- rotors: helicopter, air taxi, quadcopter ---------- */
export const disc = c => c.N * PI * c.R * c.R;
/* speed of the air pushed down, m/s, for thrust T and flight speed V (Glauert) */
export function wash(c, T, rho, V) { const vh2 = max(0, T) / (2 * rho * disc(c)), u = V * V / 2; return sqrt(-u + sqrt(u * u + vh2 * vh2)); }
/* power for flight, W: pushing air down, turning the blades, pushing the body, climbing */
export function rotorPower(c, T, rho, V, vz = 0) { const v = wash(c, T, rho, V), hover = wash(c, c.m * G0, 1.225, 0) * c.m * G0; return { v, induced: 1.15 * T * v, blades: .28 * hover * (rho / 1.225) * (1 + .00022 * V * V * (c.R > 1 ? 1 : .6)), body: .5 * rho * V ** 3 * c.cda, climb: max(0, c.m * G0 * vz) }; }
export function hoverStart(c) { return { h: c.h, vx: 0, vz: 0, vy: 0, psi: 0, tx: 0, tz: 0, T: c.m * G0, x: 0, z: 0, wantH: c.h, t: 0, ground: false }; }
/* u: fwd, side, up, yaw from −1 to 1. The computer holds the height when 'up' is let go. */
export function hover(c, s, u, dt) {
  s.t += dt; const A = air(s.h), lim = c.tilt * DEG, small = c.m < 10, w = small ? 5 : 1.8; s.tx += ((u.fwd || 0) * lim - s.tx) * min(1, w * dt); s.tz += ((u.side || 0) * lim - s.tz) * min(1, w * dt); s.psi += (u.yaw || 0) * (small ? 1.6 : .6) * dt; const vmax = small ? 5 : 9, up = u.up || 0; if (up) { s.wantH = s.h + s.vy * 1; s.vw = up * vmax; } else s.vw = clamp((s.wantH - s.h) * .8, -3, 3);
  const V = Math.hypot(s.vx, s.vz), ct = cos(s.tx) * cos(s.tz), ge = 1 + .25 * exp(-2.2 * s.h / c.R) * (V < 8 ? 1 : 0), D = .5 * A.rho * V * V * c.cda + (small ? .35 * c.m * V : .012 * c.m * V), need = c.m * (G0 + clamp((s.vw - s.vy) * 1.6, -6, 6)) / ct; let T = clamp(need, 0, c.m * G0 * (small ? 2.4 : 1.7)); const P = rotorPower(c, T / ge, A.rho, V, s.vy), sum = P.induced + P.blades + P.body + P.climb, have = c.P * (small ? 1 : (A.rho / 1.225) ** .8); if (sum > have) T *= max(.6, (have / sum) ** .67); s.T = T;
  const f = T * sin(s.tx), r = T * cos(s.tx) * sin(s.tz), ax = (f * cos(s.psi) - r * sin(s.psi) - (V ? D * s.vx / V : 0)) / c.m, az = (f * sin(s.psi) + r * cos(s.psi) - (V ? D * s.vz / V : 0)) / c.m, ay = T * ct / c.m - G0 - .05 * s.vy * abs(s.vy) * (small ? .6 : .05);
  s.vx += ax * dt; s.vz += az * dt; s.vy += ay * dt; s.x += s.vx * dt; s.z += s.vz * dt; s.h += s.vy * dt; let touch = null; if (s.h <= 0) { if (s.vy < -.3 && !s.ground) touch = { sink: -s.vy, bank: Math.hypot(s.tx, s.tz) / DEG, soft: s.vy > -2.5 }; s.h = 0; s.vy = max(0, s.vy); s.ground = s.vy === 0; if (s.ground) { s.vx *= exp(-3 * dt); s.vz *= exp(-3 * dt); } s.wantH = max(s.wantH, 0); } else s.ground = false;
  return { T, W: c.m * G0, D, V, P: { ...P, sum, have }, v: P.v, rho: A.rho, touch, vs: s.vy, up: T * ct, fwd: Math.hypot(f, r), n: T / (c.m * G0) };
}

/* ---------- flow around a wing section, by the Joukowski map: exact for smooth flow ---------- */
export function section(a, { th = .1, camber = .05 } = {}) { const m = { x: -th * .9, y: camber }, r = Math.hypot(1 - m.x, m.y), be = Math.asin(m.y / r), al = a * DEG, gam = 4 * PI * r * sin(al + be), cl = 8 * PI * r / 4 * sin(al + be) * 1;
  const z = (X, Y) => { /* back from the wing plane to the circle plane */ const w = X * X - Y * Y - 4, i = 2 * X * Y, q = Math.hypot(w, i); let sr = sqrt(max(0, (q + w) / 2)), si = sqrt(max(0, (q - w) / 2)) * (i < 0 ? -1 : 1); if (sr * X + si * Y < 0) { sr = -sr; si = -si; } return [(X + sr) / 2, (Y + si) / 2]; };
  /* speed in the wing plane, in parts of the flight speed */
  const vel = (X, Y) => { const [x, y] = z(X, Y), dx = x - m.x, dy = y - m.y, q = dx * dx + dy * dy, ca = cos(al), sa = sin(al), c2 = (dx * dx - dy * dy) / (q * q), s2 = -2 * dx * dy / (q * q); let u = ca - r * r * (ca * c2 - sa * s2) + 0, v = -sa - r * r * (ca * s2 + sa * c2); u += gam / (2 * PI) * dy / q; v += gam / (2 * PI) * dx / q; /* w = u − i·v so far as [u, v] with v the imaginary part */ const z2 = x * x - y * y, zi = 2 * x * y, d2 = z2 * z2 + zi * zi, jr = 1 - z2 / d2, ji = zi / d2, j = jr * jr + ji * ji || 1e-9, wr = (u * jr + v * ji) / j, wi = (v * jr - u * ji) / j; return [wr, -wi]; };
  const outline = Array.from({ length: 81 }, (_, i) => { const t = i / 80 * 2 * PI - be, x = m.x + r * cos(t), y = m.y + r * sin(t), q = x * x + y * y; return [x * (1 + 1 / q), y * (1 - 1 / q)]; }); const inside = (X, Y) => { const [x, y] = z(X, Y); return Math.hypot(x - m.x, y - m.y) < r * 1.004; }; return { vel, outline, inside, gam, cl }; }
