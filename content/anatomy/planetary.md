# Planetary gearbox in 3D

Close or cut open the ring, then pull the stages apart along the axis.

[lab:anatomy kind=planetary]

## The frequencies of this gearbox

It has 18 sun teeth, 18 planet teeth, 54 ring teeth and three planets. With the ring fixed, all values are multiples of sun speed.

| Source | Formula | Here |
|---|---|---|
| Carrier | $f_c = f_s\,\dfrac{z_s}{z_s+z_r}$ | 0.25 |
| Mesh | $f_m = z_r f_c$ | 13.5 |
| Sun fault | $n_p f_m / z_s$ | 2.25 |
| Planet fault, one flank | $f_m / z_p$ | 0.75 |
| Ring fault | $n_p f_m / z_r$ | 0.75 |

Planet and ring faults share one frequency here. That happens in real gearboxes too, and it is a good reason to look at the time-frequency map and at several sensors. See [the planetary lab](#machines-planetary).
