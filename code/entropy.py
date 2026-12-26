"""Entropy features for vibration signals, written to be read. Needs numpy and scipy.

All use natural logarithms. x is a 1-D signal, m the embedding dimension, tau the delay.
tests/test_code.py compares these functions with the EntropyHub toolkit when it is installed.
"""
from math import factorial
import numpy as np
from scipy.special import ndtr


def embed(x, m, tau=1):
    """Every row is one short piece of the signal: x[i], x[i+tau], ..."""
    x = np.asarray(x, float)
    n = len(x) - (m - 1) * tau
    return np.stack([x[k * tau: k * tau + n] for k in range(m)], 1)


def _from_counts(c):
    p = c[c > 0] / c.sum()
    return float(-(p * np.log(p)).sum())


# ---------- entropy of a distribution ----------
def shannon(x, bins=32, normalise=False):
    """Histogram entropy. The outcomes are the amplitude bins."""
    h = _from_counts(np.histogram(x, bins)[0].astype(float))
    return h / np.log(bins) if normalise else h


def spectral(x, normalise=True):
    """The outcomes are the frequency lines, their probabilities the share of the power."""
    P = np.abs(np.fft.rfft(np.asarray(x, float) - np.mean(x)))[1:] ** 2
    h = _from_counts(P)
    return h / np.log(len(P)) if normalise else h


# ---------- entropy of repetition ----------
def _pairs(x, m, n, tau):
    """Largest coordinate distance between all pairs of pieces, i < j."""
    E = embed(x, m, tau)[:n]
    for i in range(len(E) - 1):
        yield np.abs(E[i + 1:] - E[i]).max(1)


def sample(x, m=2, r=0.2, tau=1):
    """-ln(A/B): pieces that agree for m points, do they still agree for m+1? r is a share of the standard deviation."""
    x = np.asarray(x, float)
    tol, n = r * x.std(), len(x) - m * tau
    B = sum(int((d <= tol).sum()) for d in _pairs(x, m, n, tau))
    A = sum(int((d <= tol).sum()) for d in _pairs(x, m + 1, n, tau))
    return float(-np.log(A / B)) if A and B else np.inf


def approximate(x, m=2, r=0.2, tau=1):
    """The older cousin of sample entropy. It counts every piece as similar to itself, which biases it."""
    x = np.asarray(x, float)
    tol = r * x.std()

    def phi(m):
        E = embed(x, m, tau)
        return np.mean([np.log((np.abs(E - e).max(1) <= tol).mean()) for e in E])
    return float(phi(m) - phi(m + 1))


def fuzzy(x, m=2, r=0.2, power=2.0, tau=1):
    """Like sample entropy, but similarity fades smoothly with distance: exp(-(d^power)/r)."""
    x = np.asarray(x, float)
    x = x / x.std()
    n = len(x) - m * tau

    def phi(m):
        E = embed(x, m, tau)[:n]
        E = E - E.mean(1, keepdims=True)                                         # compare shapes, not levels
        s = sum(np.exp(-np.abs(E[i + 1:] - E[i]).max(1) ** power / r).sum() for i in range(n - 1))
        return s / (n * (n - 1) / 2)
    return float(np.log(phi(m) / phi(m + 1)))


# ---------- entropy of patterns ----------
def permutation(x, m=3, tau=1, normalise=True):
    """The outcomes are the m! possible orders of m neighbouring points."""
    order = np.argsort(embed(x, m, tau), axis=1, kind="stable")
    key = (order * m ** np.arange(m)).sum(1)
    h = _from_counts(np.unique(key, return_counts=True)[1].astype(float))
    return h / np.log(factorial(m)) if normalise else h


def symbols(x, c=3):
    """Map amplitudes to classes 0 .. c-1 through the normal distribution function."""
    x = np.asarray(x, float)
    return np.clip(np.round(c * ndtr((x - x.mean()) / (x.std() + 1e-30)) + 0.5) - 1, 0, c - 1).astype(int)


def dispersion(x, m=2, c=3, tau=1, normalise=True, fluctuation=False):
    """The outcomes are the c^m patterns of amplitude classes. fluctuation=True keeps only the steps between classes."""
    E = embed(symbols(x, c), m, tau).astype(int)
    total = c ** m
    if fluctuation:
        E, total = np.diff(E, axis=1) + c - 1, (2 * c - 1) ** (m - 1)
        key = (E * (2 * c - 1) ** np.arange(m - 1)).sum(1)
    else:
        key = (E * c ** np.arange(m)).sum(1)
    h = _from_counts(np.bincount(key).astype(float))
    return h / np.log(total) if normalise else h


def multivariate_dispersion(X, m=2, c=3, tau=1, normalise=True):
    """Channels in rows. Coordinates are drawn from the embedded vectors of all channels together
    (method I of Azami, Fernandez and Escudero, 2019), so the pattern set stays at c^m."""
    from itertools import combinations
    E = np.concatenate([embed(symbols(x, c), m, tau) for x in np.atleast_2d(X)], 1).astype(int)
    keys = [(E[:, list(q)] * c ** np.arange(m)).sum(1) for q in combinations(range(E.shape[1]), m)]
    h = _from_counts(np.bincount(np.concatenate(keys)).astype(float))
    return h / np.log(c ** m) if normalise else h


# ---------- several scales ----------
def coarse(x, s, start=0):
    """Averages of s neighbouring points."""
    x = np.asarray(x, float)[start:]
    n = len(x) // s
    return x[: n * s].reshape(n, s).mean(1)


def multiscale(x, entropy=dispersion, scales=10, **kw):
    """The entropy of the signal after averaging over 1, 2, ... points."""
    return np.array([entropy(coarse(x, s), **kw) for s in range(1, scales + 1)])


def refined_composite_dispersion(x, scales=10, m=2, c=3):
    """Averages the pattern probabilities over all starting points of each scale, which lowers the scatter."""
    out = []
    for s in range(1, scales + 1):
        p = np.zeros(c ** m)
        for k in range(s):
            key = (embed(symbols(coarse(x, s, k), c), m).astype(int) * c ** np.arange(m)).sum(1)
            q = np.bincount(key, minlength=c ** m)
            p += q / q.sum() / s
        out.append(_from_counts(p) / np.log(c ** m))
    return np.array(out)


def hierarchical(x, entropy=dispersion, levels=3, **kw):
    """Jiang et al., 2011: every node is split into averages (slow part) and half differences (fast part)."""
    nodes, out = [np.asarray(x, float)], []
    for _ in range(levels + 1):
        out.append([entropy(v, **kw) for v in nodes])
        nodes = [w for v in nodes for w in ((v[:-1] + v[1:])[::2] / 2, (v[:-1] - v[1:])[::2] / 2)]
    return out                                       # out[k] has 2**k values


if __name__ == "__main__":
    from signals import simulate_bearing
    names = {"shannon": lambda x: shannon(x, normalise=True), "spectral": spectral, "sample": sample, "approximate": approximate,
             "fuzzy": fuzzy, "permutation": permutation, "dispersion": dispersion}
    print(f"{'':12s}" + "".join(f"{f:>9s}" for f in ("none", "outer", "inner", "ball")))
    data = {f: simulate_bearing(f, seconds=0.2, noise=0.15)[1] for f in ("none", "outer", "inner", "ball")}
    for n, f in names.items():
        print(f"{n:12s}" + "".join(f"{f(x):9.3f}" for x in data.values()))
    print("\nMultiscale dispersion entropy, scales 1 to 6")
    for k, x in data.items():
        print(f"{k:12s}" + "".join(f"{v:9.3f}" for v in multiscale(x, scales=6)))
