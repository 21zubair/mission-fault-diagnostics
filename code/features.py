"""Features and feature selection. Needs numpy; scikit-learn only for mutual information."""
import numpy as np


def time_features(x):
    """The classic statistics of one window."""
    x = np.asarray(x, float)
    a, sd, rms = np.abs(x), x.std(), np.sqrt((x ** 2).mean())
    z = (x - x.mean()) / (sd + 1e-30)
    return {"mean": x.mean(), "std": sd, "rms": rms, "peak": a.max(), "skewness": (z ** 3).mean(), "kurtosis": (z ** 4).mean(),
            "crest": a.max() / rms, "shape": rms / a.mean(), "impulse": a.max() / a.mean(), "clearance": a.max() / np.sqrt(a).mean() ** 2}


def frequency_features(x, fs, bands=4):
    """Where the power sits: centre, spread, and share of each band."""
    P = np.abs(np.fft.rfft((x - np.mean(x)) * np.hanning(len(x))))[1:] ** 2
    f = np.fft.rfftfreq(len(x), 1 / fs)[1:]
    p = P / P.sum()
    c = (p * f).sum()
    out = {"centroid": c, "bandwidth": np.sqrt((p * (f - c) ** 2).sum()), "rms frequency": np.sqrt((p * f ** 2).sum())}
    out.update({f"band {i + 1}": b.sum() for i, b in enumerate(np.array_split(p, bands))})
    return out


def fault_features(freq, amplitude, rate, harmonics=3, tolerance=0.02):
    """Height of the envelope spectrum at a fault frequency and its harmonics, against the median level."""
    base = np.median(amplitude) + 1e-30
    return np.array([amplitude[np.abs(freq - h * rate) <= tolerance * h * rate].max(initial=0) / base for h in range(1, harmonics + 1)])


def fisher_score(F, y):
    """Distance between class means against the scatter inside the classes, for every feature."""
    mu, out, inside = F.mean(0), 0, 0
    for c in np.unique(y):
        G = F[y == c]
        out = out + len(G) * (G.mean(0) - mu) ** 2
        inside = inside + len(G) * G.var(0)
    return out / (inside + 1e-30)


def mrmr(F, y, k, seed=0):
    """Minimum redundancy, maximum relevance: take the feature that tells most and repeats least."""
    from sklearn.feature_selection import mutual_info_classif
    rel = mutual_info_classif(F, y, random_state=seed)
    rel = rel / (rel.max() + 1e-12)
    C = np.abs(np.nan_to_num(np.corrcoef(F.T)))
    keep = [int(rel.argmax())]
    while len(keep) < k:
        s = rel - C[:, keep].mean(1)
        s[keep] = -np.inf
        keep.append(int(s.argmax()))
    return keep


def pca(F, k=2):
    """Principal components from the singular value decomposition. Returns scores, directions and explained share."""
    Z = F - F.mean(0)
    U, S, Vt = np.linalg.svd(Z, full_matrices=False)
    return U[:, :k] * S[:k], Vt[:k], (S ** 2 / (S ** 2).sum())[:k]


def policy_mask(F, y, episodes=120, batch=16, cost=0.05, rate=0.6, seed=0):
    """Feature selection by reinforcement learning (REINFORCE). The action is a keep-or-drop mask,
    the reward is accuracy on held-out windows minus a price for every feature kept."""
    rng = np.random.default_rng(seed)
    test = rng.random(len(y)) < 0.3
    classes = np.unique(y)

    def reward(mask):
        if not mask.any():
            return 0.0
        A, B = F[~test][:, mask], F[test][:, mask]
        M = np.stack([A[y[~test] == c].mean(0) for c in classes])
        return (classes[((B[:, None] - M) ** 2).sum(2).argmin(1)] == y[test]).mean() - cost * mask.mean()
    theta = np.zeros(F.shape[1])
    for _ in range(episodes):
        p = 1 / (1 + np.exp(-theta))
        masks = rng.random((batch, len(p))) < p
        r = np.array([reward(m) for m in masks])
        theta += rate * (((r - r.mean()) / (r.std() + 1e-9))[:, None] * (masks - p)).mean(0)
        theta = theta.clip(-6, 6)
    return 1 / (1 + np.exp(-theta))                  # probability of keeping each feature


def demo_table(per_class=80, window=1024, seed=0):
    """Windows of simulated bearings -> feature matrix, labels, feature names, recording number of each window.
    Every recording has its own speed, resonance, fault size and noise, as real test runs do."""
    from signals import simulate_bearing
    rng, F, y, g = np.random.default_rng(seed), [], [], []
    for c, fault in enumerate(("none", "outer", "inner", "ball")):
        for r in range(4):
            _, x = simulate_bearing(fault, seconds=per_class / 4 * window / 12000 + 0.01, size=rng.uniform(0.8, 2.0), fr=rng.uniform(28, 31),
                                    resonance=rng.uniform(2600, 3800), noise=rng.uniform(0.15, 0.35), seed=100 * c + r)
            for w in x[: per_class // 4 * window].reshape(-1, window):
                d = {**time_features(w), **frequency_features(w, 12000)}
                F.append(list(d.values())); y.append(c); g.append(4 * c + r)
    return np.array(F), np.array(y), list(d), np.array(g)


if __name__ == "__main__":
    F, y, names, g = demo_table()
    Z = (F - F.mean(0)) / F.std(0)
    s = fisher_score(Z, y)
    print("Best by Fisher score:", [names[i] for i in np.argsort(-s)[:5]])
    print("Chosen by mRMR:      ", [names[i] for i in mrmr(Z, y, 5)])
    p = policy_mask(Z, y)
    print("Kept by the policy:  ", [n for n, v in zip(names, p) if v > 0.5])
    print("Two principal components explain", f"{100 * pca(Z)[2].sum():.0f} % of the variance")
