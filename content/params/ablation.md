# Ablation studies

An ablation takes one part out of a method and measures what is lost. It answers the question that every reader has: *which part of all this was needed?* Here are two real ones, calculated in every combination. Switch parts on and off.

[lab:ablate3]

## What the two examples show

- **Aircraft engine.** Five of the six parts help, one brings nothing in the full method (the mean), and the cap of the life brings more than all the others together. A paper that adds a new network **and** the cap must say how much each one brought.
- **Bearing in strong noise.** The full method is not the best. Without the band filter it gets better, probably because noise leads the filter to the wrong band. Such a result belongs into the paper.
- **Parts replace each other.** Take away the envelope: large loss. Take away the envelope *after* the lines are gone: no loss at all. One-by-one removal cannot see this. The fair shares can.

## What can be made in an ablation study?

| Kind | What you do | When |
|---|---|---|
| Leave one out | remove each part of the full method | always |
| Add one by one | start simple, add part after part | shows the way, but depends on the order |
| Replace | put a simple part with the same size in its place | better than removing, because size stays equal |
| All combinations | $2^n$ versions | up to about 8 cheap parts |
| Shares | mean gain over all orders | when parts replace each other |
| By condition | the same table for each load, noise or machine | to say **when** a part is needed |
| Data | half the data, one sensor less, no pretraining | when much comes from the data |

The fair share of part $j$ among $n$ parts:

$$\phi_j=\sum_{S\not\ni j}\frac{|S|!\,(n-|S|-1)!}{n!}\,\bigl[v(S\cup j)-v(S)\bigr]$$

## Plan your own

[lab:ablplan]

For your own data, the [Workbench](#tools-workbench) can take away single features and compare models in the browser.

## Seven rules

1. Remove **one** thing at a time, and name what stands in its place.
2. Tune the smaller version as carefully as the full one.
3. Same splits, same starts, same number of trainings for all versions.
4. Mean **and** scatter. A loss of 0.5 with a scatter of 3 is no loss.
5. Test on machines or conditions that are new.
6. Report parts that did not help.
7. Never choose the final version on the test data.
