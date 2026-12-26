// The four machines: parts, words about them, faults and movement.
import { THREE, B, metal, red, mesh, turned, shaft, tube, patch, outerRing, innerRing, racePit, ballPit, cage, gear, ringGear, flankPits, ringPits, crack, stump } from './parts.js';
import { TAU, mate, bearing, gearPair, planetary, train } from './kin.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), G = (...c) => { const g = new THREE.Group(); if (c.length) g.add(...c); return g; };
const C = { steel: '#c4cfdd', dark: '#77869c', blue: '#6fa3e0', mint: '#58b893', brass: '#e5ae3d', lilac: '#9d8ddd', orange: '#e99258', pale: '#e9eef5' };
const part = (id, name, obj, explode, does, fails, shows, more) => ({ id, name, obj, holder: G(obj), explode: V(...explode), does, fails, shows, ...more });
const marks = (all, f) => { for (const k in all) all[k].visible = k === f; };
/* small sensor with its cable, standing on a surface */
function sensor(s = 1) { const g = G(), a = mesh(new THREE.CylinderGeometry(.075 * s, .075 * s, .13 * s, 6), metal(C.pale, .4, .4)), b = mesh(new THREE.CylinderGeometry(.04 * s, .05 * s, .06 * s, 20), metal(C.dark)); a.position.y = .065 * s; b.position.y = .155 * s;
  const w = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(0, .18 * s, 0), V(0, .34 * s, 0), V(.12 * s, .46 * s, -.08 * s), V(.38 * s, .48 * s, -.2 * s)]), 24, .015 * s, 8), metal('#3a4560', .7, 0)); g.add(a, b, w); return g; }

