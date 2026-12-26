# All 29 features, on real data

A feature turns thousands of samples into one number. This table calculates 29 of them from real recordings and compares a healthy bearing with a damaged one.

[lab:featcalc]

## How to read the last column

**Separation** is the distance between the two mean values, measured in standard deviations:

$$ d=\frac{|\mu_1-\mu_0|}{\sqrt{(\sigma_1^2+\sigma_0^2)/2}} $$

Below 1 the two groups overlap a lot. Above 3 a single limit nearly separates them. Switch to the inner race fault and see how the order changes: **there is no best feature, only a best feature for a fault.**

> The healthy bearing in this data set was recorded at one load only. Part of the separation can come from differences between the recordings, and not from the fault. Read the numbers as an example, not as a ranking for your machine.

## The four families

**Time.** Fast and simple. Size features (RMS, peak) grow with damage, but also with load and speed. Ratios such as kurtosis and crest factor have no unit, so they react less to load. They rise early, and can fall again when damage spreads.

**Frequency.** With power $P_k$ at frequency $f_k$ and $p_k=P_k/\sum P_k$, the features are moments of the spectrum: its centre, its width, its shape.

**Entropy.** How unpredictable is the pattern? Entropy does not ask how large the vibration is. Lempel–Ziv complexity belongs here too: it counts how many new words appear when the signal is read as 0 and 1. [Entropy, step by step](#features-entropy) shows how each one is calculated.

**Envelope.** The only family that knows the bearing. It reads the size of the line at a frequency that you calculated from the geometry.

## Features for gears and motors

| Machine | Feature | Page |
|---|---|---|
| Gears | FM0, FM4, sideband ratio | [Gear types](#types-gears) |
| Induction motor | size of the lines at $f_s(1\pm2ks)$ | [Motor types](#types-motors) |
| Shafts | size and phase at 1×, 2×, 0.5× | [Shafts and rotors](#machines-rotor) |

## How the numbers are made

Each recording lasts 2 seconds and is cut into windows of 4,096 samples at 24,414 Hz, which is 168 ms or about four shaft turns. The formulas are in the file `assets/js/feat.js`, and the automatic tests compare them with SciPy.
