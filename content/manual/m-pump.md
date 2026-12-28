# Pumps and fans

A pump does not make a flow. It makes a **head**; the pipe then decides how much flows. Operating a pump means knowing where these two curves meet.

[lab:mech kind=pump]

## Two curves, one point

The wheel lifts each kilogram by $gH=u_2c_{u2}$, less with more flow: $H=H_0-aQ^2$. The pipe asks for the height plus friction: $H=H_s+bQ^2$. Set them equal:

$$ Q=\sqrt{\frac{H_0-H_s}{a+b}} $$

> **Solved example.** $H_0=70$ m, $a=0.00098$, $H_s=20$ m, $b=0.00399$ (with $Q$ in m³/h). $Q=\sqrt{50/0.00497}=100$ m³/h, $H=20+0.00399\cdot100^2=60$ m. Power at 78 percent efficiency: $9.81\cdot60\cdot100/3600/0.78=21$ kW.

## Throttle or slow down?

With the speed ratio $k$: flow follows $k$, head $k^2$, power $k^3$. But only where no height is to be lifted.

> **Solved example.** The same pump at 80 percent speed: $H_0=0.64\cdot70=44.8$ m, $Q=\sqrt{24.8/0.00497}=70.6$ m³/h, $H=39.9$ m. The flow falls to 71 and not to 80 percent, because the 20 m of height stay. The power falls to 10 kW, less than half. A half-closed valve gives the same flow, but the pump then still works against 65 m and burns the difference in the valve.

## Cavitation

Water boils at room temperature if the pressure is low enough, and at the inlet of a pump it is low. What is left above the boiling pressure is the NPSH that the plant offers:

$$ NPSH_A=\frac{p_0-p_v}{\rho g}+z-h_f $$

> **Solved example.** Water at 20 °C, open tank: $(101{,}325-2{,}340)/(998\cdot9.81)=10.1$ m. The pump stands 4 m **above** the water ($z=-4$), the pipe loses 1.2 m: 4.9 m are left. A pump that needs 5.2 m cavitates. Put it one metre lower, or make the pipe wider.

Bubbles form at the inlet and collapse where the pressure is higher, with a sound like gravel. In the spectrum this is a broad hill, not a line.

[lab:sums kind=head+sigma]

## Pumps that push volume

Gear, screw and piston pumps move a fixed volume with every turn: $Q=V\,n\,\eta_v$. They do **not** stop at a closed valve; the pressure rises until something gives way. So they always need a relief valve, and they are never started against a closed outlet, just the opposite of a centrifugal pump.

## What to watch

| Sign | Likely reason |
|---|---|
| broad noise at high frequency | cavitation |
| vane frequency $z\,n$ grows | gap to the housing, working far from the best point |
| less head at the same flow and speed | worn rings, worn wheel |
| slow swinging of pressure and flow | surge (fans, compressors), air in the pipe |
| less current than usual | dry run, blocked inlet |
