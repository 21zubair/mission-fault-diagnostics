# Learning | Ablation study | Take one group of features away and see what is lost.
import numpy as np
from sklearn.svm import SVC
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import f1_score
from mission import feature_table, load_split

X, y, info = feature_table()
F = info["features"]
groups = {"size": ["rms", "peak"], "spikes": ["kurt", "crest"], "spectrum": ["fc", "stdf", "flat"],
          "entropy": ["se", "pe", "de", "lzc"], "fault lines": ["bpfo", "bpfi", "hio"]}
train, test = load_split(info)            # light load to train, heavy load to test

def score(names):
    c = [F.index(k) for k in names]
    m = make_pipeline(StandardScaler(), SVC(C=10)).fit(X[train][:, c], y[train])
    return f1_score(y[test], m.predict(X[test][:, c]), average="macro")

everything = [k for g in groups.values() for k in g]
full = score(everything)
print(f"all groups            {full:.3f}")
for name, g in groups.items():
    s = score([k for k in everything if k not in g])
    print(f"without {name:12s}  {s:.3f}  ({s - full:+.3f})")
for name, g in groups.items():
    print(f"only {name:12s}     {score(g):.3f}")
