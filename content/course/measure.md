# 6. Measuring

No method can find what the measurement has lost. This chapter follows the signal from the bearing to the computer, and shows where it can go wrong.

[lab:concept kind=course-measure]

## The chain, link by link

1. **Sensor.** An accelerometer for bearings and gears, a proximity probe for shafts in oil films, a current clamp for motors.
2. **Place.** Close to the bearing, on stiff metal, in the direction of the load. Every joint and every thin sheet on the way takes something away.
3. **Mounting.** Screwed is best, glued is good, a magnet is fair up to some kilohertz, a hand-held tip is for a quick look only.
4. **Filter.** It removes everything above half the sampling rate, *before* the values are taken.
5. **Converter.** It reads the voltage $f_s$ times a second, with 16 or 24 bits.
6. **Record.** Long enough to separate the lines you need.

## Two rules to know by heart

$$ f_s \ge 2.56\,f_{max}\qquad\qquad \Delta f=\frac{1}{T} $$

The first says how **fast** you must read, the second how **long**. If you read too slowly, high frequencies fold back and appear as false low ones. This is **aliasing**, and no program can repair it afterwards.

[lab:sampling]

## On our machine

| We want to see | So we need |
|---|---|
| hits of the bearing, ringing up to 10 kHz | $f_s\ge25.6$ kHz |
| 100 Hz (mains) apart from 98 Hz (4× motor) | lines 1 Hz apart or finer, a second or more |
| the fan, 8 turns a second, averaged over 80 turns | 10 s |

One record of 10 s at 25.6 kHz fulfils all three. That is 256,000 numbers, half a megabyte.

## Worked example

[lab:solved kind=course-measure]

## In practice: write it down

Note the speed, the load, the sensor, its place and direction, the sampling rate, the date, and what was done to the machine before. Most open datasets that are hard to use lack one of these. **A number without its story is worth little.**

## Common mistakes

- Measuring on the cover of the motor fan instead of on the bearing. A thin sheet has its own music.
- A cable that swings. It makes a beautiful low line that does not exist.
- Comparing two measurements at different load and calling the difference a fault.

## What research works on

[lab:newest kind=sensor]

## Check yourself

[lab:ask kind=course-measure]

Go deeper: [measuring, eight pages with exercises](#measure-idea), [what mounting does](#measure-mounting), [sensors with sound and light](#measure-catalogue).
