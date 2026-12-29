# Aircraft: from sheet to first flight

An airliner is a pressure vessel with wings. It must be light, and still every important part must be allowed to have a crack without anybody being hurt.

[lab:schem kind=plane]

## What it must do

Example: 180 seats, 76 t at take-off, Mach 0.78 in 11 km height, 60,000 to 90,000 flights in 25 years or more. Outside are −56 °C and a quarter of the air pressure. Inside people breathe as on a mountain of 2,000 to 2,400 m.

## The body

[lab:fig kind=make-plane-skin]

A body of this size holds one to two million rivets and bolts. Each one needs a hole, and each hole is a place where a crack may begin: the stress at its edge is about three times as high. So holes are drilled exactly, their edges are broken, and the most loaded ones are widened cold with a pin. This leaves a pressed ring around the hole that keeps cracks shut.

Newer aircraft have bodies of carbon fibre:

[lab:fig kind=make-plane-carbon]

Carbon does not rust and hardly fatigues. But a dropped tool can tear the layers inside while the surface looks perfect. Aluminium shows its dents, carbon hides them.

## The wing

[lab:fig kind=make-plane-wing]

## Joining and tests

[lab:fig kind=make-plane-build]

Before a new type may carry people, several of them are used up for tests:

- **Break test.** The wing is bent until it carries 1.5 times the highest load it will ever meet in service, for at least three seconds.
- **Fatigue test.** A complete body is blown up and emptied again, day and night, for two or more lives.
- **Shake test on the ground.** Its natural frequencies are measured, so that the wing never begins to flutter.
- **Flights** over a year or more: cold, heat, side wind, one engine off, stall.

## From the hall to the airline

1. Seal and leak test of tanks and cabin.
2. Weigh it, find the centre of mass.
3. Run each engine on the ground, taxi, stop hard.
4. First flight with test pilots, several hours, with a list of hundreds of checks.
5. Faults found are repaired, then the customer flies it.
6. The certificate of airworthiness is given to this one aircraft.

## How it works

**Lift** carries it, **thrust** beats the drag. See [lift](#aeroeng-lift) and [drag](#aeroeng-drag). Here two sums that decide about faults.

**Cabin pressure.** The skin is a balloon:

$$ \sigma=\frac{\Delta p\,r}{t} $$

> **Worked example.** $\Delta p=0.579$ bar, $r=1.98$ m, skin $t=1.2$ mm: $\sigma=\frac{57{,}900\cdot1.98}{0.0012}=95.5$ MPa. A quarter of what the sheet can carry. The low stress is no waste. It makes cracks grow slowly.

**Crack growth.** Each flight is one load:

$$ \frac{da}{dN}=C\,(\Delta K)^m,\qquad \Delta K=Y\,\Delta\sigma\sqrt{\pi a} $$

> **Worked example.** Crack of 1 mm, allowed up to 25 mm, $\Delta\sigma=95.5$ MPa, $Y=1.12$, $m=3$, $C=5\cdot10^{-11}$ (in metres and MPa√m). Adding up from 1 to 25 mm gives about 150,000 flights. The rule: look at least twice between the moment when you can find the crack and the moment when it is dangerous. If ultrasound finds 5 mm for sure, only the 46,000 flights from there on count.

**Range.** The formula of Breguet:

$$ R=\frac{v}{g\,c}\cdot\frac{L}{D}\cdot\ln\frac{m_0}{m_1} $$

[lab:mkcalc kind=aircraft]

A worn engine and a rough skin make the numbers worse long before a warning lamp lights. So the fuel use is itself a diagnosis.

## Which step makes which fault?

| Step | Flaw | In service | Found by |
|---|---|---|---|
| Drilling | rough hole | crack at a row of rivets | eddy current, ultrasound |
| Sealing | gap | rust in the joint | eye, eddy current |
| Laying carbon | foreign foil, folds | layers part | ultrasound, heat camera |
| Bonding | dirty surface | joint opens without warning | hard to see: so extra rivets |
| Wiring | cable rubs at an edge | short circuit years later | inspection, line test |
| Hydraulics | chips in the pipe | pump wears | filter, pressure |
| Landing | hard touch | bent gear, hidden crack | recorder, magnetic test |
| Weather | hail, lightning, birds | dents, burnt spots | walk around, eye |

## Watching, ending

There is a ladder of checks: a walk around before each flight, a small check every few weeks, a large one every year or two, and after 6 to 12 years the aircraft is taken apart almost completely. In between, computers send engine and system data during the flight. More: [aerospace structures](#subjects-structures), [materials](#materials-map), [aircraft by name](#world-register).

At the end the engines, the landing gear and the computers are sold with their papers. They are worth more than the rest. The body becomes aluminium for new products.

## Problems

[lab:probs kind=aircraft]

**Read more:** [structure in flight fundamentals](#aeroeng-structure), [range](#aeroeng-range).
