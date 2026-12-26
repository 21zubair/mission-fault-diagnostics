# Real recordings

These files are used by the labs. They are **not** covered by the MIT licence of the code.

| File | Origin | Licence |
|---|---|---|
| `mfpt/*.wav`, `mfpt.json` | MFPT bearing fault data, provided by Eric Bechhoefer, from https://github.com/mathworks/RollingElementBearingFaultDiagnosis-Data | CC BY-NC-SA 4.0, https://creativecommons.org/licenses/by-nc-sa/4.0/ |
| `wind.json` | Wind turbine high-speed bearing data, provided by Eric Bechhoefer (Green Power Monitoring Systems), from https://github.com/mathworks/WindTurbineHighSpeedBearingPrognosis-Data | CC BY-NC-SA 4.0, as above |
| `cmapss.json` | NASA C-MAPSS turbofan degradation simulation: A. Saxena, K. Goebel, D. Simon, N. Eklund (2008), NASA Ames Prognostics Data Repository | published by NASA for research use |

Changes: the bearing recordings were low-pass filtered, resampled to 24,414 Hz, cut to 2 s and stored with 16 bits (multiply by `scale` to get g). The wind turbine file holds features and order-tracked envelope spectra, not the signals. The engine file holds the 14 sensors that change, as 16-bit integers.

For research, please download the originals.
