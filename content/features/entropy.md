# Basic entropies

Entropy measures how unpredictable something is. For a machine, a change in entropy means the signal has become more regular or more random than it used to be. Watch five of them count. There are hundreds more; this page shows the few ideas behind them.

[lab:entropy]

## The idea behind all of them

If outcome $i$ has probability $p_i$, then

$$H = -\sum_i p_i \ln p_i$$

**What are the outcomes of a vibration signal?** A voltage is continuous, so it has no outcomes until *you* define them. Every entropy is a different answer to one question: **what do we count?** The maximum is $\ln c$, reached when all $c$ outcomes are equally likely. Dividing by it gives a value between 0 and 1.

*Example.* 8 samples fall into three bins 4, 2 and 2 times. $H = -(0.5\ln0.5 + 2\cdot0.25\ln0.25) = 1.04$. Divided by $\ln 3 = 1.10$ gives 0.95.

## Six things you can count

**1. Amplitudes.** Cut the amplitude range into bins. An outcome is "this sample fell into bin $i$". Simple, but blind to time: shuffle the samples and nothing changes. *Shannon entropy of amplitudes.*

**2. The order of neighbours.** Take $m$ neighbours and record only their order. For $m=3$ there are $3! = 6$ possible orders. Fast, and immune to any stretching of the amplitude axis. The price: a big impact and a small ripple can look the same. *Permutation, weighted permutation, slope, increment and bubble entropy.* The later ones bring part of the size back.

**3. Repetition.** $B$ is the number of pairs of length-$m$ pieces that stay within a tolerance $r$; $A$ is the number that still agree for $m+1$ points.

$$\text{SampEn}(m, r) = -\ln\frac{A}{B}$$

Common settings are $m=2$ and $r$ between 0.1 and 0.25 times the standard deviation. The cost grows with $N^2$, and short records may give $A=0$. A soft limit such as $\exp(-(d/r)^2)$ repairs that. *Approximate, sample, fuzzy and range entropy.*

**4. Classes and words.** Give each sample one of $c$ letters and read $m$ letters as one word. There are $c^m$ words, so the record must be much longer than that. The methods differ in how a sample gets its letter: by the median, by equal shares, by the normal curve, by the steps between samples. Fast, and they see size **and** order. *Lempel–Ziv complexity, symbolic dynamic entropy, dispersion entropy and its relatives.*

**5. Distances and directions.** Treat each piece as a point in space. Count the distances between all points, or the angles from one point to the next. *Distribution, diversity, phase and cosine similarity entropy.*

**6. Shares of energy.** Let the outcomes be the lines of a spectrum, the bands of a wavelet, or the modes of a decomposition. *Spectral, wavelet and energy entropy.*

## All of them in one table

[lab:entlist]

## Why there are hundreds of names

What you look at, what you count, the formula, the time scales and the sensors are **five separate choices**. Every combination gets its own name in the literature.

[lab:entmap]

The extensions have their own pages: [multiscale](#features-multiscale), [hierarchical](#features-hierarchical), [multivariate](#features-multivariate).

## Which family for which signal?

| You count | Sees amplitude | Sees order | Cost | Watch out for |
|---|---|---|---|---|
| Amplitudes | yes | no | $N$ | bin choice |
| Order of neighbours | partly | yes | $N$ | equal values |
| Repetition | yes | yes | $N^2$ | undefined or slow |
| Classes and words | yes | yes | $N$ | $c^m$ must stay small |
| Distances, directions | partly | yes | $N$ to $N^2$ | number of bins |
| Energy shares | in bands | no | $N\log N$ | choice of bands |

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
