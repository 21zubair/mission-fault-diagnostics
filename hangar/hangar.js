import { Viewer, MODELS } from './viewer.js';
import { Machine } from './kit.js';
import { build, slug, origin } from './byname.js';
import { setup } from '../3d/hands.js';
const $ = i => document.getElementById(i), el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const n in a) n === 'on' ? Object.entries(a.on).forEach(([v, f]) => e.addEventListener(v, f)) : n === 'text' ? e.textContent = a[n] : e.setAttribute(n, a[n]); e.append(...k.filter(Boolean)); return e; };
const get = u => fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.json(); }), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
let D, A, F, T, S, P, K, G, Z, N, Q, cur, named = null, comp = null, from = null, view, rows = [], kind = '';
const nice = v => v >= 1 ? v.toLocaleString('en') : v, https = u => /^https:\/\//.test(u) ? u : '#';
const usedBy = id => Object.entries(Z.use).filter(([, c]) => c === id).map(([k]) => k.split(':')), inside = i => i && i.kind === 'part' && !comp && Z.use[cur.id + ':' + i.id], comps = id => Z.components.find(c => c.id === id);
const frame = n => F[cur.id + ':' + n] || F[n] || '';

const start = async () => {
  try { [D, A, F, T, S, P, K, G, Z, N, Q] = await Promise.all([get('../data/machines.json'), get('anatomy.json'), get('frame.json'), get('../data/topics.json'), get('../data/datasets.json'), get('../data/papers.json'), get('../data/cases.json'), get('../data/history.json'), get('../data/components.json'), get('../data/register.json'), get('../data/dims.json')]); const U = await get('../data/units.json'); Z.components.unshift(...U.components); } catch (e) { $('name').textContent = 'The hangar did not open'; $('facts').textContent = 'Check the connection and reload the page.'; return; }
  try { view = new Viewer($('stage'), { wheel: true, top: 92, bottom: 126, labels: innerWidth > 900 ? 'all' : '', fly: true, name: i => (comp ? comp.pieces.find(p => p.id === i.id) : i.kind === 'part' && cur.parts.find(p => p.id === i.id))?.name || i.id, spotName: id => comp?.faults.find(f => f.id === id)?.name, spot, on: mark, pick }); }
  catch (e) { $('name').textContent = '3D is not available'; $('facts').textContent = 'This browser has 3D graphics switched off. Try Chrome or Edge.'; document.body.classList.add('flatonly'); $('stage').append(el('p', { class: 'no3d', text: 'This browser has 3D graphics switched off, so the model cannot be drawn. The texts still work. Chrome or Edge with hardware acceleration shows it.' })); }
  const link = (h, t, n, x) => { const w = el('span', { class: 'wf', 'aria-hidden': 'true' }); w.style.setProperty('--t', `url(${new URL(`thumbs/${t}.webp`, location.href)})`); const a = el('a', { href: '#' + h }, w, n); a.dataset.t = (n + ' ' + x).toLowerCase(); return a; };
  $('names').append(...[[true, 'unit', 'Complete assemblies'], [false, 'comp', 'Components, close up']].map(([u, g, h]) => el('section', { 'data-g': g }, el('h3', { text: h }), ...Z.components.filter(c => !!c.unit === u).map(c => link('part-' + c.id, 'part-' + c.id, c.name, c.pieces.map(p => p.name).join(' ') + ' ' + c.faults.map(f => f.name).join(' '))))), ...D.groups.map(g => el('section', { 'data-g': g.id }, el('h3', { text: g.name }), ...D.machines.filter(m => m.group === g.id).map(m => link(m.id, m.id, m.name, m.parts.map(p => p.name).join(' ') + ' ' + A[m.id].examples)))));
  const byName = el('section', { id: 'byname', hidden: '' }); $('names').prepend(byName); N.items.forEach(i => { i.slug = slug(i[0]); i.key = `${i[0]} ${i[1]} ${i[3]}`.toLowerCase(); });
  $('q').oninput = () => { const w = $('q').value.toLowerCase().split(/\s+/).filter(Boolean), hit = w.length ? N.items.filter(i => w.every(x => i.key.includes(x))) : []; byName.hidden = !hit.length; byName.replaceChildren(...(hit.length ? [el('h3', { text: `By name (${hit.length})` }), ...hit.slice(0, 40).map(i => link('name-' + i.slug, i[5], i[0], i[1]))] : [])); document.querySelectorAll('#names section:not(#byname)').forEach(s => { let n = 0; s.querySelectorAll('a').forEach(a => { a.hidden = !w.every(x => a.dataset.t.includes(x)); n += !a.hidden; }); s.hidden = !n; }); };
  $('q').onkeydown = e => { if (e.key === 'Enter') document.querySelector('#names section:not([hidden]) a:not([hidden])')?.click(); };
  addEventListener('hashchange', open); open(); if (view) { draw(); $('spin').setAttribute('aria-pressed', view.spin); }
};
function open() {
  const [hash, one] = location.hash.slice(1).split('~'); named = hash.startsWith('name-') && N.items.find(i => i.slug === hash.slice(5)) || null; const q = named ? [named[5]] : hash.split('-'), isPart = q[0] === 'part' && comps(q[1]), id = isPart ? q[2] : q[0], here = isPart ? 'part-' + q[1] : named ? 'name-' + named.slug : null;
  cur = D.machines.find(m => m.id === id && MODELS[id]) || (isPart ? null : D.machines.find(m => m.id === 'airliner')); comp = isPart || null; from = comp && cur ? [cur.id, q[3]] : null; kind = ''; if (named) MODELS[here] = build(named, Q.items[named[0]], cur.parts.map(p => p.id)); const key = here && (comp || named) ? here : cur.id;
  document.title = (named ? named[0] : (comp || cur).name) + ' | Machine hangar';
  document.querySelectorAll('#names a').forEach(a => { a.toggleAttribute('aria-current', a.hash === '#' + key); if (a.hash === '#' + key) a.scrollIntoView({ block: 'nearest', inline: 'center' }); });
  $('name').textContent = named ? named[0] : (comp || cur).name; $('facts').textContent = named ? `${named[1]}, ${named[2]}. ${named[3]}` : comp ? `${comp.unit ? `${comp.pieces.length} named sub-parts, ${comp.pieces.reduce((n, p) => n + p.n, 0).toLocaleString('en')} single` : comp.pieces.length} pieces, ${comp.faults.length} places where it fails` : `Mass ${cur.mass}, main rotor or shaft about ${nice(cur.rpm)} rpm`;
  if (view) draw(); if (view && (view.id !== key || !view.m)) view.load(key); else view?.goTo(null); split(false); comp ? infoPart() : named ? infoName() : info(); $('info').scrollTop = 0; $('names2').setAttribute('aria-pressed', !!view?.labels);
  if (comp && one && view) { const i = view.find('part' + one); if (i) { view.chosen = null; view.choose(i); } }
  if (!comp && q[1] && view) { const i = view.find('part' + q[1]); if (i) { view.chosen = null; view.choose(i); } } stage();
}
/* what the chosen thing offers, shown on the stage */
function stage() {
  const i = view?.chosen, c = inside(i), f = comp && view?.spotOn, L = comp?.faults || [], n = f ? L.findIndex(x => x.id === f.id) : -1;
  document.querySelector('main').classList.toggle('pin', !!i); $('go').replaceChildren(...[
    named && !i && el('a', { class: 'btn', href: '#' + cur.id, text: `${cur.name}: all parts explained` }),
    c && el('a', { class: 'btn main', href: `#part-${c}-${cur.id}-${i.id}`, text: 'Look inside: ' + comps(c).name.toLowerCase() }),
    comp && el('button', { class: 'btn', type: 'button', text: f ? 'Next fault' : 'Show the faults one by one', on: { click: () => spot(L[(n + 1) % L.length].id) } }),
    ...(!comp && !named && !i ? Z.components.filter(u => u.unit && u.machines.includes(cur.id)).map(u => el('a', { class: 'btn', href: `#part-${u.id}`, text: `${u.name.replace(', complete', '')}: ${u.pieces.length} sub-parts` })) : []),
    comp?.unit && !i && el('a', { class: 'btn', href: '#' + comp.machines[0], text: 'The whole ' + D.machines.find(m => m.id === comp.machines[0]).name.toLowerCase() }),
    i && el('button', { class: 'btn', type: 'button', text: comp ? 'Show the whole component' : 'Show the whole machine', on: { click: () => { view.chosen = view.hover = null; view.goTo(null); mark(null); stage(); } } }),
    !i && from && el('a', { class: 'btn', href: `#${from[0]}${from[1] ? '-' + from[1] : ''}`, text: 'Back to the ' + cur.name.toLowerCase() })].filter(Boolean));
}
function pick(i) { if (!i) mark(null); else (d => { const x = d?.b.closest('details'); if (x) x.open = true; return d; })(rows.find(r => r.key === i.key))?.b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); if (!comp && !named) { const h = `#${cur.id}${i && i.kind === 'part' ? '-' + i.id : ''}`; try { if (location.hash && location.hash !== h) history.replaceState(null, '', h); } catch (e) { } } rows.filter(r => r.f).forEach(r => r.b.classList.remove('on')); stage(); }
function spot(id) {
  if (!id) { view.chosen = view.hover = null; view.goTo(null); mark(null); stage(); return; } const f = comp.faults.find(x => x.id === id); if (kind && f.kind !== kind) filter(''); view.spot(id); mark(view.chosen); rows.forEach(r => { if (r.f) r.b.classList.toggle('on', r.f === id); }); rows.find(r => r.f === id)?.b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); stage();
}
function filter(k) { kind = k; if (view?.near) { view.chosen = view.hover = null; view.goTo(null); rows.forEach(r => r.b.classList.remove('on')); stage(); } document.querySelectorAll('#kinds button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); $('kindtext').textContent = k ? Z.kinds[k].text : 'Choose a kind to see only those places.'; for (const f of comp.faults) { const off = !!k && f.kind !== k; rows.find(r => r.f === f.id).b.hidden = off; const s = view?.spotList.find(s => s.id === f.id); if (s) s.off = off; } view?.markSpots(); }
/* pieces in order; an assembly shows its groups and components as steps that open */
function tree(c, row) {
  if (!c.unit) return c.pieces.map(row); const G = [...new Set(c.pieces.map(p => p.group))];
  return G.map((g, k) => { const L = c.pieces.filter(p => p.group === g), O = [...new Set(L.map(p => p.of || ''))]; return el('details', { class: 'tr', ...(k ? {} : { open: '' }) }, el('summary', {}, el('b', { text: g }), el('span', { text: `${L.length} sub-parts` })), ...O.flatMap(o => [o && el('h4', { text: o }), ...L.filter(p => (p.of || '') === o).map(row)])); });
}
function infoPart() {
  const c = comp, box = $('info'), piece = id => c.pieces.find(p => p.id === id).name, U = usedBy(c.id); rows = []; const [s, ...t] = c.route.split('-'), topic = T.sections.find(x => x.id === s).topics.find(x => x.id === t.join('-')).title;
  const own = from?.[1] && cur.parts.find(p => p.id === from[1]);
  const row = (o, ...k) => { const b = el('button', { type: 'button', class: 'row ' + o.c, on: o.on }, ...k); rows.push({ key: o.key, f: o.f, b }); return b; };
  box.replaceChildren(...[
    from && el('a', { class: 'btn', href: `#${from[0]}${from[1] ? '-' + from[1] : ''}`, text: 'Back to the ' + cur.name.toLowerCase() }), el('p', { class: 'lead', text: c.text }),
    own && el('p', {}, el('b', { text: `In the ${cur.name.toLowerCase()} (${own.name.toLowerCase()}, ${nice(own.rpm)} rpm): ` }), own.fails + ' ', el('b', { text: 'Found by: ' }), own.found),
    el('h3', { text: 'Where it fails, and how' }), el('p', { text: 'The numbers are the red marks on the model. Click one to fly there.' }),
    el('div', { id: 'kinds', role: 'group', 'aria-label': 'Kinds of faults' }, ...['', ...new Set(c.faults.map(f => f.kind))].map(k => el('button', { type: 'button', 'data-k': k, 'aria-pressed': !k, text: k ? Z.kinds[k].name : 'All kinds', on: { click: () => filter(k) } }))), el('p', { id: 'kindtext', text: 'Choose a kind to see only those places.' }),
    ...c.faults.map((f, n) => row({ c: 'fault', key: '', f: f.id, on: { click: () => view ? spot(view.spotOn?.id === f.id ? null : f.id) : rows.find(r => r.f === f.id).b.classList.toggle('on') } }, el('b', {}, el('span', { class: 'no', text: n + 1 }), el('span', { class: 'nm', text: f.name }), el('i', { text: Z.kinds[f.kind].name })), f.first && el('span', { class: 'first', text: 'Usually among the first' }), el('span', { class: 'more' }, el('em', { text: 'Where: ' }), piece(f.piece), el('br'), el('em', { class: 'f', text: 'Damage: ' }), f.what, el('br'), el('em', { text: 'Why: ' }), f.why, el('br'), el('em', { text: 'How you find it: ' }), f.see, el('br'), el('em', { text: 'Kind of fault: ' }), `${Z.kinds[f.kind].name}. ${Z.kinds[f.kind].text}`))),
    el('h3', { text: 'The pieces' }), ...tree(c, p => { const k = 'part' + p.id, F = c.faults.filter(f => f.piece === p.id).map(f => f.name.toLowerCase()); return row({ c: 'part', key: k, on: { pointerenter: e => { if (e.pointerType === 'mouse' && !view?.spotOn) view?.mark(view.find(k)); }, pointerleave: () => view?.mark(null), click: () => { if (!view) return; if (view.spotOn) view.chosen = null; view.choose(view.find(k)); } } }, el('b', {}, p.name), el('span', { text: p.text }), el('span', { class: 'more' }, ...(p.made ? [el('em', { text: 'Made of: ' }), p.made + '.', el('br')] : []), ...(p.n > 1 ? [el('em', { text: 'How many: ' }), p.n + '.', el('br')] : []), el('em', { class: 'f', text: 'Can suffer: ' }), F.length ? F.join(', ') + '.' : 'rarely the first to fail.')); }),
    el('h3', { text: 'Go deeper' }), el('ul', {}, el('li', {}, el('a', { href: '../#' + c.route, text: 'Lesson: ' + topic })), c.anatomy && el('li', {}, el('a', { href: '../#' + c.anatomy, text: 'See real damage shapes and their signals in 3D' }))),
    U.length && el('h3', { text: 'Machines that use it' }), U.length && el('ul', {}, ...U.map(([m, p]) => { const M = D.machines.find(x => x.id === m); return el('li', {}, el('a', { href: `#${m}-${p}`, text: M.name }), el('span', { text: ', ' + M.parts.find(x => x.id === p).name.toLowerCase() })); })),
    el('p', { text: Z.note })].filter(Boolean));
}
/* a machine by name: true sizes, what is watched, parts that turn, data of the same kind */
function infoName() {
  const [n, c, y, d, k, id] = named, s = Q.items[n], dr = N.drives[k], items = view ? view.items() : (o => { build(named, s, cur.parts.map(p => p.id))(o); return [...o.items.values()]; })(new Machine()), same = N.items.filter(i => i[5] === id), j = same.indexOf(named), box = $('info'); rows = [];
  const row = (key, cls, name, side, text, more) => { const b = el('button', { type: 'button', class: 'row ' + cls, on: { pointerenter: e => { if (e.pointerType === 'mouse') view?.mark(view.find(key)); }, pointerleave: () => view?.mark(null), click: () => view && view.choose(view.find(key)) } }, el('b', {}, name, side && el('i', { text: side })), text && el('span', { text }), more); rows.push({ key, b }); return b; };
  const src = { F: 'Sizes: Aircraft Characteristics Database of the US aviation authority FAA, for the type with the same ICAO code.', G: 'Sizes: general knowledge, rounded, not checked one by one. Look them up with the maker before you use them.' }[s?.[0]], P = cur.parts.filter(p => !items.length || items.some(i => i.key === 'part' + p.id)), step = (i, t) => i && el('a', { class: 'btn', href: '#name-' + i.slug, text: t + i[0] });
  box.replaceChildren(...[
    el('p', { class: 'lead', text: `${c}, ${y}. Listed under: ${N.kinds.find(q => q[0] === id)[1]}.` }), el('p', {}, el('b', { text: 'Drive: ' }), d + '.'),
    el('h3', { text: 'Real size' }), el('p', { text: items.filter(i => /\d m$/.test(i.id) && !/Person|Bus/.test(i.id)).map(i => i.id).join(', ') || 'Not known here.' }), el('p', { text: origin(named, s) }), src && el('p', { text: src }),
    el('h3', { text: 'What is watched' }), el('p', {}, el('b', { text: dr[0] + ': ' }), dr[1]),
    el('h3', { text: 'What turns, and how it fails' }), ...P.map(p => row('part' + p.id, 'part', p.name, `${nice(p.rpm)} rpm`, '', el('span', { class: 'more' }, el('em', { class: 'f', text: 'Fails: ' }), p.fails, el('br'), el('em', { text: 'Found by: ' }), p.found))), el('p', { text: `Speeds and faults are typical for the kind, not values of the ${n}.` }),
    el('h3', { text: 'Public data to practise on' }), cur.datasets.length ? el('ul', {}, ...cur.datasets.map(i => { const q = S.datasets.find(x => x.id === i); return el('li', {}, el('a', { href: https(q.url), rel: 'noopener', text: q.name }), el('br'), el('span', { text: `${q.inst}. ${q.signals.join(', ')}` })); })) : el('p', { text: 'We know no open dataset of this kind of machine. Bearing and gearbox data come closest.' }), cur.datasets.length && el('p', { text: 'These data come from machines or test rigs with similar parts, not from this type itself.' }),
    el('h3', { text: 'Go on' }), el('div', { class: 'nextname' }, step(same[j - 1], '← '), step(same[j + 1], '→ '), el('a', { class: 'btn', href: '../mission/#' + id, text: 'Repair one in the mission game' }), el('a', { class: 'btn', href: '../#world-register', text: 'All names' }))].filter(Boolean));
}
function info() {
  const a = A[cur.id], items = view ? view.items() : [], L = D.machines, i = L.indexOf(cur), box = $('info'); rows = [];
  const row = (key, cls, name, side, text, more) => { const b = el('button', { type: 'button', class: 'row ' + cls, on: { pointerenter: e => { if (e.pointerType === 'mouse') view?.mark(view.find(key)); }, pointerleave: () => view?.mark(null), click: () => view && view.choose(view.find(key)) } }, el('b', {}, name, side && el('i', { text: side })), text && el('span', { text }), more); rows.push({ key, b }); return b; };
  const topic = r => { const [s, ...t] = r.split('-'); return T.sections.find(x => x.id === s).topics.find(x => x.id === t.join('-')).title; };
  const words = cur.find.map(w => w.toLowerCase()), score = p => words.reduce((n, w) => n + (p.title.toLowerCase().includes(w) ? 2 : 0) + (p.machines.join(' ').includes(w) ? 1 : 0), 0), papers = P.papers.map(p => [score(p), p]).filter(x => x[0]).sort((x, y) => y[0] - x[0] || y[1].year - x[1].year).slice(0, 4).map(x => x[1]);
  const ext = (u, t, s) => el('li', {}, el('a', { href: https(u), rel: 'noopener', text: t }), s && el('br'), s && el('span', { text: s }));
  box.replaceChildren(...[
    el('p', { class: 'lead', text: cur.intro }), G[cur.id] && el('h3', { text: 'Where it comes from' }), G[cur.id] && el('p', { text: G[cur.id][1] }), el('h3', { text: 'How it is built' }), el('p', { text: a.how }), el('p', {}, el('b', { text: 'Seen as: ' }), a.examples + '.'),
    el('h3', { text: 'What turns, and how it fails' }), ...cur.parts.map(p => row('part' + p.id, 'part', p.name, `${nice(p.rpm)} rpm`, '', el('span', { class: 'more' }, el('em', { class: 'f', text: 'Fails: ' }), p.fails, el('br'), el('em', { text: 'Found by: ' }), p.found, ...(Z.use[cur.id + ':' + p.id] ? [el('br'), el('em', { text: 'Places to watch: ' }), comps(Z.use[cur.id + ':' + p.id]).faults.filter(f => f.first).map(f => f.name.toLowerCase()).join(', ') + '.'] : [])))),
    items.length && el('h3', { text: 'Body and frame' }), ...items.filter(x => x.kind !== 'part').map(x => row(x.key, '', x.id, '', frame(x.id))),
    ...K.cases.filter(c => c.machines.includes(cur.id)).sort((a, b) => b.year - a.year).flatMap((c, i) => [!i && el('h3', { text: 'When it really failed' }), el('details', { class: 'real' }, el('summary', {}, c.title, el('span', { text: `${c.place}, ${c.year}` })), ...[['What happened', c.what], ['Cause', c.cause], ['Signs before', c.signs], ['Afterwards', c.after]].map(([a, b]) => el('p', {}, el('b', { text: a + ': ' }), b)), el('ul', {}, ...c.sources.map(x => ext(x.url, x.title))))]),
    el('h3', { text: 'What makes diagnosis hard here' }), el('p', { text: cur.hard }),
    el('h3', { text: 'Learn the methods' }), el('ul', {}, ...cur.learn.map(r => el('li', {}, el('a', { href: '../#' + r, text: topic(r) })))),
    cur.datasets.length && el('h3', { text: 'Public data to practise on' }), el('ul', {}, ...cur.datasets.map(id => { const d = S.datasets.find(x => x.id === id); return ext(d.url, d.name, `${d.inst}. ${d.signals.join(', ')}`); })),
    papers.length && el('h3', { text: 'Papers' }), el('ul', {}, ...papers.map(p => ext(p.url, p.title, `${p.venue}, ${p.year}`))),
    el('h3', { text: 'Read more' }), el('ul', {}, el('li', {}, el('a', { href: `../#machine-${cur.id}`, text: 'Page of this machine' })), el('li', {}, el('a', { href: `../#manual-${cur.id}`, text: 'Operating manual, with calculations' })), ext('https://en.wikipedia.org/wiki/' + a.wiki, 'Wikipedia: ' + a.wiki.replace(/_/g, ' '))),
    el('p', { text: 'The model is a concept drawing made for teaching. It shows where things are, not the exact shape of a product.' }),
    el('div', { class: 'step' }, el('a', { class: 'btn', href: '#' + L[(i + L.length - 1) % L.length].id, text: 'Previous' }), el('a', { class: 'btn', href: '#' + L[(i + 1) % L.length].id, text: 'Next machine' }))].filter(Boolean));
}
function mark(i) { rows.forEach(r => { if (!r.f) r.b.classList.toggle('on', !!i && r.key === i.key && !view?.spotOn); }); }
function split(v) { view?.setOpen(v); $('split').setAttribute('aria-pressed', v); $('split').textContent = v ? 'Put together' : 'Take apart'; }
/* the drawing last chosen; without a choice, X-ray for machines and blueprint for close-ups */
const draw = () => show(Viewer.kept() || (comp ? 'blue' : 'xray'));
function mode(v) { try { localStorage.setItem('mfd-draw', v); } catch (e) { } show(v); }
function show(v) { if (view.mode !== v) view.setMode(v); document.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-checked', b.dataset.mode === v)); }
document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => view && mode(b.dataset.mode));
$('split').onclick = () => split(!view.openTo); $('spin').onclick = () => { view.spin = !view.spin; $('spin').setAttribute('aria-pressed', view.spin); view.kick(); };
$('names2').onclick = () => { view.setLabels(view.labels ? '' : 'all'); $('names2').setAttribute('aria-pressed', !!view.labels); }; $('reset').onclick = () => { view.chosen = view.hover = null; view.reset(); view.paint(); mark(null); split(false); stage(); };
addEventListener('keydown', e => { if (e.key === 'Escape' && view?.chosen) { view.chosen = view.hover = null; view.goTo(null); mark(null); stage(); } });

/* ---------- film: the camera flies around the model, names its parts or faults, and takes it apart ---------- */
let reel = 0; const cap = (a, b) => { const c = $('caption'); c.classList.remove('in'); setTimeout(() => { if (!reel) return; c.replaceChildren(el('b', { text: a }), el('span', { text: b || '' })); c.classList.add('in'); }, 220); };
function cut() { if (!reel) return; clearTimeout(reel); reel = 0; view.film = 0; view.ease = 1; document.body.classList.remove('film'); $('film').textContent = 'Film'; $('film').setAttribute('aria-pressed', 'false'); $('caption').classList.remove('in'); view.chosen = view.hover = null; view.setLabels(keep); view.reset(); mark(null); split(false); stage(); }
let keep = '';
function film() {
  if (reel) return cut(); keep = view.labels; view.chosen = view.hover = null; view.goTo(null); split(false); stage(); view.setLabels(''); view.ease = .32; document.body.classList.add('film'); $('film').textContent = 'Stop film'; $('film').setAttribute('aria-pressed', 'true');
  const first = t => t.split(/(?<=\.) /)[0], T = [], go = (s, f) => T.push([s, f]), side = [.9, -.7, 2.3, -.2, 1.6, -1.5, .4, 2.8];
  go(4.6, () => { view.zoomNow = .5; view.shot(-.9, .1, 1.35, .16); cap(comp ? comp.name : cur.name, first(comp ? comp.text : cur.intro)); }); go(4, () => { view.shot(.5, .5, 1.05, .2); cap(comp ? `${comp.pieces.length} pieces` : `Mass ${cur.mass}`, comp ? `${comp.faults.length} places where it fails` : `Main rotor or shaft: about ${nice(cur.rpm)} rpm`); });
  if (comp) comp.faults.slice(0, 7).forEach(f => go(5, () => { view.spot(f.id); view.film = .05; cap(f.name, f.what); }));
  else cur.parts.slice(0, 7).forEach((p, k) => go(5, () => { const i = view.find('part' + p.id); view.chosen = i; view.goTo(i); view.zoomTo = Math.min(view.zoomTo, 7) * .8; view.shot(side[k % 8], .18 + .2 * (k % 3), 0, .13); mark(i); cap(`${p.name}, ${nice(p.rpm)} rpm`, 'Fails: ' + p.fails); }));
  go(5.4, () => { view.chosen = view.hover = null; view.goTo(null); mark(null); view.setOpen(true); view.shot(.75, .42, comp ? .8 : .72, .22); cap('Taken apart', comp ? 'Every piece can suffer in its own way.' : 'Coloured: the parts that turn.'); }); go(4.4, () => { view.shot(-.5, .16, comp ? .75 : .62, .24); }); go(4.6, () => { view.setOpen(false); view.shot(.62, .36, 1, .1); cap(comp ? comp.name : cur.name, 'Choose a part to look closer.'); });
  let n = 0; const next = () => { if (n >= T.length) return cut(); const [s, f] = T[n++]; reel = setTimeout(next, s * 1000); f(); }; reel = 1; next();
}
$('film').onclick = () => view && film(); addEventListener('hashchange', cut, true); $('stage').addEventListener('pointerdown', e => { if (reel && !e.target.closest('#tools')) cut(); });

/* ---------- hands ---------- */
const X = v => clamp((v - .12) / .76, 0, 1), Y = v => clamp((v - .1) / .7, 0, 1); let last = 0;
const say = (t, bad) => { $('note').hidden = !t; $('note').textContent = t; };
const hands = setup({ video: $('video'), feed: $('feed'), say, idle: () => { view.busy = false; },
  show(s) { const b = $('start'); b.hidden = s === 'on'; b.disabled = s === 'ask' || s === 'load'; b.textContent = { ask: 'Choose Allow for the camera', load: 'Loading, about 20 MB' }[s] || 'Use my hands'; $('seen').hidden = s !== 'on'; if (s === 'on') { view.spin = false; $('spin').setAttribute('aria-pressed', false); } },
  on: { rotate(dx, dy) { view.turn(dx * 6.5, dy * 5); view.v = [dx * 40, dy * 30]; }, zoom: f => view.zoom(f), roll: a => { if (Math.abs(a) < .5) view.turn(0, 0, -a); }, open: split,
    aim(x, y) { const c = $('cursor'); if (x === null) { if (!c.hidden) { c.hidden = true; if (view.hover) { const i = view.hover; view.hover = null; if (i !== view.chosen) view.choose(i); mark(view.chosen); } } return; } x = X(x); y = Y(y); c.hidden = false; c.style.left = x * 100 + '%'; c.style.top = y * 100 + '%'; if (performance.now() - last > 45) { last = performance.now(); view.mark(view.at(x, y)); } },
    mode(t) { if ($('mode').textContent !== t) $('mode').textContent = t; view.busy = t === 'Turning' || t === 'Zooming' || t === 'Pointing'; } } });
$('start').onclick = () => { say('Pinch to turn, both hands to zoom, point to name a part, open hand to take apart. The video stays on this device.'); hands.start(); }; $('stop').onclick = () => { hands.stop(); say(''); };
start(); self.hangar = { get view() { return view; }, get id() { return cur?.id; }, hands };
