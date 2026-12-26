# Models compared

Which model is the best? Published tables give very different answers. Most of the difference comes from **how the data were split**, not from the model.

## A fair test on three data sets

These values come from a 2025 preprint that keeps every physical bearing entirely in training or entirely in test ([arXiv 2509.22267](https://arxiv.org/abs/2509.22267)). They are mean macro AUROC in percent, with standard deviation. A value of 50 means guessing.

| Model | UORED | Paderborn | CWRU |
|---|---|---|---|
| WDCNN, raw signal | 90.7 ± 5.4 | 55.1 ± 19.5 | 63.2 ± 10.2 |
| WDCNN, spectrum | **93.1 ± 4.3** | 63.9 ± 16.1 | 70.9 ± 9.0 |
| WDCNN, envelope spectrum | 89.9 ± 6.1 | **79.6 ± 13.1** | 74.5 ± 9.4 |
| Random forest | 85.6 ± 4.7 | 69.8 ± 15.7 | **84.3 ± 8.7** |
| SVM | 81.3 ± 8.6 | 64.4 ± 15.8 | 75.5 ± 12.9 |

What to learn from it:

1. **No model wins everywhere.** A random forest is best on CWRU.
2. **The input matters as much as the model.** On Paderborn the envelope spectrum lifts the same network from 55 to 80.
3. **The spread is large.** With ± 15 most differences are not significant.

## The same models with a leaky split

When windows of one bearing are in both parts, the same study reaches 99.7 to 100. On Paderborn the raw-signal network jumps from about 54 to 99.7. The model learned to recognise the bearing, not the fault.

## What benchmark papers agree on

- [Zhao et al. 2020](https://doi.org/10.1016/j.isatra.2020.08.010) tested many deep networks on seven public data sets with open code. Spectra as input worked better than raw signals, and splitting by time order lowered the accuracy strongly on some of them.
- [Zhao et al. 2021](https://doi.org/10.1109/TIM.2021.3116309) did the same for unsupervised transfer between loads, speeds and machines.
- [Smith and Randall 2015](https://doi.org/10.1016/j.ymssp.2015.04.021) checked each CWRU recording by classical envelope analysis. Many are easy, some do not show the expected lines at all.

## Remaining life of aircraft engines

RMSE in flights on the four parts of C-MAPSS, as collected in [arXiv 2007.09868](https://arxiv.org/abs/2007.09868) and [arXiv 2104.05049](https://arxiv.org/abs/2104.05049). Lower is better.

| Model | FD001 | FD002 | FD003 | FD004 |
|---|---|---|---|---|
| Gradient boosting | 15.67 | 29.09 | 16.84 | 29.01 |
| 2D CNN | 18.45 | 30.29 | 19.82 | 29.16 |
| Deep LSTM, [Zheng 2017](https://doi.org/10.1109/ICPHM.2017.7998311) | 16.14 | 24.49 | 16.81 | 28.17 |
| 1D CNN, [Li 2018](https://doi.org/10.1016/j.ress.2017.11.021) | 12.61 | 22.36 | 12.64 | 23.31 |
| Domain-adaptive CNN, 2021 | **11.78** | **16.95** | **11.56** | **18.23** |

FD002 and FD004 have six operating conditions, which makes them much harder. See [operating conditions](#multi-regimes).

## Now try it yourself

[lab:loadshift]

## Rules for your own table

1. Split by machine or bearing, never by window.
2. Give mean and spread over several seeds and splits.
3. Include a simple baseline with physical features.
4. Give the same tuning effort to your competitors.
5. Report macro F1 or AUROC, not accuracy alone.
6. Publish the code and the exact file list.
