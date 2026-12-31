# Linear algebra

A window is an arrow with 4096 directions. A set of windows is a table. So nearly all of diagnosis is work with arrows and tables. Four ideas are enough to begin.

[lab:linear3]

## The four ideas and where they work

| Idea | Formula | In diagnosis |
|---|---|---|
| Dot product | $a^\top b=\|a\|\|b\|\cos\theta$ | spectrum, filter, neuron, search |
| Matrix | $y=Mx$ | scaling, changing the axes of a sensor, a layer |
| Least squares | $\hat\beta=(X^\top X)^{-1}X^\top y$ | drift, calibration, trend of wear |
| Eigenvectors | $Cv=\lambda v$ | PCA, natural frequencies |

## Eigenvalues in a machine

The same equation tells at which frequency a machine likes to shake. With masses $M$ and springs $K$:

$$K\,v=\omega^2M\,v$$

Each $\omega$ is a natural frequency, each $v$ the form of the swing. A crack makes $K$ smaller, so $\omega$ falls. That is why a wind turbine blade with a crack changes its tone.

## The singular value decomposition

Every table can be split into turn, stretch, turn:

$$X=U\,\Sigma\,V^\top,\qquad X_k=\sum_{j\le k}\sigma_ju_jv_j^\top$$

Keeping the $k$ largest $\sigma$ gives the best table of rank $k$. Used for cleaning (small $\sigma$ are noise), for PCA ($\lambda_j=\sigma_j^2/N$) and for making networks smaller.

> **Worked example.** Three temperatures of a motor give the eigenvalues 2.7, 0.2 and 0.1. The first direction holds $2.7/3.0=90\,\%$ of the spread: all three rise together with the load. A fault shows in the other two directions, although they are small. PCA may throw away exactly what you look for.