export function bearingModel() {
  const k = bearing(), m = { out: metal(C.blue), inn: metal(C.mint), ball: metal(C.steel, .12, .9), cage: metal(C.brass, .4), shaft: metal(C.dark, .42) };
  const outer = G(outerRing(m.out)), inner = G(innerRing(m.inn)), rod = G(shaft(B.R0, -1.3, .62, m.shaft, .06)), key = mesh(new THREE.BoxGeometry(.16, .2, .5), m.shaft); key.position.set(0, B.R0 - .03, -.85); rod.add(key);
  const balls = G(), spin = []; for (let i = 0; i < k.n; i++) { const h = G(), b = G(mesh(new THREE.SphereGeometry(B.r, 48, 32), m.ball)); h.rotation.z = i * TAU / k.n; b.position.x = 1; h.add(b); balls.add(h); spin.push(b); }
  const good = cage(k.n, m.cage), bad = cage(k.n, m.cage, true), cg = G(good, bad); bad.visible = false; bad.rotation.z = 0;
  const pit = { outer: mesh(racePit(1, k.outerAt, 3), red()), inner: mesh(racePit(-1, k.innerAt, 4), red()), ball: mesh(ballPit(), red()), cage: G() };
  outer.add(pit.outer); inner.add(pit.inner); spin[0].add(pit.ball); cg.add(pit.cage);
  const at = { outer: G(), inner: G(), ball: spin[0], cage: G() }; at.outer.position.set(0, -1.2, 0); at.inner.position.set(.8, 0, 0); at.cage.position.set(Math.cos(-TAU / k.n / 2), Math.sin(-TAU / k.n / 2), 0); outer.add(at.outer); inner.add(at.inner); cg.add(at.cage);
  const s = sensor(1.3); s.position.y = B.R1 - .01;
  return { id: 'bearing', kind: 'bearing', title: 'Ball bearing', kin: k, slow: 80, r: 1.75, wide: 2.6, home: [.3, -.5], turn: `Shaft ${Math.round(k.fr * 60)} rpm`, marks: at,
    lead: 'Two rings, nine balls and a cage. Choose a fault and watch what hits it.', page: 'machines-bearing',
    parts: [
      part('outer', 'Outer ring', outer, [0, 0, -1.25], 'Sits still in the housing and carries the load on its lower part.', 'Fatigue breaks a flake out of the raceway in the loaded zone.', 'Even knocks, one for each ball that passes: BPFO.'),
      part('balls', 'Balls', balls, [0, 0, .35], 'Roll between the rings, so almost nothing slides.', 'A pit on a ball strikes both raceways in turn.', 'Knocks at twice the ball spin, swelling once per cage turn.'),
      part('cage', 'Cage', cg, [0, 0, 1.05], 'Keeps the balls apart. It turns at about 40% of shaft speed.', 'A bridge between two balls cracks when grease runs out.', 'A very low frequency, the cage speed: FTF.'),
      part('inner', 'Inner ring', inner, [0, 0, -2.3], 'Is pressed on the shaft and turns with it.', 'The pit moves through the loaded zone once per turn.', 'Knocks at BPFI that swell and fade with every shaft turn.'),
      part('shaft', 'Shaft', rod, [0, 0, -3.7], 'Brings the rotation and the load.', 'Imbalance, bending or a loose fit.', 'Strong lines at once and twice the shaft speed.'),
      part('sensor', 'Accelerometer', G(s), [0, .5, -1.25], 'Feels the housing shake. It would sit on the housing, right above the bearing.', 'A loose mount or a bent cable.', 'High frequencies vanish or the signal jumps.')],
    faults: [['none', 'Healthy'], ['outer', 'Outer race pit'], ['inner', 'Inner race pit'], ['ball', 'Pit on a ball'], ['cage', 'Broken cage']],
    say: { none: 'No knocks. Only the shaft turning and some noise.', outer: f => `Each ball that rolls over the pit gives one knock: ${f} per second (BPFO).`, inner: f => `The pit turns with the shaft and meets a ball ${f} times per second (BPFI). It is loud at the bottom, where the load is.`, ball: f => `The pit hits the outer race, then the inner race: ${f} knocks per second (2 × BSF).`, cage: f => `The gap comes round with the cage: ${f} times per second (FTF).` },
    set(f) { marks(pit, f); good.visible = f !== 'cage'; bad.visible = f === 'cage'; },
    update(t) { inner.rotation.z = rod.rotation.z = k.shaft(t); balls.rotation.z = cg.rotation.z = k.cage(t); for (const b of spin) b.rotation.z = k.ball(t); } };
}

