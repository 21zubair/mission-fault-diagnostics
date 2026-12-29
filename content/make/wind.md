# Wind turbine: from cloth and steel to the grid

A wind turbine turns slow, soft air into fast, exact current. Its blades are among the largest single pieces that people make, and it must run for 20 years with two visits a year.

[lab:schem kind=wind]

## What it must do

Our example: blades of 60 m, 3.5 MW, 12.5 turns a minute, a tower of 100 m. In 20 years the rotor turns about 100 million times. Each turn bends each blade once down and once up under its own weight. **No aircraft wing sees so many loads.**

> **Worked example.** Three quarters of the time in operation: $12.5\cdot60\cdot8{,}760\cdot20\cdot0.75=98.6$ million turns. A blade of 15 t with its centre of mass 20 m from the hub bends its root by $15{,}000\cdot9.81\cdot20=2.9$ MN·m, with changing sign, each turn.

## The blades

[lab:fig kind=make-wind-blade]

Glass cloth is laid dry into a mould as long as the blade. A foil goes on top, a pump sucks the air out, and the resin is drawn in. This is called vacuum infusion. Two half shells and one or two webs are made like this and then glued together. The glue line at the back edge is up to 60 m long.

> **What goes wrong here.** A fold in the cloth of only a few millimetres can cost a third of the strength at this place. Dry spots, air bubbles and gaps in the glue are found with ultrasound, by tapping, or with a heat camera. One blade of each new type is bent on a test stand millions of times until its makers know where it breaks.

## Hub, main shaft, frame

[lab:fig kind=make-wind-cast]

## Tower and foundation

[lab:fig kind=make-wind-tower]

> **Worked example: will it fall over?** Push of the wind at 11 m/s: $F=\frac12\varrho A v^2c_T=\frac12\cdot1.225\cdot11{,}310\cdot11^2\cdot0.8=671$ kN, the weight of 68 small cars. At 100 m height the moment at the ground is 67 MN·m. A round foundation of 20 m diameter must resist with weight: about $\frac{67}{10}=6.7$ MN, 680 t, before any safety. Real ones weigh 1,000 to 2,000 t with the soil on top.

## The nacelle

[lab:fig kind=make-wind-nacelle]

The [gearbox](#make-gearbox) is the dearest single part inside. Many of its early failures are not worn teeth but bearings with **white cracks**, which appear after a small part of the calculated life. Their cause is still debated: sliding, currents, hydrogen from the oil, shock loads.

## On the road and up

[lab:fig kind=make-wind-build]

On the truck and on the crane parts can get damages nobody notes. Bearings stand still for weeks and shake. So the gearbox gets its reference recording only in the first weeks under full load.

## The first start

1. Check all bolts, sensors, oil levels, the lightning cable from blade tip to earth.
2. Turn the rotor slowly by the wind, without the grid.
3. Test each way of stopping: turn the blades, mechanical brake, loss of the grid.
4. Connect to the grid when speed, phase and voltage fit.
5. Raise the power in steps. Trial run of several days.
6. After about 500 hours tighten the bolts again: new joints settle.

## How it works

$$ P=\tfrac12\,\varrho\,\pi R^2\,v^3\,c_p\,\eta,\qquad c_p\le\tfrac{16}{27}=0.593 $$

> **Worked example.** Wind 8 m/s, $R=60$ m, $c_p=0.45$, $\eta=0.93$. Area 11,310 m². Power in the wind 3.55 MW. Electric: $3.55\cdot0.45\cdot0.93=1.48$ MW.

Why can nobody take more than 59 %? If you took everything, the air would stop behind the rotor and block the way for the next.

[lab:mkcalc kind=wind]

## Which step makes which fault?

| Step | Flaw | In service | Found by |
|---|---|---|---|
| Laying the cloth | fold, dry spot | crack, delamination | drone photo, sound, strain |
| Gluing | gap | back edge opens | sound, eye |
| Casting | pores | crack in hub or frame | ultrasound |
| Bolts | wrong torque | ring of loose bolts | tension check |
| Transport | shaking at rest | marks in main and gearbox bearings | envelope |
| Assembly | generator not aligned | vibration at 2× | vibration |
| Operation | rain, sand | rough front edge, less power | power curve |
| Operation | lightning | burnt tip | drone |
| Control | one blade at a wrong angle | shaking once per turn | tower sensor |

## Watching, ending

Slow parts need long recordings: at 12.5 rpm one turn takes 4.8 s, so record at least a minute. Compare turbines with their neighbours: they have the same wind. More: [machine page](#machine-wind), [vibration of slow machines](#course-loose).

After 20 to 25 years experts look at each part and decide whether it may go on. Steel, copper and concrete are recycled. Blades are hard to recycle, because the resin cannot be melted. They are shredded for cement works, cut into bridges and benches, and new resins that dissolve again are being tried.

## Problems

[lab:probs kind=wind]

**Read more:** [cost and making of blades, NREL](https://www.nrel.gov/docs/fy19osti/73585.pdf), [bearing cracks in wind gearboxes, US Department of Energy](https://www.energy.gov/node/4574340).
