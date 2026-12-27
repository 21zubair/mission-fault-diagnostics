# Digital twins

A digital twin is a model of **one particular** machine that is kept up to date by its sensors. A drawing is not a twin, and neither is a simulation that never hears from the real thing.

[lab:twin3d]

**Try this.** Leave "surprise me" and guess the fault from the curves before the twin names it. Then look inside the real machine. Run it gently and see how the time to the limit grows. Switch off "Twin listens" and the twin becomes a simulation.

## What happens in the picture

| | Real machine (left) | Twin (right) |
|---|---|---|
| What it knows | everything, but tells only six noisy sensors | the physics of this type, and the six sensors |
| Hidden inside | wear of four parts | an estimate of the wear of each part |
| At every step | wind, load or flight changes | predicts the sensors, compares, corrects |

The eight machines are **simplified physical models**, made for learning: energy balance of a wind turbine, work balance of a jet engine, propeller law of a ship, curves of a pump. The numbers are typical, not those of a product. The faults grow much faster than in reality.

## Model, shadow, twin

| | Data from machine to model | Data from model to machine |
|---|---|---|
| Digital model | by hand | by hand |
| Digital shadow | automatic | by hand |
| Digital twin | automatic | automatic |

Many systems that are called twins are shadows by this common definition. [Tao et al. 2019](https://doi.org/10.1109/TII.2018.2873186) describe the state of the art in industry.

## The mathematics: keep the model honest

The twin has states $x$ and parameters $\theta$, such as stiffness or friction:

$$ \dot x=f(x,u,\theta),\qquad \hat y=h(x,\theta) $$

At each step it corrects $\theta$ so that $\hat y$ comes closer to the sensor. The simplest rule follows the gradient of the error:

$$ \theta_{k+1}=\theta_k-\eta\,\frac{\partial}{\partial\theta}\tfrac12\|y_k-\hat y_k(\theta)\|^2 $$

A better one treats $\theta$ as a slowly changing state, $\theta_{k+1}=\theta_k+w_k$, and uses a [Kalman filter](#intro-model) or a particle filter. The twins above do this: an extended Kalman filter estimates temperatures and the wear of four parts together. If $\theta$ drifts, something in the machine has changed. **The changed parameter tells you what.**

## What a twin is good for

1. **Diagnosis.** Compare $\theta$ with its healthy value.
2. **Virtual sensors.** Read the load on a tooth that no sensor can reach.
3. **Training data.** Simulate faults that you never want to see in reality, then transfer: [Xia et al. 2021](https://doi.org/10.1016/j.ress.2021.107938) train on simulated faults and adapt to the real machine.
4. **What if?** Try another speed or load first in the twin.
5. **Remaining life.** Run the twin forward with the planned load.

For rotating machines see [Wang et al. 2018](https://doi.org/10.1080/00207543.2018.1552032), and for complex equipment [Tao et al. 2018](https://doi.org/10.1016/j.cirp.2018.04.055).

## How to build one

1. Decide which question the twin must answer. This sets the detail.
2. Build the simplest model that can show the fault: a few masses and springs before finite elements.
3. Calibrate it on the healthy machine and note the error that remains.
4. Choose the few parameters that a fault would change. Check that the sensors can tell them apart.
5. Update, and alarm when a parameter leaves its healthy range.
6. Test it with a known change, for example a small added mass.

## Take care

If two parameters have the same effect on the sensors, no update rule can separate them. This is a problem of **identifiability**, not of computing power. And if the operating point changes and the model ignores it, the twin will invent a fault.

## Solved example: why the twin finds the compressor and not the turbine

A jet engine burns more fuel than its healthy model for the same thrust, and its exhaust gas is too hot. Two parts could be the reason.

- Worn **compressor**: it needs more work, and the air behind it is hotter too.
- Worn **turbine**: it takes less work out of the gas, but the air behind the compressor stays the same.

So one more sensor decides, the temperature behind the compressor. In numbers, for take-off in our model with 30 percent wear:

| | Exhaust gas | Behind the compressor |
|---|---|---|
| Healthy | 518 °C | 576 °C |
| Compressor worn | 558 °C | 621 °C |
| Turbine worn | 622 °C | 576 °C |

This is the idea of **gas path analysis**, used on real engines since the 1970s.

How a filter follows a hidden number is shown step by step in the [model-based chapter](#intro-model).

[lab:refs kind=twin]
