# Transfer and federated learning in code

Two ways to learn from machines that are not yours. The lessons are [Transfer](#learning-transfer) and [Federated learning](#learning-federated).

[lab:fig kind=code-shared]

## Transfer: how different are two machines?

The maximum mean discrepancy compares two clouds of points:

$$\mathrm{MMD}^2=\mathbb{E}[k(a,a')]+\mathbb{E}[k(b,b')]-2\,\mathbb{E}[k(a,b)]$$

[code:transfer_federated.py#mmd]

## CORAL

Give the source features the mean and covariance of the target, then train on them:

$$\tilde X_s=(X_s-\mu_s)\,C_s^{-1/2}\,C_t^{1/2}+\mu_t$$

No target labels are needed. It assumes that both machines have the same mix of faults. If the target contains only healthy data, it does harm.

[code:transfer_federated.py#coral]

## Federated averaging

Each site trains on its own data and sends back only weights. The server averages them by data size:

$$w_{r+1}=\sum_{k=1}^{K}\frac{n_k}{n}\,w_{r}^{(k)}$$

[code:transfer_federated.py#fedavg]

## Uneven clients

With a small $\alpha$ the Dirichlet distribution gives each client only a few fault types.

[code:transfer_federated.py#dirichlet_clients]

## What the file prints

[out:transfer_federated]

> Sending weights is not the same as privacy. Weights can reveal data. For a real guarantee add secure aggregation or differential privacy.
