# Rocket: from sheet metal to lift-off

A rocket is a tank that flies. Nine tenths of its weight is fuel and oxygen, and it works for less than ten minutes. There is no second try.

[lab:schem kind=rocket]

## What it must do

Example, invented, but with the size of a medium launcher: 540 t at the start, 4.6 t of cargo. It must give the cargo 7.8 km/s and also pay for gravity and air: about 9.4 km/s in all for a low orbit.

> **Worked example: how thin is the wall?** A tank with 3 bar inside, radius 1.85 m, allowed stress 300 MPa: $t=\frac{p\,r}{\sigma}=\frac{300{,}000\cdot1.85}{300\cdot10^6}=1.85$ mm. A tin can scaled up to this size would have a thicker wall. Empty and without pressure such a tank may fold under its own weight.

## The tanks

[lab:fig kind=make-rocket-tank]

In **friction stir welding** a turning pin moves along the joint and stirs the metal, which gets soft but never melts. So there are no pores as in a melted seam, and the joint keeps more of its strength.

## The engine

[lab:fig kind=make-rocket-engine]

The gas in the chamber has 3,000 °C and more. The wall survives, because the fuel flows through hundreds of fine channels in it before it burns.

The heart is the **turbopump**. It empties a bathtub in a blink:

> **Worked example.** 300 kg/s, 120 bar, density 1,030 kg/m³, efficiency 70 %: $P=\frac{\dot m\,\Delta p}{\varrho\,\eta}=\frac{300\cdot12\cdot10^6}{1{,}030\cdot0.7}=5.0$ MW. The power of a large wind turbine from a machine as big as a refrigerator, at 20,000 to 35,000 rpm, with bearings that are cooled by liquid oxygen instead of oil.

## Assembly and tests

[lab:fig kind=make-rocket-build]

Each engine is fired before it is built in, then each stage as a whole, held down by a test stand. On the launch site the complete rocket is filled once and emptied again as a rehearsal.

## How it works: speed from fuel

$$ \Delta v=I_{sp}\,g_0\,\ln\frac{m_0}{m_1} $$

$I_{sp}$, the specific impulse, says for how many seconds one kilogram of fuel can hold up its own weight. Kerosene gives about 280 s on the ground and 350 s in space, hydrogen 450 s.

> **Worked example: one stage.** Payload 0.85 % of all, empty mass 8 % of the rest, $I_{sp}=330$ s. $m_1/m_0=0.0878$. $\Delta v=330\cdot9.81\cdot\ln\frac1{0.0878}=7.87$ km/s. Not enough for an orbit.

> **Worked example: two stages.** First: 540 t burn down to 145 t with 300 s: 3.87 km/s. The empty stage of 27 t falls away. Second, with the fairing thrown off early: from 116 t to 9 t with 348 s: 8.69 km/s. Together 12.6 km/s: enough for a low orbit and for the transfer orbit beyond it.

[lab:mkcalc kind=rocket]

**Thrust and weight.** 7,600 kN of thrust against 540 t weight: $\frac{7{,}600}{540\cdot9.81}=1.43$. Below 1 it would stand and burn. At the end of the first stage, nearly empty, it would push with nearly 6 g, so the engines throttle down.

See the whole flight, second by second, in the next chapters: [satellite](#make-satellite) and [launch](#make-launch). The equations step by step: [rocket](#aeroeng-rocket).

## Which step makes which fault?

| Step | Flaw | In service | Found by |
|---|---|---|---|
| Welding | gap under the seam | leak, burst | ultrasound, pressure test |
| Cleaning | grease in an oxygen pipe | fire | swab test, light |
| Engine | crack in a turbine blade | pump bursts within a second | firing test, vibration, speed |
| Valves | ice, wrong sign of a plug | closes too late | test of the whole chain |
| Struts and bottles | weak material | loose helium bottle bursts the tank | pull test of samples |
| Software | number too large for its field | computer stops | simulation with real flight data |
| Separation | bolt does not open | stage stays | test on the ground, doubled igniters |
| Weather | cold seal, strong wind | leak, bent path | limits for the launch |

Most of these happened. See [real failures](#world-cases).

## Watching, ending

In flight a hundred or more sensors send thousands of values a second. The computer has some hundredths of a second to stop an engine. So limits are used, not learning: speed, pressure and temperature of the pump, and vibration.

First stages fall into the sea or land, are checked and fly again. Then diagnosis changes: the question is no longer "is it good?" but "how much life is left?", as with an aircraft. Upper stages should burn up or leave the used orbits.

## Problems

[lab:probs kind=rocket]

**Read more:** [flight to orbit, NASA](https://www.nasa.gov/aeronautics/aeronautics-stem/bga/flight-to-orbit/), [staging, NASA](https://www.nasa.gov/aeronautics/aeronautics-stem/bga/booster-staging-interactive/).
