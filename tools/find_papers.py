#!/usr/bin/env python3
"""Look for new papers on fault diagnosis of rotating machines and list them in data/latest.json.

  python tools/find_papers.py              # what appeared in the last 10 days
  python tools/find_papers.py --days 45    # look further back

A robot runs this every morning (.github/workflows/find-papers.yml).
Sources: Crossref (journals) and arXiv (preprints); find_more.py adds datasets and calls for papers, find_plants.py papers on machines that do not turn, find_making.py papers on how parts are made, find_news.py headlines. Uses only the Python standard library.
To change what is found, edit SEARCHES, MACHINE, TASK and NOT below.
"""
import argparse, datetime, json, re, sys, time, urllib.parse, urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

import add_paper as ap

FILE = ap.FILE.parent / "latest.json"
KEEP_DAYS, KEEP_MAX = 90, 1500   # older entries leave the list, so that the page stays quick

SEARCHES = ["bearing fault diagnosis", "gearbox fault diagnosis", "rotating machinery fault diagnosis", "wind turbine fault diagnosis condition monitoring",
            "bearing remaining useful life prediction", "planetary gearbox gear crack vibration", "entropy fault diagnosis vibration signal",
            "aero-engine fault diagnosis", "motor pump rotor fault diagnosis", "machinery prognostics health management"]

# A title must name a machine AND a task, and none of the words in NOT.
MACHINE = {
    "bearing": r"bearings?\b(?! capacity| wall)", "gearbox": r"gear(box(es)?|s|ing)?\b|drivetrain|drive train|transmission system", "planetary": r"planetary gear|epicyclic",
    "wind-turbine": r"wind (turbine|power|farm)", "aero-engine": r"aero-?\s?engine|aircraft engine|turbofan|gas turbine|turbojet", "motor": r"\bmotors?\b|induction machine|electric(al)? machine|PMSM",
    "rotor": r"\brotors?\b|rotor-bearing|\bshafts?\b|spindle|imbalance of rot|misalignment", "pump": r"\bpumps?\b|compressor|hydro-?turbine|hydraulic turbine", "rail": r"wheelset|axle-?box|\bbogie|high-speed train",
    "fan": r"\bfans?\b(?!-)", "uav": r"\buavs?\b|\bdrones?\b|quadrotor|multirotor|unmanned aerial", "helicopter": r"helicopter"}
GENERAL = r"rotating (machine|equipment|component|mechanical)|rotary machine|machinery|mechanical (fault|equipment|system)|industrial (fault|equipment)|vibration"
TASK = r"fault|diagnos|prognos|remaining useful life|\bRUL\b|condition monitoring|health (monitoring|management|indicator|assessment|state)|degradation|anomal|defect|crack detection|failure predict|predictive maintenance|spall|pitting"
# arXiv is searched by abstract, which already names a machine, so there a clear task in the title is enough.
STRONG = r"fault (diagnos|detect|classif)|remaining useful life|\bRUL\b|prognos"
NOT = (r"^(retract|corrigend|errat|correction|editorial|withdrawn|expression of concern|comment on|reply to)|retraction|patient|clinical|cancer|cardi[ao]|seism|earthquake|tectonic|geolog|fault slip|\brift|\bbasin|"
       r"software|battery|batteries|photovoltaic|\bpv\b|solar|transformer (oil|winding|fault)|power transformer|transmission line|distribution (line|network)|ride.through|weak grid|"
       r"inverter|sensorless|bearingless|(current|speed|position) sensor|fault.tolerant control|heat pump|sheet glass|"
       r"\bbridges\b|bridge (bearing|deck|health)|\bbuildings\b|soil|\bpiles?\b|satellite image|\bcrops?\b|\bleaf\b|stroke\b|rehabilit|epilep|parasomni|kernicterus|infection|escherichia|protein|efflux|masonry|clay.bearing|voltage recovery|high.voltage circuit breaker|disconnector|orthop|\bknee\b|spin(e|al)\b|ore.bearing|bearing capacity|load.bearing|hydrocarbon")
