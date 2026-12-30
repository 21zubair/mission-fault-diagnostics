// Draws one wireframe machine, names its parts and lets you turn, open and pick it. Used by the hangar, the home page and the machine pages.
import { THREE, Machine } from './kit.js';
import { smooth, studio, metal, holo, floor } from './concept.js';
import * as A from './air.js';
import * as B from './sea-land-energy.js';
import * as H from './more.js';
import * as C from './industry-home.js';
import * as E from './plants.js';
import * as P from './components.js';
import { units } from './units.js';
import { Glow } from './glow.js';
import { posts } from './operator.js';
export const MODELS = { ...A.models, ...B.models, ...C.models, ...H.models, ...E.models };
for (const k in P.components) MODELS['part-' + k] = P.components[k];     // close-ups of single components
for (const k in posts) MODELS['part-' + k] = posts[k];                  // people at their controls
for (const k in units) MODELS['part-' + k] = units[k];                   // complete assemblies from single pieces
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1), Q = new THREE.Quaternion(), HOME = new THREE.Quaternion().setFromEuler(new THREE.Euler(.36, .62, 0));
const SIDE = new THREE.Quaternion().setFromEuler(new THREE.Euler(.34, .3, 0));
const NS = 'http://www.w3.org/2000/svg';

export class Viewer {
  /* opt: labels 'all' | 'parts' | '', name(item) → text, on(item) when the marked item changes, pick(item) on click, wheel: zoom with the wheel,
     fly: move to a chosen item, spot(id) when a fault mark is chosen */
  constructor(stage, opt = {}) {
    this.stage = stage; this.opt = opt; this.labels = opt.labels ?? 'all'; this.mode = opt.mode || Viewer.kept() || 'xray'; this.open = this.openTo = 0; this.zoomTo = this.zoomNow = 1; this.spin = !calm && opt.spin !== false; this.speed = calm ? 0 : 1; this.v = [0, 0]; this.touch = new Map(); this.q = HOME.clone(); this.face = null; this.busy = false; this.goal = new THREE.Vector3(); this.now = new THREE.Vector3(); this.near = null; this.spotOn = null; this.spotList = []; this.hd = opt.hd ? Math.min(3, Math.max(2, devicePixelRatio || 1)) : Math.min(devicePixelRatio, 2); this.rate = 1; this.lean = [0, 0]; this.leanTo = [0, 0];
    const c = this.canvas = document.createElement('canvas'); c.className = 'wv'; c.tabIndex = 0; stage.prepend(c);
    this.gl = new THREE.WebGLRenderer({ canvas: c, antialias: true, alpha: true, preserveDrawingBuffer: !!opt.keep }); this.gl.setPixelRatio(this.hd); if (opt.hd) this.glow = new Glow(this.gl);
    this.scene = new THREE.Scene(); this.eye = new THREE.PerspectiveCamera(28, 1, .1, 500); this.rig = new THREE.Group(); this.sky = new THREE.HemisphereLight('#fff', '#889', 2.2); this.scene.add(this.rig, this.sky); const l = this.sun = new THREE.DirectionalLight('#fff', 2.4); l.position.set(-3, 6, 7); this.scene.add(l);
    this.tags = document.createElement('div'); this.tags.className = 'wv-tags'; this.lines = document.createElementNS(NS, 'svg'); this.lines.setAttribute('aria-hidden', 'true'); this.tags.append(this.lines); stage.append(this.tags);
    this.size = this.size.bind(this); new ResizeObserver(this.size).observe(stage); new IntersectionObserver(e => { this.seen = e[e.length - 1].isIntersecting; if (this.seen) this.kick(); }).observe(stage);
    new MutationObserver(() => this.theme()).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-tone'] }); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => this.theme());
    this.pointer(); this.size(); this.theme();
  }
  static kept() { try { const v = localStorage.getItem('mfd-draw'); return ['xray', 'blue', 'solid', 'real', 'holo'].includes(v) ? v : null; } catch (e) { return null; } }
  theme() { const e = document.createElement('i'); this.stage.append(e); const get = v => { e.style.color = ''; e.style.color = v; return new THREE.Color(getComputedStyle(e).color.replace(/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+).*$/, (_, r, g, b) => `rgb(${[r, g, b].map(v => Math.round(v * 255)).join(',')})`)); }; this.col = { line: get('var(--w-line,var(--muted))'), part: get('var(--w-part,var(--accent))'), hot: get('var(--w-hot,#ff8a1f)'), bg: get('var(--w-bg,var(--bg))') }; this.col.key = this.col.bg.getHexString() + this.col.part.getHexString(); e.remove(); this.paint(); this.kick(); }
  load(id) {
    if (this.m) { this.rig.remove(this.m.root); this.m.root.traverse(o => { o.userData.grid?.dispose(); o.userData.grid?.userData.smooth?.dispose(); o.geometry?.dispose(); }); this.m.items.forEach(i => { i.line.dispose(); i.fill.dispose(); i.real?.m.dispose(); i.holo?.dispose(); }); }
    const m = this.m = new Machine(); MODELS[id](m); this.id = id; this.hover = this.chosen = null; this.open = this.openTo = 0; this.zoomTo = 1; this.zoomNow = .82; this.v = [0, 0]; this.q.copy(id.slice(5) in units ? SIDE : HOME); this.face = null; this.goal.set(0, 0, 0); this.now.set(0, 0, 0); this.near = this.spotOn = null; this.movers = []; m.root.traverse(o => { if (o.userData.move) { this.movers.push(o); o.userData.move(o, 0); } });
    m.root.updateMatrixWorld(true); const box = new THREE.Box3().setFromObject(m.root), mid = box.getCenter(new THREE.Vector3()); this.half = box.getSize(new THREE.Vector3()).multiplyScalar(.5); this.mid = mid; m.root.position.copy(mid).negate(); this.spins = [];
    for (const i of m.items.values()) {
      i.line = new THREE.LineBasicMaterial({ transparent: true }); i.fill = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 1.5 }); i.anchor = null;
      for (const h of i.objs) { const b = new THREE.Box3().setFromObject(h), c = b.getCenter(new THREE.Vector3()); h.userData.out = c.clone().sub(mid); h.userData.home = h.position.clone(); if (!i.anchor || c.z > i.anchor.z + 1e-3) { i.anchor = c.clone(); i.lead = h; } h.traverse(o => { if (o.isMesh) o.material = i.fill; else if (o.isLineSegments) o.material = i.line; if (o.userData.spin) this.spins.push(o); }); }
    }
    this.unit = id.startsWith('part-') && id.slice(5) in units; if (this.unit) this.spread();
    if (id.startsWith('part-') && !this.unit) { let k = 0; const v = new THREE.Vector3(), B = m.items.size, d = new THREE.Vector3(); for (const i of m.items.values()) { const t = (k++ + .5) / B * 2 * Math.PI; d.set(Math.cos(t) / this.half.x, Math.sin(t) / this.half.y, .7 / this.half.z); let best = -1e9; for (const h of i.objs) h.traverse(o => { if (!o.isMesh) return; const p = o.geometry.attributes.position; for (let j = 0; j < p.count; j += 1 + (p.count >> 8)) { v.fromBufferAttribute(p, j).applyMatrix4(o.matrixWorld); const q = v.dot(d); if (q > best) { best = q; i.anchor.copy(v); i.lead = h; } } }); } }
    this.spotList = (m.spots || []).map((s, k) => { const i = m.items.get(s.key), h = new THREE.Group(), g = new THREE.Group(), o = new THREE.Object3D(), t = s.t; g.position.set(...(t?.o || [0, 0, 0])); if (t) { g.userData.spin = [t.a, t.w]; this.spins.push(g); } o.position.set(...s.p); g.add(o); h.add(g); m.root.add(h); const w = new THREE.Vector3(...s.p).add(g.position), c = new THREE.Vector3(); let near = i.objs[0], best = 1e9; for (const q of i.objs) { new THREE.Box3().setFromObject(q).clampPoint(w, c); const d = c.distanceTo(w); if (d < best - 1e-4) { best = d; near = q; } } return { id: s.id, n: k + 1, i, h, o, near }; });
    this.rig.add(m.root); if (!this.ground) { this.ground = floor(); this.rig.add(this.ground); } this.ground.position.y = -this.half.y * 1.12; this.ground.scale.setScalar(Math.hypot(this.half.x, this.half.z) * 1.5); this.ground.material.uniforms.el.value.set(this.half.x / Math.hypot(this.half.x, this.half.z) * .75, this.half.z / Math.hypot(this.half.x, this.half.z) * .75); this.makeTags(); this.paint(); this.time = 0; this.kick();
  }
  /* an assembly comes apart along its shafts: pieces of one shaft line up behind each other, covers go up */
  spread() {
    const L = [], lanes = new Map(), v = new THREE.Vector3(); for (const i of this.m.items.values()) for (const h of i.objs) { const b = new THREE.Box3().setFromObject(h), c = b.getCenter(new THREE.Vector3()), s = b.getSize(v).x; L.push({ i, h, c, s }); }
    for (const q of L) { const k = `${Math.round(q.c.y / .35)}/${Math.round(q.c.z / .35)}`; (lanes.get(k) || lanes.set(k, []).get(k)).push(q); }
    for (const l of lanes.values()) { l.sort((a, b) => a.c.x - b.c.x || a.i.key.localeCompare(b.i.key)); const gap = .05 * this.half.x, need = l.reduce((n, q) => n + q.s + gap, 0), room = Math.min(need, this.half.x * 5.2), f = room / need; let x = this.mid.x - room / 2 + (l.reduce((n, q) => n + q.c.x - this.mid.x, 0) / l.length); for (const q of l) { const to = l.length > 1 ? x + (q.s + gap) * f / 2 : q.c.x + (q.c.x - this.mid.x) * .8; x += (q.s + gap) * f; q.h.userData.out = new THREE.Vector3(to - q.c.x, (q.i.ghost ? this.half.y * 1.5 : 0) + (q.c.y - this.mid.y) * 1.3, (q.c.z - this.mid.z) * 1.3).divideScalar(1.25); } }
  }
  items() { return [...this.m.items.values()]; }
  find(key) { return this.m.items.get(key) || null; }
  paint() {
    if (!this.m) return; const on = this.hover || this.chosen, x = this.mode === 'xray', s = this.mode === 'solid', real = this.mode === 'real', ho = this.mode === 'holo', fancy = real || ho, dark = this.col.bg.getHSL({}).l < .4;
    if (real && this.envFor !== this.col.key) { this.envFor = this.col.key; this.env?.dispose(); this.env = studio(this.gl, dark, this.col.part); } this.scene.environment = real ? this.env : null; this.scene.environmentIntensity = dark ? .85 : 1; this.sky.intensity = real ? .12 : 2.2; this.sun.intensity = real ? (dark ? .7 : 1.3) : 2.4; this.gl.toneMapping = real ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping; this.gl.toneMappingExposure = dark ? 1.1 : 1; if (this.ground) { this.ground.visible = fancy; const u = this.ground.material.uniforms; u.c.value.copy(this.col.part); u.sh.value = real ? (dark ? .75 : .38) : 0; }
    for (const i of this.items()) {
      const p = i.kind === 'part', hot = i === on, away = this.near && i !== this.near, wear = this.wear?.(i), c = hot ? this.col.hot : wear > .02 ? this.col.part.clone().lerp(this.col.hot, Math.min(1, wear * 1.7)) : p || wear != null ? this.col.part : this.col.line; i.line.color.copy(c); i.line.opacity = hot ? 1 : (p ? (x ? .8 : .9) : x ? .3 : .75) * (on && !hot ? .45 : 1); if (this.glow && this.hd > 1.4 && !hot) i.line.opacity = Math.min(1, i.line.opacity * 1.3); i.line.blending = THREE.NormalBlending;
      i.fill.color.copy(s ? c.clone().lerp(this.col.bg, hot ? .1 : .35) : this.col.bg); if (s) i.line.opacity *= .55; i.fill.emissive = s ? new THREE.Color(0) : this.col.bg; if (!s) i.fill.color.set(0);
      if (real) { const r = i.real ||= metal(i), m = r.m, g = dark ? .16 + .12 * r.shade : .55 + .22 * r.shade; r.person ? m.color.set(dark ? '#8fa0b4' : '#5b7390') : r.glass ? m.color.setRGB(.02, .05, .07) : r.part ? m.color.copy(this.col.part).lerp(new THREE.Color('#c9ced6'), .45) : m.color.setRGB(g * .96, g, g * 1.05); m.emissive.copy(c); m.emissiveIntensity = hot ? .55 : r.part ? (dark ? .1 : .02) : 0; i.line.opacity = hot ? .9 : p ? .1 : on ? .03 : .07; i.line.color.copy(hot ? this.col.hot : dark ? this.col.line : this.col.bg.clone().multiplyScalar(.25)); }
      if (ho) { const h = i.holo ||= holo(); h.uniforms.c.value.copy(c); h.uniforms.k.value = hot ? 1.7 : (p ? 1.4 : 1.25) * (on ? .5 : 1); i.line.opacity = hot ? .9 : (p ? .5 : .2) * (on ? .6 : 1); }
      if (i.ghost && !hot) i.line.opacity *= x && !this.unit ? 1 : .35; if (away) i.line.opacity *= fancy ? .5 : this.spotList.length ? .3 : .16; for (const h of i.objs) h.traverse(o => { if (o.isMesh) { o.visible = !x && !away && !i.ghost; const g = o.userData.grid ||= o.geometry; o.geometry = fancy ? smooth(g) : g; o.material = real ? i.real.m : ho ? i.holo : i.fill; } o.renderOrder = hot ? 2 : p ? 1 : 0; });
    }
    this.tags.querySelectorAll('button:not(.wv-spot)').forEach(b => b.classList.toggle('on', !!on && b.dataset.k === on.key)); this.lines.querySelectorAll('path').forEach(b => b.classList.toggle('on', !!on && b.dataset.k === on.key)); this.kick();
  }
  mark(i, chosen) { if (chosen) this.chosen = i; else if (this.hover === i) return; else this.hover = i; this.paint(); this.opt.on?.(this.hover || this.chosen, chosen); }
  setMode(v) { this.mode = v; this.paint(); }
  setOpen(v) { this.openTo = v ? 1 : 0; if (v && this.unit && !this.film) this.face = new THREE.Quaternion().setFromEuler(new THREE.Euler(.42, .32, 0)); this.kick(); }
  setLabels(v) { this.labels = v; this.makeTags(); this.paint(); }
  /* fly to one item, or back to the whole machine */
  goTo(i) { this.spotOn = null; this.near = i; if (!i) { this.goal.set(0, 0, 0); this.zoomTo = 1; } else { this.place(); this.m.root.updateMatrixWorld(true); const b = this.boxOf(i.lead), c = b.getCenter(new THREE.Vector3()), r = Math.max(.02, b.getSize(new THREE.Vector3()).length() / 2); this.goal.copy(c); this.zoomTo = clamp(.6 * this.half.length() / r, 1, 40); } this.markSpots(); this.paint(); }
  boxOf(o) { const b = new THREE.Box3(), v = new THREE.Vector3(), M = new THREE.Matrix4().copy(this.m.root.matrixWorld).invert(), N = new THREE.Matrix4(); o.traverse(q => { if (!q.isMesh) return; const p = (q.userData.grid || q.geometry).attributes.position; N.multiplyMatrices(M, q.matrixWorld); for (let k = 0; k < p.count; k += 1 + (p.count >> 9)) b.expandByPoint(v.fromBufferAttribute(p, k).applyMatrix4(N)); }); return b.isEmpty() ? b.set(this.mid, this.mid) : b.translate(v.copy(this.mid).negate()); }
  spot(id) {
    const s = this.spotList.find(q => q.id === id); if (!s) return; this.spotOn = s; this.near = s.i; this.chosen = s.i; this.hover = null; this.place(); this.m.root.updateMatrixWorld(true); const p = this.m.root.worldToLocal(s.o.getWorldPosition(new THREE.Vector3())).sub(this.mid); this.goal.copy(p); this.zoomTo = 2.5;
    const R = this.half, d = new THREE.Vector3(p.x / R.x, p.y / R.y, p.z / Math.max(R.z, .3 * R.length())), l = d.length() || 1; d.divideScalar(l); const back = p.z < -.45 * R.z && Math.abs(p.z) > .3 * Math.hypot(p.x, p.y), yaw = back ? Math.PI - .5 * (Math.sign(p.x) || 1) : clamp(-Math.atan2(d.x, Math.max(.35, d.z)), -.75, .75) + .25, pit = clamp(Math.asin(clamp(d.y, -1, 1)), -.75, .85) * .8 + .12; this.face = new THREE.Quaternion().setFromAxisAngle(X, pit).multiply(new THREE.Quaternion().setFromAxisAngle(Y, yaw)); this.v = [0, 0]; this.markSpots(); this.paint();
  }
  markSpots() { for (const s of this.spotList) if (s.b) { s.b.classList.toggle('on', s === this.spotOn); s.b.setAttribute('aria-pressed', s === this.spotOn); s.b.hidden = !!s.off || (!!this.near && s.i !== this.near) || (!!this.spotOn && s !== this.spotOn); } this.kick(); }
  /* positions of pieces that turn, move or stand apart */
  place() { for (const o of this.spins) { const [a, w] = o.userData.spin; o.rotation[a] = w * this.time; } for (const o of this.movers) o.userData.move(o, this.time); for (const i of this.items()) for (const h of i.objs) { const u = h.userData; h.position.copy(u.home).addScaledVector(u.out, this.open * (i.kind === 'part' ? 1.25 : .7)); if (i.kind === 'part' && !this.id.startsWith('part-')) h.position.y -= this.open * this.half.length() * .28; } for (const s of this.spotList) s.h.position.copy(s.near.position).sub(s.near.userData.home); }
  /* one camera setting of the film: turn to the side (yaw, pitch), distance, drift */
  shot(yaw, pitch, zoom, drift = .1) { this.face = new THREE.Quaternion().setFromEuler(new THREE.Euler(pitch, yaw, 0)); if (zoom) this.zoomTo = zoom; this.film = drift; this.kick(); }
  reset() { this.near = this.spotOn = null; this.goal.set(0, 0, 0); this.markSpots(); this.face = HOME; this.zoomTo = 1; this.v = [0, 0]; this.setOpen(false); this.kick(); }
  turn(a, b, c = 0) { this.face = null; this.q.premultiply(Q.setFromAxisAngle(Y, a)).premultiply(Q.setFromAxisAngle(X, b)).premultiply(Q.setFromAxisAngle(Z, c)).normalize(); this.kick(); }
  zoom(f) { this.zoomTo = clamp(this.zoomTo * f, .5, 60); this.kick(); }

  /* ---------- names beside the machine ---------- */
  makeTags() {
    this.tags.querySelectorAll('button:not(.wv-spot)').forEach(b => b.remove()); this.lines.replaceChildren(); this.tagList = []; this.tags.querySelectorAll('.wv-spot').forEach(b => b.remove()); for (const s of this.spotList) { const b = s.b = document.createElement('button'); b.type = 'button'; b.className = 'wv-spot'; b.textContent = s.n; const t = this.opt.spotName?.(s.id); if (t) { b.title = t; b.setAttribute('aria-label', `Fault ${s.n}: ${t}`); const c = document.createElement('span'); c.textContent = t; b.append(c); } b.addEventListener('click', () => { this.opt.spot?.(this.spotOn === s ? null : s.id); }); this.tags.append(b); } this.markSpots(); if (!this.labels) return;
    for (const i of this.items()) { if (i.kind !== 'part' && this.labels !== 'all') continue; const b = document.createElement('button'), p = document.createElementNS(NS, 'path'); b.type = 'button'; b.dataset.k = p.dataset.k = i.key; b.className = i.kind; b.textContent = this.opt.name ? this.opt.name(i) : i.id; b.addEventListener('pointerenter', () => this.mark(i)); b.addEventListener('pointerleave', () => this.mark(null)); b.addEventListener('click', () => this.choose(i)); if (i.kind === 'part') p.classList.add('part'); this.tags.append(b); this.lines.append(p); this.tagList.push({ i, b, p }); }
    this.tagList.forEach(t => { t.w = t.b.offsetWidth; });
  }
  placeTags() {
    const { W, H } = this, P = new THREE.Vector3(); for (const s of this.spotList) { if (s.b.hidden) continue; s.o.getWorldPosition(P); const back = P.z < -.05 * this.half.length(); P.project(this.eye); s.b.style.transform = `translate(${((P.x + 1) / 2 * W).toFixed(1)}px,${((1 - P.y) / 2 * H).toFixed(1)}px)`; s.b.classList.toggle('back', back && !this.spotOn); }
    if (!this.tagList?.length) return; for (const t of this.tagList) { const h = !!this.spotOn || (!!this.near && t.i !== this.near) || (this.unit && t.i !== (this.hover || this.chosen)); if (t.b.hidden !== h) { t.b.hidden = h; t.p.style.display = h ? 'none' : ''; } }
    const gap = 27, top = this.opt.top || 14, low = H - (this.opt.bottom || 14), side = [[], []];
    const seen = this.tagList.filter(t => !t.b.hidden); for (const t of seen) { P.copy(t.i.anchor).add(t.i.lead.position).sub(t.i.lead.userData.home).add(this.m.root.position).applyQuaternion(this.q).project(this.eye); t.x = (P.x + 1) / 2 * W; t.y = (1 - P.y) / 2 * H; }
    const s = [...seen].sort((a, b) => a.x - b.x), n = Math.ceil(s.length / 2); s.forEach((t, k) => side[k < n ? 0 : 1].push(t));
    side.forEach((l, r) => { l.sort((a, b) => a.y - b.y); let y = top; l.forEach(t => { t.ty = Math.max(y, t.y); y = t.ty + gap; }); y = low; [...l].reverse().forEach(t => { t.ty = Math.min(t.ty, y); y = t.ty - gap; }); y = top + 0; l.forEach(t => { if (t.ty < y) t.ty = y; y = t.ty + gap; });
      l.forEach(t => { t.sy = t.sy === undefined || Math.abs(t.sy - t.ty) > 200 ? t.ty : t.sy + (t.ty - t.sy) * .25; const ex = r ? W - 14 - t.w : 14 + t.w, bx = r ? W - 14 - t.w : 14; t.b.style.transform = `translate(${bx.toFixed(1)}px,${(t.sy - 13).toFixed(1)}px)`; t.p.setAttribute('d', `M${ex + (r ? -4 : 4)} ${t.sy.toFixed(1)}H${ex + (r ? -18 : 18)}L${t.x.toFixed(1)} ${t.y.toFixed(1)}m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0`); }); });
  }

  /* ---------- drawing ---------- */
  size() { const r = this.stage.getBoundingClientRect(); this.W = Math.max(1, r.width); this.H = Math.max(1, r.height); this.gl.setSize(this.W, this.H, false); this.lines.setAttribute('width', this.W); this.lines.setAttribute('height', this.H); this.kick(); }
  kick() { if (!this.raf && this.m) this.raf = requestAnimationFrame(t => this.frame(t)); }
  frame(now) {
    this.raf = 0; if (!this.stage.isConnected) { this.gl.dispose(); this.gl.forceContextLoss(); return; } const dt = Math.min((now - (this.last || now)) / 1000, .1); this.last = now; if (!this.spotOn) this.time += dt * this.speed * this.rate; let again = this.speed > 0 && !this.spotOn;
    if (this.face) { calm ? this.q.copy(this.face) : this.q.slerp(this.face, Math.min(1, dt * 5 * (this.ease || 1))); if (this.q.angleTo(this.face) < .01) this.face = null; again = true; } else if (this.spin && !this.hover && !this.busy && !this.near) { this.q.premultiply(Q.setFromAxisAngle(Y, dt * .22)); again = true; }
    if (!this.busy && (this.v[0] || this.v[1])) { this.q.premultiply(Q.setFromAxisAngle(Y, this.v[0] * dt)).premultiply(Q.setFromAxisAngle(X, this.v[1] * dt)).normalize(); this.v = this.v.map(v => Math.abs(v) < .02 ? 0 : v * Math.exp(-3.4 * dt)); again = true; }
    const d = this.openTo - this.open; if (Math.abs(d) > .001) { this.open = calm ? this.openTo : this.open + d * Math.min(1, dt * 5 * (this.ease || 1)); again = true; } else this.open = this.openTo;
    if (Math.abs(this.zoomTo - this.zoomNow) > .001) { this.zoomNow += (this.zoomTo - this.zoomNow) * (calm ? 1 : Math.min(1, dt * 7 * (this.ease || 1))); again = true; }
    if (this.now.distanceTo(this.goal) > 1e-4) { this.now.lerp(this.goal, calm ? 1 : Math.min(1, dt * 6 * (this.ease || 1))); again = true; } if (this.film && !this.busy) { this.q.premultiply(Q.setFromAxisAngle(Y, dt * this.film)); again = true; } this.place(); this.m.root.position.copy(this.mid).add(this.now).negate();
    for (const k of [0, 1]) if (Math.abs(this.leanTo[k] - this.lean[k]) > 1e-3) { this.lean[k] += (this.leanTo[k] - this.lean[k]) * Math.min(1, dt * 9); again = true; } this.rig.quaternion.copy(this.q); if (this.lean[0] || this.lean[1]) this.rig.quaternion.premultiply(Q.setFromAxisAngle(Y, this.lean[0])).premultiply(Q.setFromAxisAngle(X, this.lean[1])); if (this.over?.any) again = true; const asp = this.W / this.H, tan = Math.tan(this.eye.fov * Math.PI / 360), R = this.half, small = this.W < 560, wide = Math.hypot(R.x, R.z) * (1 + (this.unit ? 1.5 : .75) * this.open), tall = (R.y + .38 * Math.hypot(R.x, R.z)) * (1 + .8 * this.open), part = this.id.startsWith('part-'), pad = this.unit ? 1 - .12 * this.open : part && !small ? 1.22 : this.opt.pad || (small ? 1.12 : this.labels ? 1.06 : 1.04), dist = Math.max(wide * pad / (tan * asp), tall * (this.unit ? 1.08 : part && !small ? 1.34 : 1.12) / tan) + Math.hypot(R.x, R.z) * .22;
    this.eye.aspect = asp; this.eye.position.z = dist * (this.opt.away || 1) / this.zoomNow; this.eye.near = dist / 200 / Math.max(1, this.zoomNow); this.eye.far = dist * 8; this.eye.setViewOffset(this.W, this.H, 0, (part && !small ? 14 : 0) + (this.opt.shift || 0), this.W, this.H); this.eye.updateProjectionMatrix(); this.eye.updateMatrixWorld();
    if (this.mode === 'holo') for (const i of this.items()) if (i.holo) i.holo.uniforms.t.value = this.time; const show = () => { this.gl.render(this.scene, this.eye); if (this.over?.any) this.over.render(this.gl, now / 1000, this.col); }, dark = this.col.bg.getHSL({}).l < .4; if (this.glow && this.hd > 1 && dark && (this.mode === 'holo' || this.mode === 'xray' || this.mode === 'blue')) { this.glow.size(Math.floor(this.W * this.hd), Math.floor(this.H * this.hd)); this.glow.render(show, this.mode === 'holo' ? .55 : .3, this.mode === 'holo' ? .72 : 0); } else show(); if (this.glow && again) this.pace(now); this.placeTags(); if (this.seen !== false && !document.hidden && again) this.kick(); else this.last = 0;
  }
  /* keeps the movement smooth: when frames take too long, the picture is drawn with fewer points */
  pace(now) { const d = now - (this.p0 || now); this.p0 = now; if (d > 400 || d <= 0) { this.slow = 0; return; } this.slow = (this.slow || 0) + (d > 42 ? 1 : -.5); this.slow = Math.max(0, this.slow); if (this.slow > 24 && this.hd > 1) { this.slow = 0; this.hd = Math.max(1, this.hd * .75); this.gl.setPixelRatio(this.hd); this.size(); } }
  at(x, y) { const ray = this.ray ||= new THREE.Raycaster(), p = new THREE.Vector2(x * 2 - 1, 1 - y * 2); ray.setFromCamera(p, this.eye); const l = []; this.m.root.traverse(o => { if (o.isMesh) l.push(o); }); const h = ray.intersectObjects(l, false).map(h => h.object.userData.c); return h.find(c => c.kind === 'part' && !c.ghost && (this.mode === 'xray' || this.unit)) || (this.mode === 'xray' && h.find(c => c.kind === 'part')) || h[0] || null; }
  choose(i) { this.chosen = this.chosen === i ? null : i; if (this.opt.fly) this.goTo(this.chosen); this.paint(); this.opt.on?.(this.chosen, true); this.opt.pick?.(this.chosen); }
  pointer() {
    const v = this.canvas, T = this.touch; let moved = 0, spread = 0; const local = e => { const r = v.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
    v.addEventListener('pointerdown', e => { v.setPointerCapture(e.pointerId); T.set(e.pointerId, [e.clientX, e.clientY]); if (T.size === 1) moved = 0; spread = 0; this.busy = true; this.v = [0, 0]; v.classList.add('drag'); });
    v.addEventListener('pointermove', e => { const p = T.get(e.pointerId); if (!p) { if (e.pointerType === 'mouse' && this.m) this.mark(this.at(...local(e))); return; } const dx = e.clientX - p[0], dy = e.clientY - p[1]; T.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy); if (T.size === 2) { const [a, b] = [...T.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]); if (spread) this.zoom(g / spread); spread = g; } else { this.turn(dx * .008, this.opt.flat ? 0 : dy * .008); this.v = [dx * .16, this.opt.flat ? 0 : dy * .16]; } });
    const up = e => { if (!T.delete(e.pointerId)) return; spread = 0; if (!T.size) { this.busy = false; v.classList.remove('drag'); if (moved < 6 && e.type === 'pointerup') { const i = this.at(...local(e)); if (i !== this.chosen) this.choose(i); } this.kick(); } };
    v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up); v.addEventListener('pointerleave', () => { if (!T.size) this.mark(null); });
    if (this.opt.wheel) v.addEventListener('wheel', e => { e.preventDefault(); this.zoom(Math.exp(-e.deltaY * .0012)); }, { passive: false });
    v.addEventListener('keydown', e => { const k = { ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, -.12], ArrowDown: [0, .12] }[e.key]; if (k) { e.preventDefault(); this.turn(...k); } if (e.key === '+' || e.key === '=') this.zoom(1.12); if (e.key === '-') this.zoom(.89); });
  }
}
