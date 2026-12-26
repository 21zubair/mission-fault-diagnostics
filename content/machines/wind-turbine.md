# Wind turbines

A wind turbine turns slow, uneven wind into fast rotation. One machine spans a factor of a hundred in speed, so no single sensor or method covers it. Click a part.

[lab:turbine]

[See the whole drivetrain in 3D](3d/#turbine) and take it apart with your hands.

## The chain

Wind → blades and hub → main shaft and main bearing → planetary stage → two parallel stages → high-speed shaft and brake → generator → converter. Direct-drive turbines leave out the gearbox and use a large slow generator instead. The gear set in the drawing is an example, not a specific product.

## Two worlds of data

| | SCADA | Vibration monitoring |
|---|---|---|
| Rate | one average per 10 minutes | 10 to 100 thousand samples per second |
| Content | power, wind, temperatures, speeds, alarms | acceleration from 6 to 12 points |
| Strength | already there on every turbine, years of history | shows which part and which race |
| Weakness | late, no fault frequencies | extra hardware, short records, few labels |
| Typical method | model of normal behaviour, watch the error | [envelope](#signals-envelope) and [order](#signals-order-tracking) analysis |
| Open data | [CARE, Kelmarsh, Penmanshiel](#datasets-catalogue) | [Luleå, NREL, high-speed shaft bearing](#datasets-catalogue) |

## Normal-behaviour models in one minute

Train a model on healthy months that predicts, say, gearbox bearing temperature from wind speed, power, rotor speed and air temperature. In operation, look at the difference

$$e(t) = T_{\text{measured}}(t) - T_{\text{predicted}}(t)$$

A slow, lasting rise in $e(t)$ is a warning, even when the temperature itself is within limits. The hard part is not the model. It is cleaning the training data, choosing the alarm rule and not alarming every windy Tuesday.

## Open problems worth a thesis

- Transfer from one turbine, farm or manufacturer to another without labels.
- Joining SCADA and vibration, which live on different clocks.
- Pitch and yaw bearings that never complete a turn.
- Compound faults in the gearbox under changing wind.
- Sharing knowledge between owners who may not share data, see [federated learning](#learning-federated).
