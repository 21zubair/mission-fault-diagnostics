# 32. How sure are we?

A forecast without a range is half a forecast. The range is not a sign of weakness. It is the part that the planner needs most.

[lab:concept kind=course-update]

## Where doubt comes from

| Source | Example | Can more data reduce it? |
|---|---|---|
| Measurement | noise of the sensor | yes |
| Model | wrong shape of the curve | partly |
| Material | two equal bearings, very different lives | no |
| Future | load and speed of next month | no |

## The idea: predict, measure, correct

Each day three steps:

1. **Predict** with the model where the damage should be today, and how unsure this is.
2. **Measure.** The sensor is unsure as well.
3. **Correct.** Take the mean of both, but give more weight to the surer one:

$$ K=\frac{\sigma_{model}^2}{\sigma_{model}^2+\sigma_{sensor}^2},\qquad x=x_{model}+K\,(z-x_{model}) $$

The new doubt is smaller than both old ones. Repeated each day this is the **Kalman filter**. It navigates aircraft and satellites, and it follows damage just as well.

## Many futures at once

A bell curve is not enough when the law is curved. Then take a thousand trial machines in the computer, each with a slightly different crack and a different growth. These are the **particles**. After each measurement those that fit are multiplied, and those that do not fit die out. Let the survivors run on until they reach the limit. The days of their ends **are** the forecast, with its range for free.

[code:prognosis.py#particle_rul]

## Worked example

[lab:solved kind=course-update]

## Is the range honest?

Suppose you gave a "90% range" for a hundred bearings. The truth should lie inside about ninety times. If it is sixty, you were too sure of yourself. If it is a hundred, your ranges are too wide to help. **Count it.** Few reports do.

## In practice

Give the planner three dates: the earliest reasonable, the most likely, and the latest. Say which date the plan should respect. For a machine that endangers nobody it may be the middle one. Where people stand beside it, it is the first.

## What research works on

[lab:newest kind=uq]

## Check yourself

[lab:ask kind=course-update]

Go deeper: [judging a forecast](#prognosis-uncertainty), [a model that is corrected by its sensors](#ai-twin).
