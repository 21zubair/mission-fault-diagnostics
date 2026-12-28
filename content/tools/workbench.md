# Workbench: your own data, step by step

Load recordings, and the workbench finds out whether they hold one channel or many, how fast they were sampled and which states they show. Then you choose every step yourself, from the sensor to the classifier, and an ablation study tells you which part really helps.

New here? Read [a full study without code](#tools-guide) first, or press **Do all steps for me** after loading data.

[lab:workbench]

## What is found automatically

| Question | Where the answer comes from |
|---|---|
| One channel or many? | the number of columns or variables |
| Sampling rate | a time column, the header of a WAV file, a variable such as `fs`, or the file name (`12kHz`) |
| Shaft speed | a variable or column with rpm, or the file name (`1797rpm`) |
| Classes | folder names, file names, or a column called label, class or fault |
| Kind of sensor | the name of each channel, then the sampling rate |
| Problems | cut-off peaks, gaps, a large offset, two channels that are the same |

What cannot be found is asked. A missing speed is no problem: only the features that look for fault lines need it.

## How the test stays honest

- **Whole recordings are kept apart** when there are at least two for each class. Windows of one recording are too similar to be in training and in test.
- With one recording per class, the test uses **another part of time**, and training windows that touch it are left out.
- Scaling and feature selection are repeated **inside** each test.

Read more on [honest evaluation](#learning-evaluation).

## Hundreds of features, in a fixed order

- 165 formulas in six domains: time, frequency, time-frequency, entropy and complexity, other sciences, between channels. Tick domains, families or single features.
- Size, shape, entropy and fractal features can also be computed on **scales 2 to 5**, on **low and high branches**, on **four frequency bands** and on the **envelope**.
- *Features in sequence* removes copies, compares the domains, ranks single features and adds one after the other. The technical name is sequential forward selection, here with the 40 best mRMR candidates.

## Five kinds of learning

| Kind | What it needs | Methods here |
|---|---|---|
| Supervised | a class for every window | 8 classifiers, 2 networks on features, 12 networks on the signal, 4 graph networks |
| Semi-supervised | a class for a few windows | label spreading, self-training |
| Self-supervised | many windows without a class, then a few with one | contrastive training of a CNN |
| Unsupervised | nothing | k-means, Gaussian mixture, Ward, DBSCAN |
| Only healthy is known | healthy recordings | T², SPE, nearest neighbours, isolation forest, autoencoder |

## Limits

The networks are small, so that they can be trained in a browser: at most 1,024 points per window. For a paper, repeat the best variants in Python with more rounds and several seeds. The buttons under the result give you the features, all settings and a script. The [code for a full study](#code-study) does steps 4 to 8 with the same numbers.
