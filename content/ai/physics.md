# Physics-informed networks

A network that sees only data knows nothing outside its data. A physics-informed neural network, or PINN, is also punished when it breaks an equation.

[lab:pinn]

The grey curve is a damped vibration. Both networks see the same points. Only one knows the equation of motion.

## The loss

Let $u_\theta(t)$ be a network that stands for the motion. The equation is $m\ddot u+c\dot u+ku=0$. The loss has two parts:

$$ \mathcal L=\underbrace{\frac1{N_d}\sum_i\bigl(u_\theta(t_i)-u_i\bigr)^2}_{\text{fit the data}}+\lambda\underbrace{\frac1{N_c}\sum_j\bigl(m\ddot u_\theta(t_j)+c\dot u_\theta(t_j)+ku_\theta(t_j)\bigr)^2}_{\text{obey the physics}} $$

The second sum needs no measurements. You may place its points anywhere, also in the future. The derivatives come from the network itself, by automatic differentiation. The method was made popular by [Raissi et al. 2019](https://doi.org/10.1016/j.jcp.2018.10.045).

## The inverse problem is the diagnosis

Make $k$ unknown and learn it together with $\theta$:

$$ \min_{\theta,k}\ \mathcal L(\theta,k) $$

If the learned stiffness is 20 % below the healthy value, the shaft is probably cracked. In the lab this is the lower curve: the loss is smallest near the true stiffness.

> The lab uses a network with fixed random inner weights, so that training becomes one linear equation and runs at once in your browser. The loss is the same as in a full PINN.

## Other ways to put physics into learning

[Karniadakis et al. 2021](https://doi.org/10.1038/s42254-021-00314-5) name three places where physics can enter:

| Place | Idea | Example for machines |
|---|---|---|
| Data | train on simulated signals | bearing impact model, gear stiffness model |
| Architecture | build the law into the layers | wavelet layers, envelope layer, layer that integrates Paris' law |
| Loss | punish violations | equation of motion, damage may only grow |

**Examples.** [Shen et al. 2021](https://doi.org/10.1016/j.engappai.2021.104295) combine a simple threshold rule with a convolutional network for bearings. [Yucesan and Viana](https://doi.org/10.36001/ijphm.2020.v11i1.2594) put a fatigue law into a recurrent network for wind turbine main bearings and learn only the unknown part, the ageing of the grease.

## When does it help?

- Little data, but a trusted equation.
- You must predict outside the measured range.
- You want a physical number, such as stiffness, and not only a label.

## Take care

- The weight $\lambda$ decides much. Too small: no physics. Too large: the noise-free but wrong equation wins.
- High frequencies are hard for plain networks; bearing impacts are high frequencies.
- If the equation is wrong, the answer is wrong with confidence.
- Always compare with the classical way: a [Kalman filter](#intro-model) or least squares often solves the same problem faster.
