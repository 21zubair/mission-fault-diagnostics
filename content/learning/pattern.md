# Pattern recognition

Pattern recognition answers one question: to which class does this point belong? Here are the main methods, on two real features.

[lab:regions]

Change the method and watch the borders. Then switch to *light to heavy load*: the points move, the borders do not.

## The best possible classifier

If you knew all probabilities, you would choose the class with the largest posterior:

$$ \hat y=\arg\max_k P(k\mid x)=\arg\max_k\ p(x\mid k)\,P(k) $$

No method can be better on average than this **Bayes classifier**. All others are ways to come near it from limited data.

## Methods that describe the classes

**LDA** takes each class as a Gaussian cloud with the same covariance $\Sigma$. The borders are straight:

$$ \delta_k(x)=x^\top\Sigma^{-1}\mu_k-\tfrac12\mu_k^\top\Sigma^{-1}\mu_k+\ln P(k) $$

**QDA** gives each class its own covariance; borders become curved. **Naive Bayes** assumes that features are independent within a class, $p(x\mid k)=\prod_jp(x_j\mid k)$. That is rarely true, and it often works.

## Methods that describe the border

**Logistic regression:** $P(k\mid x)=\dfrac{e^{w_k^\top x+b_k}}{\sum_je^{w_j^\top x+b_j}}$, trained by minimising cross-entropy.

**Support vector machine:** the border with the widest margin ([Cortes and Vapnik 1995](https://doi.org/10.1007/bf00994018)):

$$ \min_{w,b,\xi}\ \tfrac12\|w\|^2+C\sum_i\xi_i\quad\text{with}\quad y_i(w^\top\varphi(x_i)+b)\ge1-\xi_i,\ \xi_i\ge0 $$

The kernel $k(x,x')=\exp(-\gamma\|x-x'\|^2)$ replaces $\varphi(x)^\top\varphi(x')$, so borders can bend. The lab uses the least-squares version, which solves one linear system instead of an optimisation problem. Applied to machines by [Widodo and Yang 2007](https://doi.org/10.1016/j.ymssp.2006.12.007).

## Methods that compare or ask

**Nearest neighbours:** vote among the $k$ closest training points. No training, but slow with much data, and it needs scaled features.

**Decision tree:** a chain of yes-or-no questions. Each split reduces the impurity $G=1-\sum_kp_k^2$ most.

**Random forest:** many trees on random parts of the data, then a vote. Strong, hard to break, little tuning. **Boosting** builds trees one after the other, each correcting the last.

## Neural network

One hidden layer: $h=\sigma(W_1x+b_1)$, $\hat p=\text{softmax}(W_2h+b_2)$. More layers and shared weights lead to [deep learning](#learning-deep-learning).

## Without labels

**k-means** finds $K$ centres that minimise $\sum_i\min_k\|x_i-c_k\|^2$. **DBSCAN** joins dense areas and marks the rest as noise. **One-class SVM** draws a border around the healthy data. Use these to find new operating conditions or unknown faults.

## Which one?

| Situation | Try first |
|---|---|
| A few physical features, few machines | LDA or logistic regression |
| Tens of mixed features | random forest or boosting |
| Small data, curved borders | SVM with a Gaussian kernel |
| Only healthy data | [T² and SPE](#multi-monitoring), one-class SVM |
| Much raw data from many machines | convolutional network |

Always run the simplest one as a baseline. If a deep network does not clearly beat LDA in a [fair test](#learning-evaluation), keep LDA.
