# 7. Planetary gearboxes

Much torque in little space: wind turbines, helicopters, automatic gearboxes. The price is a signal that is hard to read.

[lab:concept kind=rotating-planetary]

## The idea

A **sun** in the middle, **planets** around it on an arm (the carrier), and a **ring** outside. With a fixed ring:

$$ i=\frac{n_s}{n_c}=1+\frac{z_r}{z_s},\qquad f_m=z_r\,n_c=z_s\,(n_s-n_c) $$

Note the bracket: the arm turns with the sun, so only the **difference** of their speeds counts. $z_s n_s$ would be wrong.

## Why the signal is difficult

- The planets **move past the sensor**. Healthy vibration swells and fades already, and has sidebands.
- Several planets mesh **at the same time**, partly in step, partly against each other. Some lines cancel.
- The way from the sun to the sensor leads through planet and ring. A sun fault arrives weak.

| Damaged part | Hits per second |
|---|---|
| Ring tooth | planets · $n_c$ |
| Sun tooth | planets · $(n_s-n_c)$ |
| Planet tooth, one side | $f_m/z_p$ |

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=rotating-planetary]

## What helps

A record over many turns of the slow arm, order tracking, and features that need no single line, such as entropies and learned features. Compare with the healthy state of the same gearbox.

## Check yourself

[lab:ask kind=rotating-planetary]

Go deeper: [planetary gearbox in 3D](#machines-planetary), [wind turbine](#machines-wind-turbine), [entropy as a feature](#features-entropy).
