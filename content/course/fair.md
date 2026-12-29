# 26. Testing fairly

More papers in our field are wrong because of their test than because of their method. The good news: a fair test is not difficult. You only have to know the trap.

[lab:concept kind=course-fair]

## The trap

A bearing is recorded for ten seconds. The record is cut into a thousand windows, and they are shuffled into training and test. Now each test window has a twin in the training set, recorded a moment before, on the same bearing with the same mounting. The program needs no knowledge about faults. It **recognises the bearing**. The result says 99.9%, and in a plant the program fails.

This is called **data leakage**. It is no crime of the program. It answers exactly the question that you have asked.

## Ask the question that you mean

| You want to know | So the test must hold |
|---|---|
| does it know this fault on another bearing? | bearings that are not in training |
| does it work at another load? | a load that is not in training |
| does it work in another plant? | a machine that is not in training |
| does it see faults in time? | records that are *later* than all of training |

## See it yourself

[lab:leakage]

## Worked example: how sure is a number?

Even a fair test has only as many cases as it has independent bearings.

[lab:solved kind=course-fair]

## In Python

The split by group is one line more than the wrong one.

[code:evaluation.py#group_split]

## A report that others can trust

1. How was the split made, and by what?
2. The result of **each** fault, with recall and precision.
3. Mean and scatter over several runs with different random starts.
4. A simple method beside yours, tuned with the same care.
5. Where it fails, and why.
6. Code and settings, so that others can repeat it.

## Common mistakes

- Overlapping windows on both sides of the border.
- Choosing the best of thirty networks *on the test data*. Then the test has become training.
- "Our method is best" with a difference smaller than the scatter. Chapter [38](#course-research) shows the test for it.

## What research works on

[lab:newest kind=fair]

## Check yourself

[lab:ask kind=course-fair]

Go deeper: [evaluation without cheating](#learning-evaluation), [which datasets allow a fair split](#datasets-catalogue).
