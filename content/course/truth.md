# 24. The alarm rings: is it true?

A test that is right in 95 of 100 cases sounds excellent. For a rare fault, most of its alarms are still false. Whoever has understood this chapter reads research papers differently.

[lab:concept kind=course-truth]

## Count heads before you use a formula

Take 1,000 machines. 20 have the fault. The test finds 90% of the faults and rings wrongly at 5% of the healthy machines.

- Of the 20 sick ones it finds **18**.
- Of the 980 healthy ones it accuses **49**.
- So 67 alarms ring, and only 18 are true: **27%**.

The test is good. It is the rarity of the fault that makes most alarms false.

## The formula

Let $P$ be the share of machines with the fault, $S$ the share of faults that the test finds, and $H$ the share of healthy machines at which it rings. The rule of Bayes says

$$ \text{precision}=\frac{P\,S}{P\,S+(1-P)\,H} $$

The answer depends on $P$, and $P$ is **not** a property of the test. The same network is good in a workshop, where every second machine is broken, and useless in a healthy fleet.

## Four words that are often mixed up

| Word | Question | In our example |
|---|---|---|
| Accuracy | how many answers were right? | 949 of 1,000: 95% |
| Recall | how many of the faults were found? | 18 of 20: 90% |
| Precision | how many of the alarms were true? | 18 of 67: 27% |
| F1 | both of the last two in one number | 41% |

A program that always says "healthy" has an accuracy of 98% here, and is worthless. **So never trust accuracy alone when faults are rare.**

## Try it

[lab:metrics]

## Worked example

[lab:solved kind=course-truth]

## How to get out of the trap

1. **A second, independent test** after each alarm. The 67 suspicious machines are a new group in which 27% are sick. A second test with the same quality now reaches 87%.
2. **Ask the physics.** A line at the outer ring frequency of *this* bearing at *this* speed is hardly ever chance.
3. **Say the probability** and not only the name.

## What to demand from a result

- Recall and precision **for each fault**, not one number for all.
- Tests on machines that the model has never seen.
- The real share of faults, or a sum like the one above.

## Check yourself

[lab:ask kind=course-truth]

Go deeper: [all measures, with a confusion matrix](#learning-metrics), [evidence step by step](#intro-knowledge).
