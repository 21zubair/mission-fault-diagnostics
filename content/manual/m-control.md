# Speed control and protection

A turbine whose load disappears has nothing left to push against. Within a second it would run away. Two systems prevent that: one that controls, and one that only watches.

[lab:mech kind=governor]

## The equation of the speed

$$ J\,\omega\,\frac{d\omega}{dt}=P_{turbine}-P_{load} $$

> **Solved example.** A set of 600 MW with $J=28{,}000$ kg m² at 3,000 rpm stores $E=\tfrac12\cdot28{,}000\cdot314^2=1.38$ GJ, as much as it delivers in 2.3 s. The load drops to zero. At 110 percent speed the energy has grown by $1.1^2-1=21$ percent, 290 MJ. With 600 MW and open valves this takes $290/600=0.48$ s. So the valves must close in some tenths of a second, on their own, without asking anybody.

## The controller

$$ u=K_p\,e+K_i\int e\,dt,\qquad e=n_{wanted}-n $$

The first part answers at once, but it leaves a small lasting error, because without an error it would give nothing. This is called **droop**, and power stations want some of it: machines with equal droop share a load fairly. The second part collects the error until it is gone. Too much of either makes the speed swing.

## Protection

Protection does not control. It has its own sensors and its own valve, and it knows only two states. Good practice:

- three sensors, and two of three must agree: one broken sensor then neither stops the machine nor hides a danger
- closed without power: a spring shuts the valve, energy holds it open
- tested regularly, because a valve that never moves will stick when it is needed

> **Solved example.** One sensor fails unnoticed with a probability of 1 percent. Two of three fail together with $3\cdot0.01^2\cdot0.99+0.01^3=0.0003$: thirty times safer than one alone. This holds only if they do not fail for the **same** reason, for example one common cable.

## Diagnosis inside the control loop

A controller hides faults. If a pump wears, the controller simply turns it faster, and the pressure still looks perfect. So watch what the controller **does**, not only what it reaches: valve position, speed, current. A valve that needs 62 percent for the load that needed 55 percent last year has told you everything.

| Sign | Likely reason |
|---|---|
| slow, regular swinging of speed or valve | valve sticks, controller too sharp |
| wanted value reached, but with more effort | wear hidden by the controller |
| valve and flow no longer fit together | valve worn, flow sensor drifts |
| trip without any trend before it | sensor, cable, or a sudden break |

See [control basics](#engineering-control) and [how sensors are mounted](#measure-mounting).
