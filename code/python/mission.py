"""The real data of Mission Fault Diagnostics, one line each. Works in the code window and on your computer (inside the cloned folder).

    from mission import recordings, recording, feature_table, load_split, wind_turbine, engines
    x, fs = recording('o1')              # acceleration in g, samples per second
    X, y, info = feature_table()         # 448 windows, 29 features, classes 0 healthy, 1 outer race, 2 inner race
    days, data = wind_turbine()          # 50 days of one bearing in a real wind turbine
    e = engines()                        # simulated aircraft engines until failure (NASA C-MAPSS FD001)

Sources and licences: data/real/README.md. Bearing and wind data: CC BY-NC-SA 4.0, so not for commercial use.
"""
import json, os, wave
import numpy as np

def _find(name):
    here = os.path.dirname(os.path.abspath(__file__))
    for p in (name, os.path.join(here, '..', '..', 'data', 'real', name), os.path.join(here, '..', '..', 'data', 'real', 'mfpt', name)):
        if os.path.exists(p): return p
    raise FileNotFoundError(f'{name} is not here. On your computer, run this inside the cloned repository.')

def _json(name): return json.load(open(_find(name)))

SHAFT, BPFO, BPFI = 25.0, 81.125, 118.875          # MFPT rig: shaft speed and fault frequencies in Hz

def recordings():
    """List of (name, class, load in lb)."""
    return [(r['id'], r['cls'], r['load']) for r in _json('mfpt.json')['records']]

def recording(name):
    """One real bearing recording: (acceleration in g, samples per second)."""
    r = {r['id']: r for r in _json('mfpt.json')['records']}
    if name not in r: raise KeyError(f"{name!r}. Choose one of: {', '.join(r)}")
    w = wave.open(_find(name + '.wav')); return np.frombuffer(w.readframes(w.getnframes()), '<i2') * r[name]['scale'], w.getframerate()

def feature_table():
    """X (windows x features), y (0 healthy, 1 outer race, 2 inner race), info with 'features', 'classes', and per window 'name' (of the recording) and 'load'."""
    d = _json('mfpt.json'); W = d['windows']; R = d['records']; names = sorted({r['cls'] for r in R}, key=lambda c: ['healthy', 'outer', 'inner'].index(c.split()[0]) if c.split()[0] in ('healthy', 'outer', 'inner') else 9)
    return np.array([w[1:] for w in W], float), np.array([names.index(R[w[0]]['cls']) for w in W]), dict(features=d['features'], classes=names, recording=np.array([w[0] for w in W]), name=np.array([R[w[0]]['id'] for w in W]), load=np.array([R[w[0]]['load'] for w in W]))

def load_split(info, up=True):
    """Fair test: train at light load (100 lb and less) and test at heavy load (250 lb and more), or the other way round with up=False.
    Returns the row numbers for training and for testing. The healthy bearing was recorded at one load only: recording h1 trains, h3 tests."""
    w = info['name']; v = np.array([n[1:2] == 'v' for n in w]); light, heavy = v & (info['load'] <= 100), v & (info['load'] >= 250); a, b = (light, heavy) if up else (heavy, light)
    return np.where(a | (w == 'h1'))[0], np.where(b | (w == 'h3'))[0]

def wind_turbine():
    """Days, and a dictionary: 'line' (height at the inner race frequency), 'speed' in Hz and all features by name."""
    d = _json('wind.json'); F = np.array(d['features'], float); return np.array(d['days']), dict(line=np.array(d['line']), speed=np.array(d['fr']), **{k: F[:, i] for i, k in enumerate(d['ids'])})

def engines():
    """Simulated turbofan engines: dictionary as stored in data/real/cmapss.json, set FD001."""
    return _json('cmapss.json')['fd001']
