# 7. The alarm rings: is it true?

A test that is right in 95 of 100 cases sounds excellent. For a rare fault most of its alarms are still false. Whoever has understood this chapter reads research papers differently.

[lab:concept kind=maintain-diagnose]

## The idea

Let $P$ be the share of machines with the fault, $S$ the share of faults that the test finds (sensitivity, recall), and $H$ the share of healthy machines at which it rings. The rule of Bayes gives the chance that an alarm is true:

$$ \text{precision}=\frac{P\,S}{P\,S+(1-P)\,H} $$

The answer depends on $P$, and $P$ is not a property of the test. The same network is good in a workshop, where every second machine is broken, and useless in a healthy fleet.

## From an alarm to a name

**Detection** says that something is wrong. **Diagnosis** says what and where. Physics gives the strongest names: a line at the outer race frequency of *this* bearing at *this* speed can hardly be anything else. A classifier learned from data gives a name and a probability. Together they are strongest.

| | Fault there | No fault |
|---|---|---|
| **Test rings** | right alarm | false alarm |
| **Test is silent** | missed fault | right silence |

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=maintain-diagnose]

## What to demand from a result

- Recall and precision **for each fault**, not one number for all.
- Test on machines that the model has never seen.
- The real share of faults, or a sum like the one above.

## Check yourself

[lab:ask kind=maintain-diagnose]

Go deeper: [confusion matrix and other measures](#learning-evaluation), [fault frequencies of bearings](#machines-bearing).
