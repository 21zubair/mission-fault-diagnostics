# Vibration sensors

Vibration is the richest signal of a rotating machine. Four sensors measure it: a crystal, a chip, a coil and a beam of light.

[lab:sensorbook kind=vibration]

## Which one?

| | Crystal | Chip (MEMS) | Coil | Laser |
|---|---|---|---|---|
| Lowest frequency | 0.5 Hz | 0 Hz | 10 Hz | 0 Hz |
| Highest frequency | 10 kHz | 1 to 20 kHz | 1 kHz | 1 MHz |
| Smallest vibration | very small | small | small | very small |
| Price | middle | low | middle | high |
| Best for | bearings and gears | many cheap points, slow shafts | overall condition | light, hot, turning parts |

## Acceleration, velocity or movement?

One vibration, three views. For a wave of frequency $f$:

$$ v=2\pi f\,x,\qquad a=2\pi f\,v=(2\pi f)^2x $$

- **Movement** shows slow things: below 10 Hz, shafts in oil film bearings.
- **Velocity** weighs all frequencies alike in energy: 10 to 1,000 Hz, the limits of ISO 20816.
- **Acceleration** shows fast things: bearings, gears, 1 kHz and more.

> **Worked example.** Shaft of 25 Hz with 50 µm: $v=2\pi\cdot25\cdot0.05=7.9$ mm/s and $a=1.23$ m/s² $=0.13$ g. A bearing ring at 5,000 Hz with 0.01 µm: 0.31 mm/s, but 9.9 m/s² $=1$ g. The velocity hides the bearing, the acceleration shows it.

From acceleration to velocity you integrate. Remove everything below about 2 Hz first, or a tiny offset grows without end.

## What to calculate

1. Mean value and largest value: is the recording all right?
2. RMS of the velocity, 10 to 1,000 Hz: the whole machine.
3. [Spectrum](#signals-fourier): shaft, blades, gears.
4. [Envelope spectrum](#signals-envelope): bearings.
5. [Kurtosis and other features](#features-map): input for learning.

## Practice

Three directions at the first visit: vertical, horizontal, along the shaft. Later the one that said most. How to fix the sensor: [place and mounting](#measure-mounting).
