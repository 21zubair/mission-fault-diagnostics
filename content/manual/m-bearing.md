# Rolling bearings

Balls or rollers separate a turning ring from a standing one. Nothing slides, or almost nothing. The price is a contact as small as a grain of rice that carries hundreds of kilograms.

## Who turns how fast

If nothing slips, the cage runs with the mean of both ring speeds. With ball diameter $d$, pitch diameter $D$, contact angle $\alpha$, number of balls $z$ and shaft speed $n$:

$$ n_c=\frac n2\left(1-\frac dD\cos\alpha\right),\quad f_o=z\,n_c,\quad f_i=z\,(n-n_c) $$

The balls pass a damaged spot of the outer ring $f_o$ times a second, and of the inner ring $f_i$ times.

> **Solved example.** Bearing 6205 has 9 balls of 7.94 mm on a pitch circle of 39.04 mm. At 1,480 rpm ($n=24.67$ Hz): $d/D=0.203$, cage $n_c=9.83$ Hz, outer ring $f_o=88.4$ Hz, inner ring $f_i=133.6$ Hz. Together they always give $z\,n=222$ Hz, a quick check for your own numbers.

## Who carries how much

Only the balls below the shaft carry. The lowest one takes about

$$ Q_{max}\approx\frac{5\,F_r}{z\cos\alpha} $$

> **Solved example.** 2 kN on the 6205: $Q_{max}=5\cdot2000/9=1{,}110$ N on one ball. The contact is a small ellipse, and the pressure in it is above 2,000 MPa, more than steel would bear in a simple pull. It survives because the material around it holds it from all sides. The highest shear lies a tenth of a millimetre **below** the surface, and there the crack starts.

## How long it lives

$$ L_{10}=\left(\frac CP\right)^p\ \text{million turns},\qquad p=3\ \text{for balls},\ \tfrac{10}{3}\ \text{for rollers} $$

$L_{10}$ means: 90 of 100 equal bearings reach it. Twice the load divides the life of a ball bearing by eight.

[lab:sums kind=life+bpfo+dn]

## The film that decides

Between ball and ring a film of oil forms, thinner than one thousandth of a millimetre. Whether it is thick enough is told by $\kappa=\nu/\nu_1$: viscosity of the oil at running temperature divided by the needed one. For 1,000 rpm and more, $\nu_1\approx4500/\sqrt{n\,d_m}$ (in mm²/s, with $d_m$ in mm).

> **Solved example.** $d_m=39$ mm, 1,480 rpm: $\nu_1=4500/\sqrt{57{,}720}=18.7$ mm²/s. An oil with 14 mm²/s at this temperature gives $\kappa=0.75$: the surfaces touch now and then. Above 1 is good, 2 to 4 is very good. Cooler oil or a thicker one solves it.

## The usual way to the end

1. Tiny cracks below the surface: only ultrasound and acoustic emission notice them.
2. The first flake is gone: the bearing rings at its natural frequencies, the **envelope** shows $f_o$ or $f_i$.
3. Several flakes: lines in the normal spectrum, with sidebands at the shaft speed for the inner ring.
4. Rough everywhere: noise in the whole spectrum, warm housing. Replace it now, not on Friday.

See each [bearing type in 3D](#types-bearings) and the [mechanism of the signal](#machines-bearing).
