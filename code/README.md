# Code for your own work

The same methods in Python and MATLAB, with the same names. MIT licence.

- `python/faultlab.py`: load WAV, MATLAB, CSV and NPY files; fault frequencies; spectrum and envelope; the 29 features of the website; permutation, sample, dispersion, multiscale and multivariate dispersion entropy; Lempel–Ziv complexity; a bearing-wise test. Needs numpy and scipy. Demo: `python code/python/faultlab.py`
- `matlab/`: the same, one function per file, no toolbox needed. Demo: open the folder and run `demo_outer_race`.

- `study/fault_study.py` and `matlab/fault_study.m`: a complete study with features of four domains, features in sequence, an honest test and ablation. Start: `python code/study/fault_study.py`. Same numbers as the Workbench of the website (`tests/test_study.py`, `tests/octave_study.py`).

**Checked:** Python against the website's reference values (`tests/test_faultlab.py`). The MATLAB files were run in GNU Octave 11.3 and gave the same numbers as Python (`tests/octave_check.m`). They were not run in MATLAB itself.