TOPIC = {
    "entropy": r"entrop", "federated": r"federat", "llm": r"language model|\bLLM|\bagent(s|ic)?\b|\bGPT", "foundation": r"foundation model|pre-?train|self-supervised", "transfer": r"transfer|domain (adapt|general|shift|invari)|cross-(domain|condition|machine|device)|unseen|zero-shot|few-shot|open-set|generaliz|variable (speed|working|operating)|varying",
    "xai": r"explain|interpretab|\bXAI|\bSHAP|shapley|grad-cam", "twin": r"digital twin", "generative": r"generative|\bGAN|diffusion|augment", "fusion": r"fusion|multi-?(modal|sensor|source|channel|view)|heterogeneous", "physics": r"physic|mechanism|dynamic model|prior|knowledge",
    "prognostics": r"remaining useful|\bRUL\b|prognos|degradation|health indicator", "data": r"\bdata ?sets?\b", "evaluation": r"benchmark|leakage|reproducib|bearing-wise|comparative|robustness",
    "deep": r"deep|neural|\bnetwork|\bCNN|convolution|transformer|attention|mamba|\bLSTM|\bGRU|autoencoder|contrastive|lightweight", "ml": r"machine learning|support vector|\bSVM|random forest|boost|classifier|cluster|ensemble|feature selection",
    "signal": r"spectr|wavelet|envelope|decompos|demodulat|kurto|order tracking|time-frequency|fourier|filter|deconvol|cyclostation|denois|resonance|vibration|signal"}
# Shown as "Leading journals" on the page. This is our own choice; add or remove names freely.
CORE = ["mechanical systems and signal processing", "expert systems with applications", "advanced engineering informatics", "measurement", "ieee transactions on industrial informatics", "ieee transactions on instrumentation and measurement",
        "ieee transactions on industrial electronics", "ieee transactions on reliability", "ieee/asme transactions on mechatronics", "ieee transactions on automation science and engineering", "ieee sensors journal", "ieee internet of things journal", "reliability engineering & system safety", "structural health monitoring", "journal of sound and vibration", "mechanism and machine theory",
        "renewable energy", "wind energy", "isa transactions", "engineering applications of artificial intelligence", "knowledge-based systems", "neurocomputing", "neural networks", "information fusion", "applied soft computing", "control engineering practice", "journal of manufacturing systems", "journal of intelligent manufacturing", "computers in industry",
        "measurement science and technology", "nonlinear dynamics", "tribology international", "wear", "engineering failure analysis", "applied acoustics", "chinese journal of aeronautics", "aerospace science and technology", "international journal of prognostics and health management", "robotics and computer-integrated manufacturing", "smart materials and structures", "eksploatacja i niezawodność"]


def hit(pattern, text):
    return re.search(pattern, text, re.I) is not None


def relevant(title, source=""):
    if hit(NOT, title) or (hit(r"fault.tolerant", title) and not hit(r"diagnos|detect|prognos|monitor|remaining useful", title)):
        return False
    if source == "preprint" and hit(STRONG, title):
        return True
    return hit("|".join(MACHINE.values()) + "|" + GENERAL, title) and hit(TASK, title)


def label(title):
    """Guess type, topics and machines from the title. The page says that these are guesses."""
    kind = "review" if hit(r"review|survey|state.of.the.art|overview|advances in|bibliometric", title) else "dataset" if hit(r"\bdata ?set (of|for|from)|: an? .*\bdata ?set\b", title) else "benchmark" if hit(r"benchmark", title) else "method"
    return dict(kind=kind, topics=[t for t, p in TOPIC.items() if hit(p, title)][:4], machines=[m for m, p in MACHINE.items() if hit(p, title)][:4])


def get(url, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "mission-fault-diagnostics (https://github.com/21zubair/mission-fault-diagnostics)"})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except Exception:
            if i == tries - 1:
                raise
            time.sleep(20 * (i + 1))


def crossref(words, since, rows):
    q = urllib.parse.urlencode({"query.bibliographic": words, "filter": f"from-created-date:{since},type:journal-article", "rows": rows,
                                "select": "DOI,title,author,container-title,published,issued,created,volume,issue,page,article-number,publisher"})
    for m in json.loads(get("https://api.crossref.org/works?" + q))["message"]["items"]:
        if not m.get("title") or not m.get("container-title"):
            continue
        y, mo, d = m["created"]["date-parts"][0]
        yield dict(ap.record(m, m["DOI"]), date=f"{y}-{mo:02}-{d:02}", source="core" if ap.plain(m["container-title"][0]).lower() in CORE else "journal")


def arxiv(since):
    a = "{http://www.w3.org/2005/Atom}"
    q = urllib.parse.urlencode({"search_query": '(ti:fault OR ti:diagnosis OR ti:prognostics OR ti:"remaining useful life" OR ti:"condition monitoring" OR ti:degradation) AND '
                                                '(abs:bearing OR abs:gearbox OR abs:"rotating machinery" OR abs:"wind turbine" OR abs:turbofan OR abs:"aero-engine" OR abs:"induction motor" OR abs:machinery)',
                                "sortBy": "submittedDate", "sortOrder": "descending", "max_results": 150})
    for e in ET.fromstring(get("https://export.arxiv.org/api/query?" + q)).iter(a + "entry"):
        date, num = e.findtext(a + "published")[:10], re.search(r"abs/([^v]+)", e.findtext(a + "id"))[1]
        if date >= since:
            people = [n.text.split() for n in e.iter(a + "name")]
            yield dict(title=ap.plain(e.findtext(a + "title")), authors=", ".join(ap.name(" ".join(n[:-1]), n[-1]) for n in people if n), year=int(date[:4]),
                       venue="arXiv " + num, url="https://arxiv.org/abs/" + num, date=date, source="preprint")


