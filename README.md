# Mission Fault Diagnostics

An open encyclopedia and course for condition monitoring, fault diagnosis and fault prognosis of rotating machines, from palm-size drones to launch rockets, submarines and wind turbines: theory with equations, more than 100 machines in 3D, labs that calculate on **real recordings** or on **your own files**, Python that runs in the browser, machine learning, remaining useful life, a tested code library in Python and MATLAB, 119 public datasets and a growing paper library.

**Made with Claude, an AI by Anthropic, under the direction of Zubair Ahmed, for education.** AI can make mistakes: check facts, formulas and code against the original sources. How to cite: see [CITATION.cff](CITATION.cff) or the section below.

**Open the site:** https://21zubair.github.io/mission-fault-diagnostics/

![Start page with machines in space, air, land and sea](docs/home.jpg)

![An induction motor cut open, and a spall on a bearing ring, both in 3D](docs/anatomy.jpg)

![Four of the 33 component types in 3D: spherical roller bearing, bevel gears, permanent magnet motor, Francis turbine runner](docs/types.jpg)

![Real measurements: a bearing fault grows over 50 days in a wind turbine](docs/realdata.jpg)

## Please link to this website if you use it

You may use the text, figures, animations, 3D models, code and lists for free. **If you use anything from here, please give the reference link:**

> Ahmed, Z.: *Mission Fault Diagnostics: an open encyclopedia of fault diagnosis and prognosis of rotating machines.* 2026. https://21zubair.github.io/mission-fault-diagnostics/

