# Code library

Every algorithm of this site as short, readable Python, with the maths beside it. Copy one function or take a whole file.

[lab:fig kind=code-start]

## Get it

```bash
git clone https://github.com/21zubair/mission-fault-diagnostics
cd mission-fault-diagnostics/code
pip install numpy scipy scikit-learn
python signals.py
```

Each file runs by itself and prints a small demonstration. The results you see on these pages come from exactly these runs. The deep learning file also needs `torch`, and the EntropyHub tour needs `EntropyHub`.

> For a complete study in one command, with feature selection and ablation, go to [full study in Python and MATLAB](#code-study).

## What is inside

| File | Page | Algorithms |
|---|---|---|
| `signals.py` | [Signals](#code-signals) | fault frequencies, simulator, spectrum, envelope, kurtogram, cepstrum, wavelets, order tracking, averaging, EMD, VMD |
| `entropy.py` | [Entropy](#code-entropy) | Shannon, spectral, approximate, sample, fuzzy, permutation, dispersion, multiscale, hierarchical, multivariate |
| `entropyhub_tour.py` | [EntropyHub guide](#code-entropyhub) | the whole toolkit explained |
| `features.py` | [Features and selection](#code-features) | statistics, Fisher score, mRMR, PCA, reinforcement learning mask |
| `learning.py` | [Classifiers](#code-learning) | nearest neighbours, softmax, support vectors, forest, anomaly detection |
| `deep.py` | [Deep learning](#code-deep) | 1-D CNN, autoencoder, saliency |
| `transfer_federated.py` | [Transfer and federated](#code-shared) | CORAL, MMD, FedAvg |
| `evaluation.py` | [Fair testing](#code-evaluation) | metrics, AUC, splits, leak check, significance |
| `prognosis.py` | [Remaining useful life](#prognosis-models) | indicators, five forecasting models, scores, replacement age |

The labs in your browser use the same ideas in JavaScript: [`dsp.js`](https://github.com/21zubair/mission-fault-diagnostics/blob/main/assets/js/dsp.js) for signals and entropies, [`kin.js`](https://github.com/21zubair/mission-fault-diagnostics/blob/main/3d/kin.js) for the movement of the 3D models.

## Your own data

The functions want a one-dimensional numpy array and a sampling rate:

```python
from scipy.io import loadmat
from signals import best_band, envelope_spectrum

x = loadmat("your_file.mat")["your_variable"].ravel()
fs = 12000
kurtosis, low, high = best_band(x, fs)
f, E = envelope_spectrum(x, fs, low, high)
```

> The demonstrations use simulated signals, so everyone gets the same numbers. Their accuracies say nothing about real machines.
