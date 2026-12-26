# Deep learning

A deep network learns its own features from the raw signal. The basic step, a small kernel sliding along the data, is a filter you already know.

[lab:conv]

How the weights are found is shown on [Learning, step by step](#learning-steps), where you can do it by hand.

## From filter to network

A one-dimensional convolution layer computes

$$h[n] = \mathrm{ReLU}\!\left(\sum_{k} w[k]\,x[n+k] + b\right)$$

for many kernels at once. Pooling shrinks the result, and the next layer looks at a wider stretch. For vibration, a **wide first kernel** (around 64 samples) followed by small ones is a proven recipe, known as WDCNN: the first layer becomes a set of band-pass filters.

## Building blocks

| Block | Sees | Typical use |
|---|---|---|
| 1-D CNN | local patterns | raw vibration, the default baseline |
| 2-D CNN | pictures | spectrograms, scalograms |
| Residual network | deep stacks without fading gradients | larger data |
| LSTM, GRU | order over time | degradation, remaining useful life |
| Transformer | relations over long distances | long records, many sensors |
| State space models (Mamba) | long sequences at lower cost | long raw signals |
| Graph network | links between sensors | sensor networks, gear trains |
| Autoencoder, diffusion | how healthy data is made | anomaly detection, extra data |

## Putting physics inside

Learnable band-pass filters (Sinc layers), envelope layers, inputs in the order domain, or a loss that rewards peaks at the right fault frequencies. These networks need less data and are easier to explain.

## Before you write "our network reaches 99.8 percent"

- Is the split free of [leakage](#learning-evaluation)?
- Does a random forest on ten features reach 99 percent too?
- Did all competitors get the same tuning effort?
- What happens at another speed, with noise, with another bearing?
- Mean and spread over at least five seeds?
