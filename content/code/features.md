# Features and selection in code

Turn a window into a few numbers, then keep the ones that matter. The lesson is [Time and frequency features](#features-statistical).

[lab:fig kind=code-features]

## Statistics of one window

$$\mathrm{RMS}=\sqrt{\tfrac1N\sum x_i^2},\quad \mathrm{Kurtosis}=\frac{\tfrac1N\sum(x_i-\bar x)^4}{\sigma^4},\quad \mathrm{Crest}=\frac{\max|x_i|}{\mathrm{RMS}}$$

[code:features.py#time_features]

[code:features.py#frequency_features]

## Physics as a feature

Height of the envelope spectrum at each fault frequency, against the noise around it.

[code:features.py#fault_features]

## Fisher score

$$F_j=\frac{\sum_c n_c(\mu_{cj}-\mu_j)^2}{\sum_c n_c\sigma_{cj}^2}$$

[code:features.py#fisher_score]

## mRMR

Take the feature with the best balance of relevance $I(f;y)$ and repetition:

$$\max_{f\notin S}\;\Big[\,I(f;y)-\frac{1}{|S|}\sum_{s\in S}|\rho(f,s)|\,\Big]$$

[code:features.py#mrmr]

## Principal components

[code:features.py#pca]

## Selection by reinforcement learning

The policy switches each feature on with probability $\pi_j=\sigma(\theta_j)$. The reward $R$ is accuracy minus a price per feature. REINFORCE moves $\theta$ towards masks that did better than average:

$$\nabla_\theta J=\mathbb{E}\big[(R-\bar R)\,(a-\pi)\big]$$

It is a game of one move, so in truth a bandit. The word reinforcement learning is correct, but do not oversell it.

[code:features.py#policy_mask]

## What the file prints

[out:features]

> Select features inside the training part of each fold. Selecting on all data first leaks the answers, see [fair testing](#code-evaluation).
