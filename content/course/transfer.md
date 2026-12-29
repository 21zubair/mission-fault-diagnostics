# 28. New load, new machine

A program learned at 1,500 rpm in the laboratory. In the plant the machine runs at 1,200, with another sensor on another housing. Will it still work? Usually not, and this is the most studied problem of recent years.

[lab:concept kind=course-transfer]

## The idea

Learning assumes that tomorrow looks like yesterday. In machines this is seldom true:

| What changes | What moves in the data |
|---|---|
| Speed | all lines, all ringing patterns per window |
| Load | heights, sidebands, damping |
| Machine | natural frequencies, the way to the sensor |
| Sensor or its place | everything a little |

The clouds of points have moved, but the border has not. This is **domain shift**.

## Four ways out, from simple to clever

1. **Remove the change with physics.** Orders in place of hertz, values divided by what is normal at this load. Always try this first.
2. **Align.** Move and stretch the new data until mean and scatter fit the old ones. With many features the way they vary together is aligned too (CORAL).
3. **Adapt.** Train a network so that it cannot tell old from new data and still names the faults. It needs new data without labels.
4. **Generalise.** Learn from many machines at once, so that the next one is no surprise. It needs no data of the new machine, but many old ones.

## The danger

All alignments assume that both sides hold the **same mixture** of healthy and faulty. If the new data come from a machine that is already sick, the fault is aligned away. Then the program says "healthy", quietly and with great confidence.

## Try it on real recordings

[lab:loadshift]

## Worked example

[lab:solved kind=course-transfer]

## In Python

[code:transfer_federated.py#coral]

## Common mistakes

- Using labels of the new machine "only to choose the best version". Then the problem is solved with the answer in hand.
- Calling a change from 1 to 2 horsepower on the same test bench "a new machine".

## What research works on

[lab:newest kind=transfer]

## Check yourself

[lab:ask kind=course-transfer]

Go deeper: [transfer learning](#learning-transfer), [load and speed on real data](#real-load), [large pretrained models](#learning-foundation-models).
