# Gear pairs

Gears talk at the mesh frequency. A healthy pair hums one steady tone; a damaged tooth changes that tone once per turn. The spectrum shows it as sidebands.

[lab:gear]

[See this gear pair in 3D](3d/#gears) and take it apart with your hands.

## The mesh frequency

A pinion with $z_1$ teeth at $f_1$ turns per second drives a wheel with $z_2$ teeth:

$$f_m = z_1 f_1 = z_2 f_2$$

The stiffness of the contact changes as the load moves from one tooth pair to the next. That small, regular change is what makes the tone and its harmonics $2f_m, 3f_m, \dots$

## Reading the sidebands

Anything that happens once per turn of a shaft changes the tone in strength (amplitude modulation) and in timing (phase modulation). Both create lines at

$$f_m \pm k f_1 \quad \text{or} \quad f_m \pm k f_2, \qquad k = 1, 2, 3, \dots$$

The **spacing** tells you which shaft is guilty. The **shape** tells you what kind of fault it is.

| Fault | In the time signal | In the spectrum |
|---|---|---|
| Even wear | shape of every mesh cycle changes | harmonics of mesh grow, often 2× before 1× |
| Off-centre or bent shaft | slow swing once per turn | one or two strong sidebands near mesh |
| Tooth root crack | short bend of the tone once per turn | many low sidebands over a wide range |
| Broken tooth | one hard knock per turn | wide sidebands plus excited resonances |
| Pitting, scuffing | growing roughness | raised floor, mesh harmonics grow |

## Two methods made for gears

**Time synchronous averaging** cuts the signal into full turns of one gear and averages them. Everything not locked to that gear fades with the number of averages. After a few hundred turns you can see each tooth. It needs a speed signal or [order tracking](#signals-order-tracking).

**The difference signal** is what remains when you remove the mesh tones and their nearest sidebands from that average. Its kurtosis is the classic indicator FM4: near 3 for a healthy gear, higher when one or two teeth misbehave.

> **Hunting tooth.** Designers choose tooth numbers without a common factor, such as 20 and 41, so every pair of teeth meets before any pair meets twice. The wear spreads evenly.

> **See it in 3D.** [Take this component apart](#anatomy-gears) and look at each fault up close.
