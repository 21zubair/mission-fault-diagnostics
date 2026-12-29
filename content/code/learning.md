# Classifiers in code

Simple models first. They are fast, they need little data, and they show whether the features carry the information. The lesson is [Machine learning](#learning-machine-learning).

[lab:fig kind=code-learning]

## Scaling without a leak

[code:learning.py#standardise]

## Nearest neighbours

[code:learning.py#knn]

## Softmax regression

$$p_c(x)=\frac{e^{w_c^\top x}}{\sum_k e^{w_k^\top x}},\qquad \nabla_W=\frac1N X^\top(P-Y)+\lambda W$$

[code:learning.py#Softmax]

## Support vectors and forests

The support vector machine looks for the widest gap between classes. With the kernel $k(x,z)=e^{-\gamma\lVert x-z\rVert^2}$ the border can bend. A random forest lets 200 trees vote, each grown on other samples and features.

[code:learning.py#classic_models]

## When there are no fault examples

Most machines are healthy, so learn the healthy state and measure the distance from it.

[code:learning.py#MahalanobisDetector]

## What the file prints

[out:learning]

The accuracy on unseen recordings is modest, and that is the point. The recordings differ in speed, resonance, fault size and noise, as real ones do. On [fair testing](#code-evaluation) you see the same models reach above 90 percent when the test is wrong.