export function gearModel() {
  const k = gearPair(), M = .1, w = .56, x0 = -2.05, d = M * (k.z1 + k.z2) / 2, m = { p: metal(C.blue), g: metal(C.brass, .4), s: metal(C.dark, .42) };
  const P = { ok: gear(k.z1, M, w, m.p, { bore: .36, hub: .56 }), cut: gear(k.z1, M, w, m.p, { bore: .36, hub: .56, cut: true }) }, pin = G(P.ok, P.cut), wheel = G(gear(k.z2, M, w * .92, m.g, { bore: .42, hub: .72, holes: 6 }));
  const kp = P.ok.k, pit = { crack: mesh(crack(kp, w), red()), broken: mesh(stump(kp, w), red()), pitting: G(...Array.from({ length: k.z1 }, (_, i) => mesh(flankPits(kp, w, i, 1, 7, i + 2), red()))) }; pin.add(...Object.values(pit));
  const s1 = G(shaft(.36, -1.1, 1.1, m.s)), s2 = G(shaft(.42, -1.1, 1.1, m.s)), a = G(pin), b = G(wheel), sa = G(s1), sb = G(s2); a.position.x = sa.position.x = x0; b.position.x = sb.position.x = x0 + d;
  const at = G(); at.position.set(kp.r, 0, w / 2); pin.add(at);
  return { id: 'gears', kind: 'gears', title: 'Gear pair', kin: k, slow: 70, r: 2.75, wide: 3.3, home: [.3, -.5], turn: `Pinion ${k.fr * 60} rpm, wheel ${Math.round(k.f2 * 60)} rpm`, marks: { crack: at, broken: at },
    lead: '20 teeth drive 41. The numbers share no factor, so every tooth meets every other one.', page: 'machines-gear',
    parts: [
      part('pinion', 'Pinion', a, [-.35, 0, 1.5], 'The small driving gear. Each of its teeth works twice as often as a wheel tooth.', 'A crack at the tooth foot, where bending is strongest. Later the tooth breaks off.', 'One change per pinion turn, seen as sidebands 20 Hz apart.'),
      part('wheel', 'Wheel', b, [.35, 0, 1.1], 'The large driven gear. It turns slower with more torque.', 'Pits on the flanks near the pitch line, from rolling and sliding under load.', 'Stronger harmonics of the mesh frequency.'),
      part('inshaft', 'Input shaft', sa, [-.35, 0, -.9], 'Carries the pinion.', 'A bend or misalignment.', 'Sidebands at the input shaft speed.'),
      part('outshaft', 'Output shaft', sb, [.35, 0, -1.1], 'Carries the wheel.', 'A bend or misalignment.', 'Sidebands at the output shaft speed, about 9.8 Hz here.')],
    faults: [['none', 'Healthy'], ['crack', 'Root crack'], ['broken', 'Broken tooth'], ['pitting', 'Pitting']],
    say: { none: 'A steady tone at 400 Hz: 20 teeth × 20 turns per second.', crack: () => 'The cracked tooth bends more, so the tone dips once per pinion turn. The spectrum grows sidebands 20 Hz apart.', broken: () => 'The next tooth lands hard after the gap: one knock per pinion turn, 20 per second.', pitting: () => 'Every tooth is rough, so every mesh changes shape: the lines at 800 and 1200 Hz grow.' },
    set(f) { marks(pit, f); P.ok.visible = f !== 'broken'; P.cut.visible = f === 'broken'; },
    update(t) { pin.rotation.z = s1.rotation.z = k.pinion(t); wheel.rotation.z = s2.rotation.z = k.wheel(t); } };
}