GitHub shows a ready citation under **Cite this repository** (from `CITATION.cff`), and the page [Cite and check](https://21zubair.github.io/mission-fault-diagnostics/#university-cite) has BibTeX. Please also cite the original papers and datasets.

## What is inside

| Section | Folder | Content |
|---|---|---|
| Introduction | `content/intro/` | what diagnosis is, one full example on real bearings, knowledge-based, model-based and data-driven methods |
| Measurement | `content/measure/`, `assets/js/course.js` | first course chapter: 13 animated sensors, mounting, converter, 12 exercises with fresh numbers |
| University | `content/university/`, `data/programme.json` | course path in seven levels, resources worldwide with a Chinese part, how to cite |
| Real failures | `data/cases.json` | accidents and breakdowns with their causes, each with a public source |
| Register by name | `data/register.json`, `data/missions.json`, `assets/js/labs/aerospace.js` | 799 aircraft, rockets, missiles, wind turbines, spacecraft, ships, submarines and tanks by official name, 340 with their ICAO designator; 215 space missions with sourced failures of mechanisms; how they are kept healthy |
| Workbench | `assets/js/bench.js`, `benchworker.js`, `labs/workbench.js` | own data: detection, 17 steps, features, five kinds of learning, ablation |
| Neural networks | `content/nets/`, `assets/js/nn.js`, `labs/nets.js` | 18 networks trained in the browser, engine with checked gradients |
| Agentic AI | `content/agents/`, `labs/agent.js` | an agent on real recordings, team, code, newest methods |
| References | `data/refs.json`, `tools/build_refs.py`, `labs/library.js` | 2,900 papers by method and by researcher, dataset matching |
| Machines by name in 3D | `hangar/byname.js`, `data/dims.json` | 799 names, 762 with sizes (116 from the FAA table, the rest general knowledge), shapes built by a program, tested in `tests/byname.test.js` |
| Languages | `assets/js/lang.js`, `data/lang.json` | Menus, titles and buttons in eight languages; long texts through Google Translate only after a click; tested in `tests/lang.test.js` |
| Webinars, tutorials, meetings | `data/events.json`, lab `events` | Upcoming events with the visitor's own time and calendar files; conferences come from `data/calls.json`; tested in `tests/events.test.js` |
| Mission game | `mission/` | A machine is down, six specialists and a commander with questions; rules in `engine.js`, new questions every time in `quiz.js`, nine languages with Chinese idioms in `tongues.js`, tested in `tests/mission.test.js` and `tests/quiz.test.js` |
| Digital twins | `assets/js/twin.js`, `assets/js/labs/twin3d.js` | Eight simulated machines with a Kalman filter that finds the hidden wear |
| The course | `content/course/`, `assets/js/labs/courses.js`, `assets/js/labs/courselab.js`, `assets/js/courses/` | Fault diagnosis and prognosis in 38 chapters with one example machine: moving drawings, worked problems, questions, mystery faults and a one-year game; every calculation is tested |
| What is new | `assets/js/bell.js`, `data/changes.json` | the bell: a small card with a sound when papers, data, calls or pages were added since the last visit |
| News of all machines | `data/feeds.json`, `tools/find_news.py`, `assets/js/labs/aero.js` | headlines gathered by the nightly robot, plus live services |
| Operating manuals | `tools/manual/*.txt` → `data/manual.json` (`tools/build_manual.py`), `assets/js/manual.js`, `content/manual/` | How each machine is started, run and stopped; function, mechanism and changeable calculations for 293 parts; tested in `tests/manual.test.js` |
| Radar, remote sensing, remote diagnosis | `content/radar/`, `content/sensing/`, `content/remote/`, `assets/js/labs/remote.js` | 18 pages and 12 live models: radar equation, FMCW, vibration by phase, micro-Doppler, beams, heat, video, InSAR, links, SCADA; tested in `tests/remote.test.js` |
| Machine atlas | `content/world/`, `data/machines.json` | more than 100 machines in 7 groups, 30 components and 14 fault types; damage a part, see its spectrum and hear it |
| Complete assemblies | `hangar/units.js`, `tools/units_text.py` → `data/units.json` | gearbox, engine, helicopter and car drive line, nacelle: 402 named sub-parts, 3,266 single pieces |
| Physics and materials | `content/physics/`, `content/materials/`, `assets/js/labs/physics.js`, `assets/js/flow.js`, `data/materials.json` | 20 solved problems, a live flow simulation, 31 materials |
| Full study in code | `code/study/`, `code/matlab/fault_study.m` | must give the numbers of the Workbench: after a change in `assets/js/bench.js` or `featx.js` run `node tools/study_reference.js` and the tests |
| Aerospace courses | `tools/aero/*.txt`, `tools/build_aero.py` → `data/aero.json` | 460 courses of six schools; add a line to `courses.txt` and run the script |
| News | `assets/js/labs/aero.js` (`SRC`) | the visitor's browser asks the sources on opening and every hour; nothing is stored on the server |
| Competitions | `data/compete.json` | edit dates here; what is open or over follows from today's date |
| Flight lab | `fly/` | 14 aircraft to fly, from drone to flying wing and helicopter; `fly/flight.js` holds the physics (air, lift, stall, drag, Mach, rotors), tested in `tests/flight.test.js`; sizes in `fly/fleet.js` are typical, not of one product |
| Live Earth | `earth/`, `tools/earth_live.mjs`, `.github/workflows/live-earth.yml` | stealth globe with all active satellites at true height (about 17,000; `orbit-worker.js` calculates them with SGP4, `sky.js` draws them on the graphics card), ships (live, northern Baltic), 375,197 wind turbines and 9,770 power plants. A robot collects aircraft, buoys, diving robots and orbits every 20 minutes and writes to the branch `live`. For each machine: work that is possible now, weather windows for turbines. `earth/core.js` holds the calculations, tested in `tests/earth.test.js`. Ships of the whole world: save a free key of aisstream.io as the secret `AISSTREAM_KEY` |
| Hands, eyes, voice | `hangar/sense.js`, `signs.js`, `words.js`, `voice-worker.js` | camera and microphone are opened only after a click, everything is computed on the device; own signs and words are kept in the browser |
| Running machines | `hangar/run.js`, `hangar/sound.js`, `tools/build_run.py` → `data/run.json` | computed sound and typical values for all machines, healthy or with a damaged part |
| People at the controls | `hangar/operator.js`, `tools/build_posts.py` → `data/posts.json` | ten stations with a jointed 3D person and the way of each command to the moving part |
| Machine hangar | `hangar/`, `data/components.json` | 3D model of every machine as X-ray, blueprint, solid, concept model or hologram; click a part to fly to it, then look inside one of 28 components with 167 pieces and 203 marked fault places |
| 3D anatomy | `content/anatomy/`, `data/anatomy.json` | 6 components in 3D with 56 faults and their graphs |
| Types | `content/types/`, `data/types.json` | 33 kinds of bearings, gears, motors and bladed wheels in 3D: use, faults, causes, how fast |
| 3D models | `3d/` | A bearing, a gear pair, a planetary gearbox and a wind turbine drivetrain to turn and take apart, by hand in front of a camera or with a mouse; sources in `3d/SOURCES.md` |
| Mechanisms | `content/machines/` | bearings, gears, planetary gearboxes, wind turbines, aircraft engines, rotors |
| Signals | `content/signals/` | Fourier, envelope, time-frequency, order tracking, wavelets, decomposition |
| From signal to features | `content/flow/`, `assets/js/labs/flow.js` | a real recording is sampled, cleaned, turned into numbers and reduced to the few that matter |
| Features | `content/features/`, `data/features.json`, `assets/js/featx.js` | map and atlas of 208 features with formulas and sources, 121 calculated on real data; time-frequency features, entropy, multiscale, engineering, selection. After a change: `node tools/build_features.js` |
| Machine learning | `content/learning/` | a network by hand, all methods in eight stages, pattern recognition, deep learning, transfer, federated, honest evaluation, published comparisons |
| Language and knowledge | `content/language/`, `assets/js/tinylm.js`, `data/lm/` | texts, attention, BERT, language models and knowledge graphs, with two very small real models that were trained on the text of this site |
| Advanced AI | `content/ai/` | explainable, reinforcement, physics-informed and quantum learning, digital twins, network designs |
| Graph networks | `content/graphs/` | sensors as a network: messages, five ways to build the graph, kinds of graphs, and a test on real drone flights |
| Prognosis | `content/prognosis/` | life calculation, reliability, health indicators, five models of remaining useful life with code, uncertainty, metrics, maintenance decisions |
| Datasets, real data, multivariate | `content/datasets/`, `content/real/`, `content/multi/` | catalogue of 122, effect of load, T² and SPE, fusion, satellites and robots |
| Tools | `content/tools/`, `data/methods.json` | analyse your own recording in the browser, 389 methods to search, a table of what is used and what is still open (`tools/count_methods.py`), 153 public codes (`tools/build_codes.py`), dataset checker, benchmark, mission profiles |
| Code | `code/`, `content/code/`, `code/examples/` | write and run Python in the browser with 20 teaching programs, step-through and a helper; Python files for every topic, one small library in Python and MATLAB with the same results, a guide to EntropyHub |
| Research | `content/research/`, `data/papers.json`, `data/latest.json` | 188 papers, new papers every day, books, journals, how to cite |
| Trainer app | `app/` | 21 short lessons with labs and quizzes, a review mode and a toolbox; installs on phones and laptops and works offline |

The labs run in your browser. There is no server, no tracking and nothing to install. Each lab says whether its data are real or simulated.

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

## Add a method, a dataset fact

`data/methods.json` holds the list behind the method search: name, family, what it solves, what data it suits, how mature it is, one sentence, a page and a paper. In `data/datasets.json` the fields `channels` and `vary` (speed, load, conditions) feed the dataset checker. Leave a field out when you do not know it; the checker then says so.

Colours live at the top of `assets/css/site.css`, one tint per section. The looks (bright, GitHub light and dark, five stealth tones) and the hover effects are in `assets/css/themes.css`; the background music is in `assets/js/music.js`: own pieces for each part of the world, nature sounds without instruments, military and detective pieces, all played by the browser, and a list of free recordings on Wikimedia Commons (`TAPES`) with author and licence. The names in the chooser stand in `assets/js/theme.js`; `tests/music.test.js` compares both.

## Change the code library

Each file in `code/` runs by itself. A page shows a function with `[code:entropy.py#sample]` and a saved output with `[out:entropy]`. After a change run the file, save what it prints in `code/output/`, and run `python -m unittest discover tests`.

## Add a 3D fault

1. Describe it in `data/anatomy.json`: text, group, and a `sig` recipe for the simulated vibration (see the top of `assets/js/sim.js`).
2. Add the same id under `faults` of the component in `assets/js/anatomy/models.js`. `patch(surface, material, kind, severity)` paints the damage; the kinds are in `assets/js/anatomy/surface.js`.
3. Run the checks below.

The signals and sounds of the machine atlas, the mechanisms and the 3D anatomy are simulated. They teach patterns; they are not measurements. Real recordings are in [`data/real/`](data/real/README.md), with their own licence.

## Add a component type

1. Describe it in `data/types.json`.
2. Add a function with the same id in `assets/js/anatomy/types.js`.
3. Run the checks below.

## Run it on your computer

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Then open http://127.0.0.1:8000. Before you push: `python tools/stamp.py`, `python tools/validate.py`, `python tools/check_app.py` and `node --test tests/*.test.js`.

Once a month, and after every weekly check, the workflow **Maintain the library** opens every outside link (`tools/check_links.py`); its log lists dead and moved ones. `tools/check_words.py` lists words that no dictionary knows.

## Licence

Code and text: MIT, Zubair Ahmed. The recordings in `data/real/` are CC BY-NC-SA 4.0: not for commercial use. Third-party parts are listed in [THIRD_PARTY.md](THIRD_PARTY.md). Datasets and papers belong to their authors.
