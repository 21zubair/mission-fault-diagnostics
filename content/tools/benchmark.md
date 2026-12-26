# Benchmark features and classifiers

Which features, which classifier? The honest answer is a table, not a name.

[lab:bench]

**Real bearings** are the MFPT recordings: healthy, outer race fault and inner race fault at several loads. **My own table** takes any CSV, or the features of the recordings you loaded in [Analyse your own signal](#tools-signal).

## What to compare

1. **Performance at a new condition.** Switch from random windows to a change of load and watch the order of the winners change.
2. **Stability.** The small numbers show the spread when the training data are drawn again. Two results within this spread are equal.
3. **Time.** Measured on your computer while you wait, for one window of 4,096 samples. A feature that takes ten times longer must earn it.
4. **Repetition.** The mean correlation between the features. Near 1, ten features say the same thing ten times.

## Your own table

One row per window, one column per feature, one column with the class. The most important setting is **Keep together**: choose the column that names the bearing, the machine or the file. Then all windows of one bearing stay on one side. Try it with *Nothing: random rows* as well. The difference between the two results is the part that came from recognising the bearing instead of the fault.

"Best 3, 6, 12, 24" are chosen by the Fisher score **inside** each training part. Choosing them once on all data would already use the test.

## An ablation study in five lines

| Run | Remove | It answers |
|---|---|---|
| Full method | nothing | how good is it? |
| Without part A | one part at a time | does part A help? |
| Simple baseline | everything new | is all this work needed? |
| Same size, no idea | the new part, replaced by one of equal size | is it the idea or only more weights? |
| Other data | the data set | does it hold elsewhere? |

Repeat each run with several random starts, and test the difference as shown under [honest evaluation](#learning-evaluation).
