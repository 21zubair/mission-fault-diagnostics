#!/usr/bin/env python3
"""Typical operating numbers of every machine for the "Run it" panel. Writes data/run.json.

One line per machine: id | power in kW at full speed, exponent | what gets warm, cold, hot in °C | vibration in mm/s | noise in dB(A), where | another number, unit, value at full speed, exponent | seconds to speed up
All values are typical for the kind of machine and rounded; they are general knowledge, not data of one product.
"""
import json
from pathlib import Path
ROWS = """
quad | .25 3 | Motor winding 25 75 | 6 | 75 at 1 m | Thrust N 18 2 | 1
uav | 85 3 | Cylinder head 25 105 | 5 | 95 at 5 m | Thrust N 2000 2 | 4
missile | 900 3 | Turbine gas 25 850 | 3 | 125 at 10 m | Thrust N 3000 2 | 5
evtol | 450 3 | Motor winding 25 95 | 4 | 75 at 30 m | Thrust kN 25 2 | 3
heli | 1800 3 | Turbine gas 25 720 | 6 | 95 at 30 m | Rotor thrust kN 60 2 | 12
turboprop | 3700 3 | Turbine gas 25 780 | 5 | 105 at 30 m | Thrust kN 60 2 | 8
airliner | 40000 3 | Exhaust gas 25 850 | 2 | 130 at 30 m | Thrust kN 240 2.6 | 9
fighter | 60000 3 | Turbine gas 25 1000 | 3 | 140 at 30 m | Thrust kN 150 2.6 | 6
wing | 80000 3 | Turbine gas 25 850 | 2 | 130 at 30 m | Thrust kN 300 2.6 | 9
tiltrotor | 9000 3 | Turbine gas 25 800 | 6 | 105 at 30 m | Rotor thrust kN 220 2 | 12
cargo | 120000 3 | Exhaust gas 25 850 | 2 | 135 at 30 m | Thrust kN 900 2.6 | 10
bizjet | 9000 3 | Exhaust gas 25 820 | 2 | 120 at 30 m | Thrust kN 60 2.6 | 7
tandem | 7000 3 | Turbine gas 25 780 | 7 | 105 at 30 m | Rotor thrust kN 200 2 | 14
airship | 450 3 | Cylinder head 25 110 | 4 | 90 at 10 m | Thrust kN 8 2 | 4
amphibian | 3500 3 | Turbine gas 25 780 | 5 | 105 at 30 m | Thrust kN 60 2 | 8
trainer | 120 3 | Cylinder head 25 190 | 6 | 95 at 5 m | Thrust kN 2.4 2 | 3
awacs | 7600 3 | Turbine gas 25 780 | 5 | 105 at 30 m | Thrust kN 90 2 | 8
sst | 180000 3 | Turbine gas 25 950 | 3 | 145 at 30 m | Thrust kN 560 2.6 | 9
gyro | 75 3 | Cylinder head 25 110 | 6 | 90 at 5 m | Thrust kN 1.6 2 | 3
coaxial | 3200 3 | Turbine gas 25 750 | 7 | 98 at 30 m | Rotor thrust kN 110 2 | 13
agridrone | 12 3 | Motor winding 25 85 | 7 | 85 at 5 m | Thrust N 700 2 | 1
openfan | 15000 3 | Exhaust gas 25 850 | 2 | 125 at 30 m | Thrust kN 110 2.6 | 9
rocket | 25000 3 | Turbine gas 15 700 | 8 | 180 at 30 m | Thrust kN 1000 2 | 2
shuttle | 170000 3 | Turbine gas -150 680 | 8 | 140 at 500 m | Engine thrust kN 6800 2 | 4
turbopump | 25000 3 | Turbine gas 15 700 | 8 | 130 at 5 m | Outlet pressure bar 250 2 | 2
satellite | .02 1 | Wheel bearing 10 25 | .1 | 0 in space | Spin momentum Nms 12 1 | 60
station | 30 1 | Pump motor 20 35 | .3 | 60 in the cabin | Coolant flow kg/h 3000 1 | 5
rover | .1 1 | Drive motor -40 -10 | .5 | 45 at 2 m | Ground speed cm/s 4 1 | 2
marsheli | .35 3 | Motor winding -60 40 | 3 | 60 at 5 m | Thrust N 9 2 | 6
spacearm | .4 1 | Joint motor -20 45 | .5 | 20 in vacuum, felt through the wall | Speed at the hand m/min 20 1 | 10
crawler | 4100 2 | Engine cooling 25 90 | 3 | 95 at 10 m | Speed km/h 1.6 1 | 30
ship | 50000 3 | Exhaust gas 30 350 | 5 | 105 in the engine room | Ship speed knots 22 1 | 40
submarine | 25000 3 | Turbine oil 25 60 | 1 | 85 in the engine room | Speed knots 20 1 | 40
auv | 1.5 3 | Motor winding 8 30 | .5 | 60 in water at 10 m | Speed knots 4 1 | 3
rig | 800 1.2 | Gearbox oil 25 75 | 6 | 95 at 5 m | Torque kNm 60 .6 | 6
carrier | 190000 3 | Turbine oil 25 60 | 3 | 95 in the engine room | Ship speed knots 30 1 | 60
destroyer | 75000 3 | Exhaust gas 25 550 | 3 | 100 in the engine room | Ship speed knots 30 1 | 30
cruise | 40000 3 | Motor winding 30 105 | 2 | 80 beside the motor | Ship speed knots 22 1 | 30
lng | 25000 3 | Exhaust gas 30 300 | 5 | 105 in the engine room | Ship speed knots 19 1 | 40
hovercraft | 3000 3 | Cooling water 25 85 | 7 | 100 at 20 m | Cushion pressure kPa 2.5 2 | 8
tug | 3800 3 | Cooling water 25 85 | 8 | 105 in the engine room | Bollard pull kN 700 2 | 6
icebreaker | 45000 3 | Motor winding 10 95 | 6 | 105 in the engine room | Thrust kN 3500 2 | 40
dredger | 20000 2 | Gearbox oil 15 65 | 8 | 105 on deck | Mixture m³/h 12000 1 | 25
rotorship | 9000 3 | Cooling water 15 85 | 5 | 100 in the engine room | Push of the wind kN 250 2 | 30
train | 9000 2 | Axle bearing 25 60 | 2 | 90 at 25 m | Speed km/h 300 1 | 40
ev | 150 2 | Motor winding 25 90 | 1 | 65 inside | Speed km/h 150 1 | 8
car | 75 3 | Coolant 25 92 | 3 | 72 at 7 m | Road speed km/h 100 1 | 5
piston | 90 1.3 | Cooling water 25 90 | 5 | 95 at 1 m | Oil pressure bar 4 .6 | 2
turbo | 60 3 | Turbine gas 25 850 | 2 | 100 at 1 m | Charge pressure bar 1.6 2 | 2
harvester | 350 1.3 | Cooling water 25 90 | 9 | 90 at 5 m | Threshed grain t/h 45 1 | 6
tbm | 4000 1 | Main bearing oil 25 55 | 4 | 90 in the shield | Advance mm/min 50 1 | 15
tank | 1100 1.3 | Cooling water 25 100 | 9 | 110 at 5 m | Speed km/h 65 1 | 3
excavator | 120 2 | Hydraulic oil 20 75 | 5 | 100 at 2 m | Digging force kN 150 0 | 2
bucketwheel | 16500 2 | Gearbox oil 10 75 | 6 | 100 at 10 m | Earth m³/h 10000 1 | 30
haultruck | 2600 2 | Cooling water 25 95 | 6 | 105 at 5 m | Speed km/h 45 1 | 4
motorbike | 60 2 | Engine oil 20 105 | 7 | 95 at 5 m | Speed km/h 180 1 | 2
loco | 3000 2 | Cooling water 25 90 | 6 | 95 at 7.5 m | Pull kN 400 -1 | 10
crane | 45 1 | Hoist gearbox 15 60 | 3 | 78 at 10 m | Lifting speed m/min 60 1 | 3
cablecar | 500 1 | Gearbox oil 5 70 | 3 | 80 in the drive room | Rope speed m/s 6 1 | 30
wind | 3000 3 | Gearbox oil 15 65 | 1.5 | 100 at the hub | Wind m/s 12 1 | 30
hydro | 200000 3 | Thrust bearing 20 55 | 1 | 90 in the turbine hall | Water flow m³/s 250 1 | 25
steam | 600000 1 | Bearing metal 40 85 | 2 | 90 at 1 m | Steam pressure bar 180 1 | 40
sco2 | 15000 2 | Turbine gas 35 500 | 2 | 95 at 1 m | Pressure in front of the turbine bar 200 1 | 60
caes | 300000 1 | Air in front of the blades 20 180 | 2 | 95 at 1 m | Air flow kg/s 670 1 | 60
syncon | 2000 2.5 | Stator winding 25 90 | 1.5 | 88 at 1 m | Stored energy MJ 1900 2 | 180
gas | 250000 1 | Exhaust gas 25 610 | 2 | 95 at 1 m | Pressure ratio - 19 1.6 | 25
nuclear | 6500 3 | Bearing water 40 65 | 2 | 95 at 1 m | Water flow t/h 22000 1 | 20
directdrive | 6000 3 | Generator winding 15 100 | 1 | 100 at the hub | Wind m/s 12 1 | 30
floating | 9500 3 | Gearbox oil 12 62 | 2 | 105 at the hub | Wind m/s 12 1 | 30
vawt | 5 3 | Generator winding 15 60 | 3 | 60 at 10 m | Wind m/s 11 1 | 10
tidal | 1500 3 | Gearbox oil 10 50 | 1 | 90 in the nacelle | Water speed m/s 2.7 1 | 25
pelton | 130000 1 | Bearing oil 20 60 | 1.5 | 100 in the hall | Jet speed m/s 140 0 | 60
genset | 2000 1 | Cooling water 40 90 | 8 | 102 at 1 m | Voltage V 400 0 | 1
flystore | 100 1 | Motor winding 20 80 | .8 | 65 at 1 m | Stored energy kWh 25 2 | 60
pumpjack | 22 1 | Gearbox oil 10 55 | 4 | 75 at 10 m | Oil m³/day 15 1 | 5
pump | 45 3 | Bearing housing 25 60 | 2 | 82 at 1 m | Water flow m³/h 180 1 | 2
chiller | 90 2.5 | Motor winding 25 95 | .5 | 70 at 1 m | Cooling kW 385 1.2 | 20
compressor | 75 1 | Oil at the outlet 25 85 | 3 | 72 at 1 m | Air pressure bar 7.5 .3 | 3
blower | 55 3 | Bearing housing 25 65 | 3 | 90 at 1 m | Air flow m³/h 40000 1 | 5
motor | 15 1 | Winding 25 95 | 1.5 | 68 at 1 m | Torque Nm 97 .2 | 2
gearbox | 250 1 | Oil 25 72 | 2.2 | 84 at 1 m | Torque out kN m 11 0.2 | 4
cnc | 15 1 | Spindle bearing 22 40 | .6 | 75 at 1 m | Cutting speed m/min 380 1 | 3
robot | 3 1 | Gear oil 22 55 | 1 | 70 at 1 m | Tool speed m/s 2 1 | 1
conveyor | 250 1 | Gearbox oil 20 70 | 3 | 80 at 1 m | Material t/h 2000 1 | 10
paper | 10000 1 | Dryer bearing 25 95 | 2 | 90 at 1 m | Paper speed m/min 1200 1 | 30
mill | 5000 1 | Trunnion oil 25 55 | 4 | 100 at 1 m | Ore t/h 400 1 | 12
kiln | 400 1 | Shell 25 300 | 2 | 80 at 5 m | Clinker t/day 4000 1 | 30
elevator | 8 1 | Motor winding 22 60 | .5 | 55 in the shaft | Car speed m/s 2.5 1 | 2
rolling | 8000 1 | Backup bearing oil 20 65 | 3 | 100 at 5 m | Rolling force kN 25000 0 | 3
crusher | 160 1 | Main bearing 20 70 | 9 | 105 at 5 m | Stone t/h 400 1 | 20
turbomol | .5 1 | Rotor 20 90 | .3 | 48 at 1 m | Pumping speed l/s 700 1 | 180
recip | 900 1 | Discharge gas 25 140 | 8 | 92 at 1 m | Pressure bar 200 1 | 10
cooltower | 110 3 | Gearbox oil 20 75 | 5 | 85 at 5 m | Air m³/s 600 1 | 10
extruder | 250 1 | Gearbox oil 20 70 | 3 | 85 at 1 m | Melt pressure bar 300 1 | 20
washer | .5 1 | Motor winding 20 70 | 8 | 74 at 1 m | Force on wet clothes g 330 2 | 8
hdd | .007 1 | Case 25 42 | .2 | 28 at 0.5 m | Data speed MB/s 180 1 | 3
ct | 60 1 | X-ray tube oil 25 60 | .5 | 65 in the room | Force at the ring g 28 2 | 15
centrifuge | 1.2 2 | Motor winding 22 60 | .5 | 62 at 1 m | Force on the tube g 25000 2 | 20
dental | .02 1 | Bur tip 25 40 | .5 | 72 at 0.3 m | Air pressure bar 2.5 1 | 1
heatpump | 3 1 | Hot gas 10 85 | 2 | 50 at 1 m | Heat kW 9 1 | 10
drill | .5 1 | Motor winding 20 90 | 6 | 80 at 1 m | Torque Nm 60 0 | .3
watch | .000001 1 | Movement 20 32 | .1 | 25 at 5 cm | Beats per hour 28800 0 | 1
heartpump | .005 1 | Pump housing 37 38.5 | .1 | 30 at 1 m | Blood flow l/min 5 1 | 5
"""

def rows():
    for line in ROWS.strip().splitlines():
        c = [x.strip() for x in line.split("|")]
        kw, ex = map(float, c[1].split()); *t, a, b = c[2].split(); db, where = c[4].split(" ", 1); *n, unit, v, e = c[5].split()
        yield c[0], {"kw": [kw, ex], "warm": [" ".join(t), float(a), float(b)], "vib": float(c[3]), "db": [int(db), where], "extra": [" ".join(n), "" if unit == "-" else unit, float(v), float(e)], "up": float(c[6])}

if __name__ == "__main__":
    root = Path(__file__).parent.parent; D = dict(rows()); ids = [m["id"] for m in json.loads((root / "data/machines.json").read_text())["machines"]]
    assert set(D) == set(ids), set(D) ^ set(ids); D = {i: D[i] for i in ids}
    (root / "data/run.json").write_text(json.dumps(D, ensure_ascii=False, separators=(",", ":")) + "\n"); print(len(D), "machines")