function stage(k, M, w, m) {                             // sun, planets, ring and carrier, shared with the drivetrain
  const R = (k.zs + k.zp) * M / 2, sun = gear(k.zs, M, w * 1.05, m.sun, { bore: 0 }), planets = Array.from({ length: k.np }, () => gear(k.zp, M, w * .95, m.planet, { bore: R * .13, hub: R * .2 }));
  const ring = ringGear(k.zr, M, w, k.zr * M / 2 + M * 3.1, m.ring), carrier = G(), z = -w * .95, arm = new THREE.Shape();
  for (let i = 0; i <= 120; i++) { const a = i / 120 * TAU, q = R * (.98 + .27 * Math.cos(3 * a)); i ? arm.lineTo(q * Math.cos(a), q * Math.sin(a)) : arm.moveTo(q, 0); }
  const plate = mesh(new THREE.ExtrudeGeometry(arm, { depth: w * .28, bevelEnabled: true, bevelSize: .02 * R, bevelThickness: .02 * R, bevelSegments: 2 }), m.carrier); plate.position.z = z - w * .14; carrier.add(plate);
  for (let j = 0; j < k.np; j++) { const p = shaft(R * .125, z, w * .72, m.pin); p.position.set(R * Math.cos(j * TAU / k.np), R * Math.sin(j * TAU / k.np), 0); carrier.add(p); planets[j].position.copy(p.position); }
  return { R, sun, planets, ring, carrier, z };
}
export function planetaryModel() {
  const k = planetary(), M = .06, w = .62, m = { sun: metal(C.orange), planet: metal(C.mint), ring: metal(C.lilac), carrier: metal(C.steel, .42), pin: metal(C.steel, .3), dark: metal(C.dark, .42) };
  const q = stage(k, M, w, m), sun = G(q.sun, shaft(.3, -.3, 1.5, m.dark)), pl = G(...q.planets), ring = G(q.ring), out = G(q.carrier, shaft(.42, -1.75, q.z, m.dark)); q.ring.rotation.z = k.ringAt;
  const pit = { sun: mesh(flankPits(q.sun.k, w, 0, 1, 1, 7, 1.15), red()), planet: mesh(flankPits(q.planets[0].k, w, 0, 1, 1, 8, 1.15), red()), ring: mesh(ringPits(q.ring.k, w, k.near, 9), red()) };
  q.sun.add(pit.sun); q.planets[0].add(pit.planet); q.ring.add(pit.ring);
  const at = { sun: G(), planet: G(), ring: G() }; at.sun.position.set(q.sun.k.r, 0, w / 2); at.planet.position.set(q.planets[0].k.r, 0, w / 2); at.ring.position.set(q.ring.k.r * Math.cos(k.ringTooth), q.ring.k.r * Math.sin(k.ringTooth), w / 2); q.sun.add(at.sun); q.planets[0].add(at.planet); ring.add(at.ring);
  const s = sensor(1.7); s.position.y = k.zr * M / 2 + M * 3.05;
  return { id: 'planetary', kind: 'planetary', title: 'Planetary gearbox', kin: k, slow: 45, r: 2.6, wide: 3.3, home: [.3, -.55], turn: `Sun ${k.fs * 60} rpm, carrier ${Math.round(k.fc * 60)} rpm`, marks: at,
    lead: 'The sun drives three planets inside a fixed ring. The planets keep moving past the sensor.', page: 'machines-planetary',
    parts: [
      part('sun', 'Sun gear', sun, [0, 0, 2.1], 'The fast input in the middle. It shares its torque between the planets.', 'A pit or a crack: each sun tooth is loaded three times per relative turn.', 'Knocks at N × mesh ÷ sun teeth.'),
      part('planets', 'Planet gears', pl, [0, 0, .85], 'Roll between sun and ring and carry the carrier round.', 'Flank pits, and wear of the bearing inside each planet.', 'Knocks that grow as the damaged planet passes the sensor.'),
      part('ring', 'Ring gear', ring, [0, 0, -.5], 'Is bolted to the housing. The sensor hears everything through it.', 'A crack at the foot of a tooth.', 'One knock per passing planet, always equally loud.'),
      part('carrier', 'Planet carrier', out, [0, 0, -1.9], 'Holds the planet pins and gives the slow, strong output.', 'A crack beside a pin hole.', 'Changes once per carrier turn: a very low frequency.'),
      part('sensor', 'Accelerometer', G(s), [0, .4, -.5], 'Sits on the ring, at the top.', 'A loose mount or a bent cable.', 'High frequencies vanish or the signal jumps.')],
    faults: [['none', 'Healthy'], ['sun', 'Pit on the sun'], ['planet', 'Pit on a planet'], ['ring', 'Damaged ring tooth']],
    say: { none: 'Even a healthy stage swells and fades, because three planets pass the sensor.', sun: f => `The pit meets one planet after another: ${f} knocks per second.`, planet: f => `The pitted flank meets the ring once per planet turn: ${f} knocks per second, louder near the sensor.`, ring: f => `The damaged tooth stays at the top. Every planet rolls over it: ${f} knocks per second.` },
    set(f) { marks(pit, f); },
    update(t) { sun.rotation.z = k.sun(t); pl.rotation.z = out.rotation.z = k.carrier(t); q.planets.forEach((p, j) => p.rotation.z = k.planet(t, j)); } };
}

