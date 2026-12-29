# Signals in code

From raw vibration to evidence. The matching lessons are under [Signals](#signals-fourier).

[lab:fig kind=code-signals]

## Fault frequencies

$$f_{BPFO}=\frac{n f_r}{2}\left(1-\frac{d}{D}\cos\phi\right),\quad f_{BPFI}=\frac{n f_r}{2}\left(1+\frac{d}{D}\cos\phi\right),\quad f_{BSF}=\frac{D f_r}{2d}\left(1-\Big(\frac{d}{D}\cos\phi\Big)^2\right),\quad f_{FTF}=\frac{f_r}{2}\left(1-\frac{d}{D}\cos\phi\right)$$

[code:signals.py#bearing_frequencies]

[code:signals.py#planetary_frequencies]

## A bearing to practise on

Each time a rolling element meets the pit, the housing rings and dies away:

$$x(t)=\sum_k A_k\,e^{-\beta(t-T_k)}\sin\big(2\pi f_{res}(t-T_k)\big)+n(t),\qquad T_{k+1}-T_k=\frac{1+\delta_k}{f_{fault}}$$

The small random $\delta_k$ is slip. It is the reason why real lines are a little blurred.

[code:signals.py#simulate_bearing]

[code:signals.py#simulate_gear]

## Spectrum

$$X_k=\frac{2}{\sum w_n}\left|\sum_{n=0}^{N-1} w_n x_n e^{-i2\pi kn/N}\right|,\qquad \Delta f=\frac{f_s}{N}$$

The window $w$ keeps strong tones from leaking over weak ones.

[code:signals.py#spectrum]

## Envelope analysis

The analytic signal $x_a = x + i\,\mathcal{H}\{x\}$ has the envelope $|x_a|$. Its spectrum shows how often the resonance is struck.

[code:signals.py#bandpass]

[code:signals.py#envelope_spectrum]

## Which band? Spectral kurtosis

$$K(f)=\frac{\langle |X(t,f)|^4\rangle}{\langle |X(t,f)|^2\rangle^2}-2$$

It is 0 for steady noise and high where short bursts live. Trying several window lengths gives a small kurtogram (idea: Antoni, 2006 and 2007).

[code:signals.py#spectral_kurtosis]

[code:signals.py#best_band]

## Cepstrum

$$c(\tau)=\mathcal{F}^{-1}\{\ln|\mathcal{F}\{x\}|\}$$

A whole family of sidebands folds into one peak at the time between them.

[code:signals.py#cepstrum]

## Wavelet map

$$W(s,t)=\int x(u)\,\frac{1}{s}\,\psi^*\!\left(\frac{u-t}{s}\right)du,\qquad \psi(t)=e^{i\omega_0 t}e^{-t^2/2}$$

[code:signals.py#wavelet_map]

## Changing speed

Resample from equal times to equal angles, then average full turns.

[code:signals.py#order_resample]

[code:signals.py#synchronous_average]

## Decomposition

**EMD** peels off the fastest oscillation again and again: subtract the mean of upper and lower envelope until it swings around zero (Huang and others, 1998).

[code:signals.py#emd]

**VMD** looks for $K$ narrow modes $u_k$ around centre frequencies $\omega_k$ that together rebuild the signal (Dragomiretskiy and Zosso, 2014). In the frequency domain each step is a Wiener filter:

$$\hat u_k(\omega)=\frac{\hat x(\omega)-\sum_{i\neq k}\hat u_i(\omega)}{1+2\alpha(\omega-\omega_k)^2},\qquad \omega_k=\frac{\int_0^\infty \omega|\hat u_k|^2d\omega}{\int_0^\infty|\hat u_k|^2d\omega}$$

[code:signals.py#vmd]

## What the file prints

[out:signals]
