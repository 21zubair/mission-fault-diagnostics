# Mathematics of deep learning

## Layers and their size

A layer is a table of weights that moves over the signal. Change the first layer and see how all blocks change. Click a block for its calculation.

[lab:layer3]

The number of samples that one value sees matters most. To notice the rhythm of a fault, the last layer should see at least two knocks. A wind turbine that turns every four seconds needs a very wide view, or a slower signal.

## Learning backwards

One neuron pair, one example, all numbers. Press "One step of learning" a few times.

[lab:backprop]

[Backpropagation](https://doi.org/10.1038/323533a0) is the chain rule, done once from the end to the beginning. The factor $1-h^2$ is small when a neuron is full. Many small factors in a row make the slope vanish. [Shortcuts around layers](https://doi.org/10.1109/CVPR.2016.90), $y=x+g(x)$, keep a factor of 1 and solve this.

## Attention

$$\text{Attention}(Q,K,V)=\text{softmax}\!\left(\frac{QK^\top}{\sqrt d}\right)V$$

Each word, or each piece of a signal, asks all others and mixes what they say.

[lab:attention3]

The root $\sqrt d$ keeps the marks small; without it the softmax would take only one word. The formula comes from [the paper on transformers](https://arxiv.org/abs/1706.03762) (2017).

## Four more formulas

| Network | Formula | Idea |
|---|---|---|
| [Memory (LSTM)](https://doi.org/10.1162/neco.1997.9.8.1735) | $c_t=f_t\odot c_{t-1}+i_t\odot\tilde c_t$ | gates decide what to forget and what to keep |
| [Graph](https://arxiv.org/abs/1609.02907) | $H'=\sigma(\tilde D^{-1/2}\tilde A\tilde D^{-1/2}HW)$ | sensors that hang together share their numbers |
| Autoencoder | $\min\lVert x-g(h(x))\rVert^2$ | learns healthy, stumbles over faults |
| [Diffusion](https://arxiv.org/abs/2006.11239) | $x_t=\sqrt{\bar\alpha_t}\,x_0+\sqrt{1-\bar\alpha_t}\,\epsilon$ | learns to take noise away, then makes new examples |
