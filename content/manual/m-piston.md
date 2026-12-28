# Pistons, cranks, valves

Heat makes gas push; the crank makes a turn out of the push. The force changes its size and its direction within every turn, and the whole engine feels it.

[lab:mech kind=crank]

## The movement

Crank radius $r$, rod length $l$, $\lambda=r/l$, angle $\theta$ from the top:

$$ x=r(1-\cos\theta)+l\left(1-\sqrt{1-\lambda^2\sin^2\theta}\right),\qquad a\approx r\omega^2(\cos\theta+\lambda\cos2\theta) $$

The second term is why engines shake with **twice** their speed as well: near the top the piston turns back more sharply than near the bottom. In a four-cylinder engine in line, the first-order forces cancel, the second-order forces add up.

> **Solved example.** $r=45$ mm, $l=150$ mm, 3,000 rpm ($\omega=314$ rad/s). At the top $a=0.045\cdot314^2\cdot(1+0.3)=5{,}770$ m/s², 588 times gravity. A piston of 0.5 kg pulls with 2.9 kN on its rod, 50 times a second.

## Four strokes, two strokes

| | Four-stroke | Two-stroke |
|---|---|---|
| Turns for one cycle | 2 | 1 |
| Change of gas | own strokes, valves | near the bottom, fresh air blows the old gas out |
| Firing frequency of $z$ cylinders | $z\,n/2$ | $z\,n$ |
| Where | cars, ship generators | large ship engines, small tools |

The power follows from the mean pressure on the piston: $P=p_{me}\,V\,n/2$ for four-stroke engines.

> **Solved example.** 2.0 litres, 3,000 rpm, $p_{me}=10$ bar: $P=10^6\cdot0.002\cdot50/2=50$ kW. The torque is 159 N m.

Compression heats the gas. In a diesel engine that is enough to light the fuel: $T_2=T_1\,\varepsilon^{0.35}$. With $T_1=300$ K and $\varepsilon=16$: $T_2=792$ K, about 520 °C.

## Valves and what they tell

A valve must open and close about a hundred thousand times an hour, in hot gas, and must sit tight every time. A leaking valve lowers the pressure of its cylinder, the engine gets one weak push in every cycle, and the speed of the crankshaft shows it: a line at **half** the engine speed (one misfire per two turns). In a gas compressor the cover over a leaking valve gets warm, because the hot gas flows to and fro through it.

[lab:sums kind=piston+gas+fuel]

## What to watch

| Sign | Likely reason |
|---|---|
| line at ½× and its harmonics | one cylinder weaker than the others |
| crankshaft speed uneven | misfire, valve, injector |
| exhaust of one cylinder cooler | injector, no ignition |
| knock at a fixed crank angle | gap in piston pin or bearing |
| oil mist in the crankcase | a bearing runs hot: slow down, keep away |
