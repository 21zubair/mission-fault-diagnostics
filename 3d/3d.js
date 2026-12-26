import { THREE } from './parts.js';
import { MODELS } from './models.js';
import { SIGNALS } from './kin.js';
import { setup, guide } from './hands.js';
const $ = i => document.getElementById(i), view = $('view'), stage = $('stage'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches, clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- light ---------- */
let gl;
try { gl = new THREE.WebGLRenderer({ canvas: view, antialias: true, alpha: true }); } catch { $('title').textContent = '3D is not available'; $('lead').textContent = 'This browser has 3D graphics switched off. Try Chrome or Edge.'; throw new Error('no WebGL'); }
gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.12;
const scene = new THREE.Scene(), eye = new THREE.PerspectiveCamera(28, 1, .1, 200), rig = new THREE.Group(); scene.add(rig);
{ // a bright room with soft light panels, so the metal has something to reflect
  const room = new THREE.Scene(), box = (c, i, w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide })); m.position.set(x, y, z); room.add(m); };
  box('#aab8cf', .75, 30, 20, 30, 0, 0, 0); box('#fff', 7, 9, .2, 9, 0, 9, 2); box('#fff', 4, .2, 8, 7, -14, 2, 4); box('#ffe9cf', 3, .2, 7, 5, 14, 3, 6); box('#fff', 3, 8, 4, .2, 2, 4, 14); box('#55637f', .6, 28, .2, 28, 0, -9.5, 0);
  const p = new THREE.PMREMGenerator(gl); scene.environment = p.fromScene(room, .03).texture; p.dispose(); scene.environmentIntensity = .85;
}
const sun = new THREE.DirectionalLight('#fff', 1.5); sun.position.set(-4, 7, 8); scene.add(sun);
const halo = new THREE.Mesh(new THREE.RingGeometry(.82, 1, 48), new THREE.MeshBasicMaterial({ color: '#e2331f', transparent: true, depthTest: false, side: THREE.DoubleSide, toneMapped: false })); halo.renderOrder = 9; halo.visible = false; scene.add(halo);

/* ---------- one model at a time ---------- */
const made = {}; let M = null, fault = 'none', time = 0, open = 0, openTo = 0, spin = false, hover = null, chosen = null, zoomTo = 1, zoomNow = 1, velocity = [0, 0], busy = false, face = null, pace = 1, meshes = [];
const homeOf = m => new THREE.Quaternion().setFromEuler(new THREE.Euler(m.home[0], m.home[1], 0));
function load(id) {
  if (!MODELS[id]) id = 'bearing';
  if (M) rig.remove(M.root);
  M = made[id] ||= build(MODELS[id]());
  rig.add(M.root); rig.quaternion.copy(homeOf(M)); meshes = M.meshes; time = 0; zoomTo = zoomNow = 1; velocity = [0, 0]; hover = chosen = null; face = null;
  document.querySelectorAll('#models a').forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + id));
  { const a = document.querySelector('#models [aria-current]'), n = $('models'); n.scrollLeft = a.offsetLeft - n.offsetLeft - 20; }
  document.title = `${M.title} in 3D | Mission Fault Diagnostics`; $('title').textContent = M.title; $('lead').textContent = M.lead;
  $('faults').hidden = !M.faults.length; $('faults').querySelectorAll('label').forEach(l => l.remove());
  $('faults').append(...M.faults.map(([k, t]) => { const l = document.createElement('label'), i = document.createElement('input'); i.type = 'radio'; i.name = 'fault'; i.value = k; i.checked = k === 'none'; i.onchange = () => setFault(k); l.append(i, t); if (k !== 'none') l.append(document.createElement('i')); return l; }));
  $('pick').replaceChildren(new Option('Choose a part', ''), ...M.parts.filter(p => !p.ghost).map(p => new Option(p.name, p.id)));
  $('page').textContent = `Read the lesson: ${{ bearing: 'rolling bearings', gears: 'gear pairs', planetary: 'planetary gearboxes', turbine: 'wind turbines' }[id]}`; $('page').href = '../#' + M.page;
  setOpen(false, true); setFault('none'); paint(); paceText();
}
function build(m) {
  m.root = new THREE.Group(); m.meshes = [];
  for (const p of m.parts) {
    m.root.add(p.holder); p.mats = [];
    p.obj.traverse(o => { if (!o.isMesh) return; o.userData.part = p; if (!p.ghost) m.meshes.push(o); if (o.material.emissiveIntensity !== .35 && !p.ghost) { o.material = p.mats.find(x => x.from === o.material)?.mat || (() => { const c = o.material.clone(); p.mats.push({ from: o.material, mat: c }); return c; })(); } });
  }
  // a faint copy of each fault shines through the metal, so it can be found from any side
  const ghost = new THREE.MeshBasicMaterial({ color: '#e2331f', transparent: true, opacity: .32, depthTest: false, side: THREE.DoubleSide, toneMapped: false }), faults = [];
  m.root.traverse(o => { if (o.isMesh && o.material.emissiveIntensity === .35) faults.push(o); }); for (const o of faults) { const g = new THREE.Mesh(o.geometry, ghost); g.renderOrder = 8; g.raycast = () => { }; o.add(g); }
  return m;
}
function setFault(f) {
  fault = f; M.set(f); const r = $('faults').querySelector(`[value=${f}]`); if (r) r.checked = true;
  const s = M.say[f], S = SIGNALS[M.kind], rate = S && S.rate(M.kin, f);
  $('say').textContent = !S ? 'Each step of the gearbox trades torque for speed. The bars use a scale where each line is ten times faster.' : typeof s === 'function' ? s(rate ? (rate[0] < 20 ? rate[0].toFixed(1) : Math.round(rate[0])) : '') : s;
  startSignal(); paint();
}

