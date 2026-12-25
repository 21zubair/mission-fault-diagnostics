# Mission Fault Diagnostics

An open learning platform for fault diagnosis of rotating machines: bearings, gearboxes, wind turbines and aircraft engines. Animated machines, working signal-processing labs, a catalogue of 107 public datasets and a growing paper library.

**Open the site:** https://21zubair.github.io/mission-fault-diagnostics/

![Start page with an animated bearing](docs/home.jpg)

## What is inside

| Section | Folder | Pages |
|---|---|---|
| Machines | `content/machines/` | bearings, gears, planetary gearboxes, wind turbines, aircraft engines, rotors |
| Signal processing | `content/signals/` | Fourier, envelope, time-frequency, order tracking, wavelets, mode decomposition |
| Features | `content/features/` | statistical features, entropy step by step, multiscale and multivariate |
| Learning | `content/learning/` | machine learning, deep learning, transfer, federated, foundation models, honest evaluation |
| Datasets | `content/datasets/`, `data/datasets.json` | catalogue, how to choose, heterogeneous data |
| Research | `content/research/`, `data/papers.json` | library, state of the art, reading order |

The labs compute real algorithms on simulated signals in your browser. There is no server, no tracking and nothing to install.

## Add a paper

- Open an issue with the **Add a paper** form. A DOI is enough; authors, journal and year are looked up. Issues from the owner and collaborators are added automatically.
- Or run `python tools/add_paper.py <DOI> --topic entropy --summary "In your own words"`.

Link papers, do not upload publisher PDFs. The folder `private/` is ignored by Git, for copies on your own computer.

## Change a page

Edit the Markdown file in `content/`. Formulas use `$...$` and `$$...$$`. A line `[lab:bearing]` places a lab. To add a page, create the file and list it in `data/topics.json`.

## Run it on your computer

```bash
python -m http.server
```

Then open http://localhost:8000. Before you push: `python tools/validate.py` and `node --test tests/*.test.js`.

## Licence

Code and text: MIT, Zubair Ahmed. Third-party parts are listed in [THIRD_PARTY.md](THIRD_PARTY.md). Datasets and papers belong to their authors.
