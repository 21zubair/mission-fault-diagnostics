/* Machine atlas labs: one interactive scene for every machine, and the size and speed map. */
(function () {
  'use strict';
  const D = DSP, { build, plot, heat, color, define, short, el } = Lab, TAU = D.TAU, G = .22;
  const big = v => v >= 1e6 ? (v / 1e6).toLocaleString('en', { maximumFractionDigits: 1 }) + ' million' : v >= 10 ? Math.round(v).toLocaleString('en') : +v.toPrecision(2);
  const secs = s => s >= 86400 ? (s / 86400).toFixed(1) + ' days' : s >= 90 ? (s / 60).toFixed(0) + ' minutes' : s >= 1 ? s.toFixed(1) + ' seconds' : s >= 1e-3 ? +(s * 1000).toPrecision(2) + ' ms' : +(s * 1e6).toPrecision(2) + ' µs';
  const hz = f => f >= 1000 ? +(f / 1000).toPrecision(3) + ' kHz' : f >= .1 ? +f.toPrecision(3) + ' Hz' : 'once in ' + secs(1 / f);

  /* One part, seen by a sensor, in shaft turns. spr = samples per turn. */
  function partSignal(p, bad) {
    const spr = p.n > 28 && /blade|gear|impeller/.test(p.type) ? 512 : 128, N = spr === 512 ? 16384 : 8192, x = new Float64Array(N), r = D.rng(p.n * 31 + p.id.length), n = p.n, order = [], top = {}, s = (k, a, u, q) => a * Math.sin(TAU * k * u + (q || 0));
    const near = u => { const d = u - Math.round(u); return Math.exp(-((d * 16) ** 2)); }; let noise = .1, last = -1, amp = 1, bpfo = n / 2 * (1 - G);
    for (let i = 0; i < N; i++) {
      const u = i / spr; let v = s(1, .1, u);
      switch (p.type) {
        case 'blade': v += s(n, .5, u) + s(2 * n, .16, u, 1); if (bad) v += s(1, .6, u) - 1.5 * near(u) * Math.cos(TAU * n * u); break;
        case 'impeller': v += s(n, .45, u) + s(2 * n, .16, u, 1); if (bad) noise = .5 + .4 * Math.max(0, Math.sin(TAU * n * u)); break;
        case 'gear': v += (1 + (bad ? 1.4 * near(u) : 0)) * (s(n, .5, u, bad ? .8 * near(u) : 0) + s(2 * n, .15, u)); break;
        case 'bearing': if (bad) { const k = Math.floor(u * bpfo); if (k !== last) { last = k; amp = .8 + .4 * r(); } const d = (u * bpfo - k) / bpfo; v += 1.7 * amp * Math.exp(-d * 30) * Math.sin(TAU * 38 * d); } break;
        case 'couple': v += s(1, .1, u); if (bad) v += s(2, .7, u, .6) + s(1, .25, u) + s(3, .2, u); break;
        case 'piston': { const c = n / 2; for (let k = 0; k < n; k++) { const ph = (u / 2 + k / n) % 1, a = bad && k === 0 ? .25 : 1; v += .9 * a * Math.exp(-ph * 2 * n * 1.6) * Math.sin(TAU * ph * 2 * c * 1.5); } break; }
        case 'motor': v += s(2, .3, u) + s(4, .1, u); if (bad) v = v * (1 + .7 * Math.sin(TAU * .125 * u)) + s(2, .35, u); break;
        case 'journal': v += s(1, .25, u); if (bad) v += s(.45, .85, u); break;
        default: if (bad) v += s(1, .95, u) + s(2, .16, u, 1);
      }
      x[i] = v + noise * r.n();
    }
    const M = (o, label, hot) => order.push({ x: o, label, color: color(hot && bad ? 'fault' : 'muted'), width: hot && bad ? 2 : 1.4 }); let spec, lim, title = 'Spectrum', tone = 1, toneName = 'Once per turn';
    if (p.type === 'bearing') { const sp = D.spectrum(D.envelope(D.bandpass(x, spr, 28, 48)), spr); spec = sp; lim = bpfo * 3.6; title = 'Envelope spectrum'; M(1, 'shaft'); [1, 2, 3].forEach(k => M(k * bpfo, k > 1 ? k + '×' : 'BPFO', 1)); tone = bpfo; toneName = 'Impacts at a spot on the outer race'; }
    else { spec = D.spectrum(x, spr); if (/blade|impeller/.test(p.type)) { lim = 2.5 * n; M(1, '1×', p.type === 'blade'); M(n, 'blade-pass', p.type === 'impeller'); M(2 * n, '2×'); tone = n; toneName = 'Blades passing'; } else if (p.type === 'gear') { lim = 1.6 * n; M(n, 'mesh'); for (const k of [-3, -2, -1, 1, 2, 3]) if (bad) M(n + k, '', 1); tone = n; toneName = 'Teeth meeting'; } else if (p.type === 'piston') { lim = Math.max(6, n * 1.6); M(n / 2, 'firing'); M(.5, '½×', 1); tone = n / 2; toneName = 'Cylinders firing'; } else if (p.type === 'journal') { lim = 4; M(1, '1×'); M(.45, 'whirl', 1); if (bad) { tone = .45; toneName = 'Oil whirl'; } } else if (p.type === 'motor') { lim = 6; M(2, '2×', 1); M(1.875, '', 1); M(2.125, '', 1); tone = 2; toneName = 'Magnetic pull'; } else { lim = 5; M(1, '1×', p.type === 'rotor'); M(2, '2×', p.type === 'couple'); if (p.type === 'couple') { tone = 2; toneName = 'Two bumps per turn'; } } }
    return { x, spr, spec, lim, title, marks: order, tone, toneName };
  }

  let audio = null; const hush = () => { if (audio) { try { audio.src.stop(); } catch (e) { } audio = null; } };
  window.Fleet = { hush };
  define('fleet', (host, data) => {
    const F = App.fleet.machines.find(m => m.id === data.machine); let part = F.parts[0], sig = {};
    const L = build(host, { id: 'fleet', controls: [{ id: 'cond', type: 'seg', label: 'Condition', value: 'good', options: [['good', 'Healthy'], ['bad', 'Damaged']] }, { id: 'sp', label: 'Speed', min: 30, max: 120, step: 5, value: 100, unit: '%' }] });
    const scene = el('div', { class: 'scene' }), pickBar = el('div', { class: 'pick', role: 'group', 'aria-label': 'Choose a part' }), rip = el('div', { class: 'rip', hidden: '' }, el('i'), el('i'), el('i')); scene.innerHTML = Art.svg('machine', F.id, '', App.esc(F.name)); scene.append(rip);
    const all = []; F.parts.forEach((p, i) => { const a = el('button', { type: 'button', 'data-n': i + 1, 'aria-label': p.name, onclick: () => choose(p) }); a.style.left = p.at[0] / 2.4 + '%'; a.style.top = p.at[1] / 1.6 + '%'; scene.append(a); const b = el('button', { type: 'button', onclick: () => choose(p) }); b.innerHTML = Art.svg('part', p.icon) + `<span>${i + 1}. ${App.esc(p.name)}</span>`; pickBar.append(b); all.push([p, a, b]); });
    const left = el('div', {}, scene, pickBar), c = L.canvas(610, 'Time signal, spectrum and time-frequency map of the chosen part'); L.layout(left, c); host.querySelector('.machine').classList.add('v');
    const listen = el('button', { class: 'btn', type: 'button', text: 'Listen to a simulation', onclick: () => { if (audio) { hush(); listen.textContent = 'Listen to a simulation'; L.tell(words()); } else play(); } }); L.bar.insertBefore(listen, L.bar.querySelector('.play'));
    const bad = () => L.v.cond === 'bad', get = () => sig[part.id + bad()] ??= partSignal(part, bad()), rps = () => part.rpm / 60 * L.v.sp / 100;
    function play() { try { hush(); const s = get(), ctx = window._mfdAudio ??= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); const f = rps(), want = f * s.spr, fs = Math.max(8000, Math.min(48000, want)), lo = 60 / s.tone, turn = Math.max(fs / s.spr, 0), n = s.x.length, buf = ctx.createBuffer(1, n, fs), d = buf.getChannelData(0); let mx = 0; for (const v of s.x) mx = Math.max(mx, Math.abs(v)); for (let i = 0; i < n; i++) { const e = Math.min(1, i / 300, (n - i) / 300); d[i] = s.x[i] / mx * .6 * e; } const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true; const g = ctx.createGain(); g.gain.value = .5; src.connect(g).connect(ctx.destination); src.start(); audio = { src }; listen.textContent = 'Stop sound'; const k = turn / f; L._x = k > 1.2 ? ` <b>Sound:</b> simulated, played ${big(k)} times faster than real, or you could not hear it.` : k < .85 ? ` <b>Sound:</b> simulated, played ${big(1 / k)} times slower than real.` : ' <b>Sound:</b> simulated, at real speed.'; L.tell(words()); } catch (e) { L.tell('This browser does not allow sound here.'); } }
    const words = () => { const s = get(), f = rps(); return (bad() ? `<b>${App.esc(part.name)}, damaged.</b> ${App.esc(part.fails)} <b>How you find it:</b> ${App.esc(part.found)}` : `<b>${App.esc(part.name)}, healthy.</b> At ${big(part.rpm * L.v.sp / 100)} rpm one turn takes ${secs(1 / f)}. ${s.toneName}: ${hz(f * s.tone)}.`) + (audio ? L._x || '' : ''); };
    function refresh() { all.forEach(([p, a, b]) => { a.setAttribute('aria-pressed', p === part); b.setAttribute('aria-pressed', p === part); }); scene.querySelectorAll('[data-p]').forEach(n => { const on = n.dataset.p === part.id; n.classList.toggle('on', on); n.classList.toggle('bad', on && bad()); }); rip.hidden = !bad(); rip.style.left = part.at[0] / 2.4 + '%'; rip.style.top = part.at[1] / 1.6 + '%'; scene.style.setProperty('--k', (100 / L.v.sp).toFixed(2)); if (audio) play(); L.dirty = true; }
    function choose(p) { part = p; refresh(); L.playing || L.draw(L.t, 0); }
    L.onchange = refresh; refresh();
    L.bar.querySelector('.play').addEventListener('click', () => scene.classList.toggle('still', !L.playing));
    L.draw = t => { const s = get(), g = L.begin(c), n = 4 * s.spr, off = Math.floor(((t * .5 * L.v.sp / 100) % (s.x.length / s.spr - 5)) * s.spr), ys = s.x.subarray(off, off + n); plot(g, { x: 0, y: 0, w: g.w, h: 176, ys, color: color(bad() ? 'fault' : 'c1'), xlim: [0, 4], ylim: [-2.7, 2.7], yticks: 0, title: 'Time: vibration at this part', xlabel: 'Shaft turns', hover: false }); let mx = .02; s.spec.f.forEach((f, i) => { if (f > .2 && f < s.lim && s.spec.a[i] > mx) mx = s.spec.a[i]; }); const f1 = rps(); plot(g, { x: 0, y: 186, w: g.w, h: 242, xs: s.spec.f, ys: s.spec.a, xlim: [0, s.lim], ylim: [0, mx * 1.45], yticks: 0, title: 'Frequency: ' + s.title.toLowerCase(), xlabel: 'Multiples of shaft speed', marks: s.marks, snap: true, tip: a => +a.toFixed(2) + '×, ' + hz(a * f1) }); const T = s.lim > 20 ? 6 : 16; s.tf ??= D.stft(s.x.subarray(0, T * s.spr), s.spr, part.type === 'bearing' ? 32 : T > 6 ? 256 : 64, Math.max(2, Math.round(T * s.spr / 260))); const top = part.type === 'bearing' ? 60 : Math.max(5, s.lim), b = plot(g, { x: 0, y: 434, w: g.w, h: 174, ys: [], xlim: [0, T], ylim: [0, top], yfmt: v => v > top * .94 ? '' : short(v), title: 'Time and frequency together', xlabel: 'Shaft turns', hover: false }); heat(g, b, s.tf.cols, top, s.tf.df); L.tell(words()); };
  });

  /* ---------- size and speed ---------- */
  define('sizespeed', host => {
    const box = el('div', { class: 'size' }); host.className = ''; host.append(box); const M = App.fleet.machines;
    const draw = () => { const W = box.clientWidth, sm = W < 700, H = sm ? 1000 : 860, L = 64, T = 14, R = 16, B = 52, tw = sm ? 38 : 60, th = tw * 2 / 3, x0 = Math.log10(.02), x1 = Math.log10(5e8), y0 = Math.log10(.35), y1 = Math.log10(8e5), X = k => L + (Math.log10(k) - x0) / (x1 - x0) * (W - L - R), Y = v => T + (y1 - Math.log10(v)) / (y1 - y0) * (H - T - B);
      const P = M.map(m => ({ m, x: X(m.kg), y: Y(m.rpm), tx: X(m.kg), ty: Y(m.rpm) })); for (let it = 0; it < 500; it++) { P.forEach((a, i) => P.forEach((b, j) => { if (j <= i) return; const dx = b.x - a.x, dy = b.y - a.y, ox = tw + 5 - Math.abs(dx), oy = th + 5 - Math.abs(dy); if (ox > 0 && oy > 0) { if (ox / tw < oy / th) { const s = (dx < 0 ? -1 : 1) * ox * .27; a.x -= s; b.x += s; } else { const s = (dy < 0 ? -1 : 1) * oy * .27; a.y -= s; b.y += s; } } })); P.forEach(p => { if (it < 380) { p.x += (p.tx - p.x) * .02; p.y += (p.ty - p.y) * .02; } p.x = Math.max(L + tw / 2, Math.min(W - tw / 2, p.x)); p.y = Math.max(T + th / 2, Math.min(H - B - th / 2, p.y)); }); }
      const kg = [[.1, '100 g'], [10, '10 kg'], [1e3, '1 t'], [1e5, '100 t'], [1e7, '10,000 t']], rp = [[.5, '0.5'], [3, '3'], [30, '30'], [300, '300'], [3000, '3,000'], [3e4, '30,000'], [3e5, '300,000']]; box.innerHTML = `<svg class="ax" height="${H}" viewBox="0 0 ${W} ${H}" font-size="14.5" fill="var(--muted)">${kg.map(([v, t]) => `<path d="M${X(v)} ${T}V${H - B}" stroke="var(--grid)"/><text x="${X(v)}" y="${H - B + 19}" text-anchor="middle">${t}</text>`).join('')}${rp.map(([v, t]) => `<path d="M${L} ${Y(v)}H${W - R}" stroke="var(--grid)"/><text x="${L - 8}" y="${Y(v) + 5}" text-anchor="end">${t}</text>`).join('')}<text x="${(W + L) / 2}" y="${H - 8}" text-anchor="middle" fill="var(--ink)">Mass of the whole machine</text><text x="4" y="12" fill="var(--ink)">Turns per minute</text>${P.map(p => `<path d="M${p.tx} ${p.ty}L${p.x} ${p.y}" stroke="var(--muted)" opacity=".5"/><circle cx="${p.tx}" cy="${p.ty}" r="2.5"/>`).join('')}</svg>` + P.map(p => `<a href="#machine-${p.m.id}" data-g="${p.m.group}" title="${App.esc(p.m.name)}: ${App.esc(p.m.mass)}, about ${big(p.m.rpm)} rpm" aria-label="${App.esc(p.m.name)}" style="left:${p.x - tw / 2}px;top:${p.y - th / 2}px;width:${tw}px">${Art.svg('machine', p.m.id)}</a>`).join(''); };
    let w = 0; new ResizeObserver(() => { if (box.clientWidth && box.clientWidth !== w) { w = box.clientWidth; draw(); } }).observe(box);
  });
})();
