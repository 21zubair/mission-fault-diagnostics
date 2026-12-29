# Launch of a satellite, second by second

From the closed fairing to the first telephone call through the satellite. The film below is calculated: thrust, air, gravity and the turning Earth, in steps of a tenth of a second.

[lab:launch]

## Before the clock runs

[lab:fig kind=make-launch-before]

| Time before lift-off | What happens | Why it is stopped |
|---|---|---|
| some weeks | satellite fuelled, clamped on its adapter, fairing closed | a sensor does not answer |
| 1 day | rocket rolls to the pad | wind |
| 10 hours | weather, computers, radio | thunderclouds, wind high up |
| 2 hours | very cold oxygen and fuel flow in | leak, valve |
| 10 minutes | own batteries, last questions to all stations | anyone says "no go" |
| 1 minute | computers of the rocket take over | any value outside its limit |
| 3 seconds | engines start while clamps still hold the rocket | one engine too weak |
| 0 | clamps open | |

Each station answers "go" or "no go". One "no go" is enough. This is diagnosis at its strictest: **a false alarm costs a day, a missed fault costs everything.**

## When can you start?

The rocket must leave when the launch site turns below the wanted orbit. For the ring orbit the window is some hours long, for a meeting with a space station only a moment.

**Why near the equator, and why to the east?** The ground moves already:

$$ v_{ground}=465\cos\varphi\ \text{m/s} $$

> **Worked example.** At 28.5° north: $465\cdot0.879=409$ m/s for nothing. At 5° north: 463 m/s. More important: at 5° the plane of the orbit needs hardly any turning.

## The climb

The first seconds go straight up, to clear the tower. Then the rocket leans over by a few degrees and lets gravity bend its path. It always flies nose first, because pushed from the side it would break.

$$ q=\tfrac12\,\varrho\,v^2 $$

> **Worked example: the hardest second.** After 57 s our rocket is 8.7 km high and 335 m/s fast. The air there still weighs 0.48 kg/m³. $q=\frac12\cdot0.48\cdot335^2=27{,}000$ Pa: on each square metre lies the weight of 2.7 t. Before, it was slower. After, the air is thinner.

| Second | Event | Height | Speed over ground | Push |
|---|---|---|---|---|
| 0 | lift-off | 0 | 0 | 1.4 g |
| 52 | speed of sound | 7.4 km | 310 m/s | 1.5 g |
| 57 | highest air load | 8.7 km | 335 m/s | 1.5 g |
| 156 | first stage empty | 63 km | 2.8 km/s | 4.2 g |
| 159 | stages part | 66 km | 2.8 km/s | 0 |
| 167 | second stage lights | 72 km | 2.8 km/s | 0.8 g |
| 228 | fairing off | 112 km | 3.1 km/s | 1.0 g |
| 490 | parking orbit | 200 km | 7.4 km/s | 3.7 g |

These are the values of the film. Seen from space the last speed is 7.79 km/s, because the ground also turns.

## Why does it not fall down?

It does fall. But it is so fast that the Earth curves away below it at the same rate:

$$ v=\sqrt{\frac{\mu}{r}},\qquad \mu=398{,}600\ \text{km}^3/\text{s}^2 $$

> **Worked example.** $r=6{,}378+200=6{,}578$ km: $v=\sqrt{398{,}600/6{,}578}=7.78$ km/s, and one turn takes 88 minutes.

## From the low orbit to the ring orbit

[lab:schem kind=orbit]

In 35,786 km height one turn takes 23 hours 56 minutes, just like the Earth itself. So the satellite seems to stand still and a dish on a roof need not move.

$$ v_p=\sqrt{\mu\left(\frac2{r_1}-\frac1a\right)},\qquad a=\frac{r_1+r_2}{2} $$

> **Worked example.** $r_1=6{,}578$ km, $r_2=42{,}164$ km, $a=24{,}371$ km. At the lowest point the satellite needs 10.24 km/s instead of 7.78: burn 1 gives **2.45 km/s**. At the top only 1.60 km/s are left, but 3.07 are needed, and the plane must turn by 28.5°: $\Delta v^2=1.597^2+3.075^2$ $-\,2\cdot1.597\cdot3.075\cdot\cos28.5°=3.374$, so $\Delta v=$ **1.84 km/s**.

[lab:mkcalc kind=orbit]

The upper stage does the first burn. The satellite does the second with its own small engine, in several pieces, because 400 N push 4.6 t only slowly: about 5 hours in all.

## Waking up

[lab:fig kind=make-launch-wake]

These hours are the most dangerous of its life. If the wings do not find the Sun, the battery lasts some hours. So the satellite has a very simple program for need, the **safe mode**: turn the wings to the Sun, listen, do nothing else.

## What goes wrong in a launch?

| When | Fault | First sign | Answer |
|---|---|---|---|
| Start of the engines | one engine weak | pressure in the chamber too low | shut off, clamps stay closed |
| First minute | wind high up | nozzle swings far | launch not allowed above a limit |
| First stage | pump fails | speed or vibration out of limit within milliseconds | stop this engine, others burn longer |
| Separation | one bolt holds | stage turns | none: so doubled and tested |
| Second stage | bubbles in the fuel | no steady start | small rockets push first, so that the fuel settles |
| Fairing | does not open | too heavy, too slow | none |
| Set free | satellite tumbles | turn rate | small thrusters or wheels stop it |
| First day | wing stuck | too little current | turn it into the Sun, shake it gently |
| First weeks | wheel rubs | motor current | use another wheel |

If the rocket leaves its safe corridor, it is destroyed on purpose before it can reach people.

## What was simplified

One rocket, invented. No wind, a round Earth, perfect steering, no swinging of the fuel in the tanks. The film speeds up after the parking orbit, and there the orbits are to scale but the satellite is not. Real flights last longer in some steps, and electric satellites need months for the climb that takes ours a week.

## Problems

[lab:probs kind=launch]

**Read more:** [orbits, step by step](#aeroeng-orbit), [space subjects](#subjects-space), [Live Earth: satellites now](earth/), [flight to orbit, NASA](https://www.nasa.gov/aeronautics/aeronautics-stem/bga/flight-to-orbit/).
