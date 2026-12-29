"""Parameter study of selection, classical models and split, on the 121 calculated features of the public MFPT recordings (data/real/featx.json).
Fair test: whole recordings are kept apart. Each of three parts holds one healthy recording and a share of the damaged ones; train on two parts, test on the third; repeated with other shares.
Noise is added to the signals before the features are calculated (tools/params/noisy.js), so that the task is not trivial.
Usage: python tools/params/sweep_models.py features.json out.json"""
import json, sys, time, warnings
import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.metrics import f1_score
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier, HistGradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis
from sklearn.neural_network import MLPClassifier
from sklearn.naive_bayes import GaussianNB
from sklearn.feature_selection import f_classif, mutual_info_classif
warnings.filterwarnings('ignore')
D = json.load(open(sys.argv[1])); X = np.array(D['X'], float); y = np.array(D['y']); rec = np.array(D['rec']); ids = D['ids']; load = np.array(D['load'])
ok = np.isfinite(X).all(0) & (X.std(0) > 1e-12); X = X[:, ok]; ids = [i for i, o in zip(ids, ok) if o]
print(X.shape, np.bincount(y), len(set(rec)))
def splits(reps, seed=0):
    """Whole recordings apart: three parts, each with every class."""
    out = []
    for r in range(reps):
        g = np.random.default_rng(seed + r); part = {}
        for c in range(3):
            R = g.permutation(sorted(set(rec[y == c])))
            for i, q in enumerate(R): part[q] = i % 3
        p = np.array([part[q] for q in rec]); out += [(np.where(p != k)[0], np.where(p == k)[0]) for k in range(3)]
    return out
def random_splits(reps, seed=0):
    out = []
    for r in range(reps):
        p = np.random.default_rng(seed + r).permutation(len(y)) % 3; out += [(np.where(p != k)[0], np.where(p == k)[0]) for k in range(3)]
    return out
F1 = lambda a, b: f1_score(a, b, average='macro')
def run(make, S, cols=None, reps_seed=False):
    v = []
    for i, (tr, te) in enumerate(S):
        A = X[:, cols] if cols is not None else X; m = make_pipeline(StandardScaler(), make(i) if reps_seed else make()); m.fit(A[tr], y[tr]); v.append(F1(y[te], m.predict(A[te])))
    r = np.array(v).reshape(-1, 3).mean(1)  # one value for each repetition
    return [round(float(r.mean()), 4), round(float(r.std(ddof=1)), 4)]
S = splits(10); SR = random_splits(10); O = {'note': 'made by tools/params/sweep_models.py', 'features': len(ids), 'windows': len(y), 'snr': D['snr'], 'W': D['W'], 'reps': 10}; T = time.time()
def one(name, title, param, vals, make, S=S, seed=False, both=False):
    O[name] = dict(name=title, p=param, x=vals, y=[run(lambda *a, v=v: make(v, *a), S, reps_seed=seed) for v in vals])
    if both: O[name]['r'] = [run(lambda *a, v=v: make(v, *a), SR, reps_seed=seed) for v in vals]
    print(name, O[name]['y'], round(time.time() - T), 's', flush=True)
one('knn', 'Nearest neighbours', 'neighbours k', [1, 3, 5, 9, 15, 25, 41], lambda v: KNeighborsClassifier(v), both=True)
one('logit', 'Logistic regression', 'C (weak to strong fit)', [.0001, .001, .01, .1, 1, 10, 100], lambda v: LogisticRegression(C=v, max_iter=3000), both=True)
one('lda', 'Linear discriminant', 'shrinkage', [0.0001, .01, .1, .3, .5, .7, .9, 1], lambda v: LinearDiscriminantAnalysis(solver='lsqr', shrinkage=v), both=True)
one('tree', 'Decision tree', 'depth', [1, 2, 3, 4, 6, 8, 12], lambda v, i: DecisionTreeClassifier(max_depth=v, random_state=i), seed=True, both=True)
one('forest', 'Random forest', 'trees', [1, 3, 10, 30, 100, 300], lambda v, i: RandomForestClassifier(v, random_state=i, n_jobs=1), seed=True, both=True)
one('fmax', 'Random forest', 'features per split', [1, 3, 6, 11, 25, 60, 120], lambda v, i: RandomForestClassifier(100, max_features=min(v, X.shape[1]), random_state=i), seed=True)
one('boost', 'Boosted trees', 'learning rate', [.01, .03, .1, .3, 1], lambda v, i: HistGradientBoostingClassifier(learning_rate=v, max_iter=100, min_samples_leaf=5, random_state=i), seed=True)
one('mlp', 'Small neural network', 'neurons', [2, 4, 8, 16, 32, 64, 128], lambda v, i: MLPClassifier((v,), alpha=1e-3, max_iter=600, random_state=i), seed=True)
one('mlpa', 'Small neural network, 32 neurons', 'weight decay', [1e-5, 1e-3, 1e-1, 1, 10, 100], lambda v, i: MLPClassifier((32,), alpha=v, max_iter=600, random_state=i), seed=True)
C, G = [.01, .1, 1, 10, 100, 1000], [1e-5, 1e-4, 1e-3, 1e-2, 1e-1, 1]
O['svm'] = dict(name='Support vector machine', a=['C', C], b=['gamma', G], S=[[run(lambda: SVC(C=c, gamma=g), S)[0] for g in G] for c in C], R=[[run(lambda: SVC(C=c, gamma=g), SR[:9])[0] for g in G] for c in C], auto=round(1 / X.shape[1], 5)); print('svm', O['svm']['S'], round(time.time() - T), flush=True)
# how many features, chosen inside the training part
K = [1, 2, 3, 5, 8, 12, 20, 40, 80, X.shape[1]]
def fisher(A, b, i): return np.argsort(-np.nan_to_num(f_classif(A, b)[0]))
def mutual(A, b, i): return np.argsort(-mutual_info_classif(A, b, random_state=i))
def mrmr(A, b, i):
    f = np.nan_to_num(f_classif(A, b)[0]); C = np.abs(np.corrcoef(A.T)); C = np.nan_to_num(C); L = [int(np.argmax(f))]; rest = set(range(A.shape[1])) - set(L)
    while len(L) < 80: r = np.array(sorted(rest)); s = f[r] / np.maximum(C[np.ix_(r, L)].mean(1), 1e-3); j = int(r[np.argmax(s)]); L.append(j); rest.discard(j)
    return np.array(L + sorted(rest))
