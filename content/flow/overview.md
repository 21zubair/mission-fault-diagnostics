# From signal to features

A diagnosis program never looks at the raw signal alone. It cuts it, cleans it, turns each piece into a few numbers and keeps the numbers that help. Press Play and follow one real recording through all steps.

[lab:pipeline]

## The five steps

| Step | Question | Typical result here | Page |
|---|---|---|---|
| 1 Acquire | What do I record, how fast, how long? | 24 414 samples per second | [Acquisition](#flow-acquire) |
| 2 Clean | What in this signal is not the machine? | Offset, hum and spikes removed | [Preprocessing](#flow-clean) |
| 3 Extract | Which numbers describe the condition? | 29 features per window | [Extraction](#flow-extract) |
| 4 Select | Which of them are needed? | 3 to 6 features | [Selection](#flow-select) |
| 5 Decide | Healthy or not, and what is damaged? | A class with a probability | [Pattern recognition](#learning-pattern) |

## How much is thrown away

One window has 4096 numbers and leaves the pipeline as four.

> **Worked example.** One hour at 24 414 Hz has $24\,414\cdot3600=87.9$ million samples, or 176 MB with 16 bits. Windows of 4096 samples with 50 % overlap give $87.9\cdot10^6/2048\approx42\,900$ rows. With four features of 4 bytes this is 0.69 MB: 256 times less. This is why small sensors send features instead of signals.

## The order matters

- **Clean before you cut**, or every window starts and ends with a filter error.
- **Split before you select.** Choosing features with the test data is the most frequent way to a result that is too good. [Honest evaluation](#learning-evaluation) shows how large the error is.
- **Look before you calculate.** Plot ten windows of every recording first.

## Try it

```python
import numpy as np
from mission import recording, feature_table

X, y, info = feature_table()
print(X.shape, "windows and features")
x, fs = recording("o1")
print(len(x), "samples became", X.shape[1], "numbers per window")
```

## Limits

All recordings here come from one test rig at one speed, with damage made on purpose. The pipeline is general, the best settings are not.
