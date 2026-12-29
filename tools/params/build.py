"""Puts the results of the parameter studies into data/params.json.
Usage: python tools/params/build.py folder   (with grid0.json, grid1.json, own.json, models.json, life.json, net.json)"""
import json, sys
from pathlib import Path
R = Path(__file__).resolve().parents[2]; P = Path(sys.argv[1]); J = lambda f: json.loads((P / f).read_text())
G = J('grid0.json') + J('grid1.json'); W = [512, 1024, 2048, 4096, 8192]; N = [None, 10, 5, 0, -5]; ids = list(G[0]['S'])
at = {(g['n'], g['W']): g for g in G if g['k'] == 'grid'}; assert len(at) == 25
pc = lambda v: -1 if v is None else round(v * 100)
rate = sorted((g for g in G if g['k'] == 'rate'), key=lambda g: g['q'])
O = dict(made='tools/params', features=dict(ids=ids, W=W, N=N, S=[[pc(at[n, w]['S'][i]) for n in N for w in W] for i in ids], load=[pc(at[None, 4096]['load'][i]) for i in ids]),
         rate=dict(q=[g['q'] for g in rate], fs=[round(24414 / g['q']) for g in rate], S=[[pc(g['S'][i]) for g in rate] for i in ids]))
O['own'] = J('own.json'); O['models'] = J('models.json'); O['life'] = J('life.json'); O['net'] = J('net.json')
(R / 'data/params.json').write_text(json.dumps(O, separators=(',', ':')) + '\n'); print((R / 'data/params.json').stat().st_size, 'bytes')
