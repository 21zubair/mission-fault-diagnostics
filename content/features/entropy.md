# Basic entropies

Entropy measures how unpredictable something is. For a machine, a change in entropy means the signal has become more regular or more random than it used to be. Watch each method count its patterns.

[lab:entropy]

## 1. Shannon entropy

If outcome $i$ has probability $p_i$, then

$$H = -\sum_i p_i \ln p_i$$

**What are the outcomes of a vibration signal?** A voltage is continuous, so it has no outcomes until *you* define them. You cut the amplitude range into $c$ bins; an outcome is "this sample fell into bin $i$". Different bins give a different entropy. Every method below is a different answer to the same question: what do we count? The maximum is $\ln c$, reached when all outcomes are equally likely. Dividing by it gives a value between 0 and 1.

*Example.* 8 samples fall into three bins 4, 2 and 2 times. $H = -(0.5\ln0.5 + 2\cdot0.25\ln0.25) = 1.04$. Divided by $\ln 3 = 1.10$ gives 0.95.

## 2. Permutation entropy

Take $m$ neighbours and record only their order. For $m=3$ there are $3! = 6$ possible orders. Count them and apply Shannon's formula. It is fast and immune to any stretching of the amplitude axis. The price: it cannot tell a big impact from a small ripple with the same order, and equal values need a tie rule.

## 3. Approximate and sample entropy

Do not count patterns, count **repetitions**. $B$ is the number of pairs of length-$m$ pieces that stay within a tolerance $r$; $A$ is the number that still agree for $m+1$ points.

$$\text{SampEn}(m, r) = -\ln\frac{A}{B}$$

Approximate entropy came first but compares each piece with itself, which biases it towards regularity. Sample entropy removes that. Common settings are $m=2$ and $r$ between 0.1 and 0.25 times the standard deviation. Cost grows with $N^2$, and short records may give $A=0$, which leaves the value undefined.

## 4. Fuzzy entropy

The hard limit $r$ makes a pair count fully or not at all. Fuzzy entropy uses a smooth weight, for example $\exp(-(d/r)^2)$, after removing the local mean of each piece. The value changes smoothly with $r$ and is defined for short records.

## 5. Dispersion entropy

1. Map every sample through the normal distribution curve to a value between 0 and 1:

$$y_i = \frac{1}{\sigma\sqrt{2\pi}}\int_{-\infty}^{x_i} e^{-(t-\mu)^2/2\sigma^2}\,dt$$

2. Turn it into a class from 1 to $c$: $\; z_i = \mathrm{round}(c\,y_i + 0.5)$.
3. Read $m$ neighbouring classes as one pattern. There are $c^m$ of them.
4. Count the patterns and apply Shannon's formula; divide by $\ln c^m$ to normalise.

It keeps amplitude **and** order, costs only $O(N)$, and works on short signals. Make sure the record is much longer than the number of patterns, $N \gg c^m$. With $m=3$ and $c=6$ that is 216 patterns.

## Every entropy can be extended in three ways

Dispersion entropy is only one of many. What you count, and how you look at the signal, are **two separate choices**. Every cell of this table is a published method:

| What is counted | One scale | [Multiscale](#features-multiscale) | [Hierarchical](#features-hierarchical) | [Multivariate](#features-multivariate) |
|---|---|---|---|---|
| **Repetitions, hard limit:** sample entropy | [2000](https://doi.org/10.1152/ajpheart.2000.278.6.H2039) | [2002](https://doi.org/10.1103/PhysRevLett.89.068102) | [2011](https://doi.org/10.1016/j.cam.2011.06.007) | [2011](https://doi.org/10.1103/PhysRevE.84.061918) |
| **Repetitions, soft limit:** fuzzy entropy | [2007](https://doi.org/10.1109/TNSRE.2007.897025) | [2017](https://doi.org/10.1007/s11517-017-1647-5) | [2021](https://doi.org/10.3390/e23091128) | [2017](https://doi.org/10.1016/j.physa.2016.07.077) |
| **Order patterns:** permutation entropy | [2002](https://doi.org/10.1103/PhysRevLett.88.174102) | [2016](https://doi.org/10.1016/j.bspc.2015.08.004) | [2022](https://doi.org/10.3390/e24030310) | [2012](https://doi.org/10.3390/e14071186) |
| **Classes of amplitude:** dispersion entropy | [2016](https://doi.org/10.1109/LSP.2016.2542881) | [2017](https://doi.org/10.1109/TBME.2017.2679136) | [2021](https://doi.org/10.1155/2021/8824901) | [2019](https://doi.org/10.3390/e21090913) |

The year is the year of the linked paper. Some of these papers add a further idea of their own.

## Which one?

| | Sees amplitude | Sees order | Cost | Watch out for |
|---|---|---|---|---|
| Shannon | yes | no | $N$ | bin choice |
| Permutation | no | yes | $N$ | equal values, lost amplitude |
| Sample | yes | yes | $N^2$ | undefined for short records |
| Fuzzy | yes | yes | $N^2$ | slow, membership function |
| Dispersion | yes | yes | $N$ | $c^m$ must stay small |

## Reading the value on a machine

Higher does not mean worse. A healthy bearing often looks like noise and has **high** entropy. A single spall repeats and **lowers** it. Heavy, spread damage raises it again. So compare with the healthy state, look at the whole curve over [scales](#features-multiscale), and never write that "entropy increases with damage" without showing it.

## A fair comparison of entropies

1. Same windows, same splits, same classifier for every method.
2. A similar number of features. Forty values usually beat three, whatever they are.
3. Show how the result changes with $m$, $c$ or $r$, and with the record length.
4. Add noise in steps and report the whole curve.
5. Report the time per window.
6. Split by [physical bearing or gearbox](#learning-evaluation), not by window.

## All basic entropies

[lab:ftable kind=entropy-one]
