# Seeing without touching

A sensor on the machine is best. But sometimes the part turns, glows, carries high voltage, stands in the sea or flies. Then you look from outside.

[lab:fig kind=sensing-map]

| Method | Measures | Distance | Finest | Finds | Blind for |
|---|---|---|---|---|---|
| [Laser vibrometer](#sensing-laser) | speed of a point | 0.1 to 300 m | nanometres | bearings, gears, modes | fog, dirt, moving targets |
| [Radar](#radar-vibration) | movement | 1 to 1,000 m | below a micrometre to 0.1 mm | unbalance, slow swinging, blades | early bearing faults |
| [Thermal camera](#sensing-heat) | heat radiation | 0.3 m to km | 0.05 K | friction, contacts, blocked cooling | shiny metal, quick changes |
| [Video](#sensing-video) | movement of a whole picture | any | 0.01 pixel | looseness, frames, pipes | smooth surfaces, darkness |
| [Acoustic camera](#sensing-sound) | sound and its direction | 0.3 to 50 m | 1 dB | leaks, fans, sparks | loud echoing halls |
| [Satellite radar](#sensing-satellite) | movement of the ground | 700 km | millimetres | dams, foundations, slopes | everything that turns |
| Drone with camera | pictures | 5 to 20 m | below 1 mm | cracks, erosion, lightning marks | what lies inside |

## Three questions before you choose

1. **How fast is the thing you look for?** A bearing needs thousands of values a second. A sinking foundation needs one a month.
2. **How large is it?** Movement gets smaller with the square of the frequency: $x=a/\omega^2$. At 10 Hz, 1 g is 2.5 mm; at 10 kHz it is 2.5 nm.
3. **What stands between?** Steam, plastic, dust, rain, other machines.

> **Solved example.** A cooling tower fan turns with 100 rpm. Its shaft is hidden, the blades are plastic, and there is steam. A laser fails in the steam, a camera sees nothing, an accelerometer on the housing would have to survive in water. Radar at 24 GHz passes through steam and plastic. The blade frequency is $4\cdot100/60=6.7$ Hz, and at this frequency an unbalance easily moves the frame by tenths of a millimetre: the radar needs only a hundredth of that.

## Remote is not automatic

Each method here gives a **number at a distance**. It becomes a diagnosis only with the usual steps: baseline, correction for load and weather, comparison, and a person who may say "stop". How the numbers travel is told in [remote diagnosis](#remote-chain).
