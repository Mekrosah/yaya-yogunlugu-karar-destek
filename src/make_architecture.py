"""Sistem mimarisi / akis diyagrami uretir."""
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch

plt.rcParams.update({"font.family": "DejaVu Sans"})
fig, ax = plt.subplots(figsize=(8.4, 4.2))
ax.set_xlim(0, 10); ax.set_ylim(0, 5); ax.axis("off")

steps = [
    ("1. Video Girisi\n(795 kare)", 1.0, "#e3f2fd"),
    ("2. On Isleme\n(gri + Gauss)", 2.7, "#e3f2fd"),
    ("3. Segmentasyon\n(MOG2 / KNN)", 4.4, "#fff3e0"),
    ("4. Morfoloji +\nOzellik Cikarimi", 6.1, "#fff3e0"),
    ("5. Bolgesel\nDoluluk (3x3)", 7.8, "#f3e5f5"),
]
y = 3.2
for txt, x, c in steps:
    ax.add_patch(FancyBboxPatch((x-0.78, y-0.55), 1.56, 1.1,
                 boxstyle="round,pad=0.05", fc=c, ec="#37474f", lw=1.3))
    ax.text(x, y, txt, ha="center", va="center", fontsize=9)
for i in range(len(steps)-1):
    ax.add_patch(FancyArrowPatch((steps[i][1]+0.8, y), (steps[i+1][1]-0.8, y),
                 arrowstyle="-|>", mutation_scale=16, color="#37474f", lw=1.3))

# karar blogu
ax.add_patch(FancyBboxPatch((6.1-1.0, 0.6-0.55), 2.0, 1.1,
             boxstyle="round,pad=0.05", fc="#ffebee", ec="#b71c1c", lw=1.5))
ax.text(6.1, 0.6, "6. Karar Destek Sistemi\n(histerezisli 3 seviye:\nGuvenli/Uyari/Kritik)",
        ha="center", va="center", fontsize=9)
ax.add_patch(FancyArrowPatch((7.8, y-0.55), (6.6, 0.6+0.55),
             arrowstyle="-|>", mutation_scale=16, color="#37474f", lw=1.3))

# performans blogu
ax.add_patch(FancyBboxPatch((2.7-1.0, 0.6-0.55), 2.0, 1.1,
             boxstyle="round,pad=0.05", fc="#e8f5e9", ec="#1b5e20", lw=1.5))
ax.text(2.7, 0.6, "7. Performans\nDegerlendirmesi\n(FPS, sayim, dagilim)",
        ha="center", va="center", fontsize=9)
ax.add_patch(FancyArrowPatch((5.1, 0.6), (3.8, 0.6),
             arrowstyle="-|>", mutation_scale=16, color="#37474f", lw=1.3))

plt.tight_layout(); plt.savefig("../figures/fig_architecture.png", dpi=150, bbox_inches="tight")
print("architecture diagram done")
