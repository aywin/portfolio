"""Fictitious weekly deliveries, and four real models trained on them. Writes lib/deliveries.json."""
import json, pathlib
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from xgboost import XGBRegressor

rng = np.random.default_rng(12)
n, year = 260, 52                      # five years of weeks, 2021 to 2025
t = np.arange(n); w = t % year
season = 26*np.exp(-((w-50)%52-0)**2/30) + 26*np.exp(-((w-50+52)%52-52)**2/30) + 20*np.exp(-(w-14)**2/10) - 24*np.exp(-(w-31)**2/50)
drift = np.cumsum(rng.normal(0, 1.3, n))
promo = (rng.random(n) < .09).astype(float)
y = 100 + .09*t + season*(1+.0015*t) + drift*.6 + promo*30*(season > -8) + rng.normal(0, 8, n)
y = np.clip(y, 25, None)

lag = lambda k: np.concatenate([np.full(k, y[:k].mean()), y[:-k]])
roll = np.array([y[max(0, i-4):i].mean() if i else y[0] for i in range(n)])
X = np.c_[t, w, np.sin(2*np.pi*w/52), np.cos(2*np.pi*w/52), lag(1), lag(2), lag(52), roll, promo]
cut = n - year
tr, te = slice(year, cut), slice(cut, n)

def smooth(a):
    s = [y[0]]
    for i in range(1, n): s.append(a*y[i-1] + (1-a)*s[-1])
    return np.array(s)
mape = lambda p, s: float(np.mean(np.abs(y[s]-p[s])/y[s])*100)
a = min(np.arange(.05, .96, .05), key=lambda a: mape(smooth(a), tr))   # tuned on the training years only
pred = {"smoothing": smooth(a)}
for k, m in {"linear": LinearRegression(), "forest": RandomForestRegressor(400, min_samples_leaf=2, random_state=0),
             "xgboost": XGBRegressor(n_estimators=250, max_depth=3, learning_rate=.05, subsample=.8, random_state=0)}.items():
    m.fit(X[tr], y[tr]); pred[k] = m.predict(X)
out = {"actual": [round(float(v), 1) for v in y], "cut": cut,
       "models": {k: {"test": [round(float(v), 1) for v in p[te]], "mape": round(mape(p, te), 1)} for k, p in pred.items()}}
pathlib.Path(__file__).parent.parent.joinpath("lib/deliveries.json").write_text(json.dumps(out))
print({k: v["mape"] for k, v in out["models"].items()}, "alpha", a, y.min(), y.max())
