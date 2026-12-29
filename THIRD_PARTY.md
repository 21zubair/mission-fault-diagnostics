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

## Sound recordings, played from Wikimedia Commons

Not included in this repository. `assets/js/music.js` plays them from Wikimedia's server when a visitor chooses one; author and licence are shown while they play. They are played unchanged, as an mp3 version made by Wikimedia where the original has another format.

| Recording | Author | Licence |
|---|---|---|
| [Boekenhout stream](https://commons.wikimedia.org/wiki/File:Boekenhoutspruit%2C_klank_vanaf_R628-bruggie_te_Leeuwgedacht-bewarea%2C_a.mp3), Gauteng, South Africa | JMK | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Pienaars River](https://commons.wikimedia.org/wiki/File:Pienaarsrivier%2C_klank_vanaf_R734-brug_te_Dinokeng%2C_a.mp3), Dinokeng, South Africa | JMK | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Birds and crickets in the morning](https://commons.wikimedia.org/wiki/File:Sound_of_birds_and_crickets.wav), Bengaluru, India | Subhashish Panigrahi | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Rain and frogs at midnight](https://commons.wikimedia.org/wiki/File:2013-07-24_00-19-04hrs_Chiang_Mai_Chang_Khien_rain_animal_sounds_night_time.ogg), Chiang Mai, Thailand | Takeaway | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Three refrains on the Yang Pass](https://commons.wikimedia.org/wiki/File:Guqin-Yangguan_Sandie.ogg), Guqin, an old Chinese piece | Charlie Huang | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Slow melody](https://commons.wikimedia.org/wiki/File:Oud_music_by_Andy_R._Jordan_1V2_long.mp3), Oud, the lute of West Asia | Andy R. Jordan | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Birdsong after the rain](https://commons.wikimedia.org/wiki/File:Bourne_woods_Birdsong_and_rain_2020-06-17_0742.mp3), Bourne woods, United Kingdom | Robert EA Harvey | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Pond at dusk](https://commons.wikimedia.org/wiki/File:Nature_sounds_ambience_in_a_Dordogne_pond.ogg), Dordogne, France | Glaneur de sons | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) |
| [Recuerdos de la Alhambra](https://commons.wikimedia.org/wiki/File:Recuerdos_de_la_Alhambra.ogg), Guitar, by Francisco Tárrega | Carlo Alberto Boni | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Study, opus 35 no. 17](https://commons.wikimedia.org/wiki/File:Sor_Op_35_No._17.ogg), Guitar, by Fernando Sor | Jujutacular | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Waves of Lake Ontario](https://commons.wikimedia.org/wiki/File:Waves.ogg), Webster, New York, USA | Dsw4 | [Public domain](https://creativecommons.org/publicdomain/mark/1.0/) |
| [Light rain in the woods](https://commons.wikimedia.org/wiki/File:Light_Rain_Distant_Thunder_July_5th_2016.wav), Illinois, USA | kvgarlic | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| [Melting snow runs into the lake](https://commons.wikimedia.org/wiki/File:Snowmelt_flowing_into_lake_at_Okanagan_Mountain_Provincial_Park.flac), Okanagan Mountain Park, Canada | Extemporalist | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| [Solace](https://commons.wikimedia.org/wiki/File:Joplin-Solace-Stephan.ogg), Piano, by Scott Joplin | Constantin Stephan | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Waterfall below Lake Churup](https://commons.wikimedia.org/wiki/File:Cascada_al_pie_de_la_Laguna_Churup.wav), Huaraz, Peru | Huandy Laguna Ibarra | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| [Birds by the Mantanay river](https://commons.wikimedia.org/wiki/File:Aves_junto_al_r%C3%ADo_Mantanay.flac), Peru | Yupanasimi | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Bell miners above the valley](https://commons.wikimedia.org/wiki/File:Manorina_melanophrys_-_Bell_Miner_XC459678.mp3), Blue Mountains, Australia | James Ray | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| [Calls of the tūī](https://commons.wikimedia.org/wiki/File:T%C5%AB%C4%AB_calls_2026-12-20.flac), Wellington, New Zealand | Tom Ackroyd | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

## Added with Live Earth

- MapLibre GL JS 6.23.1, BSD 3-Clause, `assets/vendor/maplibre/`
- satellite.js 7.2.0, MIT License, `assets/vendor/satellite/`. Only the parts for reading elements, SGP4 and coordinates, joined into one file.
- `earth/wind/`: positions and building years of wind turbines from Global Renewables Watch (Microsoft, Planet, The Nature Conservancy), MIT License, https://github.com/microsoft/global-renewables-watch, rounded to about 15 m and sorted into cells of 10 degrees.
- `earth/tiles/`: NASA Blue Marble, public domain. `earth/borders.json`: Natural Earth, public domain, by way of world-atlas.
- Asked by the visitor's browser, nothing is stored here: Sentinel-2 cloudless 2020 by EOX (CC BY-NC-SA 4.0), NASA GIBS, Fintraffic digitraffic.fi (CC BY 4.0), CelesTrak, Open-Meteo (CC BY 4.0), OpenStreetMap by Overpass (ODbL), adsbdb.
- `earth/globe/`: `lights`, `ground` and `relief` are made from NASA pictures (city lights, Blue Marble, topography; public domain), taken from the example folder of three-globe 2.45.7 (MIT License); `coast` and `earth/inner.json` are made from Natural Earth 1:50m, public domain, by way of world-atlas.
- `earth/plants.json`: Global Power Plant Database 1.3.0, World Resources Institute, CC BY 4.0. Kept: plants from 30 MW with turning machines; left out: solar, wind, batteries.
- Collected by the robot on the branch `live`: adsb.lol (ODbL), CelesTrak, NOAA National Data Buoy Center (public domain), and aisstream.io if a key is set. Argo floats: these data were collected and made freely available by the International Argo Program and the national programs that contribute to it (https://argo.ucsd.edu, https://www.ocean-ops.org). The Argo Program is part of the Global Ocean Observing System. https://doi.org/10.17882/42182

## Added with the account page

- qrcode-generator 1.4.4 by Kazuhiko Arase, MIT License, `assets/vendor/qrcode/`: the QR code on the certificates.
- Accounts, exams and certificates are stored with [Supabase](https://supabase.com/) in Singapore.
