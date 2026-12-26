"""Does the graph help? A test on real flights of a drone with four sensor units (PADRE, Bebop 2).

    git clone https://github.com/AeroLabPUT/UAV_measurement_data
    python3 -I tools/graph_test.py UAV_measurement_data/Parrot_Bebop_2/Raw_data data/real/graph.json

Task: name every damaged propeller in 2 s of flight. Each of the four arms carries one sensor unit; it is one node.
One whole flight is kept for the test each time (28 flights), so no window of a test flight is ever used in training.
All graph variants have the same size and the same training. Only the neighbour matrix changes. The recordings have no
open licence, so this script stores results only, no signals.
"""
import json, sys, glob, os
from multiprocessing import Pool
import numpy as np

FS, N, HID, EPOCHS, LR, WD, SEEDS = 500, 1024, 32, 150, .01, 1e-3, 5
NEAR = {0: (1, 2), 1: (0, 3), 2: (0, 3), 3: (1, 2)}          # neighbours along the frame; A B on one side, C D on the other

def load(folder):
    X, Y, F = [], [], []
    edges = np.array([1, 10, 25, 45, 70, 100, 130, 160, 190, 249])
    f = np.fft.rfftfreq(N, 1 / FS); w = np.hanning(N)[:, None]
    for q, path in enumerate(sorted(glob.glob(os.path.join(folder, '*_raw_[0-4][0-4][0-4][0-4].csv')))):
        code = path[-8:-4]; raw = bytes.fromhex(open(path).read().replace('\n', '').replace('\r', ''))
        x = np.frombuffer(raw, '>i2').reshape(-1, 24).astype(float)
        for s in range(0, len(x) - N + 1, N):
            v = x[s:s + N]; p = np.abs(np.fft.rfft((v - v.mean(0)) * w, axis=0)) ** 2
            b = np.stack([np.log(p[(f >= a) & (f < c)].sum(0) + 1) for a, c in zip(edges[:-1], edges[1:])])   # 9 bands x 24 channels
            X.append(b.T.reshape(4, 54)); Y.append([c != '0' for c in code]); F.append(q)
    return np.array(X), np.array(Y, float), np.array(F), [os.path.basename(p)[-8:-4] for p in sorted(glob.glob(os.path.join(folder, '*_raw_[0-4][0-4][0-4][0-4].csv')))]

def graph(kind, X, tr):
    A = np.zeros((4, 4))
    if kind == 'none': return np.eye(4)                       # the "neighbour" is the node itself
    if kind == 'frame':
        for i, n in NEAR.items(): A[i, list(n)] = .5
    if kind in ('all', 'mixed'): A[:] = 1 / 3; np.fill_diagonal(A, 0)
    if kind == 'measured':                                    # two most similar other nodes, from training flights only
        Z = X[tr].transpose(1, 0, 2).reshape(4, -1); C = np.abs(np.corrcoef(Z)); np.fill_diagonal(C, 0)
        for i in range(4): j = np.argsort(-C[i])[:2]; A[i, j] = C[i, j] / C[i, j].sum()
    return A

