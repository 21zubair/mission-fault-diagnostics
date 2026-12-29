# A full study without writing code

From recordings to a table for your paper, in the browser. No MATLAB, no Python, nothing to install. Your files stay on your computer.

[lab:fig kind=tools-guide]

> Quick way: open the [Workbench](#tools-workbench), press **Real bearings, 1 sensor**, then **Do all steps for me**. After about a minute you have a result, an ablation study and a report.

## Before you start: sort your files

| You need | Example |
|---|---|
| One folder with a sub-folder for each state | `my_data/healthy`, `my_data/inner race`, `my_data/outer race` |
| At least two, better five recordings of each state | made on other days or with other bearings |
| The sampling rate | 12,000 samples per second |
| The shaft speed and bearing size, if you know them | only for features that look for fault lines |

Files can be CSV, TXT, MATLAB, WAV or NPY. A single recording for each state also works, but then the test is easier than real life.

## Eight steps in the Workbench

1. **Your data.** Press *Choose a folder*. Check the class names in the table.
2. **Sensors.** Enter the sampling rate if it was not found. Tick the channels to use.
3. **Signal processing.** Start with *Remove the mean* only. Add a filter later and let the ablation study tell you whether it helps.
4. **Windows and features.** One window should hold at least three turns of the shaft. Tick domains, families or single features.
5. **Learning and testing.** Keep *Linear discriminant* and *Automatic: the strictest possible* for the first round.
6. **Features in sequence.** Press *Find the features*. Read which domain is strong and how many features are enough.
7. **Result.** Press *Use this way of choosing in the result*, then *Run*. This is the number to report.
8. **Ablation.** Tick what you want to compare and press *Compare*. Save the table as CSV or LaTeX.

## How to choose among thousands of features

There are 165 formulas here, more than twenty of them entropies. Each formula for size, shape, entropy and fractals can also be computed on averaged scales, on low and high branches, on frequency bands and on the envelope. With everything ticked, one sensor gives 819 numbers for each window and three sensors give 2,475. Nobody can choose from such a list by eye. Go in this order:

| Step | Question | What the Workbench does |
|---|---|---|
| 1. Clean | Which features say nothing or repeat others? | removes constant ones and copies with a correlation above 0.99 |
| 2. Compare domains | Is the message in time, frequency, time-frequency or in the disorder? | tests every domain alone |
| 3. Rank | Which single features separate the states? | gives the share of the differences that the classes explain |
| 4. Add in sequence | Which ones work together? | adds the feature that helps most, again and again |
| 5. Stop | How many are enough? | stops when three more bring nothing |

A feature that is weak alone can be strong together with another one, and two strong ones can say the same. That is why step 3 is not enough and step 4 follows.

## Which domain first?

| What you expect | Start with | Why |
|---|---|---|
| Hits: a spall, a broken tooth | Time (kurtosis, crest factor), envelope | short peaks |
| Unbalance, bent shaft, looseness | Frequency | lines at the shaft speed |
| Bearing damage under strong gear noise | Envelope and repetition, time-frequency | the hits hide in one band |
| Changing speed or load | Time-frequency, samples per turn | the lines move |
| Slow wear, many small sources | Entropy and complexity | the order of the signal changes before its size |
| You do not know | all four, then step 2 above | let the data answer |

These are starting points from experience in the field, not laws. Your own data decide.

### Settings of the entropies

- **Window length.** Patterns of length $m$ with $c$ classes have $c^m$ forms. Take a window with far more samples than forms. With $m=3$ and $c=4$ there are 64 forms, so 2,048 samples are plenty.
- **Scales.** Scale 5 leaves one fifth of the samples. Do not go so far that fewer than a few hundred remain.
- **Compare fairly.** Give each entropy the same windows, the same classifier and the same tests.

## How to do an ablation study

An ablation study takes one part away and looks at what happens. It answers the question of every reviewer: is this part needed?

1. **Fix everything**: the data, the windows, the tests and the classifier.
2. **Run the complete method.** This is the first row of the table.
3. **Change one thing only**, run again, and write down the change.
4. **Put it back** before you change the next thing.

| Comparison in the Workbench | The question it answers |
|---|---|
| Only one domain | How far does this domain get alone? |
| All but one domain | Do we lose something without it? |
| Domains added one after the other | Does each addition pay off? |
| Without scales, branches, bands, envelope | Is this extra work worth it? |
| Number of features | Would fewer do? |
| Signal processing steps, window length, channels | Which choice in the beginning matters? |
| Classifiers | Does the result depend on the method of learning? |

### Reading the table

- Look at the **change** and at the **spread** together. A change smaller than the spread can be chance.
- Look at the column *worse in tests* of the CSV file. Worse in five of five tests is a much stronger sign than a large change in one.
- If nothing changes when you take a part away, that part is not needed. Say so. A simpler method is a good result.
- If a simple baseline is as good as the full method, report that too.

### Three mistakes that make a result too good

1. Windows of one recording in training **and** test. The Workbench keeps whole recordings apart when it can.
2. Choosing features with all data and testing afterwards. The Workbench chooses again inside every test.
3. Trying fifty variants and reporting the best one only. Report all of them, and confirm the best with new recordings.

## For your paper

*Save the report* gives you one file with the results, the tables and a draft of the method section with your real settings. Read it critically and put it into your own words. *Table for a paper* gives LaTeX.

If you want the same study as a program, for many datasets or for reviewers, take the [code for a full study](#code-study). It gives the same numbers.
