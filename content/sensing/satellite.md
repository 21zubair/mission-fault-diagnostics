# From space and from the air

A satellite cannot hear a bearing. But machines stand on ground, dams hold back lakes, and towers stand on foundations. All of that can move, by millimetres in a year, and radar from 700 km sees it.

**See it live:** [Live Earth](earth/) shows ships, satellites, aircraft and 375,000 wind turbines that a neural network found in satellite pictures.

## InSAR: two pictures, one difference

The satellite passes again after some days on nearly the same path. For every point it compares the **phase** of the echo. If the ground has moved by $d$ along the line of sight:

$$ \Delta\varphi=\frac{4\pi}{\lambda}\,d $$

[lab:remote kind=insar]

One ring of colour is half a wavelength. For the C band ($\lambda=55.5$ mm) that is 27.7 mm.

> **Solved example.** The ground above a mine sinks by 45 mm. The radar looks from the side and sees about 80 percent of it, 36 mm. That gives $36/27.7=1.3$ rings. With many pictures over years, and points that always reflect well (roofs, rocks, masts), the uncertainty comes down to about a millimetre a year.

The phase gives only the part of a turn, never the number of turns. They are counted from point to point. This fails when the slope is too steep, or when grass, snow and moist air change the phase.

## What it is good for

| Object | What can be seen |
|---|---|
| Dam of a hydropower plant | bending with the water level, creeping |
| Wind park on soft ground | towers that sink or lean |
| Pipelines, railway lines | sliding slopes |
| Tanks, halls, cement plants | sinking foundations, which later become **misalignment** of machines |

On the ground, a radar on a rail does the same with one dam or slope every few minutes.

## Drones

A drone looks at a blade from 10 m. How fine does it see? With focal length $f$, pixel size $p$ and distance $a$, one pixel covers $a\,p/f$.

> **Solved example.** $a=10$ m, $p=3.3$ µm, $f=50$ mm: $10\cdot3.3\cdot10^{-6}/0.05=0.66$ mm. A crack must be about three pixels wide to be found safely, 2 mm. Finer cracks need a shorter distance or a longer lens. While flying at 1 m/s, the picture smears by one pixel in 0.66 ms, so the exposure must be shorter than that.

Thermal cameras on drones find warm cells in solar parks and water inside blades, best shortly after sunset, when dry and wet parts cool at different speeds.

Rules for flying, distances and people on the ground differ from country to country. Check them first.
