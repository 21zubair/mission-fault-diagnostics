# Networks: one setting at a time

A small convolutional network on the raw signal, with noise 5 dB stronger than the signal. Settings are changed one after the other; more are being calculated today. Every point is the mean of nine trainings.

[lab:pline kind=net]

## What each setting does

| Setting | Too small | Too large |
|---|---|---|
| Learning rate | hardly learns in the given time | jumps over the solution |
| Windows per step | slow, noisy steps | too few steps |
| First filter | sees noise only | blurs the hit |
| Filters, layers | too simple | learns the recordings by heart |
| Dropout, weight decay | learns by heart | cannot learn |
| Rounds | not finished | learns by heart |
| Extra noise in the training | learns by heart | nothing left to learn |

## One run is not a result

[lab:pseeds]

## Order of work

1. **Learning rate first**, in steps of three. Nothing else matters while it is wrong.
2. Then the width of the first filter, in milliseconds and not in samples. One ringing of a bearing lasts about 1 to 3 ms.
3. Then size and rounds together, with new recordings as the judge.
4. Then dropout, weight decay and extra noise, if the gap to the training stays large.
5. At the end repeat the best setting with at least five starting values.

For recurrent, transformer and graph networks the [table of all parameters](#params-overview) gives the usual values. We have not swept those here.
