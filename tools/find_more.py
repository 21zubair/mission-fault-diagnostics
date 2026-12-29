#!/usr/bin/env python3
"""Look for new open datasets and new calls for papers. Used by find_papers.py every morning.

  python tools/find_more.py             # try it out: prints what it finds and changes nothing

Datasets: Zenodo, Hugging Face, and DataCite, where most data archives register their data (Mendeley Data, IEEE DataPort, Figshare, Dataverse, Zenodo and others).
Calls:    the news feeds of WikiCFP and of the journals in ISSUES, only where the rules for robots of the site allow it.
Uses only the Python standard library. To change what is found, edit the word lists.
"""
import datetime, html, json, re, time, urllib.error, urllib.parse, urllib.request, urllib.robotparser

import add_paper as ap
import find_papers as fp

BACK_FIRST, BACK, KEEP, KEEP_MAX = 900, 45, 1100, 600      # days: first run, later runs, how long an entry stays
AGENT = "mission-fault-diagnostics (https://github.com/21zubair/mission-fault-diagnostics)"
# What a title must name: a machine (from find_papers.py), and one of these.
DATA = r"fault|diagnos|prognos|remaining useful life|\bRUL\b|condition monitoring|health|degradation|anomal|defect|failure|wear\b|run.to.failure|vibration|acoustic|scada|unbalance|imbalance|crack|pitting|spall"
NOTDATA = (r"load[- ]bearing|(fe|graphite|water|gas|oil|iron|coal|sand|al|co2)-bearing|gouge|fault zone|clay|mineral|bibliometric|\bqa\b|bearing (joint|capacity|wall|ring gear drawing)|\bbat(s|ch)?\b|knee|\bhip\b|spin(e|al)|\bsoil|\bpiles?\b|foundation|blade in|natural vibration|vessel|heat pump|microbial|protein|gene\b|mouse|mice|human|patient|seism|"
           r"battery|photovoltaic|solar|\bfish|insect|\bbird|muscle|cardi|vocal|tooth decay|dental|orthodon|heavy.duty truck tyre|child|gear hobbing|fishing gear|landing gear noise|logistics|freight|damping|damper|attitude|hydrate|grid.forming|loosening of dental|converter fault|suppression|mitigat|aerodynamic|assembly robot")
# Files that belong to a paper (results, code), not recordings of a machine
EXTRA = r"reproduc|replicat|experiment outputs|analysis outputs|supporting data|latency|decisions and|transformer with|transformer network|enabled framework|optimizing|sparse domain|learning$|sensor fusion$|re-evaluation|benchmark arrays|disentangle|emulator|frozen|study package|processed|predictive analytics|comprehensive|spectral contrast|supplement|supporting information|\bcodes?\b|scripts?\b|results|audit|protocol|figures?\b|source data for|data for a publication|package|benchmark results|neural networks? for|transfer learning|a review|survey|framework|approach|method for|toward|: [a-z]+ing [a-z]+ (in|of) "
ISSUES = {"Machines": "https://www.mdpi.com/journal/machines/special_issues?page_no={}"}
CALL = r"fault|diagnos|prognos|condition monitoring|health (monitoring|management)|predictive maintenance|reliab|rotating|vibration|machine(ry)? (dynamics|monitoring)|maintenance"
NOTCALL = r"public health|medical|clinical|cancer|disease|nurs|patient|software reliab|dependab|cyber|network(s|ing)? (and|security)|human reliab|mental|health ?care|hospital"
MONTHS = {m: i + 1 for i, m in enumerate("jan feb mar apr may jun jul aug sep oct nov dec".split())}
WORDS = ["bearing AND (fault OR vibration OR failure OR degradation OR defect)", "(gearbox OR gear OR \"wind turbine\") AND (fault OR vibration OR degradation OR \"condition monitoring\")",
         "(\"induction motor\" OR \"electric motor\" OR motor OR pump OR compressor OR spindle) AND (fault OR \"condition monitoring\")",
         "(\"rotating machinery\" OR machinery OR turbofan OR \"aero-engine\" OR rotor OR shaft) AND (fault OR vibration OR prognostics OR \"remaining useful life\" OR unbalance)"]


