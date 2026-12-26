# Features | Healthy against damaged | Ten numbers from two real recordings.
from faultlab import features
from mission import recording, BPFO, BPFI

table = {}
for name in ["h2", "o1"]:
    x, fs = recording(name)
    table[name] = features(x[:4096], fs, BPFO, BPFI, band=(2000, 6000))

print(f"{'feature':8s}{'healthy':>12s}{'outer race':>12s}{'ratio':>8s}")
for k in ["rms", "peak", "kurt", "crest", "fc", "se", "pe", "de", "lzc", "bpfo"]:
    a, b = table["h2"][k], table["o1"][k]
    print(f"{k:8s}{a:12.4g}{b:12.4g}{b / a:8.2f}")
