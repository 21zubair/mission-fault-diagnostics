# 1. Speed, torque, power

A wind turbine, a dentist's drill and a ship's screw have one thing in common: a shaft that carries power. Three numbers describe it.

[lab:concept kind=rotating-power]

## The idea

**Torque** $T$ is the turning effect of a force: force times lever arm, in newton metres. **Angular speed** $\omega$ says how fast the shaft turns, in radians per second. **Power** is their product:

$$ P=T\,\omega,\qquad \omega=\frac{2\pi n}{60} $$

The same power can come slowly with a large torque, or fast with a small one. This decides what a machine looks like:

| Machine | Speed | Torque | Looks like |
|---|---|---|---|
| Wind turbine rotor, 3 MW | 15 rpm | about 1.9 million N·m | shaft thicker than a person |
| Its generator | 1,500 rpm | about 19,000 N·m | shaft like an arm |
| Turbocharger, 100 kW | 100,000 rpm | about 10 N·m | shaft like a pencil |

A gearbox changes one into the other. What it wins in torque it loses in speed.

## The shaft must hold

Torque twists the shaft. The stress is largest at the surface, for a solid round shaft $\tau=16T/\pi d^3$. The diameter counts with its **third power**: 10% thicker carries 33% more.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=rotating-power]

## For diagnosis

Speed is the clock of every rotating machine. All fault frequencies in the next chapters are multiples of it. **Without the speed you cannot diagnose**, or only very poorly.

## Check yourself

[lab:ask kind=rotating-power]

Go deeper: [solved problems on rotation](#physics-rotation), [the machine atlas](#world-all).