export function trainModel() {
  const k = train(), m = { sun: metal(C.orange), planet: metal(C.mint), ring: metal(C.lilac), carrier: metal(C.steel, .42), pin: metal(C.steel, .3), dark: metal(C.dark, .42), low: metal(C.steel, .42), blade: metal(C.pale, .55, .05), blue: metal(C.blue), brass: metal(C.brass, .4), gen: metal('#5f86c9', .5, .35), bed: metal('#8f9bb0', .7, .3), brake: metal(C.steel, .25) };
  const X = o => { const g = G(o); g.rotation.y = Math.PI / 2; return g; };      // z axis of a part laid along the drivetrain
  const move = (o, x, y = 0, z = 0) => { o.position.set(x, y, z); return o; };
  // rotor
  const hub = G(), nose = mesh(turned([...Array.from({ length: 15 }, (_, i) => [.7 * Math.sin(i / 14 * Math.PI / 2), -.95 * Math.cos(i / 14 * Math.PI / 2)]), [.7, .35], [.62, .45], [0, .45]], 64), m.blade); hub.add(nose);
  for (let i = 0; i < 3; i++) { const sh = new THREE.Shape(); sh.moveTo(-.2, 0); sh.bezierCurveTo(-.2, .5, -.42, .8, -.42, 1.35); sh.lineTo(.18, 1.35); sh.bezierCurveTo(.18, .9, .2, .5, .2, 0); const g = new THREE.ExtrudeGeometry(sh, { depth: .1, bevelEnabled: true, bevelThickness: .08, bevelSize: .07, bevelSegments: 4, curveSegments: 20 }); g.translate(0, .5, -.05); const b = G(mesh(g, m.blade)); b.children[0].rotation.y = .5; b.rotation.z = i * TAU / 3; hub.add(b); }
  const main = G(shaft(.27, .4, 3.35, m.low), tube(.2, .5, .42, .56, m.low));
  // main bearing
  const mb = G(), kb = bearing({ n: 14, ratio: .16, fr: k.low }), mbSpin = G(), mbCage = G(); mb.add(tube(.6, .82, -.17, .17, m.blue), mbSpin, mbCage); mbSpin.add(tube(.27, .42, -.17, .17, m.planet)); for (let i = 0; i < 14; i++) { const r = mesh(new THREE.CylinderGeometry(.09, .09, .28, 20).rotateX(Math.PI / 2), m.pin); r.position.set(.51 * Math.cos(i * TAU / 14), .51 * Math.sin(i * TAU / 14), 0); mbCage.add(r); }
  const foot = mesh(new THREE.BoxGeometry(.34, .74, 1.3), m.bed);
  // planetary stage driven by its carrier
  const kp = planetary({ zs: k.zs, zp: k.zp, zr: k.zr, np: 3, fs: k.sun }), q = stage(kp, .032, .42, m), pl = G(...q.planets), sunS = G(q.sun, shaft(.14, 0, .98, m.dark)); q.ring.rotation.z = kp.ringAt;
  // two parallel stages
  const Ma = .0272, da = Ma * (k.z1 + k.z2) / 2, Mb = .0232, db = Mb * (k.z3 + k.z4) / 2, dirA = 2.35, dirB = .35;
  const g1 = gear(k.z1, Ma, .3, m.brass, { bore: .14, hub: .27, holes: 6 }), p1 = gear(k.z2, Ma, .34, m.blue, { bore: 0 }), g2 = gear(k.z3, Mb, .24, m.brass, { bore: .1, hub: .2, holes: 6 }), p2 = gear(k.z4, Mb, .28, m.blue, { bore: 0 });
  const mid = G(p1, move(g2, 0, 0, .5), shaft(.1, -.28, .85, m.dark)), hss = G(p2, shaft(.09, -.28, 2.6, m.dark));
  // offsets seen along the drivetrain: x to the viewer's back, y up
  const a = [da * Math.cos(dirA), da * Math.sin(dirA)], b = [a[0] + db * Math.cos(dirB), a[1] + db * Math.sin(dirB)];
  const brake = G(tube(.09, .5, 1.02, 1.09, m.brake, .015)); for (let i = 0; i < 18; i++) { const h = mesh(new THREE.CylinderGeometry(.03, .03, .08, 12).rotateX(Math.PI / 2), m.dark); h.position.set((i % 2 ? .4 : .3) * Math.cos(i * TAU / 18), (i % 2 ? .4 : .3) * Math.sin(i * TAU / 18), 1.055); brake.add(h); }
  const cal = mesh(new THREE.BoxGeometry(.3, .24, .3), metal(C.orange, .5, .3)); cal.position.set(0, .45, 1.055);
  const gen = G(tube(.12, .72, 1.62, 3.0, m.gen, .06)); for (let i = 0; i < 30; i++) { const f = mesh(new THREE.BoxGeometry(.07, .025, 1.1), m.gen), g = G(f); f.position.set(.74, 0, 2.31); g.rotation.z = i * TAU / 30; gen.add(g); }
  const stand = mesh(new THREE.BoxGeometry(.75, 1, 1), m.bed); gen.add(stand);
  const box = G(), glass = new THREE.MeshStandardMaterial({ color: '#9db4d6', transparent: true, opacity: .2, roughness: .2, metalness: .1, depthWrite: false, side: THREE.DoubleSide }), rim = k.zr * .032 / 2 + .032 * 3.1;
  box.add(mesh(new THREE.CylinderGeometry(rim + .06, rim + .06, .95, 80, 1, true).rotateX(Math.PI / 2), glass)); const rear = mesh(new THREE.CylinderGeometry(rim + .02, rim + .02, 1.35, 80, 1, true).rotateX(Math.PI / 2), glass); rear.position.z = 1.15; box.add(rear);
  const L = -4.6, xP = L + 3.75, x1 = xP + .85, bed = mesh(new THREE.BoxGeometry(7.6, .16, 1.5), m.bed); bed.position.set(L + 5, -1.5, 0);
  const at = (o, x, off = [0, 0]) => { const g = X(o); g.position.set(x, off[1], -off[0]); return g; };
  const rpm = f => `${f * 60 < 100 ? Math.round(f * 60) : Math.round(f * 60 / 10) * 10} rpm`;
  const hubP = at(hub, L), mainP = at(main, L), mbP = G(at(mb, L + 1.6)), carP = at(G(q.carrier), xP), ringP = at(q.ring, xP), plP = at(pl, xP), sunP = at(sunS, xP), g1P = at(g1, x1), midP = at(mid, x1, a), hssP = at(hss, x1 + .5, b), brP = G(at(G(brake, cal), x1 + .5, b)), genP = at(gen, x1 + .5, b), boxP = at(box, xP);
  foot.position.set(L + 1.6, -1.06, 0); { const h = 1.42 + b[1] - .55; stand.scale.y = h; stand.position.set(0, -.55 - h / 2, 2.31); } mbP.add(foot); brake.userData.spin = true;
  const E = (x, y = 0) => [x, y, 0];
  const parts = [
    part('hub', 'Hub and blades', hubP, E(-1.2), 'Three blades turn the wind into torque. Only the blade roots are drawn here.', 'Ice, cracks, or one blade pitched wrongly.', 'Sway of the whole tower once per rotor turn.', { rpm: rpm(k.low) }),
    part('mainshaft', 'Main shaft', mainP, E(-.8), 'Carries the slow rotation to the gearbox.', 'Rarely fails, but bends under gusts.', 'Uneven load on the bearings.', { rpm: rpm(k.low) }),
    part('mainbearing', 'Main bearing', mbP, E(-.8, -.2), 'Carries the weight of the rotor and the push of the wind.', 'Slow rolling under heavy load leaves too little grease film, so the rollers wear.', 'Very low fault frequencies, below 2 Hz here. Temperature and long records help.', { rpm: rpm(k.low), open: ['bearing', 'See a bearing up close'] }),
    part('carrier', 'Planet carrier', carP, E(-.35), 'The slow input of the gearbox. It takes the full rotor torque.', 'Cracks beside the pin holes.', 'Changes once per rotor turn.', { rpm: rpm(k.low), open: ['planetary', 'Open the planetary stage'] }),
    part('ring', 'Ring gear', ringP, E(0), 'Is fixed in the housing.', 'Tooth cracks from gust loads.', 'One knock per passing planet.', { rpm: 'does not turn', open: ['planetary', 'Open the planetary stage'] }),
    part('planets', 'Planet gears', plP, E(.35), 'Three gears share the torque.', 'Their inner bearings are among the weak points of the gearbox.', 'Hard to hear, because the planets keep moving past the sensor.', { rpm: rpm(Math.abs(kp.fc - kp.fp)), open: ['planetary', 'Open the planetary stage'] }),
    part('sun', 'Sun gear and shaft', sunP, E(.75), 'Leaves the first stage 4.7 times faster.', 'Pits on the flanks.', 'Knocks at three times its speed relative to the carrier.', { rpm: rpm(k.sun), open: ['planetary', 'Open the planetary stage'] }),
    part('wheel', 'Large wheel', g1P, E(1.15), 'Turns with the sun and drives the first pinion.', 'Uneven wear.', 'Sidebands at the sun speed.', { rpm: rpm(k.sun), open: ['gears', 'Open a gear pair'] }),
    part('midshaft', 'Intermediate shaft', midP, E(1.6, .35), 'One pinion and one wheel. Speeds up 4.6 times again.', 'Cracked teeth, worn bearings.', 'Sidebands at the intermediate shaft speed.', { rpm: rpm(k.mid), open: ['gears', 'Open a gear pair'] }),
    part('highshaft', 'High-speed shaft', hssP, E(2.1, .1), 'The fast output of the gearbox.', 'Its bearings suffer cracks and skidding when load drops suddenly.', 'Clear, fast knocks. This is where vibration analysis works best.', { rpm: rpm(k.high), open: ['bearing', 'See a bearing up close'] }),
    part('brake', 'Brake disc', brP, E(2.6, .1), 'Holds the machine still for service.', 'Hot spots and worn pads.', 'Temperature, and squeal while braking.', { rpm: rpm(k.high) }),
    part('generator', 'Generator', genP, E(3.3, .1), 'Turns rotation into electric power.', 'Bearing damage from stray currents, and winding faults.', 'Vibration, plus sidebands in the current.', { rpm: rpm(k.high), open: ['bearing', 'See a bearing up close'] }),
    part('bed', 'Bedplate', bed, E(1, -.7), 'Carries everything and passes the load to the tower.', 'Loose bolts.', 'Many harmonics of the shaft speed.', { rpm: 'does not turn' })];
  const shell = part('box', 'Gearbox housing', boxP, E(.2), '', '', '', { ghost: true }); parts.push(shell);
  return { id: 'turbine', kind: 'train', title: 'Wind turbine drivetrain', kin: k, slow: 8, r: 4.75, wide: 7.1, mid: V(1, 0, 0), midOpen: V(0, 0, 0), home: [.26, .42], turn: `Rotor ${rpm(k.low)}, generator ${rpm(k.high)}`, marks: {}, glass, long: true,
    lead: 'From a slow rotor to a fast generator, about 100 times faster. Point at a part to see its speed.', page: 'machines-wind-turbine',
    parts, faults: [], say: {},
    speeds: [['Rotor and main shaft', k.low], ['Sun gear', k.sun], ['Intermediate shaft', k.mid], ['High-speed shaft, generator', k.high]],
    set() { },
    update(t) { const T = TAU * t; hub.rotation.z = main.rotation.z = mbSpin.rotation.z = T * k.low; mbCage.rotation.z = kb.cage(t); q.carrier.rotation.z = pl.rotation.z = kp.carrier(t); q.planets.forEach((p, j) => p.rotation.z = kp.planet(t, j)); const s = kp.sun(t); sunS.rotation.z = g1.rotation.z = s;
      const r1 = mate(s, k.z1, k.z2, dirA), r2 = mate(r1, k.z3, k.z4, dirB); mid.rotation.z = r1; hss.rotation.z = brake.rotation.z = r2; } };
}
export const MODELS = { bearing: bearingModel, gears: gearModel, planetary: planetaryModel, turbine: trainModel };
