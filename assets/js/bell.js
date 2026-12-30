/* Tells the visitor what is new since the last visit: a small card with a soft bell. Nothing leaves the browser.
   Browsers allow sound only after the first click or key, so the bell rings then if the card is still open. */
(function () {
  'use strict';
  const KEY = 'mfd-bell', el = Lab.el, KINDS = [['papers', 'paper', 'papers', 'research-latest', p => p.title, p => p.url], ['datasets', 'dataset', 'datasets', 'datasets-new', p => p.title, p => p.url], ['calls', 'call for papers', 'calls for papers', 'research-calls', p => p.n, p => p.u], ['plants', 'paper on other machines', 'papers on other machines', 'plants-new', p => p.title, p => p.url], ['site', 'new part of this website', 'new parts of this website', 'home', p => p.t, p => '#' + p.r]];
  /* everything that carries a day on which it was found */
  const collect = (latest, changes) => ({ papers: latest.papers || [], datasets: latest.datasets || [], calls: latest.calls || [], plants: Object.values(latest.plants || {}).flat(), site: (changes || []).map(c => ({ ...c, found: c.d, url: '#' + c.r })) });
  const id = x => x.url || x.u;
  /* seen = { day, ids }: ids are the things of that day which were already there */
  const fresh = (all, seen, first) => { const out = {}; for (const [k, L] of Object.entries(all)) { const have = new Set(); out[k] = L.filter(x => { const i = id(x), d = x.found || ''; if (have.has(i)) return false; have.add(i); return seen ? d > seen.day || (d === seen.day && !seen.ids.includes(i)) : (x.date && (k === 'papers' || k === 'datasets') ? (x.date < d ? x.date : d) : d) >= first; }); } return out; };
  const mark = all => { const L = Object.values(all).flat(), day = L.reduce((m, x) => (x.found || '') > m ? x.found : m, ''); return { day, ids: [...new Set(L.filter(x => x.found === day).map(id))] }; };
  const count = f => Object.values(f).reduce((a, L) => a + L.length, 0);
  const root = typeof window === 'undefined' ? globalThis : window; root.Bell = { fresh, mark, collect, count };
  if (typeof document === 'undefined' || !document.querySelector) return;

  let mem = {}; const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || mem; } catch { return mem; } }, save = o => { mem = { ...read(), ...o }; try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch { /* no storage: only for this visit */ } };
  let ac = null, wait = false, card = null, last = null;
  /* two soft bell tones, a fourth apart */
  const ring = () => { if (read().mute) return; try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); const t0 = ac.currentTime + .03, out = ac.createGain(); out.gain.value = .16; out.connect(ac.destination); [[784, 0], [1047, .16]].forEach(([f, at]) => [[1, 1, 1.1], [2.01, .35, .6], [3.02, .12, .3]].forEach(([m, a, len]) => { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * m; g.gain.setValueAtTime(0, t0 + at); g.gain.linearRampToValueAtTime(a, t0 + at + .008); g.gain.exponentialRampToValueAtTime(.0008, t0 + at + len); o.connect(g).connect(out); o.start(t0 + at); o.stop(t0 + at + len + .05); })); } catch { /* no sound here */ } };
  const chime = () => { if (navigator.userActivation ? navigator.userActivation.hasBeenActive : false) ring(); else wait = true; };
  ['pointerdown', 'keydown'].forEach(e => addEventListener(e, x => { if (!wait) return; wait = false; if (card?.isConnected && !card.contains(x.target)) ring(); }, { capture: true }));
  const get = async f => { const r = await fetch('data/' + f, { cache: 'no-cache' }); if (!r.ok) throw new Error(r.status); return r.json(); };
  const close = () => { card?.remove(); card = null; if (last) save({ seen: mark(last) }); badge(0); };
  const badge = n => { const b = document.getElementById('bell'); if (!b) return; b.querySelector('i').textContent = n > 99 ? '99+' : n || ''; b.classList.toggle('on', !!n); b.setAttribute('aria-label', n ? n + ' new things. Show them' : 'What is new'); };
  function show(F, title) {
    card?.remove(); const rows = KINDS.filter(([k]) => F[k]?.length), mute = !!read().mute, sw = el('button', { type: 'button', class: 'btn', 'aria-pressed': String(!mute), text: mute ? 'Sound is off' : 'Sound is on', onclick: () => { save({ mute: !read().mute }); const m = read().mute; sw.textContent = m ? 'Sound is off' : 'Sound is on'; sw.setAttribute('aria-pressed', String(!m)); if (!m) ring(); } });
    card = el('aside', { class: 'bellcard', role: 'status', 'aria-label': 'What is new' }, el('b', { class: 'bt', text: title }), ...rows.map(([k, one, many, to, name, url]) => { const L = F[k], own = k === 'site', d = el('div', { class: 'bk' }, own ? el('strong', { text: L.length + ' ' + (L.length > 1 ? many : one) }) : el('a', { href: '#' + to, onclick: close, text: L.length + ' new ' + (L.length > 1 ? many : one) })); L.slice(0, own ? 3 : 1).forEach(x => d.append(el('a', { class: 'sm', href: url(x), ...(own ? { onclick: close } : { rel: 'noopener', target: '_blank' }), text: name(x) }))); return d; }), rows.length ? '' : el('p', { text: 'Nothing new since your last visit. A robot looks every night.' }), el('div', { class: 'belb' }, el('button', { type: 'button', class: 'btn main', text: 'Close', onclick: close }), sw));
    card.addEventListener('keydown', e => e.key === 'Escape' && close()); document.body.append(card);
  }
  async function look(open) {
    let L, C = []; try { L = await get('latest.json'); C = await get('changes.json').catch(() => []); } catch { if (open) show({}, 'The list could not be loaded'); return; }
    last = collect(L, C); const seen = read().seen, week = new Date(Date.now() - 3 * 864e5).toISOString().slice(0, 10), F = fresh(last, seen, week), n = count(F); badge(n);
    if (open) { show(F, n ? 'New since your last visit' : 'All seen'); ring(); } else if (n) { show(F, seen ? 'New since your last visit' : 'New in the last days'); chime(); }
  }
  const find = document.getElementById('find'); if (!find) return;
  find.after(el('button', { id: 'bell', type: 'button', 'aria-label': 'What is new', title: 'What is new', onclick: () => card ? close() : look(true) })); document.getElementById('bell').innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17h14l-2-3v-4a5 5 0 0 0-10 0v4zM10 20h4M12 5V3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><i></i>';
  /* the list of languages needs the place; on a translated copy the card waits for a click */
  document.addEventListener('mfd-menu', () => { if (card) close(); }); if (/\.translate\.goog$/.test(location.hostname)) return;
  setTimeout(() => look(false), 2500); setInterval(() => { if (!document.hidden && !card) look(false); }, 9e5);
})();
