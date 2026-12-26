# Planetary gearboxes

A planetary stage packs a large ratio into a small space, which is why wind turbines and helicopters use it. For diagnosis it is the hard case: the gears you want to listen to keep moving past the sensor.

[lab:planetary]

[See this gearbox in 3D](3d/#planetary) and take it apart with your hands.

## Who turns and how fast

With the ring fixed, the sun as input and the carrier as output:

$$f_c = f_s\,\frac{z_s}{z_s+z_r} \qquad f_m = z_r f_c = z_s\,(f_s - f_c) \qquad z_p = \frac{z_r - z_s}{2}$$

Here $z_s, z_p, z_r$ are the tooth numbers of sun, planet and ring, and $N$ is the number of planets. Mesh frequency is the same for all planets, because every contact lies on one rolling train.

## Fault frequencies

| Damaged part | How often it is hit | Reason |
|---|---|---|
| Sun tooth | $N f_m / z_s$ | it meets all $N$ planets in one relative turn |
| Planet tooth, one flank | $f_m / z_p$ | it meets the ring once per planet turn |
| Ring tooth | $N f_m / z_r = N f_c$ | all $N$ planets roll over it per carrier turn |

These lines appear around the mesh frequency, not alone at low frequency.

## Why it is difficult

- **The path changes.** A planet is loud when it passes the sensor and quiet on the far side. A healthy stage therefore has many sidebands already.
- **Planets cancel each other.** Their tones arrive with different phases. The mesh line itself can even vanish while its neighbours are strong.
- **Everything is slow.** In a wind turbine the carrier may need several seconds per turn. A record must contain many carrier turns.
- **Loads vary.** Wind changes speed and torque all the time, so plain spectra smear.

## What works

1. Measure or estimate the speed and [resample to equal angles](#signals-order-tracking).
2. Compare against a healthy record of the **same** gearbox at the same load. Absolute rules are weak here.
3. Use several channels. Sensors at different places on the ring see each planet at a different time.
4. Use nonlinear features such as [entropy](#features-entropy) when single lines cannot be trusted.

> **See it in 3D.** [Take this component apart](#anatomy-planetary) and look at each fault up close.
