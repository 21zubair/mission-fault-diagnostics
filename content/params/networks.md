# Networks: one setting at a time

A small convolutional network on the raw signal, with noise 5 dB stronger than the signal. Ten settings were changed one after the other. Every point is the mean of nine trainings.

[lab:pline kind=net]

## What we saw

Score of the best setting: 0.96. Scatter between repetitions: about 0.02. Everything smaller than this proves nothing.

| Setting | Too small | Flat top | Too large |
|---|---|---|---|
| Learning rate | 0.0001: 0.81, hardly learns in the time | 0.001 to 0.03: 0.94 | 0.1: 0.92, jumps over the solution |
| Window | 512 samples: 0.81, half a turn | 4,096: 0.96 | not seen |
| First filter | 4 samples: 0.86, sees noise only | 16 to 32 samples: 0.94, about 1 ms | 256: 0.89, blurs the hit |
| Filters | 2: 0.80, too simple | 16 to 32: 0.94 | not seen |
| Layers | 1: 0.73 | 3 to 4: 0.94 to 0.95 | not seen |
| Rounds | 3: 0.89, not finished | 8 to 50: 0.94 to 0.95 | not seen |
| Overlap of the windows | none: 0.92 | 75 % and more: 0.95 | not seen |
| Extra noise in the training | none: 0.94 | 0.6 of the strength of the signal: 0.96 | 1.0: 0.77, nothing left to learn |
| Windows per step | | 8 to 128: 0.94 to 0.95 | |
| Dropout | | 0 to 0.8: 0.94 | |

- **The data settings win.** Window, overlap and extra noise move the score as much as the network itself.
- **Two popular settings did nothing here:** windows per step and dropout. The network is small, with 24,000 weights.
- **The score on the training data says nothing.** It is 100 % at nearly every point (orange), whatever happens on new recordings (blue).
- **"Not seen"** means that our range ended before it.

## One run is not a result

[lab:pseeds]

The twelve runs above use the same recordings, the same split and the same settings. Only the starting numbers of the weights differ, and the score goes from 0.88 to 0.95. Many papers report a gain that is smaller.

## Order of work

1. **Learning rate first**, in steps of three. Nothing else matters while it is wrong.
2. Then the length of the window and the width of the first filter, in milliseconds and not in samples. One ringing of a bearing lasts about 1 to 3 ms.
3. Then size and rounds together, with new recordings as the judge.
4. Then extra noise in the training. Dropout and weight decay only if the gap to the training stays large.
5. At the end repeat the best setting with at least five starting values.

For recurrent, transformer and graph networks the [table of all parameters](#params-overview) gives the usual values. We have not swept those here.
