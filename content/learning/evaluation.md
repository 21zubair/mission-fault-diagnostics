# Honest evaluation

Many published accuracies near 100 percent come from the way the data was split. Set the true effect of the fault to zero in this lab and look at the left bar.

[lab:leakage]

## How leakage happens

One recording of one bearing is cut into hundreds of windows. A random split puts neighbours from the same recording into training and test. The model does not need to learn the fault: it recognises that particular bearing, its mounting and its noise. Overlapping windows make it worse, because parts of the test signal are then literally in the training set.

| Split | The question it answers | Trust |
|---|---|---|
| Random windows | can the model remember this recording? | low |
| Windows in time blocks | does it work a few seconds later? | low |
| By operating condition | does it work at another load? | medium, same bearing |
| **By physical bearing or gearbox** | does it work on a new unit? | high |
| By dataset or machine | does it work somewhere else? | highest |

Recent studies in [the library](#research-library) measure this effect on well-known public sets and recommend splitting by bearing. Some datasets contain only **one bearing per class**, so a fair split is impossible. The [catalogue](#datasets-catalogue) marks this for every set where it is known.

## If your dataset has one unit per class

- Say so clearly, and call the result a *within-recording* result.
- Use no overlap across the split, and leave a gap between training and test blocks.
- Hold out a whole speed or load.
- Repeat the study on a second set that allows a bearing-wise split.

## Numbers to report

- Balanced accuracy or macro F1 when classes are uneven.
- For alarms: detection rate at a fixed false alarm rate, and how early the alarm comes.
- Mean and spread over seeds **and** over held-out units.
- Tests on units, not on windows. Two hundred windows of one bearing are one independent sample, so a paired test over windows gives far too small p-values.

## Checklist before you submit

1. No bearing, recording or overlapping window in both parts.
2. Scaling, selection and tuning inside the training folds.
3. A simple physical baseline and a simple learning baseline.
4. Same tuning budget for every method.
5. Code, split files and seeds published.

## What new methods have done so far

[lab:progress kind=honest]

All stages on one page: [progress of the methods](#research-progress). What is still missing: [research gaps](#research-gaps).
