# Machine learning

With good features, simple classifiers do very well on machine data. Choose two features and see what the classifier has to work with.

[lab:classify]

## The classical pipeline

Record → clean and segment → features → scale → select → train → test on **new** machines or bearings. Keep every step that learns something (scaling, selection, tuning) inside the training part.

## The usual methods

| Method | Idea | Good for | Main settings |
|---|---|---|---|
| k nearest neighbours | copy the label of similar examples | quick baseline | $k$, scaling |
| Support vector machine | widest margin between classes | few samples, many features | $C$, $\gamma$ |
| Random forest | many trees vote | mixed features, feature ranking | number of trees |
| Gradient boosting | trees correct each other | tables, SCADA data | learning rate, depth |
| Gaussian process | smooth function with uncertainty | trends, small data | kernel |
| One-class SVM, isolation forest | learn only the healthy state | no fault data | share of outliers |

## Choosing features

- **Filter**: rank by a score such as ANOVA F or mutual information. Fast, ignores teamwork between features.
- **Wrapper**: try subsets with the classifier. Better, slow, easy to overfit.
- **Embedded**: the model selects while training, as in LASSO or trees.

Highly correlated features add cost, not knowledge. Check a correlation matrix before you add the twentieth.

> **Most plants have no fault labels.** Then the task is not classification but anomaly detection: learn what healthy looks like and measure the distance from it. Many accurate classifiers in the literature cannot be used for that reason alone.
