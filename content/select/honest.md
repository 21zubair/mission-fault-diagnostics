# Choose without cheating

Take random numbers. Give half of the rows the label "broken". Choose the best ten of 500 columns, then test. What do you expect?

[lab:selleak]

If the choice saw all labels, the test is no longer a test. Ambroise and McLachlan [showed this in 2002](https://doi.org/10.1073/pnas.102102699) for gene data. It happens with vibration features in the same way.

## The right order

1. **Split by machine or recording** before anything else. Windows of one recording are brothers.
2. In each training part: standardise, choose, train.
3. Number of features and limits are chosen in a **second, inner** split.
4. Test on the outer part. Once.
5. At the end choose again on all data. That is the list you report, and its quality is the number from step 4.

Step 5 surprises many: each part may have chosen other features. That is normal. Report how often each one came back.

## What to write in a paper

- [ ] How many features before and after, and who fixed the number?
- [ ] Was the choice repeated inside every part of the cross-validation?
- [ ] Are whole recordings, and if possible whole machines, kept apart?
- [ ] How alike are the choices? Give the [index of Nogueira and colleagues](https://jmlr.org/papers/v18/17-514.html).
- [ ] The result with all features, and with as many features drawn by chance.
- [ ] For searches: how many sets were tested, and how many seeds?

## Small mistakes that change the result

- **Forgotten scaling.** ReliefF, LASSO, RFE with weights and everything with distances need standardised features.
- **p-values from overlapping windows.** A thousand windows of ten recordings are about ten independent examples.
- **Rare faults.** With 95 % healthy windows accuracy rewards a set that finds nothing. Use [macro F1 or balanced accuracy](#measures-confusion) as the judge.
- **Too much tuning on one test set.** Each look uses it up a little. See [Cawley and Talbot 2010](https://jmlr.org/papers/v11/cawley10a.html).
