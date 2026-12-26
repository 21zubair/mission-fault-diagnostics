# Learning | Easy test, honest test | The same model, tested in two ways on real bearings.
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import StratifiedKFold, cross_val_score
from sklearn.metrics import f1_score, confusion_matrix
from mission import feature_table, load_split

X, y, info = feature_table()
use = [info["features"].index(k) for k in ("rms", "kurt", "crest", "fc", "se", "pe")]
X = X[:, use]
model = RandomForestClassifier(200, random_state=0)

easy = cross_val_score(model, X, y, cv=StratifiedKFold(5, shuffle=True, random_state=0), scoring="f1_macro")
print("random windows:        F1 =", easy.mean().round(3))

train, test = load_split(info)
model.fit(X[train], y[train])
p = model.predict(X[test])
print("trained at light load, tested at heavy load: F1 =", round(f1_score(y[test], p, average="macro"), 3))
print("\nrows: truth, columns: answer", info["classes"])
print(confusion_matrix(y[test], p))
