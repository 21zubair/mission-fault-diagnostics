# Mission Fault Diagnostics

An open learning platform for fault diagnosis of rotating machines: from palm-size drones to launch rockets, submarines and wind turbines. An animated atlas of 42 machines, working signal-processing labs, a catalogue of 113 public datasets and a growing paper library.

**Open the site:** https://21zubair.github.io/mission-fault-diagnostics/

![Start page with machines in space, air, land and sea](docs/home.jpg)

## What is inside

| Section | Folder | Pages |
|---|---|---|
| Machine atlas | `content/world/`, `data/machines.json` | 42 machines in 7 groups, 30 components and 14 fault types, all with animated drawings; damage a part, see its spectrum and hear it |
| Mechanisms | `content/machines/` | bearings, gears, planetary gearboxes, wind turbines, aircraft engines, rotors |
| Signal processing | `content/signals/` | Fourier, envelope, time-frequency, order tracking, wavelets, mode decomposition |
| Features | `content/features/` | statistical features, entropy step by step, multiscale and multivariate |
| Learning | `content/learning/` | machine learning, deep learning, transfer, federated, foundation models, honest evaluation |
| 3D models | `3d/` | A bearing, a gear pair, a planetary gearbox, a wind turbine drivetrain and a brain to turn and take apart, by hand in front of a camera or with a mouse; sources in `3d/SOURCES.md` |
| Trainer app | `app/` | 21 short lessons with labs and quizzes, a review mode and a toolbox; installs on phones and laptops and works offline |
| Datasets | `content/datasets/`, `data/datasets.json` | catalogue, how to choose, heterogeneous data |
| Research | `content/research/`, `data/papers.json`, `data/latest.json` | library, new papers every day, state of the art, reading order |

The labs compute real algorithms on simulated signals in your browser. There is no server, no tracking and nothing to install.

## New papers, every day

The workflow **Find new papers** runs every morning. It asks Crossref and arXiv for papers on fault diagnosis of rotating machines and lists them on the page [New papers](https://21zubair.github.io/mission-fault-diagnostics/#research-latest). These entries are found by a program and not checked by a person; the library itself changes only when you add a paper. The search words are at the top of `tools/find_papers.py`.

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

## Run it on your computer

```bash
python -m http.server
```

Then open http://localhost:8000. Before you push: `python tools/validate.py`, `python tools/check_app.py` and `node --test tests/*.test.js`.

## Licence

Code and text: MIT, Zubair Ahmed. Third-party parts are listed in [THIRD_PARTY.md](THIRD_PARTY.md). Datasets and papers belong to their authors.