/* ---------- names and highlight ---------- */
const BLUE = new THREE.Color('#1c7fe0'), NONE = new THREE.Color(0);
function paint() {
  const on = hover || chosen;
  for (const p of M.parts) for (const { mat } of p.mats || []) { mat.emissive = p === on ? BLUE : NONE; mat.emissiveIntensity = p === on ? .55 : 1; }
  $('name').textContent = on ? on.name : 'Point at a part'; $('does').textContent = on ? on.does : 'Its name, its job and how it fails appear here.';
  $('facts').replaceChildren(...(on ? [on.rpm && ['Speed', on.rpm], ['How it fails', on.fails, 'f'], ['What you see', on.shows]] : [['Turns at', M.turn]]).filter(Boolean).flatMap(([a, b, c]) => { const t = document.createElement('dt'), d = document.createElement('dd'); t.textContent = a; d.textContent = b; if (c) t.className = c; return [t, d]; }));
  const o = on && on.open; $('open').hidden = !o; if (o) { $('open').textContent = o[1]; $('open').href = '#' + o[0]; }
  $('pick').value = chosen ? chosen.id : '';
}
const ray = new THREE.Raycaster(), at = new THREE.Vector2();
function partAt(x, y) { at.set(x * 2 - 1, 1 - y * 2); ray.setFromCamera(at, eye); const h = ray.intersectObjects(meshes, false).find(h => shown(h.object)); return h ? h.object.userData.part : null; }
const shown = o => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
function setHover(p) { if (p !== hover) { hover = p; paint(); } }
function choose(p) { chosen = p; paint(); }
function setOpen(v, now) { openTo = v ? 1 : 0; if (now) open = openTo; $('split').setAttribute('aria-pressed', !!v); $('split').textContent = v ? 'Put together' : 'Take apart'; }
function setSpin(v) { spin = v; $('spin').setAttribute('aria-pressed', v); }

