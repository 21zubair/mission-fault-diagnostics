# Electrical engineering

About half of the world's electricity turns motors. A motor is also a sensor: every shake of its load leaves a trace in its current. You can read this trace in the control cabinet, far away from heat and oil.

[lab:eng kind=field]

## The basics on one table

| Quantity | Law | Unit |
|---|---|---|
| Voltage, current, resistance | $U=RI$ | V, A, Ω |
| Power, direct current | $P=UI$ | W |
| Coil | $u=L\,\dfrac{di}{dt}$, $\;X_L=2\pi fL$ | H |
| Capacitor | $i=C\,\dfrac{du}{dt}$, $\;X_C=\dfrac1{2\pi fC}$ | F |
| Three-phase power | $P=\sqrt3\,U I\cos\varphi$ | W |
| Induction | $u=-N\,\dfrac{d\Phi}{dt}$ | V |

> **Solved example.** A motor at 400 V takes 20 A with $\cos\varphi=0.85$. $P=1.732\cdot400\cdot20\cdot0.85=11.8$ kW go in. With 90% efficiency 10.6 kW reach the shaft.

## Kinds of motors

| Motor | Rotor | Strong side | Typical faults |
|---|---|---|---|
| Induction | cage of bars | simple, tough | broken bars, bearings |
| Permanent magnet | magnets | small, efficient | lost magnetism, winding |
| Direct current | winding with brushes | easy to control | brushes, commutator |
| Doubly fed | winding with slip rings | wind turbines | slip rings, brushes |
| Switched reluctance | only teeth | cheap, heat-proof | torque ripple, noise |

## Speed and slip

$$ n_s=\frac{60f}{p},\qquad s=\frac{n_s-n}{n_s} $$

> **Solved example.** 50 Hz, two pole pairs: the field turns with 1,500 rpm. The rotor turns with 1,455 rpm: $s=45/1500=3\%$. A broken bar makes lines at $f(1\pm2s)=50\pm3$ Hz: 47 and 53 Hz.

## What the current tells

| Fault | Where to look |
|---|---|
| broken rotor bar | $f(1\pm2s)$ |
| rotor not centred | $f\pm k f_r$ |
| bearing | $\lvert f\pm k f_{BPFO}\rvert$, weak |
| short circuit in the winding | unequal phases, third harmonic |
| load problem, gear | $f\pm f_{load}$ |

The bearing line in the current is often a thousand times smaller than the mains line. So one needs long recordings and clean separation.

## Converters: useful and harmful

A converter chops direct voltage into pulses thousands of times per second. This gives any speed you like. It also drives small currents through the bearings, which burn a washboard into the raceway. Cures: insulated bearing, earthing brush, filter.

Page with data: [motors](#anatomy-motor), [types of motors](#types-motors).
