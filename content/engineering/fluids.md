# Fluid mechanics

Water and air drive half of all machines, and they also shake, eat and block them. Three ideas explain most of it: what flows in must flow out, speed costs pressure, and friction makes swirls.

[lab:eng kind=venturi]

## The three basic laws

| Law | Formula | In words |
|---|---|---|
| Continuity | $A_1v_1=A_2v_2$ | less room, more speed |
| Bernoulli (no friction) | $p+\tfrac12\rho v^2+\rho gh=\text{const}$ | more speed, less pressure |
| Momentum | $F=\dot m\,(v_2-v_1)$ | who turns the flow gets a push |

> **Solved example.** 25 litres of water per second flow through a pipe of 100 mm that narrows to 60 mm. $v_1=0.025/0.00785=3.18$ m/s, $v_2=0.025/0.00283=8.84$ m/s. Pressure drop: $500\,(8.84^2-3.18^2)=34{,}000$ Pa $=34$ kPa.

## Laminar or turbulent?

$$ Re=\frac{\rho v L}{\mu}=\frac{vL}{\nu} $$

| Flow | Changes to turbulent near |
|---|---|
| pipe | Re 2,300 to 4,000 |
| flat plate | Re 500,000 |
| round bar | wake swings from about Re 47 |

Turbulence mixes, cools and makes noise. For a sensor it is a wide band of noise that hides weak lines.

## The boundary layer

Right at the wall the fluid stands still. Within a thin layer it gains its full speed. When this layer tires against rising pressure, it lets go: **separation**. Then come stall, vortices and shaking.

## Pumps and what kills them

| Trouble | Cause | Sign |
|---|---|---|
| Cavitation | pressure below the vapour pressure | crackle at high frequency, pits |
| Recirculation | flow far below the design point | low-frequency rumble |
| Vane pass | blades run past the tongue of the casing | line at blades × speed |
| Water hammer | a valve closes too quickly | one hard blow |
| Air in the pump | leak in the suction pipe | unsteady flow, less pressure |

$$ \text{NPSH}=\frac{p_{in}-p_{vapour}}{\rho g}+\frac{v^2}{2g} $$

The pump needs a minimum of this value. Below it, the water boils at the blades.

Water hammer in numbers: $\Delta p=\rho\,a\,\Delta v$. With $a\approx1{,}200$ m/s, stopping 2 m/s at once gives $1000\cdot1200\cdot2=2.4$ MPa, which is 24 bar.

Next: [aerodynamics](#engineering-aero), [solved problems on flow](#physics-flow).
