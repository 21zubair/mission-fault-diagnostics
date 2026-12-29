# Do your own parameter study

A parameter study answers three questions: does this setting matter, which value is safe, and how large is the area in which nothing changes. Here is the way, from the plan to the figure.

[lab:fig kind=params-design]

## Seven steps

1. **Write the question in one sentence.** "How does the window length change the score of these features on bearings that were never seen?"
2. **Fix the split.** Whole machines, bearings or recordings stay together. Lock one part away for the end.
3. **List the settings** and give each a range from the [table](#params-overview). Take steps of two, three or ten.
4. **Choose the plan** (see below).
5. **Repeat** each point with several splits and several starting values.
6. **Draw** mean and scatter. Mark the area within one scatter of the best.
7. **Open the locked part once**, with one setting. Report that number.

## Which plan?

| Plan | Runs for 5 settings with 5 values | Good for | Weak point |
|---|---|---|---|
| One at a time | 21 | learning what each setting does | misses settings that work together |
| Full grid | 3,125 | two settings | grows too fast |
| Random points | 60 | three to ten settings | needs a picture for each setting |
| Search with a model (Bayesian) | 30 to 60 | slow trainings | hides how flat the top is |
| Take one part away (ablation) | one run for each part | showing that a part is needed | says nothing about values |

**Why 60 random points?** The chance that none of 60 lands among the best 5 percent is 0.95⁶⁰ = 0.046. So with 95 percent certainty at least one does, whatever the number of settings.

## How many repeats?

If the scatter between repeats is *s* and you want to see a difference *d*, you need about $n = 16\,(s/d)^2$ repeats for each method.

**Example.** Scatter 2 percent, difference 2 percent: 16 repeats. Difference 1 percent: 64 repeats. With 5 repeats you can only trust differences of nearly twice the scatter.

## Mistakes that we meet most often

- The new method is tuned for a week, the old one runs with its standard values.
- The best point of the test data is reported as the result.
- Only accuracy is shown, although the classes are unequal.
- Window length and number of windows change together, and nobody says so.
- The figure begins at 95 percent, so that a scatter looks like progress.

## Checklist for a paper

- [ ] Table with all settings, their ranges and the chosen values
- [ ] The rule by which they were chosen, and with which data
- [ ] The same number of tries for every method
- [ ] Mean and scatter over splits and over starting values
- [ ] One figure for each important setting, with its flat area
- [ ] Time for training and for one decision
- [ ] Code and split published

Try it now: load your own table into the [benchmark](#tools-benchmark) or your own signal into the [workbench](#tools-workbench).
