# 25. Machine learning

So far you gave the rules: if there is a line at 87.8 Hz, it is the outer ring. A program that learns finds its rules itself, from examples whose answer is known.

[lab:concept kind=course-learn]

## The idea

1. Turn each record into a few features, chapter [9](#course-features). It becomes a **point**.
2. Give each point its **label**: healthy, outer ring, inner ring.
3. Let the program find borders between the clouds.
4. Judge new points by the side on which they fall.

That is all. The methods differ only in the shape of the border:

| Method | How it decides | Good when | Watch out |
|---|---|---|---|
| Nearest neighbours | the closest known points vote | few data, first try | needs scaling |
| Support vector machine | the border with the widest free street | 50 to 5,000 records | needs scaling and two settings |
| Random forest | hundreds of small decision trees vote | many features of different kinds | cannot go beyond what it has seen |
| Boosted trees | each tree corrects the one before | tables of features | overfits if it runs too long |

On good features they often differ by one or two percent. **The features decide, not the classifier.**

## Try it

[lab:classify]

## Worked example, by hand

[lab:solved kind=course-learn]

## Where do labels come from?

This is the real problem of our field. A label is a repaired machine whose old part somebody has looked at. In a plant there are few. In a laboratory they are made on purpose, with a grinder or a spark, and such damage looks too clean. So ask of every dataset: *how were the faults made?*

## In Python

[code:learning.py#classic_models]

## Three rules for a clean study

- **Scale with the training data only.** Mean and scatter of the test data are secrets that you must not use.
- **Choose settings inside the training data**, with a second split.
- **Begin with the simplest method.** If nearest neighbours reach 97%, a network has little left to win, and you should know that before you build it.

## Common mistakes

- Features that know the answer, such as the number of the file or the day of the measurement.
- Ten features for ten records.
- No class "unknown". New faults do come.

## What research works on

[lab:newest kind=ml]

## Check yourself

[lab:ask kind=course-learn]

Go deeper: [the methods with pictures](#learning-machine-learning), [the workflow step by step](#learning-steps), [choose features on real data](#features-selection).
