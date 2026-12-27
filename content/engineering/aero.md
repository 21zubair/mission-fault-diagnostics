# Aerodynamics

A blade is a wing that flies in a circle. What it feels is not the wind, but the wind together with its own speed.

[lab:eng kind=triangle]

## Lift, drag, moment

$$ L=\tfrac12\rho v^2 S\,c_L,\qquad D=\tfrac12\rho v^2 S\,c_D $$

For a thin profile below stall: $c_L\approx2\pi(\alpha-\alpha_0)$ with the angle in radians, that is about 0.11 per degree.

| Angle | What the flow does | What the machine feels |
|---|---|---|
| small | follows the profile | steady lift |
| about 12 to 15° | lets go at the rear | less extra lift, more drag |
| beyond | separated: stall | shaking, noise, load jumps |

> **Solved example.** Blade section at 40 m, 12 rpm, wind 10 m/s, slowed to two thirds. Own speed: $1.257\cdot40=50.3$ m/s. Air comes with $\sqrt{50.3^2+6.67^2}=50.7$ m/s at $\arctan(6.67/50.3)=7.6°$. With a blade angle of 2° the angle of attack is 5.6°: good flow.

## How much can a rotor take?

Betz: at most $16/27=59.3\%$ of the power in the wind. The key number is the **tip speed ratio** $\lambda=\omega R/v$. Three blades work best at about 7 to 8.

## Fast flow

| Mach number | Name | What is new |
|---|---|---|
| below 0.3 | incompressible | air behaves like water |
| 0.3 to 0.8 | subsonic | density changes |
| 0.8 to 1.2 | transonic | shocks appear on blades |
| 1.2 to 5 | supersonic | shocks in front and behind |
| above 5 | hypersonic | heat becomes the problem |

Tips of large fans run at Mach 1.2 to 1.5. A bent blade then makes a shock of its own: a buzz at multiples of the shaft speed.

## When air and structure play together

- **Flutter:** the blade takes energy from the flow in every swing. Without enough damping it breaks within seconds.
- **Buffeting:** the wake of another part shakes it.
- **Limit cycle:** the swing grows, then stays at one size.
- **Rotating stall and surge:** a pocket of bad flow runs around the compressor at about half the shaft speed. If the whole flow reverses, the engine bangs.

## Aerodynamic faults and their signs

| Fault | Sign |
|---|---|
| ice or erosion at the front edge | less power at the same wind |
| one blade with a wrong angle | line at 1P |
| damaged blade tip | whistling once per turn |
| yaw error | loads at 1P in the blades, 3P in the tower |

Next: [let a computer calculate the flow](#engineering-cfd). Live flow around a blade: [flow lab](#physics-flow).
