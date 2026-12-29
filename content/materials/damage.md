# How materials fail

A broken part tells its story on its surface. Eight ways to fail, and how you find them in time.

[lab:fig kind=materials-damage]

| Damage | What happens inside | Where | Found by |
|---|---|---|---|
| **Fatigue** | a crack grows a little with every load cycle | shafts, blades, gears | vibration, ultrasound, dye |
| **Rolling contact fatigue** | a crack starts below the surface and lifts off a flake | bearings, gear flanks | envelope, particles in oil |
| **Creep** | hot metal slowly gets longer under load | turbine blades, steam pipes | length measurement, clearance |
| **Corrosion** | metal turns into rust; pits become notches | hulls, standing bearings | eye, thickness |
| **Stress corrosion** | load and a chemical together open a crack | stainless steel, aluminium | dye, ultrasound |
| **Wear** | surfaces rub without a film between them | seals, cages, clutches | temperature, particles |
| **Cavitation** | collapsing bubbles hammer pits | pumps, propellers | high-frequency noise |
| **Hydrogen damage** | tiny atoms enter and make steel brittle | bolts, bearings | hard to see before; oil and grease analysis |

## Three terms that decide

**Endurance limit.** Many steels last for ever below a certain stress. Aluminium has no such limit: every flight counts.

**Critical crack length.** A crack grows slowly until the stress at its tip reaches the toughness $K_{Ic}$ of the material:

$$ K=Y\sigma\sqrt{\pi a}\quad\Rightarrow\quad a_c=\frac1\pi\left(\frac{K_{Ic}}{Y\sigma}\right)^2 $$

> **Solved example.** Ti-6Al-4V with $K_{Ic}=55$ MPa√m, stress 400 MPa, $Y=1.12$ for a crack at the edge. $a_c=\frac1\pi\left(\frac{55}{1.12\cdot400}\right)^2=\frac{0.0151}{3.14}=0.0048$ m. A crack of 4.8 mm is enough. The inspection must find it at a small fraction of this length.

**Glass transition.** Plastics and epoxy turn soft above a certain temperature. A wind turbine blade stays white because a dark one would get too warm in the sun.

## Read the broken surface

- **Beach marks**, like rings on sand: fatigue. The rings lead back to the start of the crack.
- **Rough, torn, with a rim at 45°**: overload of a tough material.
- **Bright and grainy, flat**: brittle fracture.

See the shapes in 3D: [bearing](#anatomy-bearing), [gears](#anatomy-gears), [turbine blades](#anatomy-blade). Real cases: [accidents](#world-cases).
