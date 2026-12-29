# Electronics

A chip has no moving part, and still it wears out. It bends. Silicon, copper and solder stretch differently when they get warm, and every swing opens a crack a little further.

[lab:plantfam kind=chip]

## Which day is the hardest?

[lab:cycles]

The rule of Coffin and Manson says $N\propto\Delta T^{-n}$. With $n=5$ half the swing gives 32 times the life. The swings are counted with the rainflow method, the same that is used for the [life of steel parts](#prognosis-life).

## What can be measured

| Sign | Means | Usual limit |
|---|---|---|
| Voltage in the open state rises in steps | bond wires lift off | 5 percent |
| Thermal resistance rises | solder cracks | 20 percent |
| Gate threshold drifts | the gate ages | set by the maker |
| Ripple of the direct voltage grows | capacitor dries out | 20 percent less capacitance |
| Short peaks of resistance | cracked solder ball | any event |

The hard part is the size: some millivolts beside hundreds of volts, thousands of times a second, and the temperature of the chip changes the same value.

## No fault found

Many boxes are removed and then work on the test bench. Heat, moisture and shaking are missing there. Good diagnosis stores the moment of the fault with temperature, voltage and speed.

## Data

- [NASA, aged IGBTs and MOSFETs](https://www.nasa.gov/intelligent-systems-division/discovery-and-systems-health/pcoe/pcoe-data-set-repository/)
- [Peking University, pictures of circuit board defects](https://robotics.pkusz.edu.cn/resources/dataset/)

## New papers

[lab:newplants kind=chip]

More: [new research of all families](#plants-new).
