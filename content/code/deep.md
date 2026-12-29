# Deep learning in code

A network that learns its own filters from raw vibration. It needs PyTorch. The lesson is [Deep learning](#learning-deep-learning).

[lab:fig kind=code-deep]

## A 1-D convolutional network

$$y_j^{(l)}=\mathrm{ReLU}\Big(\mathrm{BN}\big(\textstyle\sum_i w_{ij}^{(l)} * y_i^{(l-1)}+b_j^{(l)}\big)\Big)$$

The first kernel is 64 samples wide. It acts like a bank of band-pass filters and is less disturbed by high noise than a chain of small kernels.

[code:deep.py#WideCNN]

## Training

[code:deep.py#train]

## Autoencoder for unknown faults

Trained on healthy windows with the loss $\lVert x-\hat x\rVert^2$. A large error means: I have not seen this before.

[code:deep.py#AutoEncoder]

## What did it look at?

The gradient of the class score with respect to the input shows which samples mattered. If it lights up at the knocks, good. If it lights up everywhere, be careful.

[code:deep.py#saliency]

## What the file prints

[out:deep]

> 100 percent looks great and means little. The simulated faults ring at the same resonance in every recording, so the network has an easy life. Real bearings do not do it this favour.
