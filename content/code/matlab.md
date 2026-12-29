# MATLAB and Python side by side

A small library that does the same in both languages, with the same names. Load a file, get the 29 features, the entropies and the envelope spectrum.

[lab:fig kind=code-matlab]

| | Python | MATLAB |
|---|---|---|
| Files | [`faultlab.py`](code/python/faultlab.py) | [folder `code/matlab`](https://github.com/21zubair/mission-fault-diagnostics/tree/main/code/matlab) |
| Needs | numpy, scipy | no toolbox |
| Demo | `python faultlab.py` | `demo_outer_race` |

**Checked:** Python gives the numbers of this website, and the MATLAB files give the numbers of Python (29 features, 5 entropies and the envelope on real recordings, equal to 14 digits). The MATLAB files were run in GNU Octave 11.3, not in MATLAB itself.

## Load a recording and find the fault

```python
from faultlab import *

x, fs = load('o1.wav')                                   # also .mat, .csv, .npy
b = bearing_frequencies(8, 0.235, 1.245, 0, 25)          # rollers, diameters, angle, shaft in Hz
f, a = envelope_spectrum(x, fs, (2000, 6000))
print(b['BPFO'], line(f, a, b['BPFO']) / a[5:500].mean())
print(features(x[:4096], fs, b['BPFO'], b['BPFI'], (2000, 6000)))
```

```matlab
[x, fs] = audioread('o1.wav');
b = bearing_frequencies(8, 0.235, 1.245, 0, 25);
[f, a] = envelope_spectrum(x, fs, [2000 6000]);
plot(f, a), xlim([0 400])
F = signal_features(x(1:4096), fs, b.BPFO, b.BPFI, [2000 6000])
```

## Known datasets

```python
x, rpm = load_cwru('130.mat')                  # drive end; 'FE' and 'BA' for the others
x, fs, shaft, load_lb = load_mfpt('OuterRaceFault_1.mat')
W = windows(x, 4096)                           # rows of 4096 samples
```

```matlab
S = load('130.mat'); x = S.X130_DE_time; rpm = S.X130RPM;
S = load('OuterRaceFault_1.mat'); x = S.bearing.gs; fs = S.bearing.sr;
```

## Entropy and complexity

| Function | Paper |
|---|---|
| `permutation_entropy(x, m, tau)` | [Bandt and Pompe 2002](https://doi.org/10.1103/PhysRevLett.88.174102) |
| `sample_entropy(x, m, r)` | [Richman and Moorman 2000](https://doi.org/10.1152/ajpheart.2000.278.6.H2039) |
| `dispersion_entropy(x, m, c, tau)` | [Rostaghi and Azami 2016](https://doi.org/10.1109/LSP.2016.2542881) |
| `multiscale_dispersion_entropy(x, scales, m, c)` | [Azami et al. 2017](https://doi.org/10.1109/TBME.2017.2679136) |
| `multivariate_dispersion_entropy(X, m, c)` | [Azami et al. 2019](https://doi.org/10.3390/e21090913) |
| `lempel_ziv(x)` | Lempel and Ziv 1976, signal cut at its median |

More algorithms, each with its formula, are in the [entropy file](#code-entropy).

## A test without shared bearings

```python
score = bearing_wise_accuracy(X, y, bearing_id)          # needs scikit-learn
```
