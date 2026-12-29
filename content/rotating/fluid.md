# 9. Pumps, fans, turbines

Water and air carry energy. A wheel with blades gives it to them or takes it from them.

[lab:concept kind=rotating-fluid]

## The idea

The wheel turns the water and throws it outwards. The power that the pump needs is

$$ P=\frac{\rho\,g\,Q\,H}{\eta} $$

with the flow $Q$, the height $H$ and the efficiency $\eta$. If only the speed changes, three simple rules hold, the **affinity laws**:

$$ Q\sim n,\qquad H\sim n^2,\qquad P\sim n^3 $$

## Faults that only fluid machines have

- **Cavitation.** Where the pressure falls below the vapour pressure, water boils cold. The bubbles collapse at the blade and knock out metal. It sounds like gravel, and the spectrum shows broad noise.
- **Blade passing.** Each blade that passes the outlet gives a push: $f_b=z\,n/60$. It grows when the gap is wrong or the pump runs far from its best point.
- **Surge.** In a compressor the flow may turn back, several times a second. This destroys a machine within minutes.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=rotating-fluid]

## Where should a pump run?

Near its **best efficiency point**. Far to the left or right the flow tears off, the shaft is bent, seals and bearings die early. Many "bad pumps" are good pumps at the wrong place.

## Check yourself

[lab:ask kind=rotating-fluid]

Go deeper: [cavitation, solved](#physics-flow), [pump and its parts in 3D](#anatomy-tree).
