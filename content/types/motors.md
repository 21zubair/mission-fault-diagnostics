# Motor types

All motors pull a rotor with magnetic fields. They differ in where the rotor gets its field from, and that decides which faults are possible.

[lab:gallery kind=motors]

## Comparison

| Type | Rotor field comes from | Speed | Where | Fault that is special to it |
|---|---|---|---|---|
| Induction, cage | currents induced in bars | a little below the field | industry, pumps, fans | broken rotor bar |
| Induction, wound rotor | coils with slip rings | adjustable | cranes, wind generators | slip rings and brushes |
| Synchronous, wound field | direct current in the rotor | exactly with the field | power stations | shorted field turns |
| Permanent magnet, surface | magnets glued on the rotor | exactly with the field | servo drives, robots, drones | lost magnetism, loose magnet |
| Permanent magnet, interior | magnets inside the steel | exactly with the field | electric cars | lost magnetism by heat |
| Synchronous reluctance | shape of the steel only | exactly with the field | efficient pumps | uneven air gap |
| Switched reluctance | teeth pulled in turn | electronic | tools, vehicles | noise, uneven pull |
| Brushed DC | coils with a commutator | with voltage | toys, starters | worn brushes, burnt commutator |

Bearings and stator insulation can fail in **all** of them. A review is [Nandi, Toliyat and Li 2005](https://doi.org/10.1109/tec.2005.847955).

## The frequencies

With supply frequency $f_s$ and $p$ pole pairs, the field turns at $n_s=60f_s/p$ rpm.

| Fault | Where to look | Formula |
|---|---|---|
| Broken bar (induction) | stator current | $f_s(1\pm2ks)$, with slip $s=\dfrac{n_s-n}{n_s}$ |
| Air gap off centre, moving | stator current | $f_s\pm f_r$ |
| Bearing | stator current | $\lvert f_s\pm k f_{BPFO}\rvert$, and envelope of vibration |
| Shorted turns | current, vibration | negative sequence current, $2f_s$ in vibration |
| Lost magnetism (PM) | back EMF, current | $f_s\left(1\pm\dfrac{k}{p}\right)$ |
| Commutator (DC) | current | number of segments × $f_r$ |

**Example.** Four poles ($p=2$), 50 Hz, 1,455 rpm: $n_s=1500$, $s=0.03$, and a broken bar shows at $50(1\pm0.06)=47$ and $53$ Hz.

## Motor current signature analysis

The motor itself is a sensor. Any torque ripple with frequency $f_t$ modulates the current and appears at $f_s\pm f_t$. That is useful where no accelerometer fits: pumps under ground, drones, satellites. The weak point is that the supply line is a thousand times stronger than the fault, so you need long records and good resolution.

[Look inside an induction motor](#anatomy-motor).
