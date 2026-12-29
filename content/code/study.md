# Code for a full study

The same study as in the [Workbench](#tools-workbench), as one Python file and one MATLAB file: windows, features of four domains, features in sequence, an honest test, ablation and tables.

[lab:fig kind=code-study]

| | Python | MATLAB |
|---|---|---|
| File | [`fault_study.py`](code/study/fault_study.py) and [`faultlab.py`](code/python/faultlab.py) | [`fault_study.m`](code/matlab/fault_study.m) and the other files of its [folder](https://github.com/21zubair/mission-fault-diagnostics/tree/main/code/matlab) |
| Needs | numpy, scipy; matplotlib for pictures | no toolbox |
| Try it | `python fault_study.py` | `fault_study` |

**Checked:** on real bearing recordings, Python and MATLAB give the numbers of the Workbench: 457 features of one window and every test of 15 ablation variants, equal to at least 9 digits. The MATLAB file was run in GNU Octave 11.3, not in MATLAB itself.

## Without installing anything: Google Colab

Open [colab.research.google.com](https://colab.research.google.com/), make a new notebook, paste this into the first cell and press the play button:

```bash
!git clone -q https://github.com/21zubair/mission-fault-diagnostics
%cd mission-fault-diagnostics/code/study
!python fault_study.py
```

For your own data, upload a ZIP file with the folder button on the left, then:

```bash
!unzip -q /content/my_data.zip -d /content
!python fault_study.py /content/my_data --fs 12000 --win 2048
```

## On your computer: Python

1. Install Python from [python.org](https://www.python.org/downloads/). Tick *Add Python to PATH* on Windows.
2. Put `fault_study.py` and `faultlab.py` into one folder.
3. Open a terminal in this folder and type:

```bash
pip install numpy scipy matplotlib
python fault_study.py my_data --fs 12000
```

`my_data` holds one sub-folder for each state, for example `healthy` and `inner race`.

| Option | Meaning | If you leave it out |
|---|---|---|
| `--fs 12000` | samples per second | read from WAV files |
| `--win 2048` | window length | 2048 |
| `--overlap 0.5` | overlap of the windows | 0 |
| `--per-file 30` | windows from each recording, at most | 30 |
| `--views scale,hier,band,env` | other versions of the window, or `none` | `scale,band` |
| `--most 15` | features, at most | 15 |
| `--channels 0,1,2` | columns to use | 0, the first one |
| `--settings settings.json` | the settings you saved in the Workbench | |
| `--out results` | folder for the tables | `results` |

## On your computer: MATLAB

Download the folder `code/matlab`, open it in MATLAB, and type:

```matlab
R = fault_study('C:\my_data', 12000);
R = fault_study('C:\my_data', 12000, 'win', 1024, 'views', {'scale', 'hier'}, 'channels', [1 2]);
bar(100 * mean(R.ablation, 2)), set(gca, 'XTick', 1:numel(R.variants), 'XTickLabel', R.variants)
```

## What you get

| File | Holds |
|---|---|
| `features.csv` | every window with all features, its recording and its class |
| `sequence.csv` | the features in the order in which they were added |
| `ablation.csv`, `ablation.tex` | every variant with mean, spread, change and the number of tests in which it was worse (LaTeX from Python only) |
| `sequence.png`, `ablation.png` | two pictures (Python only) |

## Change it for your own idea

**Your own filter.** Write it into `prepare`. It runs before the windows are cut:

```python
def prepare(x, fs):
    from scipy.signal import butter, sosfiltfilt
    x = sosfiltfilt(butter(4, [500, 5000], "bandpass", fs=fs, output="sos"), x)
    return x - x.mean(), fs
```

**Your own feature.** Add one line to the dictionary of its domain. It then goes through scales, bands, selection and ablation by itself:

```python
def entropy_features(x, fs):
    ...
    return {"My new entropy": my_entropy(x), "Permutation entropy": ...}
```

**Your own ablation.** Each variant is one line: group, name, columns, number of features:

```python
V += [("My idea", "Without my new entropy", [i for i, n in enumerate(names) if "My new entropy" not in n], most)]
```

## How the parts work together

| Part | Function | Idea |
|---|---|---|
| Other versions of the window | `views` | one formula, many scales and bands |
| Candidates | `mrmr` | much information about the class, little repeated |
| Order | `add_in_sequence` | always add the feature that helps most in an inner test |
| Honest number | `test` | scale, choose and learn again inside every test |
| Groups | `recording_folds` | no recording is in training and test |

The classifier is a linear discriminant with a small ridge, written out in ten lines. For other classifiers take `features.csv` and the [classifier page](#code-learning), or choose them in the Workbench.

More features live only in the Workbench: it has 165 formulas, the files here 52, with the same numbers. *Save the features* gives you all of them as a table.