def forest(A, b, i): return np.argsort(-RandomForestClassifier(200, random_state=i).fit(A, b).feature_importances_)
def l1(A, b, i): return np.argsort(-np.abs(LogisticRegression(penalty='l1', C=.3, solver='saga', max_iter=400, random_state=i).fit(StandardScaler().fit_transform(A), b).coef_).max(0))
def chance(A, b, i): return np.random.default_rng(i).permutation(A.shape[1])
O['select'] = dict(p='features kept', x=K, models=['Linear discriminant', 'Nearest neighbours'], m={}); stab = {}
for n, f in dict(Fisher=fisher, Mutual=mutual, mRMR=mrmr, Forest=forest, L1=l1, Chance=chance).items():
    R = np.zeros((2, len(K), len(S))); top = []
    for i, (tr, te) in enumerate(S):
        sc = StandardScaler().fit(X[tr]); A, B = sc.transform(X[tr]), sc.transform(X[te]); o = f(A, y[tr], i); top.append(frozenset(o[:8].tolist()))
        for k, q in enumerate(K):
            for z, m in enumerate([LinearDiscriminantAnalysis(solver='lsqr', shrinkage=.1), KNeighborsClassifier(5)]): R[z, k, i] = F1(y[te], m.fit(A[:, o[:q]], y[tr]).predict(B[:, o[:q]]))
    v = R.reshape(2, len(K), -1, 3).mean(3); O['select']['m'][n] = [[[round(float(a.mean()), 4), round(float(a.std(ddof=1)), 4)] for a in z] for z in v]
    N, k = X.shape[1], 8; pairs = [(len(a & b) - k * k / N) / (k - k * k / N) for i, a in enumerate(top) for b in top[:i]]; stab[n] = round(float(np.mean(pairs)), 3)
    cnt = np.bincount([j for t in top for j in t], minlength=N); O['select'].setdefault('often', {})[n] = [[ids[j], round(float(cnt[j] / len(top)), 2)] for j in np.argsort(-cnt)[:8]]; print(n, stab[n], O['select']['m'][n][0], round(time.time() - T), flush=True)
O['select']['stable'] = stab
# number of recordings in the training
cnt = {}
for q in [1, 2, 3, 4, 6]:
    v = []
    for r in range(20):
        g = np.random.default_rng(900 + r); tr, te = [], []
        for c in range(3):
            R = g.permutation(sorted(set(rec[y == c]))); n = min(q, 2) if c == 0 else q; tr += list(R[:n]); te += list(R[n:] if c else R[2:])
        a, b = np.where(np.isin(rec, tr))[0], np.where(np.isin(rec, te))[0]; m = make_pipeline(StandardScaler(), LinearDiscriminantAnalysis(solver='lsqr', shrinkage=.3)); v.append(F1(y[b], m.fit(X[a], y[a]).predict(X[b])))
    cnt[q] = [round(float(np.mean(v)), 4), round(float(np.std(v, ddof=1)), 4)]
O['records'] = dict(name='Linear discriminant', p='recordings of each fault in the training', x=list(cnt), y=list(cnt.values())); print(cnt)
json.dump(O, open(sys.argv[2], 'w')); print('done', round(time.time() - T))
