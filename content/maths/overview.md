# The pipeline in formulas

Diagnosis is a chain of small calculations. A window with 4096 numbers goes in, one decision comes out. Move the step: the formula, its symbols and the real numbers of this window appear. Choose a motor, a pump, a gear pair or another example.

[lab:mathpipe]

## The chain in one line

$$x\in\mathbb R^{4096}\ \xrightarrow{\text{clean}}\ \hat x\ \xrightarrow{\text{transform}}\ X\in\mathbb R^{2048}\ \xrightarrow{\text{extract}}\ f\in\mathbb R^{12}\ \xrightarrow{\text{select}}\ f_S\in\mathbb R^{4}\ \xrightarrow{\text{decide}}\ P\in[0,1]^4\ \xrightarrow{\text{life}}\ \text{RUL}$$

## Which mathematics is behind which step?

| Step | Main tool | Page |
|---|---|---|
| Raw signals | waves, derivatives | [Signals](#maths-signals), [Calculus](#maths-calculus) |
| Preprocessing | least squares, filters | [Linear algebra](#maths-linear) |
| Another view | dot products with waves | [Signals](#maths-signals) |
| Feature extraction | moments, entropy | [Probability](#maths-probability) |
| Feature selection | variance, eigenvectors | [Linear algebra](#maths-linear) |
| Diagnosis | rule of Bayes, optimisation, chain rule | [Machine learning](#maths-learning), [Deep learning](#maths-deep) |
| Fair test | sampling, tests | [Measures](#measures-overview) |
| Life and action | random processes, expected cost | [Prognosis](#maths-prognosis), [Agents](#maths-agents) |

The machine in this lab is simulated. The formulas are the standard ones; where many versions exist, we show one and say so.
