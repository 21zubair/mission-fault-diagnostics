# The work itself

Up to here everything was numbers. Now someone takes a spanner.

[lab:fig kind=smart-work]

## The work order

| Field | Example |
|---|---|
| Machine | cooling water pump P-12, hall 3 |
| Finding | outer ring of the drive end bearing, 94 %, line at 74.9 Hz, picture attached |
| Until when | stop on day 18, never later than day 22 |
| Parts | bearing, seal, lock washer, 30 g of grease |
| Tools | puller, induction heater, dial gauge or laser |
| People and time | 2 people, 4 hours |
| Safety | permit, main switch locked and tagged, valve closed, pressure released |
| Report back | photo of the old bearing, clearance, alignment values, new measurement |

## Spare parts

How many in stock? Chance to run out during the supply time $t$ with $s$ parts:

$$ P=1-\sum_{k=0}^s\frac{(\lambda t)^k}{k!}e^{-\lambda t} $$

> **Worked example.** 10 pumps, 0.4 failures a year each, supply 12 days: $\lambda t=4\cdot12/365=0.13$. No part in stock: 12 %. One part: 0.8 %. Two: 0.03 %. One is enough. A forecast of 30 days with 12 days of supply makes even this one unnecessary, if you trust it.

How many to order at once: $Q=\sqrt{2Dc_o/c_h}$. With 4 a year, 50 per order and 20 a year to store one: $\sqrt{2\cdot4\cdot50/20}=4.5$, so 4 or 5.

## Changing a bearing, the details that decide

1. Lock the energy. Try to start: it must not move.
2. Mark the place and direction of all parts. Take photos.
3. Pull the bearing by the ring that sits tight, never through the balls.
4. Look at the old one before it is cleaned: colour of the grease, place and shape of the damage.
5. Measure shaft and housing: diameter, roundness, scratches.
6. Heat the new bearing to 80 to 110 °C, never above 120 °C, no flame. A ring of 45 mm grows by $11.5\cdot10^{-6}\cdot45\cdot80=0.041$ mm at 80 °C more.
7. Push it home, hold until cold.
8. Grease: fill the bearing, and a third to a half of the housing. Refill later with $m=0.005\,D\,B$ grams.
9. Align: at 1,500 rpm within about 0.05 mm offset and 0.05 mm per 100 mm angle.
10. Run for one hour, watch the temperature: it rises, then settles.

Always follow the manual of the maker. This list is for understanding.

## Prove it

Measure at the same speed, load and point as before. The indicator must be below $\mu_0+2\sigma_0$. If it is not, the repair is not finished: wrong bearing, dirt, alignment, or the fault was somewhere else.

Then begin a **new baseline**. The old $\mu_0$ belonged to the old bearing.
