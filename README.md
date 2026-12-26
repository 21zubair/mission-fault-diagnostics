# Mission Fault Diagnostics

An open university for condition monitoring, fault diagnosis and fault prognosis of rotating machines: from palm-size drones to launch rockets, submarines and wind turbines. A course in six levels, 64 machines with wireframe 3D models, working signal-processing labs, a tested code library with the maths, a catalogue of 113 public datasets and a growing paper library.

**Made with Claude, an AI by Anthropic, under the direction of Zubair Ahmed, for education.** AI can make mistakes: check facts, formulas and code against the original sources. How to cite: see [CITATION.cff](CITATION.cff) or the page *Cite and check*.

**Open the site:** https://21zubair.github.io/mission-fault-diagnostics/

![Start page with machines in space, air, land and sea](docs/home.jpg)

## What is inside

| Section | Folder | Pages |
|---|---|---|
| University | `content/university/`, `data/programme.json` | course path in six levels, resources worldwide with a Chinese part, how to cite |
| Machine atlas | `content/world/`, `data/machines.json` | 64 machines in 7 groups, 30 components and 14 fault types; damage a part, see its spectrum and hear it |
| Machine hangar | `hangar/` | wireframe 3D model of every machine: X-ray, blueprint or solid, take apart, names of parts and frame, hand control |
| Mechanisms | `content/machines/` | bearings, gears, planetary gearboxes, wind turbines, aircraft engines, rotors |
| Signal processing | `content/signals/` | Fourier, envelope, time-frequency, order tracking, wavelets, mode decomposition |
| Features | `content/features/` | statistical features, entropy step by step, multiscale and multivariate |
| Learning | `content/learning/` | machine learning, deep learning, transfer, federated, foundation models, honest evaluation |
| Prognosis | `content/prognosis/` | health indicators, five models of remaining useful life, uncertainty, maintenance decisions |
| Code | `code/`, `content/code/` | signals, entropy, features, learning, deep learning, transfer, federated, fair testing and prognosis in Python; a guide to EntropyHub |
| 3D models | `3d/` | A bearing, a gear pair, a planetary gearbox and a wind turbine drivetrain to turn and take apart, by hand in front of a camera or with a mouse; sources in `3d/SOURCES.md` |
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

1. Describe it in `data/machines.json` with `"drawn": false`, and in `hangar/anatomy.json`.
2. Build its wireframe in `hangar/` from the shapes in `hangar/kit.js`, with the same part ids. Give frame parts a sentence in `hangar/frame.json`.
3. Save a picture as `hangar/thumbs/<id>.webp` (black lines on a transparent background).
4. Run `python tools/validate.py`.

A cartoon is optional: draw it in `assets/js/art.js`, add the position `at` of each part, and remove `"drawn": false`.

Colours live at the top of `assets/css/site.css`, one tint per section. The four looks (bright, GitHub light, GitHub dark, stealth) and the hover effects are in `assets/css/themes.css`.

## Change the code library

Each file in `code/` runs by itself. A page shows a function with `[code:entropy.py#sample]` and a saved output with `[out:entropy]`. After a change run the file, save what it prints in `code/output/`, and run `python -m unittest discover tests`.

## Run it on your computer

```bash
python -m http.server
```

Then open http://localhost:8000. Before you push: `python tools/validate.py`, `python tools/check_app.py` and `node --test tests/*.test.js`.

## Licence

Code and text: MIT, Zubair Ahmed. Third-party parts are listed in [THIRD_PARTY.md](THIRD_PARTY.md). Datasets and papers belong to their authors.
