"""Ablation study on 40 simulated aircraft engines (NASA C-MAPSS FD002, data/real/cmapss.json): remaining flights from 14 sensors under six flight conditions.
Six parts of a simple method, every combination, 40 splits; the ten engines of a test are never seen in the training. Error: RMSE over all flights with at most 125 flights left.
Also: three classifiers for "fails within 30 flights", each engine judged by models that have never seen it.
Usage: python tools/params/ablate_engine.py   -> adds the part "engine" to data/ablation.json"""
import base64, json, os, warnings
import numpy as np
from sklearn.cluster import KMeans
from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import GaussianNB
from sklearn.ensemble import RandomForestClassifier
warnings.filterwarnings('ignore')
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); Q = json.load(open(ROOT + '/data/real/cmapss.json'))['fd002']
PARTS = [['cond', 'Flight condition taken out'], ['hist', 'Mean of the last 20 flights'], ['slope', 'Trend of the last 20 flights'], ['cap', 'Life capped at 125 in the training'], ['age', 'Number of flights so far'], ['curve', 'Curved model (squares)']]
n = sum(Q['len']); k = len(Q['cols']); A = (np.frombuffer(base64.b64decode(Q['data']), '<i2').reshape(-1, k)[:n].astype(float) + 32768) / 65535; lo, hi = np.array(Q['lo']), np.array(Q['hi']); A = lo + A * (hi - lo)
eng = np.repeat(np.arange(len(Q['len'])), Q['len']); t = np.concatenate([np.arange(1, l + 1) for l in Q['len']]); rul = np.concatenate([l - np.arange(1, l + 1) for l in Q['len']]); X, C = A[:, 3:], A[:, :3]
cond = KMeans(6, n_init=10, random_state=0).fit_predict(C / (C.std(0) + 1e-9)); print(X.shape, np.bincount(cond))
def roll(Z, w=20):
    """mean and slope over the last w flights of the same engine"""
    M, S = np.zeros_like(Z), np.zeros_like(Z)
    for e in np.unique(eng):
        ix = np.where(eng == e)[0]
        for j, i in enumerate(ix): B = Z[ix[max(0, j - w + 1):j + 1]]; M[i] = B.mean(0); u = np.arange(len(B)) - (len(B) - 1) / 2; S[i] = (u[:, None] * B).sum(0) / max(1e-9, (u ** 2).sum()) if len(B) > 2 else 0
    return M, S * w
def prepare(tr, on):
    Z = np.zeros_like(X); 
    for c in range(6) if on[0] else [None]:
        a = np.ones(len(X), bool) if c is None else cond == c; m, s = X[a & tr].mean(0), X[a & tr].std(0) + 1e-9; Z[a] = (X[a] - m) / s
    M, S = roll(Z); F = [M if on[1] else Z]
    if on[2]: F.append(S)
    if on[4]: F.append(t[:, None] / 100)
    F = np.hstack(F)
    if on[5]: F = np.hstack([F, F ** 2])
    return F
def ridge(F, y, lam=5.0): m, s = F.mean(0), F.std(0) + 1e-9; G = (F - m) / s; w = np.linalg.solve(G.T @ G + lam * np.eye(G.shape[1]), G.T @ (y - y.mean())); return lambda H: (H - m) / s @ w + y.mean()
g = np.random.default_rng(11); SP = [np.isin(eng, g.choice(40, 10, replace=False)) for _ in range(40)]; use = t >= 20; near = rul <= 125; V = np.zeros((40, 64)); blind = []
for i, te in enumerate(SP):
    tr = ~te & use; ev = te & use & near; blind.append(np.sqrt(np.mean((np.minimum(rul[tr], 125).mean() - rul[ev]) ** 2)))
    cache = {}
    for m in range(64):
        on = [m >> j & 1 for j in range(6)]; key = tuple(on[:3] + on[4:]); F = cache.get(key)
        if F is None: F = cache[key] = prepare(tr, on)
        y = np.minimum(rul, 125) if on[3] else rul; f = ridge(F[tr], y[tr].astype(float)); V[i, m] = np.sqrt(np.mean((np.clip(f(F[ev]), 0, None) - rul[ev]) ** 2))
S = [[round(float(V[:, m].mean()), 2), round(float(V[:, m].std(ddof=1)), 2)] for m in range(64)]; raw = {str(m): [round(float(v), 2) for v in V[:, m]] for m in [63] + [63 & ~(1 << j) for j in range(6)]}
print('full', S[63], [(PARTS[j][0], S[63 & ~(1 << j)][0]) for j in range(6)], 'best', min(S), bin(min(range(64), key=lambda m: S[m][0])), 'nothing', S[0], 'blind', np.mean(blind))
part = eng % 4; y2 = (rul <= 30).astype(int); P = {}
for name, mk in (('bayes', GaussianNB), ('logit', lambda: LogisticRegression(C=.3, max_iter=3000)), ('forest', lambda: RandomForestClassifier(200, min_samples_leaf=5, random_state=1, n_jobs=2))):
    p = np.zeros(len(y2))
    for q in range(4): tr = (part != q) & use; F = prepare(tr, [1, 1, 1, 0, 0, 0]); m = mk().fit(F[tr], y2[tr]); p[part == q] = m.predict_proba(F[part == q])[:, 1]
    P[name] = p; print(name, 'accuracy', np.mean((p > .5) == y2)[()].round(3))
ix = np.sort(np.random.default_rng(3).choice(np.where(use)[0], 700, replace=False)); D = json.load(open(ROOT + '/data/ablation.json'))
D['engine'] = {'note': 'made by tools/params/ablate_engine.py from data/real/cmapss.json; RMSE in flights on engines that were never trained on, 40 splits', 'parts': PARTS, 'splits': 40, 'blind': round(float(np.mean(blind)), 2), 'S': S, 'raw': raw, 'y': y2[ix].tolist(), 'prob': {k: [[round(float(1 - v), 3), round(float(v), 3)] for v in p[ix]] for k, p in P.items()}}
json.dump(D, open(ROOT + '/data/ablation.json', 'w'), separators=(',', ':')); print(os.path.getsize(ROOT + '/data/ablation.json'))
