# 2. Torque, power and losses

A wind turbine, a dentist's drill and our fan have one thing in common: a shaft that carries power. Three numbers describe it, and a fourth one, the loss, already tells about its health.

[lab:concept kind=course-power]

## The idea

**Torque** $T$ is the turning effect of a force: force times lever arm. **Angular speed** $\omega$ says how fast the shaft turns, in radians per second. **Power** is their product:

$$ P=T\,\omega,\qquad \omega=\frac{2\pi n}{60} $$

The same power can come slowly with a large torque, or fast with a small one. This decides what a machine looks like:

| Machine | Speed | Torque | Its shaft |
|---|---|---|---|
| Wind turbine rotor, 3 MW | 15 rpm | about 1.9 million N·m | thicker than a person |
| Its generator | 1,500 rpm | about 19,000 N·m | like an arm |
| Turbocharger, 100 kW | 100,000 rpm | about 10 N·m | like a pencil |

A gearbox exchanges one for the other. What it wins in torque it loses in speed.

## On our machine

The motor gives 1.5 kW at 1,470 rpm. So $\omega=2\pi\cdot1470/60=153.9$ rad/s and $T=1500/153.9=9.7$ N·m. You could hold that with a long wrench. The gearbox makes the fan $64/21=3.05$ times slower and, without losses, 3.05 times stronger: 482 rpm and 29.7 N·m.

## The loss is a health sign

Energy is never lost, but part of it becomes heat: $P_{in}=P_{out}+P_{loss}$. A healthy gear pair turns one or two percent into heat. If teeth or bearings rub, it is more. **Watching the loss is one of the oldest and most honest ways to monitor a machine**, and all it needs is a thermometer.

## Worked examples

The first one asks whether the shaft holds. The second one reads the health from the losses.

[lab:solved kind=course-power]

## Why this matters for diagnosis

Speed is the clock of every rotating machine. All fault frequencies in this course are multiples of it. **Without the speed you can hardly diagnose anything.** So write it down with every measurement, together with the load.

## Check yourself

[lab:ask kind=course-power]

Go deeper: [solved problems on rotation](#physics-rotation), [machine elements, moving](#engineering-mechanics).
