import { Viewer, MODELS } from './viewer.js';
import { setup } from '../3d/hands.js';
const $ = i => document.getElementById(i), el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const n in a) n === 'on' ? Object.entries(a.on).forEach(([v, f]) => e.addEventListener(v, f)) : n === 'text' ? e.textContent = a[n] : e.setAttribute(n, a[n]); e.append(...k.filter(Boolean)); return e; };
const get = u => fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.json(); }), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
let D, A, F, T, S, P, K, G, cur, view, rows = [];
const nice = v => v >= 1 ? v.toLocaleString('en') : v, https = u => /^https:\/\//.test(u) ? u : '#';
const frame = n => F[cur.id + ':' + n] || F[n] || '';

const start = async () => {
  try { [D, A, F, T, S, P, K, G] = await Promise.all([get('../data/machines.json'), get('anatomy.json'), get('frame.json'), get('../data/topics.json'), get('../data/datasets.json'), get('../data/papers.json'), get('../data/cases.json'), get('../data/history.json')]); } catch (e) { $('name').textContent = 'The hangar did not open'; $('facts').textContent = 'Check the connection and reload the page.'; return; }
  try { view = new Viewer($('stage'), { wheel: true, top: 92, bottom: 84, labels: innerWidth > 900 ? 'all' : '', name: i => i.kind === 'part' ? cur.parts.find(p => p.id === i.id).name : i.id, on: mark, pick: i => { if (i) rows.find(r => r.key === i.key)?.b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } }); }
  catch (e) { $('name').textContent = '3D is not available'; $('facts').textContent = 'This browser has 3D graphics switched off. Try Chrome or Edge.'; }
  $('names').append(...D.groups.map(g => el('section', { 'data-g': g.id }, el('h3', { text: g.name }), ...D.machines.filter(m => m.group === g.id).map(m => { const w = el('span', { class: 'wf', 'aria-hidden': 'true' }); w.style.setProperty('--t', `url(${new URL(`thumbs/${m.id}.webp`, location.href)})`); const a = el('a', { href: '#' + m.id }, w, m.name); a.dataset.t = (m.name + ' ' + m.parts.map(p => p.name).join(' ') + ' ' + A[m.id].examples).toLowerCase(); return a; }))));
  $('q').oninput = () => { const w = $('q').value.toLowerCase().split(/\s+/).filter(Boolean); document.querySelectorAll('#names section').forEach(s => { let n = 0; s.querySelectorAll('a').forEach(a => { a.hidden = !w.every(x => a.dataset.t.includes(x)); n += !a.hidden; }); s.hidden = !n; }); };
  $('q').onkeydown = e => { if (e.key === 'Enter') document.querySelector('#names section:not([hidden]) a:not([hidden])')?.click(); };
  addEventListener('hashchange', open); open(); if (view) { mode(Viewer.kept() || 'xray'); $('spin').setAttribute('aria-pressed', view.spin); }
};
function open() {
  const id = location.hash.slice(1); cur = D.machines.find(m => m.id === id && MODELS[id]) || D.machines.find(m => m.id === 'airliner'); document.title = cur.name + ' | Machine hangar';
  document.querySelectorAll('#names a').forEach(a => { a.toggleAttribute('aria-current', a.hash === '#' + cur.id); if (a.hash === '#' + cur.id) a.scrollIntoView({ block: 'nearest', inline: 'center' }); });
  $('name').textContent = cur.name; $('facts').textContent = `Mass ${cur.mass}, main rotor or shaft about ${nice(cur.rpm)} rpm`; view?.load(cur.id); split(false); info(); $('info').scrollTop = 0;
}
function info() {
  const a = A[cur.id], items = view ? view.items() : [], L = D.machines, i = L.indexOf(cur), box = $('info'); rows = [];
  const row = (key, cls, name, side, text, more) => { const b = el('button', { type: 'button', class: 'row ' + cls, on: { pointerenter: e => { if (e.pointerType === 'mouse') view?.mark(view.find(key)); }, pointerleave: () => view?.mark(null), click: () => view && view.choose(view.find(key)) } }, el('b', {}, name, side && el('i', { text: side })), text && el('span', { text }), more); rows.push({ key, b }); return b; };
  const topic = r => { const [s, ...t] = r.split('-'); return T.sections.find(x => x.id === s).topics.find(x => x.id === t.join('-')).title; };
  const words = cur.find.map(w => w.toLowerCase()), score = p => words.reduce((n, w) => n + (p.title.toLowerCase().includes(w) ? 2 : 0) + (p.machines.join(' ').includes(w) ? 1 : 0), 0), papers = P.papers.map(p => [score(p), p]).filter(x => x[0]).sort((x, y) => y[0] - x[0] || y[1].year - x[1].year).slice(0, 4).map(x => x[1]);
  const ext = (u, t, s) => el('li', {}, el('a', { href: https(u), rel: 'noopener', text: t }), s && el('br'), s && el('span', { text: s }));
  box.replaceChildren(...[
    el('p', { class: 'lead', text: cur.intro }), G[cur.id] && el('h3', { text: 'Where it comes from' }), G[cur.id] && el('p', { text: G[cur.id][1] }), el('h3', { text: 'How it is built' }), el('p', { text: a.how }), el('p', {}, el('b', { text: 'Seen as: ' }), a.examples + '.'),
    el('h3', { text: 'What turns, and how it fails' }), ...cur.parts.map(p => row('part' + p.id, 'part', p.name, `${nice(p.rpm)} rpm`, '', el('span', { class: 'more' }, el('em', { class: 'f', text: 'Fails: ' }), p.fails, el('br'), el('em', { text: 'Found by: ' }), p.found))),
    items.length && el('h3', { text: 'Body and frame' }), ...items.filter(x => x.kind !== 'part').map(x => row(x.key, '', x.id, '', frame(x.id))),
    ...K.cases.filter(c => c.machines.includes(cur.id)).sort((a, b) => b.year - a.year).flatMap((c, i) => [!i && el('h3', { text: 'When it really failed' }), el('details', { class: 'real' }, el('summary', {}, c.title, el('span', { text: `${c.place}, ${c.year}` })), ...[['What happened', c.what], ['Cause', c.cause], ['Signs before', c.signs], ['Afterwards', c.after]].map(([a, b]) => el('p', {}, el('b', { text: a + ': ' }), b)), el('ul', {}, ...c.sources.map(x => ext(x.url, x.title))))]),
    el('h3', { text: 'What makes diagnosis hard here' }), el('p', { text: cur.hard }),
    el('h3', { text: 'Learn the methods' }), el('ul', {}, ...cur.learn.map(r => el('li', {}, el('a', { href: '../#' + r, text: topic(r) })))),
    cur.datasets.length && el('h3', { text: 'Public data to practise on' }), el('ul', {}, ...cur.datasets.map(id => { const d = S.datasets.find(x => x.id === id); return ext(d.url, d.name, `${d.inst}. ${d.signals.join(', ')}`); })),
    papers.length && el('h3', { text: 'Papers' }), el('ul', {}, ...papers.map(p => ext(p.url, p.title, `${p.venue}, ${p.year}`))),
    el('h3', { text: 'Read more' }), el('ul', {}, el('li', {}, el('a', { href: `../#machine-${cur.id}`, text: 'Page of this machine' })), ext('https://en.wikipedia.org/wiki/' + a.wiki, 'Wikipedia: ' + a.wiki.replace(/_/g, ' '))),
    el('p', { text: 'The model is a concept drawing made for teaching. It shows where things are, not the exact shape of a product.' }),
    el('div', { class: 'step' }, el('a', { class: 'btn', href: '#' + L[(i + L.length - 1) % L.length].id, text: 'Previous' }), el('a', { class: 'btn', href: '#' + L[(i + 1) % L.length].id, text: 'Next machine' }))].filter(Boolean));
}
function mark(i) { rows.forEach(r => r.b.classList.toggle('on', !!i && r.key === i.key)); }
function split(v) { view?.setOpen(v); $('split').setAttribute('aria-pressed', v); $('split').textContent = v ? 'Put together' : 'Take apart'; }
function mode(v) { view.setMode(v); try { localStorage.setItem('mfd-draw', v); } catch (e) { } document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-checked', b.dataset.mode === v)); }
document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => view && mode(b.dataset.mode));
$('split').onclick = () => split(!view.openTo); $('spin').onclick = () => { view.spin = !view.spin; $('spin').setAttribute('aria-pressed', view.spin); view.kick(); };
$('names2').onclick = () => { view.setLabels(view.labels ? '' : 'all'); $('names2').setAttribute('aria-pressed', !!view.labels); }; $('reset').onclick = () => { view.reset(); view.chosen = view.hover = null; view.paint(); mark(null); split(false); };

