// Two more ways to draw a machine: a concept model with metal, glass, light and a floor, and a hologram.
import { THREE } from './kit.js';
const { Vector3, Color } = THREE;

/* Smooth normals that keep edges sharper than about 38 degrees. The grids of kit.js have no normals of their own. */
const CREASE = Math.cos(38 * Math.PI / 180);
export function smooth(g) {
  if (g.userData.smooth) return g.userData.smooth; const p = g.attributes.position, ix = g.index, n = ix.count, pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), face = new Float32Array(n), at = new Map(), a = new Vector3(), b = new Vector3(), c = new Vector3(), fn = [];
  for (let i = 0; i < n; i += 3) { [a, b, c].forEach((v, k) => { const j = ix.getX(i + k); v.fromBufferAttribute(p, j); pos.set([v.x, v.y, v.z], (i + k) * 3); }); const m = b.clone().sub(a).cross(c.clone().sub(a)), l = m.length(); fn.push(l > 1e-12 ? m.divideScalar(l) : m.set(0, 0, 0)); face[i] = l; }
  const key = i => Math.round(pos[i * 3] * 2e3) + ',' + Math.round(pos[i * 3 + 1] * 2e3) + ',' + Math.round(pos[i * 3 + 2] * 2e3); for (let i = 0; i < n; i++) { const k = key(i), l = at.get(k); l ? l.push(i) : at.set(k, [i]); }
  for (const l of at.values()) for (const i of l) { const f = fn[Math.floor(i / 3)], s = a.set(0, 0, 0); for (const j of l) { const q = Math.floor(j / 3), d = f.dot(fn[q]); if (d > CREASE) s.addScaledVector(fn[q], face[q * 3]); else if (d < -.995) s.addScaledVector(fn[q], -face[q * 3]); } s.normalize(); if (!s.lengthSq()) s.copy(f); nor.set([s.x, s.y, s.z], i * 3); }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(pos, 3)); o.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); return g.userData.smooth = o;
}

/* A dark studio with long soft lamps, so that metal has something to reflect. */
export function studio(gl, dark, tint) {
  const s = new THREE.Scene(), box = (w, h, d, x, y, z, c, k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshBasicMaterial({ color: new Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); s.add(m); };
  const sky = new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { a: { value: new Color(dark ? '#1b232a' : '#dfe8f4') }, b: { value: new Color(dark ? '#040607' : '#8d9bb3') } }, vertexShader: 'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform vec3 a;uniform vec3 b;varying float h;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(-.4,.9,h)),1.);}' })); s.add(sky);
  box(12, .1, 2.2, 0, 9, 0, '#ffffff', dark ? 9 : 6); box(9, .1, 1.1, 0, 7.5, 6, '#ffffff', dark ? 6 : 4); box(.1, 5, 8, -10, 2, 2, '#dfeaff', dark ? 3.2 : 2.5); box(.1, 3, 6, 10, 1, -2, tint, dark ? 5 : 2); box(14, 2, .1, 0, 1, -11, tint, dark ? 1.6 : 1);
  const P = new THREE.PMREMGenerator(gl), t = P.fromScene(s, .03).texture; P.dispose(); s.traverse(o => { o.geometry?.dispose(); o.material?.dispose(); }); return t;
}

const hash = t => { let h = 7; for (const c of t) h = (h * 31 + c.charCodeAt(0)) % 997; return h / 997; };
export function metal(item) {
  const glass = /cockpit|window|glass|canopy|cabin glazing|windscreen|solar/i.test(item.id), part = item.kind === 'part', person = item.id === 'pilot';
  return { glass, part, person, shade: hash(item.id), m: new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, metalness: person ? .05 : glass ? .2 : part ? .95 : .62, roughness: person ? .62 : glass ? .08 : part ? .24 : .4 }) };
}
export function holo() {
  return new THREE.ShaderMaterial({ side: THREE.DoubleSide, transparent: true, depthWrite: false, uniforms: { c: { value: new Color() }, k: { value: 1 }, t: { value: 0 } },
    vertexShader: 'varying vec3 n;varying vec3 v;varying float y;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;y=p.y/-p.z;gl_Position=projectionMatrix*p;}',
    fragmentShader: 'uniform vec3 c;uniform float k;uniform float t;varying vec3 n;varying vec3 v;varying float y;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));float s=.82+.18*sin(y*900.-t*3.);float w=smoothstep(.985,1.,sin(y*9.-t*.9));gl_FragColor=vec4(c,clamp((.09+.85*f*f+.3*w)*k*s,0.,1.));}' });
}
/* floor: rings and spokes that fade out, with a soft shadow in the middle */
export function floor() {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { c: { value: new Color() }, sh: { value: .5 }, el: { value: new THREE.Vector2(.6, .6) } }, vertexShader: 'varying vec2 u;void main(){u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 c;uniform float sh;uniform vec2 el;varying vec2 u;float l(float x){float w=fwidth(x);return 1.-smoothstep(0.,1.6*w,abs(fract(x+.5)-.5));}void main(){float r=length(u);float a=atan(u.y,u.x)/6.2831853*24.;float g=max(l(r*7.),l(a)*step(.143,r))*.42*(1.-smoothstep(.35,1.,r));float s=sh*(1.-smoothstep(.1,1.,length(u/el)));gl_FragColor=vec4(c*g/max(g+s,.001),max(g,s));}' }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = -1; m.userData.floor = true; return m;
}
