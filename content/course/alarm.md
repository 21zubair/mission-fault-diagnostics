# 23. Where to set the alarm

Too low, and it rings all day until somebody switches it off. Too high, and it rings when the bearing is already on the floor. Between the two lies some simple statistics.

[lab:concept kind=course-alarm]

## The idea

Healthy values scatter around a mean $\mu$ with a standard deviation $\sigma$. A common first limit is

$$ L=\mu+3\sigma $$

If the values follow the bell curve, one healthy reading in 740 lies above it. That sounds rare. With one reading a minute it is **twice a day**, and with a hundred sensors two hundred times a day.

## Every limit makes two kinds of mistakes

A **false alarm** costs trust. A **missed fault** costs a machine. Moving the limit only trades one for the other. A better feature, one that pulls the two hills apart, reduces both.

[lab:concept kind=maintain-alarm]

## Four ways to make alarms calm

| Way | How it works | Price |
|---|---|---|
| Several in a row | ring only when three readings follow each other above the limit | two readings later |
| Slow average (EWMA) | $z_i=\lambda x_i+(1-\lambda)z_{i-1}$ mixes each new value with the past | sees small lasting shifts, but sudden ones a little late |
| A limit for each state | one for full load, one for half load | needs more healthy data |
| Two levels | yellow writes a note, red calls a person | somebody must read the notes |

## On our machine

The RMS at the motor bearing is $1.10\pm0.07$ mm/s when healthy. So yellow is $1.10+3\cdot0.07=1.31$ mm/s, three readings in a row. Red follows from what the machine can bear, not from statistics. General limits for housings stand in the standard ISO 20816. They are a good start, but your machine's own past is the better judge.

## Try it

Move the limit and watch both mistakes at the same time.

[lab:threshold]

## Worked example

[lab:solved kind=course-alarm]

## Learning only from healthy data

Often nobody has a single record of a fault, but thousands of healthy ones. Then learn what is normal, with many features at once, and measure how far a new record is away from it. This is **anomaly detection**. It says "something is different" and not what.

[code:learning.py#MahalanobisDetector]

## Common mistakes

- Setting the limit with data in which the fault has already begun.
- One limit for ten "equal" machines. They are never equal.

## What research works on

[lab:newest kind=anomaly]

## Check yourself

[lab:ask kind=course-alarm]

Go deeper: [evaluation without cheating](#learning-evaluation), [many signals at once](#multi-monitoring).
