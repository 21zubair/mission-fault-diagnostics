# Multiscale entropy

One entropy value looks at one time scale. Machines act on many: a tooth meshes a thousand times per second, a shaft turns twenty times. Multiscale entropy gives a **curve** instead of a number, and it works with **any** [basic entropy](#features-entropy).

[lab:scales]

## Two steps

**Step 1. Make the signal coarser.** Average groups of $s$ neighbouring samples, for $s=1,2,\dots,S$:

$$ y^{(s)}_j=\frac1s\sum_{i=(j-1)s+1}^{js}x_i $$

**Step 2. Calculate your entropy** of every coarse signal, and draw it over $s$.

> **Worked example.** $x=4,2,6,8,1,3$. Scale 2 gives $3,7,2$; scale 3 gives $4,4$. From 4,096 samples only 409 are left at scale 10.

## Three ways to average

| Name | Idea | Effect |
|---|---|---|
| Coarse-grained | blocks begin at the first sample | simple, but the curve scatters at large scales |
| [Composite](https://doi.org/10.3390/e15031069) | use all $s$ possible beginnings, average the entropies | less scatter, $s$ times the work |
| [Refined composite](https://doi.org/10.1109/TBME.2017.2679136) | use all beginnings, average the **counts**, then one logarithm | least scatter, almost never undefined |

## Two weaknesses

- Averaging is a low-pass filter. The high frequencies, where bearing impacts ring, are lost. [Hierarchical entropy](#features-hierarchical) keeps them.
- Few samples remain at large scales. Sample entropy can then become undefined; fuzzy entropy stays calm.

## Settings used here

Real recordings, 2,048 samples (84 ms), four windows each. Shannon 10 bins; permutation $m=4$; sample and fuzzy $m=2$, $r=0.2$ times the standard deviation of the **original** signal at every scale; dispersion $m=2$, $c=5$, each scale normalised by itself.

## All multiscale features

[lab:ftable kind=entropy-multiscale]

Next: [hierarchical entropy](#features-hierarchical).
