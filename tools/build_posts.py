#!/usr/bin/env python3
"""Texts for the people at the controls (3D models: hangar/operator.js). Writes data/posts.json.

@id name | machines                      a station
T what it is about
P id | name | what it does | made of | how many     a piece, in the order of the drawing
C id: what happens here                  one step of the command, from the hand to the moving part
F id | piece | name | kind | damage | why | how you find it
"""
import json, re
from pathlib import Path
TEXT = """
@airpilot Airline pilot at the side stick | airliner cargo bizjet sst awacs
T The pilot does not pull the control surface. The hand moves a small stick, sensors read it, computers decide, and oil at about 200 bar or more moves the surface. This is called fly-by-wire. Many airliners have a side stick, others a control wheel, but the way of the command is the same.
P pilot | Pilot | Looks, decides, commands and checks. One pilot flies, the second one watches and reads the lists. | |
P seat | Seat | Holds the pilot so that every control is in reach without leaning forward. | Aluminium frame, foam |
P stick | Side stick | Forward and back asks for nose down or up, left and right for a roll. It asks for a movement, not for an angle of the surface. | Aluminium, springs |
P throttle | Thrust levers | One lever for each engine. They tell the engine computer how much thrust you want. | |
P pedals | Rudder pedals | Turn the nose left or right on the runway and in side wind; the tips press the wheel brakes. | |
P displays | Screens | Horizon, speed, height, route, engines and warnings. | |
P overhead | Overhead panel | Switches for fuel, power, hydraulics, air and fire. | |
P sensor | Stick sensors | Several sensors read the same stick. If one disagrees, the computers ignore it. | |
P wires | Signal wires | Carry the command, on several separate paths. | Shielded copper |
P computer | Three flight computers | Compare, decide and limit: they will not let the aircraft stall or bend. Three are there so that two can outvote one. | |
P actuator | Hydraulic actuator | A small valve lets oil into one side of a cylinder, and the rod pushes with several tonnes. | Steel, about 200 to 350 bar |
P surface | Elevator | Its tail edge moves up, the tail goes down, the nose goes up. | Carbon fibre |
C pilot: The pilot sees that the nose is too low and decides to raise it.
C stick: The hand pulls the stick back a few degrees.
C sensor: Sensors turn the angle into voltages.
C wires: The signal runs to the computers in a few milliseconds.
C computer: The computers compare the wish with speed and angle of attack, and send an order.
C actuator: A valve opens and oil pushes the rod out.
C surface: The elevator tilts and the air pushes the tail down.
C displays: The horizon on the screen moves. The pilot sees the answer, and the circle is closed.
F stickdrift | sensor | Stick sensor drifts | electric | One of the sensors shows an angle although nobody touches the stick. | Wear of its track, damp or a loose plug. | The computers compare the sensors all the time and report the odd one.
F jam | actuator | Actuator leaks inside or sticks | wear | Oil slips past the piston; the rod moves late or hunts around its place. | Worn seals, dirt in the valve. | Delay between order and position, more pump running, warm return oil.
F chafe | wires | Wire rubs through | wear | The insulation is worn at a clamp; the signal breaks off now and then. | Vibration and tight bends. | Faults that come and go with shaking; the second path keeps the aircraft safe.
F blank | displays | Screen goes dark | electric | A screen shows nothing. | Power supply or overheating. | The picture moves to the next screen; the maintenance memory names the box.

@lightpilot Pilot with a control wheel and steel cables | trainer turboprop amphibian airship
T In light aircraft and many older ones, the hand moves the control surface directly: wheel, chain, steel cable, pulley, lever, elevator. You feel the air in your hands. Larger propeller aircraft add small tabs or oil pressure to help.
P pilot | Pilot | Holds the wheel with a light hand and trims the force away. | |
P seat | Seat | Adjustable, so that small and tall pilots reach the pedals. | |
P yoke | Control wheel | Pull and the nose goes up; turn it like a car's wheel and the aircraft rolls. | Aluminium |
P pedals | Rudder pedals | Turn the nose and steer the front wheel on the ground. | |
P dials | Instruments | Speed, horizon, height, turn, direction, climb. | |
P throttle | Throttle | Push in for more power, pull out for less. | |
P cables | Steel cables | Two cables, one for each direction. They can only pull, never push. | Steel, 3 mm, 133 wires | 2
P pulleys | Pulleys | Lead the cables around the corners. | Fibre-filled plastic, ball bearing | 3
P horn | Lever at the elevator | Turns the pull of the cable into a turn of the elevator. | Steel |
P surface | Elevator | Moves in the air stream and tilts the aircraft. | Aluminium sheet |
C pilot: The pilot wants to climb.
C yoke: Both hands pull the wheel back, about 10 cm.
C cables: One cable is pulled, the other is let go.
C pulleys: The pulleys turn and lead the cable to the tail.
C horn: The cable turns the lever.
C surface: The elevator goes up, the tail goes down, the nose goes up.
C dials: Climb and speed change on the dials.
F fray | cables | Broken wires in the cable | fatigue | Single thin wires break where the cable bends over a pulley. | Thousands of bends, dry cable, too small a pulley. | A cloth pulled along the cable catches on broken wires.
F seize | pulleys | Pulley does not turn | lube | The cable slides over a standing pulley and cuts a flat into it. | Old grease, sand, corrosion. | Heavy controls, flat spots, squeaking.
F hinge | horn | Play in the hinge | wear | The elevator can shake a little although the wheel stands still. | Worn bolts and bushes. | Move the surface by hand and feel for play; in flight, a tremble at high speed.

@jetpilot Pilot of a fast jet or a flying wing | fighter wing
T These aircraft are built to be unstable, because that makes them agile, or because a flying wing has no tail that holds it straight. No human is quick enough to balance them. Gyros feel every small tilt, and computers correct it many times a second. The pilot only says where to go. This is a museum view of the flying controls only.
P pilot | Pilot with helmet and mask | Breathes oxygen, wears trousers that press the legs in tight turns, and keeps both hands on the controls. | |
P seat | Reclined seat | Leaning back helps the blood stay in the head at 9 times the weight. | |
P stick | Stick | Hardly moves; many measure the force of the hand instead of the way. | |
P throttle | Throttle | Slides forward for thrust. | |
P pedals | Rudder pedals | | |
P displays | Screens | Flight, engine and map. | |
P hud | Glass in front of the eyes | Speed, height and horizon are mirrored into the view, so that the eyes stay outside. | Coated glass |
P sensor | Force and angle sensors | Read the hand. | |
P gyros | Gyros and acceleration sensors | Feel how the aircraft really turns, hundreds of times a second. | |
P wires | Signal wires | | |
P computer | Flight computers | Compare wish and reality and move all surfaces together. | | 3
P actuator | Actuator | Quick and strong: it follows many small orders every second. | |
P surface | Control surface at the rear edge | On a flying wing these flaps do everything: roll, pitch, and by splitting open also turning. | |
C pilot: The pilot wants to turn and pull.
C stick: The hand presses the stick.
C sensor: Force becomes a signal.
C computer: The computers know the wish, but also the speed and the limit of the wing.
C gyros: The gyros report the true turn; the computers correct small tilts before the pilot could notice.
C actuator: Oil or an electric motor drives the rod.
C surface: The surfaces at the rear edge move, often against each other.
C hud: The new path appears in front of the eyes.
F gyrodrift | gyros | Gyro drifts | electric | One gyro reports a turn that does not exist. | Temperature, age, vibration. | Four units vote; the odd one is switched off and reported.
F jam | actuator | Slow actuator | wear | The surface follows late, and the aircraft begins to swing. | Dirt in the valve, air in the oil, weak motor. | Order and position are compared in every flight; growing delay is the early sign.
F stickdrift | sensor | Sensor of the stick fails | electric | One channel falls out. | Plug, wire or electronics. | Vote of the channels, message on the screen.

@helipilot Helicopter pilot: both hands and both feet | heli tandem tiltrotor gyro coaxial
T Three controls work at the same time. The left hand lifts, the right hand tilts, the feet turn. All of it must get into a rotor that spins about four times a second. The swash plate does that: a lower plate that only tilts, and an upper plate that turns with the rotor and pushes the blades.
P pilot | Pilot | Moves all four limbs at once; hovering is balancing. | |
P seat | Seat | Takes up a hard landing. | |
P collective | Collective lever | Pull it up and all blades get more angle together: the helicopter climbs. A twist grip or a computer keeps the rotor speed. | |
P cyclic | Cyclic stick | Tilts the rotor disc, and the helicopter flies to where the disc leans. | |
P pedals | Pedals | Change the angle of the tail rotor blades and so turn the nose. | |
P displays | Screens | Rotor speed, torque, temperatures, horizon. | |
P rods | Push rods | Carry the movements of the levers up to the roof. | Aluminium tubes | 3
P booster | Hydraulic boosters | The blades push back with great force; three cylinders hold against it. | Steel | 3
P swashfix | Swash plate, standing half | Goes up and down and tilts, but does not turn. | Aluminium, steel |
P swashrot | Swash plate, turning half | Turns with the rotor on a large bearing and copies every tilt. | |
P mast | Rotor mast | Turns the rotor and carries the whole helicopter. | Forged steel |
P links | Pitch links | One rod for each blade: it twists the blade while it goes around. | Steel, ball joints | 4
P blades | Rotor blades | More angle on one side than on the other tilts the disc. | Carbon and glass fibre, titanium edge | 4
C pilot: The pilot wants to climb and then fly forward.
C collective: The left hand pulls up.
C rods: The rods push towards the roof.
C booster: Hydraulic cylinders add the force.
C swashfix: The standing plate rises, or tilts for forward flight.
C swashrot: The turning plate copies it.
C links: The pitch links push the blades.
C blades: All blades get more angle, or each blade gets more angle at the back of its circle.
C displays: Torque and rotor speed show whether the engine keeps up.
F swashwear | swashrot | Swash plate bearing worn | wear | The two plates get play; the blades no longer follow exactly. | Old grease, water, load that changes at every turn. | Vibration once per turn; heat at the bearing; play when shaken by hand.
F linkplay | links | Play in a pitch link | wear | One blade flies a little higher or lower than the others. | Worn ball joint. | The blade path is measured with a camera or a strobe: one blade is out of line, vibration once per turn.
F boost | booster | Booster loses pressure | wear | The levers get heavy or creep. | Leaking seal, air in the oil. | Pressure lamp, a second hydraulic system takes over.

@taxi Drone taxi: who flies it? | evtol
T Eight rotors lift the cabin. There is no swash plate and no lever for the blades: the computers steer only by the speed of each motor. Today such aircraft fly with a pilot on board, or by themselves with people on the ground who watch the flight. This cabin shows the second kind: the passenger picks a place on a screen, and the computers fly.
P pilot | Passenger | Picks the place, confirms, fastens the belt. In a type with a pilot, a stick is in front of this seat. | |
P seat | Seat | Built to take up a hard landing. | |
P touch | Touch screen | Shows the route and one large button for help or landing. | |
P radio | Radio link | Talks with the ground station and other aircraft; loss of the link must never be dangerous. | |
P eyes | Cameras and distance sensors | Look for birds, wires, other aircraft and a free landing place. | |
P computer | Three flight computers | Position, balance and route; two can outvote one. | | 3
P wires | Signal wires | Orders to every motor, on two paths. | |
P battery | Battery in blocks | If one block fails, the others still land the taxi. | Lithium-ion cells | 5
P inverter | Motor controllers | Turn direct current into the turning field of the motor. | | 8
P motor | Electric motors | One moving part each: the rotor on its bearings. | | 8
P rotor | Rotors | Half turn left, half turn right, so that the cabin does not spin. | Carbon fibre | 8
P lift | Lift of each rotor | The arrows show it: more on one side, and the taxi leans to the other. | |
C pilot: The passenger chooses where to go.
C touch: The screen sends the wish, not a movement.
C computer: The computers plan the way, check wind, battery and traffic, and keep the balance.
C eyes: Cameras and distance sensors report what is in the way.
C wires: Each motor gets its own order.
C inverter: The controllers set the current of every motor.
C motor: Four motors speed up, four slow down.
C rotor: The rotors on one side pull more.
C lift: The cabin leans, and the lift pulls it sideways.
F chip | rotor | Chipped rotor blade | overload | A small piece of the tip is missing. | Stone, bird or hail. | Vibration once per turn of this rotor and more current for the same lift.
F demag | motor | Weak magnets | heat | The motor needs more current for the same push. | It has been too hot. | Current and speed do not fit together any more.
F cell | battery | Weak battery cell | electric | One cell drops in voltage early. | Age, heat, a fault from production. | Cell voltages and temperatures are watched one by one.
F blind | eyes | Dirty or blind sensor | electric | The camera sees too little. | Dirt, rain, low sun. | Its picture is compared with the other sensors; if they disagree, the taxi lands.

@dronepilot Drone pilot on the ground | quad uav auv agridrone marsheli
T Two thumbs, one radio link, four motors. The small computer on board keeps the drone level by itself; the pilot only asks it to lean. Larger drones have a whole room of screens on the ground, and underwater drones hang on a cable or follow a plan, because radio does not travel in water.
P pilot | Drone pilot | Keeps the drone in sight and knows the wind, the rules and the way home. | |
P remote | Remote control | Shows the camera picture, the battery and the height. | |
P sticks | Two small sticks | Left: up, down and turn. Right: forward, back, left, right. | | 2
P radio | Radio waves | Carry the order in a few thousandths of a second. If they stop, the drone flies home by itself. | |
P controller | Flight controller | A computer as big as a coin box. Gyros tell it how it leans, hundreds of times a second. | |
P speed | Speed controllers | Switch the current of each motor, thousands of times a second. | | 4
P motor | Motors | Magnets outside, copper inside. | | 4
P rotor | Propellers | Two turn left, two turn right. | Plastic or carbon fibre | 4
P battery | Battery | Gives 20 to 40 minutes. | Lithium polymer |
P camera | Camera | Hangs in a small frame that keeps it level. | |
C pilot: The pilot wants the drone to fly away from him.
C sticks: The right thumb pushes the stick.
C remote: The remote control turns the angle into numbers.
C radio: The radio sends them.
C controller: The flight controller compares the wished lean with the true lean.
C speed: Two speed controllers give more current, two give less.
C motor: The rear motors turn faster.
C rotor: The drone leans, and part of its lift now pulls it forward.
C camera: The picture comes back to the screen.
F chip | rotor | Chipped propeller | overload | A notch in the blade. | It touched a branch. | Vibration in the flight log, blurred picture.
F demag | motor | One hot motor | heat | This motor gets hotter than the others and must work harder. | Worn bearing, bent shaft, weak magnets. | Feel the four motors after landing; compare their commands in the log.
F lost | radio | Link breaks | electric | The drone does not answer. | Too far, a hill between, other transmitters. | Signal strength falls first; the drone turns back by itself.

@desk Operator in the control room | rocket turbopump satellite station rover rig tbm wind hydro steam gas nuclear gearbox shuttle directdrive floating vawt tidal pump compressor blower motor conveyor paper mill kiln elevator washer hdd ct centrifuge dental openfan spacearm cablecar pelton genset flystore pumpjack rolling crusher turbomol recip cooltower extruder heatpump watch heartpump sco2 chiller caes syncon
T Most machines have no driver. A person presses start, sets a wish such as speed, pressure or temperature, and a small computer called a controller does the rest: it switches the drive, reads the sensors and corrects. Large plants are watched day and night from a room like this. Small ones, like a washing machine, have the same chain in a small box.
P pilot | Operator | Starts, watches, decides when something is not as usual, and calls maintenance. | |
P seat | Chair | Shifts are long. | |
P desk | Desk | | |
P displays | Screens | Plant picture, trends, alarms. | | 3
P buttons | Buttons and set points | Start, stop, more, less, reset. | | 8
P stop | Emergency stop | Cuts the power by a wire of its own, not through the computer. | |
P computer | Controller | Runs its list of rules about a hundred times a second. | |
P drive | Motor drive | Changes the frequency of the current and so the speed of the motor. | |
P wires | Power and signal cables | | Copper |
P motor | Motor | Turns electricity into torque. | |
P shaft | Shaft with coupling | Carries the torque to the machine. | Steel |
P machine | Machine, here a pump | Does the work. In other plants a fan, a mill, a belt or a turbine stands here. | |
P valve | Control valve | Lets more or less through. | |
P sensor | Sensors | Vibration, temperature, pressure, flow. | | 2
P back | Signal that comes back | Without it nobody would know what the machine really does. | |
C pilot: The operator wants more flow.
C buttons: He raises the set point.
C computer: The controller sees the difference between wish and reality.
C drive: The drive gives a higher frequency.
C motor: The motor turns faster.
C shaft: The coupling carries the torque on.
C machine: The pump moves more water.
C sensor: Sensors measure flow, pressure and vibration.
C back: The values run back, and the controller corrects until wish and reality agree.
C displays: The operator sees the new line on the screen.
F sensorlie | sensor | Sensor shows a wrong value | electric | The value stands still, jumps or drifts. | Loose cable, damp, age. | A value that never changes is suspicious; compare it with others that must fit.
F contact | drive | Burnt switch in the drive | heat | The drive stops or the current is uneven. | Heat, dust, many starts. | Temperature of the cooler, uneven phase currents, infrared picture.
F sticky | valve | Valve sticks | wear | The valve moves in jumps, and the flow swings. | Tight packing, dirt, weak air pressure. | Order and position differ; the flow draws a saw-tooth line.
F estop | stop | Emergency stop does not answer | electric | A contact is stuck. | Never tested. | Test it on a plan: it must stop the machine every time.

@driver Driver: wheel, pedals, rack and brakes | train ev car harvester tank piston turbo crawler excavator bucketwheel haultruck motorbike loco crane
T The hands turn a wheel, a small gear pushes a toothed rack, and the front wheels turn. The foot presses oil to the brakes. A train has no steering wheel, because the rails steer; there a lever sets traction and brake. Electric cars add a motor to the rack and brake with the drive motor first.
P pilot | Driver | Looks far ahead; the hands follow the eyes. | |
P seat | Seat | | |
P wheel | Steering wheel | Two to three turns from lock to lock. | |
P column | Steering column with helping motor | Measures the torque of the hands and adds more. It folds in a crash. | |
P pedals | Pedals | Right for power, next to it the brake. | | 2
P dials | Instruments | Speed, charge or fuel, temperature, warnings. | |
P rack | Rack and pinion | Turns the turn of the wheel into a push. | Hardened steel |
P tie | Tie rods | Connect the rack to the wheels. | Steel, ball joints | 2
P wheels | Front wheels | Turn and pull the car into the curve. | | 2
P brakeline | Brake cylinder and pipe | The foot presses oil at up to 100 bar and more. | Steel pipe |
P brake | Brake calipers | Press pads against the disc and turn motion into heat. | | 2
C pilot: The driver sees a curve.
C wheel: The hands turn the wheel.
C column: A sensor feels the torque, and a motor helps.
C rack: The pinion pushes the rack sideways.
C tie: The rods pull one wheel and push the other.
C wheels: Both front wheels turn, and the tyres pull the car around.
C brakeline: If it is too fast, the foot presses oil into the pipes.
C brake: The pads press on the discs.
C dials: The speed falls.
F play | rack | Play in the rack | wear | The wheel can move a little before the car answers. | Worn teeth, loose ball joints. | A knock on rough roads; the car wanders.
F air | brakeline | Air in the brake pipe | assembly | The pedal feels soft and goes down far. | Leak, or a mistake at the last service. | Long pedal way; low fluid.
F worn | brake | Worn pads | wear | Metal rubs on metal. | Every stop takes a little. | Squeal, thickness, a wear contact lights a lamp.

@helm Helmsman on the bridge | ship submarine carrier destroyer cruise lng hovercraft tug icebreaker dredger rotorship
T A small wheel moves a rudder as large as a house wall. In between are a computer, pumps and two hydraulic rams. A long ship answers slowly: the helmsman turns, waits, and turns back early. Submarines have rudders for depth as well.
P pilot | Helmsman | Repeats every order aloud, steers and reports. | |
P wheel | Ship's wheel | Today often as small as a car's wheel. | |
P telegraph | Engine telegraph | Orders the speed: stop, slow, half, full. | |
P displays | Radar, chart and rudder angle | | | 3
P computer | Steering control | Compares the ordered rudder angle with the true one. | |
P wires | Signal cables | Two separate ways to the stern. | |
P pump | Steering pumps | Two pumps; one is enough. Both run in narrow waters. | | 2
P rams | Hydraulic rams | Push the rudder shaft around, with hundreds of tonnes. | Steel | 2
P stock | Rudder stock | The shaft that turns the rudder. | Forged steel |
P rudder | Rudder | Turns the water stream behind the propeller, and the stern swings. | Steel plate |
P back | Angle that comes back | A sensor at the rudder reports the true angle. | |
C pilot: The order is: starboard ten.
C wheel: The helmsman turns the wheel.
C wires: The order runs to the stern.
C computer: The control compares ten degrees with the true angle.
C pump: The pump pushes oil to one side.
C rams: One ram pushes, the other pulls.
C stock: The shaft turns.
C rudder: The water pushes against the rudder, and the stern swings.
C back: The true angle runs back; at ten degrees the pump stops pushing.
C displays: Rudder angle and heading appear on the bridge.
F leak | rams | Ram leaks | wear | Oil drips; the rudder creeps although no order is given. | Worn seals. | The pump starts more often; the angle drifts.
F stockwear | stock | Worn rudder bearing | wear | The rudder shakes in the propeller stream. | Sand, water, age. | Clearance measured in dock; vibration at the stern.
F feedback | back | Wrong angle comes back | electric | The bridge shows five degrees, the rudder stands at eight. | Slipped lever, broken sensor. | Compare the bridge with the scale at the rudder before every departure.

@machinist Machinist at a machine tool | cnc robot drill
T The machinist writes or loads a program. The control splits every path into thousands of small steps and sends them to the drives. Glass scales measure the true place and send it back. The door stays locked while the tool turns. A robot works the same way, with six joints instead of three slides.
P pilot | Machinist | Clamps the part, sets the zero point, listens to the cut. | |
P panel | Control panel | Program, position, spindle load. | |
P stop | Emergency stop | | |
P computer | Control | Works out the next place about a thousand times a second. | |
P drive | Drives | One for each axis and the spindle. | |
P wires | Cables | Bend with every movement for years. | |
P motor | Axis motor | Turns the screw. | |
P screw | Ball screw | Balls roll between screw and nut; one turn moves the table a few millimetres. | Hardened steel |
P table | Table with the part | Moves under the tool. | Cast iron |
P spindle | Spindle | Carries the tool; its bearings are the most precise part of the machine. | |
P tool | Milling cutter | Three teeth cut one chip each per turn. | Tungsten carbide |
P sensor | Position scale | Reads the true place to about a thousandth of a millimetre. | Glass |
P door | Door with lock | Opens only when everything stands still. | |
C pilot: The machinist presses start.
C panel: The panel hands the program to the control.
C door: The door locks first.
C computer: The control works out the next points of the path.
C drive: The drives send current to the motors.
C motor: The motor turns the screw.
C screw: The screw pushes the table.
C table: The part moves under the tool.
C tool: The cutter removes the chip.
C sensor: The scale reports the true place, and the control corrects.
F backlash | screw | Play in the ball screw | wear | The table answers late when the direction changes. | Worn balls or nut. | Circles come out with small steps at four places.
F spindleb | spindle | Spindle bearing damaged | fatigue | Rough surface on the parts, warm spindle. | A crash, too little oil, many hours. | Envelope spectrum of the vibration, temperature.
F doorlock | door | Door lock bridged | assembly | The machine runs with an open door. | Somebody put the safety switch out of action. | Test it every shift; never work on such a machine.
"""

