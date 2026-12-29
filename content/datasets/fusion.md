# Datasets for fusion

Sets that are rich enough to test the joining of sensors: several signals, recorded together, with the same labels.

[lab:dkind kind=fusion+sets]

## Four words that are often mixed up

| Word | Means | Example |
|---|---|---|
| [Multivariate](#datasets-multivariate) | several channels of one kind, one clock | three accelerometers |
| [Multimodal](#datasets-multimodal) | different kinds of physics | vibration and current |
| [Heterogeneous](#datasets-heterogeneous) | different clocks, forms or origins | vibration, temperature once a minute, a repair report |
| Fusion | what you **do** with them: join for one decision | features of all sensors into one classifier |

One set can be all of them at once.

## A fair test of fusion

1. Score of **each sensor alone**, with the same method.
2. Joined data with the **same number of features** as the best single sensor.
3. Joined data with all features.
4. Each sensor missing or wrong, one after the other.
5. Repeat with other machines or bearings in the test.

Fusion has helped only if step 2 beats the best number of step 1 by more than the scatter.

## Where to join

| Level | Good | Weak |
|---|---|---|
| Raw data | nothing is lost | needs one clock and much data |
| Features | simple, strong, any clock | the link inside a window is lost |
| Decisions | a broken sensor hurts little | weak signs are lost early |

Try it: [fusion in the browser](#multi-fusion). Papers: [fusion methods](#research-fusion).
