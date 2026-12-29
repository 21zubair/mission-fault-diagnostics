# Jet engine: a blade grown from one crystal

In a jet engine the gas is hotter than the melting point of the blades that stand in it. That this works for 20,000 hours is the work of casting, cooling and coating.

[lab:schem kind=jet]

## What it must do

Suck in air, squeeze it, burn fuel in it, and throw it out faster. A modern engine moves ten parts of cold air around the core for each part through it. Slow and much is thriftier than fast and little.

## The turbine blade

[lab:fig kind=make-blade-cast]

The mould is pulled slowly out of the furnace, a few millimetres a minute. The metal becomes solid from below. A narrow curl at the foot, the **pig tail**, lets only one crystal pass. It then grows through the whole blade. Without borders between crystals the hot blade does not creep apart.

[lab:fig kind=make-blade-finish]

> **Worked example: the pull.** A blade of 0.3 kg, 0.35 m from the axis, 14,500 rpm. $\omega=1{,}518$ 1/s. $F=m\,\omega^2 r=0.3\cdot1{,}518^2\cdot0.35=242$ kN. A blade that fits into a hand pulls at its foot like 25 tonnes.

## Fan blade, disks, combustor

[lab:fig kind=make-engine-disk]

A blade that breaks is caught by the casing. A **disk** that bursts is not: its pieces go through everything. So a disk has a life in flights that is fixed by calculation, and it is thrown away at this number even if it looks new. The powder for it is sieved so finely that a grain of dirt can only be very small.

## Assembly and test

[lab:fig kind=make-engine-build]

Blades are weighed one by one, and heavy ones are placed opposite each other. The rest is balanced by grinding or by small weights. A rotor of 100 kg is brought to a few gram-centimetres.

## First run

1. Turn it without fuel, look for leaks and rubbing.
2. Light it, idle, then climb in steps to full thrust.
3. Measure thrust, fuel, temperatures, vibration of both shafts.
4. Compare with the limits. Look inside with a camera on a thin tube.
5. Pack it with dry air for the way to the aircraft.

Before the type is allowed at all, a test engine must swallow birds, ice and water, and one fan blade is blown off at full speed. The casing must hold.

## How it works

$$ F=\dot m\,(v_{out}-v_0),\qquad \eta_{prop}=\frac{2}{1+v_{out}/v_0} $$

> **Worked example.** 200 kg of air a second, flight speed 230 m/s, jet 310 m/s: $F=200\cdot80=16$ kN. Useful share: $\frac{2}{1+310/230}=85$ %. To get the same push with a tenth of the air, the jet must be 1,030 m/s fast, and only 37 % would be useful.

**Two shafts, two families of lines.** With 4,800 rpm for the slow and 14,500 rpm for the fast shaft you look at 80 Hz and 242 Hz. A fan of 24 blades sings at 1,920 Hz.

## Which step makes which fault?

| Step | Flaw | In service | Found by |
|---|---|---|---|
| Casting | second crystal, pore | crack from heat and pull | X-ray, camera |
| Drilling | closed cooling hole | burnt spot | flow test, camera |
| Coating | poor bond | ceramic flakes off | camera, gas temperature |
| Disk | dirt in the metal | hidden crack | spin test, eddy current |
| Balancing | weight lost | vibration once per turn | shaft vibration |
| Bearings | particle in the oil | spall | chip detector, envelope |
| Operation | sand, volcanic ash | melted glass on blades | gas temperature |
| Operation | bird, stone | bent blade | vibration, camera |

## Watching, ending

The most honest number is the **temperature margin**: how far is the gas temperature at take-off from its limit? It shrinks with each flight. Washing the compressor gives a little back, an overhaul most of it. More: [turbine blade in 3D](#anatomy-blade), [propulsion](#subjects-propulsion), [engine data to train with](#datasets-catalogue).

Blades contain rhenium and other rare metals, so they are always recycled.

## Problems

[lab:probs kind=engine]

**Read more:** [review of single-crystal blades](https://doi.org/10.1007/s11465-018-0475-0).