def parse(text):
    out, c = [], None
    for n, l in enumerate(text.strip().splitlines(), 1):
        if not l.strip(): continue
        k, r = l[0], l[1:].strip(); f = [x.strip() for x in r.split("|")]
        if k == "@": i, name = f[0].split(" ", 1); c = {"id": i, "post": True, "machines": f[1].split(), "name": name, "text": "", "route": "manual-operate", "pieces": [], "chain": [], "faults": []}; out.append(c)
        elif k == "T": c["text"] = r
        elif k == "P": f += [""] * (5 - len(f)); c["pieces"].append({"id": f[0], "name": f[1], "text": f[2], **({"made": f[3]} if f[3] else {}), "n": int(f[4] or 1)})
        elif k == "C": a, b = r.split(":", 1); c["chain"].append([a.strip(), b.strip()])
        elif k == "F": c["faults"].append(dict(zip(["id", "piece", "name", "kind", "what", "why", "see"], f)) | ({"first": True} if not c["faults"] else {}))
        else: raise SystemExit(f"line {n}: {l}")
    return out

if __name__ == "__main__":
    root = Path(__file__).parent.parent; C = parse(TEXT); ids = {m["id"] for m in json.loads((root / "data/machines.json").read_text())["machines"]}; kinds = json.loads((root / "data/components.json").read_text())["kinds"]
    used = [m for c in C for m in c["machines"]]; assert len(used) == len(set(used)) and set(used) == ids - {"missile"}, (ids ^ set(used))
    for c in C:
        P = {p["id"] for p in c["pieces"]}; assert all(a in P for a, _ in c["chain"]), c["id"]; assert all(f["piece"] in P and f["kind"] in kinds and len(f) >= 7 for f in c["faults"]), c["id"]
    (root / "data/posts.json").write_text(json.dumps({"components": C}, ensure_ascii=False, indent=1) + "\n"); print(len(C), "stations,", sum(len(c["pieces"]) for c in C), "pieces,", sum(len(c["chain"]) for c in C), "steps")
