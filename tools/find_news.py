"""Headlines about machines of every kind, from the news feeds of magazines and agencies. Used by find_papers.py every morning.

  python tools/find_news.py             # try it out: prints how many headlines each feed gives

Only title, link and time are kept, for 45 days. Feeds that forbid robots are left out. The list of feeds is data/feeds.json, which the news page reads as well.
"""
import datetime, email.utils, html, json, re, time
import xml.etree.ElementTree as ET
from pathlib import Path

FEEDS = json.loads((Path(__file__).resolve().parent.parent / "data/feeds.json").read_text(encoding="utf-8"))
NOT = re.compile(r"vacanc|job opening|we are hiring|webinar|sponsored|discount|giveaway|black friday|flash sale|\$[\d,]+ off|cuts \$|best .{0,30} deals", re.I)   # adverts and jobs
KEEP, EACH = 45, 18      # days, headlines of one feed
name = lambda e: e.tag.rsplit("}", 1)[-1]
clean = lambda s: re.sub(r"\s+", " ", html.unescape(html.unescape(re.sub(r"<[^>]+>", "", s or "")))).strip()


def when(s):
    """The time in seconds, from the two ways in which feeds write it."""
    s = (s or "").strip()
    try:
        d = email.utils.parsedate_to_datetime(s)
    except (TypeError, ValueError):
        try:
            d = datetime.datetime.fromisoformat(s.replace("Z", "+00:00"))
        except ValueError:
            return 0
    return int((d if d.tzinfo else d.replace(tzinfo=datetime.timezone.utc)).timestamp())


def read(xml):
    """RSS, RDF and Atom: [title, link, seconds]"""
    if b"<!ENTITY" in xml[:3000]:
        raise ValueError("entities")
    out = []
    for e in ET.fromstring(xml.strip()).iter():
        if name(e) not in ("item", "entry"):
            continue
        v = {}
        for c in e:
            k = name(c)
            if k == "link":
                if c.get("rel", "alternate") == "alternate" and not v.get("link"):
                    v["link"] = (c.text or "").strip() or c.get("href", "")
            elif k in ("title", "pubDate", "published", "updated", "date") and not v.get(k):
                v[k] = "".join(c.itertext())
        t, u, d = clean(v.get("title")), v.get("link", "").replace("http://", "https://", 1), when(v.get("pubDate") or v.get("published") or v.get("date") or v.get("updated"))
        if t and u.startswith("https://") and d:
            out.append([t[:220], u, d])
    return out


def merge(old, new, now):
    """Newest first, each address and each title once, nothing old, nothing from the future."""
    out, seen = [], set()
    for t, u, d in sorted(new + old, key=lambda x: -x[2]):
        k = t.lower()[:70]
        if NOT.search(t) or k in seen or u in seen or not now - KEEP * 86400 < d < now + 86400:
            continue
        seen |= {k, u}; out.append([t, u, d])
    return out[:EACH]


def more(old, get, allowed, pause=1, say=print):
    now, out, bad = int(time.time()), {}, []
    for f in FEEDS:
        L = []
        try:
            if allowed(f["u"]):
                L = read(get(f["u"], 1))
            if not L:
                bad.append(f["n"] + " (not allowed or empty)")
        except Exception as e:      # one feed must not stop the others
            bad.append(f"{f['n']} ({type(e).__name__} {str(e)[:60]})")
        m = merge(old.get(f["id"], []), L, now)
        if m:
            out[f["id"]] = m
        time.sleep(pause)
    say(f"news: {sum(map(len, out.values()))} headlines from {len(out)} of {len(FEEDS)} feeds." + (" No answer: " + "; ".join(bad) if bad else ""))
    return out


if __name__ == "__main__":
    import find_more, find_papers
    more({}, find_papers.get, find_more.allowed)
