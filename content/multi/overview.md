# What is multivariate data?

One sensor gives one view. A machine with ten sensors gives ten views **and** the relations between them. Often a fault changes a relation before it changes any single value.

[lab:corrmap]

The data are from 100 simulated turbofan engines (NASA C-MAPSS).

## Notation

With $D$ channels and $N$ samples the data form a matrix $X\in\mathbb R^{N\times D}$. Its mean is $\mu$ and its covariance

$$ \Sigma=\frac1{N-1}\sum_{i=1}^N(x_i-\mu)(x_i-\mu)^\top,\qquad \rho_{jk}=\frac{\Sigma_{jk}}{\sqrt{\Sigma_{jj}\Sigma_{kk}}} $$

$\rho$ is the correlation. It sees only straight-line relations. **Coherence** does the same for each frequency:

$$ \gamma_{jk}^2(f)=\frac{|S_{jk}(f)|^2}{S_{jj}(f)\,S_{kk}(f)} $$

If two sensors have high coherence at BPFO, they hear the same source.

## Why single limits are not enough

Suppose temperature and load normally rise together. A temperature of 70° at full load is fine. 70° at low load is a fault, although 70° alone is below every limit. The **Mahalanobis distance** measures this:

$$ d^2=(x-\mu)^\top\Sigma^{-1}(x-\mu) $$

It asks how unusual the **combination** is. For Gaussian data, $d^2$ follows a $\chi^2$ distribution with $D$ degrees of freedom.

## Kinds of multivariate data

| Kind | Example | Difficulty |
|---|---|---|
| Same sensor, several places | three accelerometers on a gearbox | order of channels, transfer paths |
| Same place, several directions | x, y and z of one sensor | orientation differs between machines |
| Different sensors | vibration, current, temperature, oil | rates from 50 kHz to once per hour |
| Process data | 21 sensors of an engine per flight | operating conditions |
| Telemetry | 100 channels of a satellite | commands, gaps, very rare faults |

## Preparing it

1. **Align the clocks.** An offset of 1 ms ruins coherence above a few hundred hertz.
2. **One time base.** Average fast channels, hold slow ones. See [heterogeneous data](#datasets-heterogeneous).
3. **Scale each channel** with healthy training data.
4. **Treat gaps openly.** Mark them; do not fill them silently.
5. **Remove the operating condition:** [how](#multi-regimes).

## Methods

| Aim | Method |
|---|---|
| Is anything unusual? | [T² and SPE](#multi-monitoring) |
| Join sensors for one decision | [Sensor fusion](#multi-fusion) |
| Patterns across channels | multivariate entropy, multivariate mode decomposition |
| Learn the relations | graph networks, attention over channels: [designs](#ai-architectures) |
