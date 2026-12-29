# Submarine: rings of steel against the sea

Research boats, rescue boats, tourist boats and naval boats share one problem: the sea wants to come in. This chapter stays at the level of a museum. It is about building, floating, pressure and machines, not about weapons or tactics.

[lab:schem kind=submarine]

## What it must do

Ten metres of water press as much as the whole air above us. At 200 m it is 20 bar on every point of the hull. At the same time the boat must be able to weigh exactly as much as the water it pushes away, no more and no less.

## The hull

[lab:fig kind=make-sub-hull]

The steel must be strong, but above all tough, also in cold water and next to a weld. Every weld of the pressure hull is looked through with X-rays or ultrasound over its full length. The seams are welded warm, slowly, in many layers, or hydrogen makes them crack a day later.

**Round means strong.** If a ring is out of round by only half of one per cent, it can lose a good part of its strength against buckling. So the roundness is measured after each welding step.

## Machines and rooms

[lab:fig kind=make-sub-build]

Whole rooms are finished outside, on frames that stand on rubber, and pushed into the open ring sections. This is faster, and all pipes are reached. The rubber keeps the shaking of the machines away from the hull. For diagnosis this means: a sensor on the hull hears little, so it must sit on the machine.

## Launch and trials

[lab:fig kind=make-sub-trial]

1. Slowly flooding the dock. Is every valve closed? Is it dry inside?
2. Weigh the boat in the water and move lead until it lies straight.
3. First dive in shallow water, with a ship above.
4. Deeper in steps. At each step all rooms are searched for drops, and strain gauges on the frames are compared with the calculation.
5. Machines, steering, blowing the tanks empty.

## How it works: floating

$$ F_{up}=\varrho\,g\,V,\qquad \text{dive when }\ m\,g>\varrho\,g\,V $$

To dive, the ballast tanks are opened at the top. Air goes out, water comes in from below. To come up, air from bottles pushes the water out.

> **Worked example.** Hull of 3 m radius and 50 m length: $V=\pi\cdot3^2\cdot50=1{,}414$ m³, in sea water 1,449 t. If the water is a little less salty, 1,015 instead of 1,025 kg/m³, the same volume carries 14 t less. The boat would sink, until water is pumped out of the trim tanks.

## How it works: pressure

$$ \sigma=\frac{p\,r}{t},\qquad p=\varrho\,g\,h $$

> **Worked example.** 200 m: $p=1{,}025\cdot9.81\cdot200=2.01$ MPa. Wall 25 mm, radius 3 m: $\sigma=\frac{2.01\cdot3}{0.025}=241$ MPa. The steel holds more than twice as much.

But a thin tube does not wait for the steel to give way. It folds, like a can under your foot. For a tube between two frames with the distance $l$ a well-known rule for elastic buckling is:

$$ p_c\approx\frac{2.42\,E}{(1-\nu^2)^{3/4}}\cdot\frac{(t/2r)^{5/2}}{l/2r-0.45\sqrt{t/2r}} $$

> **Worked example.** Frames every 0.6 m: folds only at a depth of 840 m, by calculation. Frames every 3 m: already at 127 m. The same steel, the same wall. **Frames make the difference.** Real limits are lower, because no hull is perfectly round.

[lab:mkcalc kind=submarine]

## Which step makes which fault?

| Step | Flaw | In service | Found by |
|---|---|---|---|
| Rolling the ring | not round | buckles earlier | measuring, strain |
| Welding | crack from hydrogen | leak, grows with every dive | ultrasound a day later and at each overhaul |
| Casting of valves | pores | leak at depth | pressure test |
| Soldered or welded pipes | poor joint | water spray under high pressure | pressure test, ultrasound |
| Shaft seal | worn | drops, then more | counting drops, temperature |
| Battery | weak cell | heat, hydrogen | voltage of each cell, gas sensor |
| Motor, pumps | bearing | tone at a fixed line | vibration at the machine |
| Sea water | rust under paint, zinc used up | thin wall | thickness by ultrasound |

Each dive is a load cycle like a flight. A boat that dives three times a day for 25 years reaches about 27,000. So cracks at welds are followed with the same equation as in the [aircraft chapter](#make-aircraft).

## Watching, ending

Vibration is measured at fixed points and compared with the first year: a machine that gets louder is a machine that wears. Air is also a signal: hydrogen, carbon dioxide and smoke sensors stand in each room. More: [ship machines](#types-motors), [all machines at sea](#world-all).

At the end fuel, oils, batteries and electronics are taken out and the hull is cut into rings again. Some become museums: a good place to touch frames and welds.

## Problems

[lab:probs kind=submarine]

**Read more:** [structure of a submarine, Marine Insight](https://www.marineinsight.com/naval-architecture/submarine-design-structure-of-a-submarine).