/* ---------- signals: worked out from the same clock as the model ---------- */
const DSP = self.DSP, css = n => getComputedStyle(document.body).getPropertyValue(n), wave = $('wave'), spec = $('spec'); let S = null, buf, head = 0, spectrum = null, ink = {};
function ctx(c) { const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio, 2), w = Math.round(r.width * d), h = Math.round(r.height * d); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const x = c.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, r.width, r.height); x.font = '14px Barlow,sans-serif'; return [x, r.width, r.height]; }
const solve = n => { const e = document.createElement('i'); e.style.color = `var(${n})`; document.body.append(e); const c = getComputedStyle(e).color; e.remove(); return c; };
function inks() { for (const k of ['ink', 'muted', 'line', 'fault', 'c1', 'accent', 'tint']) ink[k] = solve('--' + k); }
function startSignal() {
  S = SIGNALS[M.kind] || null; const k = M.kin;
  $('cap1').textContent = S ? 'Vibration as the model moves' : 'How fast each shaft turns'; $('cap2').textContent = S ? (S.band ? 'Envelope spectrum' : 'Spectrum') : ''; spec.parentElement.hidden = !S; wave.parentElement.style.gridColumn = S ? '' : '1/-1';
  if (!S) return;
  const n = Math.round(S.win * S.fs); buf = new Float32Array(n); head = Math.floor(time * S.fs); for (let i = 0; i < n; i++) buf[(head - i % n + n * 1e4) % n] = S.at(k, fault, head - i);
  const x = Float64Array.from({ length: S.n }, (_, i) => S.at(k, fault, i + 5000));
  let y = x; if (S.band) y = DSP.envelope(DSP.bandpass(x, S.fs, ...S.band));
  const q = DSP.spectrum(y, S.fs), m = Math.ceil(S.top / q.f[1]); spectrum = { a: q.a.subarray(0, m), df: q.f[1], rate: S.rate(k, fault) };
  let p = 0; for (let i = S.band ? 6 : 0; i < m; i++) p = Math.max(p, spectrum.a[i]); spectrum.max = Math.max(p * 1.12, S.band ? .05 : .5);
}
function drawWave(t) {
  const [c, w, h] = ctx(wave);
  if (!S) return bars(c, w, h);
  const n = buf.length, now = Math.floor(t * S.fs); if (now - head > n) head = now - n; while (head < now) { head++; buf[head % n] = S.at(M.kin, fault, head); }
  const mid = h / 2, g = h / 2 / 1.65, step = n / w, hit = M.kin.hits[fault], X = q => w - (t - q) / S.win * w;
  c.strokeStyle = ink.line; c.beginPath(); c.moveTo(0, mid); c.lineTo(w, mid); c.stroke();
  if (hit) { c.strokeStyle = ink.fault; c.lineWidth = 2; c.beginPath(); for (let k = Math.floor(hit.phase(t)); ; k--) { const q = (k - hit.phase(0)) / hit.rate; if (t - q > S.win) break; c.moveTo(X(q), h - 9); c.lineTo(X(q), h); } c.stroke(); }
  c.strokeStyle = ink.c1; c.lineWidth = 1.2; c.beginPath();
  for (let x = 0; x < w; x++) { let lo = 9, hi = -9; const a = Math.floor(head - n + 1 + x * step), b = Math.max(a + 1, Math.floor(head - n + 1 + (x + 1) * step)); for (let i = a; i <= b && i <= head; i++) { const v = buf[((i % n) + n) % n]; if (v < lo) lo = v; if (v > hi) hi = v; } if (hi < lo) continue; c.moveTo(x, clamp(mid - hi * g, 1, h - 1)); c.lineTo(x, clamp(mid - lo * g + .6, 1, h - 1)); }
  c.stroke();
}
function drawSpec() {
  if (!S) return; const [c, w, h] = ctx(spec), b = h - 20, { a, df, rate, max } = spectrum, X = f => f / S.top * w;
  if (rate) { c.strokeStyle = ink.fault; c.lineWidth = 1.5; c.setLineDash([4, 4]); c.beginPath(); for (let k = 1; k * rate[0] < S.top && k < 7; k++) { if (M.kind === 'gears' && fault !== 'pitting') break; c.moveTo(X(k * rate[0]), 19); c.lineTo(X(k * rate[0]), b); } c.stroke(); c.setLineDash([]); }
  c.strokeStyle = ink.c1; c.lineWidth = 1.6; c.beginPath(); for (let i = 0; i < a.length; i++) { const x = X(i * df), y = b - Math.min(1, a[i] / max * (S.band && i < 6 ? 0 : 1)) * (b - 4); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  c.strokeStyle = ink.muted; c.lineWidth = 1; c.beginPath(); c.moveTo(0, b); c.lineTo(w, b); c.stroke();
  c.fillStyle = ink.muted; c.textBaseline = 'bottom'; const s = S.top / 4; for (let i = 0; i <= 4; i++) { c.textAlign = i ? i === 4 ? 'right' : 'center' : 'left'; c.fillText(i === 4 ? `${S.top} Hz` : i * s, X(i * s), h); }
  if (rate) { c.fillStyle = ink.fault; c.textBaseline = 'top'; c.font = '600 15px Barlow,sans-serif'; c.textAlign = 'right'; c.fillText(M.kind === 'gears' && fault !== 'pitting' ? `sidebands ${rate[0]} Hz apart` : `${rate[1]} ${rate[0] < 20 ? rate[0].toFixed(1) : Math.round(rate[0])} Hz`, w, 0); }
}
function bars(c, w, h) {
  const L = Math.min(230, w * .56), top = Math.log10(3000), rh = h / 4, X = f => L + (w - L - 88) * Math.log10(f * 60) / top; c.textBaseline = 'middle';
  c.strokeStyle = ink.line; c.lineWidth = 1; c.beginPath(); for (const v of [1, 10, 100, 1000]) { c.moveTo(X(v / 60), 0); c.lineTo(X(v / 60), h); } c.stroke();
  M.speeds.forEach(([t, f], i) => { const y = (i + .5) * rh; c.fillStyle = ink.ink; c.textAlign = 'left'; c.fillText(t, 0, y); c.fillStyle = ink.accent; c.beginPath(); c.roundRect(L, y - rh * .32, X(f) - L, rh * .64, [0, 6, 6, 0]); c.fill(); c.fillStyle = ink.ink; c.fillText(`${f * 60 < 100 ? Math.round(f * 60) : Math.round(f * 6) * 10} rpm`, X(f) + 8, y); });
}

/* ---------- movement ---------- */
const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1), q = new THREE.Quaternion(), tmp = new THREE.Vector3(), box = new THREE.Box3();
const turn = (a, b, c = 0) => { face = null; rig.quaternion.premultiply(q.setFromAxisAngle(Y, a)).premultiply(q.setFromAxisAngle(X, b)).premultiply(q.setFromAxisAngle(Z, c)).normalize(); };
const zoom = f => { zoomTo = clamp(zoomTo * f, .55, 4.5); };
const paceText = () => { const s = M.slow / pace; $('slow').textContent = pace ? `${s < 10 ? s.toFixed(s < 3 ? 1 : 0) : Math.round(s)} times slower than real` : 'stopped'; };
$('speed').oninput = e => { const v = +e.target.value; pace = v <= -2 ? 0 : 2 ** v; paceText(); };
let last = performance.now(), W = 1, H = 1, dirty = true;
function size() { const r = stage.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height); gl.setSize(W, H, false); dirty = true; }
new ResizeObserver(size).observe(stage); size(); inks(); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', inks); new MutationObserver(() => { inks(); drawn = null; }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); addEventListener('resize', () => dirty = true);
function step(dt) {
  time += dt * pace / M.slow; if (time > 600) time = 0;
  if (face) { calm ? rig.quaternion.copy(face) : rig.quaternion.slerp(face, Math.min(1, dt * 5)); if (rig.quaternion.angleTo(face) < .01) face = null; } else if (spin && !hover && !busy) turn(dt * .25, 0);
  if (!busy && (velocity[0] || velocity[1])) { turn(velocity[0] * dt, velocity[1] * dt); velocity = velocity.map(v => Math.abs(v) < .02 ? 0 : v * Math.exp(-3.4 * dt)); }
  zoomNow += (zoomTo - zoomNow) * Math.min(1, dt * 10); open = calm ? openTo : open + (openTo - open) * Math.min(1, dt * 5);
  M.update(time); for (const p of M.parts) p.holder.position.copy(p.explode).multiplyScalar(open);
  if (M.glass) M.glass.opacity = .2 * (1 - open);
  // keep the whole model in view, also when it is taken apart
  const small = W < 700, wide = M.r + (M.wide - M.r) * open, tan = Math.tan(eye.fov * Math.PI / 360), asp = W / H, up = small ? 1.45 : 1.25;
  const dist = Math.max((M.long ? M.r * .62 : wide * (1 - .12 * open)) * up / tan, wide * (small ? 1.02 : 1.12) / (tan * asp)); eye.aspect = asp; eye.position.z = dist / zoomNow; eye.far = dist * 6; 
  M.root.position.copy(M.mid ||= new THREE.Vector3()).lerp(M.midOpen ||= centre(M), open);
  eye.setViewOffset(W, H, 0, small ? H * .03 : -H * .015, W, H); eye.updateProjectionMatrix();
  const m = M.marks[fault], hit = M.kin.hits && M.kin.hits[fault]; halo.visible = !!(m && hit);
  if (halo.visible) { const ph = hit.phase(time), since = (ph - Math.floor(ph)) / hit.rate * M.slow / Math.max(pace, .05); rig.updateMatrixWorld(true); m.getWorldPosition(halo.position); halo.quaternion.copy(eye.quaternion); const u = Math.min(1, since / .45), k = M.r * (.05 + .17 * u); halo.scale.setScalar(k); halo.material.opacity = (1 - u) ** 1.5; }
}
function centre(m) { const v = new THREE.Vector3(); const l = m.parts.filter(p => !p.ghost), lo = l[0].explode.clone(), hi = lo.clone(); for (const p of l) { lo.min(p.explode); hi.max(p.explode); } return v.addVectors(lo, hi).multiplyScalar(-.5).setY(0); }
function frame(now) { const dt = Math.min((now - last) / 1000, .1); last = now; if (!document.hidden) { step(dt); gl.render(scene, eye); drawWave(time); if (dirty || drawn !== spectrum) { drawSpec(); drawn = spectrum; dirty = false; } } requestAnimationFrame(frame); }
let drawn = null;

