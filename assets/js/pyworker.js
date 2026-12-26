/* Python in a background thread (Pyodide). The page stays quick, and Stop ends the thread. Everything is loaded from this website, nothing from elsewhere. */
import { loadPyodide } from '../vendor/pyodide/pyodide.mjs';
const say = (t, o = {}, tr) => postMessage({ t, ...o }, tr || []); let py, base;
const RUNNER = `
import sys, io, json, time, traceback, builtins, os
sys.path.insert(0, '/home/pyodide'); os.environ['MPLBACKEND'] = 'agg'
class _Out(io.TextIOBase):
    def __init__(s, err): s.err = err; s.n = 0
    def write(s, x):
        s.n += len(x); _steps_out[0] += len(x) if not s.err else 0
        if s.n < 200000: _send('out', x, s.err)
        elif s.n - len(x) < 200000: _send('out', '\\n... output cut after 200,000 characters\\n', s.err)
        return len(x)
    def flush(s): pass
_steps_out = [0]
def _short(v, n=70):
    try:
        import numpy as np
        if isinstance(v, np.ndarray): r = f"array {v.shape} " + np.array2string(v.ravel()[:4], precision=3, separator=', ') + (' ...' if v.size > 4 else '')
        elif isinstance(v, (float, np.floating)): r = f"{v:.6g}"
        else: r = repr(v)
    except ImportError: r = f"{v:.6g}" if isinstance(v, float) else repr(v)
    except Exception: r = '<' + type(v).__name__ + '>'
    r = ' '.join(r.split()); return r if len(r) <= n else r[:n - 1] + '…'
def _vars(d):
    import types
    return [[k, type(v).__name__, _short(v)] for k, v in list(d.items()) if not k.startswith('_') and not isinstance(v, (types.ModuleType, type)) and not (callable(v) and not hasattr(v, 'shape'))][:40]
def _flush():
    p = sys.modules.get('matplotlib.pyplot')
    if not p: return
    for n in p.get_fignums():
        f = p.figure(n); b = io.BytesIO(); f.savefig(b, format='png', dpi=130, facecolor=f.get_facecolor()); _fig(b.getvalue()); p.close(f)
def _style(c):
    import matplotlib as m, matplotlib.pyplot as p
    m.rcParams.update({'figure.facecolor': c['bg'], 'axes.facecolor': c['bg'], 'savefig.facecolor': c['bg'], 'text.color': c['ink'], 'axes.labelcolor': c['ink'], 'xtick.color': c['muted'], 'ytick.color': c['muted'], 'axes.edgecolor': c['muted'], 'grid.color': c['grid'], 'legend.facecolor': c['bg'], 'legend.edgecolor': c['grid'], 'axes.spines.top': False, 'axes.spines.right': False, 'axes.prop_cycle': m.cycler(color=c['cycle'])})
    p.show = lambda *a, **k: _flush()
    import warnings; warnings.filterwarnings('ignore', category=m.MatplotlibDeprecationWarning)
def _input(*a): raise RuntimeError('input() does not work in this window. Write the value into the code instead.')
def _run(src, trace, colours):
    builtins.input = _input; so, se = sys.stdout, sys.stderr; sys.stdout, sys.stderr = _Out(False), _Out(True); _steps_out[0] = 0
    c = json.loads(colours); g = {'__name__': '__main__', '__builtins__': builtins}; steps = []; res = {}
    if 'matplotlib' in src: _style(c)
    for k in ('mission', 'faultlab', 'signals', 'entropy', 'features', 'learning', 'evaluation', 'prognosis'): sys.modules.pop(k, None)
    t = time.perf_counter()
    try:
        code = compile(src, '<your code>', 'exec')
        if trace:
            def tr(f, ev, a):
                if f.f_code.co_filename != '<your code>': return None
                if ev in ('line', 'return'):
                    if len(steps) >= 1500: sys.settrace(None); return None
                    steps.append([f.f_lineno, ev, f.f_code.co_name, _vars(f.f_locals), _steps_out[0]])
                return tr
            sys.settrace(tr)
        try: exec(code, g)
        finally: sys.settrace(None)
        _flush()
    except BaseException as e:
        _flush(); tb = traceback.extract_tb(e.__traceback__); mine = [x for x in tb if x.filename == '<your code>']
        res['error'] = dict(type=type(e).__name__, text=str(e), line=getattr(e, 'lineno', None) if isinstance(e, SyntaxError) else (mine[-1].lineno if mine else None), inside=tb[-1].name if tb and tb[-1].filename != '<your code>' else '', names=[k for k in {**vars(builtins), **g} if not k.startswith('_')], keys=[])
    finally: sys.stdout, sys.stderr = so, se
    res.update(ms=round((time.perf_counter() - t) * 1000), vars=_vars(g), steps=steps); return json.dumps(res)
`;
onmessage = async e => {
  const m = e.data;
  try {
    if (m.t === 'start') { base = m.base; say('status', { text: 'Starting Python. The first time this loads about 15 MB.' }); py = await loadPyodide({ indexURL: new URL('../vendor/pyodide/', import.meta.url).href }); py.globals.set('_send', (k, x, err) => say('out', { x, err })); py.globals.set('_fig', b => { const u = b.toJs(); say('fig', { png: u }, [u.buffer]); }); py.runPython(RUNNER); say('ready'); }
    if (m.t === 'file') { py.FS.writeFile('/home/pyodide/' + m.name, new Uint8Array(m.data)); say('filed', { name: m.name }); }
    if (m.t === 'run') {
      const need = [...py.pyodide_py ? [] : [], ...m.packages]; if (need.length) { say('status', { text: 'Loading ' + need.join(', ') + '…' }); await py.loadPackage(need, { messageCallback: () => { }, errorCallback: x => say('out', { x: x + '\n', err: true }) }); }
      say('status', { text: 'Running…' }); const r = py.globals.get('_run')(m.code, !!m.trace, JSON.stringify(m.colours)); say('done', { r: JSON.parse(r) });
    }
  } catch (x) { say('crash', { text: String(x.message || x) }); }
};
