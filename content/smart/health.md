# One number for health, and the alarm

A machine gives a hundred features. The person on duty needs one light. This page builds it in five steps.

[lab:indicator]

## 1. Learn healthy

Take 20 to 50 recordings of this machine in good condition, at all usual loads. Calculate mean $\mu_0$ and scatter $\sigma_0$ of each feature. Take the logarithm first if values can only be positive: $\ln x$ is closer to a normal distribution.

## 2. Remove the operation

Vibration grows with speed and load. Fit a small model on healthy data and look only at what is left:

$$ \hat x=a+b\,n+c\,T+d\,\vartheta,\qquad r=x-\hat x $$

> **Worked example.** Healthy: $\hat x=0.5+0.001\,n+0.02\,T$ (mm/s, rpm, N·m). At 1,480 rpm and 60 N·m you expect $0.5+1.48+1.2=3.18$. Measured 3.9: the rest is 0.72. Its scatter in healthy data is 0.15, so $z=4.8$. A fixed limit of 4.5 mm/s would have said "good".

## 3. Join the features

$$ T^2=(\mathbf x-\boldsymbol\mu_0)^\top\boldsymbol\Sigma^{-1}(\mathbf x-\boldsymbol\mu_0) $$

Two features that usually rise together and suddenly do not are a strong sign, even if each alone looks fine. $\Sigma^{-1}$ sees this. With more features than recordings $\Sigma$ cannot be turned round: add a little to its diagonal, or reduce the features first.

## 4. Make it calm

- **Smooth:** $s_t=0.2\,x_t+0.8\,s_{t-1}$.
- **Ask for repetition:** 3 of 5 values.
- **Add up small shifts (CUSUM):** $g_t=\max(0,\,g_{t-1}+z_t-0.5)$, alarm above 5. A shift of only one $\sigma$ is found after about 10 values.

> **Worked example.** One value in 100 lies above the limit by accident. Measured each hour this is 88 false alarms a year. "3 of 5": $\binom53\cdot0.01^3\cdot0.99^2\approx10^{-5}$ for each window, less than one alarm in ten years, if the values are independent. Neighbouring values rarely are, so expect more.

## 5. Choose the limit by cost

[lab:threshold]

A low limit finds more and cries more. The best place is where the next false alarm costs as much as the next missed fault:

$$ \frac{P_1f_1(L)}{P_0f_0(L)}=\frac{c_{false}}{c_{miss}} $$

## Is the indicator a good one?

| Quality | Meaning | Measure |
|---|---|---|
| Monotone | goes only one way | $\left\lvert\frac{\#(+)-\#(-)}{n-1}\right\rvert$ |
| Trend | follows time | correlation with time |
| Same end | all machines fail at a similar level | scatter of the end values |
| Robust | little noise | rest after smoothing |

More: [health indicators](#prognosis-indicator), [setting alarms](#course-alarm), [monitoring with many signals](#multi-monitoring).
