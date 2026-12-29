# Selection: how many, and chosen how

From 121 features to a few. The ranking was made inside the training part only, 30 times with other recordings.

[lab:pselect]

## What we saw

The noise is strong here (−5 dB), the test keeps whole recordings apart, and the numbers are for the linear discriminant.

| Ranking | 8 features | 20 features | 40 features |
|---|---|---|---|
| L1 | 0.92 | 0.94 | 0.95 |
| mRMR | 0.85 | 0.90 | 0.92 |
| Random forest | 0.84 | 0.91 | 0.94 |
| By chance | 0.85 | 0.92 | 0.94 |
| Fisher | 0.63 | 0.78 | 0.93 |
| Mutual information | 0.62 | 0.77 | 0.91 |

- **Scoring each feature alone is worse than chance.** Fisher and mutual information put RMS, mean value, peak and peak to peak at the top. All of them say the same: how loud it is. Eight features by chance say eight different things.
- **A method that looks at features together wins when you keep few.** L1 reaches 0.92 with 8 features.
- **In strong noise more features help,** up to about 40. Each one is weak alone.
- **Stable is not the same as good.** Mutual information names almost the same features each time (0.94 of 1), and with 8 features it is the weakest.

## Settings of the selection

| Setting | Start with | Why |
|---|---|---|
| Method | a filter that punishes twins, such as mRMR | quick, and hard to fool |
| Number | the smallest within one scatter of the best | simple models last longer |
| Limit for twins | correlation 0.9 | one of each family is enough |
| Place in the program | **inside** each training part | outside is a leak |

## How large is the leak?

If the features are ranked with all data and the test comes afterwards, the test has already helped. With few recordings and many features this alone can turn a useless method into a good one. Try it: rank random numbers with all labels, keep the best ten and classify. The score will be far above chance.

Read next: [feature selection](#features-selection) and [honest evaluation](#learning-evaluation).
