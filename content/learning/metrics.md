# Metrics

Accuracy, precision, recall, F1, AUC and the rest all come from the same few counts. Move the alarm line first, then read the full report of a real classifier.

[lab:threshold]

## Four counts, many names

A fault detector can be right in two ways and wrong in two ways: true positive (TP), true negative (TN), false positive (FP) and false negative (FN).

| Metric | Formula | The question it answers |
|---|---|---|
| Accuracy | $\dfrac{TP+TN}{N}$ | How often is it right? |
| Precision | $\dfrac{TP}{TP+FP}$ | When it raises an alarm, is it true? |
| Recall, sensitivity, detection rate | $\dfrac{TP}{TP+FN}$ | How many faults does it catch? |
| Specificity | $\dfrac{TN}{TN+FP}$ | How often does it stay quiet when it should? |
| False alarm rate | $\dfrac{FP}{FP+TN}$ | How often does it cry wolf? |
| F1 | $\dfrac{2PR}{P+R}$ | Are precision and recall both good? |
| MCC | $\dfrac{TP\,TN-FP\,FN}{\sqrt{(TP+FP)(TP+FN)(TN+FP)(TN+FN)}}$ | Do prediction and truth agree, in all four counts? |

## A full report for several classes

This lab trains a small neural network in your browser on simulated bearings, then tests it on new ones.

[lab:metrics]

With several classes, compute the metric for each class and then average.

- **Macro** average: every class counts the same. Use it when rare faults matter, which is nearly always.
- **Weighted** average: every window counts the same, so the big class rules.
- **Micro** average: for one label per window it equals accuracy. Do not report both.

**AUC** is the chance that a random faulty sample gets a higher score than a random healthy one. It needs no threshold. When faults are rare, show the precision-recall curve as well, because the ROC curve hides false alarms.

## Remaining useful life

Prognosis predicts a number, so it needs other metrics.

[lab:rul]

| Metric | Formula, with $d=\hat y-y$ | Remark |
|---|---|---|
| RMSE | $\sqrt{\frac1n\sum d^2}$ | punishes large errors |
| MAE | $\frac1n\sum \lvert d\rvert$ | easy to explain, in hours or cycles |
| NASA score | $\sum e^{-d/13}-1$ if $d<0$, $\sum e^{d/10}-1$ if $d\ge 0$ | punishes late predictions more |

## Which ones belong in your paper?

1. Accuracy, because readers expect it.
2. Macro F1, always.
3. The confusion matrix, so that readers see **which** faults are confused.
4. False alarm rate and missed fault rate, if the method is meant for real machines.
5. Mean and standard deviation over several runs and over held-out units. See [honest evaluation](#learning-evaluation).
