# Size and speed

Small machines spin fast, big ones turn slowly. This single map explains why one method can never fit all of them.

[lab:sizespeed]

## Why there is a diagonal

The outer edge of a rotor moves at

$$v = \pi D n$$

Material strength and the speed of sound limit $v$ to a few hundred metres per second for almost everything. When the diameter $D$ grows ten times, the speed $n$ must fall about ten times. A dental turbine and a wind turbine differ by a factor of more than ten thousand in rpm, yet their edges move at speeds of the same order.

## What it means for diagnosis

| | Fast and small | Slow and large |
|---|---|---|
| Example | turbocharger, drone motor, dental turbine | tunnel boring machine, kiln, main bearing of a wind turbine |
| Sampling rate | very high | low is enough for the shaft, high for the impacts |
| Record length | a second holds thousands of turns | one turn may take 20 seconds, so record for minutes |
| Impact energy | strong, rings the structure | weak, often below the noise |
| Good methods | order analysis, sound, current | acoustic emission, long envelope records, oil debris, temperature |
| Main difficulty | the sensor is bigger than the machine | one fault impact in several seconds |

## A rule for your own data

Fix the number of **turns**, not the number of samples. Ten turns are 5 milliseconds on a turbocharger and more than 3 minutes on a kiln. See [heterogeneous data](#datasets-heterogeneous).
