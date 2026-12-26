# Model-based diagnosis

If you can write down how a healthy machine behaves, every difference between the model and the machine is a clue.

[lab:observer]

The lab simulates a DC motor and runs a Kalman filter beside it.

## The model

$$ L\frac{di}{dt}=u-Ri-K\omega,\qquad J\frac{d\omega}{dt}=Ki-b\omega-T_L $$

In state space form, with sampling time $\Delta t$, noise $w$ and $v$, and fault $f$:

$$ x_{k+1}=Ax_k+Bu_k+E f_k+w_k,\qquad y_k=Cx_k+F f_k+v_k $$

$E$ describes how a fault enters the machine (friction, a leak), and $F$ how it enters the sensors.

## Four ways to get a residual

**Observer.** Copy the machine and correct the copy with the measurement:
$\hat x_{k+1}=A\hat x_k+Bu_k+L(y_k-C\hat x_k)$. The residual is $r_k=y_k-C\hat x_k$. Its error follows $e_{k+1}=(A-LC)e_k+\dots$, so choose $L$ to make $A-LC$ stable.

**Kalman filter.** The best observer for Gaussian noise ([Kalman 1960](https://doi.org/10.1115/1.3662552)):

$$ P^-=APA^\top+Q,\quad S=CP^-C^\top+R,\quad K=P^-C^\top S^{-1},\quad \hat x=\hat x^-+Kr,\quad P=(I-KC)P^- $$

In a healthy machine the residual $r$ is white noise with covariance $S$. So $r^\top S^{-1}r$ follows a $\chi^2$ distribution, and you can set the limit from a false alarm rate.

**Parity equations.** Stack the measurements of a few steps, $Y=\mathcal O x_0+\mathcal T U$, and choose a vector $v$ with $v^\top\mathcal O=0$. Then $r=v^\top(Y-\mathcal T U)$ does not depend on the unknown state.

**Parameter estimation.** Write the equation as $y=\varphi^\top\theta$ and estimate $\theta$ all the time with recursive least squares:

$$ K=\frac{P\varphi}{\lambda+\varphi^\top P\varphi},\quad \theta\leftarrow\theta+K(y-\varphi^\top\theta),\quad P\leftarrow\frac{1}{\lambda}(P-K\varphi^\top P) $$

If the resistance rises, look at the winding. If the friction rises, look at the bearing. The parameter **is** the diagnosis.

## From residual to alarm: CUSUM

A small shift hides in noise, but it adds up. [Page 1954](https://doi.org/10.2307/2333009) proposed

$$ g_k=\max(0,\ g_{k-1}+z_k-\kappa),\qquad \text{alarm when } g_k>h $$

$\kappa$ is about half the shift you want to find, in standard deviations. A larger $h$ means fewer false alarms and a later one.

## Isolation: which fault is it?

Each fault leaves a pattern in the residuals, its **signature**.

| Fault | Current residual | Speed residual | $\hat R$ | $\hat b$ |
|---|---|---|---|---|
| Friction grows | small, later | yes | same | rises |
| Resistance grows | yes | small, later | rises | same |
| Speed sensor shifts | yes | yes | moves | moves |
| Extra load | small, later | yes | same | rises a little |

Two faults with the same signature cannot be told apart, whatever the algorithm. Then you need another sensor or another operating point.

## In rotating machinery

- **Motors and generators:** the classic success, because the equations are well known.
- **Rotors:** compare measured orbits with a finite element model to find a crack or unbalance.
- **Gears:** a model with changing mesh stiffness shows how a crack alters the signal. [Randall 1982](https://doi.org/10.1115/1.3256334) gives an early way to separate faults of one tooth from wear of all teeth.
- **Bearings:** the impact model of [McFadden and Smith 1984](https://doi.org/10.1016/0022-460x%2884%2990595-9) explains the envelope spectrum.
- **Satellites:** wheel speed and current reveal friction in a [reaction wheel](#machine-satellite).

The hard part is robustness: no model is perfect, and model errors look like faults. The books by Isermann, Ding, and Blanke et al. in [the book list](#research-books) treat this in depth.
