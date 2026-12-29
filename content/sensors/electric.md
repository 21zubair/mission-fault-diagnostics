# Electrical sensors

The motor is a sensor. Every change of torque in the machine comes back as a change in its current, and the clamp can sit in the switch cabinet, far from the machine.

[lab:sensorbook kind=electric]

## Which current sensor?

| | Clamp (transformer) | Hall | Rogowski |
|---|---|---|---|
| Direct current | no | yes | no |
| Highest frequency | 5 to 100 kHz | 100 kHz | above 1 MHz |
| Largest current | iron saturates | iron saturates | nearly no limit |
| Zero drift | none | yes | by the integrator |

## What a fault does to the current

A broken rotor bar changes the torque twice per slip period. Around the mains frequency $f_1$ two new lines appear:

$$ f=(1\pm2s)f_1,\qquad s=\frac{n_1-n}{n_1} $$

> **Worked example.** Four poles, 50 Hz: $n_1=1{,}500$ rpm. The motor turns with 1,470 rpm: $s=0.02$. Lines at 48 and 52 Hz. To separate 48 from 50 Hz with room to spare you need 0.1 Hz: record at least 10 s, better 20.

Measure under load. Without load the slip is so small that the lines hide under the 50 Hz.

Bearings, eccentricity and gears leave lines too, but they are 60 to 80 dB below the mains line. You need a converter with 16 to 24 bits and long recordings.

## Three phases, one picture

From three currents you get two that turn with the field:

$$ i_\alpha=\tfrac23\left(i_a-\tfrac12i_b-\tfrac12i_c\right),\qquad i_\beta=\tfrac1{\sqrt3}(i_b-i_c) $$

A healthy motor draws a circle, unequal phases draw an ellipse.

## Sparks

- **Partial discharge** tells about old insulation: size, number, and place in the period of the mains.
- **Shaft voltage** tells that an inverter sends current through the bearings: [electrical erosion](#course-motor).

> Work on live parts only if you are trained and allowed to. The clamp around a closed cable is the safe part. Opening the cabinet is not.

More: [electrical machines](#plants-electrical), [motors in 3D](#anatomy-motor).