def train(X, Y, tr, te, kind, seed):
    r = np.random.default_rng(seed); mu, sd = X[tr].mean(0), X[tr].std(0) + 1e-9
    Z = np.concatenate([(X - mu) / sd, np.broadcast_to(np.eye(4), (len(X), 4, 4))], 2).astype('f4'); A = graph(kind, (X - mu) / sd, tr).astype('f4'); d = Z.shape[2]
    flat = kind == 'flat'
    if flat: Z = np.broadcast_to(Z[:, None, :, :-4].reshape(len(X), 1, -1), (len(X), 1, 4 * 54))
    def neigh(H, perm): H = H if perm is None else H[perm]; return np.einsum('ij,bjk->bik', A, H)
    he = lambda a, b: r.normal(size=(a, b)) * np.sqrt(2 / a)
    if flat: P = [he(216, 2 * HID), np.zeros(2 * HID), he(2 * HID, 4) * .3, np.zeros(4)]
    else: P = [he(d, HID) * .7, he(d, HID) * .7, np.zeros(HID), he(HID, HID) * .7, he(HID, HID) * .7, np.zeros(HID), he(HID, 1) * .3, np.zeros(1)]
    P = [p.astype('f4') for p in P]; m = [np.zeros_like(p) for p in P]; v = [np.zeros_like(p) for p in P]; xt, yt = Z[tr], Y[tr]; n = yt.size; pos = yt.mean(); wt = np.where(yt > 0, .5 / pos, .5 / (1 - pos)).astype('f4'); yt = yt.astype('f4')
    for t in range(1, EPOCHS + 1):
        if flat:
            x = xt[:, 0]; h = np.maximum(0, x @ P[0] + P[1]); o = h @ P[2] + P[3]; g = (1 / (1 + np.exp(-o)) - yt) * wt / n; gh = (g @ P[2].T) * (h > 0); G = [x.T @ gh, gh.sum(0), h.T @ g, g.sum(0)]
        else:
            pm = r.permutation(len(xt)) if kind == 'mixed' else None      # 'mixed': neighbours come from another window
            nx = neigh(xt, pm); a = xt @ P[0] + nx @ P[1] + P[2]; h = np.maximum(0, a); nh = neigh(h, pm); b = h @ P[3] + nh @ P[4] + P[5]; k = np.maximum(0, b); o = (k @ P[6] + P[7])[..., 0]
            g = ((1 / (1 + np.exp(-o)) - yt) * wt / n)[..., None]; gk = (g @ P[6].T) * (b > 0); back = np.einsum('ij,bik->bjk', A, gk @ P[4].T)
            if pm is not None: z = np.empty_like(back); z[pm] = back; back = z
            gh = (gk @ P[3].T + back) * (a > 0); f = lambda u, w: np.tensordot(u, w, ([0, 1], [0, 1])); G = [f(xt, gh), f(nx, gh), gh.sum((0, 1)), f(h, gk), f(nh, gk), gk.sum((0, 1)), f(k, g), g.sum((0, 1))]
        for i in range(len(P)):
            q = G[i] + WD * P[i] * (P[i].ndim > 1) / 10; m[i] = .9 * m[i] + .1 * q; v[i] = .999 * v[i] + .001 * q * q; P[i] = P[i] - LR * (m[i] / (1 - .9 ** t)) / (np.sqrt(v[i] / (1 - .999 ** t)) + 1e-8)
    x = Z[te]
    if flat: return np.maximum(0, x[:, 0] @ P[0] + P[1]) @ P[2] + P[3]
    pm = r.permutation(len(x)) if kind == 'mixed' else None; h = np.maximum(0, x @ P[0] + neigh(x, pm) @ P[1] + P[2]); return (np.maximum(0, h @ P[3] + neigh(h, pm) @ P[4] + P[5]) @ P[6] + P[7])[..., 0]

def job(a):
    kind, seed, q = a; tr, te = np.where(F != q)[0], np.where(F == q)[0]; return kind, seed, q, (train(X, Y, tr, te, kind, 100 * seed + q) > 0)

KINDS = ['flat', 'none', 'mixed', 'frame', 'measured', 'all']
if __name__ == '__main__':
    X, Y, F, codes = load(sys.argv[1]); print(X.shape, len(codes), Y.mean())
    part = sys.argv[2] + '.part'; done = {}
    if os.path.exists(part): done = {tuple(a[:3]): np.array(a[3]) for a in map(json.loads, open(part))}               # a stopped run goes on where it was
    todo = [(k, s, q) for s in range(SEEDS) for k in KINDS for q in range(len(codes)) if (k, s, q) not in done]
    with Pool(2) as p, open(part, 'a') as out:
        for k, s, q, o in p.imap_unordered(job, todo, chunksize=2): done[k, s, q] = o; out.write(json.dumps([k, s, q, o.astype(int).tolist()]) + '\n'); out.flush()
    R = [(*a, np.array(o).astype(bool)) for a, o in done.items()]
    out = {}
    for k in KINDS:
        S, flights = [], []
        for s in range(SEEDS):
            P = np.zeros_like(Y, bool)
            for kk, ss, q, o in R:
                if kk == k and ss == s: P[F == q] = o
            t = Y > 0; S.append([(P[t].mean() + (~P[~t]).mean()) / 2, P[t].mean(), (P & ~t).sum() / (~t).sum(), (P == t).all(1).mean()]); flights.append([(P[F == q] == t[F == q]).all(1).mean() for q in range(len(codes))])
        S = np.array(S); fl = np.mean(flights, 0); out[k] = dict(balanced=round(S[:, 0].mean(), 4), sd=round(S[:, 0].std(ddof=1), 4), found=round(S[:, 1].mean(), 4), false=round(S[:, 2].mean(), 4), all4=round(S[:, 3].mean(), 4), all4sd=round(S[:, 3].std(ddof=1), 4), flights=[round(v, 3) for v in fl]); print(k, {a: b for a, b in out[k].items() if a != 'flights'})
    os.remove(part); json.dump(dict(source='PADRE, Parrot Bebop 2, https://github.com/AeroLabPUT/UAV_measurement_data', flights=codes, windows=len(Y), seconds=N / FS, seeds=SEEDS, results=out), open(sys.argv[2], 'w'), indent=1)
