# Health indicators

A health indicator is one curve that tells how far a machine is from its healthy state. Every forecast stands on it, so this is the step that decides.

## Three ways to get one

**Direct.** A physical value: root mean square, height at a fault frequency, metal in the oil. Easy to explain, often flat for a long time.

**Distance from healthy.** Learn the healthy state from the first days, then measure how far each new window lies from it. With mean $\mu$ and covariance $\Sigma$ of the healthy features:

$$h(x) = \sqrt{(x-\mu)^\top \Sigma^{-1} (x-\mu)}$$

[code:learning.py#MahalanobisDetector]

**Learned.** An autoencoder trained on healthy data rebuilds healthy windows well and damaged ones badly. Its error is the indicator, $h(x) = \lVert x - g(f(x)) \rVert^2$. See [deep learning code](#code-deep).

## What makes it good

For $K$ values $h_1 \dots h_K$ of one unit and several units $u$:

$$\text{Monotonicity} = \frac{\left|\#\{h_{k+1}>h_k\} - \#\{h_{k+1}<h_k\}\right|}{K-1}$$

$$\text{Trendability} = |\mathrm{corr}(h, t)| \qquad \text{Prognosability} = \exp\!\left(-\frac{\mathrm{std}_u(h_{end})}{\mathrm{mean}_u|h_{end}-h_{start}|}\right)$$

- **Monotonicity:** damage does not heal, so the curve should not fall.
- **Trendability:** it should change through the whole life, not only at the end.
- **Prognosability:** all units should fail at a similar level. Otherwise no limit $L$ makes sense.

[code:prognosis.py#monotonicity]

[code:prognosis.py#prognosability]

## Three traps

1. **Smoothing with the future.** A centred moving average uses values that are not known yet. Smooth only backwards.
2. **Scaling with the end.** Dividing by the maximum of the whole life tells the model when the end comes.
3. **Speed and load.** Root mean square doubles when the speed rises. Compare only equal conditions, or model the condition as an input.

[code:prognosis.py#smooth]

> **Entropy as an indicator.** Entropy often falls when the first regular knocks appear and rises when the damage spreads. So it is not monotonic by itself. Use the distance of the whole [multiscale curve](#features-multiscale) from its healthy shape.
