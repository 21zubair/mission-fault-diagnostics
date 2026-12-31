# How results are measured

A method is as good as the number that proves it. This page shows all common measures of fault diagnosis and prognosis, sorted by the question that they answer. Choose one: its moving picture, its formula, its best value, its trap and, where we have one, an example from a paper open below.

[lab:measureboard]

## One number, a curve, or a surface

| Kind | What it is | Good for | It hides |
|---|---|---|---|
| **One number (1D)** | a point on a scale, such as F1 or RMSE | tables, comparing many methods | where the errors are |
| **Curve or plane (2D)** | a value over one thing, or a table of two things: ROC curve, confusion matrix, t-SNE map | understanding one method | how much of it is chance |
| **Surface (3D)** | a value over two things: score over two settings, forecast over time and life | choosing settings, seeing where a method breaks | exact values |

## A short choice

1. **Is there a fault?** Detection rate and false alarm rate together, best as a [curve](#measures-curves). If faults are rare, also the precision.
2. **Which fault?** [Confusion matrix](#measures-confusion) and macro F1.
3. **How sure?** Calibration curve and Brier score.
4. **How long?** RMSE for the tables, [horizon, alpha-lambda and coverage](#measures-forecast) for the decision.
5. **Is it better than the others?** The same splits for all methods, the [scatter](#measures-scores), and a paired test.

## Three rules before any number

- **Keep apart what will be new.** New bearing, new machine or new speed: the test must contain what the training has never seen. [The same method can fall from 0.99 to 0.65](#measures-papers) through the split alone.
- **Decide the measure first.** Whoever calculates twelve measures and shows the best one has shown luck.
- **Say of what the scatter is.** Seeds, splits, bearings and machines scatter by very different amounts.

The questions, traps and formulas on this page are teaching texts. The examples come from the abstracts of the linked papers; we have not repeated their experiments.