/* ---------- hands ---------- */
const X = v => clamp((v - .12) / .76, 0, 1), Y = v => clamp((v - .1) / .7, 0, 1); let last = 0;
const say = (t, bad) => { $('note').hidden = !t; $('note').textContent = t; };
const hands = setup({ video: $('video'), feed: $('feed'), say, idle: () => { view.busy = false; },
  show(s) { const b = $('start'); b.hidden = s === 'on'; b.disabled = s === 'ask' || s === 'load'; b.textContent = { ask: 'Choose Allow for the camera', load: 'Loading, about 20 MB' }[s] || 'Use my hands'; $('seen').hidden = s !== 'on'; if (s === 'on') { view.spin = false; $('spin').setAttribute('aria-pressed', false); } },
  on: { rotate(dx, dy) { view.turn(dx * 6.5, dy * 5); view.v = [dx * 40, dy * 30]; }, zoom: f => view.zoom(f), roll: a => { if (Math.abs(a) < .5) view.turn(0, 0, -a); }, open: split,
    aim(x, y) { const c = $('cursor'); if (x === null) { if (!c.hidden) { c.hidden = true; if (view.hover) { view.chosen = view.hover; view.hover = null; view.paint(); mark(view.chosen); } } return; } x = X(x); y = Y(y); c.hidden = false; c.style.left = x * 100 + '%'; c.style.top = y * 100 + '%'; if (performance.now() - last > 45) { last = performance.now(); view.mark(view.at(x, y)); } },
    mode(t) { if ($('mode').textContent !== t) $('mode').textContent = t; view.busy = t === 'Turning' || t === 'Zooming' || t === 'Pointing'; } } });
$('start').onclick = () => { say('Pinch to turn, both hands to zoom, point to name a part, open hand to take apart. The video stays on this device.'); hands.start(); }; $('stop').onclick = () => { hands.stop(); say(''); };
start(); self.hangar = { get view() { return view; }, get id() { return cur?.id; }, hands };
