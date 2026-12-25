# Mission Fault Diagnostics

An open learning platform for fault diagnosis of rotating machines: from palm-size drones to launch rockets, submarines and wind turbines. An animated atlas of 42 machines, working signal-processing labs, a catalogue of 113 public datasets and a growing paper library.

**Open the site:** https://21zubair.github.io/mission-fault-diagnostics/

![Start page with machines in space, air, land and sea](docs/home.jpg)

![An induction motor cut open, and a spall on a bearing ring, both in 3D](docs/anatomy.jpg)

## What is inside

| Section | Folder | Pages |
|---|---|---|
| Machine atlas | `content/world/`, `data/machines.json` | 42 machines in 7 groups, 30 components and 14 fault types, all with animated drawings; damage a part, see its spectrum and hear it |
| 3D anatomy | `content/anatomy/`, `data/anatomy.json` | 6 components in 3D with 56 faults: take apart, cut open, look at the damage, read its three graphs |
| Mechanisms | `content/machines/` | bearings, gears, planetary gearboxes, wind turbines, aircraft engines, rotors |
| Signal processing | `content/signals/` | Fourier, envelope, time-frequency, order tracking, wavelets, mode decomposition |
| Features | `content/features/` | statistical features, entropy step by step, multiscale and multivariate |
| Learning | `content/learning/` | machine learning, deep learning, transfer, federated, foundation models, honest evaluation, metrics, result figures |
| Datasets | `content/datasets/`, `data/datasets.json` | catalogue, how to choose, heterogeneous data |
| Research | `content/research/`, `data/papers.json` | library, state of the art, reading order |

The labs compute real algorithms on simulated signals in your browser. There is no server, no tracking and nothing to install.

## Add a paper

- Open an issue with the **Add a paper** form. A DOI is enough; authors, journal and year are looked up. Issues from the owner and collaborators are added automatically.
- Or run `python tools/add_paper.py <DOI> --topic entropy --summary "In your own words"`.

Link papers, do not upload publisher PDFs. The folder `private/` is ignored by Git, for copies on your own computer.

## Change a page

Edit the Markdown file in `content/`. Formulas use `$...$` and `$$...$$`. A line `[lab:bearing]` places a lab. To add a page, create the file and list it in `data/topics.json`.

## Add a machine

1. Draw it in `assets/js/art.js` (a 240 × 160 box; wrap each part in `q('part-id', ...)`).
2. Describe it in `data/machines.json` with the same part ids and the position `at` of each part.
3. Run `python tools/validate.py`.

Colours live at the top of `assets/css/site.css`, one tint per section.

## Add a 3D fault

1. Describe it in `data/anatomy.json`: text, group, and a `sig` recipe for the simulated vibration (see the top of `assets/js/sim.js`).
2. Add the same id under `faults` of the component in `assets/js/anatomy/models.js`. `patch(surface, material, kind, severity)` paints the damage; the kinds are in `assets/js/anatomy/surface.js`.
3. Run the checks below.

All signals and sounds on the site are simulated. They teach patterns; they are not measurements.

## Run it on your computer

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Then open http://127.0.0.1:8000. Before you push: `python tools/validate.py` and `node --test tests/*.test.js`.

## Licence

Code and text: MIT, Zubair Ahmed. Third-party parts are listed in [THIRD_PARTY.md](THIRD_PARTY.md). Datasets and papers belong to their authors.
