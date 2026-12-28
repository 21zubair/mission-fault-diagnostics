# Blades, turbines, propellers

A blade changes the direction of a stream. The stream pushes back, and that push turns a shaft, or the shaft pushes the stream.

## Euler's equation

Only the part of the flow speed that runs **around** the axis counts, $c_u$. The work for each kilogram is

$$ w=u_2\,c_{u2}-u_1\,c_{u1} $$

with the blade speed $u=2\pi r n$. The same line holds for a fan, a pump, a compressor and a turbine; only the sign differs. It follows from one thought: torque is the change of angular momentum per second.

> **Solved example.** A compressor stage has $u=340$ m/s and turns the air by $\Delta c_u=120$ m/s. $w=340\cdot120=40.8$ kJ/kg. The air warms by $40.8/1.005=40.6$ K. From 288 K and with an efficiency of 0.9 the pressure rises by
> $$ \Pi=\left(1+\frac{0.9\cdot40.6}{288}\right)^{3.5}=1.52 $$
> Ten such stages do not give ten times, but $1.52^{10}$: in reality less, because the air gets hotter from stage to stage.

## The pull outwards

A blade of constant thickness from radius $r_h$ to $r_t$ is pulled at its root with

$$ \sigma=\tfrac12\,\rho\,\omega^2\,(r_t^2-r_h^2) $$

> **Solved example.** Titanium ($\rho=4{,}430$ kg/m³), $r_h=0.30$ m, $r_t=0.36$ m, 14,000 rpm ($\omega=1{,}466$ rad/s): $\sigma=0.5\cdot4430\cdot1466^2\cdot0.0396=189$ MPa. Speed enters with its square: 5 percent more speed is 10 percent more stress.

## Surge and stall

A blade works like a wing. If the air comes in too steeply, the flow separates: **stall**. In a compressor one stalled group of blades can turn around the wheel with a part of its speed (rotating stall). If the whole flow breaks down and runs back, it is **surge**: a bang, several times a second, with loads that can break blades.

## Propellers and wind turbines

Each piece of a blade sees two speeds: its own around the axis, and the wind along it. The angle of the flow is $\tan\varphi=v/(2\pi r n)$. Inside it is steep, outside flat, so a blade is twisted.

> **Solved example.** Trainer aircraft, 60 m/s, propeller 2,400 rpm (40 Hz), at $r=0.7$ m: $\tan\varphi=60/175.9$, $\varphi=18.8°$. The blade needs a few degrees more than that to pull.

A wind turbine cannot take all of the wind, because the air must leave. If it slows the wind from $v$ to $v(1-a)$ in the rotor and $v(1-2a)$ behind it, then $c_p=4a(1-a)^2$. The derivative is zero at $a=1/3$, and there $c_p=16/27=0.593$: **Betz**. Good machines reach about 0.45 to 0.5.

[lab:sums kind=wind+force+tip+press]

## What to watch

| Sign | Likely reason |
|---|---|
| blade frequency $z\,n$ grows | something disturbs the flow: vane, strut, ice |
| 1× jumps in a second | blade or piece lost |
| tip timing: one blade arrives early or late | crack, blade bends |
| more fuel for the same power, hotter exhaust | dirt, worn tips |

See [live flow around blades](#engineering-aero) and the [aero engine](#machines-aero-engine).
