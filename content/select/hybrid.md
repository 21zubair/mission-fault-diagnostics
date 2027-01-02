# Hybrid and ensembles

Filters are quick and a little blind. Wrappers see well and are slow. So let one prepare the work of the other, or let several vote.

[lab:selbook kind=hybrid]

## A chain that works in practice

1. **Clean.** Drop stuck, empty and repeated columns.
2. **Shorten.** A filter keeps 20 to 50. Expect pairs? Use ReliefF or JMI.
3. **Remove twins.** Above a correlation of about 0.9 keep the better one, or the one that is cheaper to measure.
4. **Choose.** Floating search, RFECV or a LASSO.
5. **Repeat** on other samples and see what comes back.
6. **Test once** on recordings that no step has seen.

All six steps belong inside the training part. In scikit-learn a `Pipeline` does this for you.

```python
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.feature_selection import SelectKBest, f_classif, RFECV
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GroupKFold, cross_val_score

inner = LogisticRegression(max_iter=2000)
model = make_pipeline(
    StandardScaler(),
    SelectKBest(f_classif, k=30),          # the quick guard
    RFECV(inner, step=1, cv=5),            # the slow examiner
    LogisticRegression(max_iter=2000))
# X: windows x features, y: fault, rec: number of the recording
score = cross_val_score(model, X, y, groups=rec, cv=GroupKFold(5), scoring="f1_macro")
```

One weak point remains: `RFECV` inside splits by windows, not by recordings. The outer test is still honest, but the number of features may be chosen too large.

> **Worked example: fusion of ranks.** A feature stands at places 1, 4 and 10 in three lists. With $\kappa=60$: $1/61+1/64+1/70=0.0463$. Another stands at 3, 3 and 3: $3/63=0.0476$. The steady one wins.
