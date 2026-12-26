# Fans, pumps and turbines

Blades and vanes move a fluid, or are moved by it. Their count gives the tone, their shape gives the fault.

[lab:gallery kind=rotors]

## Types and their tones

$$ f_{bp}=z_b f_r,\qquad f_{vane}=z_v f_r $$

| Type | Flow | Where | Typical faults |
|---|---|---|---|
| Axial fan or propeller | along the shaft | cooling, drones, ships | lost blade, icing, tip rub |
| Closed impeller | out from the centre | water pumps | cavitation, clogging, worn rings |
| Open impeller | out from the centre | dirty liquids | wear at the front gap |
| Centrifugal compressor | out, very fast | turbochargers, air conditioning | surge, blade cracks |
| Axial compressor stage | along the shaft | jet engines, gas turbines | stall, fouling, nicks |
| [Axial turbine stage](#anatomy-blade) | along the shaft, hot | jet engines, power stations | creep, lost coating, cracks |
| Francis turbine | in from the side, out down | hydropower | cavitation, vortex rope |
| Wind turbine rotor | free air | wind | icing, erosion, pitch error |

## Faults made by the fluid

**Cavitation.** Where the pressure falls below the vapour pressure $p_v$, bubbles form and collapse on the metal. The margin of a pump is

$$ NPSH_A=\frac{p_{in}-p_v}{\rho g}+\frac{v^2}{2g}\ >\ NPSH_R $$

It sounds like gravel and shows as broadband noise above a few kHz.

**Surge and rotating stall.** A compressor pushed to too little flow loses its grip. Stall cells turn with roughly half of rotor speed; surge makes the whole flow swing back and forth a few times per second.

**Vortex rope.** A Francis turbine at part load forms a swirling core below the runner, with about 0.2 to 0.4 times the runner speed.

## Why one lost gram matters

A mass $m$ at radius $r$ pulls with $F=mr\omega^2$. One gram at 0.5 m on a rotor with 12,000 rpm gives $0.001\cdot0.5\cdot(1257)^2\approx790$ N, the weight of a grown person, turning 200 times per second.
