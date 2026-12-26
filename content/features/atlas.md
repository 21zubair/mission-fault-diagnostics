# The feature atlas

People have invented hundreds of numbers to describe a signal. This page collects 185 of them, with formula, meaning and source. 113 are calculated here from the real MFPT bearing recordings, so you can see what they do and not only read about it.

[lab:atlas]

## How to read a card

The three first numbers ask three questions. Each is the distance between two groups in steps of their scatter:

$$ d=\frac{|\mu_1-\mu_2|}{\sqrt{(\sigma_1^2+\sigma_2^2)/2}} $$

Above 3 (green) the groups hardly touch. Below 1 (red) they lie on top of each other. The fourth number uses the same formula for **light against heavy load with the same fault**. Here small is good: a feature that moves with the load can be mistaken for a fault.

> **Worked example.** Healthy: mean 0.50, scatter 0.02. Outer race: mean 0.60, scatter 0.04. $d=0.10/\sqrt{(0.0004+0.0016)/2}=0.10/0.0316=3.2$. A limit at 0.54 would nearly separate them.

Choose **Order: best at all three questions** and look at the top of the list. Then choose **Moves least with load**. The two lists are different. That is the whole difficulty of feature selection.

## Should I use them all?

No. Here every family has to work alone, on a load that it has not seen in training.

[lab:families]

The family that uses the geometry of the bearing reaches 100 % with 13 numbers, in both directions and with all three classifiers. Adding a hundred others never helped, and in five of the six cases it made the result worse. **Knowledge first, quantity second.** Without speed and geometry you cannot calculate this family, and then sparsity and entropy are the next to try.

## Which family for which problem?

| You want to… | Start with | Because |
|---|---|---|
| see that something changes, any machine | RMS, peak, shape factors | cheap, understood, in every standard |
| find an early bearing fault | sparsity, spectral kurtosis, envelope lines | impacts are short and repeat |
| name the damaged part of a bearing | envelope and repetition | only geometry tells inner from outer |
| find one bad gear tooth | FM4, demodulation, residual kurtosis | the tooth passes once per turn |
| follow wear of all teeth | FM0, energy ratio, mesh harmonics | many teeth change together |
| watch a machine with changing speed | orders, time-frequency, speed-corrected values | fixed bands do not fit |
| judge a motor without extra sensors | current lines, Park's vector | the current is already measured |
| have no idea what to expect | T² and Q, autoencoder error | they learn what is normal |

## Try it

Four features from four families, written out in full.

```python
import numpy as np
from scipy.signal import hilbert, butter, sosfiltfilt
from mission import recording

def gini(s):                                   # sparsity
    s = np.sort(s); n = len(s); k = np.arange(1, n + 1)
    return 1 - 2 * np.sum(s / s.sum() * (n - k + .5) / n)

def l_kurtosis(x):                             # shape, from ordered values
    s = np.sort(x); n = len(s); i = np.arange(n)
    b0 = s.mean(); b1 = np.mean(i / (n - 1) * s)
    b2 = np.mean(i * (i - 1) / ((n - 1) * (n - 2)) * s)
    b3 = np.mean(i * (i - 1.) * (i - 2) / ((n - 1.) * (n - 2) * (n - 3)) * s)
    return (20 * b3 - 30 * b2 + 12 * b1 - b0) / (2 * b1 - b0)

def higuchi(x, K=10):                          # fractal dimension
    n = len(x); L = []
    for k in range(1, K + 1):
        L.append(np.mean([np.abs(np.diff(x[m::k])).sum() * (n - 1) / (((n - 1 - m) // k) * k * k) for m in range(k)]))
    return np.polyfit(np.log(1 / np.arange(1, K + 1)), np.log(L), 1)[0]

def spectral_kurtosis(x, n=128):               # time-frequency
    w = np.hanning(n + 1)[:-1]
    P = np.abs(np.fft.rfft(np.lib.stride_tricks.sliding_window_view(x, n)[::n // 4] * w))**2
    return ((P**2).mean(0) / P.mean(0)**2 - 2)[2:-2].max()

print("recording   Gini  L-kurt  Higuchi  max SK")
for name in ("h1", "ov3", "iv3"):
    x, fs = recording(name); x = x[8192:8192 + 4096]
    e = np.abs(hilbert(sosfiltfilt(butter(4, [2000, 6000], "band", fs=fs, output="sos"), x)))**2
    print(f"{name:9s} {gini(e):6.2f} {l_kurtosis(x):7.3f} {higuchi(x):8.2f} {spectral_kurtosis(x):7.1f}")
```

## Where the list comes from

Each card links to a paper that defines the feature or explains it well. Some widely used features have no single source, and then the card shows none. Three surveys helped to find gaps: a [survey of 2024 on hand-made features](https://doi.org/10.3390/s24165400), a [review for slow slewing bearings](https://doi.org/10.3390/machines5040021), and a [review of gear indicators](https://doi.org/10.1016/j.proeng.2016.05.131).

## Limits

- The list is long, not complete. New features appear every month, and most are variations of the ones here.
- Values come from **one bearing type on one test rig at one speed**, with damage made on purpose. The healthy bearing ran at one load only.
- Many features have settings: window, band, pattern length, tolerance. With other settings the order changes. Our settings are written on the cards or in `assets/js/featx.js`.
- Exact definitions differ between papers. Always write down the formula that you used.
