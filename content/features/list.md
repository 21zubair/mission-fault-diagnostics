# Test on real data

Which features really tell a healthy bearing from a damaged one? This table calculates a working set of 29 features, from four categories, on real recordings.

[lab:featcalc]

## How to read the last column

**Separation** is the distance between the two mean values, measured in standard deviations:

$$ d=\frac{|\mu_1-\mu_0|}{\sqrt{(\sigma_1^2+\sigma_0^2)/2}} $$

Below 1 the two groups overlap a lot. Above 3 a single limit nearly separates them. Switch to the inner race fault and see how the order changes: **there is no best feature, only a best feature for a fault.**

> The healthy bearing in this data set was recorded at one load only. Part of the separation can come from differences between the recordings, and not from the fault. Read the numbers as an example, not as a ranking for your machine.

## Where the 29 come from

| Category | Features here | Learn it |
|---|---|---|
| Time domain | 14 | [size, shape, speed of change](#features-statistical) |
| Frequency domain | 7 | [position, bands, shape](#features-frequency) |
| Entropy and complexity | 4 | [basic entropies](#features-entropy) |
| Envelope and fault lines | 4 | [the only group that knows the bearing](#features-envelope) |

Size features grow with damage, but also with load and speed. Ratios such as kurtosis have no unit, so they react less to load; they rise early and can fall again when damage spreads.

## How the numbers are made

Each recording lasts 2 seconds and is cut into windows of 4,096 samples at 24,414 Hz, which is 168 ms or about four shaft turns. The formulas are in the file `assets/js/feat.js`, and the automatic tests compare them with SciPy.
