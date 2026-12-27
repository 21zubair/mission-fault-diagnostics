# Time domain

The simplest features look at the waveform itself: how large is it, what shape has it, how fast does it change? No single one is enough. Drag through the life of a bearing to see why.

[lab:lifefeat]

## The eight that everyone uses

For samples $x_1 \dots x_N$ with mean $\mu$ and standard deviation $\sigma$:

| Feature | Formula | Reacts to |
|---|---|---|
| RMS | $\sqrt{\frac1N\sum x_i^2}$ | overall energy, late damage, load |
| Peak | $\max\lvert x_i\rvert$ | single knocks |
| Kurtosis | $\frac1N\sum\left(\frac{x_i-\mu}{\sigma}\right)^4$ | rare large values, early spalls |
| Skewness | $\frac1N\sum\left(\frac{x_i-\mu}{\sigma}\right)^3$ | one-sided motion, rub |
| Crest factor | $\frac{\text{peak}}{\text{RMS}}$ | impacts, not load |
| Shape factor | $\frac{\text{RMS}}{\frac1N\sum\lvert x_i\rvert}$ | change of waveform |
| Impulse factor | $\frac{\text{peak}}{\frac1N\sum\lvert x_i\rvert}$ | impacts |
| Clearance factor | $\frac{\text{peak}}{\left(\frac1N\sum\sqrt{\lvert x_i\rvert}\right)^2}$ | very early impacts |

The last four have no unit. They survive a change of sensor gain, which makes them easier to transfer between datasets.

## All features of this category

[lab:ftable kind=time]

## What makes a good health indicator

- **Monotonic**: moves in one direction as damage grows.
- **Trendable**: behaves alike in different units of the same machine.
- **Separable**: the change is large compared with normal scatter.
- **Robust**: load and speed alone do not move it much.

> Normalise by a healthy period of the same machine whenever you can. A kurtosis of 4 means little; a kurtosis that was 3.0 for a year and is now 4 means a lot.
