# Rolling bearing: from steel to service

A bearing lets a shaft turn while it carries a load. A small one for a pump weighs 200 grams and costs a few euros, yet its balls are round to a fraction of a thousandth of a millimetre.

[lab:schem kind=bearing]

## What it must do

Our example is a ball bearing of the common size 6206: hole 30 mm, outside 62 mm, width 16 mm, nine balls of 9.525 mm. It shall carry 2 kN at 1,480 rpm for more than a year without a pause.

The contact between ball and ring is a tiny ellipse. The pressure there reaches 1,000 to 3,000 MPa, far more than in any bridge. So the whole way of making has one aim: **clean, hard steel with a perfect surface**.

## The steel

[lab:fig kind=make-bearing-steel]

The usual steel has about 1 % carbon and 1.5 % chromium. It is called 100Cr6 or 52100. Oxygen in it is counted in parts per million, because it forms hard little stones, the **inclusions**. The highest stress lies a few tenths of a millimetre below the surface. An inclusion there is where a crack begins.

## The rings

[lab:fig kind=make-bearing-rings]

At about 840 °C the steel takes up carbon in its crystal. Quenched in oil it turns into very hard martensite. Tempering at 160 to 180 °C takes away the worst brittleness. The result is 58 to 64 HRC, as hard as a good file.

Hardening also makes the ring slightly larger and no longer round. That is why grinding comes after it, and not before.

> **What goes wrong here.** If the grinding wheel is blunt, the surface gets so hot that it softens in spots. This **grinding burn** can hardly be seen. An acid bath or a magnetic method shows it. In service the spot breaks out early.

## The balls

[lab:fig kind=make-bearing-balls]

Ball machines roll thousands of balls between two plates for hours. Each ball turns in all directions, and only the high places are taken off. So the machine needs no exact guide: the balls make each other round.

> **Worked example: how heavy is a ball?** $m=\frac43\pi r^3\varrho=\frac43\pi\,(0.004763)^3\cdot7{,}810=0.00353$ kg, 3.5 grams. If one ball were 0.1 mm larger than the other eight, it would carry nearly all the load. So balls of one bearing come from one batch, sorted to within a thousandth of a millimetre or better.

## The cage

[lab:fig kind=make-bearing-cage]

Steel cages are cheap, brass ones tough, plastic ones quiet and light. Plastic ages above about 120 °C.

## Assembly and tests

[lab:fig kind=make-bearing-build]

How do the balls get in? The inner ring is pushed to one side, the balls are filled into the wide gap and then spread out. That is why such a bearing is never completely full.

Each bearing is then turned under light load while a sensor listens in three frequency bands. A scratch or one grain of dust is heard. **This is the same envelope method you use later in the plant.**

## Transport and mounting

A new bearing can be ruined before its first turn:

- **Shaking on a truck.** The balls stand still and hammer at nine places. You find marks at the distance of the balls: false brinelling.
- **A hammer on the wrong ring.** The force goes through the balls and leaves dents. Press only on the ring that has the tight fit.
- **Dirt.** A grain of 20 µm is larger than the oil film by a factor of 50.

> **Worked example: warm it up.** The inner ring sits on a shaft that is 0.015 mm too large. How much larger does the hole of 30 mm get at 80 °C more? $\Delta d=\alpha\,d\,\Delta T=12\cdot10^{-6}\cdot30\cdot80=0.029$ mm. Enough. The ring slides on without force and grips when it cools.

## How it works: load, speed, life

$$ L_{10}=\left(\frac CP\right)^{3}\cdot10^6\ \text{turns},\qquad L_{10h}=\frac{10^6}{60\,n}\left(\frac CP\right)^{3} $$

$C$ is the load rating from the catalogue, here 20.3 kN, $P$ the load. After $L_{10}$ turns 90 % of all bearings still run, and 10 % do not. For rollers the power is 10/3.

> **Worked example.** $\left(\frac{20.3}{2}\right)^3=1{,}046$ million turns. At 1,480 rpm: $\frac{1{,}046\cdot10^6}{60\cdot1{,}480}=11{,}780$ hours, 1.3 years. With 20 % more load, 2.4 kN, only 6,810 hours remain.

[lab:mkcalc kind=bearing]

The hits of a damage come with fixed frequencies. For $n=9$ balls, $d=9.525$ mm, $D=46$ mm and $f_r=24.67$ Hz:

$$ f_{outer}=\tfrac n2 f_r\left(1-\tfrac dD\right)=88.0\ \text{Hz},\qquad f_{inner}=\tfrac n2 f_r\left(1+\tfrac dD\right)=134.0\ \text{Hz} $$

## Which step makes which fault?

| Step | Flaw | In service | Found by |
|---|---|---|---|
| Steel | inclusion | spall after a part of the life | envelope, lines at 88 or 134 Hz |
| Hardening | too soft | early wear | rising noise |
| Grinding | burn, scratch | spall in the first weeks | envelope |
| Assembly | dust, dent | noise from the first hour | test at delivery |
| Transport | false brinelling | nine marks, hits at the outer ring line | envelope |
| Mounting | crooked, too tight | heat, two lines instead of one | temperature |
| Oil | too thin, water | dull, then rough | ultrasound, oil |
| Current | spark craters, then ripples | washboard, high-pitched | envelope, shaft voltage |

## Watching, ending

Ultrasound hears a dry bearing first, then the envelope sees the spall, later the overall vibration grows, and at the end it gets hot. From the first line to the end often pass weeks to months. More: [the bearing in 3D](#anatomy-bearing), [bearing types](#types-bearings), [chapter 11 of the course](#university-courses).

At the end the bearing is steel scrap of the best kind and melted again. Large ones of wind turbines and trains are ground, given new rollers and used a second time.

## Problems

[lab:probs kind=bearing]

**Read more:** [bearing steels, University of Cambridge](https://www.phase-trans.msm.cam.ac.uk/2026/SG-bearings.html), [how ball bearings are made](https://insights.globalspec.com/article/4523/how-ball-bearings-are-manufactured).