/* ---------- mouse, touch and keys ---------- */
const touch = new Map(); let moved = 0, spread = 0; const local = e => { const r = view.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
view.addEventListener('pointerdown', e => { view.setPointerCapture(e.pointerId); touch.set(e.pointerId, [e.clientX, e.clientY]); if (touch.size === 1) moved = 0; spread = 0; busy = true; velocity = [0, 0]; view.classList.add('drag'); });
view.addEventListener('pointermove', e => { const p = touch.get(e.pointerId); if (!p) { if (e.pointerType === 'mouse') setHover(partAt(...local(e))); return; }
  const dx = e.clientX - p[0], dy = e.clientY - p[1]; touch.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy);
  if (touch.size === 2) { const [a, b] = [...touch.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (spread) zoom(g / spread); spread = g; } else { turn(dx * .008, dy * .008); velocity = [dx * .16, dy * .16]; } });
const lift = e => { if (!touch.delete(e.pointerId)) return; spread = 0; if (!touch.size) { busy = false; view.classList.remove('drag'); if (moved < 6 && e.type === 'pointerup') choose(partAt(...local(e))); } };
view.addEventListener('pointerup', lift); view.addEventListener('pointercancel', lift); view.addEventListener('pointerleave', () => { if (!touch.size) setHover(null); });
view.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-e.deltaY * .0012)); }, { passive: false });
view.addEventListener('keydown', e => { const k = { ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, -.12], ArrowDown: [0, .12] }[e.key]; if (k) { e.preventDefault(); turn(...k); } if (e.key === '+' || e.key === '=') zoom(1.12); if (e.key === '-') zoom(.89); });
$('split').onclick = () => setOpen(!openTo); $('spin').onclick = () => setSpin(!spin);
$('reset').onclick = () => { face = homeOf(M); zoomTo = 1; velocity = [0, 0]; setSpin(false); setOpen(false); choose(null); $('speed').value = 0; pace = 1; paceText(); };
$('pick').onchange = e => choose(M.parts.find(p => p.id === e.target.value) || null);

