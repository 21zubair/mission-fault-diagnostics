# All methods in eight stages

From the raw signal to the decision: every method on this site has a place in one of eight stages. Open a stage, choose a method, and read what it does.

[view:stack]

## How to use the map

Nobody needs all of them. A good system takes **one or two methods from each stage**, and each has to earn its place in a test.

| Your case | Clean | Numbers | Learn | Trust |
|---|---|---|---|---|
| One pump, no fault data | band filter | RMS, kurtosis, envelope lines | T² with an alarm limit | trend and inspection |
| Bearing test rig, 10 classes | envelope band | 5 to 15 features | discriminant or forest | split by bearing |
| Wind farm, 50 turbines | order tracking | sideband features, SCADA residuals | healthy-data model for each turbine, shared by federated learning | compare with neighbours |
| New machine, old data from another | the same steps for both | features scaled to healthy | domain adaptation | a few labels from the new machine |
| Aircraft engine fleet | snapshots at the same flight phase | gas path residuals | life model with uncertainty | limits from the maker |

## What to report

1. Results with **each stage removed once** (an ablation). If nothing changes without it, leave it out.
2. A simple baseline: three features and a linear model.
3. The split: which machines, bearings, loads and days are only in the test set?
4. Mean and scatter over several seeds.

The searchable list with filters is [here](#tools-methods), the 208 features are in the [feature atlas](#features-atlas).

## What new methods have done so far

[lab:progress kind=classic]

All stages on one page: [progress of the methods](#research-progress). What is still missing: [research gaps](#research-gaps). How far each setting matters: [parameter studies](#params-models).
