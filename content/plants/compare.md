# Which method fits?

Start with the physics of the machine, not with the network.

[lab:fig kind=plants-compare]

| Machine | Clock of its faults | Signal, values a second | First method | Then |
|---|---|---|---|---|
| Bearing, gear | shaft speed | vibration, 10,000 and more | [envelope spectrum](#signals-envelope) | [CNN](#nets-cnn) on spectra |
| Hydraulic press | the stroke | pressure and position, 100 to 1,000 | features of each phase | random forest |
| Control valve | seconds to minutes | order and flow, 1 | shape of the loop | small CNN on the picture |
| Reactor, column | hours | 20 to 500 signals, 1 a minute | balance, [T² and SPE](#multi-monitoring) | autoencoder, LSTM |
| Heat exchanger | weeks | four temperatures, two flows | heat transfer number | trend, [remaining life](#prognosis-rul) |
| Reactor vessel, steam generator | years | sound, eddy current | time of arrival, templates | explainable network |
| Transformer | months | gases in oil, one sample a month | Duval, ratios | small classifier with a "do not know" |
| Battery | cycles | voltage, current, temperature, 1 to 10 | capacity, inner resistance | regression on the voltage curve |
| Solar plant | the day | current and voltage, 1 a minute; infrared pictures | compare neighbours | object detection in pictures |
| Power module | load swings | voltage in the open state, temperature | thermal resistance | life model plus filter |
| Circuit board | heat and moisture | pictures, short interruptions | self-test, picture of the healthy board | object detection |
| Qubit | minutes to days | shares over thousands of runs | fit of the lifetime | trained decoder |

## Three questions before you choose

1. **How many real faults do you have?** Fewer than about fifty: features and a simple method, or a model of the healthy state.
2. **Who has to believe the answer?** If a person must sign, choose a method that shows its reason.
3. **What changes besides the fault?** Load, weather, recipe. Put it into the model or compare only equal states.

This table is our own judgement, made from textbooks and the papers on this site.