/* ---------- hands ---------- */
const reachX = v => clamp((v - .12) / .76, 0, 1), reachY = v => clamp((v - .1) / .7, 0, 1); let swing = 0;
const say = (t, bad) => { $('note').textContent = t; $('note').classList.toggle('bad', !!bad); };
const hands = setup({ video: $('video'), feed: $('feed'), say, idle: () => { busy = false; },
  show(s) { const b = $('start'); b.hidden = s === 'on'; b.disabled = s === 'ask' || s === 'load'; b.textContent = { ask: 'Choose Allow for the camera', load: 'Loading, about 20 MB' }[s] || 'Use my hands'; $('seen').hidden = s !== 'on'; $('guide').hidden = s !== 'on'; if (s === 'on') setSpin(false); },
  on: { rotate(dx, dy) { turn(dx * 6.5, dy * 5); velocity = [dx * 40, dy * 30]; }, zoom, roll: a => { if (Math.abs(a) < .5) turn(0, 0, -a); }, open: v => setOpen(v),
    aim(x, y) { const c = $('cursor'); if (x === null) { if (!c.hidden) { c.hidden = true; if (hover) { chosen = hover; hover = null; paint(); } } return; } x = reachX(x); y = reachY(y); c.hidden = false; c.style.left = x * 100 + '%'; c.style.top = y * 100 + '%'; if (performance.now() - swing > 45) { swing = performance.now(); setHover(partAt(x, y)); } },
    mode(t) { if ($('mode').textContent !== t) $('mode').textContent = t; busy = t === 'Turning' || t === 'Zooming' || t === 'Pointing'; } } });
$('guide').innerHTML = guide; $('start').onclick = hands.start; $('stop').onclick = () => { hands.stop(); say('Camera off.'); };

addEventListener('hashchange', () => load(location.hash.slice(1)));
if (calm) { pace = 0; $('speed').value = -2; }
load(location.hash.slice(1)); requestAnimationFrame(frame);
self.test3d = { hands, set: (o) => { if ('fault' in o) setFault(o.fault); if ('open' in o) setOpen(o.open, true); if ('time' in o) time = o.time; if ('pace' in o) pace = o.pace; if (o.zoom) zoomTo = o.zoom; if (o.turn) turn(...o.turn); }, state: () => ({ id: M.id, fault, open, openTo, zoomTo, time, hover: hover?.id, chosen: chosen?.id, q: rig.quaternion.toArray(), tris: gl.info.render.triangles, mode: $('mode').textContent }) };
