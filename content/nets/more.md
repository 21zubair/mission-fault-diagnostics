# Spiking, capsule, belief and mixed networks

Less common networks that you will meet in papers on fault diagnosis.

## Spiking networks

A neuron that adds up its input, leaks, and fires when it is full. Nothing is calculated between the spikes.

[lab:spikelab]

$$ \tau\,\dot u=-u+R\,I(t),\qquad u\ge\vartheta\ \Rightarrow\ \text{spike},\ u\leftarrow0 $$

**Example:** with $\tau=10$ ms and no input, a voltage of 1 falls to $e^{-5/10}=0.61$ after 5 ms. Hits that come every 5 ms add up, hits every 50 ms do not. The leak makes the neuron sensitive to a rate.

**For:** battery sensors and neuromorphic chips. **Against:** the spike has no slope, so training needs tricks (surrogate gradients), and few tools exist.

[lab:refs kind=snn]

## Capsule networks

A capsule gives a vector instead of a number. Its length says whether a part is there, its direction how it looks, such as size and position. Lower capsules vote for higher ones. In our field they are used for small data and for several faults at once.

**Example:** the squashing function keeps the direction and limits the length, $v=\frac{\|s\|^2}{1+\|s\|^2}\frac{s}{\|s\|}$. A vector of length 2 becomes $4/5=0.8$ long, one of length 0.1 becomes $0.0099$.

[lab:refs kind=capsule]

## Deep belief networks

The start of deep learning in 2006: layers are trained one after the other as restricted Boltzmann machines with the energy

$$ E(v,h)=-a^\top v-b^\top h-v^\top Wh $$

and then all together. Better start values and ReLU made this unnecessary, but many papers on bearings from 2013 to 2019 use them.

[lab:refs kind=dbn]

## Mixed networks

| Mix | First part | Second part |
|---|---|---|
| CNN + LSTM or GRU | finds hits | reads their rhythm |
| CNN + transformer | makes good pieces | compares them |
| GCN + GRU | links sensors | follows time |
| CNN + KAN | features | readable decision |
| Mixture of experts | several small networks | a gate chooses who answers |
| Wavelet layer + any | time-frequency | the rest |

**Before you mix:** show with an [ablation study](#tools-workbench) that each part is needed. "A + B + C with attention" is not an idea in itself.

[lab:nettrain kind=cnngru]

## Small networks for small computers

Pruning, 8-bit numbers and knowledge distillation make networks fit into a sensor.

[lab:refs kind=light]
