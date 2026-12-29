# Why and when faults start

Faults are not random punishments. Most have a cause you can name, a moment when they like to start, and a typical pace.

[lab:fig kind=types-causes]

## Causes at a glance

| Component | Fault | Why | When it likes to start | Pace |
|---|---|---|---|---|
| Bearing | Spall from fatigue | millions of load cycles | late, after a large part of the design life | weeks to months |
| Bearing | Early spall | dent from mounting, dirt in the oil | first weeks after a repair | weeks |
| Bearing | Smearing | rollers slide at light load | start-up, fast speed change | minutes |
| Bearing | Fluting | current through the bearing | when a frequency converter is added | months |
| Bearing | False brinelling | vibration at standstill | transport, standby machines | days to months |
| Gear | Pitting | pressure above the fatigue limit | after millions of meshes | months |
| Gear | Root crack | bending, overload, grinding notch | after an overload | days to months |
| Gear | Scuffing | oil film breaks | running-in, cold start, overload | minutes to hours |
| Gear | Micropitting | film thinner than the roughness | early life | months to years |
| Motor | Winding short | heat ages the insulation | hot machines, many starts | hidden for years, then minutes |
| Motor | Broken bar | heat and force at each start | heavy, frequent starts | months |
| Shaft | Fatigue crack | bending with each turn, a notch | at a step, keyway or press fit | months, then sudden |
| Shaft | Unbalance | dirt, lost weight, broken blade | any time | at once |
| Blade | Creep | stress at high temperature | late life | thousands of hours |
| Blade | High-cycle fatigue | resonance | when speed stays at a critical value | minutes to hours |

The pace column gives orders of magnitude from general engineering experience. Load, size and material change it by a factor of ten or more. For your machine, calculate or measure it: [How long does a fault take?](#prognosis-life)

## The four roads to failure

1. **Fatigue.** Damage adds up with every cycle. Miner's rule: failure when $\displaystyle\sum_i\frac{n_i}{N_i}=1$, where $N_i$ is the life at load level $i$.
2. **Wear.** Material is rubbed off. Archard's law: $V=\dfrac{K F s}{H}$, with force $F$, sliding distance $s$ and hardness $H$. The coefficient $K$ falls by orders of magnitude with a good oil film.
3. **Chemistry and heat.** Corrosion and ageing speed up with temperature. Arrhenius: $\dfrac{t_1}{t_2}=\exp\left[\dfrac{E_a}{k_B}\left(\dfrac1{T_1}-\dfrac1{T_2}\right)\right]$.
4. **Overload.** One event above the strength. No warning, unless you measure the load.

## The oil film decides

The ratio of film thickness to roughness, $\lambda=h_{min}/\sqrt{R_{q1}^2+R_{q2}^2}$, tells you which road you are on.

| λ | State | Expect |
|---|---|---|
| below 1 | metal touches metal | wear, smearing, micropitting |
| 1 to 3 | mixed | surface distress |
| above 3 | full film | classic fatigue, long life |

## Four moments to watch closely

- **After any repair.** Wrong mounting, dirt and mixed-up parts show up in the first hours to weeks.
- **At start and stop.** Films are thin, currents are high, resonances are crossed.
- **After an event.** Lightning, emergency stop, overspeed, flooding.
- **When operation changes.** A new product, another speed, a new converter.

## A chain, not a single fault

Damage breeds damage. Worn gears make particles, particles dent bearings, damaged bearings let the shaft move, and the moving shaft overloads the gears. When you find one fault, look for the one that came before it, or the new part will fail in the same way.
