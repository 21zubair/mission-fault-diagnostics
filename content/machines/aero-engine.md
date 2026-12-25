# Aircraft engines

A turbofan holds two shafts, one inside the other, turning at different speeds in hot gas. Two kinds of diagnosis meet here: the gas path tells you about efficiency, the vibration tells you about rotating parts. Click a part.

[lab:engine]

## How it works

The fan moves a lot of air. Most of it bypasses the core and makes thrust directly. The rest is squeezed by the compressors, burned, and expands through the turbines. The **high-pressure turbine** drives the high-pressure compressor (speed N2). The **low-pressure turbine** drives the fan and the low-pressure compressor (speed N1) through a shaft that runs down the middle.

## The inter-shaft bearing

In some twin-spool designs a bearing sits between the two shafts. Both rings turn, so the speed that matters is the difference:

$$f_{\text{outer}} = \frac{n}{2}\left(1-\frac{d}{D}\cos\phi\right)|f_{2}-f_{1}| \qquad f_{\text{inner}} = \frac{n}{2}\left(1+\frac{d}{D}\cos\phi\right)|f_{2}-f_{1}|$$

There is no fixed housing to put a sensor on. The signal crosses rotors, oil films, struts and casing, and arrives weak among strong N1 and N2 lines. The HIT dataset was recorded for exactly this problem, and the ranges of the speed sliders follow its test rig.

## Gas-path diagnosis

Pressures, temperatures, fuel flow and speeds are enough to estimate how efficient each module is. Losses of a few percent show fouling, erosion or worn seals. The best-known indicator is the **exhaust gas temperature margin**: how far the engine stays below its limit at take-off.

| Question | Signals | Dataset |
|---|---|---|
| How many flights are left? | 21 sensor channels, one value per flight | C-MAPSS |
| Same, with real flight profiles | time series within each flight | N-CMAPSS |
| Is the inter-shaft bearing damaged? | casing and rotor vibration | HIT |
| High-speed aerospace-type bearings | acceleration at up to 30,000 rpm | DIRG |

> C-MAPSS and N-CMAPSS are **simulated**. They are excellent for comparing algorithms, and say little about sensor noise, missing data and maintenance in a real fleet. Say so in your paper.

## Special demands

Safety rules ask for explanations, few false alarms and proof on rare events. A classifier with 99 percent accuracy in the laboratory is not an answer to an airline. Read [honest evaluation](#learning-evaluation) before you promise numbers.

> **See it in 3D.** [Take this component apart](#anatomy-blade) and look at each fault up close.
