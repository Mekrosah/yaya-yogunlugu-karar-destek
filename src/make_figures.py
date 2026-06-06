"""Analiz gorsellerini uretir: zaman serisi, bolge isi haritasi,
yontem karsilastirmasi, risk dagilimi."""
import json, csv
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Patch

FIG = "../figures"; OUT = "../outputs"
plt.rcParams.update({"font.size": 11, "figure.dpi": 150, "font.family": "DejaVu Sans"})

m = json.load(open(f"{OUT}/metrics.json", encoding="utf-8"))
rows = list(csv.DictReader(open(f"{OUT}/frame_data.csv")))
frames = [int(r["frame"]) for r in rows]
mog = [int(r["mog2_count"]) for r in rows]
knn = [int(r["knn_count"]) for r in rows]
mog_risk = [r["mog2_risk"] for r in rows]

RISK_COLOR = {"Guvenli": "#2e7d32", "Uyari": "#f9a825", "Kritik": "#c62828"}

# --- Sekil: yaya sayisi zaman serisi + risk arka plan bantlari ---
fig, ax = plt.subplots(figsize=(9, 3.6))
prev = mog_risk[0]; start = frames[0]
for i in range(1, len(frames)+1):
    if i == len(frames) or mog_risk[i] != prev:
        ax.axvspan(start, frames[i-1], color=RISK_COLOR[prev], alpha=0.15)
        if i < len(frames):
            prev = mog_risk[i]; start = frames[i]
ax.plot(frames, mog, color="#1565c0", lw=1.2, label="MOG2")
ax.plot(frames, knn, color="#6a1b9a", lw=0.9, alpha=0.7, label="KNN")
ax.axhline(5, ls="--", c="#f9a825", lw=1); ax.axhline(7, ls="--", c="#c62828", lw=1)
ax.set_xlabel("Kare numarasi"); ax.set_ylabel("Tespit edilen yaya sayisi")
ax.set_title("Kare bazli yaya sayisi ve risk durumlari")
leg = [Patch(fc=RISK_COLOR[k], alpha=0.3, label=k) for k in RISK_COLOR]
ax.legend(handles=ax.get_legend_handles_labels()[0]+leg, ncol=2, fontsize=8, loc="upper right")
plt.tight_layout(); plt.savefig(f"{FIG}/fig_timeseries.png"); plt.close()

# --- Sekil: bolge doluluk isi haritasi (MOG2) ---
z = np.array(m["zones"]["MOG2"]) * 100
fig, ax = plt.subplots(figsize=(4.2, 3.8))
im = ax.imshow(z, cmap="YlOrRd")
for i in range(z.shape[0]):
    for j in range(z.shape[1]):
        ax.text(j, i, f"{z[i,j]:.1f}%", ha="center", va="center", fontsize=10)
ax.set_xticks(range(3)); ax.set_yticks(range(3))
ax.set_xticklabels(["Sol","Orta","Sag"]); ax.set_yticklabels(["Ust","Orta","Alt"])
ax.set_title("Bolgesel ortalama doluluk orani")
fig.colorbar(im, label="Doluluk (%)", fraction=0.046)
plt.tight_layout(); plt.savefig(f"{FIG}/fig_zone_heatmap.png"); plt.close()

# --- Sekil: yontem karsilastirma (FPS + ort. sayi) ---
methods = ["MOG2", "KNN"]
fps = [m["summary"][k]["fps"] for k in methods]
mc  = [m["summary"][k]["mean_count"] for k in methods]
fig, (a1, a2) = plt.subplots(1, 2, figsize=(8, 3.2))
a1.bar(methods, fps, color=["#1565c0","#6a1b9a"]); a1.set_title("Isleme hizi (FPS)")
for i,v in enumerate(fps): a1.text(i, v, f"{v:.1f}", ha="center", va="bottom")
a2.bar(methods, mc, color=["#1565c0","#6a1b9a"]); a2.set_title("Ortalama yaya sayisi")
for i,v in enumerate(mc): a2.text(i, v, f"{v:.2f}", ha="center", va="bottom")
plt.tight_layout(); plt.savefig(f"{FIG}/fig_method_compare.png"); plt.close()

# --- Sekil: risk dagilimi (yigili cubuk) ---
fig, ax = plt.subplots(figsize=(6, 2.6))
for idx, mth in enumerate(methods):
    risks = [r[f"{mth.lower()}_risk"] for r in rows]
    tot = len(risks)
    g = 100*sum(x=="Guvenli" for x in risks)/tot
    u = 100*sum(x=="Uyari" for x in risks)/tot
    k = 100*sum(x=="Kritik" for x in risks)/tot
    ax.barh(mth, g, color=RISK_COLOR["Guvenli"], label="Guvenli" if idx==0 else "")
    ax.barh(mth, u, left=g, color=RISK_COLOR["Uyari"], label="Uyari" if idx==0 else "")
    ax.barh(mth, k, left=g+u, color=RISK_COLOR["Kritik"], label="Kritik" if idx==0 else "")
ax.set_xlabel("Zaman yuzdesi (%)"); ax.set_title("Risk seviyesi dagilimi")
ax.legend(ncol=3, fontsize=8, loc="lower center", bbox_to_anchor=(0.5, -0.55))
plt.tight_layout(); plt.savefig(f"{FIG}/fig_risk_dist.png"); plt.close()

print("figures done")
