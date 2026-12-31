# From failure mode to sensor

The sheet says what can happen. Now comes the question of monitoring: which sensor sees it, and early enough?

[lab:diagmat]

## The chain for one failure mode

| Failure mode | What changes | Sensor | Feature | Decision | Life |
|---|---|---|---|---|---|
| Broken tooth | a knock once in a turn | acceleration | crest factor, line at shaft speed | fixed limit | stop soon |
| Broken rotor bar | beat in the current | current clamp | lines beside the supply | distance from healthy | weeks to months |
| Cavitation | hiss with rhythm | acceleration, pressure | energy in a high band | alarm, change the flow | hours to weeks |
| Blade crack | stiffness falls | strain, acceleration | natural frequency | trend | law of Paris |
| Worn brake pad | thickness | picture, way | thickness left | straight line | easy to forecast |
| Lost oil | heat, metal contact | temperature, oil level | rise over an hour | stop at once | none |

## Early enough? The time between sign and failure

[lab:pfwindow]

If a check finds the fault with probability $p$ and $n$ checks fall between sign and failure:

$$P_{\text{found}}=1-(1-p)^n$$

A common rule is two checks within the time between sign and failure. The lab shows when that is not enough.

## What the analysis decides

1. **No sensor sees it:** change the design or replace the part by time.
2. **The sign comes minutes before:** protection that stops the machine, no forecast.
3. **The sign comes weeks before, and the course is known:** here prognosis pays.
4. **The failure is cheap:** let it fail.

Go on with [Four strategies](#smart-kinds), [Sensors](#sensors-all) and [Models of the remaining life](#prognosis-models).
