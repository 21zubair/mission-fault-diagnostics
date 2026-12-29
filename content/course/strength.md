# 3. Why parts break

Hardly any shaft is pulled apart by one large force. Most are bent a million times by a small one, until a crack that nobody has seen is long enough.

[lab:concept kind=course-strength]

## From load to stress, in three steps

**1. Which force acts?** A shaft at rest between two bearings obeys two rules: all forces cancel, and all turning effects cancel, $\sum F=0$ and $\sum M=0$. The bearing closer to the load carries more. A fan that hangs outside the bearings loads the nearer one with *more* than its weight.

**2. Which stress does it make?** Stress is force for each area, $\sigma=F/A$. In bending and twisting a round shaft of diameter $d$ is stressed most at its surface:

$$ \sigma=\frac{32M}{\pi d^3},\qquad \tau=\frac{16T}{\pi d^3} $$

The diameter counts with its **third power**: 10% thicker carries 33% more.

**3. What can the material bear?** Below the yield strength it springs back. This holds for a load that comes once. For a load that comes again and again the limit is much lower.

[lab:concept kind=mecheng-stress]

## Fatigue: a million small loads

Look at one point on the surface of a turning, bent shaft. It is above, then below: pulled, then pressed, once per turn. Our motor shaft collects **2.1 million cycles in a single day**.

After many cycles a tiny crack starts, nearly always at a **notch**: a sharp step, a keyway, a scratch, a pit of rust. There the stress is two to three times higher. Each cycle opens the crack a little. The broken surface tells the story afterwards: fine lines like on a shell where the crack grew slowly, and a rough grey area where the rest broke in one moment.

| Broken surface | What happened |
|---|---|
| Shell lines, small rough rest | low load, long life, a notch |
| Shell lines, large rough rest | high load, short life |
| Rough everywhere | one single overload |
| Dull pits on a tooth flank or raceway | fatigue under the surface, from rolling |

## Worked examples

[lab:solved kind=course-strength]

## In practice

Keep broken parts. Do not clean them and do not fit the halves together, because that destroys the traces. A photo of the surface answers the question "one overload or fatigue?" in a minute, and this decides whether you look for an accident or for a wrong design.

## What research works on

[lab:newest kind=strength]

## Check yourself

[lab:ask kind=course-strength]

Go deeper: [damage of materials](#materials-damage), [crack growth and bearing life, solved](#physics-strength), chapter [30](#course-growth) on how fast cracks grow.
