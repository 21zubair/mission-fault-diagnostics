# Datasets for fault prognosis

Data that answer the question: how long will it last? They follow a part while damage grows, often until it fails.

[view:prognosis]

## What to look for

| You want to | The data need |
|---|---|
| build a [health indicator](#prognosis-indicator) | one part followed over a long time |
| predict the [remaining life](#prognosis-rul) | **several parts that ran until failure** |
| say how sure you are | many lives under the same condition |
| use it in service | changing speed and load, or a real machine |

Not every set here runs until the end. Some only show how damage grows, or how accuracy gets worse. Read the description before you plan a life forecast.

## Be careful

- Count the **lives**, not the files. Seventeen bearings are seventeen examples, even with a million records.
- Keep whole lives apart: no life may stand in training and in the test.
- Simulated lives are tidy. Real ones jump, rest and get better for a while.
- Always write down which point you call "failure".

Judge a forecast with [the right scores](#prognosis-scores). Some sets also stand under [fault diagnosis](#datasets-diagnosis).
