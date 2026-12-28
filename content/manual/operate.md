# Start, run and stop

Every machine, small or large, is operated in the same six steps. What changes is only how long each step takes: a second for a drone, a day for a steam turbine.

| Step | What happens | Why |
|---|---|---|
| 1. Look | leaks, loose things, guards, last messages | the cheapest inspection of all |
| 2. Prepare | oil, cooling, seal water, sensors on | no metal may touch without its film |
| 3. Release | interlocks say yes: oil pressure, valves, doors | the machine checks the human, and the human the machine |
| 4. Run up | speed rises, critical speeds are crossed quickly | vibration builds up when the speed waits there |
| 5. Run | load, watch, compare | only equal speed and load can be compared |
| 6. Run down | load off, slow down, turn slowly, cool | a hot rotor that stands still bends |

## Try it: a rotor with a critical speed

[lab:runup]

Start it with the longest time and the highest unbalance: it trips. Then shorten the time. The peak becomes lower, because vibration needs time to grow. Now wait at 900 rpm: nothing bad happens, 900 is far from critical. If the rotor waits at the critical speed, it shakes with full strength for as long as it waits. Seals rub, the rubbing heats one side of the shaft, and the shaft bends a little more.

## How long does a start take?

The motor must bring the whole turning mass to speed. With the mean accelerating torque $M_a$ (motor torque minus load torque) and the moment of inertia $J$:

$$ t=\frac{J\,\omega}{M_a},\qquad E=\tfrac12 J\omega^2 $$

> **Solved example.** A fan and its motor have $J=0.5$ kg m². The speed is 2,950 rpm, so $\omega=308.9$ rad/s, and the mean accelerating torque is 100 N m. $t=0.5\cdot308.9/100=1.54$ s. The turning energy is $0.5\cdot0.5\cdot308.9^2=23.9$ kJ. In a motor switched directly to the mains, about the same amount of heat is born in the rotor bars. That is why the number of starts per hour is limited.

## Why does the critical speed pass so harmlessly when we hurry?

At the critical speed the amplitude grows step by step, in turn after turn, up to a limit that only damping sets: about $1/(2\zeta)$ times the shift of the centre of mass. With $\zeta=0.05$ this is 10 times. To reach most of it, the rotor needs about $1/(2\pi\zeta)\cdot3\approx10$ turns near this speed. Whoever crosses faster never sees the full peak.

## The run-down is a free test

Switch the drive off and write down the speed. If friction were only in the bearings, the speed would fall in a straight line; air resistance bends the line. Compare with the last stop:

- **shorter** run-down: more friction, for example a rubbing seal or a dying bearing
- **longer**: a coupling that no longer drives something, or a valve that still lets steam in
- a **peak at another speed** than last time: the stiffness has changed, for example through a crack or a loose foundation

No unbalance hides behind the drive now, and no electrical force either: what disappears at the moment of switching off came from the electricity.

[lab:sums kind=spin+bal]

## Who may stop the machine?

Three layers, one behind the other: the operator, who sees a trend; the **alarm**, which asks for attention; and the **trip**, which stops the machine without asking. See [speed control and protection](#manual-m-control).
