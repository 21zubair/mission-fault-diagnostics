# Fair testing in code

The most important page of this library. A wrong split turns any method into a good one. The lesson is [Honest evaluation](#learning-evaluation).

[lab:fig kind=code-evaluation]

## Metrics

$$P=\frac{TP}{TP+FP},\qquad R=\frac{TP}{TP+FN},\qquad F_1=\frac{2PR}{P+R}$$

[code:evaluation.py#confusion]

[code:evaluation.py#scores]

The area under the ROC curve is the chance that a random faulty sample gets a higher score than a random healthy one.

[code:evaluation.py#auc]

## The wrong split and the right one

[code:evaluation.py#random_split]

[code:evaluation.py#group_split]

## Measure the leak

[code:evaluation.py#leak]

## Is the difference real?

Folds share training data, so the plain t-test finds differences that are not there. Nadeau and Bengio (2003) correct the variance:

$$t=\frac{\bar d}{\sqrt{\left(\frac1k+\frac{n_{test}}{n_{train}}\right)s_d^2}}$$

[code:evaluation.py#corrected_t_test]

Several comparisons need one more correction (Holm, 1979):

[code:evaluation.py#holm]

## The same models, two tests

[out:evaluation]

Same data, same features, same models. Random windows promise more than 90 percent. Recordings that the model has never seen bring it down to around 60. The first number answers a question nobody asked.
