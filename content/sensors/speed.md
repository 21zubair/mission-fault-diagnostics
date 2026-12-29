# Speed and angle sensors

Without the speed, no fault frequency can be calculated. One pulse per turn is the cheapest useful sensor there is.

[lab:sensorbook kind=speed]

## One pulse or a thousand?

| | One pulse per turn | Encoder with many lines |
|---|---|---|
| Speed | once per turn | many times per turn |
| Angle | zero point only | everywhere |
| Use | order tracking, balancing | twisting, tooth faults, robots |

## From pulses to speed

Two ways. **Count** the pulses in a fixed time, good at high speed. **Measure the time** between two pulses, good at low speed:

$$ n=\frac{60\,m}{N\,T},\qquad n=\frac{60}{N\,\Delta t} $$

The relative error of counting is $1/m$, that of timing is the step of the clock divided by $\Delta t$.

> **Worked example.** 60 pulses per turn, 1,500 rpm: 1,500 pulses per second. Counting for 0.1 s gives 150 ± 1, an error of 0.7 %. Timing one pulse with a clock of 1 µs: 667 ± 1 µs, 0.15 %. Timing wins.

## Hidden twisting

A cracked tooth is softer. Each time it carries the load, the wheel lags by a hair. An encoder sees it as a dip in the speed, once per turn. Remove the mean speed first, then average many turns: [time synchronous averaging](#features-machine).

## With a pulse, everything is easier

- [Order tracking](#signals-order-tracking): lines stay sharp although the speed changes.
- Phase: where is the heavy spot?
- Averaging per turn: the wheel you look at stays, everything else fades.

No pulse? The speed can be read from the vibration itself, from the current of the motor or from a video. Each is less certain.
