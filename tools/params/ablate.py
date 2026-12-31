"""Ablation study on the 20 public MFPT bearing recordings in data/real/mfpt: eight parts of a classical method, every combination, three noise levels.
Whole recordings are kept apart: each of 40 splits tests on one healthy, three outer ring and two inner ring recordings that the training has never seen.
Everything that is learned (scaling, choice of features, the classifier) is learned from the training windows only; the band is chosen in each window by itself.
Usage: python tools/params/ablate.py   -> data/ablation.json (about five minutes on two cores)"""
import json, os, itertools, warnings, wave
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from scipy.signal import butter, sosfiltfilt, hilbert
from scipy.stats import kurtosis, skew
from sklearn.svm import SVC
from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import GaussianNB
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import f1_score, accuracy_score
from sklearn.feature_selection import f_classif
warnings.filterwarnings('ignore')
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); M = json.load(open(ROOT + '/data/real/mfpt.json')); FS = 24414; W, HOP = 4096, 2048
PARTS = [['band', 'Band with the hardest knocks'], ['env', 'Envelope'], ['time', 'Time features'], ['freq', 'Frequency features'], ['lines', 'Lines of the bearing'], ['complex', 'Complexity features'], ['scale', 'Same scale for all'], ['pick', 'Choice of eight features']]
NOISE = [None, 0, -6]; CLS = {'healthy': 0, 'outer': 1, 'inner': 2}
def load(r):
    w = wave.open(f"{ROOT}/data/real/mfpt/{r['id']}.wav"); assert w.getframerate() == FS, w.getframerate(); return np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) * r['scale']
def bands(): return [butter(4, [lo, lo + 2000], 'bandpass', fs=FS, output='sos') for lo in range(500, 10000, 1000)]
def perm(x, m=4):
    q = np.argsort(np.lib.stride_tricks.sliding_window_view(x, m), axis=1) @ (m ** np.arange(m)); _, c = np.unique(q, return_counts=True); p = c / c.sum(); return -(p * np.log(p)).sum() / np.log(24)
def lz(x):
    s = ''.join('1' if v else '0' for v in x > np.median(x)); n, i, k, l, c, kmax = len(s), 0, 1, 1, 1, 1
    while True:
        if l + k > n: c += 1; break
        if s[i + k - 1] == s[l + k - 1]:
            k += 1
            if l + k > n: c += 1; break
        else:
            kmax = max(k, kmax); i += 1
            if i == l: c += 1; l += kmax; i = 0; k = kmax = 1
            else: k = 1
            if l + 1 > n: break
    return c * np.log2(n) / n
def fam(x, src):
    """the four families; src: the signal in which the lines are looked for"""
    s = x.std() or 1; a = np.abs(x); r = np.sqrt((x ** 2).mean()); T = [r, kurtosis(x, fisher=False), skew(x), a.max() / r, a.max() / a.mean(), a.max() / np.sqrt(a).mean() ** 2, a.mean()]
    P = np.abs(np.fft.rfft(x * np.hanning(W))) ** 2; f = np.fft.rfftfreq(W, 1 / FS); q = P / P.sum(); fc = (f * q).sum(); sd = np.sqrt(((f - fc) ** 2 * q).sum()); E = [q[(f >= lo) & (f < hi)].sum() for lo, hi in ((0, 1000), (1000, 3000), (3000, 6000), (6000, 12300))]
    F = [fc, sd, -(q[q > 0] * np.log(q[q > 0])).sum() / np.log(len(q)), np.exp(np.log(P + 1e-30).mean()) / P.mean(), *E]
    n = 4 * W; e = np.abs(np.fft.rfft((src - src.mean()) * np.hanning(W), n)); fe = FS / n; base = np.median(e[int(20 / fe):int(1000 / fe)]) or 1; top = lambda c: e[max(1, int((c * .97) / fe)):int(c * 1.03 / fe) + 2].max() / base
    L = [np.log(top(k * M[b])) for b in ('bpfo', 'bpfi') for k in (1, 2, 3)] + [np.log(top(M['fr']))]
    dx = np.diff(x); dd = np.diff(dx); mob = dx.std() / s; C = [perm(x), perm(x[::4]), lz(x[::2]), mob, (dd.std() / (dx.std() or 1)) / (mob or 1), (np.sign(x[1:]) != np.sign(x[:-1])).mean()]
    return T, F, L, C
def table(args):
    """features of every window for one noise level, with and without band and envelope"""
    snr, seed = args; B = bands(); O = {k: [] for k in itertools.product((0, 1), (0, 1))}; y, rec = [], []
    for ri, r in enumerate(M['records']):
        x = load(r); g = np.random.default_rng(1000 * seed + ri)
        if snr is not None: x = x + g.normal(0, x.std() * 10 ** (-snr / 20), len(x))
        H = [sosfiltfilt(b, x) for b in B]; Hb = [np.abs(hilbert(h)) for h in H]; Hx = np.abs(hilbert(x))
        for i in range(0, len(x) - W + 1, HOP):
            w = slice(i, i + W); k = int(np.argmax([kurtosis(h[w]) for h in H]))
            for (bd, en) in O: s = H[k][w] if bd else x[w]; O[bd, en].append(fam(s, (Hb[k][w] if bd else Hx[w]) if en else s))
            y.append(CLS[r['cls']]); rec.append(ri)
    return snr, {k: [np.array([v[j] for v in V]) for j in range(4)] for k, V in O.items()}, np.array(y), np.array(rec)
