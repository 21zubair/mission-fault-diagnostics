# Failure mode analysis

Diagnosis asks: *what is broken?* Failure mode analysis asks earlier: *what can break, why, how bad is it, and who will notice?* The answers tell which sensors, features and forecasts are worth the work.

## The words

| Word | Meaning | Example: gear pair |
|---|---|---|
| Function | what the part must do | carry torque without knocking |
| Failure mode | the way in which it stops doing so | broken tooth |
| Mechanism | the physics behind it | bending fatigue at the root |
| Cause | what starts it | overload, sharp corner, bad heat treatment |
| Effect | what the machine and people feel | drive stops, pieces in the oil |
| Detection | how it is noticed, and how early | knock once in a turn |

## The steps

1. **Draw the line** around the system and list its parts and functions.
2. **Failure modes** for each function. Ask: too much, too little, too early, too late, not at all, by mistake?
3. **Effects**: here, one level higher, for the whole machine, for people.
4. **Causes and mechanisms.** This is where the [stress calculation](#fmea-stress) helps.
5. **Three marks from 1 to 10**: severity S, occurrence O, detection D (10 = cannot be noticed).
6. **Order and act**: first S of 9 or 10, then the rest. Change the design, watch the part, or replace it in time.
7. **Mark again** after the action. A sheet that nobody opens again is worthless.

[lab:riskcube]

## The weak side of the product

- The marks are **ranks**, not amounts. "8" is not twice as bad as "4", so multiplying them has no firm ground.
- **Different risks, same number.** $10\cdot2\cdot5=100$ and $2\cdot10\cdot5=100$.
- The scale has **holes**: only 120 of 1000 numbers can occur.
- Two teams give two different numbers.

Newer rules, for example in the car industry (AIAG and VDA, 2019), therefore use a table with high, medium and low priority instead of the product. A [review of many other ways](https://doi.org/10.1016/j.eswa.2012.08.010) covers fuzzy marks, ranks and costs.

## The family

| Name | Adds |
|---|---|
| FMEA | modes, effects, three marks |
| FMECA | criticality from failure rates: $C_m=\beta\,\alpha\,\lambda_p\,t$ |
| FMMEA | the physical mechanism and its model, the best start for prognosis |
| Fault tree | goes from the top event down: [next page](#fmea-tree) |

In the criticality number, $\lambda_p$ is the failure rate of the part, $\alpha$ the share of this mode, $\beta$ the chance that the effect really happens, $t$ the time. Common standards: IEC 60812, SAE J1739, and the older MIL-STD-1629A. We name them from general knowledge; read the current text before you work by them.

## From wind energy

Wind turbines are studied especially often: [the first large sheet](https://doi.org/10.1016/j.ijepes.2010.01.019), [land against sea](https://doi.org/10.3390/en7020619), [with costs instead of marks](https://doi.org/10.3390/en10030276), [with a limit for the risk number](https://doi.org/10.1109/ACCESS.2020.2968812), and [why blades fail](https://doi.org/10.3390/ma15092959).
