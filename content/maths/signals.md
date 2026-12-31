# Mathematics of signals

How does a computer hear which tones are in a signal? It winds the signal around an axis and looks where the mean lies.

[lab:helix]

## The transform

$$X[k]=\sum_{n=0}^{N-1}x[n]\,e^{-2\pi ikn/N}$$

Each line is a dot product of the signal with a turning arrow. Done directly it costs $N^2$ multiplications, with the fast method ([Cooley and Tukey 1965](https://doi.org/10.1090/S0025-5718-1965-0178586-1)) about $N\log_2N$. For 4096 samples that is 340 times less.

## Three laws to remember

| Law | Formula | Means |
|---|---|---|
| Sampling | $f_s>2f_{\max}$ | higher tones come back as false low ones |
| Sharpness | $\Delta f\cdot T=1$ | to part two lines 0.5 Hz apart, listen for 2 seconds |
| Convolution | $y=h*x\ \Leftrightarrow\ Y=H\cdot X$ | a filter is a multiplication in the spectrum |

## Beats and sidebands

A gear wheel off centre makes the tone of the teeth louder and softer once in a turn:

$$(1+m\cos\omega_rt)\cos\omega_zt=\cos\omega_zt+\frac m2\cos(\omega_z+\omega_r)t+\frac m2\cos(\omega_z-\omega_r)t$$

One slow change becomes two lines beside the main line. The same formula explains a broken bar in a motor, where $\omega_z$ is the supply and $\omega_r$ twice the slip frequency.

## The outline

$$z(t)=x(t)+i\,\mathcal H\{x\}(t)=a(t)\,e^{i\varphi(t)},\qquad a=\lvert z\rvert$$

A knock makes the machine ring at a high tone. The outline $a(t)$ forgets the tone and keeps the rhythm of the knocks. See [Envelope](#signals-envelope).
