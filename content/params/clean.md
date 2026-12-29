# Preparation: which band, how much cleaning

Before the envelope is taken, a band is chosen. This one choice often decides whether the fault is seen.

[lab:pheat kind=band]

## What the table teaches

- **Clean recording:** almost every band works. Papers that test only clean data can therefore not say which band is right.
- **Strong noise:** many bands fail. Here wide bands between about 1 and 9 kHz win, because this bearing rings in more than one place.
- **Too narrow** is worse than too wide. A band must be wide enough for the rhythm: at least three times the fault frequency, better ten times.

## Other settings of the preparation

| Setting | Start with | Sign that it is wrong |
|---|---|---|
| Order of the filter | 4, run forward and backward | ringing at the edges of the window |
| Scaling | mean and scatter of the training part | test scores that are too good |
| Limit for single spikes | 5 times the scatter | the kurtosis of a damaged bearing falls after cleaning |
| Number of modes in VMD | 3 to 8 | two centres nearly alike |
| Length of the filter in MED | 30 to 200 | hits appear in a healthy signal |

## Choose the band without the answer

In a plant nobody knows the fault yet. So the band must be found from the healthy machine and from rules:

1. Take many healthy records. Mark the hills of their spectrum: these are resonances.
2. Try spectral kurtosis on **several** records. A band that wins only once was a single knock.
3. Prefer a wide band over two or three hills to a narrow one that looks perfect.
4. Write the band down before you look at faulty data.

Then compare with the best possible band, as in the table. The difference is the price of not knowing.
