# Ten-minute data: SCADA

Every wind turbine already sends some hundred values every ten minutes: wind, power, speed, temperatures, angles. Nobody has to climb up to install anything. The question is how much disease can be seen in it.

[lab:remote kind=scada]

## The method: a model of the healthy machine

1. Take a year in which the machine was well.
2. Learn how a value depends on the others, for example bearing temperature on power, speed and air temperature:
$$ \hat T=f(P,\,n,\,T_{air},\,T_{before}) $$
3. From then on look only at the **residual** $e=T-\hat T$. Weather and load are gone, and the disease stays.
4. Average the residual over a day or a week, and set the limit from its own healthy scatter.

> **Solved example.** The residual of the healthy machine scatters by 1.2 K. The mean of a day (144 values) would scatter by $1.2/\sqrt{144}=0.1$ K if the values were independent. They are not: neighbours are alike, and maybe only 10 of 144 count as independent. So $1.2/\sqrt{10}=0.38$ K, and a limit of three times this is 1.1 K. Whoever forgets this gets an alarm every few days.

## What it sees and what it does not

| Fault | In SCADA? |
|---|---|
| Gearbox bearing with friction | yes, often weeks before |
| Generator bearing, cooling fan | yes |
| Ice, wrong blade angle, yaw error | yes, in the power curve |
| Pitch and converter trouble | yes, in the messages |
| First spall in a planet bearing | no: this needs vibration |
| Crack in a tooth | no |

Ten-minute means hide everything fast. If the maximum and the scatter within the ten minutes are also stored, much is won for little data.

## Traps

- After a software update or an exchanged sensor the old model is wrong. Read the log book before you blame the machine.
- Curtailment: the grid asked for less power. The point lies far below the curve, and nothing is broken.
- Wind is measured **behind** the rotor on the nacelle. A bent wind vane looks like a tired turbine.
- Never learn from a year in which the fault was already there.

Compare turbine 5 with its **neighbours** as well: same wind, same air, same grid. If all of them change on the same day, it is the weather or the software. Open data to practise on: [datasets](#datasets-catalogue).
