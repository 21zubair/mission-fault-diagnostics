# Time-frequency features

A spectrum says **which** frequencies are present, but not **when**. Impacts are short, so the "when" matters. A time-frequency map shows both, but a map has thousands of cells. This page shows how it becomes a few numbers.

[lab:tfmap]

## Six questions to one map

| Question | Feature | What a bearing fault does |
|---|---|---|
| Is the energy spread out or in few cells? | Rényi entropy, concentration, flatness | Impacts collect energy: entropy falls |
| Which row comes in hits? | Spectral kurtosis, kurtogram | One band rises far above 0 |
| How different are neighbouring columns? | Spectral flux | Quiet and loud columns alternate |
| Does the centre move? | Movement of the centre, instantaneous frequency | Jumps to the resonance at each impact |
| How much is in each band? | Wavelet packet energies | The band of the resonance grows |
| Does a row repeat at the fault rate? | Modulation spectrum | Only this one names the damaged part |

## Rényi entropy by hand

Scale the map so that all cells add up to 1, then

$$ R_3=-\tfrac12\log_2\sum_{t,f}P(t,f)^3 $$

> **Worked example.** All energy in 4 equal cells: $P=0.25$ each, $\sum P^3=4\cdot0.0156=0.0625$, $R_3=-\frac12\log_2 0.0625=2$ bits. In 256 equal cells: $\sum P^3=256^{-2}$, $R_3=8$ bits. So $2^{R_3}$ is roughly the number of cells that matter.

## Spectral kurtosis by hand

For each row, take the power $p_t=|X(t,f)|^2$ in every column:

$$ SK(f)=\frac{\overline{p^2}}{\overline{p}^{\,2}}-2 $$

> **Worked example.** Ten columns, nine with power 1 and one impact with power 41. Mean $=50/10=5$. Mean of squares $=(9+1681)/10=169$. $SK=169/25-2=4.8$. With ten equal columns it would be $1-2=-1$: a pure tone. Random noise gives 0.

## Which map?

| Method | Good | Bad | Usual features |
|---|---|---|---|
| Short-time Fourier (used here) | Simple, fast, no false energy | One window length for everything | Entropy, flux, centre, spectral kurtosis |
| [Wavelet transform](#signals-wavelet) | Short windows at high frequencies | Many wavelets to choose from | Energy per scale, energy-to-entropy ratio |
| Wavelet packets | Equal bands, few numbers | Bands leak into each other | Energies, entropy, kurtosis per band |
| Wigner–Ville | Sharpest picture | False energy between two parts | Moments, entropy after smoothing |
| [EMD and Hilbert–Huang](#signals-decomposition) | Needs no fixed waves | Waves can mix, no closed theory | Energy per wave, marginal spectrum |
| [VMD](#signals-decomposition) | Clean narrow bands | You must choose how many | Centre frequency, energy, kurtosis per band |
| Synchrosqueezing | Thin lines for changing speed | Weak for short impacts | Path of a line and its height |
| Kurtogram | Finds the band by itself | One random spike can fool it | Best band, largest value |

No map is best for all signals. A window of $\Delta t$ cannot show details finer than about $\Delta f=1/\Delta t$. Our map uses 128 samples: 5.2 ms and 191 Hz.

## Pictures as features

A map is also a picture. Texture measures from photography work on it: contrast and homogeneity from the co-occurrence matrix, or local binary patterns. A [convolutional network](#learning-deep-learning) goes one step further and learns its own texture measures.

## Try it

```python
import numpy as np
import matplotlib.pyplot as plt
from mission import recording

def tf_map(x, n=128, hop=32):
    w = np.hanning(n + 1)[:-1]
    f = np.lib.stride_tricks.sliding_window_view(x, n)[::hop] * w
    return np.abs(np.fft.rfft(f))[:, :n // 2]**2          # time x frequency

def renyi(P):
    P = P / P.sum(); return -.5 * np.log2((P**3).sum())

def flux(P):
    U = P / np.linalg.norm(P, axis=1, keepdims=True)
    return np.linalg.norm(np.diff(U, axis=0), axis=1).mean()

def modulation(P, f, dt):                                  # how strongly rows repeat f times per second
    t = np.arange(len(P)) * dt; w = np.hanning(len(P) + 2)[1:-1]
    return np.mean(np.abs((w[:, None] * P * np.exp(-2j * np.pi * f * t)[:, None]).sum(0)) / (w[:, None] * P).sum(0))

fig, ax = plt.subplots(1, 3, figsize=(10, 3), sharey=True)
for a, name in zip(ax, ("h1", "ov3", "iv3")):
    x, fs = recording(name); P = tf_map(x[8192:8192 + 4096])
    sk = (P**2).mean(0) / P.mean(0)**2 - 2
    print(f"{name}: Renyi {renyi(P):5.2f} bits, flux {flux(P):.2f}, largest SK {sk[2:-1].max():5.1f},"
          f" repeats at BPFO {modulation(P, 81.125, 32 / fs):.2f}, at BPFI {modulation(P, 118.875, 32 / fs):.2f}")
    a.imshow(10 * np.log10(P.T + 1e-12), origin="lower", aspect="auto", extent=[0, 168, 0, fs / 2000], cmap="Blues")
    a.set_title(name); a.set_xlabel("Time (ms)")
ax[0].set_ylabel("Frequency (kHz)"); plt.tight_layout(); plt.show()
```

## Limits

- Every number depends on the window length. Use one setting for all recordings, and write it down.
- Rényi entropy and flatness say **that** there are impacts, not where they come from. A loose bolt gives the same answer.
- With changing speed, first [resample to the shaft angle](#signals-order-tracking).

All these features, with formulas and real values, are in the [feature atlas](#features-atlas).
