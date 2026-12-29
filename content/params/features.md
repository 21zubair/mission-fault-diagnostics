# Features: window, noise and their own settings

A feature is not good or bad by itself. It is good for a window length, a noise level and a setting. Choose any of the 121 features and see.

[lab:pfeat]

## What we saw

- **No feature wins everywhere.** The best five change from column to column and from noise to noise.
- **Long windows help all features that count or average.** Below 1,024 samples, about one turn of this shaft, most fall apart.
- **A little noise can help.** Some features become steadier, because noise covers differences between healthy recordings that have nothing to do with a fault.
- **Following the load** is a second question. A feature can separate well and still need another limit for each load.

## Settings inside the features

Entropies are the best example, because they have many settings. The same is true for the bands of wavelets or the order of a prediction model.

[lab:pheat kind=own]

The usual advice is a starting point only. On these recordings short patterns do better than long ones for most entropies. The reason is simple: long patterns need more samples than a window holds.

| Entropy | Number of possible patterns | Samples needed, at least 10 for each |
|---|---|---|
| Permutation, m = 4 | 4! = 24 | 240 |
| Permutation, m = 6 | 6! = 720 | 7,200 |
| Dispersion, m = 2, c = 6 | 6² = 36 | 360 |
| Dispersion, m = 4, c = 6 | 6⁴ = 1,296 | 12,960 |

## Report a feature so that others can repeat it

- window length, sampling rate and overlap
- all settings of the feature, and who chose them, with which data
- what happens at half and at double the setting
- the time for one window
- the scatter between machines, not only between windows
