# Luck, control and causes

A list of chosen features always looks convincing. These methods ask the awkward questions. Would it look the same with other recordings? How many are on it by luck? Is it a cause, or only a companion?

[lab:selstable]

[lab:selbook kind=control]

## Three different promises

| Method | Promises | Does not promise |
|---|---|---|
| Stability selection | the choice comes back | that it is right. A wrong choice can be stable |
| FDR, knockoffs | few false ones among the chosen | that nothing was missed |
| Markov blanket, invariance | a step towards causes | causes for sure, if something important was not measured |

> **Worked example: false discoveries.** You test 200 features at 5 %. Even if none is useful, expect 200 · 0.05 = 10 "discoveries". Bonferroni asks for p below 0.05/200 = 0.00025 instead.

**Companion or cause?** The oil temperature rises together with wear. It also rises on a hot day. The load changes both. A model for another site should lean on what stays true when the surroundings change. Read more: [transfer to other machines](#learning-transfer).
