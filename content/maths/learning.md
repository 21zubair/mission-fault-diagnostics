# Mathematics of machine learning

Every method answers the same question: how likely is a fault at this point? But each one can only draw certain landscapes. Eight methods, calculated live on 90 points.

[lab:learn3]

## One sentence for all of them

$$\min_{\theta}\ \frac1n\sum_i\ell\bigl(g_\theta(f_i),y_i\bigr)+\lambda\,R(\theta)$$

Make few mistakes ($\ell$) with a simple function ($R$). The methods differ in $g$, in $\ell$ and in $R$.

| Method | Function $g$ | What it makes small |
|---|---|---|
| Linear discriminant | $w^\top f+b$ | scatter inside the classes against distance between them |
| Logistic | $1/(1+e^{-w^\top f-b})$ | log loss |
| [Vector machine](https://doi.org/10.1007/BF00994018) | $\sum\alpha_iy_ik(f_i,f)+b$ | mistakes near a wide street of width $2/\lVert w\rVert$ |
| [Nearest neighbours](https://doi.org/10.1109/TIT.1967.1053964) | vote of the $k$ nearest | nothing, it only remembers |
| [Random forest](https://doi.org/10.1023/A:1010933404324) | mean of many trees | mixture in the leaves |
| k-means | nearest centre | $\sum_i\lVert f_i-\mu_{c(i)}\rVert^2$ |

## The kernel trick

A vector machine needs only dot products. Replace them by $k(a,b)=e^{-\gamma\lVert a-b\rVert^2}$ and it works in a space with infinitely many directions, without ever going there. Small $\gamma$: a smooth hill. Large $\gamma$: a needle around every point, which is learning by heart.

## Bias and variance

$$E\bigl[(\hat y-y)^2\bigr]=\underbrace{(E\hat y-y^*)^2}_{\text{too stiff}}+\underbrace{\operatorname{Var}(\hat y)}_{\text{too nervous}}+\sigma^2$$

Stiff models miss the ring. Nervous models change with every new recording. Averaging $T$ trees whose errors have the correlation $\rho$ leaves $\rho\sigma^2+\frac{1-\rho}T\sigma^2$: that is why a forest uses different features in each tree. Very large networks can [break this old rule](https://doi.org/10.1073/pnas.1903070116).

## Boosting

$F_m=F_{m-1}+\eta\,h_m$, where $h_m$ is a small tree fitted to the mistakes that are left, $-\partial\ell/\partial F$. It is gradient descent with trees as steps.
