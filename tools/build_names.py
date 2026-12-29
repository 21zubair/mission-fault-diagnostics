"""data/names.json: more scientists, with their most cited papers in this field.
Input: tools/people/names.json, answers of Crossref for each name (read on 29 December 2026).
Only papers whose author list holds exactly this name count, and only titles of our field. Two people can share a name."""
import json, re, unicodedata
from html import unescape
from pathlib import Path
R = Path(__file__).resolve().parent.parent
src = (R / 'tools/build_people.py').read_text(encoding='utf-8')
FIELD, OFF = (re.search(rf"^{k} = r'(.+)'$", src, re.M)[1] for k in ('FIELD', 'OFF'))
raw = json.loads((R / 'tools/people/names.json').read_text(encoding='utf-8'))
plain = lambda s: re.sub(r'[^a-z ]', '', unicodedata.normalize('NFD', s.replace('-', '')).lower()).strip()
clean = lambda s: re.sub(r'\s+', ' ', unescape(unescape(re.sub(r'<[^>]+>', '', s or '')))).strip()
def same(a, b):
    """'Yaguo Lei' and 'Y. Lei' do not count as the same; order and hyphens do not matter."""
    return sorted(plain(a).split()) == sorted(plain(b).split())
SUB = [('Bearings', r'bearing'), ('Gears', r'gear'), ('Wind turbines', r'wind turbine'), ('Aircraft engines', r'aero|aircraft|engine|turbofan'), ('Motors and power electronics', r'motor|inverter|converter|power electronic|induction'), ('Batteries', r'batter|lithium'), ('Remaining life', r'remaining useful|prognos|degradation|life predict|lifetime'), ('Deep learning', r'deep|neural|convolution|transformer|attention|autoencoder'), ('Transfer learning', r'transfer|domain adapt|cross-domain|generali[sz]ation'), ('Signal processing', r'wavelet|spectr|kurto|decomposition|entropy|envelope|demodulat|sparse|time-frequency'), ('Process monitoring', r'process monitor|principal component|partial least|multivariate stat|fault detection'), ('Maintenance', r'maintenance|reliab|replacement'), ('Structures', r'structural health|guided wave|damage')]
out, none = [], []
for n, L in raw.items():
    P, dois = [], set()
    for p in sorted(L, key=lambda p: -(p['cited_by'] or 0)):
        t = clean(p['title'])
        if p['doi'] in dois or not any(same(n, a) for a in p['author_names']) or not re.search(FIELD, t, re.I) or re.search(OFF, t, re.I) or re.match(r'(correction|erratum|retract|corrigendum)', t, re.I): continue
        dois.add(p['doi']); P.append(p)
    if len(P) < 3: none.append((n, len(P))); 
    if not P: out.append(dict(n=n, s=[], p=[])); continue
    big = P[:25]; subs = sorted(((sum(bool(re.search(r, p['title'], re.I)) for p in big), s) for s, r in SUB), reverse=True)
    cap = lambda t: t if t != t.upper() else t.capitalize()
    out.append(dict(n=n, s=[s for c, s in subs if c >= 2 or c == len(big)][:3] or [subs[0][1]] * (subs[0][0] > 0), y=[min(p['year'] for p in P if p['year']), max(p['year'] for p in P if p['year'])], p=[[cap(clean(p['title'])), clean(p['author_names'][0]).title() if clean(p['author_names'][0]).isupper() else clean(p['author_names'][0]), p['year'], clean(p['journal']), p['doi'], p['cited_by'] or 0] for p in P[:6]]))
out.sort(key=lambda x: plain(x['n']).split()[-1])
nice = lambda a: ' '.join(w.capitalize() if len(w) > 1 and w.isupper() and w.isalpha() else w for w in a.split())
for x in out:
    for p in x['p']: p[1] = nice(p[1])
(R / 'data/names.json').write_text(json.dumps(dict(checked='2026-12-29', people=out), ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
print(len(out), 'names,', sum(len(x['p']) for x in out), 'papers; few or none:', none)
