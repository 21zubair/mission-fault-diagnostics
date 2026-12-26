# Health indicators

A health indicator is one number that goes steadily from healthy to failed. Finding a good one is half of prognosis.

[lab:indicator]

These are real measurements from the fast shaft of a 2 MW wind turbine: 50 days, 6 seconds per day, until an inner race fault was found.

## What makes a good indicator?

**Monotonicity.** Damage does not heal, so the indicator should move in one direction:

$$ Mon=\frac{\bigl|\#(\Delta y>0)-\#(\Delta y<0)\bigr|}{K-1} $$

**Trend.** It should follow age. The lab uses the rank correlation with time:
$Tre=|\text{corr}(\text{rank}(y),\text{rank}(t))|$.

**Robustness.** It should not jump. With the smooth part $\tilde y$:

$$ Rob=\frac1K\sum_k\exp\left(-\left|\frac{y_k-\tilde y_k}{y_k}\right|\right) $$

With several machines there is a fourth, **prognosability**: all of them should fail at nearly the same value.

$$ Pro=\exp\left(-\frac{\text{std}(y_{fail})}{\text{mean}|y_{fail}-y_{start}|}\right) $$

## Three ways to build one

1. **One physical feature**, such as the line at a fault frequency. Easy to explain.
2. **Fusion.** Take several features and use the first principal component, or a distance from the healthy state: $HI=\sqrt{(z-\mu_0)^\top\Sigma_0^{-1}(z-\mu_0)}$.
3. **Learned.** Train a network to output a health value, for example by the rebuilding error of an autoencoder.

## What the lab shows

- The line at 9.30 times shaft speed grew about eight times. RMS changed by about a quarter.
- Kurtosis is good in the beginning. In many bearings it falls again when the damage spreads; here the record ends before that.
- Strong smoothing looks better on paper, but reacts late. A smoother that uses **future** values must not be used for live predictions. The one here uses only the past.

## Where to set the limit

There are three honest ways: a standard such as ISO 20816 for vibration velocity, the values at which earlier machines were found damaged, or a cost calculation. Taking the last value of the same record, as many examples do, uses knowledge from the future.

## Three traps

1. **Smoothing with the future.** A centred moving average uses values that are not known yet. Smooth only backwards.
2. **Scaling with the end.** Dividing by the maximum of the whole life tells the model when the end comes.
3. **Speed and load.** Root mean square doubles when the speed rises. Compare only equal conditions, or model the condition as an input.

[code:prognosis.py#smooth]

> **Entropy as an indicator.** Entropy often falls when the first regular knocks appear and rises when the damage spreads. So it is not monotonic by itself. Use the distance of the whole [multiscale curve](#features-multiscale) from its healthy shape.

## In Python

[code:prognosis.py#monotonicity]

[code:prognosis.py#prognosability]

[code:learning.py#MahalanobisDetector]
