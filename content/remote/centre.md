# The monitoring centre

One person, five hundred machines. The skill of a centre is not finding faults. It is not drowning in alarms.

[lab:fig kind=remote-centre]

## Who already does it

| Field | What is sent | What is watched |
|---|---|---|
| Aircraft engines | snapshots at take-off and cruise, messages of faults | temperature margin, vibration, oil use: the trend from flight to flight |
| Helicopters (HUMS) | vibration of gears, shafts and rotor, read after the flight | gear features, rotor track and balance |
| Wind parks | ten-minute data, vibration a few times a day | power curve, gearbox, main bearing |
| Railways | detectors beside the track | hot axle boxes, flat wheels, sound of bearings |
| Ships | daily or hourly values by satellite | cylinder pressures, fuel, shaft |
| Lifts, compressors | counters and messages | number of rides, door faults, temperatures |

## Why most alarms are false

> **Solved example.** 500 turbines, 10 real faults a year. The detector is good: it finds 90 percent, and gives a false alarm on only 1 percent of healthy turbine days. Per day: $500\cdot0.01=5$ false alarms, and $10\cdot0.9/365=0.025$ true ones. Of 200 alarms **one** is true. After a month nobody listens any more.
>
> Now ask for the alarm on three days in a row. If the false ones were independent, $0.01^3$ remain: 0.0005 a day, one in five years. In truth they are not independent (the same cold week causes all three), so reality lies between. The price: you know it two days later.

This is the law of rare events, and it hits every detector: see [honest evaluation](#learning-evaluation).

## Tools against drowning

1. **Compare in the fleet.** Rank all machines by their residual at equal load. Look only at the first ten.
2. **Join signs.** Temperature alone: note it. Temperature and particles in the oil: look today. Plus vibration: plan the repair.
3. **Close the case.** Every alarm gets an answer: true, false, unknown, and what the mechanic found. Without this, the system never learns.
4. **Say how sure you are** and what it costs to wait.

## Wait or go?

> **Solved example.** A ship to the wind park costs 30,000. If the bearing fails before the planned service in 60 days, the damage is 400,000. The prognosis says: 20 percent chance to fail within these 60 days. Waiting costs on average $0.2\cdot400{,}000=80{,}000$. Going now costs 30,000. Go. Below a chance of $30/400=7.5$ percent it is better to wait. So the diagnosis does not have to be certain. It must only be on the right side of this border.

**Plan it with the real weather:** on [Live Earth](earth/) choose any wind turbine and a job. The page finds the hours of the next seven days in which the wind allows it and the stop costs least energy.

## A message that helps

Bad: "Alarm 4711, gearbox, index 83".

Good: "Turbine 5, bearing on the fast shaft, side of the generator. Outer-ring frequency in the envelope since 3 May, doubled in 12 days, at equal load. Temperature still normal. Confidence high. Recommendation: endoscope within 3 weeks, power limited to 70 percent until then. Raw data attached."

What, where, since when, how fast, how sure, what to do, and the proof. Try it yourself in the [mission game](#tools-game).
