# Feature selection

Twenty-nine features are easy to calculate, and most of them say the same thing. Selection keeps the few that matter.

[lab:select]

The curve shows real recordings: trained at light load, tested at heavy load.

## Why fewer can be better

- With few machines and many features, chance alone finds a feature that seems to work.
- Repeated features add noise and confuse distances.
- Fewer numbers are easier to explain, to measure and to send over a radio link.

## Filters: score each feature, without a classifier

**Fisher score.** Distance between the classes against their width:

$$ F_j=\frac{\sum_c n_c(\mu_{cj}-\mu_j)^2}{\sum_c n_c\sigma_{cj}^2} $$

**Mutual information.** How much does the feature tell about the class? It also finds curved relations:

$$ I(X;Y)=\sum_{x,y}p(x,y)\ln\frac{p(x,y)}{p(x)\,p(y)} $$

**ReliefF.** For each sample look at its nearest neighbours. A good feature is similar among neighbours of the same class and different among neighbours of other classes ([Robnik-Šikonja and Kononenko 2003](https://doi.org/10.1023/a:1025667309714)).

**mRMR.** Choose the next feature with much information about the class and little repetition of the set $S$ chosen so far ([Peng et al. 2005](https://doi.org/10.1109/tpami.2005.159)):

$$ \max_{j\notin S}\left[I(X_j;Y)-\frac1{|S|}\sum_{i\in S}I(X_j;X_i)\right] $$

## Wrappers: ask the classifier

**Forward search** adds the feature that improves the validation result most, then the next one. **Recursive elimination** starts with all of them and removes the weakest ([Guyon et al. 2002](https://doi.org/10.1023/a:1012487302797)). Both are accurate, slow, and easily fooled by small data.

## Embedded: selection inside the training

**LASSO** adds a penalty that pushes weights to exactly zero ([Tibshirani 1996](https://doi.org/10.1111/j.2517-6161.1996.tb02080.x)):

$$ \min_w \sum_i\ell(y_i,w^\top x_i)+\lambda\sum_j|w_j| $$

**Random forest** counts how much each feature reduces impurity in all trees ([Breiman 2001](https://doi.org/10.1023/a:1010933404324)). It splits the credit between similar features, so a good one can look weak.

## Selection is not reduction

Selection keeps original features, so you still know what they mean. PCA and LDA mix all features into new ones: compact, but without a name.

$$ \text{PCA: }\max_{\|v\|=1}v^\top\Sigma v,\qquad \text{LDA: }\max_v\frac{v^\top S_Bv}{v^\top S_Wv} $$

## The mistake to avoid

Choose features with the **training data only**, inside each fold of the cross-validation. If you rank features on all data first, the test set has already helped to choose them, and the result is too good. This happens often, because the ranking feels like preparation and not like learning.

## All methods

This page shows six. The part [feature selection](#select-overview) explains 64 methods and lets 45 of them choose from the same table.
