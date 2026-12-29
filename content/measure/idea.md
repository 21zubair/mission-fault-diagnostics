# Measuring a machine

A computer cannot feel a machine. Between the shaking housing and the number on the screen stand five devices, and each of them can lie. Choose a mistake below and see what it does to the stored signal.

[lab:chain]

## The chain

| Link | What it does | What can go wrong |
|---|---|---|
| Machine | The fault makes force, movement, heat, sound or particles | The path from the fault to the sensor is long |
| Sensor | Turns one physical quantity into a voltage | Wrong type, loose, too hot |
| Cable | Carries the voltage | Mains hum, broken shield, a cable that whips |
| Gain and filter | Fits the voltage to the converter and removes what is too fast | Clipped, too small, no filter |
| Converter | Measures the voltage at fixed moments | Too slow, too few steps |
| Computer | Stores numbers with time, speed and load | Missing notes: nobody knows what was measured |

## Four words that are often mixed up

- **Accuracy:** how close the average reading is to the true value.
- **Precision:** how close repeated readings are to each other. A sensor can be precisely wrong.
- **Resolution:** the smallest change you can see.
- **Sensitivity:** how much voltage you get for one unit, for example 100 mV per g.

A **calibration** compares the sensor with a known vibration and corrects its sensitivity. It repairs a constant error. It does not repair noise.

## Adding up the uncertainty

Independent errors add like the sides of a right triangle, not one on top of the other:

$$ u=\sqrt{u_1^2+u_2^2+u_3^2} $$

> **Worked example.** The sensor is uncertain by 5 %, its mounting by 3 % and the converter by 0.5 %. Together: $u=\sqrt{5^2+3^2+0.5^2}=\sqrt{34.25}=5.9$ %. A better converter would change nothing. A better sensor would.

A vibration of 4.0 mm/s is then 4.0 ± 0.23 mm/s. If the limit is 4.1 mm/s, you cannot say whether the machine passed.

## Try it

```python
import numpy as np

parts = {"sensor": 5, "mounting": 3, "converter": 0.5}   # percent
u = np.sqrt(sum(v**2 for v in parts.values()))
print(f"together {u:.1f} %")

for name in parts:                       # which part is worth improving?
    half = {**parts, name: parts[name] / 2}
    print(f"{name} twice as good: {np.sqrt(sum(v**2 for v in half.values())):.1f} %")
```

## What to write down with every recording

Machine and part, sensor and its serial number, place and direction, mounting, sampling rate, range, speed, load, date, and what was done to the machine before. Without the speed, no fault frequency can be calculated.

## Limits

The signals in the lab are simulated, and only one thing goes wrong at a time. In a plant several do. The simplest test costs nothing: record once with the machine stopped. Whatever you see then is not vibration.

## What new methods have done so far

[lab:progress kind=measure]

All stages on one page: [progress of the methods](#research-progress). What is still missing: [research gaps](#research-gaps).
