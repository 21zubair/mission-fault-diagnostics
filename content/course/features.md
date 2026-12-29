# 9. One number for health

A record has a quarter of a million values. A planner wants one that says how the machine is doing. Finding this number well is half of diagnosis, and most of prognosis.

[lab:concept kind=course-features]

## The idea

A **health indicator** is a number that moves with the damage and with nothing else. The simplest ones come straight from the wave $x_i$:

$$ \text{RMS}=\sqrt{\frac1N\sum x_i^2},\qquad \text{crest factor}=\frac{\max|x_i|}{\text{RMS}},\qquad \text{kurtosis}=\frac{\frac1N\sum (x_i-\bar x)^4}{\big(\frac1N\sum (x_i-\bar x)^2\big)^2} $$

**RMS** asks: how much energy? **Crest factor** asks: how high is the highest peak? **Kurtosis** asks: how rare and how hard are the hits? For ordinary noise it is 3. A few sharp hits in a quiet record give 10 or 50.

| Number | Small pit | Large damage |
|---|---|---|
| RMS | hardly moves | climbs steadily |
| Crest factor | rises | falls again |
| Kurtosis | jumps | falls back towards 3 |

No single one tells the whole story. The classic pair: **kurtosis to notice, RMS to follow.**

## A whole life

Watch how the numbers move while a bearing wears out.

[lab:lifefeat]

## Further families

- **Frequency:** the height of the fault lines, compared with their surroundings. Best when speed and bearing are known.
- **Entropy:** how predictable is the order of the values? Hits and wear change it. There are hundreds of kinds; the site explains [what they count](#features-entropy) and how they are built.
- **Learned:** a network finds the number itself, chapter [27](#course-deep).

## What makes an indicator good?

| Property | Question to ask |
|---|---|
| Monotonic | does it go only one way while the damage grows? |
| Alike for equal machines | is the value at the end similar? |
| Calm | does it keep still when only load or speed change? |

If it fails the last test, divide it by what is normal for that load and speed.

## Worked example

[lab:solved kind=course-features]

## In Python

[code:features.py#time_features]

## Common mistakes

- **Kurtosis of the raw wave of a gearbox.** The teeth are so loud that the hits drown. Filter first, as in chapter [8](#course-envelope).
- **Two machines compared.** Compare a machine with its own past.
- **A hundred features for twenty records.** Some will fit by pure chance.

## What research works on

[lab:newest kind=features]

## Check yourself

[lab:ask kind=course-features]

Go deeper: [the feature atlas](#features-atlas), [choosing features](#features-selection), [indicators for prognosis](#prognosis-indicator).
