# Satellite: built to be never touched again

After the launch nobody can change a screw. So a satellite is built slowly, tested harder than it will ever be used, and nearly everything in it exists twice.

[lab:schem kind=satellite]

## What it must do

Example: a satellite for telephone, internet and weather pictures in the ring orbit, 4.6 t at separation, 6 kW, 15 years. It must hold its place within a box of about 70 km and point to the Earth within a tenth of a degree.

Five enemies: the shaking of the launch, empty space, heat and cold, radiation, and its own ageing.

## The body

[lab:fig kind=make-sat-body]

A **honeycomb plate** is a sandwich: two thin skins with aluminium cells between. It is stiffer than a solid plate of the same weight by a factor of 50 and more.

## Power

[lab:fig kind=make-sat-power]

> **Worked example: how large must the wings be?** The Sun gives 1,361 W/m². The cells turn 28 % into current, 90 % of the area is cells, after 15 years 85 % are left, and in summer and winter the light comes 23.4° from the side: $A=\frac{6{,}000}{1{,}361\cdot0.28\cdot0.9\cdot0.85\cdot\cos23.4°}=22.4$ m².

> **Worked example: the battery.** Around the days of equal length in spring and autumn the Earth covers the Sun for up to 72 minutes a day. $6\ \text{kW}\cdot1.2\ \text{h}=7.2$ kWh. To live 15 years, the battery is only emptied to 80 %: 9 kWh.

## The machines inside

Here the diagnosis of rotating machines comes back:

[lab:fig kind=make-sat-wheel]

A **reaction wheel** is a flywheel with a motor. If the wheel turns faster to the left, the satellite turns to the right. Its bearing runs for 15 years with a few milligrams of oil. When the oil goes, the friction grows in jumps. The sign: more motor current at the same speed, and a warmer wheel. Many missions lost wheels.

> **Worked example.** A wheel stores 50 N·m·s. Sunlight pushes a little more on one side, 20 µN·m on average. Full after $\frac{50}{20\cdot10^{-6}}=2.5\cdot10^6$ s, 29 days. Then small thrusters hold the satellite while the wheel brakes. This costs fuel, and the end of the fuel is the end of the mission.

## Heat

There is no air to cool. Heat only leaves as radiation:

$$ P=\varepsilon\,\sigma\,A\,T^4 $$

> **Worked example.** 1,500 W must leave at 20 °C, 293 K, with $\varepsilon=0.85$: $A=\frac{1{,}500}{0.85\cdot5.67\cdot10^{-8}\cdot293^4}=4.2$ m² of white or mirror surface that never sees the Sun. The rest of the body wears a coat of many thin gold or silver foils.

## Tests before the launch

[lab:fig kind=make-sat-test]

Each test copies one enemy:

| Test | What is done | What it finds |
|---|---|---|
| Vibration | the whole satellite on a shaking table, in three directions | loose screws, weak brackets |
| Sound | a hall with about 140 dB, as under the fairing | cracks in wings and dishes |
| Shock | clamps and bolts are fired | broken crystals, relays |
| Heat and vacuum | days in an empty tank, hot and cold in turn | bad solder, leaks, wrong heat paths |
| Radio | all transmitters at once | disturbing each other |
| Unfolding | wings hang on helium balloons or rails | stuck hinges |

**The best diagnosis of all:** shake it gently before and after the hard shaking, and compare the natural frequencies. If one has moved by more than a few per cent, something inside has become loose. This is the same idea as the reference recording of a machine.

## On the way

[lab:fig kind=make-sat-ship]

What follows is the [launch, second by second](#make-launch).

## Which step makes which fault?

| Step | Flaw | In orbit | Seen as |
|---|---|---|---|
| Clean room | dust, whiskers of tin | short circuit | a unit switches off |
| Soldering | cold joint | breaks after many hot and cold turns | gaps in the data |
| Hinges | dry, too tight | wing stays folded | too little current |
| Wheel | too little oil | jumps in friction | motor current, temperature |
| Slip rings | dust from wear | sparks | noise on the current |
| Tanks | gas bubble in the pipe | thruster stutters | turn rate wrong |
| Battery | cell not equal | loses charge | voltage at the end of the shadow |
| Radiation | electron hits | bit flips, ageing | restart, higher current |

## Watching, ending

Some thousand values come down every minute. Most lie within limits even when something is wrong. The better question: **is this the behaviour of the same day last year?** The heat follows the Sun, so the season must be taken out first. Public data to try: [satellites and robots](#multi-space).

At the end a satellite in the ring orbit climbs about 300 km, which costs only 11 m/s, empties its tanks and batteries and is switched off. In a low orbit it is braked so that it burns up in the air.

## Problems

[lab:probs kind=satellite]

**Read more:** [general environmental tests, NASA Goddard](https://standards.nasa.gov/node/791), [payload test requirements, NASA](https://standards.nasa.gov/sites/default/files/standards/NASA/B/1/NASA-STD-7002B-w-Change-1.pdf).
