"""Parameter study of a small 1D convolutional network on the raw public MFPT recordings, with added noise.
Whole recordings are kept apart (three parts, each with every class, as in sweep_models.py). One value is changed at a time, the others stay at the base.
Usage: python tools/params/sweep_net.py folder_of_the_repository out.json"""
import json, sys, time
from pathlib import Path
import numpy as np, torch, torch.nn as nn
from sklearn.metrics import f1_score
R = Path(sys.argv[1]); M = json.load(open(R / 'data/real/mfpt.json')); torch.set_num_threads(1); SNR = -5
wav = [np.frombuffer((R / f"data/real/mfpt/{r['id']}.wav").read_bytes()[44:], '<i2').astype(np.float32) * r['scale'] for r in M['records']]
cls = np.array([{'healthy': 0, 'outer': 1, 'inner': 2}[r['cls']] for r in M['records']])
def windows(W, hop, seed=5):
    g = np.random.default_rng(seed); X, y, rec = [], [], []
    for k, x in enumerate(wav):
        for s in range(0, len(x) - W + 1, hop):
            w = x[s:s + W]; w = w - w.mean(); w = w + g.normal(0, w.std() * 10 ** (-SNR / 20), W); X.append(w / w.std()); y.append(cls[k]); rec.append(k)
    return np.array(X, np.float32), np.array(y), np.array(rec)
BASE = dict(lr=.003, batch=32, kernel=32, channels=16, blocks=3, drop=.2, epochs=25, W=2048, decay=1e-4, overlap=.5, norm=1, aug=0)
class Net(nn.Module):
    def __init__(s, c):
        super().__init__(); L, a, b = [], 1, c['channels']
        for i in range(c['blocks']):
            k = c['kernel'] if i == 0 else 9; L += [nn.Conv1d(a, b, k, stride=4 if i == 0 else 1, padding=k // 2)] + ([nn.BatchNorm1d(b)] if c['norm'] else []) + [nn.ReLU(), nn.MaxPool1d(4 if i else 2)]; a, b = b, min(2 * b, 64 if c['channels'] < 64 else 128)
        s.f = nn.Sequential(*L); s.h = nn.Sequential(nn.Dropout(c['drop']), nn.Linear(a, 3))
    def forward(s, x): return s.h(s.f(x).mean(-1))
def fit(c, seed, tr_rec, te_rec, keep=False):
    torch.manual_seed(seed); g = np.random.default_rng(seed); W = c['W']; X, y, r = windows(W, max(1, int(W * (1 - c['overlap'])))); Z, t, q = windows(W, W, 9); a = np.isin(r, tr_rec); b = np.isin(q, te_rec); X, y, Z, t = torch.tensor(X[a])[:, None], torch.tensor(y[a]), torch.tensor(Z[b])[:, None], t[b]
    n = Net(c); o = torch.optim.AdamW(n.parameters(), c['lr'], weight_decay=c['decay']); w = torch.tensor(1 / np.maximum(1, np.bincount(y, minlength=3)), dtype=torch.float32); ls = nn.CrossEntropyLoss(w / w.sum()); steps = c['epochs'] * int(np.ceil(len(X) / c['batch'])); sch = torch.optim.lr_scheduler.OneCycleLR(o, c['lr'], total_steps=steps); curve = []
    for e in range(c['epochs']):
        n.train(); p = torch.tensor(g.permutation(len(X)))
        for i in range(0, len(X), c['batch']):
            j = p[i:i + c['batch']]
            if len(j) < 2: sch.step(); continue
            v = X[j]
            if c['aug']: v = v * (1 + .2 * torch.randn(len(j), 1, 1)) + c['aug'] * torch.randn_like(v); v = torch.roll(v, int(g.integers(W)), -1)
            o.zero_grad(); l = ls(n(v), y[j]); l.backward(); o.step(); sch.step()
        if keep:
            n.eval()
            with torch.no_grad(): curve.append([round(float(ls(n(X), y)), 4), round(float(ls(n(Z), torch.tensor(t))), 4)])
    n.eval()
    with torch.no_grad(): f = lambda A, u: f1_score(u, n(A).argmax(1).numpy(), average='macro'); return f(Z, t), f(X, y.numpy()), sum(p.numel() for p in n.parameters()), curve
def folds(rep):
    g = np.random.default_rng(rep); part = {}
    for c in range(3):
        for i, q in enumerate(g.permutation(np.where(cls == c)[0])): part[q] = i % 3
    return [([q for q in part if part[q] != k], [q for q in part if part[q] == k]) for k in range(3)]
def score(c, reps=3):
    v, u, n = [], [], 0
    for r in range(reps):
        w = [fit(c, 10 * r + k, tr, te) for k, (tr, te) in enumerate(folds(r))]; v.append(np.mean([x[0] for x in w])); u.append(np.mean([x[1] for x in w])); n = w[0][2]
    return [round(float(np.mean(v)), 4), round(float(np.std(v, ddof=1)), 4), round(float(np.mean(u)), 4), n]
S = dict(lr=('learning rate', [.0001, .0003, .001, .003, .01, .03, .1]), batch=('windows per step', [8, 16, 32, 64, 128]), kernel=('width of the first filter', [4, 8, 16, 32, 64, 128, 256]), channels=('filters in the first layer', [2, 4, 8, 16, 32]), blocks=('layers', [1, 2, 3, 4]), drop=('dropout', [0, .2, .5, .8]), epochs=('rounds', [3, 8, 15, 25, 50]), W=('window (samples)', [512, 1024, 2048, 4096]), overlap=('overlap of the training windows', [0, .5, .75, .875]), aug=('extra noise in the training', [0, .3, .6, 1, 2]))
O = dict(note='made by tools/params/sweep_net.py', base=BASE, snr=SNR, reps=3, sweeps={}); T = time.time(); base = score(BASE); print('base', base, round(time.time() - T), 's', flush=True); O['basescore'] = base
for k, (title, vals) in S.items():
    y = [base if v == BASE[k] else score({**BASE, k: v}) for v in vals]; O['sweeps'][k] = dict(p=title, x=vals, y=y); print(k, [(v, a[0], a[1]) for v, a in zip(vals, y)], round(time.time() - T), 's', flush=True); json.dump(O, open(sys.argv[2], 'w'))
tr, te = folds(0)[0]; O['curve'] = fit({**BASE, 'epochs': 50}, 1, tr, te, True)[3]
O['seeds'] = [round(float(fit(BASE, 500 + s, tr, te)[0]), 4) for s in range(12)]; print('seeds', O['seeds']); json.dump(O, open(sys.argv[2], 'w')); print('done', round(time.time() - T))
