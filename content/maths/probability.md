# Probability and statistics

A sensor never says "damaged". It says something that is more likely when the machine is damaged. Here are a thousand machines. How many alarms are true?

[lab:bayescubes]

## The rule of Bayes

$$P(D\mid A)=\frac{P(A\mid D)\,P(D)}{P(A\mid D)\,P(D)+P(A\mid\bar D)\,P(\bar D)}$$

It is easier with odds: **odds after = odds before × likelihood ratio**. A monitor that finds 95 percent with 5 percent false alarms has the ratio 19. Odds of 1 : 49 become 19 : 49.

Two signs that do not depend on each other multiply their ratios. Vibration (19) and oil (10) together make 190. If both see the same thing, this is wrong, and the answer is too sure.

## Mean, scatter, form

$$\mu=E[x],\quad \sigma^2=E[(x-\mu)^2],\quad \text{skewness}=\frac{E[(x-\mu)^3]}{\sigma^3},\quad \text{kurtosis}=\frac{E[(x-\mu)^4]}{\sigma^4}$$

The mean of $n$ independent values scatters by $\sigma/\sqrt n$. That is why averaging over 100 turns makes noise ten times smaller.

## Information

$$H=-\sum p_i\ln p_i,\qquad \text{KL}(P\Vert Q)=\sum p_i\ln\frac{p_i}{q_i},\qquad I(X;Y)=\sum p(x,y)\ln\frac{p(x,y)}{p(x)p(y)}$$

Entropy ([Shannon 1948](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x)) measures surprise. The second one says how different two distributions are, for example healthy and today. The third one says how much a feature tells about the fault, also when the relation is curved.

## Learning from data

The most likely parameters: $\hat\theta=\arg\max_\theta\sum_i\ln p(x_i\mid\theta)$. For normal noise this is least squares. For classes it is the log loss. So two famous losses are one idea.
