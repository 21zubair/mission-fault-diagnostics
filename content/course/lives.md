# 33. Learning from many lives

If a hundred engines have lived and died before yours, you do not need a law of nature. You can ask them.

[lab:concept kind=course-lives]

## The idea

**Similarity.** Take the last readings of your engine and slide them along the curves of all the others. Where they fit, look how much life that engine had left. The answers of the best twenty are your forecast, with a range.

**Learning.** Or give a network thousands of pieces of such curves together with the true remaining life, and let it find the relation itself. LSTM, convolutional networks and transformers are used for this.

[code:prognosis.py#similarity_rul]

## The aircraft engine as an example

It is the most demanding rotating machine that is built in large numbers, and the most studied one in prognosis.

| Part | Its job | How it ages | Seen by |
|---|---|---|---|
| Fan | makes most of the thrust | birds, erosion | vibration at 1× |
| Compressor | up to 50 times the pressure | dirt, wider gaps | less pressure, hotter gas |
| Combustor | heat, above 1,500 °C | cracks, burning through | uneven temperatures |
| Turbine | drives fan and compressor | creep, lost coating | **exhaust gas becomes hotter** |
| Bearings | carry the shafts, up to 20,000 rpm | pits, lack of oil | vibration, grains in the oil |

The margin of the exhaust gas temperature is the health number of airlines. A new engine has some 50 to 100 K left below the limit. It loses a few kelvin with every thousand flights, and when nothing is left, the engine goes to the shop.

## The famous dataset

NASA's **C-MAPSS** set simulates turbofan engines from the first small wear to the end, with 21 sensors. Almost every method of remaining life has been tried on it. Its engines are simulated, which is its strength (complete lives) and its weakness (no dirt, no repairs, no broken sensors).

## Try it

[lab:enginerul]

## How to give marks

Too early costs money. Too late can cost an engine. The rule of the PHM challenge of 2008 punishes late forecasts harder, with $d=$ forecast − truth:

$$ s=\begin{cases} e^{-d/13}-1 & d<0\ \text{(too early)}\\ e^{\,d/10}-1 & d\ge0\ \text{(too late)}\end{cases} $$

## Worked example

[lab:solved kind=course-lives]

## Common mistakes

- Testing on pieces of engines that are also in training: the trap of chapter [26](#course-fair) again.
- Reporting only one of the four parts of C-MAPSS, the easiest one.
- Believing that a method which wins on C-MAPSS will win on real engines.

## What research works on

[lab:newest kind=aero]

## Check yourself

[lab:ask kind=course-lives]

Go deeper: [engines, simulated and real](#prognosis-engines), [the engine in 3D](#machines-aero-engine), [measures of a forecast](#prognosis-scores), [how a jet engine makes thrust](#aeroeng-engine).
