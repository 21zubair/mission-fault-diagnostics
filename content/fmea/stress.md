# Stress in every part

Why does a tooth break at its root and a bearing below its surface? Programs such as Ansys cut a part into thousands of small elements and calculate the stress in each. This page does the same on a small scale, in your browser, for all 28 parts.

[lab:stresslab]

## Diagnosis and prognosis from one picture

- **Diagnosis:** the red place says where the crack will start, so where to look, where to put the sensor and which way the sound must travel.
- **Prognosis:** the stress gives the number of load changes to the first crack, the toughness gives the length at which it breaks, and the law of Paris the time between. Set a crack of 1 mm and look how much life is left.

## Eleven models for 28 parts

| Model | Parts | Method |
|---|---|---|
| Bending of a tooth | spur, planetary, bevel, worm gears | plane elements |
| Pull beside a hole | bolts, chain plates, blade roots | plane elements |
| Step in a shaft | shafts, cranks, spindles, axles | plane elements |
| Hub on a shaft | couplings, inner rings, gears | plane elements, exact formula beside it |
| Spinning disc | turbines, compressors, impellers, flywheels | exact formula |
| Blade as a beam | wind, fan, propeller, turbine blades | beam elements with natural frequencies |
| Two bodies touch | bearings, wheels, cams, screws | formula of Hertz |
| Oil film | journal bearings, seals | equation of Reynolds |
| Heat of a stop | brakes, seals | heat equation |
| Pull in a belt | belts | formula of Euler and Eytelwein |
| Pull of a magnet | motors, magnetic bearings | formula of the air gap |

## The formulas behind it

$$K\,u=F,\qquad \sigma=D\,B\,u,\qquad \sigma_v=\sqrt{\sigma_x^2-\sigma_x\sigma_y+\sigma_y^2+3\tau^2}$$

$$K_I=Y\sigma\sqrt{\pi a},\qquad a_c=\frac1\pi\left(\frac{K_{Ic}}{Y\sigma}\right)^2,\qquad N=\int_{a_0}^{a_c}\frac{da}{C(\Delta K)^m}$$

## How far can you trust it?

We compared the program with textbook cases: a hole in a wide plate (3.03 instead of 3.00), a thick ring (1 percent), a beam with its frequencies (below 0.1 percent), the contact of two cylinders, and a tooth against the old formula of Lewis with its factor for the fillet (within 10 percent). It is still a **teaching calculation**:

- simple flat shapes, one load, elastic material, round values for typical materials;
- life numbers are rough and can be wrong by a factor of ten;
- no assembly, no real geometry, no safety rules.

It is not the program Ansys and replaces no engineer's proof. For real parts use a tested program and the rules for your machine. Free ones to learn with: CalculiX, Code_Aster, FEniCS.
