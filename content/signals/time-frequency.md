# Time-frequency maps

When a machine speeds up, one spectrum is not enough. Cut the signal into short pieces, take the spectrum of each, and place them side by side.

[lab:spectrogram]

## The short-time Fourier transform

$$S(t, f) = \left|\int x(\tau)\, w(\tau - t)\, e^{-j2\pi f \tau}\, d\tau\right|$$

The window $w$ slides along the signal. Its length is a trade you cannot escape: a short window is precise in time and vague in frequency, a long one the reverse. In numbers, the spreads satisfy $\Delta t\,\Delta f \ge 1/4\pi$.

## How to read the map

- **Lines that rise with speed** belong to rotating parts. Their ratio to the shaft line is the order.
- **Horizontal lines** are resonances or electrical tones. They do not care about speed.
- **Vertical stripes** are impacts.
- **Bright crossings**, where a rising line meets a horizontal one, are critical speeds.

## Beyond the plain spectrogram

| Method | Gain | Price |
|---|---|---|
| Wavelet transform | resolution adapts to frequency | scales instead of plain frequencies |
| Synchrosqueezing, reassignment | much thinner lines | fragile when lines cross or noise is strong |
| Wigner-Ville | best sharpness for one component | false cross-terms between components |
| Chirplet and demodulation methods | sharp lines at changing speed | need a speed estimate or a search |

These maps are also popular as **input images for neural networks**. That works, but remember that a picture of 224 × 224 pixels keeps little of a record with 100,000 samples. Compare against a network on the raw signal before claiming a benefit.
