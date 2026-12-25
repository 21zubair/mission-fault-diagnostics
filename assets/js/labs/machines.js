/* Machine labs: bearing, gear pair, planetary stage, wind turbine, aero-engine, rotor. */
(function () {
  'use strict';
  const D = DSP, { build, plot, color, define, short } = Lab, TAU = D.TAU;
  const LINE = '#dfe2ff', DIM = '#8f97ee', HOT = '#ff7f55', DEEP = '#20268a';
  const FAULTS = [['none', 'Healthy'], ['outer', 'Outer race'], ['inner', 'Inner race'], ['ball', 'Ball']];

  /* Everything in shaft revolutions u, so drawing and trace always agree. Angles run clockwise from the right; the load points down. */
  function kin(n, g) { const ftf = .5 * (1 - g); return { ftf, bpfo: n * ftf, bpfi: n * (1 - ftf), bsf: (1 - g * g) / (2 * g) }; }
  function impact(u, S, k) { // time since the last hit (in revolutions) and its strength
    const o = { outer: k.bpfo, inner: k.bpfi, ball: 2 * k.bsf }[S.fault]; if (!o) return null;
    const off = S.fault === 'outer' ? -.25 * S.n : S.fault === 'inner' ? .1 * S.n : 0, ph = o * u + off, last = (Math.floor(ph) - off) / o;
    let a = 1; if (S.fault === 'inner') a = Math.max(.06, Math.cos(TAU * (last + .1 - .25))); if (S.fault === 'ball') a = Math.max(.12, .55 + .45 * Math.cos(TAU * (k.ftf * last - .25)));
    return { du: u - last, a };
  }
  const noise = i => { const s = Math.sin(i * 127.1) * 43758.5453; return s - Math.floor(s) - .5; };
  const accel = (u, S, k) => { const h = impact(u, S, k); return .16 * Math.sin(TAU * u) + S.noise * noise(Math.round(u * 700)) + (h ? S.size * h.a * Math.exp(-h.du * 42) * Math.sin(h.du * 260) : 0); };

  function drawBearing(g, cx, cy, R, S, k, u) {
    const ratio = S.g, Rp = R / (1 + ratio + .24), r = Rp * ratio, Ro = Rp + r, Ri = Rp - r, bore = Math.max(R * .16, Ri - R * .17);
    const circ = (x, y, q) => { g.beginPath(); g.arc(x, y, q, 0, TAU); };
    // load zone
    g.fillStyle = '#ffffff14'; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, Ro, TAU * .25 - 1.05, TAU * .25 + 1.05); g.fill();
    g.strokeStyle = LINE; g.lineWidth = 2; circ(cx, cy, R); g.stroke(); g.lineWidth = 1.6; circ(cx, cy, Ro); g.stroke();
    // inner ring and shaft with key so that rotation is visible
    circ(cx, cy, Ri); g.fillStyle = DEEP; g.fill(); g.stroke(); circ(cx, cy, bore); g.fillStyle = '#e9ebff'; g.fill();
    g.save(); g.translate(cx, cy); g.rotate(TAU * u); g.fillStyle = '#2a31a6'; g.fillRect(bore * .55, -bore * .11, bore * .5, bore * .22); g.restore();
    g.strokeStyle = '#8f97ee55'; g.setLineDash([3, 5]); circ(cx, cy, Rp); g.stroke(); g.setLineDash([]);
    const h = impact(u, S, k), flash = h ? Math.exp(-h.du * 26) * h.a : 0;
    for (let i = 0; i < S.n; i++) {
      const a = TAU * (k.ftf * u + i / S.n), x = cx + Rp * Math.cos(a), y = cy + Rp * Math.sin(a), hot = S.fault === 'ball' && i === 0;
      circ(x, y, r * .97); g.fillStyle = '#3b43bd'; g.fill(); g.strokeStyle = hot ? HOT : LINE; g.lineWidth = hot ? 2.4 : 1.5; g.stroke();
      const s = -TAU * k.bsf * u + a; g.strokeStyle = DIM; g.lineWidth = 1.2; g.beginPath(); g.moveTo(x - r * .55 * Math.cos(s), y - r * .55 * Math.sin(s)); g.lineTo(x + r * .55 * Math.cos(s), y + r * .55 * Math.sin(s)); g.stroke();
      if (hot) { const q = TAU * (k.ftf * u) + Math.PI * (2 * k.bsf * u % 2); g.fillStyle = HOT; circ(x + r * .9 * Math.cos(q), y + r * .9 * Math.sin(q), 3 + 2 * S.size); g.fill(); }
    }
    const spot = (ang, rad) => { const w = .035 + .035 * S.size; g.strokeStyle = HOT; g.lineWidth = 6; g.beginPath(); g.arc(cx, cy, rad, ang - w, ang + w); g.stroke(); return [cx + rad * Math.cos(ang), cy + rad * Math.sin(ang)]; };
    let at = null; if (S.fault === 'outer') at = spot(TAU * .25, Ro + 3); if (S.fault === 'inner') at = spot(TAU * (u + .1), Ri - 3); if (S.fault === 'ball') at = [cx + Rp * Math.cos(TAU * k.ftf * u), cy + Rp * Math.sin(TAU * k.ftf * u)];
    if (at && flash > .04) { g.strokeStyle = HOT; for (let j = 0; j < 3; j++) { g.globalAlpha = Math.max(0, flash - j * .12); g.lineWidth = 2.5; circ(at[0], at[1], 8 + (1 - flash) * 34 + j * 9); g.stroke(); } g.globalAlpha = 1; }
    return { Rp, Ro, Ri, r };
  }
  function trace(g, box, S, k, u, span, opt) {
    const N = Math.min(1600, Math.round(box.w * 1.6)), ys = new Float64Array(N); for (let i = 0; i < N; i++) ys[i] = accel(u - span + span * i / (N - 1), S, k);
    plot(g, Object.assign({ ...box, ys, xlim: [-span, 0], ylim: [-1.7, 1.7], yticks: 0, hover: false }, opt));
  }

  /* ---------- home hero ---------- */
  define('hero', host => {
    const L = build(host, { id: 'hero', hero: true, t0: 2, controls: [{ id: 'fault', type: 'seg', label: 'Put a defect on the', value: 'outer', options: FAULTS }] });
    const c = L.canvas(w => Math.min(440, w * .84), 'Animated ball bearing with a defect'); host.append(c, L.bar); L.bar.style.background = 'none'; L.bar.style.padding = '4px 0 10px';
    const strip = document.getElementById('hero-trace'), t = L.canvas(116, 'Vibration trace that spikes each time a ball meets the defect'); strip.append(t);
    L.draw = time => { const S = { n: 9, g: .235, fault: L.v.fault, size: 1, noise: .16 }, k = kin(S.n, S.g), u = time * .16, g = L.begin(c); drawBearing(g, g.w / 2, g.h / 2, Math.min(g.w, g.h) / 2 - 8, S, k, u); const q = L.begin(t); trace(q, { x: 0, y: 0, w: q.w, h: q.h }, S, k, u, 1.9, { left: 0, color: '#fff', ink: '#dfe2ff', gridc: '#ffffff30' }); };
  });

  /* ---------- bearing ---------- */
  define('bearing', host => {
    const L = build(host, { id: 'bearing', t0: 3, controls: [
      { id: 'fault', type: 'seg', label: 'Defect on', value: 'outer', options: FAULTS },
      { id: 'rpm', label: 'Shaft speed', min: 300, max: 3600, step: 30, value: 1770, unit: 'rpm' }, { id: 'n', label: 'Balls', min: 6, max: 16, step: 1, value: 9 },
      { id: 'g', label: 'Ball to pitch diameter', min: .1, max: .3, step: .005, value: .205, fmt: v => v.toFixed(3) }, { id: 'phi', label: 'Contact angle', min: 0, max: 40, step: 1, value: 0, unit: '°' }, { id: 'size', label: 'Defect size', min: .2, max: 2, step: .1, value: 1, fmt: v => v.toFixed(1) }, { id: 'noise', label: 'Noise', min: 0, max: 1, step: .05, value: .2, fmt: v => v.toFixed(2) }] });
    const m = L.canvas(w => Math.max(300, Math.min(430, w * .95)), 'Animated bearing'), p = L.canvas(430, 'Vibration trace and envelope spectrum'); L.layout(m, p);
    let spec, sig; const calc = () => { const v = L.v, mx = Math.sin(Math.PI / v.n) * .95; if (v.g > mx) L.set_g(+mx.toFixed(3)); sig = D.bearingSignal({ fr: v.rpm / 60, n: v.n, dOverD: v.g, phi: v.phi, fault: v.fault, size: v.size, noise: v.noise, dur: 1.3653 }); spec = D.spectrum(D.envelope(D.bandpass(sig.x, sig.fs, 2200, 4200)), sig.fs); };
    L.onchange = calc; calc();
    L.draw = t => {
      const v = L.v, geo = v.g * Math.cos(v.phi * Math.PI / 180), S = { n: v.n, g: v.g, fault: v.fault, size: v.size, noise: v.noise }, k = kin(v.n, geo); k.bsf = (1 - geo * geo) / (2 * v.g); const u = t * .16;
      const g = L.begin(m); drawBearing(g, g.w / 2, g.h / 2 - 8, Math.min(g.w, g.h) / 2 - 26, S, k, u); g.fillStyle = LINE; g.textAlign = 'center'; g.fillText('Load acts downwards. Shown in slow motion.', g.w / 2, g.h - 12);
      const q = L.begin(p), f = sig.freqs, fr = v.rpm / 60; trace(q, { x: 0, y: 0, w: q.w, h: 170 }, S, k, u, 2, { title: 'Acceleration over the last two shaft turns', xlabel: 'Shaft turns before now' });
      const top = Math.max(60, f.bpfi * 3.3), all = [['outer', f.bpfo, 'BPFO'], ['inner', f.bpfi, 'BPFI'], ['ball', 2 * f.bsf, '2×BSF']], marks = [{ x: fr, label: 'shaft', color: color('muted') }]; all.forEach(([id, x, l]) => { const hot = id === v.fault; if (hot) for (let h = 1; h * x < top && h < 5; h++) marks.push({ x: h * x, label: h > 1 ? h + '×' : l, color: color('fault'), width: 2 }); else marks.push({ x, label: l, color: color('muted') }); });
      let mx = 0; spec.f.forEach((x, i) => { if (x > 3 && x < top && spec.a[i] > mx) mx = spec.a[i]; });
      plot(q, { x: 0, y: 180, w: q.w, h: 246, xs: spec.f, ys: spec.a, xlim: [0, top], ylim: [0, mx * 1.45], title: 'Envelope spectrum', xlabel: 'Frequency (Hz)', marks, snap: true, tip: (a, b) => a.toFixed(1) + ' Hz' });
      const hz = x => x.toFixed(1) + ' Hz'; L.tell({ none: `No defect: the envelope spectrum shows noise and perhaps the shaft at ${hz(fr)}, but no regular family of peaks.`, outer: `<b>Outer race.</b> A ball passes the fixed defect ${hz(f.bpfo)} (BPFO). The defect always sits in the load zone, so every hit is about equally strong.`, inner: `<b>Inner race.</b> The defect turns with the shaft and passes balls at ${hz(f.bpfi)} (BPFI). Hits fade each time it leaves the load zone, which adds sidebands ${hz(fr)} apart.`, ball: `<b>Ball.</b> The defect strikes both races, so hits come at twice the ball spin frequency, ${hz(2 * f.bsf)}. Their strength follows the cage at ${hz(f.ftf)}.` }[v.fault]);
    };
  });

  /* ---------- gears ---------- */
  const inv = a => Math.tan(a) - a, A20 = Math.PI / 9;
  function gearPath(g, cx, cy, z, mod, rot, skip, grow) { // involute teeth, 20 degree pressure angle
    const r = z * mod / 2, rb = r * Math.cos(A20), ra = r + mod * (grow || 1), rf = Math.max(r - 1.2 * mod, rb * .9), half = Math.PI / (2 * z) + inv(A20), pts = [];
    for (let i = 0; i <= 5; i++) { const q = Math.max(rb, rf) + (ra - Math.max(rb, rf)) * i / 5; pts.push([q, half - inv(Math.acos(Math.min(1, rb / q)))]); }
    g.beginPath();
    for (let k = 0; k < z; k++) { const a = rot + TAU * k / z; const P = (q, b) => g.lineTo(cx + q * Math.cos(a + b), cy + q * Math.sin(a + b)); if (skip === k) { P(rf, -Math.PI / z); P(rf, 0); P(rf, Math.PI / z); continue; } P(rf, -pts[0][1]); pts.forEach(([q, b]) => P(q, -b)); pts.slice().reverse().forEach(([q, b]) => P(q, b)); P(rf, pts[0][1]); }
    g.closePath(); return { r, ra, rf };
  }
  function toothMark(g, cx, cy, r, mod, ang) { g.fillStyle = HOT; g.beginPath(); g.arc(cx + r * Math.cos(ang), cy + r * Math.sin(ang), mod * .62, 0, TAU); g.fill(); }
  function body(g, fill) { g.fillStyle = fill; g.fill(); g.strokeStyle = LINE; g.lineWidth = 1.5; g.stroke(); }
  function hub(g, x, y, r, rot) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = '#e9ebff'; g.fill(); g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = '#2a31a6'; g.fillRect(r * .5, -r * .13, r * .55, r * .26); g.restore(); }

  define('gear', host => {
    const L = build(host, { id: 'gear', controls: [{ id: 'fault', type: 'seg', label: 'Pinion condition', value: 'crack', options: [['none', 'Healthy'], ['crack', 'Cracked tooth'], ['wear', 'Even wear'], ['eccentric', 'Off-centre']] }, { id: 'z1', label: 'Pinion teeth', min: 14, max: 30, step: 1, value: 20 }, { id: 'z2', label: 'Wheel teeth', min: 24, max: 60, step: 1, value: 41 }, { id: 'rpm', label: 'Pinion speed', min: 600, max: 2400, step: 60, value: 1200, unit: 'rpm' }, { id: 'size', label: 'Severity', min: .2, max: 1.4, step: .1, value: 1, fmt: v => v.toFixed(1) }] });
    const m = L.canvas(w => Math.max(270, Math.min(400, w * .8)), 'Two meshing gears'), p = L.canvas(430, 'Gear vibration and spectrum'); L.layout(m, p); let s, sp; const calc = () => { s = D.gearSignal({ fr: L.v.rpm / 60, z1: L.v.z1, z2: L.v.z2, fault: L.v.fault, size: L.v.size, dur: 1.28 }); sp = D.spectrum(s.x, s.fs); }; L.onchange = calc; calc();
    L.draw = t => {
      const v = L.v, g = L.begin(m), mod = Math.min((g.w - 26) / (v.z1 + v.z2 + 2.4), (g.h - 50) / (Math.max(v.z1, v.z2) + 2.4)), r1 = v.z1 * mod / 2, r2 = v.z2 * mod / 2, wAll = 2 * (r1 + r2), x1 = (g.w - wAll) / 2 + r1, x2 = x1 + r1 + r2, cy = g.h / 2 - 10, a1 = t * .55, a2 = Math.PI - Math.PI / v.z2 - a1 * v.z1 / v.z2, ec = v.fault === 'eccentric' ? mod * .5 * v.size : 0;
      gearPath(g, x2, cy, v.z2, mod, a2); body(g, '#343cb4'); hub(g, x2, cy, r2 * .22, a2);
      const ex = x1 + ec * Math.cos(a1 + 2) - ec, ey = cy + ec * Math.sin(a1 + 2); gearPath(g, ex, ey, v.z1, mod, a1, null, v.fault === 'wear' ? 1 - .35 * v.size : 1); body(g, DEEP); hub(g, x1, cy, r1 * .26, a1);
      if (v.fault === 'crack') { const root = r1 - mod * .7, a = a1; toothMark(g, x1, cy, r1 + mod * .1, mod, a); g.strokeStyle = HOT; g.lineWidth = 3; g.beginPath(); g.moveTo(x1 + root * Math.cos(a - .09), cy + root * Math.sin(a - .09)); g.lineTo(x1 + (root - mod) * Math.cos(a + .05), cy + (root - mod) * Math.sin(a + .05)); g.stroke(); const d = Math.abs(((a1 / TAU + .5) % 1 + 1) % 1 - .5); if (d < .05) { g.globalAlpha = 1 - d / .05; g.lineWidth = 2.5; for (let j = 1; j < 4; j++) { g.beginPath(); g.arc(x1 + r1, cy, j * 11, 0, TAU); g.stroke(); } g.globalAlpha = 1; } }
      g.fillStyle = LINE; g.textAlign = 'center'; g.fillText(`Pinion ${v.z1} teeth`, x1, g.h - 14); g.fillText(`Wheel ${v.z2} teeth`, x2, g.h - 14);
      const q = L.begin(p), fr = v.rpm / 60, fm = s.fm, rev = 3 / fr, n = Math.round(rev * s.fs), turns = s.x.slice(0, n); plot(q, { x: 0, y: 0, w: q.w, h: 170, ys: turns, xlim: [0, 3], ylim: [-3, 3], title: 'Vibration over three pinion turns', xlabel: 'Pinion turns', yticks: 2, marks: [{ x: ((a1 / TAU) % 3 + 3) % 3, color: color('muted'), dash: [] }] });
      const lo = fm - 6.5 * fr, hi = fm + 6.5 * fr, marks = [{ x: fm, label: 'mesh', color: color('ink') }]; if (v.fault !== 'none' && v.fault !== 'wear') for (let i = -5; i < 6; i++) if (i) marks.push({ x: fm + i * fr, label: Math.abs(i) === 1 ? (i > 0 ? '+1' : '−1') : '', color: color('fault') });
      if (v.fault === 'wear') { const top = 3.4 * fm, mm = [1, 2, 3].map(i => ({ x: i * fm, label: i === 1 ? 'mesh' : i + '×', color: color(i === 1 ? 'ink' : 'fault') })); plot(q, { x: 0, y: 180, w: q.w, h: 246, xs: sp.f, ys: sp.a, xlim: [0, top], ylim: [0, .95], title: 'Spectrum with mesh harmonics', xlabel: 'Frequency (Hz)', marks: mm, snap: true, tip: a => a.toFixed(1) + ' Hz' }); }
      else { let mx = 0; sp.f.forEach((x, i) => { if (x > lo && x < hi && sp.a[i] > mx) mx = sp.a[i]; }); plot(q, { x: 0, y: 180, w: q.w, h: 246, xs: sp.f, ys: sp.a.map(a => 20 * Math.log10(a / mx + 1e-4)), xlim: [lo, hi], ylim: [-50, 8], title: 'Spectrum around the mesh frequency (dB)', xlabel: 'Frequency (Hz)', marks, snap: false, tip: (a, b) => a.toFixed(1) + ' Hz, ' + b.toFixed(0) + ' dB' }); }
      L.tell(`Mesh frequency = teeth × shaft speed = ${v.z1} × ${fr.toFixed(1)} = <b>${fm.toFixed(0)} Hz</b>. ` + { none: 'A healthy pair is a clean tone at mesh with small, even sidebands.', crack: `The cracked tooth is softer, so once per pinion turn the tone bends for an instant. That short event spreads into many sidebands ${fr.toFixed(1)} Hz apart.`, wear: 'Even wear changes the shape of every tooth contact in the same way. Energy moves into the 2nd and 3rd mesh harmonics, not into sidebands.', eccentric: `An off-centre pinion makes the load swing slowly once per turn: a few strong sidebands close to mesh, ${fr.toFixed(1)} Hz apart.` }[v.fault]);
    };
  });

  /* ---------- planetary stage ---------- */
  const SETS = { a: [20, 64], b: [28, 80], c: [18, 78] };
  define('planetary', host => {
    const L = build(host, { id: 'planetary', controls: [{ id: 'fault', type: 'seg', label: 'Fault on', value: 'sun', options: [['none', 'Healthy'], ['sun', 'Sun'], ['planet', 'Planet'], ['ring', 'Ring']] }, { id: 'np', type: 'seg', label: 'Planets', value: '3', options: [['3', '3'], ['4', '4']] }, { id: 'set', type: 'select', label: 'Teeth (sun / ring)', value: 'a', options: Object.entries(SETS).map(([k, v]) => [k, v.join(' / ')]) }, { id: 'rpm', label: 'Sun speed', min: 300, max: 1800, step: 30, value: 900, unit: 'rpm' }] });
    const m = L.canvas(w => Math.max(300, Math.min(440, w * .98)), 'Planetary gear stage with fixed ring'), p = L.canvas(430, 'Planetary vibration and spectrum'); L.layout(m, p); let F, S, sp;
    const calc = () => {
      const v = L.v, [zs, zr] = SETS[v.set], np = +v.np, fs = 8192, N = 32768; F = D.planetaryFreqs(zs, zr, np, v.rpm / 60); F.zs = zs; F.zr = zr; F.np = np; S = new Float64Array(N); const r = D.rng(3), ff = { sun: F.sun, planet: F.planet, ring: F.ring }[v.fault];
      for (let i = 0; i < N; i++) { const t = i / fs; let x = 0; for (let k = 0; k < np; k++) { const w = .5 + .5 * Math.cos(TAU * (F.fc * t - k / np)); x += w * w * Math.cos(TAU * F.fm * t + TAU * zr * k / np); } const ph = ff ? (ff * t) % 1 : 1, hit = ff ? Math.exp(-ph * 9) * (v.fault === 'sun' ? 1 + .5 * Math.cos(TAU * (v.rpm / 60) * t) : v.fault === 'planet' ? 1 + .5 * Math.cos(TAU * F.fc * t) : 1) : 0; S[i] = x * (1 + 1.1 * hit) + .7 * hit * Math.cos(TAU * F.fm * 2 * t) + .12 * r.n(); }
      sp = D.spectrum(S, fs);
    }; L.onchange = calc; calc();
    L.draw = t => {
      const v = L.v, g = L.begin(m), { zs, zr, np, zp } = F, R = Math.min(g.w, g.h) / 2 - 10, mod = 2 * (R - 14) / (zr + 2.6), cx = g.w / 2, cy = g.h / 2, ac = t * .28, rs = zs * mod / 2, rp = zp * mod / 2, d = rs + rp;
      g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.fillStyle = '#343cb4'; g.fill(); g.strokeStyle = LINE; g.lineWidth = 2; g.stroke(); gearPath(g, cx, cy, zr, mod, 0, null, 1.15); g.fillStyle = color('field'); g.fill(); g.lineWidth = 1.2; g.stroke();
      g.strokeStyle = DIM; g.lineWidth = Math.max(6, mod * 1.6); g.beginPath(); for (let i = 0; i < np; i++) { const a = ac + TAU * i / np; g.lineTo(cx + d * Math.cos(a), cy + d * Math.sin(a)); } g.closePath(); g.stroke();
      const as = ac * (1 + zr / zs) + Math.PI * (zp - 1) / zs; for (let i = 0; i < np; i++) { const a = ac + TAU * i / np, x = cx + d * Math.cos(a), y = cy + d * Math.sin(a), ap = a - a * zr / zp; gearPath(g, x, y, zp, mod, ap); body(g, '#3b43bd'); hub(g, x, y, rp * .3, ap); if (v.fault === 'planet' && !i) toothMark(g, x, y, rp, mod, ap); }
      gearPath(g, cx, cy, zs, mod, as); body(g, DEEP); hub(g, cx, cy, rs * .36, as); if (v.fault === 'sun') toothMark(g, cx, cy, rs, mod, as); if (v.fault === 'ring') toothMark(g, cx, cy, zr * mod / 2 + mod * .6, mod, -Math.PI / 2);
      g.fillStyle = '#fff'; g.strokeStyle = LINE; g.lineWidth = 1.5; const sy = cy - R; g.fillRect(cx - 13, sy - 8, 26, 14); g.fillStyle = '#20268a'; g.font = '600 12px Barlow'; g.textAlign = 'center';
      const q = L.begin(p), fc = F.fc, n = Math.round(8192 / fc), ff = { sun: F.sun, planet: F.planet, ring: F.ring }[v.fault]; plot(q, { x: 0, y: 0, w: q.w, h: 170, ys: S.subarray(0, n), xlim: [0, 1], ylim: [-4.6, 4.6], yticks: 2, title: 'Sensor on the ring, one carrier turn', xlabel: 'Carrier turns' });
      const base = ff || F.fc * np, span = Math.max(3.4 * base, 7 * fc * np), lo = Math.max(0, F.fm - span), hi = F.fm + span, marks = [{ x: F.fm, label: 'mesh', color: color('ink') }]; if (ff) for (let i = -3; i < 4; i++) if (i) marks.push({ x: F.fm + i * ff, label: Math.abs(i) === 1 ? (i > 0 ? '+' : '−') + 'fault' : '', color: color('fault') });
      let mx = 0; sp.f.forEach((x, i) => { if (x > lo && x < hi && sp.a[i] > mx) mx = sp.a[i]; }); plot(q, { x: 0, y: 180, w: q.w, h: 246, xs: sp.f, ys: sp.a.map(a => 20 * Math.log10(a / mx + 1e-4)), xlim: [lo, hi], ylim: [-60, 8], title: 'Spectrum around the mesh frequency (dB)', xlabel: 'Frequency (Hz)', marks, tip: (a, b) => a.toFixed(1) + ' Hz, ' + b.toFixed(0) + ' dB' });
      const h = x => '<b>' + x.toFixed(2) + ' Hz</b>'; L.tell(`Ratio ${(1 + zr / zs).toFixed(2)}. Carrier ${h(fc)}, mesh ${h(F.fm)}. ` + { none: 'Even a healthy stage has sidebands, because planets keep passing the sensor. Know this pattern first.', sun: `A damaged sun tooth meets every planet in turn: fault frequency ${h(F.sun)}.`, planet: `A damaged planet tooth touches the ring once per ${h(F.planet)} cycle, and the sun half a turn later. Its distance to the sensor keeps changing.`, ring: `Each planet rolls over the damaged ring tooth: fault frequency ${h(F.ring)}, the slowest of the three.` }[v.fault]);
    };
  });

  /* Shared: machines with parts to pick, and a frequency map on a log axis. */
  function freqMap(g, box, items, bands, title) {
    const x0 = 16, w = box.w - 32, lo = -4, hi = 4.7, X = f => x0 + (Math.log10(f) - lo) / (hi - lo) * w, y0 = box.y + 30, h = box.h - 72; g.textAlign = 'left'; g.font = '600 15px Barlow, sans-serif'; g.fillStyle = color('ink'); g.fillText(title, 14, box.y + 18);
    bands.forEach((b, i) => { const a = X(b.from), c = X(b.to), y = y0 + 4 + i * 30; g.fillStyle = color('c1'); g.globalAlpha = .22; g.fillRect(a, y, c - a, 24); g.globalAlpha = 1; g.fillStyle = color('ink'); g.font = '14px Barlow, sans-serif'; const tw = g.measureText(b.name).width; g.fillText(b.name, Math.min(Math.max(a + 7, x0), x0 + w - tw), y + 17); });
    const top = y0 + bands.length * 30 + 12; g.strokeStyle = color('grid'); g.fillStyle = color('muted'); g.font = '13.5px Barlow, sans-serif'; g.lineWidth = 1; const names = { '-4': '0.0001', '-2': '0.01', 0: '1', 2: '100', 4: '10k' }; for (let d = -4; d <= 4; d++) { const x = X(10 ** d); g.beginPath(); g.moveTo(x, top - 6); g.lineTo(x, y0 + h); g.stroke(); if (names[d]) { g.textAlign = d === -4 ? 'left' : 'center'; g.fillText(names[d], x, y0 + h + 17); } } g.textAlign = 'center'; g.fillText('Frequency (Hz), log scale', x0 + w / 2, y0 + h + 35);
    const rowH = (y0 + h - top) / items.length; items.forEach((it, i) => { const y = top + (i + .5) * rowH, x = X(it.f); g.strokeStyle = g.fillStyle = it.hot ? color('fault') : color('c1'); g.lineWidth = it.hot ? 3 : 2; g.beginPath(); g.moveTo(x, y - Math.min(9, rowH / 2)); g.lineTo(x, y + Math.min(9, rowH / 2)); g.stroke(); g.beginPath(); g.arc(x, y, it.hot ? 6 : 4.5, 0, TAU); g.fill(); g.font = (it.hot ? '600 ' : '') + '14px Barlow, sans-serif'; g.fillStyle = color('ink'); const s = it.name + '  ' + short(it.f) + ' Hz', tw = g.measureText(s).width; const left = x + 12 + tw > box.w - 8; g.textAlign = left ? 'right' : 'left'; g.fillText(s, left ? x - 12 : x + 12, y + 5); });
  }
  function pick(L, c, parts, id) { c.style.cursor = 'pointer'; c.addEventListener('click', e => { const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height; let best = null, bd = 9; parts.forEach(p => { const d = Math.hypot((x - p.at[0]) * b.width, (y - p.at[1]) * b.height); if (d < bd * 100 && d < (best ? best[1] : 90)) best = [p.id, d]; }); if (best) { const s = document.getElementById('c-' + id + '-part'); s.value = best[0]; s.dispatchEvent(new Event('change')); } }); }
  function badge(g, x, y, on, i) { g.beginPath(); g.arc(x, y, on ? 13 : 10.5, 0, TAU); g.fillStyle = on ? HOT : '#e9ebff'; g.fill(); g.fillStyle = '#20268a'; g.font = '600 13.5px Barlow'; g.textAlign = 'center'; g.fillText(i + 1, x, y + 5); }

  /* ---------- wind turbine ---------- */
  const WT = [
    { id: 'blade', name: 'Blades and hub', at: [.1, .2], txt: 'Imbalance, icing, pitch error and erosion. They show once per turn (1P) in tower and shaft vibration, and as lost power in SCADA.' },
    { id: 'main', name: 'Main bearing', at: [.255, .47], txt: 'Turns slowly under huge, changing loads. Impacts are weak and far apart, so long records, acoustic emission and temperature trends help.' },
    { id: 'planet', name: 'Planetary stage', at: [.4, .47], txt: 'Low speed and high torque. Planet bearings and sun or ring teeth fail here, and the moving planets modulate every signal.' },
    { id: 'par', name: 'Parallel stages', at: [.535, .4], txt: 'Tooth cracks, pitting and wear. Look for the mesh frequency with sidebands at the shaft speed.' },
    { id: 'hss', name: 'High-speed shaft bearing', at: [.64, .56], txt: 'A very common gearbox repair. Fast enough for clear envelope spectra, and often damaged by skidding and white etching cracks.' },
    { id: 'gen', name: 'Generator', at: [.8, .56], txt: 'Bearing wear, electrical pitting, rotor bar and winding faults. Current signals and temperature add to vibration.' },
    { id: 'yaw', name: 'Yaw and pitch bearings', at: [.47, .8], txt: 'Slewing bearings that move a few degrees at a time. Normal envelope analysis hardly applies; angle-based and strain methods do.' }];
  define('turbine', host => {
    const L = build(host, { id: 'turbine', controls: [{ id: 'part', type: 'select', label: 'Part', value: 'hss', options: WT.map(p => [p.id, p.name]) }, { id: 'wind', label: 'Wind speed', min: 3, max: 20, step: .5, value: 9, unit: 'm/s' }] });
    const m = L.canvas(w => Math.max(270, Math.min(430, w * .78)), 'Cutaway of a wind turbine nacelle'), p = L.canvas(430, 'Frequencies in a wind turbine drivetrain on a log scale'); L.layout(m, p); pick(L, m, WT, 'turbine'); let ang = 0;
    L.draw = (t, dt) => {
      const v = L.v, rpm = Math.max(7, Math.min(17, v.wind * 1.7)), i1 = 1 + 99 / 21, i2 = 4, i3 = 95 / 24, fr = rpm / 60, f2 = fr * i1, f3 = f2 * i2, f4 = f3 * i3; ang += dt * fr * TAU * .8;
      const g = L.begin(m), W = g.w, H = g.h, x = a => a * W, y = a => a * H, hot = id => v.part === id; g.lineWidth = 1.6; g.strokeStyle = LINE;
      const box = (a, b, w, h, fill, r) => { g.beginPath(); g.roundRect(x(a), y(b), x(w), y(h), r || 0); g.fillStyle = fill; g.fill(); g.stroke(); };
      g.beginPath(); g.moveTo(x(.42), y(.82)); g.lineTo(x(.39), H); g.moveTo(x(.55), y(.82)); g.lineTo(x(.58), H); g.stroke(); box(.4, .775, .17, .05, hot('yaw') ? HOT : DEEP, 3);
      g.beginPath(); g.moveTo(x(.19), y(.33)); g.lineTo(x(.9), y(.27)); g.quadraticCurveTo(x(.96), y(.27), x(.96), y(.36)); g.lineTo(x(.96), y(.7)); g.quadraticCurveTo(x(.96), y(.775), x(.9), y(.775)); g.lineTo(x(.19), y(.73)); g.closePath(); g.fillStyle = '#ffffff12'; g.fill(); g.stroke();
      const cy = y(.53); for (let i = 0; i < 3; i++) { const a = ang + i * TAU / 3, len = Math.cos(a) * H * .62, wd = Math.abs(Math.sin(a)) * W * .018 + W * .008; g.beginPath(); g.moveTo(x(.1) - wd, cy); g.quadraticCurveTo(x(.1) - wd * 1.6, cy - len * .5, x(.1), cy - len); g.quadraticCurveTo(x(.1) + wd * 1.1, cy - len * .4, x(.1) + wd, cy); g.closePath(); g.fillStyle = hot('blade') ? HOT : Math.sin(a) > 0 ? '#e9ebff' : '#aab0f2'; g.fill(); }
      g.beginPath(); g.moveTo(x(.16), y(.43)); g.lineTo(x(.16), y(.63)); g.quadraticCurveTo(x(.035), y(.62), x(.035), y(.53)); g.quadraticCurveTo(x(.035), y(.44), x(.16), y(.43)); g.fillStyle = hot('blade') ? HOT : '#e9ebff'; g.fill(); g.stroke();
      const shaft = (a, b, yy, h, sp) => { const yt = y(yy) - h / 2; g.fillStyle = '#c9cdfa'; g.fillRect(x(a), yt, x(b - a), h); g.strokeStyle = '#2a31a6'; for (let k = 0; k < 3; k++) { const q = ((ang * sp / TAU + k / 3) % 1), yy2 = yt + h * (.5 - .5 * Math.cos(q * Math.PI)); g.globalAlpha = .75; g.beginPath(); g.moveTo(x(a), yy2); g.lineTo(x(b), yy2); g.stroke(); } g.globalAlpha = 1; g.strokeStyle = LINE; g.strokeRect(x(a), yt, x(b - a), h); };
      shaft(.16, .345, .53, H * .085, 1); box(.23, .42, .045, .22, hot('main') ? HOT : DEEP, 3); box(.345, .36, .11, .34, hot('planet') ? '#ff7f5599' : '#343cb4', 5);
      for (const s of [-1, 1]) { g.beginPath(); const py = cy + s * H * .1 * Math.cos(ang * .9); g.roundRect(x(.37), py - H * .045, x(.06), H * .09, 3); g.fillStyle = hot('planet') ? HOT : '#c9cdfa'; g.fill(); g.stroke(); } shaft(.455, .52, .53, H * .045, 2.5);
      box(.475, .34, .135, .39, '#343cb4', 5); const wheel = (a, yy, h, on) => { g.fillStyle = on ? HOT : '#c9cdfa'; g.fillRect(x(a), y(yy) - h / 2, x(.022), h); g.strokeRect(x(a), y(yy) - h / 2, x(.022), h); g.strokeStyle = '#2a31a6'; for (let k = 0; k < h / 6; k++) { const q = y(yy) - h / 2 + ((k * 6 + ang * 25) % h); g.beginPath(); g.moveTo(x(a), q); g.lineTo(x(a + .022), q); g.stroke(); } g.strokeStyle = LINE; }; shaft(.455, .53, .53, H * .04, 2.5); wheel(.505, .56, H * .26, hot('par')); shaft(.5, .59, .41, H * .03, 3); wheel(.508, .41, H * .075, hot('par')); wheel(.565, .41, H * .13, 0); wheel(.568, .53, H * .07, 0);
      shaft(.57, .72, .56, H * .03, 4); box(.625, .5, .028, .12, hot('hss') ? HOT : DEEP, 2); g.fillStyle = '#e9ebff'; g.fillRect(x(.675), y(.47), x(.01), y(.18)); box(.72, .4, .17, .32, hot('gen') ? HOT : DEEP, 6); g.strokeStyle = hot('gen') ? '#20268a' : DIM; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(x(.735 + k * .028), y(.44)); g.lineTo(x(.735 + k * .028), y(.68)); g.stroke(); }
      WT.forEach((q, i) => badge(g, x({ blade: .1, main: .2525, planet: .4, par: .54, hss: .64, gen: .805, yaw: .485 }[q.id]), y({ blade: .2, main: .37, planet: .305, par: .285, hss: .44, gen: .35, yaw: .865 }[q.id]), hot(q.id), i));
      const mesh1 = 99 * fr, mesh3 = 95 * f3, q = L.begin(p); freqMap(q, { y: 0, w: q.w, h: 424 }, [{ name: 'Yaw move', f: .002, hot: hot('yaw') }, { name: 'Rotor turn (1P)', f: fr, hot: hot('blade') }, { name: 'Main bearing', f: fr * 9.2, hot: hot('main') }, { name: 'Planetary mesh', f: mesh1, hot: hot('planet') }, { name: 'High-speed shaft', f: f4 }, { name: 'High-speed bearing', f: f4 * 9.3, hot: hot('hss') || hot('gen') }, { name: 'Fast stage mesh', f: mesh3, hot: hot('par') }, { name: 'Structure rings here', f: 5200 }], [{ name: 'SCADA averages', from: 1e-4, to: 1 / 1200 }, { name: 'Vibration monitoring', from: .1, to: 12800 }], 'What each sensor system can see');
      const pt = WT.find(q => q.id === v.part); L.tell(`<b>${pt.name}.</b> ${pt.txt} At ${v.wind} m/s the rotor turns at ${rpm.toFixed(1)} rpm and the generator at ${(f4 * 60).toFixed(0)} rpm.`);
    };
  });

  /* ---------- aero-engine ---------- */
  const AE = [
    { id: 'fan', name: 'Fan', at: [.14, .3], txt: 'Bird strike, ice and imbalance. Seen as a rise at the low-pressure shaft speed (N1).' }, { id: 'comp', name: 'Compressors', at: [.36, .36], txt: 'Fouling, tip wear, surge and blade cracks. Pressure ratio and efficiency drift slowly; surge is sudden.' }, { id: 'comb', name: 'Combustor', at: [.54, .33], txt: 'Hot spots and liner cracks. Found from exhaust temperature spread, not from vibration.' }, { id: 'turb', name: 'Turbines', at: [.7, .34], txt: 'Creep, thermal fatigue and coating loss. Exhaust gas temperature margin is the classic health indicator.' },
    { id: 'inter', name: 'Inter-shaft bearing', at: [.62, .5], txt: 'Sits between two turning shafts, so no sensor can touch it. The signal reaches the casing weak and mixed. What counts is the speed difference.' }, { id: 'gear', name: 'Accessory gearbox', at: [.4, .85], txt: 'Many small, fast gears. Mesh tones crowd the spectrum; order analysis against N2 separates them.' }];
  define('engine', host => {
    const L = build(host, { id: 'engine', controls: [{ id: 'part', type: 'select', label: 'Part', value: 'inter', options: AE.map(p => [p.id, p.name]) }, { id: 'n1', label: 'Low-pressure shaft', min: 1000, max: 5000, step: 100, value: 3000, unit: 'rpm' }, { id: 'n2', label: 'High-pressure shaft', min: 1200, max: 6000, step: 100, value: 4200, unit: 'rpm' }] });
    const m = L.canvas(w => Math.max(250, Math.min(420, w * .74)), 'Cutaway of a twin-shaft turbofan'), p = L.canvas(400, 'Frequencies of a dual-rotor engine'); L.layout(m, p); pick(L, m, AE, 'engine'); let a1 = 0, a2 = 0;
    const flow = Array.from({ length: 90 }, (_, i) => ({ s: noise(i + 1) + .5, r: noise(i * 3 + 7) + .5, by: i % 3 }));
    L.draw = (t, dt) => {
      const v = L.v, g = L.begin(m), W = g.w, H = g.h, x = a => a * W, cy = H * .455, R = H * .35, hot = id => v.part === id; a1 += dt * v.n1 / 1500; a2 += dt * v.n2 / 1500; g.strokeStyle = LINE; g.lineWidth = 1.6;
      const core = u => u < .2 ? .52 : u < .47 ? .52 - (u - .2) * .75 : u < .6 ? .34 : .34 + (u - .6) * .85, hubr = u => u < .2 ? .16 : u < .47 ? .16 + (u - .2) * .3 : u < .6 ? .22 : .22 - (u - .6) * .1;
      const curve = (f, s) => { g.beginPath(); for (let u = .2; u <= .84; u += .02) g.lineTo(x(u), cy + s * R * f(u)); g.stroke(); };
      for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x(.06), cy + s * R * 1.05); g.quadraticCurveTo(x(.04), cy + s * R * 1.14, x(.1), cy + s * R * 1.19); g.quadraticCurveTo(x(.4), cy + s * R * 1.28, x(.72), cy + s * R * .98); g.lineTo(x(.72), cy + s * R * .93); g.quadraticCurveTo(x(.4), cy + s * R * 1.1, x(.06), cy + s * R * 1.05); g.fillStyle = '#ffffff22'; g.fill(); g.stroke(); curve(core, s); }
      g.beginPath(); g.moveTo(x(.09), cy); g.quadraticCurveTo(x(.1), cy - R * .19, x(.17), cy - R * .19); g.lineTo(x(.17), cy + R * .19); g.quadraticCurveTo(x(.1), cy + R * .19, x(.09), cy); g.fillStyle = '#e9ebff'; g.fill();
      flow.forEach(q => { const u = (q.s + t * (.1 + .04 * q.r) * v.n1 / 3000) % 1, side = q.r > .5 ? 1 : -1, z = Math.abs(q.r - .5) * 2; let px = .05 + u * .93, py; if (q.by) py = Math.min(1.02, .62 + .4 * z) * (px > .72 ? 1 - (px - .72) * .8 : 1); else py = px < .2 ? .2 + .3 * z : hubr(Math.min(px, .84)) + (core(Math.min(px, .84)) - hubr(Math.min(px, .84))) * z; const heat = !q.by && px > .5; g.fillStyle = heat ? '#ffd0bd' : '#ffffffaa'; g.fillRect(x(px), cy + side * py * R, heat ? 9 : 7, 1.8); });
      const row = (u, rIn, rOut, w, an, fill, n) => { for (const s of [-1, 1]) { const ya = cy + s * R * rIn, yb = cy + s * R * rOut; g.fillStyle = fill; g.fillRect(x(u), Math.min(ya, yb), x(w), Math.abs(yb - ya)); g.strokeStyle = '#20268a'; g.lineWidth = 1; for (let k = 0; k < n; k++) { const q = ((k + an * 3) % n) / n, yy = ya + (yb - ya) * (.5 - .5 * Math.cos(q * Math.PI)); g.beginPath(); g.moveTo(x(u), yy); g.lineTo(x(u + w), yy); g.stroke(); } g.strokeStyle = LINE; } };
      const lp = '#c9cdfa', hp = '#8f97ee'; g.fillStyle = lp; g.fillRect(x(.15), cy - R * .045, x(.68), R * .09); g.fillStyle = hp; for (const s of [-1, 1]) g.fillRect(x(.32), cy + s * R * .13 - R * .025, x(.34), R * .05);
      row(.165, .19, 1.0, .026, a1, hot('fan') ? HOT : '#e9ebff', 9); [.225, .255, .285].forEach(u => row(u, hubr(u), core(u) - .02, .014, a1, hot('comp') ? HOT : lp, 5)); [.33, .357, .384, .411, .438].forEach(u => row(u, hubr(u), core(u) - .02, .013, a2, hot('comp') ? HOT : hp, 4));
      for (const s of [-1, 1]) { g.beginPath(); g.roundRect(x(.485), cy + s * R * .285 - R * .055, x(.1), R * .11, 6); g.fillStyle = hot('comb') ? HOT : '#ffb89f'; g.fill(); }
      [.615, .645].forEach(u => row(u, hubr(u) - .02, core(u) - .02, .015, a2, hot('turb') ? HOT : hp, 5)); [.7, .735, .77, .805].forEach(u => row(u, hubr(u) - .02, core(u) - .02, .015, a1, hot('turb') ? HOT : lp, 6));
      for (const s of [-1, 1]) { g.beginPath(); g.arc(x(.6), cy + s * R * .083, Math.max(4, R * .035), 0, TAU); g.fillStyle = hot('inter') ? HOT : '#fff'; g.fill(); }
      g.beginPath(); g.roundRect(x(.33), cy + R * 1.26, x(.16), R * .2, 5); g.fillStyle = hot('gear') ? HOT : DEEP; g.fill(); g.strokeStyle = LINE; g.stroke(); g.beginPath(); g.moveTo(x(.41), cy + R * 1.26); g.lineTo(x(.41), cy + R * .4); g.stroke();
      const by = { fan: [.178, -.72], comp: [.355, -.56], comb: [.535, -.5], turb: [.735, -.62], inter: [.6, .32], gear: [.41, 1.36] }; AE.forEach((q, i) => badge(g, x(by[q.id][0]), cy + by[q.id][1] * R, hot(q.id), i));
      const f1 = v.n1 / 60, f2 = v.n2 / 60, df = Math.abs(f2 - f1), n = 15, gm = 7.5 / 47.5, bo = n / 2 * (1 - gm) * df, bi = n / 2 * (1 + gm) * df, q = L.begin(p), top = Math.max(300, bi * 1.5, f2 * 2.4); const it = [{ x: f1, n: 'N1', c: 'c1' }, { x: f2, n: 'N2', c: 'c2' }, { x: df, n: 'N2 − N1', c: 'c3' }, { x: 2 * f1, n: '2×N1', c: 'c1', a: .35 }, { x: 2 * f2, n: '2×N2', c: 'c2', a: .3 }];
      const N = 900, xs = Float64Array.from({ length: N }, (_, i) => i * top / N), pk = (c, a, w) => xs.map(z => a * Math.exp(-(((z - c) / w) ** 2))), sum = new Float64Array(N); const push = (c, a) => pk(c, a, top / 420).forEach((z, i) => sum[i] += z); push(f1, hot('fan') ? 1 : .6); push(f2, .7); push(2 * f1, .16); push(2 * f2, .2); if (hot('inter')) { push(bo, .28); push(bi, .34); push(bi + f2, .12); push(bi - f2, .12); } const rr = D.rng(4); for (let i = 0; i < N; i++) sum[i] += .02 + .018 * rr();
      const marks = [{ x: f1, label: 'N1', color: color('c1') }, { x: f2, label: 'N2', color: color('c2') }]; if (hot('inter')) marks.push({ x: df, label: 'N2−N1', color: color('muted') }, { x: bo, label: 'outer race', color: color('fault') }, { x: bi, label: 'inner race', color: color('fault') });
      plot(q, { x: 0, y: 0, w: q.w, h: 396, xs, ys: sum, xlim: [0, top], ylim: [0, 1.35], title: 'Where to look in the casing vibration (sketch)', xlabel: 'Frequency (Hz)', marks, yticks: 0, tip: a => a.toFixed(0) + ' Hz' });
      const pt = AE.find(z => z.id === v.part); L.tell(`<b>${pt.name}.</b> ${pt.txt}` + (hot('inter') ? ` Here N2 − N1 = ${df.toFixed(0)} Hz, so the races give ${bo.toFixed(0)} Hz and ${bi.toFixed(0)} Hz.` : ''));
    };
  });

  /* ---------- rotor ---------- */
  define('rotor', host => {
    const L = build(host, { id: 'rotor', controls: [{ id: 'fault', type: 'seg', label: 'Condition', value: 'unbalance', options: [['none', 'Healthy'], ['unbalance', 'Unbalance'], ['misalign', 'Misalignment'], ['loose', 'Looseness'], ['rub', 'Rub']] }, { id: 'rpm', label: 'Speed', min: 600, max: 3600, step: 60, value: 1500, unit: 'rpm' }, { id: 'size', label: 'Severity', min: .2, max: 1.4, step: .1, value: 1, fmt: v => v.toFixed(1) }] });
    const m = L.canvas(w => Math.max(260, Math.min(400, w * .8)), 'Shaft with a disk and its orbit'), p = L.canvas(400, 'Rotor vibration and spectrum'); L.layout(m, p);
    const pos = (u, v) => { const c = (k, a, ph) => a * Math.cos(TAU * k * u + (ph || 0)), s = (k, a, ph) => a * Math.sin(TAU * k * u + (ph || 0)), z = v.size; switch (v.fault) { case 'none': return [c(1, .14), s(1, .12)]; case 'unbalance': return [c(1, .8 * z), s(1, .68 * z)]; case 'misalign': return [c(1, .42 * z) + c(2, .4 * z, .5), s(1, .3 * z) + s(2, .3 * z, 1)]; case 'loose': return [c(1, .4 * z) + c(2, .24 * z, 1) + c(3, .16 * z, 2) + c(.5, .24 * z), s(1, .35 * z) + s(2, .3 * z) + s(3, .14 * z) + s(.5, .3 * z, .5)]; default: { const x = c(1, .75 * z) + c(1 / 3, .2 * z), y = s(1, .7 * z) + s(1 / 3, .22 * z); return [x > .5 ? .5 + (x - .5) * .15 : x, y]; } } };
    L.draw = t => {
      const v = L.v, g = L.begin(m), W = g.w, H = g.h, u = t * .4, [dx, dy] = pos(u, v), cy = H * .33, amp = H * .055, bend = q => dy * amp * Math.sin(Math.PI * Math.max(0, Math.min(1, (q - .2) / .5))); g.strokeStyle = LINE; g.lineWidth = 1.6;
      g.fillStyle = DEEP; g.fillRect(W * .02, cy - H * .1, W * .1, H * .2); g.strokeRect(W * .02, cy - H * .1, W * .1, H * .2); const off = v.fault === 'misalign' ? H * .018 * v.size : 0; g.fillStyle = '#c9cdfa'; g.fillRect(W * .12, cy - H * .018 + off, W * .04, H * .036); g.fillStyle = v.fault === 'misalign' ? HOT : '#e9ebff'; g.fillRect(W * .155, cy - H * .05 + off, W * .015, H * .1); g.fillRect(W * .173, cy - H * .05, W * .015, H * .1);
      g.beginPath(); for (let q = .188; q <= .8; q += .01) g.lineTo(W * q, cy + bend(q)); g.strokeStyle = '#c9cdfa'; g.lineWidth = H * .034; g.stroke(); g.strokeStyle = LINE; g.lineWidth = 1.6;
      for (const q of [.24, .72]) { const lo = v.fault === 'loose' && q > .5, jump = lo ? Math.max(0, -dy) * amp * .5 : 0; g.fillStyle = lo ? HOT : DEEP; g.fillRect(W * q - W * .02, cy - H * .055 - jump, W * .04, H * .11); g.strokeRect(W * q - W * .02, cy - H * .055 - jump, W * .04, H * .11); g.beginPath(); g.moveTo(W * q, cy + H * .055 - jump); g.lineTo(W * q, cy + H * .15 - jump); g.moveTo(W * (q - .05), cy + H * .15 - jump); g.lineTo(W * (q + .05), cy + H * .15 - jump); g.stroke(); }
      const yb = cy + bend(.48), dh = H * .22; g.fillStyle = '#e9ebff'; g.fillRect(W * .455, yb - dh, W * .05, dh * 2); g.strokeStyle = '#2a31a6'; for (let k = 0; k < 6; k++) { const q = ((u + k / 6) % 1), yy = yb - dh * Math.cos(q * Math.PI); g.beginPath(); g.moveTo(W * .455, yy); g.lineTo(W * .505, yy); g.stroke(); } if (v.fault === 'unbalance') { const yy = yb + dh * .82 * Math.sin(TAU * u); if (Math.cos(TAU * u) > -.2) { g.fillStyle = HOT; g.beginPath(); g.arc(W * .48, yy, 4 + 4 * v.size, 0, TAU); g.fill(); } } if (v.fault === 'rub') { g.fillStyle = HOT; g.fillRect(W * .44, cy - dh - H * .055, W * .08, H * .03); }
      const ox = W * .5, oy = H * .79, or = H * .15; g.strokeStyle = '#8f97ee80'; g.lineWidth = 1; g.beginPath(); g.moveTo(ox - or * 1.3, oy); g.lineTo(ox + or * 1.3, oy); g.moveTo(ox, oy - or * 1.15); g.lineTo(ox, oy + or * 1.15); g.stroke(); const turns = v.fault === 'loose' ? 2 : v.fault === 'rub' ? 3 : 1; g.strokeStyle = v.fault === 'none' ? '#fff' : HOT; g.lineWidth = 2; g.beginPath(); for (let i = 0; i <= 240; i++) { const [a, b] = pos(u - turns * i / 240, v); g.lineTo(ox + a * or, oy + b * or); } g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(ox + dx * or, oy + dy * or, 5, 0, TAU); g.fill(); g.fillStyle = LINE; g.textAlign = 'left'; g.fillText('Shaft orbit', W * .5 + or * 1.4, oy + 5);
      const fs = 4096, N = 8192, fr = v.rpm / 60, q = L.begin(p); if (L._k !== JSON.stringify(v)) { L._k = JSON.stringify(v); const r = D.rng(2); L._x = Float64Array.from({ length: N }, (_, i) => pos(fr * i / fs, v)[0] + .05 * r.n()); L._s = undefined; L._p = D.spectrum(L._x, fs); }
      plot(q, { x: 0, y: 0, w: q.w, h: 160, ys: L._x.subarray(0, Math.round(6 / fr * fs)), xlim: [0, 6], ylim: [-2, 2], yticks: 2, title: 'Horizontal displacement', xlabel: 'Shaft turns' }); plot(q, { x: 0, y: 168, w: q.w, h: 230, xs: Array.from(L._p.f, f => f / fr), ys: L._p.a, xlim: [0, 5], ylim: [0, 1.3], title: 'Order spectrum', xlabel: 'Multiples of shaft speed', snap: true, marks: [1, 2, 3].map(k => ({ x: k, label: k + '×', color: color('muted') })), tip: (a, b) => a.toFixed(2) + '×' });
      L.tell({ none: 'A small circle and a small 1× peak. No real rotor is perfect.', unbalance: '<b>Unbalance.</b> The heavy spot pulls once per turn: a clean 1× peak that grows with speed squared, and an almost round orbit.', misalign: '<b>Misalignment.</b> The coupling bends twice per turn, so 2× grows, and the orbit bends into a banana or figure of eight.', loose: '<b>Looseness.</b> The foot lifts and drops. The motion is clipped, which creates many harmonics and often a half order.', rub: '<b>Rub.</b> The disk touches the casing, the orbit is cut on one side and fractional orders such as ⅓× appear.' }[v.fault]);
    };
  });
})();
