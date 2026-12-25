# Wavelets

A sine wave lasts forever. A bearing impact lasts a few milliseconds. Wavelets are short bursts, so they match impacts better.

[lab:wavelet]

## Continuous transform

$$W(a,b) = \frac{1}{\sqrt{a}}\int x(t)\,\psi^{*}\!\left(\frac{t-b}{a}\right)dt$$

The scale $a$ stretches the wavelet, the shift $b$ moves it. The Morlet wavelet, a sine inside a bell curve, is the usual choice for machines because it looks like a ringing resonance.

## Discrete transform

The discrete version uses only scales that double. Each level splits the signal in a **low** and a **high** half with two short filters, then keeps every second sample. With the simplest one, the Haar wavelet:

$$a_i = \frac{x_{2i}+x_{2i+1}}{\sqrt2} \qquad d_i = \frac{x_{2i}-x_{2i+1}}{\sqrt2}$$

Nothing is lost and the energy is preserved. If you go on splitting the high half too, you get **wavelet packets**, a full tree of narrow bands.

## Uses

- **Denoising.** Transform, shrink small coefficients towards zero, transform back.
- **Band features.** Energy, kurtosis or [entropy](#features-entropy) of every packet band gives a compact feature vector.
- **Images for networks.** Scalograms, with the caution given for [time-frequency maps](#signals-time-frequency).

> Choosing the wavelet matters less than people fear, and choosing the bands matters more. Always report wavelet, levels and threshold, or nobody can repeat your work.
