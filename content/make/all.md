# From raw material to service

Every fault has a history. A crack that stops a machine today may have started in the furnace, in the workshop, on the truck or on the first cold morning. These chapters follow each machine from the raw material to the scrap yard, and ask at every step: what can go wrong here, and how do you see it later?

[lab:fig kind=make-all]

## Ten chapters

| Chapter | You follow | The sum you learn |
|---|---|---|
| [Rolling bearing](#make-bearing) | a ball from wire to mirror | life under load |
| [Gearbox](#make-gearbox) | a tooth from the bar to the test bench | force and stress at a tooth |
| [Wind turbine](#make-wind) | a blade from cloth to the first turn | power of the wind |
| [Aircraft](#make-aircraft) | the body from sheet to first flight | cabin pressure, crack growth, range |
| [Jet engine](#make-engine) | one blade grown as a single crystal | pull on a blade |
| [Rocket](#make-rocket) | tanks, engines, stages | speed from fuel |
| [Satellite](#make-satellite) | clean room, shaking table, vacuum | heat, power, wheels |
| [Launch of a satellite](#make-launch) | countdown to ring orbit, second by second | orbits and burns |
| [Submarine](#make-submarine) | rings of steel to the first dive | pressure and buckling |
| [Airship](#make-airship) | cloth, frames and helium | lift |

Each chapter has the same order: what the machine must do, a schematic with numbered parts, how each part is made, assembly and tests, transport and first start, how it works with worked sums, which fault comes from which step, how it is watched, its end, and problems for you.

## Where faults are born

| Step | Typical flaw | Shows up as |
|---|---|---|
| Melting | inclusions, gas pores | fatigue crack below the surface, after millions of loads |
| Forming | folds, wrong grain flow | crack at a notch |
| Heat treatment | too soft, too brittle, bent | wear, broken teeth, vibration |
| Machining | grinding burn, scratches | early spalls |
| Joining | pores, no bond, wrong torque | leaks, loose parts |
| Assembly | dirt, dents, misalignment | damage in the first weeks |
| Transport | shaking while standing still | marks at the distance of the balls |
| First start | missing oil, wrong direction | damage within minutes |
| Operation | load, heat, dirt, currents | wear and fatigue |
| Repair | the wrong part, a tool left inside | the same as assembly, again |

## The bathtub

$$ h(t)=\frac{\beta}{\eta}\left(\frac t\eta\right)^{\beta-1} $$

$h$ is the failure rate, $\eta$ a typical life, and $\beta$ tells where the faults come from:

- $\beta<1$: the rate falls. Weak parts from the factory fail first. Better tests help, changing parts by age does not.
- $\beta=1$: pure chance, such as a stone or a lightning strike.
- $\beta>1$: the rate grows. Things wear out. Now changing by age or by condition helps.

> **Worked example.** 200 pumps. In the first month 6 fail, in the second 3, in the third 2. The rate falls from 3 % to 1 % a month: $\beta<1$. The cause lies in making or mounting, not in age. An earlier overhaul would make it worse, because it brings new parts and new mounting faults.

## What is exact and what is not

The way of making is shown as it is common in industry. Each maker does it a little differently, and many details are secret. Numbers are typical sizes, chosen so that you can calculate with them. Rockets, submarines and their numbers are shown at the level of a museum or a textbook.
