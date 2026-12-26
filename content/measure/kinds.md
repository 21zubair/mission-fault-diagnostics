# Kinds of signals

Before you choose a method, ask what kind of signal you have. The wrong method for the kind gives a clean picture and a wrong answer.

[lab:sigkinds]

## A small map

| Kind | Can you predict it? | Typical source | Tool to start with |
|---|---|---|---|
| Periodic | Exactly | Imbalance, gear mesh | [Spectrum](#signals-fourier) |
| Random, stationary | Only its statistics | Flow, friction | Averaged spectrum, [features](#features-statistical) |
| Cyclostationary | Its rhythm, not its details | Damaged rolling bearing | [Envelope](#signals-envelope) |
| Transient | No | Impact, start, stop | [Wavelets](#signals-wavelet), [time-frequency maps](#signals-time-frequency) |
| Changing speed | Only with a speed signal | Wind turbine, vehicle | [Order tracking](#signals-order-tracking) |

## Stationary: a simple test

Cut the record into pieces and calculate the same number for each piece, for example the RMS. If the values differ much more than chance allows, the signal is not stationary.

> **Worked example.** For independent random samples, the RMS of a piece with $n$ values scatters by about $1/\sqrt{2n}$. With $n=1000$ this is 2.2 %. If your pieces differ by 30 %, something changed: speed, load, or the machine.

```python
import numpy as np

rng = np.random.default_rng(1)
steady = rng.normal(size=20_000)
rising = steady * np.linspace(1, 1.8, 20_000)

for name, x in {"steady": steady, "rising": rising}.items():
    rms = np.sqrt((x.reshape(20, 1000) ** 2).mean(axis=1))
    print(f"{name}: scatter {rms.std() / rms.mean() * 100:.1f} %, chance alone {100 / np.sqrt(2000):.1f} %")
```

## Contact, non-contact and the kind of signal

A temperature is one slow number per minute. Vibration is thousands of numbers per second. A camera gives a picture. [Heterogeneous data](#datasets-heterogeneous) shows how to use them together.

## Limits

Real signals are mixtures. A gearbox with a damaged bearing in changing wind is periodic, cyclostationary and non-stationary at once. The usual way is to remove one layer after the other: first the speed, then the gears, then look for the bearing.
