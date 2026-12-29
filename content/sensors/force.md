# Force, torque and strain sensors

Vibration shows the answer of the machine. Force and torque show the question. If you know the load, you know why a part gets tired.

[lab:sensorbook kind=force]

## From strain to stress to life

$$ \sigma=E\,\varepsilon,\qquad N=N_0\left(\frac{\sigma_0}{\sigma}\right)^m $$

> **Worked example.** Gauge in the tooth root of a steel gear: 600 µm/m. $\sigma=210{,}000\cdot600\cdot10^{-6}=126$ MPa. If 10 % more load comes and $m=8$, life falls to $1.1^{-8}=47$ %. Strain gauges find hidden overload long before a crack.

## Torque and power

$$ P=2\pi\,\frac n{60}\,T $$

1,500 rpm and 100 N·m are 15.7 kW. A torque sensor between motor and gearbox and one behind it give the loss in the gearbox: $\eta=P_2/P_1$. If the loss grows, something rubs.

## Three details that decide

1. **Direction.** A gauge at 45 degrees to the axis feels twisting. Along the axis it feels bending.
2. **Temperature.** Always two or four gauges in a [bridge](#sensors-circuits).
3. **Glue.** A gauge that is badly glued creeps: the reading falls slowly under constant load.

## Getting the signal off a turning shaft

Slip rings rub and make noise. Radio needs a battery. Coils send power in and data out without contact. A ring with [surface waves](#sensing-map) works without any electronics on the shaft.

## Light in a fibre

One glass fibre carries 20 and more gratings, each with its own colour. No metal, no sparks, no influence of magnetic fields. That is why fibres are laid in wind turbine blades and glued to ring gears. A second grating that is not glued measures the temperature.
