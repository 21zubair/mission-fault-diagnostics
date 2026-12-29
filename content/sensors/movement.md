# Movement sensors

How far has the shaft moved, and how much does a blade bend? These sensors measure millimetres and thousandths of them.

[lab:sensorbook kind=movement]

## Why large machines need gap probes

A heavy shaft floats on oil. The oil swallows most of its shaking before it reaches the housing. An accelerometer outside sees almost nothing while the shaft inside nearly touches the bearing. Gap probes look at the shaft itself.

## The orbit

Two probes at 90 degrees give $x(t)$ and $y(t)$. Together they draw the path of the shaft:

| Shape | Usual cause |
|---|---|
| Small circle or ellipse | normal, some unbalance |
| Flat ellipse, banana | misalignment, load from one side |
| Two loops, one inside the other | oil whirl, a little below half the speed |
| Wild star | rub |

> **Worked example.** Bearing of 100 mm with 150 µm of clearance. The gap voltage at rest is 10.0 V, running it is 9.2 V. At 7.87 V/mm the shaft has moved by $0.8/7.87=0.10$ mm towards the probe. This is two thirds of the clearance: normal for a shaft that is lifted by its oil.

## Runout

A scratch on the shaft looks like vibration once per turn. Turn the machine slowly, record this false signal, and subtract it with its phase:

$$ \vec x_{true}=\vec x_{running}-\vec x_{slow} $$

## Blades without contact

Blade tip timing sees each blade once per turn. A blade that vibrates with 400 Hz at 100 turns per second is sampled with 100 Hz: it folds down to 0 Hz. Several probes at unequal places untangle this. More on [aliasing](#measure-acquisition).

## What to calculate

Mean gap (position), peak to peak (vibration), amplitude and phase of 1× and 2×, orbit. More: [oil film bearings](#course-journal).
