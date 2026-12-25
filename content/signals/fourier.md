# Fourier and sampling

The Fourier transform answers one question: how much of each frequency is in this signal? The animation shows the idea without any formula.

[lab:winding]

## The formula

For $N$ samples $x[n]$ taken at rate $f_s$:

$$X[k] = \sum_{n=0}^{N-1} x[n]\, e^{-j 2\pi k n / N}, \qquad f_k = \frac{k f_s}{N}$$

The exponential does the winding, the sum finds the centre of mass. The FFT computes the same thing quickly.

## Three rules that prevent most mistakes

[lab:sampling]

1. **Sample faster than twice the highest frequency present.** Anything above $f_s/2$ folds back and pretends to be something else. Use an analogue filter before sampling.
2. **Resolution comes from time, not from rate.** Two lines closer than about $1/T$ cannot be separated, where $T$ is the record length. Adding zeros makes the curve smoother, not sharper.
3. **Use a window.** The FFT assumes the record repeats forever. Where the ends do not match, energy leaks into the neighbouring lines. A Hann window reduces the leak and makes each line twice as wide.

> **Worked example.** Bearing at 25 Hz, inner race at 135 Hz, sidebands 25 Hz apart. To separate 135 from 140 Hz with a Hann window you need $T \ge 2/5 = 0.4$ s. At 12 kHz that is 4800 samples. A window of 1024 samples lasts 0.085 s and can never show it.

## Limits

An ordinary spectrum gives the average over the whole record. It hides *when* something happened, and it smears as soon as the speed changes. It also hides repeated impacts, whose energy sits around a resonance. The next pages deal with these three problems one after the other.
