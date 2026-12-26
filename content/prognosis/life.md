# How long does a fault take?

Two calculations answer most questions: the rated life of a healthy bearing, and the growth of a crack.

## Bearing life

[lab:life]

The basic rating life was derived by Lundberg and Palmgren and is used in the standard ISO 281:

$$ L_{10}=\left(\frac CP\right)^p\ \text{million turns},\qquad L_{10h}=\frac{10^6}{60\,n}L_{10} $$

$C$ is the dynamic load rating from the catalogue, $P$ the equivalent load, and $p=3$ for balls or $10/3$ for rollers. With load across and along the shaft, $P=XF_r+YF_a$, with $X$ and $Y$ from the catalogue.

**L10 means:** nine of ten bearings last longer. The life of a single bearing scatters widely. With a Weibull shape of 1.5 the rest follows:

$$ L_R=L_{10}\left(\frac{\ln(1/R)}{\ln(1/0.9)}\right)^{1/1.5} $$

So half of the bearings live longer than about 3.5 × L10, and 99 % live longer than 0.21 × L10. The modified life $L_{nm}=a_1a_{ISO}L_{10}$ adds reliability, lubrication and dirt.

**Example.** $C=60$ kN, $P=6$ kN, 1,500 rpm, ball bearing: $L_{10}=10^3$ million turns, which is 11,111 hours or 463 days of running.

**Changing load.** With load $P_i$ for a share $q_i$ of all turns: $P_m=\bigl(\sum_iq_iP_i^p\bigr)^{1/p}$. A short time at high load counts strongly.

## Crack growth

[lab:crackgrowth]

[Paris and Erdogan 1963](https://doi.org/10.1115/1.3656900) found that the growth per load cycle follows a power law:

$$ \frac{da}{dN}=C(\Delta K)^m,\qquad \Delta K=Y\,\Delta\sigma\sqrt{\pi a} $$

For constant $Y$ and $m\ne2$ you can integrate it from the length $a_0$ found today to the critical length $a_c$:

$$ N_f=\frac{a_c^{\,1-m/2}-a_0^{\,1-m/2}}{(1-m/2)\,C\,(Y\Delta\sigma\sqrt\pi)^m} $$

For steel $m$ is about 3. The law holds in the middle range only: below a threshold $\Delta K_{th}$ a crack does not grow, and near the toughness $K_{Ic}$ it runs away.

**What this teaches:** find the crack early. Halving $a_0$ from 1 to 0.5 mm adds more time than doubling the critical length.

## Orders of magnitude

| Fault | From the first sign to failure |
|---|---|
| Spall in a bearing, steady load | weeks to months |
| Tooth root crack | days to months |
| Pitting on gear teeth | months |
| Scuffing, smearing, loss of oil | seconds to hours |
| Winding short circuit | seconds to minutes |
| Blade crack at resonance | minutes to hours |
| Weakening magnets by heat | minutes |

General engineering experience, not a guarantee. More in [why and when faults start](#types-causes).
