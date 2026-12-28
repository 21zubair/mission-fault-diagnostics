# Where the 3D parts come from

- **Machines** (`models.js`, `parts.js`, `kin.js`): built in code from dimensions, such as tooth numbers and ball size. They are teaching models, not drawings of real products. The signals are simulated.
- **Brain** (`brain/brain.json`): the fsaverage5 average surface from FreeSurfer with the Desikan-Killiany regions, and the deep structures, taken from the ENIGMA Toolbox and thinned out for the web. It is an average of many people, not one person, and not for medical use.
  - ENIGMA Toolbox: https://enigma-toolbox.readthedocs.io, Lariviere et al., Nature Methods 18, 698 (2021)
  - FreeSurfer: https://surfer.nmr.mgh.harvard.edu
  - Regions: Desikan et al., NeuroImage 31, 968 (2006)
- **Hand tracking** (`../assets/vendor/hands`): MediaPipe Hands by Google, Apache License 2.0. It runs in the browser. No video leaves the device.
- **3D drawing** (`../assets/vendor/three`): three.js, MIT License.
- **Face and eyes** (`../assets/vendor/face`): MediaPipe Face Mesh by Google, Apache License 2.0. **Speech** (`../assets/vendor/speech`): PocketSphinx, BSD-type licence. Both run in the browser; no picture and no sound leaves the device.
