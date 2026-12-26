# When the load changes

A model learns at one load and must work at another. This is the everyday situation in industry, and the point where many published methods fail.

[lab:loadshift]

## What happens

Training and test data come from different distributions: $p_{train}(x)\ne p_{test}(x)$, although the rule $p(y\mid x)$ may be the same. The error on the new load can be bounded as

$$ \epsilon_{new}\ \le\ \epsilon_{old}+\tfrac12\,d(\mathcal D_{old},\mathcal D_{new})+\lambda $$

$d$ measures how far the two distributions are apart, and $\lambda$ is the error of the best single model for both. You can lower $d$ by better features.

## Results in this lab

Macro F1 of eight classifiers on our real recordings:

| Features | Random split | Light → heavy | Heavy → light |
|---|---|---|---|
| Size and spikes | 88–99 % | 60–85 % | 44–75 % |
| Shape of the spectrum | 93–100 % | 56–98 % | 48–78 % |
| Entropies | 99–100 % | 53–89 % | 62–99 % |
| Envelope lines | 100 % | **93–100 %** | **85–100 %** |
| All 29 | 99–100 % | 70–100 % | 59–99 % |

Lowest and highest of the eight classifiers. You can repeat every number in the lab. They come from three bearings only, so they show the effect and do not rank the methods.

**Two surprises.** Taking all 29 features is worse than taking the three physical ones. And the choice of features matters more than the choice of classifier.

## Why quiet faults are missed

With size features, heavy to light is the harder direction. A model trained at heavy load expects strong impacts. At light load the same fault is quiet and looks healthy. The other way round, a strong signal lies further out on the same side of the border.

## Remedies, from simple to complex

1. **Physics.** Use fault frequencies and orders. They do not move.
2. **Normalise** by load and speed.
3. **More variety.** Record at several loads; three different ones help more than ten times the data at one load.
4. **Augment.** Change size and add noise to the training windows.
5. **Adapt.** Use unlabelled data of the new load to align the features: [transfer and generalisation](#learning-transfer).
6. **Say "I do not know".** Reject samples that lie far from all training data.

## Data sets with several loads

| Data set | What changes |
|---|---|
| [CWRU](https://engineering.case.edu/bearingdatacenter) | 0 to 3 hp |
| [Paderborn](https://mb.uni-paderborn.de/en/kat/research/bearing-datacenter) | speed, torque and radial force, four settings |
| [HUST, Hanoi](https://data.mendeley.com/datasets/cbv7jyx4p9/1) | three loads and five bearing types |
| [MCC5-THU gearbox](https://doi.org/10.17632/p92gj2732w.2) | changing speed and load during the recording |

All of them are in the [catalogue](#datasets-catalogue) with links and size.
