# Chemical plants

Here the product and the machine cannot be separated. The dangerous faults are lost cooling, blocked flow and sensors that lie.

[lab:plantfam kind=chem]

## The temperature looks perfect

A stirred tank must stay at 80 °C. Its cooling jacket gets dirty. Watch both curves.

[lab:runaway]

A reaction makes heat that grows with $e^{-E_a/RT}$. The cooling grows only in a straight line with the temperature difference. Above a certain point the heat always wins.

## Four faults and their signs

| Fault | Sign | Method |
|---|---|---|
| Dirt on a heat exchanger | heat transfer number falls over weeks | $U A=\dot Q/\Delta T_m$ each day, then a trend |
| Column floods | pressure difference rises, purity falls | trend, noise of the pressure signal |
| Leak | mass balance does not close | balance over the plant |
| Sensor drifts | it alone leaves the group | [several signals at once](#multi-monitoring) |

## Practise

The **Tennessee Eastman process** is the best known test: a simulated plant with 52 measured values and 20 faults. The [extended data](https://doi.org/10.7910/DVN/6C3JR1) hold 500 runs of each. Know its trap: faults 3, 9 and 15 are so small that many papers leave them out. See [real results](#platform-results).

These pages explain how faults are found. They are no guide for running a chemical reaction.

## New papers

[lab:newplants kind=chem]

More: [new research of all families](#plants-new).
