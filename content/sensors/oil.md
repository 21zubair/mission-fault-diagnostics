# Oil and gas sensors

Oil visits every bearing and every tooth, and it carries away what has broken off. Reading it is like a blood test.

[lab:sensorbook kind=oil]

## Three questions to the oil

| Question | Measure | Warning |
|---|---|---|
| Is the machine wearing? | particles: number, size, metal, shape | mass grows faster each week |
| Is the oil still good? | viscosity, acid, additives | ±10 % viscosity from new |
| Is something in it that does not belong? | water, dirt, other oil | water above 200 to 500 ppm |

## Which metal, which part?

| Metal | Often from |
|---|---|
| Iron, chromium | bearings, gears, shafts |
| Copper, tin, lead | bronze cages, plain bearings |
| Aluminium | pistons, housings |
| Silicon | dust from outside |
| Sodium, potassium | cooling water |

## Clean or dirty: the ISO code

ISO 4406 gives three numbers for particles above 4, 6 and 14 µm in one millilitre. Each step is a factor of two. For 18/16/13 there are up to 2,500, 640 and 80 particles.

> **Worked example.** The sensor counts 1,300 particles above 4 µm. $\log_2(1300/0.01)=17$, so the code is 17. After a month it is 20: eight times more particles.

## Mass that has come off

The counter adds up mass from the size: $m=\sum\rho\,\tfrac\pi6d_i^3$. One iron particle of 500 µm weighs 0.5 mg, as much as 125 particles of 100 µm. Large pieces mean flaking, many small ones normal wear.

## Gas in the transformer

Heat and sparks break the oil of a transformer into gases. Which ones tells what is happening: hydrogen for small sparks, ethylene for hot metal, acetylene for arcs. Try it: [electrical machines](#plants-electrical).

## Online or laboratory?

The online sensor sees every hour, but only a little. The laboratory sees everything, but only every three months. Use both: the sensor tells when to send a sample.
