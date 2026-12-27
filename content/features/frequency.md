# Frequency domain

The spectrum shows which frequencies are in the signal. Four groups of features read it. Choose one and see what it looks at.

[lab:specread]

## The four groups

Let $P_k$ be the power at frequency $f_k$, and $p_k=P_k/\sum P_k$ its share.

**1. Position and width.** The centre of mass and the spread around it:

$$ f_c=\sum_k p_kf_k \qquad \sigma_f=\sqrt{\sum_k p_k(f_k-f_c)^2} $$

> **Worked example.** Shares 0.5 at 100 Hz, 0.3 at 1,000 Hz, 0.2 at 4,000 Hz. $f_c=50+300+800=1150$ Hz. $\sigma_f=\sqrt{0.5\cdot1050^2+0.3\cdot150^2+0.2\cdot2850^2}=1477$ Hz.

**2. Energy in bands.** The share between two frequencies. Easy to explain, but the limits must fit the machine.

**3. Shape.** A few sharp lines, or a flat floor? Flatness divides the geometric mean by the plain mean: 1 for flat noise, near 0 for pure tones. Spectral entropy asks the same question with a logarithm.

**4. Cepstrum.** Take the logarithm of the spectrum and transform again. A family of lines at equal distances, such as the sidebands of a damaged gear, becomes one peak at the time between two hits.

## All features of this category

[lab:ftable kind=freq]

## Watch out

- **Speed moves everything.** At another speed all shaft lines shift. Use [orders](#signals-order-tracking) or compare only at the same speed.
- These features say **that** the spectrum changed, not **which part** is damaged. For that you need [lines at fault frequencies](#features-envelope).
- The sensor and its [mounting](#measure-mounting) also change the spectrum.
