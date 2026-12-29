# 17. Planetary gearboxes

Much torque in little space: wind turbines, helicopters, automatic gearboxes. The price is a signal that is hard to read.

[lab:concept kind=course-planetary]

## The idea

A **sun** in the middle, **planets** around it on an arm (the carrier), and a **ring** outside. The load is shared by three or more planets, so the box can be small. With a fixed ring:

$$ i=\frac{n_s}{n_c}=1+\frac{z_r}{z_s},\qquad f_m=z_r\,n_c=z_s\,(n_s-n_c) $$

Note the bracket: the arm turns with the sun, so only the **difference** of their speeds counts. $z_s n_s$ would be wrong, and it is the most frequent mistake in reports about these gearboxes.

## Why the signal is difficult

- The planets **move past the sensor**. Healthy vibration swells and fades already, and has sidebands without any fault.
- Several planets mesh **at the same time**, partly in step, partly against each other. Some lines cancel, others appear where nobody expects them.
- The way from the sun to the sensor leads through planet and ring. A sun fault arrives weak.

| Damaged part | Hits per second |
|---|---|
| Ring tooth | planets · $n_c$ |
| Sun tooth | planets · $(n_s-n_c)$ |
| Planet tooth, one side | $f_m/z_p$ |

## An example you can follow

Take a stage with 21 teeth on the sun, 99 on the ring and three planets of 39 teeth, whose arm turns at 15 rpm, as in a wind turbine. Then $i=1+99/21=5.71$ and the sun turns at 85.7 rpm. The mesh lies at $99\cdot15/60=24.75$ Hz. A bad ring tooth is hit $3\cdot0.25=0.75$ times a second. So **one minute of recording holds only 45 hits**, and for a wind turbine a record of ten seconds is useless.

## Try it

[lab:planetary]

## Worked example

[lab:solved kind=course-planetary]

## What helps

1. A record over many turns of the slow arm.
2. Order tracking, because the speed is never steady.
3. Comparison with the healthy state of the *same* gearbox.
4. Features that need no single line, such as entropies and learned features.
5. Oil: grains of steel from a planet bearing arrive in the filter before the vibration is clear.

## What research works on

[lab:newest kind=planet]

## Check yourself

[lab:ask kind=course-planetary]

Go deeper: [planetary gearbox in 3D](#machines-planetary), [wind turbine](#machines-wind-turbine), [entropy as a feature](#features-entropy).