def merge(old, found, library, today):
    """Add what is new. Nothing that is already listed, or in the library, is added twice."""
    key = lambda p: re.sub(r"\W", "", p["title"].lower())
    urls, titles = {p["url"].lower() for p in old + library}, {key(p) for p in old + library}
    lib_urls, lib_titles = {p["url"].lower() for p in library}, {key(p) for p in library}
    fresh = []
    for p in found:
        if p["url"].lower() in urls or key(p) in titles or not relevant(p["title"], p.get("source")):
            continue
        urls.add(p["url"].lower()); titles.add(key(p))
        fresh.append(dict(p, **label(p["title"]), found=today.isoformat()))
    limit = (today - datetime.timedelta(KEEP_DAYS)).isoformat()
    stay = [p for p in old + fresh if p["date"] >= limit and relevant(p["title"], p.get("source")) and p["url"].lower() not in lib_urls and key(p) not in lib_titles]
    return sorted(stay, key=lambda p: (p["date"], p["title"]), reverse=True)[:KEEP_MAX], fresh


def main(days):
    today = datetime.datetime.now(datetime.timezone.utc).date()
    since = (today - datetime.timedelta(days)).isoformat()
    doc = json.loads(FILE.read_text(encoding="utf-8")) if FILE.exists() else {}
    old = doc.get("papers", [])
    found, failed = [], []
    jobs = [("Crossref: " + w, lambda w=w: list(crossref(w, since, min(1000, max(100, 10 * days))))) for w in SEARCHES] + [("arXiv", lambda: list(arxiv(since)))]
    for what, job in jobs:
        try:
            found += job()
        except Exception as e:   # one silent source must not stop the others
            failed.append(what)
            print("No answer from", what, "|", e)
        time.sleep(4)   # both services ask robots to go slowly
    if len(failed) == len(jobs):
        sys.exit("No source answered. Nothing was changed; the next run looks again.")
    papers, fresh = merge(old, found, ap.load()["papers"], today)
    import novelty   # what is new in each paper: codes from the title and, where one is offered, the abstract
    try:
        papers = novelty.fill(papers, get)
    except Exception as e:
        print("The novelty codes were left as they are |", e)
    import find_more   # new datasets and calls for papers go into the same file
    try:
        data, calls = find_more.more(doc, *find_more.known(), today)
    except Exception as e:
        print("Datasets and calls were left as they are |", e)
        data, calls = doc.get("datasets", []), doc.get("calls", [])
    import find_plants   # chemical, nuclear, electrical, electronic and quantum machines
    try:
        plants = find_plants.more(doc.get("plants", {}), crossref, since, today, rows=min(1000, max(60, 6 * days)))
    except Exception as e:
        print("The new machine families were left as they are |", e)
        plants = doc.get("plants", {})
    import find_making   # how parts of rotating machines are made and tested
    try:
        craft = find_making.more(doc.get("craft", {}), crossref, since, today, rows=min(1000, max(60, 6 * days)))
    except Exception as e:
        print("The papers on making were left as they are |", e)
        craft = doc.get("craft", {})
    import find_news   # headlines about machines of every kind
    try:
        news = find_news.more(doc.get("news", {}), get, find_more.allowed)
    except Exception as e:
        print("The news were left as they are |", e)
        news = doc.get("news", {})
    new = dict(updated=today.isoformat() if papers != old else doc.get("updated", today.isoformat()), runs=dict(sorted({**doc.get("runs", {}), today.isoformat(): datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")}.items())[-60:]), papers=papers, datasets=data, calls=calls, plants=plants, craft=craft, news=news)
    if any(new[k] != doc.get(k, []) for k in ("papers", "datasets", "calls", "plants", "craft", "news")):
        FILE.write_text(json.dumps(new, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"Looked at {len(found)} results since {since}. {len(fresh)} new, {len(papers)} listed.")
    for p in fresh:
        print(" +", p["date"], p["source"], "|", p["title"])


if __name__ == "__main__":
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("--days", type=int, default=10)
    main(a.parse_args().days)
