# Entropy, step by step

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
