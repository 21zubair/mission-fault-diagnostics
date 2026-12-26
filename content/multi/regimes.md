# Operating conditions

A plane at 35,000 feet has other temperatures than a plane on the runway. If you ignore that, you will diagnose the weather.

[lab:regimes]

The colours are six flight conditions of the C-MAPSS data. First look at the measured values, then scale them within each condition.

## The problem

Write a sensor as a part that depends on the condition $c$, a part that depends on health $h$, and noise:

$$ x=g(c)+w(h)+\varepsilon $$

In this data the jumps of $g(c)$ are many times larger than the wear $w(h)$. A classifier learns the condition and calls it a fault.

## Remedy 1: Scale within each condition

Find the conditions, by known settings or by clustering such as k-means. Then

$$ z=\frac{x-\mu_c}{\sigma_c} $$

with mean and standard deviation of the healthy training data in condition $c$. The six bands fall on one line, and the wear appears.

## Remedy 2: Regression

If conditions change continuously, as in a wind turbine, learn $g$ from healthy data and keep the residual:

$$ r=x-\hat g(c),\qquad \hat g(c)=\beta_0+\beta_1c_1+\beta_2c_2+\beta_3c_1c_2+\dots $$

For wind turbines this is called a **normal behaviour model**: predict the gearbox temperature from power, wind and outside temperature, and watch the difference.

## Remedy 3: Let the model know

Give $c$ to the network as an additional input, or train it so that its features do not reveal the condition: [transfer](#learning-transfer).

## Checklist

1. List everything that changes $x$ without any fault: load, speed, temperature, product, operator.
2. Measure it, or at least record it.
3. Make sure that every condition in the test also appears in the healthy training data.
4. Reject samples from unknown conditions instead of guessing.

> Real machines are harder. Conditions change **during** a recording, and what happened ten minutes ago still acts on the temperature. Then use a dynamic model.
