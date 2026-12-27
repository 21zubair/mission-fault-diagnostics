# How aircraft and spacecraft stay healthy

An airliner is touched by a mechanic every day. A helicopter gearbox has no spare. A space probe is out of reach for ever. Three situations, three ways to keep a machine healthy.

## Part 1. The airliner: watch the trend

**The rule of today is "on condition".** Most parts are not exchanged after fixed hours. They stay as long as inspections and measurements say that they are good.

**Snapshots.** The engine computer stores a small record at takeoff and in steady cruise, always at the same point of the flight: speeds of the shafts, exhaust gas temperature, fuel flow, vibration. It is corrected to standard air and sent to the ground. Thousands of engines are followed like this.

**The most important number is the temperature margin.** Worn blades and dirt make an engine less efficient, so it burns more fuel for the same thrust and gets hotter. The margin is the distance to the allowed limit at full power on a hot day.

[lab:egt]

> **Worked example.** Margin now 40 °C, loss 8 °C per 1,000 flights. Remaining: $40/8\cdot1000=5{,}000$ flights. With four flights a day that is 1,250 days, about 3.4 years. If the loss is only known to ±2 °C, the answer lies between 4,000 and 6,700 flights.

**Four more tools:** magnetic plugs and counters for metal in the oil, a camera on a cable (borescope) for the blades, vibration of each shaft against its speed, and the comparison of the engines of one aircraft with each other.

## Part 2. The helicopter: listen to every gear

A single gearbox carries the rotor. Since the 1990s, large helicopters over sea carry a **health and usage monitoring system (HUMS)**. During the flight it takes short vibration records at each gear and bearing, averages them over the turns of each shaft, and calculates [indicators such as FM4](#features-atlas).

> **Worked example.** A gear with 68 teeth turns at 21 Hz. Mesh frequency: $68\cdot21=1{,}428$ Hz. One cracked tooth adds lines at $1{,}428\pm21$ Hz. A record of one second has lines 1 Hz apart and shows them clearly.

It is not a guarantee. In 2016 a planet gear broke [without a clear warning](#world-cases): the crack grew inside, and hardly any metal reached the detector.

## Part 3. The spacecraft: survive first, ask later

**Limits and expected values.** Each of thousands of channels has a yellow and a red limit. Better systems [predict the normal value](#multi-monitoring) and look at the difference.

**Find, isolate, recover (FDIR).** The craft cannot wait for an answer:

| Place | Light needs one way |
|---|---|
| Moon | 1.3 seconds |
| Mars | 3 to 22 minutes |
| Jupiter | 33 to 54 minutes |
| Voyager 1 | about one day |

So it decides alone: switch to the spare, turn the panels to the Sun, stop everything else and call home. This is **safe mode**.

**Wheel friction from telemetry.** At constant speed the motor torque equals the friction:

$$ \tau_{friction}=K_t\,i $$

> **Worked example.** $K_t=0.05$ Nm/A. At 2,000 rpm the current was 0.12 A in the first year and is 0.18 A now. Friction grew from 6 to 9 mNm, by 50 %. The speed is the same and no limit was touched, but this wheel needs attention: run it slower, let it rest, plan for the spare.

**Then be clever.** Kepler, FUSE, Hayabusa and Dawn went on working after they had lost wheels. See [their stories](#world-missions).

## The three compared

| | Airliner | Helicopter | Spacecraft |
|---|---|---|---|
| Main question | When does the engine come off? | Is this gearbox safe today? | How do we go on? |
| Strongest signal | temperature margin, oil | vibration, metal chips | motor current, temperature |
| Compare with | other engine, whole fleet | own history | model, spare unit |
| Data | a few numbers per flight | records of some seconds | one value per second or less |
| If it fails | land with the other engine | land at once | software and spares |

## Try it

```python
import numpy as np
from math import comb
def alive(t, n, k, mean=15., shape=1.5, shared=0.):
    H = (t * .9027 / mean) ** shape                  # hazard of one wheel (Weibull)
    p = np.exp(-(1 - shared) * H)
    return np.exp(-shared * H) * sum(comb(n, i) * p**i * (1 - p)**(n - i) for i in range(k, n + 1))
print("years   3 of 3   3 of 4   3 of 6   3 of 6, shared weakness")
for t in (2, 5, 10, 15):
    a = [alive(t, 3, 3), alive(t, 4, 3), alive(t, 6, 3), alive(t, 6, 3, shared=.3)]
    print(f"{t:5d}" + "".join(f"{v:9.1%}" for v in a))

rng = np.random.default_rng(1)                       # temperature margin of an engine
f = np.arange(500, 3000, 50); m = 58 - 9 * f / 1000 + rng.normal(0, 5, f.size)
(b, a), C = np.polyfit(f, m, 1, cov=True)
end = -a / b; g = np.array([a / b**2, -1 / b]); s = np.sqrt(g @ C @ g)
print(f"\nloss {-b*1000:.1f} C per 1,000 flights")
print(f"limit after {end:,.0f} flights, give or take {2*s:,.0f}")
```

The last column shows why spares are not enough. Six wheels with independent faults are almost safe for five years. If 30 % of the hazard is common to all of them, a risk of about 5 % stays, however many spares are added. Much later the lines cross, because such wheels live or die together.

## Limits

- The engine and the wheel lives in the labs are simulated. Real margins, limits and laws belong to the makers.
- The page shows principles. Procedures for a real aircraft are in its approved manuals.
