"""fault_study: a complete fault diagnosis study in one file. The same steps as the Workbench of the website, with the same numbers.

    recordings -> windows -> features of four domains -> features in sequence -> honest test -> ablation -> tables

Try it with the real bearing recordings of the repository:       python fault_study.py
Your own data, one folder for each class:                        python fault_study.py my_data --fs 12000
With the settings that you saved in the Workbench:               python fault_study.py my_data --settings settings.json

Needs numpy and scipy, and faultlab.py beside this file or in ../python. matplotlib is used for two pictures if it is there. MIT licence.
The results go to the folder "results": features.csv, sequence.csv, ablation.csv, ablation.tex, sequence.png, ablation.png
"""
import argparse, csv, json, os, re, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
for place in (HERE, os.path.join(HERE, "..", "python")):
    sys.path.insert(0, place)
import faultlab as fl

DOMAINS = {"time": "Time", "freq": "Frequency", "tf": "Time-frequency", "cx": "Entropy and complexity"}
VIEWS = {"scale": "Scales 2 to 5", "hier": "Hierarchy", "band": "Four frequency bands", "env": "Envelope"}

# the order of the columns, as on the website; it decides when two features are equally good
ORDER = ["Mean absolute value", "Root mean square", "Peak", "Peak to peak", "Square root amplitude", "Skewness", "Kurtosis", "Crest factor",
         "Shape factor", "Impulse factor", "Clearance factor", "Zero crossing rate", "Hjorth mobility", "Hjorth complexity", "Frequency centre",
         "RMS frequency", "Frequency spread", "Spectral kurtosis (shape)", "Spectral flatness", "Share below 1 kHz", "Share above 5 kHz",
         "Spectral entropy", "Permutation entropy", "Dispersion entropy", "Lempel–Ziv complexity", "Sixth moment (hyperflatness)",
         "Mean step length", "Slope sign changes", "Willison amplitude", "Entropy of the time–frequency map", "Flatness of the time–frequency map",
         "Kurtosis of the power over time", "Largest spectral kurtosis", "Frequency of the largest spectral kurtosis",
         "Movement of the spectral centre", "Wavelet packet energy, band 1", "Wavelet packet energy, band 2", "Wavelet packet energy, band 3",
         "Wavelet packet energy, band 4", "Wavelet packet energy, band 5", "Wavelet packet energy, band 6", "Wavelet packet energy, band 7",
         "Wavelet packet energy, band 8", "Wavelet packet energy entropy", "Sample entropy", "Multiscale dispersion entropy",
         "Multiscale permutation entropy", "Slope entropy", "Increment entropy", "Higuchi fractal dimension", "Katz fractal dimension",
         "Petrosian fractal dimension"]
RANK = {n: i for i, n in enumerate(ORDER)}


# ------------------------------------------------------------------ 0. your own steps

def prepare(x, fs):
    """Signal processing before the windows are cut. Put your own steps here, for example a filter."""
    return x - x.mean(), fs


# ------------------------------------------------------------------ 1. features

LO = np.array([-0.010597401785069032, 0.0328830116668852, 0.030841381835560764, -0.18703481171909309, -0.027983769416859854,
               0.6308807679298589, 0.7148465705529157, 0.2303778133088965])      # Daubechies 4
HI = LO[::-1] * np.where(np.arange(8) % 2, 1, -1)


