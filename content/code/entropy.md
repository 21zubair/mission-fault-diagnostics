# Entropy in code

One idea, many ways of counting. Read [Entropy, step by step](#features-entropy) first; here is the same path in code. For a tour of a complete toolkit see the [EntropyHub guide](#code-entropyhub).

[lab:fig kind=code-entropy]

$$H=-\sum_i p_i\ln p_i$$

What changes from method to method is only **what counts as an outcome**.

## The building block: embedding

$$\mathbf{x}_i=(x_i,\;x_{i+\tau},\;\dots,\;x_{i+(m-1)\tau})$$

[code:entropy.py#embed]

## Shannon and spectral entropy

Outcomes are amplitude bins, or frequency lines with $p_k=|X_k|^2/\sum_j|X_j|^2$.

[code:entropy.py#shannon]

[code:entropy.py#spectral]

## Approximate and sample entropy

$$\mathrm{SampEn}=-\ln\frac{A}{B},\qquad B=\#\{i<j: d_m(i,j)\le r\},\quad A=\#\{i<j: d_{m+1}(i,j)\le r\}$$

$d$ is the largest difference between two pieces, point by point. Sources: Pincus, 1991; Richman and Moorman, 2000.

[code:entropy.py#sample]

[code:entropy.py#approximate]

## Fuzzy entropy

$$\mathrm{FuzzyEn}=\ln\frac{\phi_m}{\phi_{m+1}},\qquad \phi_m=\operatorname*{mean}_{i<j}\;e^{-d_m(i,j)^p/r}$$

Each piece loses its own mean first, so only the shape counts. Source: Chen and others, 2007.

[code:entropy.py#fuzzy]

## Permutation entropy

$$\mathrm{PE}=-\frac{1}{\ln m!}\sum_{\pi}p(\pi)\ln p(\pi)$$

Source: Bandt and Pompe, 2002.

[code:entropy.py#permutation]

## Dispersion entropy

$$y_i=\Phi\!\left(\frac{x_i-\mu}{\sigma}\right),\quad z_i=\mathrm{round}(c\,y_i+0.5),\quad \mathrm{DE}=-\frac{1}{\ln c^m}\sum_{\pi}p(\pi)\ln p(\pi)$$

With `fluctuation=True` only the steps between neighbouring classes count, which gives $(2c-1)^{m-1}$ patterns and ignores a slow drift. Sources: Rostaghi and Azami, 2016; Azami and Escudero, 2018.

[code:entropy.py#symbols]

[code:entropy.py#dispersion]

## Several channels at once

[code:entropy.py#multivariate_dispersion]

## Several scales

$$y_j^{(s)}=\frac1s\sum_{i=(j-1)s+1}^{js}x_i$$

Averaging (Costa and others, 2002) keeps only the slow part. The hierarchical tree (Jiang and others, 2011) keeps both: averages and half differences.

[code:entropy.py#multiscale]

[code:entropy.py#refined_composite_dispersion]

[code:entropy.py#hierarchical]

## What the file prints

[out:entropy]

Look at the first four lines of the table: the knocks of a damaged bearing make the signal **more** regular, so sample, approximate and fuzzy entropy fall. Permutation entropy hardly moves here, because it does not see the size of the knocks.
