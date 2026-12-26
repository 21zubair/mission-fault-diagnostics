# Digital twins

A digital twin is a model of **one particular** machine that is kept up to date by its sensors. A drawing is not a twin, and neither is a simulation that never hears from the real thing.

[lab:twin]

A crack grows in the real shaft. The fixed model does not notice. The twin compares, corrects its stiffness, and so finds the damage.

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

A better one treats $\theta$ as a slowly changing state, $\theta_{k+1}=\theta_k+w_k$, and uses a [Kalman filter](#intro-model) or a particle filter. If $\theta$ drifts, something in the machine has changed. **The changed parameter tells you what.**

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
