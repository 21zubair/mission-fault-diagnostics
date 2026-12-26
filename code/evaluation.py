"""Fair testing: metrics, splits, a check for leaks, and significance. Needs numpy and scipy."""
import numpy as np


def confusion(y, p, classes=None):
    """Rows are the truth, columns the prediction."""
    classes = np.unique(np.r_[y, p]) if classes is None else np.asarray(classes)
    return np.array([[((y == a) & (p == b)).sum() for b in classes] for a in classes])


def scores(y, p):
    """Accuracy and macro-averaged precision, recall and F1."""
    C = confusion(y, p).astype(float)
    tp = np.diag(C)
    precision, recall = tp / np.maximum(C.sum(0), 1), tp / np.maximum(C.sum(1), 1)
    f1 = 2 * precision * recall / np.maximum(precision + recall, 1e-12)
    return {"accuracy": tp.sum() / C.sum(), "precision": precision.mean(), "recall": recall.mean(), "F1": f1.mean()}


def auc(y, s):
    """Area under the ROC curve = chance that a faulty sample scores higher than a healthy one."""
    from scipy.stats import rankdata
    y = np.asarray(y, bool)
    r, n1 = rankdata(s), y.sum()
    return (r[y].sum() - n1 * (n1 + 1) / 2) / (n1 * (~y).sum())


def random_split(y, k=5, seed=0):
    """Shuffled windows. Neighbouring windows land on both sides, so the result is too good."""
    fold = np.random.default_rng(seed).permutation(len(y)) % k
    return [(np.flatnonzero(fold != f), np.flatnonzero(fold == f)) for f in range(k)]


def group_split(y, group, k=4, seed=0):
    """Whole recordings, bearings or machines stay on one side. Every class appears in every fold."""
    rng, fold = np.random.default_rng(seed), np.zeros(len(y), int)
    for c in np.unique(y):
        for i, g in enumerate(rng.permutation(np.unique(group[y == c]))):
            fold[(group == g) & (y == c)] = i % k
    return [(np.flatnonzero(fold != f), np.flatnonzero(fold == f)) for f in range(k)]


def leak(splits, group):
    """Share of test samples whose group is also in the training set. It should be 0."""
    return float(np.mean([np.isin(group[b], group[a]).mean() for a, b in splits]))


def corrected_t_test(a, b, test_share):
    """Nadeau and Bengio, 2003: folds share training data, so the plain t-test is too optimistic.
    a, b: accuracies of two methods on the same folds. test_share: test size / training size."""
    from scipy.stats import t
    d = np.asarray(a, float) - np.asarray(b, float)
    n, v = len(d), d.var(ddof=1)
    if v == 0:
        return d.mean(), float(d.mean() == 0)
    T = d.mean() / np.sqrt((1 / n + test_share) * v)
    return d.mean(), 2 * t.sf(abs(T), n - 1)


def holm(p):
    """Correct several p-values at once (Holm, 1979)."""
    p = np.asarray(p, float)
    order, out, m = np.argsort(p), np.empty(len(p)), 0.0
    for i, j in enumerate(order):
        m = max(m, min(1.0, (len(p) - i) * p[j]))
        out[j] = m
    return out


if __name__ == "__main__":
    from features import demo_table
    from learning import classic_models
    F, y, _, g = demo_table()
    for name, folds in {"random windows": random_split(y, 4), "unseen recordings": group_split(y, g, 4)}.items():
        res = {n: [100 * m.fit(F[a], y[a]).score(F[b], y[b]) for a, b in folds] for n, m in classic_models().items()}
        print(f"{name}: leak {100 * leak(folds, g):.0f} %, " + ", ".join(f"{n} {np.mean(v):.1f} %" for n, v in res.items()))
        d, p = corrected_t_test(*res.values(), 1 / 3)
        print(f"   difference {d:+.1f} points, corrected p = {p:.2f}")
    a, b = group_split(y, g, 4)[0]
    m = next(iter(classic_models().values())).fit(F[a], y[a])
    print({k: round(float(v), 3) for k, v in scores(y[b], m.predict(F[b])).items()})
