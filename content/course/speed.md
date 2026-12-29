# 10. When the speed changes

All rules so far need a steady speed. A wind turbine, a car and a robot never have one. The way out is simple and clever: stop counting time, count turns.

[lab:concept kind=course-speed]

## The idea

A line at 21 contacts per turn moves when the speed moves. In a spectrum over *time* it smears. But per **turn** there are always 21 contacts, whatever the speed is. So we measure in **orders**, events per turn:

$$ \text{order}=\frac{f}{f_r} $$

| On our machine, from the motor shaft | Order |
|---|---|
| fan | 0.33 |
| motor | 1 |
| blades of the fan | 2.63 |
| outer ring of the bearing | 3.58 |
| inner ring | 5.42 |
| teeth | 21 |

These numbers never change. Only mains and natural frequencies do **not** follow the speed: they stay in hertz and move in orders. This gives a sharp test. *Does the line move with the speed or not?*

## Order tracking in three steps

1. **Get the angle.** A sensor gives one pulse per turn. Between two pulses the speed is nearly steady, so the angle can be calculated. Without a sensor, follow a strong line of the vibration.
2. **Take new values** at equal steps of the angle, for example 256 per turn, by interpolation.
3. **Calculate the spectrum** as before. Its axis now counts orders.

## Try it

[lab:orders]

## Worked example

[lab:solved kind=course-speed]

## In Python

[code:signals.py#order_resample]

## If you want to see the change itself

Then do not remove it, but draw a map: time to the right, frequency upwards, strength as colour. The short-time Fourier transform, wavelets and their relatives do this. In a run-up you then see orders as slanted lines and natural frequencies as level ones, and where they cross, a resonance flares up.

## Common mistakes

- One pulse per turn while the speed swings *within* a turn, as in a piston engine. It needs an encoder.
- Taking the height of an order line at different speeds as damage. Forces grow with the speed, too.

## What research works on

[lab:newest kind=order]

## Check yourself

[lab:ask kind=course-speed]

Go deeper: [order tracking](#signals-order-tracking), [wavelets](#signals-wavelet), [time and frequency](#signals-time-frequency).
