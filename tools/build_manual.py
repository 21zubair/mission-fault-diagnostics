#!/usr/bin/env python3
"""tools/manual/*.txt -> data/manual.json. Every machine and every part of data/machines.json must have its text."""
import glob, json, pathlib, sys
R = pathlib.Path(__file__).resolve().parent.parent
M = {m['id']: m for m in json.loads((R / 'data/machines.json').read_text())['machines']}; out = {}; cur = None; bad = []
KEY = dict(E='energy', B='before', S='start', R='run', T='stop', N='never')
for f in sorted(glob.glob(str(R / 'tools/manual/*.txt'))):
    for l in open(f, encoding='utf-8'):
        l = l.rstrip()
        if not l or l[0] == '#': continue
        if l[0] == '@': cur = out[l[1:]] = {'parts': {}}; continue
        if l[0] == '-':
            a = [x.strip() for x in l[1:].split('|')]
            if len(a) != 3: bad.append(l[:80]); continue
            cur['parts'][a[0]] = [a[1], [c.strip() for c in a[2].split(';')]]; continue
        cur[KEY[l[0]]] = [x.strip() for x in l[2:].split(' > ')] if l[0] == 'E' else l[2:].strip()
for i, m in M.items():
    if i not in out: bad.append('no manual: ' + i); continue
    p = {x['id'] for x in m['parts']}
    if p != set(out[i]['parts']): bad.append(f"{i}: parts {p ^ set(out[i]['parts'])}")
    for k in KEY.values():
        if not out[i].get(k): bad.append(f'{i}: no {k}')
if set(out) - set(M): bad.append('unknown ' + str(set(out) - set(M)))
if bad: print('\n'.join(bad)); sys.exit(1)
(R / 'data/manual.json').write_text(json.dumps({i: out[i] for i in M}, ensure_ascii=False, separators=(',', ':')) + '\n'); print('OK', len(out), 'machines,', sum(len(o['parts']) for o in out.values()), 'parts,', sum(len(p[1]) for o in out.values() for p in o['parts'].values()), 'calculations')
