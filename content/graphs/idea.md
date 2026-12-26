# What is a graph network?

A machine has many sensors, and they do not live alone: a crack in one shaft shakes all its neighbours. A **graph** writes down who belongs to whom. A graph neural network uses it, so every sensor can listen to its neighbours before it answers.

[lab:graphpass]

## A graph in four letters

$$ G=(V,E,X,A) $$

$V$ are the nodes, here sensors. $E$ are the lines between them. $X$ holds the features of each node, for example the energy in ten frequency bands. $A$ is a table: $A_{ij}=1$ if sensor $i$ and sensor $j$ are connected.

## One layer: collect, then update

Every node collects the values of its neighbours $\mathcal N(i)$ and mixes them with its own:

$$ h_i^{(l+1)}=\sigma\!\left(W_1h_i^{(l)}+W_2\,\frac{1}{|\mathcal N(i)|}\sum_{j\in\mathcal N(i)}h_j^{(l)}\right) $$

$W_1$ and $W_2$ are learned, and **all sensors share them**. So a network with 50 sensors needs no more weights than one with 5. After $l$ layers a node knows about everything within $l$ steps.

**Graph convolution (GCN)** weighs neighbours by how many connections they have ([Kipf and Welling 2017](https://arxiv.org/abs/1609.02907)):

$$ H^{(l+1)}=\sigma\!\left(\tilde D^{-1/2}\tilde A\,\tilde D^{-1/2}H^{(l)}W^{(l)}\right),\qquad \tilde A=A+I $$

**Graph attention (GAT)** learns the weights ([Veličković et al. 2018](https://arxiv.org/abs/1710.10903)):

$$ \alpha_{ij}=\frac{\exp\big(e(h_i,h_j)\big)}{\sum_{k\in\mathcal N(i)}\exp\big(e(h_i,h_k)\big)} $$

## What the answer can be about

| Question | Read the answer from |
|---|---|
| Which sensor or part is faulty? | each node |
| Is this connection broken? | each line |
| What is wrong with the whole machine? | the mean of all nodes |

## Two limits

- **Too many layers make all sensors equal.** Move the slider and see. Two or three layers are normal.
- **The graph must be true.** Wrong connections mix signals that have nothing to do with each other. How to build it is on the [next page](#graphs-build), and whether it helps at all is [tested here](#graphs-test).
