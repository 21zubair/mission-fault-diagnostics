# 20. Pumps and fans

Water and air carry energy. A wheel with blades gives it to them. Some faults here are no faults of the machine at all, but of the place where it works.

[lab:concept kind=course-pump]

## The idea

The wheel turns the water and throws it outwards. The power that the pump needs is

$$ P=\frac{\rho\,g\,Q\,H}{\eta} $$

with the flow $Q$, the height $H$ and the efficiency $\eta$. If only the speed changes, three simple rules hold, the **affinity laws**:

$$ Q\sim n,\qquad H\sim n^2,\qquad P\sim n^3 $$

Our fan at 80% speed moves 80% of the air but needs only 51% of the power. This is the reason for frequency converters.

## Faults that only fluid machines have

| Fault | What happens | What you see and hear |
|---|---|---|
| Cavitation | where the pressure falls below the vapour pressure, water boils cold; the bubbles collapse and knock out metal | sounds like gravel; broad noise |
| Blade passing | each blade pushes at the outlet | $f_b=z\,n/60$, on our fan 64.3 Hz |
| Working beside the best point | the flow tears off, the shaft is bent | 1×, noise, seals and bearings die early |
| Surge in a compressor | the flow turns back several times a second | the whole pipe shakes: stop at once |
| Worn wheel | water runs back inside | less pressure at the same flow |

## The pipe belongs to the pump

Friction takes pressure away along the pipe: $\Delta p=\lambda\,\frac{L}{d}\,\tfrac12\rho v^2$. For the same flow the loss falls with the **fifth power** of the diameter. In a pipe that is 20% wider the friction costs only 40% of the pump power that it cost before, year after year. A clogged filter or a half-closed valve before the pump lowers the pressure there, and cavitation follows. So "the pump is defective" often means "the filter is dirty".

## Worked examples

[lab:solved kind=course-pump]

## In practice

Two pressure gauges and a flow meter are the cheapest monitoring there is. Draw today's point into the curve of the maker. **Point on the curve, but far from the best point:** the plant is wrong. **Point below the curve:** the pump is worn.

## What research works on

[lab:newest kind=pump]

## Check yourself

[lab:ask kind=course-pump]

Go deeper: [cavitation, solved](#physics-flow), [pump and its parts in 3D](#anatomy-tree), [flow around a blade, calculated live](#physics-flow).
