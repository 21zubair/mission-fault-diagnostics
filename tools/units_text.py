UNITS["windgear"] = dict(name="Wind turbine gearbox, complete", route="machines-planetary", text="From 15 turns per minute at the blades to 1,500 at the generator, in one planetary and two helical stages. Every ring, roller, screw and pipe has its name.", pieces="""
== Input from the rotor
-- Connection to the main shaft
shrink | Shrink disc | 1 | Heat-treated steel | Two cones squeeze the hollow shaft onto the main shaft. It carries the whole torque by friction.
shrinkscrews | Shrink disc screws | 20 | Steel 10.9 | Pull the cones together. They are tightened in several rounds.
lss | Low-speed hollow shaft | 1 | Ductile iron or steel | Brings the torque of the rotor into the planet carrier.
-- Planet carrier
carrierf | Carrier plate, rotor side | 1 | Ductile iron EN-GJS-700-2 | Holds the front ends of the three planet pins.
carrierr | Carrier plate, generator side | 1 | Ductile iron EN-GJS-700-2 | Holds the rear ends of the pins.
webs | Carrier webs | 3 | One casting with the plates | Join both plates. They must not twist, or the planets run askew.
@bearing cbf | Front carrier bearing | 24 | Carries the weight of the carrier and part of the rotor loads.
@bearing cbr | Rear carrier bearing | 22 | Second support of the carrier.
sealf | Labyrinth seal | 2 | Steel | Keeps oil in and dust out without touching the shaft, so it does not wear.
== Planetary stage
-- Gears
ringgear | Ring gear | 1 | Heat-treated or nitrided steel | 99 teeth inside, fixed to the housing. The planets roll in it.
planets | Planet gears | 3 | Case-hardened 18CrNiMo7-6 | 39 teeth each. Every tooth bends in both directions, at the sun and at the ring.
sun | Sun gear | 1 | Case-hardened 18CrNiMo7-6 | 21 teeth. Meets three planets at once, so it collects the most load cycles.
-- Fixing
ringscrews | Ring gear screws | 36 | Steel 10.9 | Clamp housing, ring and rear housing together.
pins | Planet pins | 3 | Case-hardened steel | Axles of the planets. They bend a little under load.
pinlock | Pin locks | 3 | Steel | Stop the pins from turning or moving out.
-- Planet bearings
pbi | Planet bearing: inner rings | 3 | Hardened bearing steel | Sit on the pins. The load always presses on the same side.
pbr | Planet bearing: rollers | 108 | Hardened bearing steel | Two rows of 18 in every planet. The planet itself is the outer ring.
pbc | Planet bearing: cages | 9 | Steel or brass | Guide the rollers while the whole bearing circles around the sun.
-- Output of the stage
sunshaft | Sun shaft | 1 | Alloy steel | Long and slim, so that the sun can centre itself between the planets.
spline | Splined coupling | 1 | Hardened steel | 30 small teeth join the sun shaft and the next stage and allow a small tilt.
pitchtube | Pitch tube | 1 | Steel | Runs through the whole gearbox. Cables or oil for the blade angle go through it.
== Intermediate stage
-- Hollow shaft
hollow | Hollow shaft | 1 | Alloy steel | Carries the large wheel and lets the pitch tube through.
wheel2 | Large wheel, stage 2 | 1 | Case-hardened steel | 82 helical teeth.
key2 | Key or shrink fit | 1 | Steel | Stops the wheel from slipping on its shaft.
@bearing w2a | Hollow shaft bearing, rotor side | 18 | Holds the large wheel.
@bearing w2b | Hollow shaft bearing, generator side | 18 | Second support, also takes the push of the helical teeth.
-- Intermediate shaft
ims | Intermediate shaft | 1 | Alloy steel | Turns about 14 times faster than the rotor in this drawing.
pinion2 | Pinion, stage 2 | 1 | Case-hardened steel | 23 teeth, cut into the shaft.
@bearing ima | Intermediate bearing, rotor side | 14 | Holds the intermediate shaft.
@bearing imb | Intermediate bearing, generator side | 14 | Holds the intermediate shaft and its axial push.
== High-speed stage
-- Gears
wheel3 | Large wheel, stage 3 | 1 | Case-hardened steel | 78 helical teeth on the intermediate shaft.
hss | High-speed shaft | 1 | Alloy steel | Drives the generator, 1,000 to 1,800 turns per minute.
pinion3 | High-speed pinion | 1 | Case-hardened steel | 25 teeth. The fastest teeth in the box, sensitive to scuffing.
-- Bearings
@bearing hsa | High-speed bearing, rotor side | 13 | Light load and high speed: the rollers may skid.
@bearing hsb | High-speed bearing, generator side | 13 | Carries the pull of the last mesh. Often the first bearing to fail.
@bearing hsc | Locating ball bearing | 11 | Takes the axial push of the helical teeth.
-- Output
hsseal | Shaft seal, high-speed side | 1 | Steel labyrinth or rubber lip | Holds the oil at the fast end.
brake | Brake disc | 1 | Steel | Stops the rotor for service. On the fast side a small brake is enough.
caliper | Brake caliper | 1 | Cast iron, sinter pads | Oil or springs press the pads against the disc.
flange | Coupling flange with screws | 9 | Steel | Joins the gearbox to the elastic coupling of the generator.
== Housing
housef | Front housing | 1 | Ductile iron EN-GJS-400 | Carries the front bearing and closes the planetary stage.
houser | Rear housing | 1 | Ductile iron EN-GJS-400 | Holds all shafts of the helical stages exactly in place.
hscrews | Housing screws | 24 | Steel 8.8 | Clamp the parts of the housing.
hscover | Bearing cover with screws | 9 | Cast iron | Closes the high-speed end and holds the bearing.
arms | Torque arms | 2 | Ductile iron | Stop the whole gearbox from turning with the rotor.
bushings | Rubber bushings | 2 | Rubber and steel | Let the gearbox move a little and swallow vibration.
inspect | Inspection cover with screws | 7 | Steel sheet | Open it, and a camera can look at the teeth.
breather | Breather with dryer | 2 | Plastic, silica gel | Warm oil needs air exchange. The dryer keeps water out.
lugs | Lifting lugs | 2 | Steel | A crane lifts the box of 10 to 20 tonnes here.
== Oil system
sump | Oil sump | 1 | Part of the housing | Holds some hundred litres.
pump | Oil pump | 1 | Steel gears in cast iron | Driven by a shaft or by a motor.
filter | Oil filter | 2 | Steel, glass-fibre paper | Catches particles down to a few thousandths of a millimetre.
pipes | Oil pipes | 2 | Steel | Bring oil to the filter and to every mesh.
nozzles | Spray nozzles | 6 | Brass or steel | Spray oil straight into the teeth and bearings.
glass | Oil level glass | 1 | Glass | Shows the level and the colour of the oil.
magnet | Magnetic drain plug | 1 | Steel with a magnet | Collects steel flakes. A quick look tells a lot.
counter | Particle counter | 1 | Sensor in the oil line | Counts metal particles and their size while the machine runs.
cooler | Oil cooler | 10 | Aluminium fins | Takes away the heat of the losses, 1 to 3% of the power.
== Sensors
acc | Acceleration sensors | 6 | Piezo ceramic in steel | One near each important bearing and mesh.
temp | Temperature probes | 3 | Pt100 in steel | Stand close to the outer rings of the fast bearings.
speed | Speed sensor | 1 | Magnetic sensor | Gives one or more pulses per turn, needed for order tracking.
cable | Sensor cable | 1 | Shielded copper | Must be fixed well: a swinging cable makes its own signal.
""", faults="""
wec | hsai | White etching cracks | fatigue* | Cracks below the surface of the inner ring that open early in life. | Still discussed: slip, short overloads, current and hydrogen from the oil. | Envelope lines of the inner ring, particles in the oil.
hskid | hsbr | Skidding of rollers | lube* | Rollers slide at low load and smear the raceway. | High speed, little load, cold oil. | High-frequency noise at start and at low power.
planetb | pbr | Planet bearing damage | fatigue* | Flakes break out on the loaded side of the pin. | High load, little space, load that never changes its side. | Hard to hear outside. Particle counter, planet averaging, envelope.
sunmp | sun | Micropitting of the sun | fatigue | A grey, dull band on the flanks. | Thin oil film at low speed. | Slow growth of the mesh lines; seen by camera.
ringpit | ringgear | Broken tooth of the ring | overload | A tooth breaks and falls into the mesh. | Overload in storms or a hard inclusion. | Pulse at the planet pass rate.
scuff | pinion3 | Scuffing of the fast pinion | lube | The film breaks and the teeth weld and tear for a moment. | Hot or wrong oil, a blocked nozzle. | Higher mesh lines, higher oil temperature.
leak | hsseal | Oil leak | wear | Oil leaves at the fast end and can reach the brake. | Worn or hard seal, blocked breather. | Level glass, oil on the floor.
fclog | filter | Blocked filter | wear | The bypass opens, dirty oil goes to the bearings. | Water, old oil, much wear. | Pressure across the filter.
bush | bushings | Worn bushings | wear | The box moves too far and pulls the coupling out of line. | Age, heat, ozone. | Low-frequency movement grows; lines at 1× and 2× of the fast shaft.
""")
UNITS["turbofan"] = dict(name="Turbofan engine, complete", route="machines-aero-engine", text="The engine of an airliner. A slow rotor with fan and low-pressure turbine turns inside a fast rotor with compressor and high-pressure turbine. Two rotors, five bearings, more than a thousand blades.", pieces="""
== Fan
-- Fan rotor
spinner | Spinner | 1 | Aluminium or composite | Leads the air into the fan. Its rubber tip or spin throws off ice.
fanblades | Fan blades | 20 | Titanium or carbon fibre | Make most of the thrust. Each one pulls at its root like a loaded truck.
fandisc | Fan disc | 1 | Titanium Ti-6Al-4V | Holds all blades. If it bursts, no casing can stop it.
fanbolts | Fan disc bolts | 16 | Nickel alloy | Join the disc and the slow shaft.
-- Fan stator
fancase | Fan case | 1 | Aluminium with aramid or composite | Must catch a lost blade.
abrad | Rub strip | 1 | Soft filled resin | The blades may cut into it. So the gap stays small.
ogv | Outlet guide vanes | 40 | Aluminium or composite | Take the spin out of the cold air.
splitter | Splitter ring | 1 | Titanium | Divides the air: about nine tenths go around the core.
struts | Frame struts | 8 | Titanium | Carry the loads of the front bearings outwards.
== Low-pressure compressor
lpcr | Rotor blades | 90 | Titanium | Three rows on the slow shaft lift the pressure a little.
lpcs | Stator vanes | 96 | Titanium or aluminium | Turn the air back before the next row.
lpcd | Drum | 1 | Titanium | Carries the three rows.
== High-pressure compressor
igv | Inlet guide vanes | 28 | Titanium | Turn to match the air to the speed of the engine.
hpcr | Rotor blades | 324 | Titanium in front, nickel at the back | Nine rows. The air gets above 500 °C here.
hpcs | Stator vanes | 296 | Steel or nickel alloy | Eight rows between the rotor rows.
hpcd | Drum of discs | 1 | Titanium and nickel, welded | Turns with 10,000 rpm or more.
vsv | Rings of the variable vanes | 60 | Steel | Move the front vanes. A stuck ring brings the engine near a surge.
hpccase | Compressor case | 1 | Titanium and nickel alloy | Keeps the gap at the blade tips small.
bleed | Bleed air rings and duct | 3 | Titanium | Take air for the cabin and against ice.
== Combustor
diffuser | Diffuser | 1 | Nickel alloy | Slows the air down before the flame.
linero | Outer liner | 1 | Cobalt or nickel alloy, ceramic coat | Flame inside, cooling air through thousands of tiny holes.
lineri | Inner liner | 1 | Cobalt or nickel alloy, ceramic coat | The other wall of the ring-shaped fire.
nozzles | Fuel nozzles | 36 | Steel and nickel alloy | Spray the fuel. A blocked one makes a cold streak and its neighbours hot ones.
manifold | Fuel ring | 1 | Steel tube | Feeds all nozzles alike.
igniter | Igniters | 2 | Nickel alloy, ceramic | Spark at the start, and in heavy rain.
combcase | Combustor case | 1 | Nickel alloy 718 | Holds up to 40 times the pressure outside.
== High-pressure turbine
ngv | Nozzle guide vanes | 34 | Nickel or ceramic composite, cooled | Meet the hottest gas, hotter than the melting point of their metal.
hptb | Turbine blades | 46 | Single crystal nickel, ceramic coat | Drive the compressor. Air flows through channels inside.
hptd | Turbine disc | 1 | Nickel alloy from powder | Has a life limit in flights. Then it goes, even if it looks new.
shroud | Shroud segments | 20 | Nickel or ceramic composite | Form the ring around the blade tips.
== Low-pressure turbine
lptr | Rotor blades | 160 | Nickel alloy or titanium aluminide | Four rows take the rest of the energy for the fan.
lpts | Stator vanes | 144 | Nickel alloy | Turn the gas before each row.
lptd | Discs | 4 | Nickel alloy 718 | Drive the slow shaft.
lptcase | Turbine case | 1 | Nickel alloy | Must also catch a broken blade.
trf | Rear frame | 11 | Nickel alloy | Holds the rear bearing with ten struts.
cone | Exhaust cone | 1 | Nickel or titanium | Lets the gas come together smoothly.
nozzle | Core nozzle | 1 | Titanium or nickel | Turns the last pressure into speed.
== Shafts and bearings
lpshaft | Low-pressure shaft | 1 | High-strength steel | Long and slim, runs through the whole engine.
hpshaft | High-pressure shaft | 1 | Nickel alloy | Short and wide, turns two to four times faster.
@bearing b1 | Bearing 1, ball | 13 | Takes the thrust of the fan rotor.
@bearing b2 | Bearing 2, roller | 16 | Supports the slow shaft at the front.
@bearing b3 | Bearing 3, ball | 15 | Takes the thrust of the fast rotor. Fast, hot, highly loaded.
@bearing b4 | Bearing 4, roller | 18 | Sits below the combustor and the turbine, in the hottest place.
@bearing b5 | Bearing 5, roller | 16 | Supports the slow shaft at the rear.
seals | Carbon and labyrinth seals | 5 | Carbon, steel | Keep the oil in its chambers with a little air pressure.
== Accessory drive
igb | Inlet gearbox | 2 | Case-hardened steel | Two bevel gears take power from the fast shaft.
radial | Radial shaft | 1 | Alloy steel | Brings the power down. The starter turns the engine through it.
agbgears | Gears of the accessory gearbox | 6 | Case-hardened steel | One gear for each device.
agbbrg | Bearings of the accessory gearbox | 12 | Bearing steel | Small and fast.
agbhouse | Housing | 1 | Aluminium or magnesium | Carries all devices.
starter | Air starter | 1 | Steel, small turbine | Compressed air brings the engine to about a quarter of its speed.
fuelpump | Fuel pump with metering unit | 1 | Aluminium, steel | Pressure and dose of the fuel.
oilpump | Oil pump | 1 | Steel gears | Feeds the bearings and sucks the oil back.
hydpump | Hydraulic pump | 1 | Steel, nine pistons | Power for flaps and landing gear.
gen | Generator | 1 | Copper, steel, magnets | Electric power for the aircraft, about 90 kW and more.
pma | Small generator for the control | 1 | Permanent magnets | Keeps the engine computer alive even when all else fails.
== Oil, control and sensors
oiltank | Oil tank | 1 | Steel | About 20 litres for a whole flight.
oilfilter | Oil filter | 1 | Glass fibre | Its pressure drop is watched.
hx | Fuel and oil heat exchanger | 1 | Aluminium | Fuel cools the oil, the oil keeps the fuel from freezing.
chip | Magnetic chip detectors | 3 | Magnet in steel | Collect flakes from bearings and gears.
eec | Engine computer | 1 | Electronics, two channels | Controls everything and stores the data.
harness | Cable harness | 1 | Copper, heat-proof | A chafed cable is a common cause of false alarms.
vib | Vibration sensors | 2 | Piezo ceramic | One in front, one at the turbine.
egt | Exhaust gas temperature probes | 8 | Thermocouples | Their mean value shows how healthy the engine is.
speedp | Speed sensors | 2 | Magnetic sensors | One for each rotor: N1 and N2.
mounts | Engine mounts | 2 | Titanium, steel | Bring the thrust into the wing.
""", faults="""
bird | fanblades | Bird or ice strike | overload* | A blade is bent or notched. | Birds at take-off, ice from the spinner. | Jump of N1 vibration, eyes and camera.
hpcfod | hpcr | Damage by small stones | overload | Notches at the front edges, later cracks. | Dust, stones, a lost screw. | Borescope, less efficiency, surge.
b3spall | b3o | Spall in bearing 3 | fatigue* | Flakes from the raceway. | High load and speed, dirt in the oil. | Chip detectors, envelope at N2, oil analysis.
hptburn | hptb | Burned turbine blade | heat* | Coating flakes off, holes are blocked, the tip oxidises. | Dust, hot streaks, many starts. | Higher exhaust temperature, borescope.
disc | hptd | Crack in a turbine disc | fatigue | A crack at a bolt hole or in the bore. | Load cycles at every flight, a flaw from casting. | Life limit, ultrasound and eddy current at overhaul.
coke | nozzles | Coked fuel nozzle | heat | Burned fuel changes the spray. | Heat after shutdown. | Uneven temperatures around the exhaust.
linercrack | linero | Cracked liner | heat | Cracks between cooling holes. | Heating and cooling at every flight. | Borescope.
sealleak | seals | Oil leak at a seal | wear | Oil burns in the engine or smells in the cabin. | Worn carbon. | Oil consumption, smell.
agbf | agbgears | Damaged accessory gear | fatigue | A tooth breaks, one device stops. | Resonance of a thin wheel. | Chips, mesh frequency.
rub | abrad | Fan rubs the case | assembly | The strip is worn, the gap grows. | Hard landing, unbalance. | Vibration, thrust gets worse.
lptflutter | lptr | Vibrating turbine blades | flow | A row of thin blades swings and cracks. | The gas excites a natural frequency. | Blade tip timing.
""")
UNITS["helidrive"] = dict(name="Helicopter drive train, complete", route="machines-planetary", text="Two engines drive one main rotor and one tail rotor through three gearboxes. No part of this chain has a spare, so no other drive is watched so closely.", pieces="""
== Input from the engines
inshaft | Engine shafts | 2 | Steel | Bring about 6,000 to 20,000 turns per minute into the main gearbox.
disccoup | Disc couplings | 4 | Stainless steel sheets | Bend a little at every turn, because engine and gearbox are never exactly in line.
freewheel | Freewheels | 2 | Hardened steel | Let the rotor turn on when an engine stops. Without them no safe landing without power.
inpinion | Input bevel pinions | 2 | Case-hardened steel | Turn the direction from flat to upright.
@bearing inb | Input pinion bearing | 11 | Fast bearing with thrust from the bevel gear. | 2
== Main gearbox
-- Bevel stage
bull | Large bevel wheel | 1 | Case-hardened steel | Joins the power of both engines.
sunh2 | Sun shaft | 1 | Alloy steel | Hollow shaft from the bevel wheel to the sun.
@bearing lb | Lower shaft bearing | 14 | Holds the sun shaft.
-- Planetary stage
sunh | Sun gear | 1 | Case-hardened steel | 28 teeth, meets five planets.
planh | Planet gears | 5 | Case-hardened steel | Thin rims, because every gram flies.
planb | Planet bearings | 120 | Bearing steel | Balls or rollers inside the planets.
planp | Planet pins | 5 | Steel | Fixed in the carrier plate.
ringh | Ring gear | 1 | Case-hardened or nitrided steel | Part of the housing.
carh | Planet carrier | 1 | Titanium or steel | A plate that turns with the rotor. Cracks here have led to accidents.
-- Rotor mast
mast | Rotor mast | 1 | Steel or titanium | Carries the whole helicopter and the full torque.
@bearing mb | Mast bearing | 16 | Carries the lift of the rotor.
-- Housing and mounts
mgbh | Housing | 1 | Magnesium or aluminium | Light, but sensitive to corrosion.
feet | Struts to the airframe | 4 | Titanium | The helicopter hangs on these four rods.
sumph | Oil sump | 1 | Magnesium | Some gearboxes must run 30 minutes without oil.
== Devices of the main gearbox
oph | Oil pump | 1 | Steel gears | Often two pumps, for safety.
hyh | Hydraulic pumps | 2 | Steel | Power for the controls. Two separate systems.
genh | Generator | 1 | Copper and steel | Electric power.
fanh | Oil cooler with fan | 2 | Aluminium | Blows air through the cooler.
== Rotor head
-- Swashplate
swf | Fixed ring with rods | 4 | Aluminium, steel | The pilot tilts and lifts it with three rods.
swb | Swashplate bearing | 24 | Bearing steel, grease | Joins the fixed and the turning ring.
swr | Turning ring | 1 | Aluminium | Turns with the rotor and passes the tilt on.
sciss | Scissors | 3 | Steel | Force the ring to turn with the mast.
links | Pitch links | 4 | Steel or titanium | Turn each blade once per revolution up and down. Loose ends rattle.
horn | Pitch horns | 4 | Titanium | Levers at the blade grips.
-- Hub
hubh | Hub | 5 | Titanium or fibre composite | Holds the blades against 20 to 40 tonnes each.
elasto | Elastomeric bearings | 20 | Rubber and steel in layers | Let the blade move without oil. They age visibly.
grips | Blade grips | 4 | Titanium | Clamp the blade roots.
damp | Lead-lag dampers | 4 | Oil or rubber | Stop the blades from swinging in the plane, which could shake the helicopter to pieces on the ground.
mblade | Roots of the main blades | 4 | Glass and carbon fibre, metal edge | The full blades are much longer.
== Tail drive
-- First part
tko | Output bevel gear | 1 | Case-hardened steel | Takes power for the tail rotor.
rbrake | Rotor brake | 2 | Steel | Stops the rotor on the ground.
tshaft | Drive shafts | 3 | Aluminium tubes | Long, light and fast.
tcoup | Flexible couplings | 12 | Stainless steel sheets | The tail boom bends in flight. The couplings follow.
@bearing hb | Hanger bearing | 9 | Holds the long shaft under the boom. Greased for life.
hang | Bearing bracket | 1 | Aluminium | Fixes the bearing to the boom.
damper | Damper ring | 1 | Soft material | Touches the shaft only when it swings at its critical speed.
-- Intermediate gearbox
igp | Pair of bevel gears | 2 | Case-hardened steel | Turns the drive up along the fin.
igh | Housing | 1 | Magnesium | Splash oil, a small magnet plug.
ishaft | Inclined shaft | 1 | Aluminium tube | Leads up to the tail gearbox.
@bearing ib | Bearing of the inclined shaft | 9 | Holds the shaft in the fin.
-- Tail gearbox
tgp | Pair of bevel gears | 2 | Case-hardened steel | Turns by 90 degrees and slows down.
tgh | Housing | 1 | Magnesium | Small, hot, far from the crew.
@bearing tb | Tail rotor bearing | 11 | Carries the thrust of the tail rotor.
-- Tail rotor
tmast | Tail rotor shaft | 1 | Steel | Hollow, the control rod runs inside.
thub | Tail rotor hub | 1 | Titanium | Holds four blades.
tblade | Tail rotor blades | 4 | Glass and carbon fibre | Balance the torque of the main rotor.
tspider | Pitch spider | 3 | Steel | Changes the angle of all blades together: this is how the pilot steers.
tail | Line of the tail boom | 1 | Drawn only as a line | Shows where the boom lies.
== Sensors
chiph | Chip detectors | 3 | Magnet with electric contact | A warning light comes on in the cockpit.
acch | Acceleration sensors | 5 | Piezo ceramic | Part of the health and usage monitoring system, HUMS.
""", faults="""
carcrack | carh | Crack in the planet carrier | fatigue* | A crack starts at the edge of a pin hole. | Notch, bending in every turn. | Uneven sidebands of the planet mesh; hard to see otherwise.
planspall | planb | Spall of a planet bearing | fatigue* | Flakes break off; the planet can break too. | High load in a thin rim. | Chip detectors, separation methods, planet averaging.
bevelc | inpinion | Crack of the bevel pinion | fatigue | A crack runs through the thin web. | Residual stress, corrosion pit. | Time synchronous average, FM4.
mastb | mbo | Mast bearing damage | fatigue | Slow bearing with high load spalls. | Water in the grease or oil. | Envelope at low speed, particles.
hangb | hbo | Worn hanger bearing | lube* | Grease is gone, the bearing gets hot. | Age, water. | Temperature, 1× and 2× of the tail shaft.
coupf | tcoup | Cracked coupling sheets | fatigue | One sheet after the other breaks. | Bad alignment. | 1× and 2× of the shaft, eyes.
tailb | tbo | Tail gearbox bearing | overload | The bearing fails and the control rod with it. | Too much thrust, lost grease. | Vibration trend, temperature.
swbf | swb | Swashplate bearing | lube | Rough running, wear. | Water, missing grease. | Force on the controls, vibration at 1P.
elf | elasto | Aged rubber bearing | wear | Rubber crumbs, cracks between the layers. | Sun, oil, cold. | Eyes.
dampf | damp | Weak damper | wear | One blade swings more than the others. | Leak, aged rubber. | 1P sideways, danger of ground resonance.
oill | mgbh | Loss of oil | lube | The gears run dry within minutes. | Broken stud, leaking cooler. | Pressure and temperature.
""")
UNITS["cardrive"] = dict(name="Car drive line, complete", route="machines-gear", text="Clutch, five-speed gearbox, propeller shaft and rear axle of a car with rear-wheel drive. The complete way of the torque from the engine to the wheels.", pieces="""
== Clutch
flywheel | Flywheel with starter ring | 2 | Cast iron, steel | Smooths the engine. The starter grips its teeth.
clutchdisc | Clutch disc | 2 | Steel with friction lining | Pressed between flywheel and plate, it carries the torque by friction.
springsc | Torsion springs | 6 | Spring steel | Swallow the shaking of the engine.
pressure | Pressure plate | 1 | Cast iron | Presses on the disc.
diaphragm | Diaphragm spring | 18 | Spring steel | Eighteen fingers. Press the middle, and the edge lets go.
cover | Clutch cover | 1 | Steel sheet | Holds plate and spring, screwed to the flywheel.
@bearing rel | Release bearing | 12 | Pushes on the turning fingers when you press the pedal.
fork | Release fork | 1 | Steel | Moves the release bearing.
== Gearbox
-- Input
input | Input shaft | 1 | Case-hardened steel | Brings the engine speed into the box.
constant | Constant gear pair | 2 | Case-hardened steel | Always in mesh, drives the layshaft.
@bearing inbg | Input bearing | 9 | Holds the input shaft in the housing.
-- Layshaft
layshaft | Layshaft | 1 | Case-hardened steel | Carries the small wheels of all gears.
g1l | First gear, wheel on the layshaft | 1 | Case-hardened steel | 17 teeth.
g2l | Second gear, wheel on the layshaft | 1 | Case-hardened steel | 22 teeth.
g3l | Third gear, wheel on the layshaft | 1 | Case-hardened steel | 28 teeth.
g4l | Fourth gear, wheel on the layshaft | 1 | Case-hardened steel | 35 teeth.
@bearing lya | Layshaft bearing, front | 10 | Holds the layshaft.
@bearing lyb | Layshaft bearing, rear | 10 | Carries most load in first and second gear.
-- Output shaft
output | Output shaft | 1 | Alloy steel | The loose wheels turn on it until one is locked.
g1 | First gear, loose wheel | 1 | Case-hardened steel | 46 teeth: slow and strong.
g2 | Second gear, loose wheel | 1 | Case-hardened steel | 41 teeth.
g3 | Third gear, loose wheel | 1 | Case-hardened steel | 35 teeth.
g4 | Fourth gear, loose wheel | 1 | Case-hardened steel | 28 teeth.
needles | Needle bearings | 64 | Bearing steel | Thin rollers between the loose wheels and the shaft.
@bearing oub | Output bearing | 9 | Holds the shaft at the rear.
-- Synchronisers
synh | Hubs | 3 | Steel | Sit fixed on the shaft.
synr | Synchroniser rings | 6 | Brass or steel with carbon | Small cone brakes that bring the wheel to the speed of the shaft.
sleeve | Shift sleeves | 3 | Steel | Slide over the teeth and lock wheel and shaft.
detent | Detent balls | 9 | Bearing steel | Hold the sleeve in the middle.
-- Shifting
forks | Shift forks | 3 | Steel or aluminium | Move the sleeves.
rails | Shift rails | 3 | Steel | Carry the forks.
lever | Gear lever | 1 | Steel, plastic knob | In your hand.
-- Housing
bell | Clutch housing | 1 | Aluminium | Joins engine and gearbox.
case | Gearbox housing | 1 | Aluminium | Holds the shafts in line.
bolts | Housing bolts | 10 | Steel 8.8 | Join the box to the engine.
gboil | Oil filling | 1 | Gear oil | The lower wheels carry it up by splashing.
== Propeller shaft
yoke | Output yoke | 1 | Steel | Joins gearbox and first joint.
ujoint | Universal joints | 3 | Steel crosses | Pass the torque around a bend. The speed trembles twice per turn.
ujneed | Needle caps | 12 | Bearing steel | Only swing a little, so the grease is pressed out.
pshaft | Shaft tubes | 2 | Steel or carbon fibre | Turn as fast as the gearbox output.
slip | Sliding splines | 1 | Steel | Change the length when the axle moves up and down.
@bearing cen | Centre bearing | 9 | Holds the two-part shaft in the middle.
rubber | Rubber ring of the centre bearing | 1 | Rubber | Keeps vibration away from the car body.
weights | Balance weights | 2 | Steel | Welded on in the balancing machine.
== Rear axle
-- Differential
dpinion | Drive pinion | 1 | Case-hardened steel | 11 teeth, turns the direction by 90 degrees.
@bearing dpb | Pinion bearing | 13 | Preloaded taper roller bearing in real axles.
crown | Crown wheel | 1 | Case-hardened steel | 41 teeth, the last reduction.
dcase | Differential case | 1 | Ductile iron | Turns with the crown wheel and carries the small gears.
dpin | Cross pin | 1 | Steel | Axle of the small bevel gears.
spider | Differential pinions | 2 | Case-hardened steel | Stand still when driving straight, turn in a bend.
sideg | Side gears | 2 | Case-hardened steel | Drive the two half shafts.
-- Half shafts
half | Half shafts | 2 | Alloy steel | To the left and the right wheel.
cv | Constant velocity joints | 28 | Hardened steel | Six balls each. They bend without trembling.
boots | Rubber boots | 4 | Rubber or plastic | A small tear lets the grease out and the dirt in.
-- Wheels
@bearing wbr | Wheel bearing | 24 | Two rows of balls carry the car. | 2
wheelh | Wheel hubs with studs | 12 | Steel | The wheels are screwed on here.
bdisc | Brake discs | 2 | Grey cast iron | Turn heat into air.
bcal | Brake calipers | 2 | Cast iron or aluminium | Press the pads against the disc.
abs | Toothed rings for the wheel sensors | 2 | Steel | 36 teeth give 36 pulses per turn: a free speed signal for diagnosis.
axleh | Axle housing | 1 | Cast iron, steel tubes | Holds everything and the oil.
""", faults="""
clutchslip | clutchdisc | Slipping clutch | wear* | The lining is thin or oily, engine speed runs away. | Many starts, oil leak. | Engine speed against car speed.
relb | relo | Noisy release bearing | lube | Whistles when the pedal is pressed. | Grease lost. | Noise only with the pedal down.
syncw | synr | Worn synchroniser ring | wear* | Gears scrape when shifting. | Quick shifting, wrong oil. | Time needed for a shift.
jump | sleeve | Gear jumps out | wear | The teeth of the sleeve are rounded. | Half-engaged gears. | Sudden loss of drive.
g2pit | g2 | Pitting on second gear | fatigue | Craters on the flanks. | High torque, thin oil. | Howling only in this gear, mesh frequency.
layb | lybo | Layshaft bearing | fatigue* | Rough running in all gears but the direct one. | Load of the low gears. | Envelope, noise in neutral with the clutch closed.
ujw | ujneed | Worn universal joint | lube* | Clicks when the load changes. | Water and lost grease. | 2× of the propeller shaft, a knock at starting.
unb | weights | Unbalance of the shaft | assembly | The car hums at one speed. | A lost weight, a dent. | 1× of the propeller shaft.
hyp | crown | Worn crown wheel | wear | Howls when pulling or when rolling. | Wrong setting, old oil. | Mesh frequency of the axle, changes with load.
bootc | boots | Torn boot | wear* | The joint clicks in tight bends. | Age, stones. | Eyes.
whb | wbro | Wheel bearing | fatigue* | Hums louder with speed, changes in bends. | Water, kerb hits. | Wheel speed signal, vibration at the hub.
""")
UNITS["nacelle"] = dict(name="Wind turbine nacelle, complete", route="machines-wind-turbine", text="Everything on top of the tower: hub, blade angle drives, main shaft, gearbox, generator, converter, yaw drive. The whole house turns with the wind.", pieces="""
== Hub
-- Rotor
spin | Spinner | 1 | Glass fibre | Weather cover of the hub.
hub | Hub | 4 | Ductile iron EN-GJS-400-18-LT | Up to 60 tonnes. Joins three blades and the shaft.
roots | Blade roots | 3 | Glass fibre and epoxy | The first metres of the blades.
tbolts | Blade bolts | 84 | Steel 10.9 | Hold the blades. Their tension must be checked.
-- Blade angle drive (pitch)
pbo | Pitch bearings: outer rings | 3 | Steel, hardened tracks | Fixed to the hub.
pballs | Pitch bearings: balls | 78 | Bearing steel | Move only a few degrees back and forth, which is hard for the grease film.
pbin | Pitch bearings: inner rings with teeth | 3 | Steel | The blade is bolted to them.
pmot | Pitch motors | 3 | Copper, steel | Turn the blades. Each one can stop the turbine alone.
pgb | Pitch gearboxes | 3 | Steel | Slow the motors down more than a hundred times.
ppin | Pitch pinions | 3 | Case-hardened steel | Always work at the same few teeth.
pbat | Batteries for the pitch drives | 3 | Lithium, lead or capacitors | Turn the blades out of the wind when the grid fails.
hubc | Hub control box | 1 | Electronics | Speaks with the nacelle through slip rings.
lim | Limit switches | 3 | Steel, plastic | Know the end positions.
== Main shaft
mshaft | Main shaft | 1 | Forged steel or ductile iron | Carries the weight of the rotor and the torque.
mbolts | Hub bolts | 28 | Steel 10.9 | Join hub and shaft.
@bearing mb | Main bearing | 44 | Carries rotor and gusts at 5 to 20 rpm.
mhouse | Bearing housing | 3 | Ductile iron | Brings the loads into the frame.
mseal | Seals | 2 | Rubber | Keep the grease in.
lock | Rotor lock disc | 1 | Steel | Holes for a pin: nobody enters the hub while the rotor can turn.
grease | Automatic greaser | 2 | Plastic, steel pipe | Presses in fresh grease every day.
ltng | Lightning brushes | 2 | Carbon | Lead lightning past the bearing.
== Gearbox and coupling
shr | Shrink disc | 1 | Steel | Joins main shaft and gearbox.
gb1 | Planetary part of the gearbox | 1 | Ductile iron | Opened up in the model of the complete gearbox.
gb2 | Helical part of the gearbox | 1 | Ductile iron | Raises the speed to 1,000 to 1,800 rpm.
garm | Torque arms | 2 | Ductile iron | Hold the gearbox against the torque.
gsup | Rubber supports | 2 | Rubber and steel | Keep noise out of the tower.
hsh | High-speed shaft end | 1 | Steel | Drives the generator.
bdisk | Brake disc | 1 | Steel | For parking and emergencies.
bcalp | Brake caliper | 1 | Cast iron | Closed by springs, opened by oil.
coup | Coupling with elastic links | 14 | Steel, rubber, glass fibre | Follows small shifts and blocks stray currents.
spacer | Spacer tube | 1 | Glass fibre | An insulating tube between gearbox and generator.
== Generator
-- Electrical part
gframe | Frame with fins | 13 | Cast iron or steel | Holds the core and gives off heat.
score | Stator core sheets | 7 | Silicon steel | Thousands of thin sheets in a real machine.
swind | Stator winding ends | 2 | Copper, mica, resin | The coils come out of the core and turn back here.
grotor | Rotor with shaft | 2 | Steel, copper or magnets | Its field turns past the coils.
slipr | Slip rings | 3 | Steel or bronze | Lead current into the rotor.
brush | Brushes | 9 | Carbon | Wear away and make conducting dust.
-- Mechanical part
@bearing gba | Generator bearing, drive side | 9 | Insulated in many machines.
@bearing gbb | Generator bearing, other side | 9 | Often suffers from stray currents.
gfan | Fan | 9 | Plastic or steel | Blows air through the machine.
enc | Speed encoder | 1 | Electronics | Tells the converter where the rotor is.
earth | Earthing brush | 1 | Carbon or silver | Leads shaft currents away from the bearings.
gfeet | Generator feet | 4 | Steel, rubber | Alignment is set here with thin sheets.
== Electrics
conv | Converter | 1 | Power transistors | Turns current of any frequency into 50 or 60 Hz.
trafo | Transformer | 5 | Copper, steel, resin | Lifts the voltage to 20 to 66 kV.
ctrl | Control cabinet | 1 | Electronics | Decides every second about blade angle, power and direction.
cables | Power cables | 1 | Copper or aluminium | Twist when the nacelle turns. After three turns it winds back.
cool | Cooler on the roof | 13 | Aluminium | Gives the heat of gearbox and generator to the wind.
hyd | Hydraulic unit | 2 | Steel | Pressure for the brakes.
== Frame and yaw drive
bed | Main frame | 3 | Ductile iron and welded steel | Everything stands on it.
ybo | Yaw bearing | 1 | Steel, or plastic pads | Lets the nacelle turn on the tower.
yring | Yaw ring with teeth | 2 | Hardened steel | 120 teeth, fixed to the tower.
ymot | Yaw motors | 4 | Copper, steel | Turn the house slowly into the wind.
ygb | Yaw gearboxes | 4 | Steel | Reduce the speed about a thousand times.
ypin | Yaw pinions | 4 | Case-hardened steel | Wear most in the main wind direction.
ybrk | Yaw brakes | 6 | Cast iron, pads | Hold the nacelle still.
ycnt | Cable twist counter | 1 | Plastic | Counts the turns.
tower | Tower top | 1 | Steel S355 | Conical tube of rolled plates.
ladder | Ladder | 9 | Aluminium | The last metres of a long way up.
== Nacelle cover and service
cover | Nacelle cover | 1 | Glass fibre | Protects from rain, salt and noise.
hatch | Roof hatch | 1 | Glass fibre | Way to the wind sensors, always with a harness.
crane | Service crane | 3 | Steel | Lifts tools and small parts from the ground.
== Sensors
vane | Wind vane and anemometer | 6 | Plastic, aluminium, heated | Direction and speed of the wind.
light | Warning light | 1 | LED | For aircraft.
vibs | Acceleration sensors | 6 | Piezo ceramic | Main bearing, gearbox, generator, frame.
smoke | Smoke detectors | 2 | Plastic | A fire up there can hardly be reached.
""", faults="""
mbs | mbo | Worn main bearing | lube* | Grey, worn tracks instead of flakes. | Slow turning gives no full grease film. | Temperature, grease samples, very low frequencies.
mbs2 | mbi | Ring creeps on the shaft | assembly | The inner ring slides and wears its seat. | Fit too loose. | Marks on ring and shaft, noise.
pitchb | pballs | False brinelling in the pitch bearing | wear* | Dents where the balls rock. | Tiny movements at the same place. | Motor current of the pitch drive.
pitchbat | pbat | Weak pitch battery | electric* | The blade cannot feather at grid loss. | Age, cold, heat. | Regular load test.
yawt | yring | Broken yaw teeth | overload | A few teeth carry all gusts. | Brakes let go in strong wind. | Motor current, noise.
genflute | gbbo | Washboard pattern by current | electric* | Fine grooves across the raceway. | Converter voltage leaks through the bearing. | High-frequency band, shaft voltage.
slipw | brush | Worn brushes | wear* | Sparks, carbon dust, short circuit. | Normal wear, damp air. | Length sensor, eyes.
coupm | coup | Bad alignment | assembly | The links tire. | Rubber supports settle with the years. | 2× of the generator speed, laser.
convf | conv | Converter failure | heat* | A power module burns out. | Heating and cooling with every gust. | Temperature, switching times.
icev | vane | Iced wind sensor | flow | The turbine sees wrong wind. | Frost, broken heating. | Compare power and wind with neighbours.
boltl | tbolts | Broken blade bolt | fatigue | One bolt after the other cracks. | Lost preload. | Ultrasound, tightening check.
hydl | hyd | Oil leak | wear | Pressure falls, the pump runs more often. | Old hoses. | Pump run time.
""")