def half_band(x, taps):
    n = len(x); i = np.arange(n // 2)[:, None]
    return x[(2 * i + 4 - np.arange(8)) % n] @ taps


def wavelet_packets(x, levels):
    """Bands in order of frequency, each with its share of the samples."""
    bands = [np.asarray(x, float)]
    for _ in range(levels):
        bands = [half_band(b, f) for i, b in enumerate(bands) for f in ((HI, LO) if i % 2 else (LO, HI))]
    return bands


def entropy_of(counts, most):
    p = np.asarray(counts, float); p = p[p > 0] / p.sum()
    return float(-(p * np.log(p)).sum() / np.log(most))


def patterns(columns):
    return np.unique(np.stack(columns, 1), axis=0, return_counts=True)[1]


def slope(x, y):
    x, y = np.asarray(x) - np.mean(x), np.asarray(y) - np.mean(y)
    return float((x * y).sum() / (x * x).sum())


def kurt(a):
    a = a - a.mean(); return float(len(a) * (a ** 4).sum() / ((a ** 2).sum() ** 2 or 1e-300))


def time_features(x, fs):
    a, d, s, n = np.abs(x), np.diff(x), x.std(), len(x)
    rms, peak, mav, sra, z = np.sqrt((x ** 2).mean()), a.max(), a.mean(), np.sqrt(a).mean() ** 2, (x - x.mean()) / (s or 1)
    mob = np.sqrt(d.var() / x.var())
    return {"Mean absolute value": mav, "Root mean square": rms, "Peak": peak, "Peak to peak": np.ptp(x), "Square root amplitude": sra,
            "Zero crossing rate": (x[1:] * x[:-1] < 0).sum() * fs / (n - 1), "Hjorth mobility": mob,
            "Mean step length": np.abs(d).sum() / (n - 1), "Slope sign changes": (d[:-1] * d[1:] < 0).sum() / (n - 2),
            "Willison amplitude": (np.abs(d) > s).sum() / (n - 1),
            "Skewness": (z ** 3).mean(), "Kurtosis": (z ** 4).mean(), "Crest factor": peak / rms, "Shape factor": rms / mav, "Impulse factor": peak / mav,
            "Clearance factor": peak / sra, "Hjorth complexity": np.sqrt(np.diff(d).var() / d.var()) / mob, "Sixth moment (hyperflatness)": (z ** 6).mean()}


def frequency_features(x, fs):
    f, a = fl.spectrum(x, fs); p = a ** 2 / (a ** 2).sum(); fc = (p * f).sum(); sd = np.sqrt((p * (f - fc) ** 2).sum()); q = p[1:]
    return {"Frequency centre": fc, "RMS frequency": np.hypot(fc, sd), "Frequency spread": sd, "Spectral kurtosis (shape)": (p * (f - fc) ** 4).sum() / sd ** 4,
            "Spectral flatness": np.exp(np.log(q + 1e-300).mean()) / q.mean(), "Share below 1 kHz": p[f < 1000].sum(), "Share above 5 kHz": p[f >= 5000].sum(),
            "Spectral entropy": entropy_of(p, len(p))}


def time_frequency_features(x, fs):
    n, h = 128, 32; w = .5 - .5 * np.cos(2 * np.pi * np.arange(n) / n)
    T = np.abs(np.fft.rfft(fl.windows(x, n, h) * w, axis=1)[:, :64]) ** 2                      # power, one row for each moment
    P = T / T.sum(); q = P[:, 1:]; sk = (T ** 2).mean(0) / np.maximum(T.mean(0) ** 2, 1e-300) - 2; centre = T @ np.arange(64) / T.sum(1) * fs / n
    e = np.array([(b ** 2).sum() for b in wavelet_packets(x, 3)]); e = e / e.sum()
    out = {"Entropy of the time–frequency map": entropy_of(P.ravel(), P.size), "Flatness of the time–frequency map": np.exp(np.log(q + 1e-300).mean()) / q.mean(),
           "Kurtosis of the power over time": kurt(T.sum(1)), "Largest spectral kurtosis": sk[2:63].max(), "Frequency of the largest spectral kurtosis": (2 + sk[2:63].argmax()) * fs / n,
           "Movement of the spectral centre": centre.std()}
    out.update({f"Wavelet packet energy, band {i + 1}": v for i, v in enumerate(e)}); out["Wavelet packet energy entropy"] = entropy_of(e, 8)
    return out


def entropy_features(x, fs):
    d, s, n = np.diff(x), x.std(), len(x)
    k = np.where(d > s, 2, np.where(d > .001 * s, 1, np.where(d < -s, -2, np.where(d < -.001 * s, -1, 0))))
    g = np.sign(d) * np.minimum(4, np.floor(np.abs(d) * 4 / d.std()))
    y = np.asarray(x[:1024]); lk, ll = [], []
    for step in range(1, 11):                                                                   # Higuchi
        L = 0
        for m in range(step):
            q = (n - 1 - m) // step; L += np.abs(np.diff(x[m:m + q * step + 1:step])).sum() * (n - 1) / (q * step) / step
        lk.append(np.log(1 / step)); ll.append(np.log(L / step))
    L, far, turns = np.abs(d).sum(), np.abs(x - x[0]).max(), (d[1:] * d[:-1] < 0).sum(); l10 = np.log10(n - 1); p10 = np.log10(n)
    return {"Permutation entropy": fl.permutation_entropy(x, 4), "Dispersion entropy": fl.dispersion_entropy(x, 3, 4),
            "Lempel–Ziv complexity": fl.lempel_ziv(x), "Sample entropy": sample_entropy(y),
            "Slope entropy": entropy_of(patterns([k[i:n - 3 + i] for i in range(3)]), 125), "Increment entropy": entropy_of(patterns([g[:-1], g[1:]]), 81),
            "Higuchi fractal dimension": slope(lk, ll), "Katz fractal dimension": l10 / (l10 + np.log10(far / L)) if L else 0,
            "Petrosian fractal dimension": p10 / (p10 + np.log10(n / (n + .4 * turns)))}


def multiscale_features(x):
    return {"Multiscale dispersion entropy": np.mean([fl.dispersion_entropy(fl.coarse(x, s), 2, 6) for s in range(1, 6)]),
            "Multiscale permutation entropy": np.mean([fl.permutation_entropy(fl.coarse(x, s), 4) for s in range(1, 6)])}


def sample_entropy(x, m=2, r=.2):
    n, tol = len(x), r * x.std(); E = np.stack([x[i:n - m + i] for i in range(m + 1)], 1); D = np.abs(E[:, None, :] - E[None, :, :]) <= tol
    near = np.triu(D[..., :m].all(2), 1); a, b = near.sum(), (near & D[..., m]).sum()
    return float(np.log(a / b)) if b else float(np.log(a or 1))


def tidy(y):
    """Equal values stay equal: rounding noise of the averages would otherwise change patterns such as "rises, falls, stays"."""
    q = np.abs(y).max() * 1e-12 or 1; return np.floor(y / q + .5) * q


def views(x, fs, chosen):
    """Other versions of the same window. Every formula of time and entropy is computed on each of them again."""
    if "scale" in chosen:
        for s in (2, 3, 4, 5): yield "scale", f"scale {s}", tidy(fl.coarse(x, s)), fs / s
    if "hier" in chosen:                                                                        # low = mean, high = half difference of neighbours
        low, high = lambda v: (v[:-1] + v[1:]) / 2, lambda v: (v[:-1] - v[1:]) / 2
        for name in ("low", "high", "low-low", "low-high", "high-low", "high-high"):
            y = x
            for part in name.split("-"): y = (low if part == "low" else high)(y)
            yield "hier", "branch " + name, tidy(y), fs
    if "band" in chosen:
        for i, y in enumerate(wavelet_packets(x, 2)): yield "band", f"band {i + 1} of 4", y, fs / 4
    if "env" in chosen:
        from scipy.signal import hilbert
        n = 1 << int(np.ceil(np.log2(len(x)))); e = np.abs(hilbert(x, n))[:len(x)]; yield "env", "of the envelope", e - e.mean(), fs


def window_features(x, fs, chosen=("scale", "band")):
    """All features of one window: {name: (value, domain, view)}"""
    out = {}
    for dom, f in (("time", time_features), ("freq", frequency_features), ("tf", time_frequency_features), ("cx", entropy_features)):
        out.update({k: (v, dom, "") for k, v in f(x, fs).items()})
    out.update({k: (v, "cx", "") for k, v in multiscale_features(x).items()})
    out = {k: out[k] for k in sorted(out, key=lambda k: RANK.get(k, 999))}
    for group, name, y, r in views(x, fs, chosen):
        if len(y) < 64: continue
        more = [(k, v, dom) for dom, f in (("time", time_features), ("cx", entropy_features)) for k, v in f(y, r).items()]
        out.update({f"{k}, {name}": (v, "tf" if group == "band" else dom, group) for k, v, dom in sorted(more, key=lambda q: RANK.get(q[0], 999))})
    return {k: (float(np.nan_to_num(v[0], nan=0, posinf=0, neginf=0)), *v[1:]) for k, v in out.items()}


# ------------------------------------------------------------------ 2. tools for learning, written out so that you can read them

def scale(A):
    m, s = A.mean(0), A.std(0); s = np.where(s == 0, 1, s); return lambda B: (B - m) / s


def lda(X, y, K, ridge=.05):
    """Linear discriminant with a small ridge. Returns a function that gives the probability of every class."""
    M = np.stack([X[y == k].mean(0) for k in range(K)]); R = X - M[y]; S = R.T @ R / (len(X) - K) + ridge * np.eye(X.shape[1])
    W = np.linalg.solve(S, M.T); b = np.log(np.bincount(y, minlength=K) / len(X)) - .5 * (M.T * W).sum(0)

    def prob(Z):
        t = Z @ W + b; t = np.exp(t - t.max(1, keepdims=True)); return t / t.sum(1, keepdims=True)
    return prob


def macro_f1(y, p, K):
    f = []
    for k in range(K):
        tp = ((y == k) & (p == k)).sum(); n = (y == k).sum() + (p == k).sum(); f.append(2 * tp / n if n else 0)
    return float(np.mean(f))


def bins(v, B=8):
    s = np.sort(v); edges = s[[(i + 1) * len(v) // B for i in range(B - 1)]]
    return np.minimum(np.cumprod(v[:, None] >= edges, 1).sum(1), B - 1)


def mutual(a, b):
    J = np.zeros((a.max() + 1, b.max() + 1)); np.add.at(J, (a, b), 1); n = len(a); E = J.sum(1, keepdims=True) * J.sum(0, keepdims=True); k = J > 0
    return float((J[k] / n * np.log(J[k] * n / E[k])).sum())


def mrmr(X, y, top):
    """Useful and not repeated: information about the class minus the mean information shared with those already taken."""
    C = [bins(X[:, j]) for j in range(X.shape[1])]; rel = np.array([mutual(c, y) for c in C]); red = np.zeros(len(C)); S = []; free = np.ones(len(C), bool)
    while free.any() and len(S) < top:
        v = np.where(free, rel - (red / len(S) if S else 0), -np.inf); j = int(np.flatnonzero(v >= v.max() - 1e-12)[0]); S.append(j); free[j] = False
        if len(S) < top:
            for i in np.flatnonzero(free): red[i] += mutual(C[i], C[j])
    return S


def recording_folds(y, rec, n):
    """Whole recordings stay together: the test never sees a recording from training."""
    by = [list(dict.fromkeys(rec[y == k])) for k in np.unique(y)]; m = min(n, min(map(len, by)))
    if m < 2: return None
    test = [np.isin(rec, [r for b in by for j, r in enumerate(b) if j % m == f]) for f in range(m)]
    return [(np.flatnonzero(~t), np.flatnonzero(t)) for t in test]


def time_folds(y, rec, n):
    """Only one recording for a class: earlier and later parts are kept apart."""
    part = np.zeros(len(y), int)
    for r in np.unique(rec): i = np.flatnonzero(rec == r); part[i] = np.arange(len(i)) * n // len(i)
    return [(np.flatnonzero(part != f), np.flatnonzero(part == f)) for f in range(n)]


def add_in_sequence(Z, y, rec, K, most=15):
    """Sequential forward selection. Of the 40 best mRMR candidates, always add the one that helps most in an inner test.
    Returns (chosen, order, inner macro F1). Use training rows only."""
    pool = mrmr(Z, y, 40); inner = recording_folds(y, rec, 3)
    if inner is None:                                                                          # thirds of the rows of every class
        at = np.zeros(len(y), int)
        for k in range(K): i = np.flatnonzero(y == k); at[i] = np.arange(len(i)) * 3 // len(i)
        inner = [(np.flatnonzero(at != f), np.flatnonzero(at == f)) for f in range(3)]
    order, hist, soft = [], [], []
    enough = lambda: max(min(3, len(soft)), next(i for i, v in enumerate(soft) if v >= max(soft) - .004) + 1)
    while len(order) < min(most, len(pool)):
        best, top = None, (0, -1)
        for j in pool:
            if j in order: continue
            u, a, b = order + [j], 0, 0
            for tr, te in inner:
                P = lda(Z[np.ix_(tr, u)], y[tr], K)(Z[np.ix_(te, u)]); a += macro_f1(y[te], P.argmax(1), K); b += P[np.arange(len(te)), y[te]].mean()
            v = (a / len(inner), (a + .1 * b) / len(inner))
            if v[1] > top[1] + 1e-9: best, top = j, v
        order.append(best); hist.append(top[0]); soft.append(top[1])
        if len(order) - enough() >= 3: break
    return order[:enough()], order, hist


def test(X, y, rec, K, folds, most=15, columns=None):
    """Scale, choose and learn again inside every test. Returns macro F1 of each test and how often each feature was chosen."""
    cols = np.arange(X.shape[1]) if columns is None else np.asarray(columns); scores, votes = [], np.zeros(X.shape[1])
    for tr, te in folds:
        f = scale(X[np.ix_(tr, cols)]); Z = f(X[np.ix_(tr, cols)]); S = add_in_sequence(Z, y[tr], rec[tr], K, most)[0]; votes[cols[S]] += 1
        P = lda(Z[:, S], y[tr], K)(f(X[np.ix_(te, cols)])[:, S]); scores.append(macro_f1(y[te], P.argmax(1), K))
    return np.array(scores), votes / len(folds)


# ------------------------------------------------------------------ 3. the study

def read_folder(folder, fs, channels=(0,)):
    """One sub-folder for each class, or the class at the start of the file names (healthy_1.csv, healthy_2.csv, inner_1.csv)."""
    out = []
    for root, _, names in sorted(os.walk(folder)):
        for n in sorted(names):
            if os.path.splitext(n)[1].lower() not in (".wav", ".mat", ".csv", ".txt", ".npy"): continue
            cls = os.path.relpath(root, folder).replace(os.sep, "/") if os.path.abspath(root) != os.path.abspath(folder) else re.sub(r"[\s._-]*\(?\d+\)?$", "", os.path.splitext(n)[0])
            X = [fl.load(os.path.join(root, n), channel=c) for c in channels]; rate = X[0][1] or fs
            if not rate: raise SystemExit(f"{n} does not tell its sampling rate. Please add --fs, for example --fs 12000")
            out.append((n, cls, float(rate), [x for x, _ in X]))
    if not out: raise SystemExit("No recordings found in " + folder)
    return out


def demo():
    folder = os.path.join(HERE, "..", "..", "data", "real"); info = {r["id"]: r for r in read_json(os.path.join(folder, "mfpt.json"))["records"]}
    name = {"h": "healthy", "o": "outer race", "i": "inner race"}
    return [(i + ".wav", name[i[0]], 24414.0, [fl.load(os.path.join(folder, "mfpt", i + ".wav"))[0] * 32768 * info[i]["scale"]]) for i in ("h1", "h2", "h3", "o1", "o2", "o3", "ov4", "iv1", "iv4", "iv6")]


def build(recordings, win, overlap, per_file, chosen):
    rows, cls, rec = [], [], []; low = min(r[2] for r in recordings)
    if max(r[2] for r in recordings) > low * 1.01: raise SystemExit("The recordings have different sampling rates. Bring them to one rate first.")
    for r, (name, c, fs, X) in enumerate(recordings):
        Y = [prepare(np.asarray(x, float), fs) for x in X]; n = min(len(y) for y, _ in Y); hop = max(1, round(win * (1 - overlap))); every = (n - win) // hop + 1; k = min(max(every, 0), per_file)
        for i in range(k):
            a = i * every // k * hop; row = {}
            for j, (y, g) in enumerate(Y): row.update({(f"channel {j + 1}: " if len(Y) > 1 else "") + q: v for q, v in window_features(y[a:a + win], g, chosen).items()})
            rows.append(row); cls.append(c); rec.append(r)
        print(f"  {name}: {k} windows, class {c}")
    if not rows: raise SystemExit("The recordings are shorter than one window. Choose a smaller --win.")
    names = list(rows[0]); return np.array([[r[n][0] for n in names] for r in rows]), names, [rows[0][n][1] for n in names], [rows[0][n][2] for n in names], np.array(cls), np.array(rec)


def study(recordings, win=2048, overlap=0.0, per_file=30, chosen=("scale", "band"), most=15, folds=5, out="results"):
    os.makedirs(out, exist_ok=True); print("1. Windows and features"); X, names, dom, view, cls, rec = build(recordings, win, overlap, per_file, chosen)
    classes = sorted(set(cls)); y = np.array([classes.index(c) for c in cls]); K = len(classes); dom, view = np.array(dom), np.array(view)
    if K < 2: raise SystemExit("At least two classes are needed.")
    save(os.path.join(out, "features.csv"), [names + ["recording", "class"]] + [[*map(repr, map(float, r)), f"R{g}", c] for r, g, c in zip(X, rec, cls)])
    F = recording_folds(y, rec, folds); how = "whole recordings are kept apart"
    if F is None: F, how = time_folds(y, rec, folds), "other parts of time of the same recordings"
    print(f"   {len(X)} windows, {len(names)} features, {K} classes, {len(F)} tests: {how}")

    print("2. Features in sequence"); Z = scale(X)(X); keep = []
    for j in np.flatnonzero(X.std(0) > 1e-12 * (np.abs(X.mean(0)) + 1e-12)):                   # throw out constants and copies
        if not keep or np.abs(Z[:, keep].T @ Z[:, j] / len(Z)).max() <= .99: keep.append(j)
    print(f"   {len(names) - len(keep)} constant or repeated features left out, {len(keep)} remain")
    _, votes = test(X, y, rec, K, F, most, keep); S, order, hist = add_in_sequence(Z[:, keep], y, rec, K, most); order = [keep[j] for j in order]
    save(os.path.join(out, "sequence.csv"), [["order", "feature", "domain", "inner_macro_f1", "share_of_tests", "kept"]] + [[i + 1, names[j], dom[j], round(hist[i], 4), round(votes[j], 3), "yes" if i < len(S) else "no"] for i, j in enumerate(order)])
    for i, j in enumerate(order): print(f"   {i + 1:2d}. {names[j]:52s} {DOMAINS[dom[j]]:24s} inner macro F1 {hist[i]:.3f}{'' if i < len(S) else '   (no gain)'}")

    print("3. Result and ablation"); has = [d for d in DOMAINS if (dom == d).any()]; every = np.arange(len(names)); V = [("Your choice", "Everything", every, most)]
    V += [("One domain alone", "Only: " + DOMAINS[d], np.flatnonzero(dom == d), most) for d in has] + [("One domain taken away", "Without: " + DOMAINS[d], np.flatnonzero(dom != d), most) for d in has]
    V += [("Domains added one after the other", " + ".join(DOMAINS[d] for d in has[:i + 1]), np.flatnonzero(np.isin(dom, has[:i + 1])), most) for i in range(len(has) - 1)]
    V += [("Other versions of the window", "Without: " + VIEWS[v], np.flatnonzero(view != v), most) for v in chosen] + ([("Other versions of the window", "Only the window itself", np.flatnonzero(view == ""), most)] if chosen else [])
    V += [("Number of features", f"At most {k} features", every, k) for k in (2, 5, 10, 20) if k != most]; T = []
    for group, name, cols, k in V:
        s, _ = test(X, y, rec, K, F, k, cols); base = T[0][3] if T else s; T.append((group, name, len(cols), s))
        print(f"   {name:62s} {100 * s.mean():5.1f} % ({100 * s.std():4.1f})   {100 * (s.mean() - base.mean()):+5.1f}   worse in {(s < base - 1e-9).sum()} of {len(s)} tests")
    base = T[0][3]; save(os.path.join(out, "ablation.csv"), [["group", "variant", "features", "macro_f1", "spread", "change", "worse_in_tests"] + [f"test_{i + 1}" for i in range(len(F))]] +
                         [[g, n, k, s.mean(), s.std(), s.mean() - base.mean(), int((s < base - 1e-9).sum()), *s] for g, n, k, s in T])
    with open(os.path.join(out, "ablation.tex"), "w", encoding="utf-8") as f:
        f.write("% needs \\usepackage{booktabs}\n\\begin{tabular}{llrrr}\n\\toprule\nGroup & Variant & Features & Macro F1 (\\%) & Change \\\\\n\\midrule\n")
        for i, (g, n, k, s) in enumerate(T): f.write(f"{'' if i and T[i - 1][0] == g else g} & {n} & {k} & ${100 * s.mean():.1f} \\pm {100 * s.std():.1f}$ & {'--' if not i else format(100 * (s.mean() - base.mean()), '+.1f')} \\\\\n")
        f.write("\\bottomrule\n\\end{tabular}\n")
    pictures(order, hist, len(S), names, T, out); print(f"Done. Look into the folder {os.path.abspath(out)}")
    return dict(classes=classes, names=names, X=X, y=y, rec=rec, order=[names[j] for j in order], kept=len(S), ablation=T)


def read_json(path):
    with open(path, encoding="utf-8") as f: return json.load(f)


def save(path, rows):
    with open(path, "w", newline="", encoding="utf-8-sig") as f: csv.writer(f).writerows(rows)


def pictures(order, hist, n, names, T, out):
    try: import matplotlib; matplotlib.use("Agg"); import matplotlib.pyplot as plt
    except ImportError: print("   (no pictures: matplotlib is not installed)"); return
    fig, ax = plt.subplots(figsize=(7, 3.6), layout="constrained"); ax.plot(range(1, len(hist) + 1), hist, "o-"); ax.axvline(n, ls="--", color="0.5"); ax.set_xticks(range(1, len(hist) + 1)); ax.set_xlabel("Number of features"); ax.set_ylabel("Macro F1, inner test"); ax.spines[["top", "right"]].set_visible(False); fig.savefig(os.path.join(out, "sequence.png"), dpi=300); plt.close(fig)
    fig, ax = plt.subplots(figsize=(7, .27 * len(T) + 1), layout="constrained"); m = [100 * s.mean() for *_, s in T]; ax.barh(range(len(T)), m, xerr=[100 * s.std() for *_, s in T], color=["0.35"] + ["tab:blue"] * (len(T) - 1), error_kw=dict(lw=1)); ax.axvline(m[0], ls="--", color="0.5"); ax.set_yticks(range(len(T)), [t[1] for t in T], fontsize=8); ax.invert_yaxis(); ax.set_xlabel("Macro F1 (%), mean and standard deviation of the tests"); ax.spines[["top", "right"]].set_visible(False); fig.savefig(os.path.join(out, "ablation.png"), dpi=300); plt.close(fig)


if __name__ == "__main__":
    a = argparse.ArgumentParser(description="A complete fault diagnosis study: features in sequence and ablation.")
    a.add_argument("folder", nargs="?", help="folder with one sub-folder for each class; leave it out for the demo"); a.add_argument("--fs", type=float, help="samples per second, if the files do not tell it")
    a.add_argument("--win", type=int, default=2048, help="window length in samples"); a.add_argument("--overlap", type=float, default=0, help="0 to 0.9"); a.add_argument("--per-file", type=int, default=30, help="windows per recording, at most")
    a.add_argument("--views", default="scale,band", help="scale, hier, band, env, or none"); a.add_argument("--most", type=int, default=15, help="features, at most"); a.add_argument("--channels", default="0", help="for example 0,1,2"); a.add_argument("--settings", help="settings.json from the Workbench"); a.add_argument("--out", default="results"); o = a.parse_args()
    if o.settings:
        c = read_json(o.settings); o.win, o.overlap, o.per_file, o.fs, o.most = c.get("win", o.win), c.get("overlap", o.overlap), c.get("perFile", o.per_file), o.fs or c.get("fs"), c.get("keep", o.most); o.views = ",".join(c.get("views", [])) or "none"; o.channels = ",".join(map(str, c.get("channels", [0])))
        rest = [s["id"] for s in c.get("steps", []) if s["id"] != "unmean"]
        if rest: print("Attention: write these steps of the Workbench into prepare() yourself:", ", ".join(rest))
    study(read_folder(o.folder, o.fs, [int(c) for c in o.channels.split(",")]) if o.folder else demo(), o.win, o.overlap, o.per_file, tuple(v for v in o.views.split(",") if v in VIEWS), o.most, out=o.out)