def get(url, tries=2):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": AGENT, "Accept": "application/json, text/html"}), timeout=60) as r:
                return r.read().decode("utf-8", "replace")
        except urllib.error.HTTPError as e:
            if e.code < 500 or i == tries - 1:
                raise                      # a refusal is an answer: do not ask again
        except Exception:
            if i == tries - 1:
                raise
        time.sleep(15)


def allowed(url):
    """Read the rules for robots first."""
    p = urllib.parse.urlsplit(url)
    r = urllib.robotparser.RobotFileParser()
    try:
        r.parse(get(f"{p.scheme}://{p.netloc}/robots.txt", 1).splitlines())
    except urllib.error.HTTPError as e:
        if e.code != 404:
            return False
        r.parse([])
    return r.can_fetch(AGENT, url)


clean = lambda s: ap.plain(s).strip().strip('"“”').strip()


def wanted(title):
    return not fp.hit(NOTDATA, title) and not fp.hit(fp.NOT, title) and fp.hit("|".join(fp.MACHINE.values()) + "|" + fp.GENERAL, title) and fp.hit(DATA, title)


def licence(s):
    s = (s or "").strip()
    m = re.search(r"cc[- ]by[-a-z ]*\d?\.?\d?|cc0|odbl|odc-by|mit|apache-2\.0", s, re.I)
    return m[0].replace(" ", "-").upper().replace("CC-BY", "CC BY").replace("APACHE", "Apache") if m else ""


def people(names):
    """Family names of the first three. Some archives write 'Family, Given', others 'Given Family' or capitals."""
    out = []
    for n in names[:3]:
        n = " ".join((n or "").split())
        f = n.split(",")[0].strip() if "," in n else n.split(" ")[-1] if n else ""
        f = f if len(f.strip(".")) > 1 else n.replace(",", "")
        out.append(f.title() if f.isupper() and len(f) > 3 else f)
    return ", ".join(x for x in out if len(x.strip(".")) > 1)


def zenodo(words, since):
    q = urllib.parse.urlencode({"q": f"title:({words}) AND created:[{since} TO *]", "type": "dataset", "sort": "mostrecent", "size": 25})
    for h in json.loads(get("https://zenodo.org/api/records?" + q))["hits"]["hits"]:
        m = h["metadata"]
        yield dict(title=clean(m["title"]), by=people([c["name"] for c in m.get("creators", [])]), url="https://doi.org/" + h["doi"], date=h["created"][:10],
                   at="Zenodo", licence=licence((m.get("license") or {}).get("id")), mb=round(sum(f.get("size", 0) for f in h.get("files", [])) / 1e6, 1))


def datacite(words, since):
    q = urllib.parse.urlencode({"query": f"titles.title:({words}) AND created:[{since} TO *]", "resource-type-id": "dataset", "sort": "-created", "page[size]": 200})
    for r in json.loads(get("https://api.datacite.org/dois?" + q))["data"]:
        a = r["attributes"]
        if not a.get("titles"):
            continue
        pub, right = a.get("publisher") or "", (a.get("rightsList") or [{}])[0]
        yield dict(title=clean(a["titles"][0].get("title") or ""), by=people([c.get("name") or c.get("familyName") for c in a.get("creators") or []]), url="https://doi.org/" + r["id"].lower(),
                   date=a["created"][:10], at=pub.get("name", "") if isinstance(pub, dict) else pub, licence=licence(right.get("rightsIdentifier") or right.get("rights")), mb=0)


def hugging(words, since):
    q = urllib.parse.urlencode({"search": words, "sort": "createdAt", "direction": -1, "limit": 60, "full": "true"})
    for r in json.loads(get("https://huggingface.co/api/datasets?" + q)):
        if r.get("createdAt", "")[:10] >= since:
            yield dict(title=re.sub(r"[-_]+", " ", r["id"].split("/")[-1]), by=r["id"].split("/")[0], url="https://huggingface.co/datasets/" + r["id"], date=r["createdAt"][:10], at="Hugging Face",
                       licence=licence(next((t[8:] for t in r.get("tags", []) if t.startswith("license:")), "")), mb=0)


