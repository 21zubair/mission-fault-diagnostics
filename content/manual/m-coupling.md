# Couplings, belts, ropes, brakes

These parts pass on turning by friction, by rubber or by joints. They are cheap, they wear, and they protect what is expensive.

## Couplings

Two shafts are never exactly in line. A flexible coupling allows a small error, but it always pushes back: a force that stands still in space while the shaft turns through it. The shaft feels it **twice** per turn.

A universal joint shows this clearly. Input at constant speed $\omega_1$, angle $\beta$ between the shafts:

$$ \omega_2=\omega_1\,\frac{\cos\beta}{1-\sin^2\!\beta\,\cos^2\theta} $$

> **Solved example.** $\beta=10°$: the output swings between $\cos10°=0.985$ and $1/\cos10°=1.015$ times the input, that is ±1.5 percent, twice per turn. A second joint, turned the right way, takes the swing out again.

## Belts and ropes: the law of the capstan

A belt around a pulley can hold a much larger pull on one side than on the other. Look at a tiny piece of angle $d\varphi$: the pull presses it on with $S\,d\varphi$, friction allows the pull to grow by $dS=\mu S\,d\varphi$. Adding all pieces up gives

$$ \frac{S_1}{S_2}=e^{\mu\alpha} $$

> **Solved example.** A V-belt carries 40 kW on a 200 mm pulley at 1,480 rpm. Speed $v=\pi\cdot0.2\cdot24.67=15.5$ m/s, useful pull $F=40{,}000/15.5=2.58$ kN. With an effective $\mu=0.5$ and half a turn, $S_1/S_2=e^{0.5\pi}=4.81$. From $S_1-S_2=F$ follows $S_2=2.58/3.81=0.68$ kN and $S_1=3.26$ kN. The shaft and its bearing carry the **sum**, 3.9 kN, much more than the useful pull. A belt that is too tight kills the bearing, one that is too loose slips.

Lifts work the same way: the rope is never fixed to the wheel. If the cabin sits at the bottom and the wheel turns on, the rope slips, and that is wanted.

[lab:sums kind=belt+rope]

## Brakes and clutches

A brake turns movement into heat. The torque of a disc brake with force $F$ on each side at radius $r$ is $M=2\mu F r$. A clutch does the same until both sides run at equal speed; until then, half of the energy becomes heat, however gently you engage it (for a drive that starts from rest at constant input speed).

[lab:sums kind=brake+lift]

## What to watch

| Sign | Likely reason |
|---|---|
| 2× line, high along the shaft | misalignment |
| belt frequency $f_b=\pi d\,n/L$ and harmonics | damaged spot on the belt |
| speed ratio changes slowly | slip, stretched belt |
| rubber dust below the coupling | elements at their end |
| rope slip per ride grows | worn grooves, oil on the rope |

> **Solved example.** Belt length 1.6 m on the pulley above: $f_b=15.5/1.6=9.7$ Hz. This is below the shaft speed of 24.7 Hz, and a line there is almost always the belt.
