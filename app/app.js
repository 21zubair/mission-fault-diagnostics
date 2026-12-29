/* Fault diagnosis trainer: lessons, quizzes with spaced review, and a small toolbox. No server, no tracking. */
(function () {
  'use strict';
  const L = window.LESSONS, app = document.getElementById('app'), by = Object.fromEntries(L.map(l => [l.id, l]));
  const SECTIONS = [['machines', 'Machines', 'How each machine works and which frequencies its faults create.'], ['signals', 'Signals', 'Turn a noisy trace into evidence.'],
    ['features', 'Features', 'Numbers that describe the state of a machine, up to entropy.'], ['learning', 'Learning', 'From nearest neighbours to foundation models, tested honestly.']];
  const COVER = { 'machines-bearing': 'ball', 'machines-gear': 'gear', 'machines-wind-turbine': 'wind', 'machines-aero-engine': 'airliner', 'machines-rotor': 'shaft' };   // larger drawings from art.js
  const sec = id => id.split('-')[0], topic = id => id.slice(id.indexOf('-') + 1);
  const el = Lab.el, DAY = 864e5, GAPS = [0, 1, 3, 7, 16, 35];                // days until a question returns
  const day = (t = new Date()) => Math.floor((t - t.getTimezoneOffset() * 6e4) / DAY);

  /* ---------- saved progress, on this device only ---------- */
  const KEY = 'fault-trainer-1';
  let S = { done: {}, box: {}, days: [] };
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.done && s.box) S = { days: [], ...s }; } catch { /* first visit, or storage is off */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* still works for this visit */ } badge(); };
  const due = () => Object.keys(S.box).filter(k => find(k) && S.box[k][1] <= day());
  const find = k => { const i = k.lastIndexOf(':'), q = by[k.slice(0, i)]?.quiz[+k.slice(i + 1)]; return q && { k, q, l: by[k.slice(0, i)] }; };
  function answer(k, right) { const b = right ? Math.min(5, (S.box[k]?.[0] ?? 0) + 1) : 0; S.box[k] = [b, day() + GAPS[b]]; if (!S.days.includes(day())) S.days = [...S.days, day()].slice(-400); save(); }
  function streak() { let n = 0, d = day(); if (!S.days.includes(d)) d--; while (S.days.includes(d)) { n++; d--; } return n; }
  function badge() { const n = due().length, b = document.getElementById('due'); b.hidden = !n; b.textContent = n; b.setAttribute('aria-label', n + ' questions due'); }

  /* ---------- text ---------- */
  const esc = t => t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
  function rich(t) {
    const math = [];
    t = t.replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (_, a, b) => { math.push(katex.renderToString(a || b, { displayMode: !!a, throwOnError: false })); return '\u0001' + (math.length - 1) + (a ? 'D' : 'I') + '\u0002'; });
    return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').split(/\n\n|(?=\u0001\d+D)|(?<=D\u0002)/).map(p => p.trim()).filter(Boolean)
      .map(p => /^\u0001\d+D\u0002$/.test(p) ? p : '<p>' + p.replace(/\n/g, '<br>') + '</p>').join('').replace(/\u0001(\d+)[DI]\u0002/g, (_, i) => math[i]);
  }
  const html = (tag, cls, h) => { const e = el(tag, cls ? { class: cls } : {}); e.innerHTML = h; return e; };
  const art = (id, cls) => { const m = COVER[id]; for (const s of ['machine', 'part']) if (m && Art.has(s, m)) return Art.svg(s, m, cls); return Art.svg('topic', topic(id), cls); };
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const show = (s, ...nodes) => { document.body.dataset.s = s; Lab.reset(); app.replaceChildren(...nodes); scrollTo(0, 0); };
  const btn = (text, cls, onclick) => el('button', { class: 'btn ' + cls, type: 'button', text, onclick });
  const OK = '<svg viewBox="0 0 16 16"><path d="M3 8.5l3.5 3.5L13 4.5"/></svg>';

  /* ---------- learn ---------- */
  function learn() {
    const n = L.filter(l => S.done[l.id]).length, next = L.find(l => !S.done[l.id]), hero = next || L[0], st = streak();
    const box = el('section', { class: 'start', 'data-s': sec(hero.id) }, html('div', 'in', `<div><h1>${n ? next ? 'Next: ' + esc(next.title) : 'All lessons finished' : 'Learn to hear what is wrong with a machine'}</h1>
      <p>${n ? next ? esc(next.hook) : 'Keep the knowledge fresh with a few review questions now and then.' : 'Short lessons, each with a working lab and a quiz. Start with a bearing, finish with entropy and honest machine learning.'}</p>
      <a class="btn" href="#${next ? next.id : 'review'}">${n ? next ? 'Continue' : 'Review' : 'Start with bearings'}</a>
      <div class="tally"><span><b>${n}</b> of ${L.length} lessons</span>${st ? `<span><b>${st}</b> ${st === 1 ? 'day' : 'days'} in a row</span>` : ''}</div></div><div class="pic">${art(hero.id)}</div>`));
    const secs = SECTIONS.map(([id, name, blurb]) => el('section', { class: 'sec', 'data-s': id }, html('div', 'in', `<h2>${name}</h2><p>${blurb}</p><ol class="trail">${L.filter(l => sec(l.id) === id).map(l => `
      <li class="${S.done[l.id] ? 'done' : l === next ? 'upnext' : ''}"><a href="#${l.id}">${Art.svg('topic', topic(l.id), 'still')}<div><b>${esc(l.title)}</b><span>${S.done[l.id] ? `Done, ${S.done[l.id][0]} of ${l.quiz.length} right` : `${l.quiz.length} questions`}</span></div><i>${S.done[l.id] ? OK : ''}</i></a></li>`).join('')}</ol>`)));
    const tail = el('footer', { class: 'in tail' });
    if (installer) tail.append(btn('Install the app', '', async () => { const p = installer; installer = null; p.prompt(); await p.userChoice; learn(); }));
    if (n || Object.keys(S.box).length) { let sure = false; const b = btn('Start over', '', () => { if (!sure) { sure = true; b.textContent = 'Erase all progress?'; return; } S = { done: {}, box: {}, days: [] }; save(); learn(); }); tail.append(b); }
    tail.append(html('p', '', 'Progress is kept on this device only. The labs use simulated signals. The full lessons, 100+ datasets and the paper library are on <a href="https://21zubair.github.io/mission-fault-diagnostics/#learning-trainer">Mission Fault Diagnostics</a>.'));
    show('world', box, ...secs, tail);
  }

  /* ---------- one question; calls done(right) once answered ---------- */
  function question(k, done) {
    const { q, l } = find(k), [text, answers, why] = q, right = answers[0], box = el('div', {}), opts = el('div', { class: 'opts' }), say = el('p', { class: 'why', 'aria-live': 'polite' });
    shuffle(answers).forEach(a => { const b = el('button', { type: 'button' }, el('span', { text: a })); b.onclick = () => {
      const ok = a === right;
      opts.querySelectorAll('button').forEach(o => { o.disabled = true; const is = o.firstChild.textContent === right; if (is) { o.className = 'yes'; o.append(el('em', { text: 'Right' })); } else if (o === b) { o.className = 'no'; o.append(el('em', { text: 'Not this' })); } });
      say.append(el('b', { text: ok ? 'Yes. ' : 'Here is why. ' }), why); answer(k, ok); done(ok); say.scrollIntoView({ block: 'nearest', behavior: Lab.still ? 'auto' : 'smooth' });
    }; opts.append(b); });
    box.append(el('p', { class: 'ask', text }), opts, say); box.dataset.lesson = l.id; return box;
  }

  /* ---------- a run of steps: used by lessons and by review ---------- */
  function run(section, steps, finish) {
    let i = 0; document.body.classList.add('busy');
    const marks = el('div', { class: 'steps', role: 'progressbar', 'aria-valuemin': 1, 'aria-valuemax': steps.length }, ...steps.map(() => el('i')));
    const x = el('button', { class: 'shut', type: 'button', 'aria-label': 'Close', text: '×', onclick: () => leave() });
    const stage = el('div', { class: 'stage' }), back = btn('Back', 'prev', () => { if (i) { i--; draw(); } }), go = btn('Next', 'fwd', () => { if (go.disabled) return; if (++i < steps.length) draw(); else { finish(stage, back, go); marks.querySelectorAll('i').forEach(m => m.className = 'on'); } });
    const kept = [];
    function draw() {
      go.disabled = false; back.hidden = !i; go.textContent = i === steps.length - 1 ? 'Finish' : 'Next';
      marks.querySelectorAll('i').forEach((m, j) => m.className = j <= i ? 'on' : ''); marks.setAttribute('aria-valuenow', i + 1);
      const fresh = !kept[i]; if (fresh) kept[i] = steps[i](ok => { kept[at].ok = ok; if (at === i) go.disabled = false; }); const at = i;
      if (steps[i].ask && kept[i].ok === undefined) go.disabled = true;
      stage.replaceChildren(kept[i]); if (fresh) Lab.mount(kept[i]); scrollTo(0, 0);
    }
    show(section, el('div', { class: 'bar' }, x, marks), stage, el('div', { class: 'foot2' }, el('div', {}, back, go))); draw();
    keys = e => { if (e.key === 'Escape') leave(); if (e.key === 'Enter' && !/^(BUTTON|A|INPUT|SELECT)$/.test(e.target.tagName)) go.click(); };
  }
  let keys = null; addEventListener('keydown', e => keys && keys(e));
  const leave = (to = 'learn') => { location.hash = to; shown = location.hash; route(); };

  function lesson(l) {
    const s = sec(l.id); let right = 0;
    const steps = [
      () => html('div', '', `<div class="cover">${art(l.id)}</div><h1>${esc(l.title)}</h1><p class="big">${esc(l.hook)}</p>`),
      () => { const d = html('div', '', `<h2>Try it</h2><p class="do">${esc(l.act)}</p>`); d.append(el('div', { 'data-lab': l.lab })); return d; },
      ...l.cards.map(([t, x]) => () => html('div', '', `<h2>${esc(t)}</h2><div class="text">${rich(x)}</div>`)),
      ...l.quiz.map((_, j) => { const f = done => question(l.id + ':' + j, ok => { if (ok) right++; done(ok); }); f.ask = true; return f; })];
    run(s, steps, (stage, back, go) => {
      const best = Math.max(right, S.done[l.id]?.[0] || 0); S.done[l.id] = [best, day()]; save();
      const next = L.find(n => !S.done[n.id]);
      stage.replaceChildren(html('div', 'end', `${art(l.id)}<p class="big"><b>${right} of ${l.quiz.length}</b>${right === l.quiz.length ? 'All right. These questions return in a few days.' : 'The ones you missed are waiting in Review.'}</p>`));
      back.hidden = false; back.textContent = 'All lessons'; back.onclick = e => { e.stopImmediatePropagation(); leave('learn'); }; go.textContent = next ? 'Next: ' + next.title : 'Done'; go.disabled = false;
      go.replaceWith(btn(go.textContent, 'fwd', () => leave(next ? next.id : 'learn'))); scrollTo(0, 0);
    });
  }

  /* ---------- review ---------- */
  function review() {
    const d = due(), learnt = Object.keys(S.box).filter(find), pool = d.length ? d : learnt;
    if (!learnt.length) return show('signals', html('div', 'in hd', '<h1>Review</h1><p>Finish a lesson first. Its questions then come back here: the ones you missed today, the others after 1, 3, 7, 16 and 35 days.</p><p><a class="btn" href="#machines-bearing">Start with bearings</a></p>'));
    const soon = Math.min(...learnt.map(k => S.box[k][1])) - day();
    const box = html('div', 'in hd', `<h1>Review</h1><p>${d.length ? `${d.length} ${d.length === 1 ? 'question is' : 'questions are'} due. Questions you get right wait longer each time.` : `Nothing is due today. The next question returns ${soon === 1 ? 'tomorrow' : `in ${soon} days`}. You can practise anyway.`}</p><p></p>`);
    box.lastElementChild.append(btn(d.length ? `Answer ${Math.min(10, d.length)} now` : 'Practise ' + Math.min(10, pool.length), 'go2', () => {
      let right = 0; const set = shuffle(pool).slice(0, 10);
      run('signals', set.map(k => { const f = done => { const q = question(k, ok => { if (ok) right++; done(ok); }); q.prepend(el('p', { class: 'src', text: find(k).l.title })); return q; }; f.ask = true; return f; }), (stage, back, go) => {
        stage.replaceChildren(html('div', 'end', `<p class="big"><b>${right} of ${set.length}</b>${right === set.length ? 'Well remembered.' : 'Missed questions stay in today’s list.'}</p>`)); back.hidden = true; go.replaceWith(btn('Done', 'fwd', () => leave('learn'))); });
    }));
    show('signals', box);
  }

  /* ---------- toolbox ---------- */
  const fmt = v => !isFinite(v) ? '–' : v >= 1000 ? Math.round(v).toLocaleString('en') : (+v.toPrecision(4)).toString();
  function tool(title, blurb, fields, calc) {
    const box = el('section', { class: 'tool' }, el('h2', { text: title }), el('p', { text: blurb })), f = el('div', { class: 'f' }), out = el('dl', { class: 'out' });
    const inputs = fields.map(([id, name, value, step]) => { const i = el('input', { type: 'number', inputmode: 'decimal', id: 't-' + title.split(' ')[0].toLowerCase() + '-' + id, value, step: step || 'any', min: 0, oninput: go }); f.append(el('label', {}, name, i)); return [id, i]; });
    function go() { const v = Object.fromEntries(inputs.map(([k, i]) => [k, i.valueAsNumber])); out.replaceChildren(...(Object.values(v).every(x => isFinite(x)) ? calc(v) : [['', 'Fill in every field.']]).map(([n, x, note]) => n ? el('div', {}, el('dt', { text: n }), el('dd', { text: x }), note ? el('span', { text: note }) : null) : el('div', { class: 'wide', text: x }))); }
    box.append(f, out); go(); return box;
  }
  function toolbox() {
    const head = html('div', 'in hd', '<h1>Toolbox</h1><p>The four sums you need most often. They work without a connection.</p>'), g = el('div', { class: 'in tools' });
    g.append(
      tool('Bearing frequencies', 'Outer ring fixed. Take both diameters in the same unit.', [['rpm', 'Shaft speed (rpm)', 1770], ['n', 'Rolling elements', 9, 1], ['d', 'Element diameter', 7.94], ['D', 'Pitch diameter', 39.04], ['a', 'Contact angle (°)', 0]], v => {
        if (v.d >= v.D || !v.d) return [['', 'The element diameter must be smaller than the pitch diameter.']];
        const fr = v.rpm / 60, r = v.d / v.D * Math.cos(v.a * Math.PI / 180), k = { BPFO: v.n / 2 * (1 - r), BPFI: v.n / 2 * (1 + r), BSF: v.D / 2 / v.d * (1 - r * r), FTF: (1 - r) / 2 };
        return Object.entries(k).map(([n, o]) => [n, fmt(o * fr) + ' Hz', fmt(o) + ' per turn']); }),
      tool('Gear mesh', 'One pair of gears on parallel shafts.', [['rpm', 'Pinion speed (rpm)', 1200], ['a', 'Pinion teeth', 20, 1], ['b', 'Wheel teeth', 41, 1]], v => { const f = v.rpm / 60;
        return [['Mesh frequency', fmt(v.a * f) + ' Hz'], ['Ratio', fmt(v.b / v.a)], ['Sidebands, pinion', fmt(f) + ' Hz apart'], ['Sidebands, wheel', fmt(f * v.a / v.b) + ' Hz apart']]; }),
      tool('Window length', 'Is your window long enough to separate two lines? Counted for a Hann window.', [['fs', 'Sampling rate (Hz)', 32000], ['n', 'Window (samples)', 1024, 1], ['rpm', 'Shaft speed (rpm)', 500], ['df', 'Gap to separate (Hz)', 5]], v => { const t = v.n / v.fs, need = Math.ceil(2 / v.df * v.fs);
        return [['Duration', fmt(t * 1000) + ' ms'], ['Shaft turns', fmt(t * v.rpm / 60)], ['', v.n >= need ? `Long enough: ${v.df} Hz needs ${need.toLocaleString('en')} samples.` : `Too short: to separate ${v.df} Hz you need ${need.toLocaleString('en')} samples.`]]; }),
      tool('Entropy patterns', 'Entropies that count patterns of classes need many more samples than possible patterns.', [['n', 'Window (samples)', 1024, 1], ['m', 'Pattern length m', 2, 1], ['c', 'Classes c', 3, 1], ['d', 'Channels coded together', 3, 1], ['l', 'Hierarchy levels', 3, 1]], v => { const p = v.c ** (v.m * v.d), s = Math.max(0, Math.floor(v.n / 2 ** v.l) - v.m + 1);
        return [['Possible patterns', fmt(p)], ['Samples at the last level', fmt(s)], ['', s >= 10 * p ? 'Good: at least ten samples per possible pattern.' : s >= p ? 'Tight: fewer than ten samples per possible pattern.' : 'Too few samples: the value is limited by the record length, not by the machine.']]; }));
    show('features', head, g);
  }

  /* ---------- routes ---------- */
  function route() {
    const h = location.hash.slice(1); keys = null; document.body.classList.remove('busy');
    const page = by[h] ? 'learn' : h === 'review' || h === 'toolbox' ? h : 'learn';
    document.querySelectorAll('#tabs a').forEach(a => a.hash === '#' + page ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    document.title = (by[h] ? by[h].title + ' | ' : '') + 'Fault diagnosis trainer';
    by[h] ? lesson(by[h]) : h === 'review' ? review() : h === 'toolbox' ? toolbox() : learn();
  }
  let installer = null, shown = null;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); installer = e; if (page() === 'learn') learn(); });
  const page = () => location.hash.slice(1) || 'learn';
  addEventListener('hashchange', () => { if (shown === location.hash) return; shown = location.hash; route(); });
  badge(); shown = location.hash; route();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http') && document.querySelector('link[rel=manifest]')) navigator.serviceWorker.register('sw.js').catch(() => { /* the app still works online */ });
})();
