# Oil films and seals

In a journal bearing the shaft swims. It turns, drags oil into the narrowing gap below itself, and the pressure lifts tonnes of steel by the width of a hair.

## Why the oil can carry

For a thin film of thickness $h$ between a moving and a standing surface, the Reynolds equation holds:

$$ \frac{\partial}{\partial x}\!\left(\frac{h^3}{\mu}\frac{\partial p}{\partial x}\right)+\frac{\partial}{\partial z}\!\left(\frac{h^3}{\mu}\frac{\partial p}{\partial z}\right)=6U\frac{\partial h}{\partial x}+12\frac{\partial h}{\partial t} $$

The right side holds the two ways to make pressure: a **wedge** ($\partial h/\partial x$), when the gap gets narrower in the direction of movement, and **squeezing** ($\partial h/\partial t$), when the gap closes. Parallel surfaces without squeezing carry nothing.

The Sommerfeld number says how well a bearing swims:

$$ S=\frac{\mu\,n}{\bar p}\left(\frac Rc\right)^2 $$

Large $S$ (fast, thick oil, little load): the shaft sits in the middle, friction is high and it may start to whirl. Small $S$: it sits deep and close to the metal.

[lab:sums kind=film]

## Where the oil whirl comes from

Oil at the shaft moves with the speed $U$, at the wall it stands: on average it moves with **half** the speed. If the shaft is pushed aside by $e$, more oil flows into the narrow side ($U(c+e)/2$) than can leave it ($U(c-e)/2$). The difference $U e$ must go somewhere, so it pushes the shaft around. The volume swept by a shaft circling with $\omega_w$ is $2R\,\omega_w e$. Set them equal:

$$ R\,\omega\,e=2R\,\omega_w\,e\quad\Rightarrow\quad\omega_w=\frac\omega2 $$

Leaks at the ends make it a little less, 0.43 to 0.48 of the speed. When this frequency meets the first critical speed, that is from about twice the critical speed on, the whirl locks there and becomes strong: oil **whip**. Cures: more load per area, thinner oil, or tilting pads.

## Seals

A mechanical seal is a journal bearing turned by 90 degrees: two flat rings, a film of about a thousandth of a millimetre. The leak through a flat gap is

$$ Q=\frac{\pi d\,h^3\,\Delta p}{12\,\mu\,b} $$

> **Solved example.** Ring 50 mm, face 4 mm wide, water, 5 bar, gap 1 µm: $Q=\pi\cdot0.05\cdot10^{-18}\cdot5\cdot10^5/(12\cdot10^{-3}\cdot0.004)=1.6\cdot10^{-9}$ m³/s, about 6 ml per hour: it evaporates before you see it. With a gap of 2 µm it is **eight** times as much, 47 ml per hour, and a drop falls every few seconds. The power of three makes seals so sensitive.

## What to watch

| Sign | Likely reason |
|---|---|
| line at 0.43 to 0.48× | oil whirl |
| line stays at one frequency while the speed rises | oil whip: slow down |
| shaft position in the gap changes | wear, other load, other alignment |
| metal temperature rises, oil is cool | film too thin at one place |
| ½×, ⅓× and many lines | rubbing |

More: [flow physics](#physics-flow), [rotor signals](#machines-rotor).
