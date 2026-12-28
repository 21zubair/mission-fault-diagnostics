#!/usr/bin/env python3
"""Course lists of six aerospace schools -> data/aero.json. Run: python3 tools/build_aero.py

The lists in tools/aero/ were copied from the public course catalogues in December 2026.
Subject, part and level are set here by rules, so a new line in courses.txt needs nothing else."""
import json, re
from pathlib import Path
from urllib.parse import quote

R = Path(__file__).resolve().parent.parent
# subject -> [name, parts]. The first rule that fits decides.
SUB = [
  ("space", "Space flight", [("Orbits and missions", r"orbit|astrodynam|\bspace mechanics|\bspace flight op|rocket motion|debris"), ("Entry and landing", r"entry"), ("Satellites and space systems", r"satellite|spacecraft (sys|flight|att)|\bspace (sys|proj|eng|emb|ins|env)|microsat|shuttle|apollo|space policy|distributed space|spacecraft structures|spacecraft and launcher|spacecraft thermal|deployable space|lunar"), ("Planets and space physics", r"planet|\bspace ph|\bspace plasma")]),
  ("rotor", "Rotorcraft, drones and wind", [("Helicopters", r"rotor|helicopter|rotary|vertical flight"), ("Drones", r"unmanned|micro air|aerial and space rob"), ("Wind energy", r"wind (turb|en|res)|offshore wind|airborne wind")]),
  ("propulsion", "Propulsion", [("Combustion", r"combust|kinetics"), ("Rockets", r"rocket"), ("Electric and space propulsion", r"electric prop|\bspace prop|spacecraft (elec|prop)|micropro|ionized|plasma"), ("Turbomachines", r"turbomach|internal flow"), ("Jet engines", r"propuls|engine tech|aircraft engines|gas turb")]),
  ("safety", "Safety, health and maintenance", [("System safety", r"safety|accident"), ("Failure and fatigue", r"fatigue|fractur|failure an|forensic"), ("Structural health and tests", r"health monit|nondestr|integrity|validation of saf"), ("Maintenance", r"mainten|asset man")]),
  ("structures", "Structures and materials", [("Composites and light structures", r"composit|lightweight|heterogen"), ("Vibration and aeroelasticity", r"aeroelast|vibrat|structural dyn|smart str"), ("Finite elements and optimisation", r"finite el|topology|structural opt|computational mechanics"), ("Materials", r"material|polymer|coating|self-heal"), ("Manufacturing", r"manufact|metal form|production"), ("Structural analysis", r"struct|solid mech|plates|elasticity|continuum|origami")]),
  ("aerodynamics", "Aerodynamics", [("Flow by computer", r"cfd|computational fluid|numerical methods for compr|flow data"), ("High speed", r"compress|hyperson|gas ?dyn|aerothermo|high speed"), ("Friction and turbulence", r"viscous|turbul|instability"), ("Noise", r"aeroacou|acoustic|noise"), ("Wings and bodies", r"aerodyn|fluid|wind eng|wind tunnel|flow m"),]),
  ("control", "Flight mechanics and control", [("Flying qualities and simulation", r"flight (dyn|and|sim)|vehicle perf|piloted|system ident|flight dynamics"), ("Control", r"control|optimal|linear sys"), ("Estimation and signals", r"kalman|estimat|stochastic (aero|proc)|signal|random pro|data analysis and sys")]),
  ("avionics", "Avionics, navigation and autonomy", [("Avionics and software", r"avionic|software|real-time|sensors and|embedded|information sys|communication sys|data comm|mechatron"), ("Navigation", r"navigat|positioning"), ("Autonomy and robots", r"auton|robot|planning under|decision|bio-inspired"), ("AI", r"artificial int|machine learn|ai and")]),
  ("transport", "Air transport", [("Airlines and airports", r"airline|airport|air transp"), ("Traffic control", r"air traffic"), ("Operations", r"aircraft op|operations op"), ("Environment", r"environm|emission|sustain")]),
  ("human", "People in the system", [("People and machines", r"human|cognitive|biomed|communications for")]),
  ("design", "Design and systems", [("Aircraft design", r"aircraft design|vehicle (des|eng)|aircraft sys"), ("Systems engineering", r"system|knowledge based"), ("Optimisation", r"optimi|mdo|design meth"), ("Drawing, building and design work", r"design|draw|cad|computer aided|prototyp|engineering prac")]),
  ("basics", "Basics", [("Introduction", r"introduction to aero|exploring aero|technical comm"), ("Heat", r"thermo"), ("Mechanics", r"\bdynamic|\b3d dyn|mechanic|static"), ("Mathematics and computing", r"math|comput|numer|statist|program|model order"), ("Laboratory", r"lab|experiment|test"), ("Physics", r"physic")]),
]
EXACT = {"Air Traffic Control": "transport|Traffic control", "Aerospace Mechanics of Materials": "structures|Structural analysis", "Artificial Intelligence for Aerospace Engineering": "avionics|AI", "Aerospace Systems and Control Theory": "control|Control", "CFD for Aerospace Engineers": "aerodynamics|Flow by computer", "Stochastic Aerospace Systems": "control|Estimation and signals", "Aerospace Engineering Laboratory I": "basics|Laboratory", "Aerospace Engineering Laboratory II": "basics|Laboratory", "Computational Methods for Aerospace Engineering": "basics|Mathematics and computing", "Computational Modeling and Data Analysis in Aerospace Engineering": "basics|Mathematics and computing", "Quantification of Aerospace Environmental Impact": "transport|Environment", "Aerospace Systems Engineering": "design|Systems engineering", "Aerospace Propulsion": "propulsion|Jet engines", "Advanced Fluid Mechanics and Fluid Structure Interaction": "structures|Vibration and aeroelasticity", "Stochastic Estimation and Control": "control|Estimation and signals", "Numerical Methods for Partial Differential Equations": "basics|Mathematics and computing", "State Estimation and Filtering for Robotic Perception": "control|Estimation and signals", "Multi-Robot Control and Distributed Optimization": "avionics|Autonomy and robots", "Simulation, Verification and Validation": "design|Systems engineering", "Dynamics": "basics|Mechanics", "Mechanics": "basics|Mechanics", "Forensic Engineering": "safety|Failure and fatigue", "Experiments in Fluid and Solid Mechanics": "basics|Laboratory", "Flight and Orbital Mechanics": "control|Flying qualities and simulation", "Air and Space Propulsion": "propulsion|Jet engines", "Aircraft and Rocket Propulsion": "propulsion|Jet engines", "Jet and Rocket Propulsion": "propulsion|Jet engines", "Dynamics and Control Laboratory": "control|Control", "Signals and Systems": "control|Estimation and signals", "Fluid-Structure Interaction": "structures|Vibration and aeroelasticity", "Human Supervisory Control of Automated Systems": "human|People and machines", "Mathematical and Human-inspired Decision Making": "avionics|Autonomy and robots", "Introduction to Humans and Autonomy": "human|People and machines", "Design with High Temperature Materials": "structures|Materials", "Material Selection in Mechanical Design": "structures|Materials", "Aerospace, Energy, and the Environment": "transport|Environment", "Production of Aerospace Systems": "structures|Manufacturing", "Design for Additive Manufacturing": "structures|Manufacturing", "Real-time Distributed Flight and Space Simulation": "control|Flying qualities and simulation", "Airport and Cargo Operations": "transport|Airlines and airports", "Dynamic Systems and Control": "control|Control", "Fundamentals of Aeroacoustics": "aerodynamics|Noise", "Aircraft Noise": "aerodynamics|Noise", "Materials for Space": "structures|Materials", "Thermodynamics and Propulsion": "propulsion|Jet engines", "Rarefied and Ionized Gases": "aerodynamics|High speed", "Molecular Gas Dynamics": "aerodynamics|High speed", "Planning Under Uncertainty": "avionics|Autonomy and robots", "Cognitive Robotics": "avionics|Autonomy and robots", "Lunar Positioning, Navigation, and Timing": "avionics|Navigation", "Thermal Energy": "basics|Heat", "Aerospace Dynamics": "control|Flying qualities and simulation", "Robust System Design": "design|Systems engineering", "Experimental Simulations": "aerodynamics|Wings and bodies", "Structural Dynamics and Aeroelasticity": "structures|Vibration and aeroelasticity", "Control of Distributed Space Systems": "space|Satellites and space systems", "High-Performance Computing": "basics|Mathematics and computing", "Private Pilot Ground School": "control|Flying qualities and simulation", "Estimation and Control of Aerospace Systems": "control|Estimation and signals", "Introduction to Lean Six Sigma Methods": "structures|Manufacturing", "Technology in Transportation": "transport|Operations", "Asset Management": "safety|Maintenance", "Validation of Safety Critical Systems": "safety|System safety", "Unified Engineering I to IV": "basics|Introduction", "Planetary and Geological Optical Remote Sensing": "space|Planets and space physics", "Exploring Sea, Space and Earth": "design|Drawing, building and design work"}
# undergraduate or graduate, from the numbers of each school
LEVEL = {"MIT": lambda c, g=set("16.001 16.002 16.003 16.004 16.06 16.07 16.09 16.C20 16.100 16.110 16.20 16.30 16.35 16.36 16.400 16.405 16.410 16.50 16.71 16.810 16.82 16.83 16.842 16.90 16.00 16.00AJ 16.01 16.050 16.21 16.61 16.621 16.622 16.63 16.660 16.682 16.682T 16.687 16.30E 16.891".split()): "B" if c in g else "M",
  "TUD": lambda c: "M" if c[2] == "4" else "B", "GT": lambda c: "B" if c[3] < "5" else "M", "IC": lambda c: "M" if c == "Year 4" else "B", "SU": lambda c: "B" if c[3] == "1" else "M", "UM": lambda c: "B" if c[7] < "5" else "M"}

