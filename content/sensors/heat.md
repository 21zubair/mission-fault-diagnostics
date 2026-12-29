# Heat sensors

Every loss ends as heat: friction, bad contacts, blocked cooling. Temperature is cheap, simple and honest, but late.

[lab:sensorbook kind=heat]

## Touching or looking?

| | Thermocouple | Pt100 | Infrared camera | Pyrometer |
|---|---|---|---|---|
| Range | to 1,260 °C | to 600 °C | to 650 °C | to 3,000 °C |
| Error | 1.5 °C | 0.3 °C | 2 °C | 0.5 % |
| Speed | fast when thin | slow | pictures | very fast |
| Shows | one point | one point | a whole surface | one spot |

## Why the reading comes late

Friction heats the bearing, the bearing heats the housing, the housing loses heat to the air:

$$ C\,\frac{dT}{dt}=P-hA\,(T-T_{air})\quad\Rightarrow\quad T_\infty=T_{air}+\frac P{hA},\qquad \tau=\frac C{hA} $$

> **Worked example.** A bearing loses 100 W by friction, $hA=2.5$ W/°C, air 20 °C. End temperature $20+100/2.5=60$ °C. Heat capacity 9,000 J/°C: $\tau=3{,}600$ s, one hour. If friction doubles, the housing goes to 100 °C, but after 10 minutes it shows only 66 °C.

## Compare fairly

A warm day is not a fault. Subtract the air, and correct for load:

1. **Rise:** $\Delta T=T-T_{air}$.
2. **Twin:** compare with the same bearing on the other side or the neighbour machine.
3. **Model:** learn the healthy temperature from load, speed and air. Look at the difference. This works well for wind turbines: [SCADA](#remote-scada).

## Infrared: three traps

- **Shiny metal** is a mirror. Put tape on it.
- **Distance.** A hot screw that is smaller than three pixels looks cooler than it is.
- **Load.** A bad contact heats with the square of the current: $P=I^2R$. At half load it shows a quarter of the rise.

More: [heat pictures](#sensing-heat).
