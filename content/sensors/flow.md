# Pressure, flow and wind sensors

Pumps, compressors and turbines live from flow. If it does not fit the speed and the pressure, something is worn, blocked or leaking.

[lab:sensorbook kind=flow]

## Pressure is also a vibration

Slow pressure sensors show the operating point. Fast ones (piezo, up to 100 kHz) show what happens inside:

| Pattern | Cause |
|---|---|
| Line at vanes times shaft speed | normal, grows at the wrong operating point |
| Wide hiss, sharp peaks | cavitation |
| Slow waves, 5 to 80 % of the shaft speed | rotating stall |
| One cylinder of the pump missing | valve or piston |

## Five ways to measure flow

| Meter | Law | Good for |
|---|---|---|
| Magnetic | $U=BDv$ | water, sludge |
| Orifice | $Q=C\,A\sqrt{2\,\Delta p/\rho}$ | steam, gas |
| Ultrasonic | $v=\frac{L}{2\cos\alpha}\left(\frac1{t_1}-\frac1{t_2}\right)$ | clamp on, any pipe |
| Vortex | $v=f\,d/0.2$ | steam, gas |
| Coriolis | $F=2m\,v\,\Omega$ | oil, mass directly |

## Health of a pump in one number

$$ \eta=\frac{\rho\,g\,Q\,H}{P} $$

> **Worked example.** 57 m³/h (0.0158 m³/s) against 30 m with 6.5 kW: $\eta=1000\cdot9.81\cdot0.0158\cdot30/6500=0.72$. New it was 0.78. The pump wastes 0.5 kW. Over 8,000 hours at 0.15 per kWh this costs 600 each year, and it tells that the sealing gaps have opened.

## Wind

The power of a wind turbine follows $P=\tfrac12\rho A c_p v^3$. An error of 5 % in the wind is 16 % in the power. So compare the machine with its own curve, always with the same anemometer, and correct for the density of the air.

More: [flow physics](#physics-flow), [pumps](#manual-m-pump), [wind turbine](#machines-wind-turbine).
