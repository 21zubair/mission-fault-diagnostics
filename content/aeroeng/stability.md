# 7. Stability and control

Will it come back by itself when a gust disturbs it?

[lab:concept kind=aeroeng-stability]

## The idea

Put all extra lift that comes from a larger angle into one point: the **neutral point**. If the centre of mass lies **in front** of it, a gust that lifts the nose makes a moment that pushes it down again. The distance, divided by the mean chord, is the **static margin**:

$$ \text{SM}=\frac{x_{np}-x_{cg}}{\bar c} $$

| Static margin | Behaviour |
|---|---|
| below 0 | unstable: only a computer can fly it |
| 5 to 20% | stable and willing |
| above 30% | very stable, lazy, needs much force |

This is why passengers in small aircraft are sometimes asked to change seats.

## Three axes, three rudders

**Pitch** (nose up and down) is made by the elevator, **roll** by the ailerons, **yaw** by the rudder. In modern aircraft the pilot moves only a stick with sensors. Computers move the surfaces: **fly by wire**.

## When sensors lie

Such a system must notice a wrong sensor within a fraction of a second. Three sensors vote: the one that differs is ignored. With two sensors you know that something is wrong, but not which one. **This is fault diagnosis with lives at stake.**

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=aeroeng-stability]

## Check yourself

[lab:ask kind=aeroeng-stability]

Go deeper: [control](#subjects-control), [mechatronics](#engineering-control).
