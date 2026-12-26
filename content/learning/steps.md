# Learning, step by step

A neural network is a formula with many adjustable numbers. Learning means: compare its answer with the truth, and move every number a little in the direction that makes the error smaller. Here you can do it by hand, with real bearing data.

[lab:backprop]

Press **Next stage** four times to complete one step of learning. Then press **50 rounds** and watch the border move.

## The four stages with formulas

| Stage | Question | Formula for this network |
|---|---|---|
| 1 Forward | What does the network say? | $h_i=\tanh(\sum_j v_{ij}x_j+b_i)$, $\ y=\sigma(\sum_i u_ih_i+c)$ |
| 2 Error | How wrong is it? | $E=-t\ln y-(1-t)\ln(1-y)$ |
| 3 Backward | Which weight is to blame, and how much? | $\frac{\partial E}{\partial u_i}=(y-t)h_i$, $\ \frac{\partial E}{\partial v_{ij}}=(y-t)u_i(1-h_i^2)x_j$ |
| 4 Update | Move against the slope | $w\leftarrow w-\eta\,\frac{\partial E}{\partial w}$ |

Stage 3 is called **backpropagation**. It is the chain rule of calculus, done from the output to the input, so that every slope is calculated only once. Networks with a billion weights learn in exactly this way.

> **Worked example.** One neuron, $y=\sigma(wx)$, $w=0.5$, input $x=2$, truth $t=0$. Forward: $y=\sigma(1)=0.731$. Error: $-\ln(1-0.731)=1.313$. Slope: $(0.731-0)\cdot2=1.462$. Update with $\eta=0.1$: $w=0.5-0.146=0.354$. New output: $\sigma(0.708)=0.670$, error $1.108$. One step made it better.

## A whole project in ten steps

| | Step | Typical mistake |
|---|---|---|
| 1 | Write the question in one sentence: detect, name, locate, measure or predict? | Starting with a network instead of a question |
| 2 | Collect data with machine, speed, load and time written down | Labels without operating conditions |
| 3 | **Split first**, by machine or bearing | Random windows of one recording in training and test |
| 4 | Look at ten examples of each class | Skipping this |
| 5 | Clean and cut into windows ([how](#flow-overview)) | Scaling with test data |
| 6 | Build a simple baseline: three features and a linear model | Comparing only with other deep networks |
| 7 | Choose the model by data size: under 1,000 windows, stay with features | A large network for 200 examples |
| 8 | Train, and watch training and validation error together | Stopping at the best *test* value |
| 9 | Test once, on machines it has never seen; repeat with other seeds | One number without scatter |
| 10 | Explain, set the alarm limit, watch it in operation | No plan for the day when the machine changes |

## The dials of training

**Batch and epoch.** The slope is averaged over a batch, often 32 or 64 windows. One pass over all data is an epoch.

**Step size $\eta$ (learning rate).** Too small: it takes for ever. Too large: the error jumps. Set it to 3 in the lab and see. It is the first dial to turn.

**Optimiser.** Plain descent uses only the present slope. *Momentum* keeps some of the old direction. *Adam* also gives each weight its own step size:

$$ m\leftarrow\beta_1m+(1-\beta_1)g,\quad s\leftarrow\beta_2s+(1-\beta_2)g^2,\quad w\leftarrow w-\eta\,\frac{\hat m}{\sqrt{\hat s}+\epsilon} $$

**Against learning by heart (overfitting).** The training error falls, the validation error rises. Cures, in the order in which to try them: more machines, augmentation (noise, small shifts, changed gain), fewer weights, stopping early, weight decay, dropout.

**Normalisation.** Batch or layer normalisation keeps the numbers inside a network in a healthy range, so deep networks train at all.

## Ten ways to learn

| Way | What it gets | Example with machines |
|---|---|---|
| Supervised | Examples with the right answer | 10 known bearing faults, name the fault |
| Unsupervised | Examples only | Group a year of vibration records |
| Healthy data only | Normal operation | Autoencoder that copies normal signals badly when something changes |
| Self-supervised | Invents its own task | Hide part of the signal and guess it |
| Semi-supervised | Few labels, many examples | 20 inspected gearboxes, 2,000 not inspected |
| Active | May ask for labels | Tells you which turbine to inspect next |
| Transfer | Another machine first | Learn in the laboratory, adapt to the pump |
| Few-shot | A handful of examples per class | A fault that happened three times |
| Federated | Many places, data stays there | Airlines that do not share recordings |
| Reinforcement | A reward after an action | When to stop a machine for repair |

More: [transfer](#learning-transfer), [federated](#learning-federated), [reinforcement](#ai-reinforcement), [self-supervised](#learning-foundation-models).

## Where deep learning began for machines: the deep belief network

Around 2006 deep networks could not be trained directly. The way out was to train **layer by layer without labels**. A *restricted Boltzmann machine* has visible units $v$ and hidden units $h$, and gives every pair an energy:

$$ E(v,h)=-a^\top v-b^\top h-v^\top Wh,\qquad p(h_j=1\mid v)=\sigma\Big(b_j+\sum_iv_iw_{ij}\Big) $$

It learns to make the data probable: $\Delta W=\eta\,(\langle vh^\top\rangle_{data}-\langle vh^\top\rangle_{model})$. The hidden units of the first machine become the visible units of the next. At the end the whole stack is trained with labels. Since about 2015 many papers on bearings used it, several of them [from Xi'an](#research-xian). Today normalisation, better activations and more data have replaced it, but the idea "first learn without labels" is back in [foundation models](#learning-foundation-models).

## Try it

The same network, written with nothing but NumPy.

```python
import numpy as np
from mission import feature_table

X, y, info = feature_table()
keep = y != 2                                   # healthy (0) against outer race (1)
Z = np.log10(X[keep][:, [6, 26]] + .01); t = (y[keep] == 1).astype(float)
Z = (Z - Z.mean(0)) / Z.std(0)

rng = np.random.default_rng(0)
V = rng.normal(0, .5, (2, 2)); b = np.zeros(2); u = rng.normal(0, .5, 2); c = 0.; eta = .5
for epoch in range(201):
    h = np.tanh(Z @ V.T + b)                    # 1 forward
    p = 1 / (1 + np.exp(-(h @ u + c)))
    E = -np.mean(t * np.log(p + 1e-12) + (1 - t) * np.log(1 - p + 1e-12))   # 2 error
    d = (p - t) / len(t)                        # 3 backward
    dH = np.outer(d, u) * (1 - h**2)
    u -= eta * h.T @ d; c -= eta * d.sum()      # 4 update
    V -= eta * dH.T @ Z; b -= eta * dH.sum(0)
    if epoch % 40 == 0:
        print(f"round {epoch:3d}: error {E:.3f}, correct {np.mean((p > .5) == t):.0%}")
```

## Limits

This lab trains and shows the same windows, so its percentage is **not** a test result. For honest numbers see [honest evaluation](#learning-evaluation).
