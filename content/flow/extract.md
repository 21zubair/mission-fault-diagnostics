# Feature extraction

A feature is one number that answers one question about a window. Choose a feature and see how it is built from the real signal, and whether it separates healthy from damaged.

[lab:extract]

## Read the picture on the right

Every dot is one real window. The circle is the window you see on the left. A good feature puts the three groups at different heights **and** keeps each group narrow.

- **RMS** follows the load as well as the damage. Its groups are wide.
- **Kurtosis** and **crest factor** react to impacts, whatever their size.
- **Frequency centre** and **dispersion entropy** describe the form of the signal, not its size.
- **The envelope line** asks for one precise fault. It is the only one here that can tell outer from inner race by physics.

> **Worked example: kurtosis by hand.** Window A: 1, −1, 1, −1. Mean 0, variance 1, fourth moment 1: kurtosis 1. Window B: 0, 0, 0, 2, 0, 0, 0, −2. Mean 0, variance $8/8=1$, fourth moment $32/8=4$: kurtosis 4. Both have the same RMS of 1. Only kurtosis sees that B is quiet with two hits.

## From one window to a table

| | RMS | Kurtosis | ... | Line at BPFO | Label |
|---|---|---|---|---|---|
| Window 1 | | | | | healthy |
| Window 2 | | | | | outer race |

Rows are windows, columns are features. Every method of [machine learning](#learning-machine-learning) starts with this table. Keep three more columns that are not features: machine, recording and time. You need them for an honest split.

## Where to go from here

- [The feature atlas](#features-atlas): 185 features from the literature, 113 of them calculated on real recordings
- [Time-frequency features](#features-timefreq): how a map becomes numbers
- [The 29 basic features in one table](#features-list)
- [Entropy, step by step](#features-entropy) and [multiscale entropy](#features-multiscale)
- [Feature engineering](#features-engineering): how to build new ones

## Try it

```python
import numpy as np
import matplotlib.pyplot as plt
from mission import feature_table

X, y, info = feature_table()
names = ["mav", "rms", "peak", "p2p", "sra", "skew", "kurt"]
fig, ax = plt.subplots(1, 2, figsize=(8, 3))
for a, j in zip(ax, (1, 6)):
    for k in np.unique(y):
        a.hist(X[y == k, j], bins=30, alpha=.6, label=str(k))
    a.set_xlabel(names[j]); a.legend()
plt.tight_layout(); plt.show()
```
