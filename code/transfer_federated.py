"""Learning across machines (transfer) and across owners (federated). Needs numpy."""
import numpy as np
from learning import Softmax


# ---------- transfer: the target machine has no labels ----------
def coral(source, target, eps=1.0):
    """CORAL (Sun, Feng and Saenko, 2016): give the source features the covariance of the target."""
    def root(C, p):
        w, V = np.linalg.eigh(C)
        return V @ np.diag(np.maximum(w, 1e-12) ** p) @ V.T
    I = eps * np.eye(source.shape[1])
    Z = (source - source.mean(0)) @ root(np.cov(source.T) + I, -0.5) @ root(np.cov(target.T) + I, 0.5)
    return Z + target.mean(0)


def mmd(a, b, gamma=None):
    """Maximum mean discrepancy with an RBF kernel: 0 when both sets follow the same distribution."""
    d = lambda u, v: ((u[:, None] - v) ** 2).sum(2)
    gamma = gamma or 1 / np.median(d(a, b))
    k = lambda u, v: np.exp(-gamma * d(u, v))
    return float(k(a, a).mean() + k(b, b).mean() - 2 * k(a, b).mean())


# ---------- federated: the data stays with its owner ----------
def dirichlet_clients(y, clients, alpha, seed=0):
    """Share the samples out unevenly. Small alpha: each client sees only a few fault types."""
    rng, who = np.random.default_rng(seed), np.zeros(len(y), int)
    for c in np.unique(y):
        ix = rng.permutation(np.flatnonzero(y == c))
        cut = (rng.dirichlet(np.full(clients, alpha)).cumsum()[:-1] * len(ix)).astype(int)
        for k, part in enumerate(np.split(ix, cut)):
            who[part] = k
    return who


def fedavg(X, y, who, rounds=30, local_steps=20, rate=0.3):
    """FedAvg (McMahan et al., 2017). Each round: send the model out, train on each site, average the weights by data size."""
    n_class = y.max() + 1
    Xb = np.c_[X, np.ones(len(X))]
    W = np.zeros((Xb.shape[1], n_class))
    Y = np.eye(n_class)[y]
    for _ in range(rounds):
        new = 0
        for k in np.unique(who):
            A, B, w = Xb[who == k], Y[who == k], W.copy()
            for _ in range(local_steps):
                z = A @ w
                p = np.exp(z - z.max(1, keepdims=True))
                w -= rate * (A.T @ (p / p.sum(1, keepdims=True) - B) / len(A) + 1e-3 * w)
            new = new + w * (who == k).mean()
        W = new
    return lambda Q: (np.c_[Q, np.ones(len(Q))] @ W).argmax(1)


if __name__ == "__main__":
    from features import demo_table
    from learning import standardise
    F, y, _, g = demo_table()
    test = np.arange(len(y)) % 4 == 3                # held-out windows of the same recordings: easy on purpose, the topic is the new machine
    A, B = standardise(F[~test], F[test])
    # the target machine: other gain, other noise
    rng = np.random.default_rng(1)
    T = B * rng.uniform(0.6, 1.6, B.shape[1]) + rng.normal(0, 0.7, B.shape[1])
    print(f"Same machine {100 * (Softmax().fit(A, y[~test]).predict(B) == y[test]).mean():.0f} %, "
          f"new machine {100 * (Softmax().fit(A, y[~test]).predict(T) == y[test]).mean():.0f} %, "
          f"after CORAL {100 * (Softmax().fit(coral(A, T), y[~test]).predict(T) == y[test]).mean():.0f} %")
    print(f"MMD before {mmd(A, T):.3f}, after {mmd(coral(A, T), T):.3f}")
    for alpha in (100.0, 0.3):
        who = dirichlet_clients(y[~test], 4, alpha)
        alone = np.mean([(Softmax().fit(A[who == k], y[~test][who == k]).predict(B) == y[test]).mean() for k in np.unique(who)])
        fed = (fedavg(A, y[~test], who)(B) == y[test]).mean()
        print(f"alpha {alpha:5.1f}: each site alone {100 * alone:.0f} %, together with FedAvg {100 * fed:.0f} %")
