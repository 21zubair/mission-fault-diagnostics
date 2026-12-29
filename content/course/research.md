# 38. Where research stands, and your own project

You know the craft now. The last chapter asks what nobody can do well yet, and how you add something to it yourself.

[lab:concept kind=course-research]

The bars show how many titles on each subject our library robot found up to December 2026. They count titles, not quality.

## What works well today

- Naming a known fault on a known bearing at steady speed. Physics alone can do it.
- Noticing that a machine has changed, if enough healthy data exist.
- Remaining life on simulated engines.

## What is still open

| Open question | Why it is hard | Chapter to build on |
|---|---|---|
| Faults on a machine that was never seen | every housing sounds different | [28](#course-transfer) |
| Few or no labels | nobody breaks machines for us | [25](#course-learn) |
| Several faults at once | their signs mix and hide each other | [22](#course-detective) |
| "I do not know" | networks always give a name | [26](#course-fair) |
| Forecasts with an honest range | few complete lives | [32](#course-update) |
| Reasons that a mechanic accepts | a network cannot say why | [27](#course-deep) |
| Large models for machines | vibration data are small and scattered | [27](#course-deep) |
| Proof in a plant over years | takes years, and firms keep silent | [36](#course-system) |

## New this month

These lists are renewed every night. Begin with reviews: they save you weeks.

[lab:newest kind=all]

[lab:newest kind=compound]

## A project in eight steps

1. **One question**, in one sentence with a question mark. "Can order features replace adaptation when only the speed changes?"
2. **One dataset** that can answer it, with several real bearings for each fault. The [catalogue](#datasets-catalogue) shows how each set was made.
3. **The split, before the method.** Write it down before you see a result.
4. **A simple method first:** envelope features and nearest neighbours.
5. **Your idea**, changed in one point only.
6. **Take it apart again** (ablation): what happens without each piece?
7. **Test the difference** against chance.
8. **Write honestly**, with the place where it fails.

## Is it really better? Worked example

[lab:solved kind=course-research]

[code:evaluation.py#corrected_t_test]

## Read a paper in ten minutes

Title, figures, table of results. Then one question: **how was the split made?** If you do not find the answer, be careful with the numbers. Then the last paragraph before the conclusion, where honest authors hide the limits.

## Check yourself

[lab:ask kind=course-research]

You have finished the course. Go on with [start reading](#research-start), [open calls for papers](#research-calls), [contests](#live-compete), or [your own data in the workbench](#tools-workbench).
