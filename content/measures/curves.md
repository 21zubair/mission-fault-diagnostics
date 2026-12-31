# Curves and planes

A detector gives a score, and a limit makes an alarm of it. Move the limit and every number changes. A curve shows all limits at once. Left: the scores of real healthy and faulty windows. Right: the curve that they make. The red ball is your limit.

[lab:curves3]

The scores come from three models on the MFPT bearings with strong noise. Each recording was judged by a model that had never seen it.

## Which curve answers which question

| Curve | Across | Up | Look at |
|---|---|---|---|
| ROC | false alarm rate | detection rate | the left edge, where false alarms are few |
| Precision and recall | recall | precision | the right end, when faults are rare |
| Detection error | false alarm rate | missed faults | the lower left corner |
| Calibration | probability said | right in truth | the distance from the diagonal |
| Accuracy over coverage | share of windows answered | accuracy | how much it helps to ask a person |
| Cost over the limit | limit | cost | how wide the valley is |

## The two traps

**Rare faults.** Set the share of faulty windows to 1 percent. The ROC curve does not move at all, because both of its axes are shares within one class. The precision falls, and most alarms are now false. [Saito and Rehmsmeier](https://doi.org/10.1371/journal.pone.0118432) show this with many examples; [Davis and Goadrich](https://doi.org/10.1145/1143844.1143874) prove how both curves belong together.

**Too sure.** Look at the calibration curve of the naive Bayes model. It is often right, but it says "99 percent" far too often. The reason is in the mathematics: it multiplies the evidence of features that say nearly the same, as if they were independent witnesses.

## The formulas

$$\text{AUC}=\int_0^1\text{TPR}\,d(\text{FPR})=P(s_{\text{fault}}>s_{\text{healthy}})$$

$$\text{precision}=\frac{\pi\,\text{TPR}}{\pi\,\text{TPR}+(1-\pi)\,\text{FPR}}\qquad\text{with }\pi\text{ the share of faulty windows}$$

$$\text{calibration error}=\sum_b\frac{n_b}{N}\,\bigl|\text{acc}(b)-\text{conf}(b)\bigr|,\qquad \text{Brier}=\frac1N\sum_i\sum_k(\hat p_{ik}-y_{ik})^2$$

The cheapest limit depends on what a mistake costs. If a missed fault costs $c_M$ and a false alarm $c_{FA}$, an honest probability $p$ should raise the alarm at

$$p>\frac{c_{FA}}{c_{FA}+c_M}$$

With a missed fault twenty times as dear as a false alarm the limit is not 0.5 but 0.05.
