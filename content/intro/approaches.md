# Three families of methods

Every diagnosis method uses knowledge from somewhere: from people, from physics, or from data. Knowing which one helps you to choose.

[lab:fig kind=intro-approaches]

| | Knowledge-based | Model-based | Data-driven |
|---|---|---|---|
| Source | experience, manuals, rules | equations of the machine | recorded data |
| Tools | expert system, FMEA, fault tree, fuzzy logic, Bayesian network, knowledge graph | observer, Kalman filter, parity equations, parameter estimation | statistics, features and classifiers, deep learning |
| Needs | an expert | a good model | many labelled examples |
| Explains itself | yes | yes | often not |
| New, unknown faults | misses them | detects, cannot name them | misses or misnames them |
| New machine | rules must be checked | parameters must be changed | often fails without adaptation |
| Typical use | workshop, first screening | motors, control loops, aircraft | bearings, gears, fleets |

[Venkatasubramanian et al. 2003](https://doi.org/10.1016/S0098-1354%2802%2900160-6) use a similar split in their three-part review. [Gao, Cecati and Ding 2015](https://doi.org/10.1109/tie.2015.2417501) add **signal-based** methods, such as envelope analysis, which stand between physics and data.

## One fault, three views

A bearing with a spall on the outer race:

- **Knowledge:** "If the envelope shows a line at BPFO and kurtosis is above 4, suspect the outer race." A rule.
- **Model:** simulate the bearing with $m\ddot x+c\dot x+kx=F(t)$, compare it with the sensor, and read the fault from the residual $r=y-\hat y$.
- **Data:** learn a function $\hat c=f_\theta(\text{features})$ from hundreds of labelled bearings.

## Hybrid methods

The best systems mix them. Physics gives the features, data sets the thresholds, and rules turn the result into an action. [Physics-informed networks](#ai-physics) and [digital twins](#ai-twin) are modern forms of this mixture.

## Which one should I use?

1. Do you know the geometry and speed? Start with physics: calculated frequencies and the envelope.
2. Do you have equations and good sensors, as in motors? Try [model-based](#intro-model) residuals.
3. Do you have many labelled units, not just many windows? Then [data-driven](#intro-data) methods are worth it.
4. Do you have only healthy data? Learn what is normal, and watch the distance: [T² and SPE](#multi-monitoring).
5. Do you have only experts? Write down what they know, with [rules, trees and probabilities](#intro-knowledge).