MISS = []
def place(t):
    if t in EXACT: return EXACT[t].split("|")
    for sid, _, parts in SUB:
        for name, rx in parts:
            if re.search(rx, t, re.I): return [sid, name]
    MISS.append(t); return ["basics", "Introduction"]

schools, courses = {}, []
for line in (R / "tools/aero/courses.txt").read_text(encoding="utf-8").splitlines():
    if line.startswith("@"):
        sid, name, land, url = line[1:].split("|"); schools[sid] = {"name": name, "country": land, "url": url}; continue
    for x in filter(None, line.split(";")):
        m = re.match(r"(16\.\w+|AEROSP \d+|AE ?\w+(?:-\w+)*|AA \w+|Year \d) (.+)", x.strip()); assert m, x
        courses.append([sid, m[1], m[2], *place(m[2]), LEVEL[sid](m[1]), ""])
search = "https://ocw.mit.edu/search/?q=" # lands on the course when its own address was not checked
for line in (R / "tools/aero/free.txt").read_text(encoding="utf-8").splitlines():
    head, slug = line.split("|"); code, title = head.split(" ", 1); url = f"https://ocw.mit.edu/courses/{slug}/" if slug != "?" else search + quote('"' + title.split(",")[0] + '"')
    hit = next((c for c in courses if c[0] == "MIT" and c[1] == code), None)
    if hit: hit[6] = url
    else: courses.append(["MIT", re.sub(r"(16\.30)E|(16\.682)T", r"\1\2", code), title, *place(title), LEVEL["MIT"](code), url])
out = {"note": "Course names from the public catalogues, December 2026. Row: school, number, title, subject, part, level B or M, free material.", "schools": schools, "subjects": [{"id": s, "name": n, "parts": [p for p, _ in P]} for s, n, P in SUB], "courses": courses}
(R / "data/aero.json").write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")).replace('],["', '],\n["'), encoding="utf-8")
if MISS: raise SystemExit("no subject for: " + "; ".join(MISS))
if __name__ == "__main__":
    import collections
    print(len(courses), "courses,", sum(bool(c[6]) for c in courses), "with free material")
    for s in out["subjects"]:
        L = [c for c in courses if c[3] == s["id"]]; print(f"== {s['name']} {len(L)}")
        for p in s["parts"]: print("  ", p, ":", "; ".join(c[2] for c in L if c[4] == p))
