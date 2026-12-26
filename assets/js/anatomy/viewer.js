/* The 3D stage: camera, labels, exploded view, fault close-ups, and the three graphs of each fault. */
import { T } from './surface.js';
import { MODELS } from './models.js';
import { OrbitControls } from '../../vendor/three/OrbitControls.js';
import { RoomEnvironment } from '../../vendor/three/RoomEnvironment.js';
const LEVEL = { early: .3, mid: .65, late: 1 }, { el, build, plot, heat, color } = Lab, esc = s => App.esc(s);
let gl, env, old; // one WebGL context is shared by all pages
function renderer() { if (gl) return gl; gl = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); gl.toneMapping = T.NeutralToneMapping; gl.toneMappingExposure = 1.08; gl.shadowMap.enabled = true; gl.shadowMap.type = T.PCFSoftShadowMap; const p = new T.PMREMGenerator(gl); env = p.fromScene(new RoomEnvironment(), .03).texture; return gl; }

export const stageKit = () => ({ r: renderer(), env });
export async function mount(host, C) {
  const r = renderer(); if (old) old.traverse(o => { o.geometry?.dispose(); }); const scene = old = new T.Scene(), cam = new T.PerspectiveCamera(30, 1, .05, 200), M = MODELS[C.id](); scene.environment = env; scene.environmentIntensity = .95; scene.add(M.root);
  const sun = new T.DirectionalLight(0xfff4e2, 2.3), fill = new T.DirectionalLight(0xcfe2ff, .7); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; fill.position.set(-6, 2, 5); const floor = new T.Mesh(new T.PlaneGeometry(80, 80), new T.ShadowMaterial({ opacity: .16 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(sun, sun.target, fill, floor);
  host.textContent = '';
  const L = build(host, { id: 'ana', controls: [{ id: 'ex', label: 'Take apart', min: 0, max: 100, step: 1, value: 0, unit: '%' }, ...(M.cut ? [{ id: 'cut', type: 'seg', label: 'Housing', value: M.openFirst ? 'open' : 'full', options: [['full', 'Closed'], ['open', 'Cut open']] }] : []), { id: 'k', type: 'seg', label: 'Damage', value: 'mid', options: [['early', 'Early'], ['mid', 'Developed'], ['late', 'Severe']] }] });
  const stage = el('div', { class: 'stage' }), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), tags = el('div', { class: 'tags' }), hint = el('p', { class: 'hint', text: 'Drag to turn' }), badge = el('i', { class: 'badge', hidden: '' }), zoom = el('div', { class: 'zoom' }, el('button', { type: 'button', 'aria-label': 'Zoom in', text: '+', onclick: () => dolly(.8) }), el('button', { type: 'button', 'aria-label': 'Zoom out', text: '−', onclick: () => dolly(1.25) }));
  r.domElement.setAttribute('role', 'img'); r.domElement.setAttribute('aria-label', '3D model: ' + C.name); stage.append(r.domElement, svg, badge, tags, zoom, hint); const nar = () => stage.clientWidth < 620;
  const ctl = new OrbitControls(cam, r.domElement); ctl.enableZoom = false; ctl.enablePan = false; ctl.enableDamping = false; r.domElement.style.touchAction = 'pan-y'; ctl.addEventListener('change', () => L.wake()); ctl.addEventListener('start', () => { fly = null; hint.hidden = true; });
  const st = { fault: null, part: null, close: false, angle: 0, ex: 0 }; let fly = null, act = null, undo = [];
  const look = el('button', { class: 'btn', type: 'button', onclick: () => { if (st.fault) st.close = !st.close; else st.part = null; frame(); } }); L.bar.insertBefore(look, L.bar.querySelector('.play'));
  const tree = el('div', { class: 'tree', role: 'group', 'aria-label': 'Choose a fault' }), text = el('div', { class: 'why' }), graphs = L.canvas(560, 'Time signal, spectrum and time-frequency map of the chosen fault'), low = el('div', { class: 'low' }, text, graphs), bs = [];
  const btn = (f, n) => { const b = el('button', { type: 'button', text: n, onclick: () => pick(f) }); bs.push([f, b]); return b; }; tree.append(el('div', { class: 'ok' }, btn(null, 'Healthy'))); C.groups.forEach(g => { const list = C.faults.filter(f => f.group === g.id); tree.append(el('div', {}, el('h3', { text: g.name }), ...list.map(f => btn(f, f.name)))); });
  host.append(stage, L.bar, tree, low); L.say.remove();

  /* ----- model state ----- */
  const label = {}; C.parts.forEach(p => { const b = el('button', { type: 'button', text: p.name, onclick: () => { pick(null, 1); st.part = st.part === p.id ? null : p.id; frame(); } }); tags.append(b); label[p.id] = b; });
  function clear() { undo.forEach(f => f()); undo = []; act = null; M.reset?.(); }
  function apply() { clear(); const f = st.fault; if (f) { const a = act = M.faults[f.id](LEVEL[L.v.k]); a.add.forEach(([g, o]) => { g.add(o); undo.push(() => { g.remove(o); o.traverse(x => x.geometry?.dispose()); }); }); (a.hide || []).forEach(o => { const v = o.visible; o.visible = false; undo.push(() => o.visible = v); }); const [g, m] = a.mark; g.add(m); undo.push(() => g.remove(m)); if (a.undo) undo.push(a.undo); } sig = null; }
  function visible() { const only = st.close && act ? [act.part, ...(act.keep || [])] : st.part ? [st.part] : null; for (const id in M.parts) M.parts[id].o.visible = !only || only.includes(id); if (st.part === 'root') M.parts.foil && (M.parts.foil.o.visible = true); if (act?.only) M.parts[act.part].o.children.forEach(c => c.visible = !st.close || c === act.only); else if (M.parts.bearings && C.id === 'motor') M.parts.bearings.o.children.forEach(c => c.visible = true); M.cut?.(st.close && act ? !!act.cut || (L.v.cut === 'open' && !act.noCut) : L.v.cut === 'open'); act?.hide?.forEach(o => o.visible = false); }
  function place() { const x = L.v.ex / 100, e = x * x * (3 - 2 * x); for (const id in M.parts) { const p = M.parts[id], b = p.base ??= p.o.position.clone(); p.o.position.set(b.x + p.ex[0] * e, b.y + p.ex[1] * e, b.z + p.ex[2] * e); } M.explode?.(e); }
  const box = new T.Box3(), sph = new T.Sphere(), q = new T.Vector3();
  function frame(now) { // decide what is shown, then fly there
    place(); visible(); if (st.close && act) st.angle = act.angle ?? st.angle; M.turn(st.angle); M.root.updateMatrixWorld(true); let to, d, dir; const as = Math.min(1, cam.aspect);
    if (st.close && act) { to = act.mark[1].getWorldPosition(new T.Vector3()); dir = new T.Vector3(...act.eye); d = act.d / Math.min(1, as * 1.15); } else { box.makeEmpty(); for (const id in M.parts) if (M.parts[id].o.visible) box.expandByObject(M.parts[id].o); if (box.isEmpty()) box.set(new T.Vector3(-1, -1, -1), new T.Vector3(1, 1, 1)); box.getBoundingSphere(sph); to = sph.center.clone(); dir = new T.Vector3(...M.eye); if (M.eyeEx) dir.normalize().lerp(new T.Vector3(...M.eyeEx).normalize(), Math.min(1, L.v.ex / 60)); d = sph.radius * (nar() ? .92 : .78) / Math.sin(15 * Math.PI / 180) / Math.min(1, as * (nar() ? 1 : .82)); }
    box.makeEmpty(); for (const id in M.parts) if (M.parts[id].o.visible) box.expandByObject(M.parts[id].o); box.getBoundingSphere(sph); floor.position.y = box.min.y - .02; floor.visible = !(st.close && act); const R = sph.radius * 1.05; sun.position.copy(sph.center).add(q.set(.55, 1, .62).normalize().multiplyScalar(R * 3)); sun.target.position.copy(sph.center); Object.assign(sun.shadow.camera, { left: -R, right: R, top: R, bottom: -R, near: .1, far: R * 6 }); sun.shadow.camera.updateProjectionMatrix();
    const end = to.clone().add(dir.normalize().multiplyScalar(d)); if (now || Lab.still) { cam.position.copy(end); ctl.target.copy(to); ctl.update(); fly = null; } else fly = { t: 0, a: cam.position.clone(), b: end, c: ctl.target.clone(), d: to }; ui(); L.wake();
  }
  function dolly(f) { fly = null; q.copy(cam.position).sub(ctl.target).multiplyScalar(f); cam.position.copy(ctl.target).add(q); ctl.update(); L.wake(); }
  function pick(f, quiet) { if (f !== st.fault) { st.fault = f; apply(); } st.part = null; st.close = !!f; if (!quiet) frame(); }
  function ui() { const f = st.fault, p = C.parts.find(x => x.id === st.part); bs.forEach(([x, b]) => b.setAttribute('aria-pressed', x === f && !p)); for (const id in label) label[id].setAttribute('aria-pressed', id === st.part); look.textContent = f ? st.close ? 'Show the whole assembly' : 'Look at the damage' : 'Show all parts'; look.hidden = !f && !p; const g = f && C.groups.find(x => x.id === f.group);
    text.innerHTML = f ? `<h3>${esc(f.name)}</h3><p>${esc(f.what)}</p><dl><dt>Cause</dt><dd>${esc(f.cause)}</dd><dt>How it grows</dt><dd>${esc(f.grows)}</dd><dt>How you find it</dt><dd>${esc(f.found)}</dd><dt>Group</dt><dd>${esc(g.name)}. ${esc(g.text)}</dd></dl>` : p ? `<h3>${esc(p.name)}</h3><p>${esc(p.text)}</p><dl><dt>Made of</dt><dd>${esc(p.made)}</dd><dt>Can suffer</dt><dd>${esc([...new Set(C.faults.filter(x => x.part === p.id).map(x => x.name.toLowerCase()))].join(', ') || 'faults here are rare')}</dd></dl>` : `<h3>${esc(C.name)}, healthy</h3><p>${esc(C.text)}</p><p>Choose a part on the model, or a fault from the list.</p>`; }
  L.onchange = id => { if (id === 'k') { if (st.fault) { apply(); frame(true); } } else if (id === 'ex' || id === 'cut') { if (id === 'ex' && L.v.ex > 0 && st.close) st.close = false; frame(id === 'ex' ? 'now' : 0); } };

  /* ----- graphs ----- */
  let sig = null; const B = C.signal, good = Sim.signal(B, null, 0);
  function draw2d() {
    const g = L.begin(graphs), f = st.fault, F = f ? f.sig : {}; if (!sig) { const s = f ? Sim.signal(B, F, LEVEL[L.v.k]) : good, e = !!F.env, res = F.imp?.res || F.hiss?.res || 60, sp = Sim.spectrum(s, e, res), sg = f ? Sim.spectrum(good, e, res) : null, lim = F.lim || B.lim, top = F.ymax || B.ymax, win = F.win || B.win, T1 = F.turns || B.turns, n = Math.min(s.x.length, Math.round(T1 * s.spr)), tf = DSP.stft(s.x.subarray(0, n), s.spr, win, Math.max(4, Math.round(n / 260))); let my = 0, mx = 0; for (let i = 0; i < n; i++) my = Math.max(my, Math.abs(s.x[i])); sp.f.forEach((v, i) => { if (v > (e ? .25 : .05) && v < lim) mx = Math.max(mx, sp.a[i], sg ? sg.a[i] : 0); }); sig = { s, sp, sg, lim, top, tf, T1, n, my, mx, win }; }
    const S = sig, hot = color(f ? 'fault' : 'c1'), W = g.w, show = F.show || B.show, m = Math.round(show * S.s.spr), xs = 'Shaft turns', gy = color('muted');
    plot(g, { x: 0, y: 0, w: W, h: 168, ys: S.s.x.subarray(0, m), color: hot, xlim: [0, show], ylim: [-S.my * 1.05, S.my * 1.05], yticks: 0, title: 'Time: vibration', xlabel: xs, left: 40, hover: false });
    plot(g, { x: 0, y: 178, w: W, h: 180, series: [{ xs: S.sp.f, ys: S.sp.a, color: hot }].concat(S.sg ? [{ xs: S.sg.f, ys: S.sg.a, color: gy }] : []), xlim: [0, S.lim], ylim: [0, S.mx * 1.5], yticks: 0, title: F.env ? 'Frequency: envelope spectrum' : 'Frequency: spectrum', xlabel: 'Multiples of shaft speed', left: 40, snap: true, tip: a => +a.toFixed(2) + '×', marks: (f ? F.marks || [] : B.marks).map(([x, t, h]) => ({ x, label: t, color: h === 0 ? gy : hot })) });
    const b = plot(g, { x: 0, y: 368, w: W, h: 190, ys: [], xlim: [0, S.T1], ylim: [0, S.top], yfmt: v => v > S.top * .94 ? '' : Lab.short(v), title: 'Time and frequency together', xlabel: xs, left: 40, hover: false }); heat(g, b, S.tf.cols, S.top, S.tf.df);
  }

  /* ----- one frame ----- */
  let W = 0, H = 0; const v = new T.Vector3();
  function overlay() {
    const all = !st.close && !st.part, pts = []; badge.hidden = !(act && !st.close); if (act && !st.close) { act.mark[1].getWorldPosition(v).project(cam); badge.style.transform = `translate(${(v.x + 1) / 2 * W}px,${(1 - v.y) / 2 * H}px)`; }
    C.parts.forEach(p => { const m = M.parts[p.id], b = label[p.id]; b.hidden = !(all || p.id === st.part); if (b.hidden) return; v.set(...m.at); m.o.localToWorld(v); if (p.id === 'root' && M.parts.foil) { v.set(...m.at); M.parts.foil.o.localToWorld(v); } v.project(cam); pts.push({ b, x: (v.x + 1) / 2 * W, y: (1 - v.y) / 2 * H }); });
    if (nar()) { svg.innerHTML = ''; tags.classList.add('flow'); pts.forEach(p => p.b.style.transform = ''); return; } tags.classList.remove('flow'); let s = ''; pts.sort((a, b) => a.x - b.x); const half = Math.ceil(pts.length / 2); [pts.slice(0, half), pts.slice(half)].forEach((L0, side) => { L0.sort((a, b) => a.y - b.y); let last = 8; const h = 40, room = H - 16; L0.forEach((p, i) => { p.ly = Math.max(last, Math.min(p.y - 17, room - (L0.length - i) * h)); last = p.ly + h; const w = p.b.offsetWidth, x = side ? W - w - 14 : 14; p.b.style.transform = `translate(${x}px,${p.ly}px)`; const ex = side ? x : x + w, my = p.ly + 17; s += `<path d="M${ex} ${my}L${(ex + p.x) / 2} ${my}L${p.x} ${p.y}"/><circle cx="${p.x}" cy="${p.y}" r="4"/>`; }); }); svg.innerHTML = s;
  }
  L.draw = (t, dt) => {
    const w = stage.clientWidth, h = Math.round(Math.min(600, Math.max(330, w * .6))); if (w !== W || h !== H) { W = w; H = h; stage.style.height = h + 'px'; r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); r.setSize(w, h); svg.setAttribute('viewBox', `0 0 ${w} ${h}`); cam.aspect = w / h; cam.updateProjectionMatrix(); frame(true); }
    const run = L.playing && (!(st.close && act) || act.move) && !(st.part) && L.v.ex < 5; if (run) { st.angle += dt * M.rate * (st.close ? 2.4 : 1.5); } if (run || L.playing) M.turn(st.angle);
    if (fly) { fly.t = Math.min(1, fly.t + (dt || .016) / .9); const e = fly.t * fly.t * (3 - 2 * fly.t); cam.position.lerpVectors(fly.a, fly.b, e); ctl.target.lerpVectors(fly.c, fly.d, e); ctl.update(); if (fly.t >= 1) fly = null; L.wake(); }
    r.render(scene, cam); overlay(); if (!sig || graphs._w !== graphs.clientWidth || graphs._t !== color('ink') || graphs._p !== graphs._q) { draw2d(); graphs._w = graphs.clientWidth; graphs._t = color('ink'); graphs._q = graphs._p; }
  };
  L.wake(); host._ana = { pick: id => pick(C.faults.find(f => f.id === id) || null), st, L, cam };
}
