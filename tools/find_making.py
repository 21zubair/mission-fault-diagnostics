#!/usr/bin/env python3
"""New papers on how parts of rotating machines are made, for the page craft-new. Called every night by find_papers.py; the result goes into data/latest.json, key "craft".

A title must name a part (PART) and a way of making or testing it (MAKING).
"""
import re
import find_plants

SEARCH = ["additive manufacturing gear", "gear hobbing grinding skiving", "bearing ring grinding hardening surface integrity", "turbine blade casting manufacturing", "grinding burn detection gear bearing", "wind turbine blade manufacturing defects", "crankshaft shaft forging heat treatment", "blisk impeller milling"]
PART = r"\bgears?\b|gearbox|bearings?\b|raceway|\bshafts?\b|crankshaft|camshaft|spindle|(turbine|fan|compressor|rotor|wind|propeller) blades?|\bblisks?\b|impeller|propeller|flywheel|ball screw|brake (disc|disk|rotor)|connecting rod|\bcoupling (hub|disc)|mechanical seal|railway wheel|wheelset|(motor|rotor|stator) (core|lamination|winding|bar)|hairpin"
MAKING = r"additive|3d.print|powder bed|directed energy|manufactur|machining|hobbing|skiving|\bmilling|turning process|hard turning|grinding|honing|superfinish|lapping|polishing|forg(ing|ed)|(investment|die|sand|vacuum) cast|casting|carburi|nitrid|quench|induction harden|heat treatment|shot peen|laser peen|cladding|coating|surface integrity|residual stress|friction weld|welding|infusion|layup|lay-up|curing|remanufactur|near.net.shape"
NOT = find_plants.NOT + r"|journal bearing load|dental|implant|bone|tooth enamel|ornament|water purif|abutment|foundation soil|shear wall|concrete|load-bearing (capacity|wall)|lattice structure|bearing fault diagnosis|\buntuk\b|\bpada\b"


def fits(fam, title):
    return bool(re.search(PART, title, re.I) and re.search(MAKING, title, re.I) and not re.search(NOT, title, re.I))


def more(old, crossref, since, today, rows=60, pause=4, say=print):
    keep = find_plants.FAMILIES, find_plants.fits
    find_plants.FAMILIES, find_plants.fits = {"make": (SEARCH, "")}, fits   # the same steps, with other words
    try:
        return find_plants.more(old, crossref, since, today, rows, pause, say)
    finally:
        find_plants.FAMILIES, find_plants.fits = keep
