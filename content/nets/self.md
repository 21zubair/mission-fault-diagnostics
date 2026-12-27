# Self-supervised learning

Machines run for years, and nobody writes labels. Self-supervised learning makes its own questions from unlabelled data, for example "Do these two pieces come from the same window?"

[lab:ssllab]

## Three kinds of questions

| Kind | Question | Known names |
|---|---|---|
| **Contrastive** | which two views belong together? | SimCLR, MoCo, TS2Vec |
| **Without negatives** | make both views give the same answer, without collapsing | BYOL, SimSiam, VICReg, Barlow Twins |
| **Masked** | fill in the hidden pieces | masked autoencoder, PatchTST |
| **Pretext task** | was the signal reversed, scaled, cut and mixed? | transformation recognition |
| **Prediction** | what comes next? | CPC, large time-series models |

## The mathematics of the contrastive loss

For two views $z_i$, $z_i'$ of one window and all others $z_k$ in the batch:

$$ \ell_i=-\ln\frac{\exp(\text{sim}(z_i,z_i')/\tau)}{\sum_{k\neq i}\exp(\text{sim}(z_i,z_k)/\tau)} $$

## Solved example

Similarities: 0.9 to its partner, 0.1 and $-0.2$ to two others, $\tau=0.5$.

- $e^{1.8}=6.05,\ e^{0.2}=1.22,\ e^{-0.4}=0.67$, sum $7.94$
- $\ell=-\ln(6.05/7.94)=0.27$

With a partner similarity of only 0.1 the loss would be $-\ln(1.22/3.11)=0.93$. So training pulls partners together.

## Which changes are allowed?

A view must keep what matters. For vibration:

| Change | Safe? |
|---|---|
| shift in time, small noise, hide a short piece | yes |
| scale the size | only if size is no sign of damage |
| reverse in time | no: a hit rises fast and rings down slowly |
| stretch the time | no: it moves the fault frequencies |
| band-stop filter | careful: it can remove the resonance |

## From here to foundation models

Train once on many machines, then adjust with a few labels: [foundation models](#learning-foundation-models). A fair test keeps whole machines out of the first training too.

[lab:refs kind=ssl+foundation]
