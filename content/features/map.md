# Feature map

A feature turns thousands of samples into one number. People have invented hundreds of them. Here they are in order: **7 categories**, each with its groups, each group with its features.

[lab:featmap]

## Which category for which problem?

| You want to… | Start with |
|---|---|
| see that something changes, on any machine | [Time domain](#features-statistical): size and shape |
| see where the energy moves | [Frequency domain](#features-frequency) |
| find short impacts | [Time and frequency](#features-timefreq), [sparsity](#features-envelope) |
| name the damaged part of a bearing | [Envelope and fault lines](#features-envelope) |
| compare order and disorder, without geometry | [Entropy](#features-entropy) |
| find one bad gear tooth, or judge a motor | [Features by machine](#features-machine) |
| know what is normal, without examples of faults | [Learned features](#features-engineering) |

## A good order to learn

1. Time, frequency, then both together.
2. Envelope: the first features that know the machine.
3. Entropy at one scale, then its three extensions: [multiscale](#features-multiscale), [hierarchical](#features-hierarchical), [multivariate](#features-multivariate).
4. [Build](#features-engineering), [choose](#features-selection) and [test](#features-list) your own set.

## What new methods have done so far

[lab:progress kind=features]

All stages on one page: [progress of the methods](#research-progress). What is still missing: [research gaps](#research-gaps). How window and noise change each feature: [parameter studies](#params-features).
