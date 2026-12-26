# Write and run Python here

A complete Python, inside your browser. Choose a program or write your own, press **Run**, and see text and plots below. Nothing is sent to a server.

[lab:coderun]

## Three ways to learn with it

1. **Predict, then run.** Read the program and say aloud what it will print. The surprise is where you learn.
2. **Step through it.** The button runs the program line by line. Move the slider and watch how the variables change. Best for loops, decisions and logic.
3. **Break it.** Change a number, delete a colon, misspell a name. The helper explains the error.

## Your data

Add a CSV, MATLAB, WAV or NPY file under *Files* and open it with `load("name")`. The real recordings of this website are one line away:

```python
from mission import recording, feature_table, wind_turbine
x, fs = recording("o1")          # outer race fault, real
X, y, info = feature_table()     # 448 windows, 29 features
days, data = wind_turbine()      # 50 days of a real wind turbine bearing
```

Our own libraries work too: `faultlab`, `signals`, `entropy`, `features`, `learning`, `evaluation` and `prognosis`. Their code is on the [other pages](#code-start).

## What works and what does not

| Works | Does not |
|---|---|
| numpy, scipy, matplotlib, scikit-learn, pandas | torch, tensorflow: too large for a browser |
| files up to some 100 MB | `input()`, starting other programs |
| calculations of seconds to minutes | days of training |

The first start takes a while, because Python itself must be loaded (about 15 MB, scipy adds another 14). After that the browser keeps it. For long work, save the program and run it on your computer with the same results.

> The helper follows fixed rules that we wrote. It is not an AI and does not understand your project. It knows the usual beginner's errors and about fifteen ready pieces of code.
