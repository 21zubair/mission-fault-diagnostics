#!/usr/bin/env python3
"""New papers about machines that do not live from turning, for the pages under "Beyond rotation". Called every morning by find_papers.py; the result goes into data/latest.json, key "plants".

To change what is found, edit FAMILIES. A title must name a machine of the family and a task (fault, diagnosis, remaining life ...).
"""
import datetime, re, time

KEEP_DAYS, KEEP_MAX = 120, 60   # for each family
TASK = r"fault|diagnos|prognos|remaining useful|\bRUL\b|condition monitoring|health (monitoring|management|indicator|assess|state|index)|state.of.health|anomal|defect|degradation|failure predict|predictive maintenance|leak(age)? detect|ag(e)?ing (state|estimat|assess|predict|diagnos)|lifetime predict"
NOT = r"^(retract|corrigend|errat|correction|editorial|withdrawn|expression of concern|comment on|reply to)|retraction|patient|clinical|cancer|cardi[ao]|cardiac|heart|diabet|tumou?r|seism|earthquake|geolog|crop|leaf|plant disease|plant diagnos|disease|gene\b|protein|mitral|aortic|software defect|breast|brain|covid|pharmac|bremsstrahlung|spectr(a|um) of the|x-ray diagnostics|plasma diagnostics"
FAMILIES = {
    "mech": (["control valve stiction fault diagnosis", "hydraulic system fault diagnosis", "pipeline leak detection machine learning"], r"\bvalves?\b|stiction|hydraulic|pipelines?|\bpress(es)?\b|stamping|crane|actuators?|weld"),
    "chem": (["chemical process fault detection diagnosis", "Tennessee Eastman process fault", "heat exchanger fouling prediction", "electrolyzer fuel cell degradation diagnosis"], r"chemical (process|plant|reactor|industr)|tennessee eastman|industrial process|process (monitoring|industr)|distillation|heat exchanger|fouling|stirred tank|electroly[sz]er|fuel cell|refiner"),
    "atom": (["nuclear power plant fault diagnosis", "steam generator tube defect eddy current", "tokamak disruption prediction"], r"nuclear|reactor coolant|steam generator|tokamak|disruption predict|pressuri[sz]ed water"),
    "power": (["power transformer fault diagnosis dissolved gas", "lithium-ion battery state of health estimation", "photovoltaic fault detection", "circuit breaker fault diagnosis"], r"transformers? (oil|winding|fault|diagnos|health)|power transformer|oil.immersed|dissolved gas|batter(y|ies)|lithium|photovoltaic|\bPV\b|solar|circuit.breaker|switchgear|partial discharge|insulat|power cable"),
    "chip": (["IGBT power module remaining useful life", "printed circuit board defect detection", "power converter open circuit fault diagnosis"], r"\bIGBTs?\b|MOSFET|power (module|converter|electronic|device|semiconductor)|inverters?|printed circuit|\bPCBs?\b|solder|electronic (component|device|system|circuit)|capacitors?|analog circuit|wafer|semiconductor"),
    "quant": (["quantum machine learning fault diagnosis", "superconducting qubit calibration drift", "diamond quantum sensor nondestructive testing"], r"quantum|qubits?|nitrogen.vacancy|diamond (sensor|magnet)")}
QTASK = TASK + r"|calibrat|drift|error (mitigat|correct|detect|character)|nondestructive|non-destructive|decoher"


def fits(fam, title):
    return bool(re.search(FAMILIES[fam][1], title, re.I) and re.search(QTASK if fam == "quant" else TASK, title, re.I) and not re.search(NOT, title, re.I))


def merge(old, found, today):
    """found: {family: [paper]}. A paper stands in one family only, the first that fits."""
    key, out, seen = lambda p: re.sub(r"\W", "", p["title"].lower()), {}, set()
    limit = (today - datetime.timedelta(KEEP_DAYS)).isoformat()
    for fam in FAMILIES:
        L = []
        for p in old.get(fam, []) + found.get(fam, []):
            if key(p) in seen or p["date"] < limit or not fits(fam, p["title"]):
                continue
            seen.add(key(p)); L.append({k: p[k] for k in ("title", "authors", "venue", "url", "date")})
        out[fam] = sorted(L, key=lambda p: (p["date"], p["title"]), reverse=True)[:KEEP_MAX]
    return out


def more(old, crossref, since, today, rows=60, pause=4, say=print):
    found = {}
    for fam, (words, _, *_) in FAMILIES.items():
        for w in words:
            try:
                found.setdefault(fam, []).extend(crossref(w, since, rows))
            except Exception as e:
                say("No answer for", w, "|", e)
            time.sleep(pause)
    return merge(old, found, today)
