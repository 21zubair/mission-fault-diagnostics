# Multiscale, hierarchical, multivariate

One entropy value looks at one time scale and one sensor. Machines act on many scales and are measured by several sensors. Three extensions address that.

[lab:scales]

## Multiscale

Average groups of $s$ neighbouring samples and compute the entropy of the shorter series, for $s = 1, 2, \dots, S$:

$$y^{(s)}_j = \frac{1}{s}\sum_{i=(j-1)s+1}^{js} x_i$$

You get a curve instead of a number. Two weaknesses: averaging is a low-pass filter, so high-frequency detail is lost; and at scale $s$ only $N/s$ samples remain, so values start to scatter. **Composite** and **refined composite** versions reduce the scatter by using all $s$ starting points, averaging the pattern probabilities before taking the logarithm.

## Hierarchical

Split the signal into averages and differences, then split both again:

$$Q_0(x)_j = \frac{x_{2j}+x_{2j+1}}{2} \qquad Q_1(x)_j = \frac{x_{2j}-x_{2j+1}}{2}$$

After $k$ levels there are $2^k$ nodes, each covering its own frequency band. High bands, where impacts ring, are kept. The record still halves at every level, so three or four levels are the usual limit.

## Multivariate

Several sensors on one gearbox are not independent. Multivariate entropies build patterns from **all channels together**, so a change in the relation between channels becomes visible even when each channel alone looks normal. The number of possible patterns grows fast with the number of channels, so most methods limit which combinations they count.

Before computing: use the same sampling clock for all channels, normalise each channel, and state the order of the axes.

## A fair comparison of entropy features

1. Same windows, same splits, same classifier for every method.
2. Similar number of features. Forty values will usually beat three, whatever they are.
3. Show sensitivity to $m$, $c$ or $r$, and record length.
4. Add noise in steps and report the whole curve.
5. Report time per window. Accuracy that costs a thousand times more is a different product.
6. Split by [physical bearing or gearbox](#learning-evaluation), not by window.
