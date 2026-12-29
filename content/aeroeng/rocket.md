# 8. Rockets

Nothing else brings us to space. And nothing else is so close to the limit of what can be built.

[lab:concept kind=aeroeng-rocket]

## The idea

Throw mass away to the back, and you are pushed forward. Konstantin Tsiolkovsky wrote the law in 1903:

$$ \Delta v=v_e\,\ln\frac{m_0}{m_1} $$

$v_e$ is the speed of the exhaust, $m_0$ the mass at the start, $m_1$ the mass with empty tanks. The logarithm is cruel: to double $\Delta v$ you must **square** the mass ratio.

| Propellant | Exhaust speed in space |
|---|---|
| Solid | about 2,800 m/s |
| Kerosene and oxygen | about 3,300 m/s |
| Methane and oxygen | about 3,600 m/s |
| Hydrogen and oxygen | about 4,400 m/s |
| Ion engine | 20,000 to 50,000 m/s, but only a tiny force |

An orbit near the earth needs about 9,400 m/s with all losses. So at the start roughly nine tenths of a rocket are propellant, and it is built in **stages**.

## Worked example

Move the sliders and solve it step by step. The drawing follows your numbers.

[lab:solved kind=aeroeng-rocket]

## For diagnosis

A rocket engine lives for minutes and may fail within milliseconds. Sensors watch the turbopump, and a computer switches it off before it bursts. Rockets that fly again need real health monitoring between the flights, like aircraft.

## Check yourself

[lab:ask kind=aeroeng-rocket]

Go deeper: [turbopump in the hangar](hangar/#turbopump), [space](#subjects-space), [missions by name](#world-missions).

How a rocket is built and tested: [life of a rocket](#make-rocket). A whole launch as a film: [launch of a satellite](#make-launch).
