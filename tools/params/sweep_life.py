"""Parameter study of the remaining life of turbofan engines on NASA C-MAPSS FD001 (100 engines, simulated).
Whole engines are kept apart: 70 for training, 30 for the test, each test engine cut at a random flight; 10 repetitions.
Usage: python tools/params/sweep_life.py data/real/cmapss.json out.json"""
import json, sys, time
import numpy as np
from sklearn.preprocessing import StandardScaler, PolynomialFeatures
from sklearn.linear_model import Ridge
from sklearn.ensemble import HistGradientBoostingRegressor, RandomForestRegressor
from sklearn.neighbors import KNeighborsRegressor
from sklearn.pipeline import make_pipeline
D = json.load(open(sys.argv[1]))['fd001']; print({k: (len(v) if hasattr(v, '__len__') else v) for k, v in D.items()})
import base64
raw = np.frombuffer(base64.b64decode(D['data']), '<i2').astype(float); ns = len(D['cols']); raw = raw.reshape(-1, ns); lo, hi = np.array(D['lo']), np.array(D['hi']); u = (raw - raw.min(0)) / (raw.max(0) - raw.min(0) + 1e-12)
E_ = np.cumsum([0] + D['len']); ENG = [u[a:b] for a, b in zip(E_[:-1], E_[1:])]; assert E_[-1] == len(raw), (E_[-1], raw.shape)
def feats(e, t, w):
    """Mean and slope of the last w flights before flight t, for each sensor."""
    q = e[max(0, t - w):t]; m = q.mean(0); x = np.arange(len(q)) - (len(q) - 1) / 2; return np.r_[m, (x[:, None] * q).sum(0) / max((x ** 2).sum(), 1)]
def nasa(d): return float(np.where(d < 0, np.exp(-d / 13) - 1, np.exp(d / 10) - 1).sum())
MOD = {'Linear': lambda i: make_pipeline(StandardScaler(), Ridge(1.)), 'With squares': lambda i: make_pipeline(StandardScaler(), PolynomialFeatures(2), Ridge(100.)), 'Neighbours': lambda i: make_pipeline(StandardScaler(), KNeighborsRegressor(15)), 'Forest': lambda i: RandomForestRegressor(60, min_samples_leaf=5, max_features=.4, random_state=i, n_jobs=1), 'Boosted trees': lambda i: HistGradientBoostingRegressor(max_iter=120, learning_rate=.08, random_state=i)}
def score(w=30, cap=125, model='With squares', train=70, reps=10, noise=0., cut=None):
    v = []
    for r in range(reps):
        g = np.random.default_rng(r); p = g.permutation(100); tr, te = p[30:30 + train], p[:30]; A, b = [], []
        for i in tr:
            e = ENG[i] + noise * g.normal(size=ENG[i].shape); n = len(e)
            for t in range(min(20, n - 1), n + 1, 3): A.append(feats(e, t, w)); b.append(min(n - t, cap) if cap else n - t)
        Z, c = [], []
        for i in te:
            e = ENG[i] + noise * g.normal(size=ENG[i].shape); n = len(e); t = int(g.integers(int(.35 * n), n - 5)) if cut is None else max(20, n - cut); Z.append(feats(e, t, w)); c.append(n - t)
        m = MOD[model](r).fit(np.array(A), np.array(b)); f = np.clip(m.predict(np.array(Z)), 0, cap or 400); c = np.array(c); d = f - (np.minimum(c, cap) if cap else c); full = f - c; v.append([np.sqrt((d ** 2).mean()), nasa(full), np.sqrt((full ** 2).mean()), np.mean(full > 0)])
    v = np.array(v); return [round(float(v[:, 2].mean()), 2), round(float(v[:, 2].std(ddof=1)), 2), round(float(v[:, 0].mean()), 2), round(float(v[:, 3].mean()), 3)]
T = time.time(); O = dict(note='made by tools/params/sweep_life.py; y = [RMSE against the true life, its scatter over 10 repetitions, RMSE against the capped target, share predicted too long]', sweeps={})
def one(k, title, vals, **f): O['sweeps'][k] = dict(p=title, x=vals, y=[score(**{**f, k: v}) for v in vals]); print(k, O['sweeps'][k]['y'], round(time.time() - T), 's', flush=True)
one('w', 'flights that the model looks back', [1, 5, 10, 20, 30, 50, 80]); one('cap', 'upper limit of the target (0: none)', [50, 75, 100, 125, 150, 200, 0]); one('train', 'engines in the training', [3, 5, 10, 20, 40, 70]); one('noise', 'added sensor noise (share of the range)', [0, .05, .1, .2, .4]); one('cut', 'flights before the end', [150, 120, 90, 60, 30, 15, 5]); one('model', 'model', list(MOD))
O['wm'] = dict(a=['model', ['Linear', 'With squares', 'Boosted trees']], b=['flights back', [1, 5, 10, 20, 30, 50]], S=[[score(w=w, model=m, reps=5)[0] for w in [1, 5, 10, 20, 30, 50]] for m in ['Linear', 'With squares', 'Boosted trees']]); print(O['wm'])
json.dump(O, open(sys.argv[2], 'w')); print('done', round(time.time() - T))
