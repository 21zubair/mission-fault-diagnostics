# Wrappers

A wrapper asks the classifier itself: how well do you work with this set? It sees pairs, and it is slow, because each question is a training.

[lab:sellattice]

Each circle is one of the 64 possible sets of six features. Two of them, the phases, work only together. Watch **Forward** walk past them, and **Backward** keep them.

## The price of the questions

| Search | Trainings for $d$ features | $d=30$, choose 8 |
|---|---|---|
| Exhaustive | $2^d-1$ | about $10^9$ |
| Forward | $\sum_{i=0}^{k-1}(d-i)$ | 212 |
| Backward | $\sum_{i=k+1}^{d}i$ | 429 |
| Genetic algorithm | size × generations | often 1000 to 10 000 |

Multiply by the number of parts of the cross-validation.

[lab:selbook kind=wrapper]

> **The more you ask, the more you fool yourself.** Ten thousand sets tested on the same forty recordings: one of them fits by luck. The validation result then promises too much. Only recordings that the search never saw tell the truth.