def splits(y, rec, n=40, seed=7):
    g = np.random.default_rng(seed); R = [sorted(set(rec[y == c])) for c in range(3)]; out = []
    for _ in range(n): t = np.concatenate([g.choice(R[c], k, replace=False) for c, k in enumerate((1, 3, 2))]); te = np.isin(rec, t); out.append((np.where(~te)[0], np.where(te)[0]))
    return out
def loose(y, n=40, seed=7):
    g = np.random.default_rng(seed); out = []
    for _ in range(n): p = g.permutation(len(y)); k = int(len(y) * .7); out.append((p[:k], p[k:]))
    return out
def fit(Z, y, tr, te, scale, pick, model=None):
    A, B = Z[tr], Z[te]
    if scale: s = StandardScaler().fit(A); A, B = s.transform(A), s.transform(B)
    if pick and A.shape[1] > 8: k = np.argsort(-np.nan_to_num(f_classif(A, y[tr])[0]))[:8]; A, B = A[:, k], B[:, k]
    m = (SVC(C=1, class_weight='balanced') if model is None else model).fit(A, y[tr]); return m, B
def one(args):
    ni, mask = args; snr, O, y, rec = TAB[ni]; on = [mask >> i & 1 for i in range(8)]; F = O[on[0], on[1]]; Z = np.hstack([F[j] for j in range(4) if on[2 + j]]); v = []
    for S in (splits(y, rec), loose(y)) if mask in KEEP else (splits(y, rec),):
        for tr, te in S: m, B = fit(Z, y, tr, te, on[6], on[7]); v.append(round(float(f1_score(y[te], m.predict(B), average='macro')), 3))
    return ni, mask, v
FULL = 255; KEEP = [FULL] + [FULL & ~(1 << i) for i in range(8)]; TAB = None
def main():
    global TAB
    with ProcessPoolExecutor(2) as ex: TAB = list(ex.map(table, [(s, 3 + i) for i, s in enumerate(NOISE)]))
    y, rec = TAB[0][2], TAB[0][3]; print(len(y), np.bincount(y)); blind = float(np.mean([f1_score(y[te], np.full(len(te), np.bincount(y[tr]).argmax()), average='macro') for tr, te in splits(y, rec)]))
    jobs = [(ni, m) for ni in range(3) for m in range(256) if m >> 2 & 15]; S = [[[round(blind, 3), 0]] * 256 for _ in NOISE]; raw = [{} for _ in NOISE]
    with ProcessPoolExecutor(2) as ex:
        for ni, m, v in ex.map(one, jobs, chunksize=8):
            a = np.array(v[:40]); S[ni][m] = [round(float(a.mean()), 3), round(float(a.std(ddof=1)), 3)]
            if m in KEEP: raw[ni][str(m)] = [v[:40], v[40:]]
    prob = {}
    ni = 2; O = TAB[ni][1]; Z = np.hstack(O[1, 1]); R = [sorted(set(rec[y == c])) for c in range(3)]; part = {q: i % 3 for c in range(3) for i, q in enumerate(R[c])}; p = np.array([part[q] for q in rec])
    for name, mk in (('bayes', GaussianNB), ('logit', lambda: LogisticRegression(C=.3, max_iter=3000)), ('forest', lambda: RandomForestClassifier(300, min_samples_leaf=3, random_state=1))):
        Q = np.zeros((len(y), 3))
        for k in range(3): tr, te = np.where(p != k)[0], np.where(p == k)[0]; m, B = fit(Z, y, tr, te, 1, 0, mk()); Q[te] = m.predict_proba(B)
        prob[name] = [[round(float(v), 3) for v in q] for q in Q]; print(name, accuracy_score(y, Q.argmax(1)))
    json.dump({'note': 'made by tools/params/ablate.py from data/real/mfpt; macro F1 on recordings that were never trained on, 40 splits', 'parts': PARTS, 'noise': NOISE, 'splits': 40, 'windows': len(y), 'blind': round(blind, 3), 'S': S, 'raw': raw, 'y': y.tolist(), 'rec': rec.tolist(), 'ids': [r['id'] for r in M['records']], 'prob': prob}, open(ROOT + '/data/ablation.json', 'w'), separators=(',', ':'))
    for ni in range(3): print(NOISE[ni], 'full', S[ni][FULL], [(PARTS[i][0], S[ni][FULL & ~(1 << i)][0]) for i in range(8)], 'loose', np.mean(raw[ni]['255'][1]).round(3), 'best', max(S[ni]), bin(max(range(256), key=lambda m: S[ni][m][0])))
if __name__ == '__main__': main()
