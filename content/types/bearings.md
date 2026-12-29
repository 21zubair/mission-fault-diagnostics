# Bearing types

Every bearing does the same job: let a shaft turn and carry its load. The shape of the rolling element decides how much load, in which direction, and how the bearing fails.

[lab:gallery kind=bearings]

## How to choose

| Type | Radial load | Axial load | Speed | Tilts? | Typical place |
|---|---|---|---|---|---|
| Deep groove ball | medium | small, both ways | very high | hardly | motors, pumps, drones |
| Angular contact ball | medium | high, one way | very high | no | spindles, compressors, jet engines |
| Self-aligning ball | low | low | high | yes | long, bending shafts |
| Cylindrical roller | high | almost none | high | no | gearboxes, traction motors |
| Tapered roller | high | high, one way | medium | no | wheel hubs, axles, gearboxes |
| Spherical roller | very high | medium | medium | yes | wind turbine main shafts, crushers |
| Needle roller | high in little space | none | medium | no | planet gears, connecting rods |
| Thrust ball | none | high | low | no | vertical shafts, valves |
| Plain journal | very high with oil | none | very high | a little | turbines, ship shafts, engines |

## The frequencies are the same for all rolling types

$$ f_{BPFO}=\frac n2 f_r(1-\gamma),\quad f_{BPFI}=\frac n2 f_r(1+\gamma),\quad \gamma=\frac dD\cos\phi $$

Only $n$, $d$, $D$ and the contact angle $\phi$ change. For a thrust bearing $\phi=90°$, so $\gamma=0$, and both washers have the same frequency, $n f_r/2$. A **plain bearing** has no rolling elements and none of these lines. Watch it with displacement probes, oil temperature and the 0.4 to 0.5× line of [oil whirl](#machines-rotor).

## Which type suffers from what

| Type | Weak point | Look for |
|---|---|---|
| Ball bearings | point contact: high pressure | spalls, brinelling by shock |
| Cylindrical roller | roller ends and light load | smearing, edge loading |
| Tapered roller | rib contact, wrong preload | scuffed rib, heat |
| Spherical roller | sliding in the contact, slow speed | micropitting, surface distress |
| Needle roller | thin film, tilting | wear, planet bore spalls |
| Plain journal | needs oil at every start | wiping, fatigue of the soft layer, whirl |

[See each fault in 3D](#anatomy-bearing), read [why and when they start](#types-causes), and [calculate the life](#prognosis-life).

How a bearing is made, step by step: [life of a bearing](#make-bearing).
