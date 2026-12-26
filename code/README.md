# Code for your own work

The same methods in Python and MATLAB, with the same names. MIT licence.

- `python/faultlab.py`: load WAV, MATLAB, CSV and NPY files; fault frequencies; spectrum and envelope; the 29 features of the website; permutation, sample, dispersion, multiscale and multivariate dispersion entropy; Lempel–Ziv complexity; a bearing-wise test. Needs numpy and scipy. Demo: `python code/python/faultlab.py`
- `matlab/`: the same, one function per file, no toolbox needed. Demo: open the folder and run `demo_outer_race`.

**Checked:** Python against the website's reference values (`tests/test_faultlab.py`). The MATLAB files were run in GNU Octave 11.3 and gave the same numbers as Python (`tests/octave_check.m`). They were not run in MATLAB itself.
