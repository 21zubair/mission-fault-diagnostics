# Machines by name

Machine health is easier to understand with real names. Here are 816 aircraft, drones, missiles, rockets, spacecraft, ships, submarines, tanks, wind turbines, water turbines and heavy machines from all over the world, with their names and drives, and what a health monitoring system watches on each kind.

[view:register]

The small sign after a name, such as **A20N**, is the official type designator of the International Civil Aviation Organization (ICAO). Space missions have [their own list](#world-missions).

## What four signs tell you

ICAO gives each aircraft type a short code and describes it with three more signs: kind of aircraft, number of engines, kind of engine. That is enough for a first monitoring plan.

[lab:decode]

The complete official list has 2,614 designators (edition of November 2026). By engine: 1,779 with piston engines, 417 with jets, 404 with turboprops or turboshafts, 13 electric, 1 with a rocket. You can [search it at ICAO](https://www.icao.int/operational-safety/doc-8643-aircraft-type-designators/search).

## How aircraft get their names

| Where | Rule | Example |
|---|---|---|
| USA, military | Letters for the job, number, letter for the version. A attack, B bomber, C cargo, E electronics, F fighter, H helicopter, K tanker, P patrol, Q unmanned, T trainer, V vertical takeoff | **KC-46A**: tanker and cargo, number 46, first version |
| Soviet Union, Russia | Short name of the design office and a number | **Su-27** Sukhoi, **Tu-95** Tupolev, **Mi-8** Mil, **Ka-52** Kamov |
| NATO names for these | First letter: B bomber, C cargo, F fighter, H helicopter, M other. For aeroplanes, one syllable means propellers, two mean jets | **Bear** Tu-95 with propellers, **Backfire** Tu-22M with jets |
| China | J fighter, H bomber, Y transport, Z helicopter, JH fighter-bomber, KJ early warning, WZ reconnaissance drone | **Y-20**: yùn, transport |
| Airliners | The maker's own number and version | **Boeing 777-300ER**: longer body, extended range |
| Air traffic control | ICAO designator with up to four signs | **B77W** for the 777-300ER |

> **Worked example.** *MQ-9*: M for several jobs, Q for unmanned, number 9. ICAO: Q9, class L1T: landplane, one engine, turboprop. So look at one propeller, one reduction gearbox and one turbine, and there is no second engine to compare with.

One aircraft can have many names. The Black Hawk is S-70 for its maker, UH-60 for the army, SH-60 Seahawk for the navy, and H60 for traffic control. **Write down the exact version when you collect data**, because a new version may have another gearbox.

## Read it like an engineer

Three questions turn a name into a monitoring plan:

1. **What turns, and how fast?** The drive tells you. A geared turbofan has a planetary gearbox that an ordinary one does not have. A pod drive has bearings that nobody can reach at sea.
2. **What happens if it stops?** A helicopter has one main gearbox and no spare. A ship with four shafts can come home on three.
3. **Who can repair it, and when?** An airliner is seen every day. A satellite is never seen again.

> **Worked example.** Ship with a slow two-stroke engine at 80 rpm, coupled directly to a propeller with 5 blades. Shaft frequency: $80/60=1.33$ Hz. Blade passing frequency: $5\cdot1.33=6.7$ Hz. An ordinary accelerometer that starts at 10 Hz sees neither. You need one that measures from below 1 Hz, and records of at least ten turns, which is 7.5 seconds.

## The same fault, three different worlds

| | Airliner | Helicopter | Ship |
|---|---|---|---|
| Most critical turning part | engine disks | main rotor gearbox | engine, shaft line |
| Typical speed | 2,000 to 20,000 rpm | 200 to 40,000 rpm | 60 to 500 rpm |
| Classic sign | metal in the oil, vibration of a spool | chip detector, gear vibration | bearing temperature, cylinder pressure |
| Reserve | second engine | almost none | time and tools on board |

## Every name in 3D

Click a name and it opens in the [hangar](hangar/), at its real size, with a person or a bus beside it. You can also type a name or a country into the hangar's search field.

- **762 of 799 have their sizes.** For 116 aircraft they come from the Aircraft Characteristics Database of the US aviation authority FAA. All others are general knowledge, rounded, and not checked one by one.
- **How the shape is made:** a program puts aircraft, helicopters, rockets and wind turbines together from their sizes and a short layout code (where wing, tail and engines sit). Ships, submarines, tanks, small drones, rovers and air taxis use the model of their kind, stretched to the real length and width.
- So the size and the layout are those of the type, the details are not. A test compares wingspan, length and height of every aircraft with the table.
- The turning parts can be clicked. Their speeds and faults are typical for the kind.

## Limits

- Names and designators of 340 aircraft were compared with the ICAO list by a program, together with number and kind of engines. The other entries have no designator: ships, rockets, spacecraft, missiles, turbines, most drones, many military and most retired types.
- Years, engine names and all ships were written from general knowledge and **not checked entry by entry**. If you need a value for your work, look it up with the maker or operator. Please [report mistakes](https://github.com/21zubair/mission-fault-diagnostics/issues).
- Missiles and tanks appear as in a museum: name, country, year and kind of engine, nothing more. The years of 40 tanks were taken from or compared with a [public list](https://en.wikipedia.org/wiki/List_of_main_battle_tanks_by_generation), read in October 2026; engines and older types are general knowledge.
- Powers and rotor sizes of wind turbines are the makers' round numbers. The largest offshore models were compared with a [public list](https://en.wikipedia.org/wiki/List_of_most_powerful_wind_turbines).
- Years are the first flight or launch for aircraft and rockets, the first prototype for wind turbines, the first service for missiles, tanks and power stations, the landing or first use for rovers and engines, and the first service for ships.
- It is not complete, and never will be.
- "What is watched" describes the kind of drive in general, not the actual system on board.