key = lambda s: re.sub(r"\W", "", s.lower())


def merge_data(old, found, known, today):
    """New sets first. A set that is listed already, or stands in the catalogue, is not added again."""
    urls, names, fresh = {d["url"].lower() for d in old} | known, {key(d["title"]) for d in old}, []
    for d in sorted(found, key=lambda d: (d["date"], d["mb"]), reverse=True):
        if d["url"].lower() in urls or key(d["title"]) in names or not wanted(d["title"]):
            continue
        urls.add(d["url"].lower()); names.add(key(d["title"]))
        fresh.append(dict(d, machines=[m for m, p in fp.MACHINE.items() if fp.hit(p, d["title"])][:4], extra=fp.hit(EXTRA, d["title"]), found=today.isoformat()))
    limit = (today - datetime.timedelta(KEEP)).isoformat()
    for d in old:                          # when the word lists change, older entries are judged again
        d["title"] = clean(d["title"]); d["extra"] = fp.hit(EXTRA, d["title"])
    return sorted((d for d in old + fresh if d["date"] >= limit and d["url"].lower() not in known and wanted(d["title"]) and d["at"] != "Unpublished"), key=lambda d: (d["date"], d["title"]), reverse=True)[:KEEP_MAX], fresh


def date(s):
    m = re.search(r"([A-Z][a-z]{2})[a-z]* (\d{1,2}),? (\d{4})|(\d{1,2}) ([A-Z][a-z]{2})[a-z]* (\d{4})", s)
    if not m:
        return ""
    mo, d, y = (m[1], m[2], m[3]) if m[1] else (m[5], m[4], m[6])
    return f"{y}-{MONTHS[mo.lower()]:02}-{int(d):02}" if mo.lower() in MONTHS else ""


text = lambda s: " ".join(html.unescape(re.sub(r"<[^>]+>", " ", s)).split())


def feed(xml):
    """The news feed of a WikiCFP category: name, place and time, without the deadline."""
    for m in re.finditer(r"<item>(.*?)</item>", xml, re.S):
        part = {k: text(html.unescape(re.sub(r"<!\[CDATA\[|\]\]>", "", (re.search(rf"<{k}>(.*?)</{k}>", m[1], re.S) or ["", ""])[1]))) for k in ("title", "link", "description")}
        b = re.findall(r"\[([^\]]*)\]", part["description"])
        if part["title"] and part["link"].startswith("http"):
            yield dict(n=re.sub(r"\s*:\s*", ": ", part["title"], count=1), kind="conf", by="", when=b[-1].strip() if len(b) > 1 else "", where=b[0].strip() if b else "", u=part["link"])


def deadline(page):
    """The date in the row 'Submission Deadline'. A page that asks robots to stay out is not read."""
    if re.search(r'<meta[^>]+robots[^>]+noindex', page, re.I):
        return ""
    m = re.search(r"Submission Deadline\s*</th>\s*<td[^>]*>(.*?)</td>", page, re.S | re.I)
    return date(text(m[1])) if m else ""


def issues(page, journal, base):
    """Every link to a special issue, and the first deadline that follows it."""
    for m in re.finditer(r'<a[^>]+href="(/journal/[\w-]+/special_issues/[\w-]+)"[^>]*>(.*?)</a>(.{0,6000}?)(?=<a[^>]+href="/journal/[\w-]+/special_issues/[\w-]+"|$)', page, re.S):
        d = re.search(r"deadline(.{0,160})", text(m[3]), re.I)
        if len(text(m[2])) > 12 and d and date(d[1]):
            yield dict(n=text(m[2]), kind="issue", by=journal, when="", where="", u=base + m[1], dates=[dict(d=date(d[1]), w="Manuscript")])


