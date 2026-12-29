# Sensor fusion

Two weak witnesses can give a strong case. Fusion joins several sensors into one decision, on one of three levels.

## Three levels

| Level | What is joined | Strength | Weakness |
|---|---|---|---|
| **Data** | raw signals as channels | keeps phase and timing | same rate and clock needed |
| **Feature** | numbers from each sensor | sensors may be very different | many features, few samples |
| **Decision** | the answers of separate models | robust, a sensor may fail | relations between sensors are lost |

A general review is [Khaleghi et al. 2013](https://doi.org/10.1016/j.inffus.2011.08.001). A recent example that uses several levels for rotating machines is [Xiao et al. 2025](https://doi.org/10.1016/j.inffus.2024.102621).

## Data level: weighted mean

Two sensors measure the same quantity with variances $\sigma_1^2,\sigma_2^2$. The best mix is

$$ \hat x=\frac{x_1/\sigma_1^2+x_2/\sigma_2^2}{1/\sigma_1^2+1/\sigma_2^2},\qquad \frac1{\sigma^2}=\frac1{\sigma_1^2}+\frac1{\sigma_2^2} $$

The result is always better than the better sensor alone, **if** the errors are independent. A [Kalman filter](#intro-model) does the same over time.

**Example.** $\sigma_1=1$ and $\sigma_2=2$ give $\sigma=0.89$. The weaker sensor still helps.

## Feature level: joint patterns

**Joint matrix.** Put all features in one vector, then [select](#features-selection).

**Canonical correlation** finds directions in two sensors that agree best: $\max_{a,b}\text{corr}(a^\top X,\,b^\top Y)$.

**Multivariate entropy** asks how unpredictable all channels are **together**. Examples are multivariate multiscale entropy ([Ahmed and Mandic 2011](https://doi.org/10.1103/PhysRevE.84.061918)) and multivariate multiscale dispersion entropy ([Azami et al. 2019](https://doi.org/10.3390/e21090913)). For machines see [Zhou et al. 2021](https://doi.org/10.1016/j.apacoust.2021.108271) and [Ma et al. 2021](https://doi.org/10.1016/j.measurement.2021.109495). Entropy itself is explained in [Entropy, step by step](#features-entropy).

**Multivariate mode decomposition** splits all channels into parts with matching frequencies ([Rehman and Mandic 2009](https://doi.org/10.1098/rspa.2009.0502)).

## Decision level: vote or multiply

**Vote:** the class with most votes. With $n=3$ independent models that are right with probability $p=0.8$, the majority is right with probability $p^3+3p^2(1-p)=0.896$.

**Bayes:** multiply the likelihoods. **Dempster–Shafer:** combine evidence and leave doubt open. Both are calculated on the [knowledge page](#intro-knowledge).

## Learned fusion

Attention gives each sensor a weight that depends on the sample:
$\alpha_s=\text{softmax}(w^\top\tanh(Wh_s))$ and $h=\sum_s\alpha_sh_s$. The weights also show which sensor was important.

## Take care

- **Dependent errors.** Three accelerometers on one housing share the same disturbance. The formulas above then promise too much.
- **A broken sensor** can spoil everything. Test the model with one channel switched off.
- **Does the second sensor help at all?** Compare with the best single sensor before you celebrate.

## What new methods have done so far

[lab:progress kind=fusion]

All stages on one page: [progress of the methods](#research-progress). What is still missing: [research gaps](#research-gaps). Papers and data: [joining sensors](#research-fusion).
