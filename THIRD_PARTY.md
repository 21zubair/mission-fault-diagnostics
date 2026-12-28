# Third-party material

| Part | Source | Licence |
|---|---|---|
| Facts for the entries with `"src": "bauler"` in `data/datasets.json` | awesome-bearing-dataset and BearingDatasets by Victor Bauler, https://github.com/VictorBauler | MIT, text below |
| Formula rendering | KaTeX 0.16.11 | MIT, `assets/vendor/katex/LICENSE` |
| Markdown rendering | marked 14.1.3 | MIT, `assets/vendor/marked-LICENSE.txt` |
| 3D graphics | three.js 0.170.0, with OrbitControls and RoomEnvironment | MIT, `assets/vendor/three/LICENSE` |
| Fonts | Barlow | SIL OFL 1.1, `assets/fonts/OFL.txt` |
| Bearing and wind turbine recordings in `data/real/` | Eric Bechhoefer, via MathWorks on GitHub | CC BY-NC-SA 4.0, see [data/real/README.md](data/real/README.md) |
| Engine data in `data/real/cmapss.json` | NASA Ames Prognostics Data Repository | published by NASA, see the same file |

All other datasets and all papers are only linked. Each keeps its own licence.

## Licence of awesome-bearing-dataset

```
MIT License

Copyright (c) 2024 VictorBauler

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Added with the hangar, the looks and the code library

- three.js, MIT License, `assets/vendor/three/`
- MediaPipe Hands by Google, Apache License 2.0, `assets/vendor/hands/`
- Saira Extra Condensed and Saira Semi Condensed (Omnibus-Type), and JetBrains Mono (JetBrains), SIL Open Font License 1.1, `assets/fonts/`. Agency FB is a commercial font and is not included; the stealth look uses it only when it is installed on the visitor's device.
- EntropyHub (M. W. Flood and B. Grimm), Apache License 2.0. Not included. `code/entropyhub_tour.py` calls it, and the test compares results with it.

## Added with the code window

`assets/vendor/pyodide/` holds Python for the browser, unchanged from the official release 314.0.8 of Pyodide (https://github.com/pyodide/pyodide), with these packages. Each `.whl` file contains its own licence text.

- Pyodide, Mozilla Public License 2.0; Python 3.14, PSF License
- NumPy, SciPy, scikit-learn, pandas, joblib, threadpoolctl, contourpy, kiwisolver, cycler: BSD 3-Clause
- Matplotlib: Matplotlib license (PSF style)
- fontTools, pytz, six, pyparsing: MIT; Pillow: MIT-CMU; packaging and python-dateutil: Apache 2.0 or BSD

## Added with eye signs and voice

- MediaPipe Face Mesh by Google (npm `@mediapipe/face_mesh` 0.4.1633559619), Apache License 2.0, `assets/vendor/face/`
- PocketSphinx and SphinxBase (Carnegie Mellon University), BSD-type licence, compiled for the browser as pocketsphinx.js by Sylvain Chevalier, MIT License, `assets/vendor/speech/`. Two changes: the small built-in voice model was taken out, and conversions from decimal numbers to integers now saturate instead of stopping the program.
- US English acoustic model by Alpha Cephei Inc., BSD-type licence, text in `assets/vendor/speech/README-model`; words from the CMU Pronouncing Dictionary, BSD-type licence, `assets/vendor/speech/words.dict`