def merge_calls(old, found, known, today):
    now, urls, names, fresh = today.isoformat(), {c["u"] for c in old}, {key(c["n"]) for c in old} | known, []
    for c in found:
        if c["dates"][0]["d"] < now or c["u"] in urls or key(c["n"]) in names or fp.hit(NOTCALL, c["n"]) or not fp.hit(CALL, c["n"]):
            continue
        urls.add(c["u"]); names.add(key(c["n"])); fresh.append(dict(c, found=now))
    return sorted((c for c in old + fresh if c["dates"][0]["d"] >= now), key=lambda c: c["dates"][0]["d"])[:200], fresh


def ask(jobs, say, pause):
    found = []
    for what, job in jobs:
        try:
            L = list(job()); found += L; say(f"{what}: {len(L)} results")
        except Exception as e:              # one silent source must not stop the others
            say(f"No answer from {what} | {e}")
        time.sleep(pause)
    return found


RULES = {}


def fetch(url):
    if url.split("?")[0] not in RULES:
        RULES[url.split("?")[0]] = allowed(url)
    if not RULES[url.split("?")[0]]:
        raise PermissionError("the site does not want robots here, so it was left alone")
    return get(url)


def more(doc, known_data, known_calls, today, say=print, pause=3):
    """Returns the new lists of datasets and calls. doc is what latest.json holds now."""
    old, calls = doc.get("datasets", []), doc.get("calls", [])
    since = (today - datetime.timedelta(BACK if len(old) > 60 else BACK_FIRST)).isoformat()
    jobs = [("Zenodo", lambda w=w: zenodo(w, since)) for w in WORDS] + [("DataCite", lambda w=w: datacite(w, since)) for w in WORDS] + [("Hugging Face", lambda w=w: hugging(w, since)) for w in ("bearing fault", "bearing vibration", "gearbox fault", "machinery fault", "motor fault", "turbofan")]
    data, new = merge_data(old, ask(jobs, say, pause), known_data, today)
    say(f"Datasets: {len(new)} new, {len(data)} listed.")
    for d in new[:60]:
        say(f" + {d['date']} {d['at']} | {d['title'][:140]}{' (material of a paper)' if d['extra'] else ''}")
    seen = {c["u"] for c in calls}

    def wiki(cat):
        L = [c for c in feed(fetch("http://www.wikicfp.com/cfp/rss?" + urllib.parse.urlencode({"cat": cat}))) if fp.hit(CALL, c["n"]) and not fp.hit(NOTCALL, c["n"])]
        say(f"   {cat}: {len(L)} titles fit")
        for c in L[:12]:
            if c["u"] not in seen and key(c["n"]) not in known_calls:
                seen.add(c["u"]); time.sleep(pause)
                if d := deadline(fetch(c["u"])):
                    yield dict(c, dates=[dict(d=d, w="Submission")])
    jobs = [(f"WikiCFP, {w}", lambda w=w: wiki(w)) for w in ("reliability", "maintenance", "mechanical engineering", "signal processing", "condition monitoring", "industrial engineering", "sensors")] + \
           [(f"{j}, page {i}", lambda j=j, u=u, i=i: issues(fetch(u.format(i)), j, "https://www.mdpi.com")) for j, u in ISSUES.items() for i in range(1, 7)]
    calls, new = merge_calls(calls, ask(jobs, say, pause), known_calls, today)
    say(f"Calls for papers: {len(new)} new, {len(calls)} listed.")
    for c in new:
        say(f" + {c['dates'][0]['d']} | {c['n'][:140]}")
    return data, calls


def known():
    root = ap.FILE.parent
    d = json.loads((root / "datasets.json").read_text(encoding="utf-8"))["datasets"]
    c = json.loads((root / "calls.json").read_text(encoding="utf-8"))["items"]
    return {(x.get(k) or "").lower() for x in d for k in ("url", "paper")} - {""}, {key(x["n"]) for x in c}


if __name__ == "__main__":
    more({}, *known(), datetime.date.today())
