# Airship: cloth, frames and helium

An airship floats without using power. It is slow, needs little fuel and can stay in the air for a day. It carries cameras, sensors and guests, and all its trouble comes from being large and light.

[lab:schem kind=airship]

## What it must do

A real example from the maker's own page, the Zeppelin NT: 75 m long, 8,425 m³ of volume, three engines of 147 kW, first flight in 1997. Its inner frame weighs only about a tonne.

There are three kinds:

- **Blimp:** only the pressure of the gas gives the shape.
- **Semi-rigid:** a light frame helps. This is the kind in the drawing.
- **Rigid:** a full skeleton with gas bags inside, as a hundred years ago.

## The envelope

[lab:fig kind=make-air-cloth]

Helium atoms are so small that they creep through nearly everything. So the cloth has layers with different tasks: woven polyester for strength, a film that holds the gas, and a white skin that keeps out ultraviolet light. The seams must be as strong as the cloth and as tight as the film. They are welded with heat or glued, with a strip on top.

> **Worked example: is a little pressure enough?** The gas presses only 500 Pa more than the air, as much as 5 cm of water. With a radius of 7.1 m: $\sigma t=\Delta p\cdot r=500\cdot7.1=3{,}550$ N on each metre of cloth. A strip as wide as a hand carries 36 kg. Large and thin needs strong cloth, even at tiny pressure.

## Frame, cabin, engines

[lab:fig kind=make-air-frame]

## Filling and first flight

[lab:fig kind=make-air-fill]

1. Lay the envelope out in the hall under a net with sandbags.
2. First blow it up with air, walk inside, and look for light through holes.
3. Fill in helium from above. The net holds the ship down.
4. Hang on cabin, frame and engines, take off sandbags one by one.
5. **Weigh it.** The ship should be nearly weightless: a hundred kilograms too heavy at the start is usual.
6. First flight close to the ground, then higher, with a watch on the pressure.

On the ground it stands at a mast and turns with the wind like a flag. Most airships that were lost, were lost on the ground in a storm.

## How it works: lift

$$ m_{lift}=V\left(\varrho_{air}-\varrho_{He}\right) $$

> **Worked example.** At sea level and 15 °C: air 1.225, helium of 98 % purity 0.190 kg/m³. $8{,}425\cdot(1.225-0.190)=8{,}720$ kg. This must carry cloth, frame, engines, fuel, crew and guests.

Why not hydrogen? It lifts only 8 % more, and it burns.

**Why are there air bags inside?** When the ship climbs, the helium grows, because the pressure outside falls. The envelope cannot grow. So bags with air inside give way: air is let out on the way up and pumped in on the way down.

> **Worked example.** In 1,000 m the air is 9.3 % thinner. So the air bags need at least 9.3 % of the volume to climb from the ground to 1,000 m, and 22 % for 2,500 m. When they are empty, the ship has reached its **pressure height**. Higher up it would have to let out helium.

[lab:mkcalc kind=airship]

Sun warms the gas. With 10 K more the ship lifts about 50 kg more, and in the evening it gets heavy again. In truth the air bags also change, so the pilot trims all day long.

## Which step makes which fault?

| Step | Flaw | In service | Found by |
|---|---|---|---|
| Weaving, coating | thin place | tears under load | light table, pull test |
| Seams | poor weld | leak | soap, helium sniffer |
| Frame | hidden crack in carbon | gives way in a gust | knocking, ultrasound |
| Filling | air in the helium | less lift | purity meter |
| Valves | stick | pressure too high or low | test each day |
| Fans of the air bags | bearing, belt | shape goes soft | vibration, pressure curve |
| Engines that turn | gears of the swivel | jerky movement | motor current, play |
| Sun and rain | cloth ages | brittle after years | strips that hang outside and are tested |

> **Worked example: how large is the leak?** The ship loses 25 kg of lift in a week at the same temperature, pressure and purity. $\frac{25}{1.035}=24$ m³ a week, 0.3 %. Normal is some tenths of a per cent. Twice as much: search the seams.

The trick is the correction. Lift changes with sun, height, fuel and rain on the skin. Only after all this has been taken out does the slow line of the leak appear. It is the same with [load and speed in a gearbox](#course-speed).

## Watching, ending

Pressure, gas temperature, purity and the fans are watched all the time. The three engines get the usual [engine checks](#types-motors). The envelope lasts 10 to 15 years, then the helium is pumped out, cleaned and used again, and frame and engines get a new skin.

## Problems

[lab:probs kind=airship]

**Read more:** [technical data, Zeppelin](https://zeppelinflug.de/en/zeppelin-nt/technik), [type certificate, EASA](https://www.easa.europa.eu/en/downloads/7533/en).
