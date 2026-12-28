# Modern network designs

Most new papers combine a handful of building blocks. If you know what each block assumes about the signal, you can read almost any of them.

[lab:attention]

## Convolution: the same pattern, anywhere

$$ y_i=\sum_{k}w_k\,x_{i+k}+b $$

A small filter slides along the signal. **Assumption:** what matters is local and may appear at any time. Good for impacts. The first layer should be wide, about one ringing of the structure, as in WDCNN by [Zhang et al. 2017](https://doi.org/10.3390/s17020425). Residual shrinkage networks add a learned threshold that removes noise inside the network ([Zhao et al. 2020](https://doi.org/10.1109/tii.2019.2943898)).

## Recurrence: a memory

The LSTM cell keeps a state $c_t$ and learns what to forget ([Hochreiter and Schmidhuber 1997](https://doi.org/10.1162/neco.1997.9.8.1735)):

$$ f_t=\sigma(W_f[h_{t-1},x_t]),\quad i_t=\sigma(W_i[h_{t-1},x_t]),\quad c_t=f_t\odot c_{t-1}+i_t\odot\tanh(W_c[h_{t-1},x_t]) $$

**Assumption:** order matters, and the past explains the present. Good for slow trends and [remaining life](#prognosis-engines).

## Attention: compare everything with everything

$$ \text{Attention}(Q,K,V)=\text{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V $$

**Assumption:** distant parts of the signal belong together. That fits repeated impacts. The price: cost grows with the square of the length, and it needs more data than a convolution. An example for rotating machines is [Jin et al. 2022](https://doi.org/10.1016/j.neucom.2022.04.111).

## Autoencoder: learn what is normal

$$ \min_{\theta,\phi}\ \|x-g_\phi(f_\theta(x))\|^2 $$

Train on healthy data. A fault is rebuilt badly, so the error rises. **Assumption:** faults look different from anything healthy. The variational form adds a term that keeps the inner code close to a normal distribution, $D_{KL}(q(z\mid x)\,\|\,\mathcal N(0,I))$.

## Generators: more data for rare faults

**GAN.** A generator and a judge play against each other:
$\min_G\max_D\ \mathbb E[\ln D(x)]+\mathbb E[\ln(1-D(G(z)))]$.

**Diffusion.** Add noise step by step, $x_t=\sqrt{\bar\alpha_t}\,x_0+\sqrt{1-\bar\alpha_t}\,\epsilon$, and train a network to guess that noise: $\min_\theta\|\epsilon-\epsilon_\theta(x_t,t)\|^2$.

**Take care:** a generator repeats what it has seen. It cannot invent the signature of a fault that you never measured.

## Graph networks: sensors as a network

$$ H^{(l+1)}=\sigma\!\left(\tilde D^{-1/2}\tilde A\tilde D^{-1/2}H^{(l)}W^{(l)}\right) $$

$\tilde A$ says which sensors are connected. **Assumption:** the relation between sensors carries information. See [Li et al. 2022](https://doi.org/10.1016/j.ymssp.2021.108653) and [multivariate data](#multi-overview).

## Self-supervised learning: labels for free

Hide part of the signal and let the network fill it in, or make two changed copies of a window and ask the network to match them:

$$ \ell_{i}=-\ln\frac{\exp(\text{sim}(z_i,z_i')/\tau)}{\sum_{k\neq i}\exp(\text{sim}(z_i,z_k)/\tau)} $$

Then a few labelled examples are enough for the last layer. This leads to [foundation models](#learning-foundation-models). Take care with the changes: turning a signal over in time is harmless for an image, but it changes the physics of an impact.

## Choosing

| You have | Start with |
|---|---|
| Fixed-speed vibration, medium data | 1D CNN with a wide first layer |
| Changing speed | order-domain or time-frequency input, then a CNN |
| Slow process data | LSTM, temporal CNN |
| Many related sensors | graph network, attention over channels |
| Only healthy data | autoencoder, [T² and SPE](#multi-monitoring) |
| Much unlabelled data | self-supervised training |
