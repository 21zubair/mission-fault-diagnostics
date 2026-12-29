# Gear and gearbox types

Gears change speed and torque. How the teeth meet decides how loud, how strong and how vulnerable they are.

[lab:gallery kind=gears]

## Gear types

| Type | Shafts | Contact | Strength | Typical fault |
|---|---|---|---|---|
| Spur | parallel | the full width at once | simple, no axial force, loud | tooth breakage |
| Helical | parallel | runs along a slanted line | quiet, but pushes the shaft sideways | load at one end, pitting |
| Herringbone | parallel | two opposite helices | quiet and strong | uneven sharing between the halves |
| Internal | parallel | inside a ring | compact | cracks through the rim |
| Rack and pinion | turning to straight | line | long travel | wear at the used stretch |
| Straight bevel | crossing | line | changes direction | wrong contact pattern |
| Worm | crossed | sliding | large ratio, can lock itself | wear of the bronze wheel |
| Cycloidal disc | in line | many lobes at once | shock-proof, large ratio | ring pin and bearing wear |

## Mesh frequency and ratio

$$ i=\frac{f_1}{f_2}=\frac{z_2}{z_1},\qquad f_m=z_1f_1=z_2f_2 $$

For a **worm** with $z_1$ starts the mesh frequency is $f_m=z_1f_1$, only one to four times the shaft speed. For a **cycloidal** drive with $N$ ring pins and one lobe less on the disc the ratio is $i=N-1$.

The same two teeth meet again only after $\operatorname{lcm}(z_1,z_2)$ tooth contacts. This gives a very low tone, the **hunting tooth frequency**:

$$ f_{ht}=\frac{f_m}{\operatorname{lcm}(z_1,z_2)}=\frac{f_m\,\gcd(z_1,z_2)}{z_1z_2} $$

It appears when a tooth on each gear is damaged. **Example.** $z_1=20$, $z_2=63$, $f_m=500$ Hz: $f_{ht}=500/1260=0.40$ Hz.

## Gearbox types

| Gearbox | Ratio per stage | Where | What makes diagnosis hard |
|---|---|---|---|
| Parallel shaft | 1 to 6 | industry, cars, trains | several mesh tones at once |
| [Planetary](#anatomy-planetary) | 3 to 10 | wind turbines, helicopters, hub drives | moving planets, sidebands even when healthy |
| Bevel | 1 to 5 | ships, helicopters, tools | axial vibration, alignment |
| Worm | 5 to 100 | lifts, conveyors | sliding: few impacts, much heat |
| Cycloidal and RV | 30 to 200 | robot joints | very high ratio, slow output, short movements |
| Harmonic (strain wave) | 30 to 320 | robots, satellites, rovers | flexible gear cracks by fatigue |
| Automatic and dual clutch | changing | cars | gear changes, many states |
| Wind turbine gearbox | about 100 in 3 stages | wind | changing load, slow first stage |

The ranges are typical textbook values. Your data sheet decides.

## Fault indicators made for gears

After averaging the signal over many shaft turns you get $\bar x$. Remove the regular mesh tones and their first sidebands, and the **difference signal** $d$ remains.

| Indicator | Formula | Reacts to |
|---|---|---|
| FM0 | $\dfrac{\text{peak to peak}(\bar x)}{\sum_h A(hf_m)}$ | heavy wear, breakage |
| FM4 | $\operatorname{kurt}(d)$ | one or two damaged teeth |
| Sideband ratio | $\dfrac{\sum_k A(f_m\pm kf_r)}{A(f_m)}$ | cracks, eccentricity |

A review for helicopter gearboxes is [Samuel and Pines 2005](https://doi.org/10.1016/j.jsv.2004.02.058); for planetary gearboxes see [Lei et al. 2014](https://doi.org/10.1016/j.measurement.2013.11.012).

How a gear is made, step by step: [life of a gearbox](#make-gearbox).
