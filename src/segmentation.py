"""
Video tabanli yaya yogunlugu analizi ile kalabalik guvenligi karar destek sistemi.

Pipeline:
  1. Veri okuma (vtest.avi)
  2. On isleme (gri tonlama, gauss filtre)
  3. Arka plan cikarimi ile segmentasyon  -> MOG2 ve KNN karsilastirmali
  4. Morfolojik temizleme + kontur tabanli ozellik cikarimi (yaya tespiti)
  5. Bolgesel (grid) doluluk analizi
  6. Histerezisli 3 seviyeli risk karar mekanizmasi
  7. Performans degerlendirmesi ve cikti uretimi
"""
import cv2
import numpy as np
import csv, json, time, os

DATA = "../data/vtest.avi"
FIG = "../figures"
OUT = "../outputs"
os.makedirs(FIG, exist_ok=True)
os.makedirs(OUT, exist_ok=True)

# --- Parametreler ---
MIN_AREA = 350          # gurultuyu elemek icin minimum kontur alani (piksel)
GRID_ROWS, GRID_COLS = 3, 3
# Risk esikleri (toplam yaya sayisi) - sahne istatistigine gore kalibre.
# Gozlemlenen dagilim: ort ~5, maks 9. Histerezis icin yukari (acma) ve
# asagi (kapama) esikleri arasinda olu bant (deadband) birakilir; boylece
# esik sinirinda salinan sayim durumun titremesine yol acmaz.
#   Uyari deadband'i: {4}  (4 -> mevcut durum korunur)
#   Kritik deadband'i: {6} (6 -> mevcut durum korunur)
WARN_ON, WARN_OFF = 5, 3
CRIT_ON, CRIT_OFF = 7, 5

def make_subtractors():
    mog2 = cv2.createBackgroundSubtractorMOG2(history=300, varThreshold=25, detectShadows=True)
    knn  = cv2.createBackgroundSubtractorKNN(history=300, dist2Threshold=400.0, detectShadows=True)
    return {"MOG2": mog2, "KNN": knn}

def clean_mask(fg):
    # golgeleri (gri=127) ele, ikili maske
    _, m = cv2.threshold(fg, 200, 255, cv2.THRESH_BINARY)
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, kernel, iterations=1)
    m = cv2.morphologyEx(m, cv2.MORPH_DILATE, kernel, iterations=2)
    return m

def detect(mask):
    cnts, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    boxes = [cv2.boundingRect(c) for c in cnts if cv2.contourArea(c) > MIN_AREA]
    return boxes

def zone_occupancy(mask):
    h, w = mask.shape
    occ = np.zeros((GRID_ROWS, GRID_COLS))
    for i in range(GRID_ROWS):
        for j in range(GRID_COLS):
            cell = mask[i*h//GRID_ROWS:(i+1)*h//GRID_ROWS,
                        j*w//GRID_COLS:(j+1)*w//GRID_COLS]
            occ[i, j] = (cell > 0).mean()  # doluluk orani 0..1
    return occ

def run(method, subtractor, save_frames=None):
    cap = cv2.VideoCapture(DATA)
    counts, risks, zone_acc = [], [], np.zeros((GRID_ROWS, GRID_COLS))
    state = "Guvenli"
    t0 = time.time(); nfr = 0
    saved = {}
    while True:
        ok, frame = cap.read()
        if not ok: break
        nfr += 1
        # --- on isleme ---
        gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
        blur = cv2.GaussianBlur(gray, (5, 5), 0)
        # --- segmentasyon ---
        fg = subtractor.apply(blur)
        mask = clean_mask(fg)
        boxes = detect(mask)
        n = len(boxes)
        counts.append(n)
        occ = zone_occupancy(mask)
        zone_acc += occ
        # --- histerezisli karar ---
        if state == "Guvenli" and n >= WARN_ON: state = "Uyari"
        if state == "Uyari" and n >= CRIT_ON: state = "Kritik"
        if state == "Kritik" and n <= CRIT_OFF: state = "Uyari"
        if state == "Uyari" and n <= WARN_OFF: state = "Guvenli"
        risks.append(state)
        # --- ornek kare kaydet ---
        if save_frames and nfr in save_frames:
            vis = frame.copy()
            for (x, y, w, h) in boxes:
                cv2.rectangle(vis, (x, y), (x+w, y+h), (0, 255, 0), 2)
            cv2.putText(vis, f"{method} | Yaya: {n} | Risk: {state}",
                        (10, 25), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 0, 255), 2)
            saved[nfr] = (frame.copy(), mask.copy(), vis)
    dt = time.time() - t0
    cap.release()
    fps = nfr / dt
    return {
        "method": method, "frames": nfr, "fps": round(fps, 2),
        "mean_count": round(float(np.mean(counts)), 2),
        "max_count": int(np.max(counts)),
        "total_detections": int(np.sum(counts)),
        "pct_warn": round(100*np.mean([r != "Guvenli" for r in risks]), 1),
        "pct_crit": round(100*np.mean([r == "Kritik" for r in risks]), 1),
    }, counts, risks, zone_acc/nfr, saved

def naive_risk(counts):
    """Histerezissiz (tek esikli) temel siniflandirici."""
    seq = []
    for n in counts:
        if n >= CRIT_ON: seq.append("Kritik")
        elif n >= WARN_ON: seq.append("Uyari")
        else: seq.append("Guvenli")
    return seq

def count_transitions(seq):
    return sum(1 for i in range(1, len(seq)) if seq[i] != seq[i-1])

if __name__ == "__main__":
    subs = make_subtractors()
    sample_frames = [120, 300, 500, 700]
    summary = {}
    series = {}
    saved_all = {}
    zones = {}
    for name, sub in subs.items():
        stats, counts, risks, zavg, saved = run(name, sub, save_frames=sample_frames)
        # histerezis vs tek-esik durum degisim sayisi
        tr_hyst = count_transitions(risks)
        tr_naive = count_transitions(naive_risk(counts))
        stats["transitions_hysteresis"] = tr_hyst
        stats["transitions_naive"] = tr_naive
        stats["flicker_reduction_pct"] = round(100*(tr_naive - tr_hyst)/tr_naive, 1) if tr_naive else 0.0
        summary[name] = stats
        series[name] = {"counts": counts, "risks": risks}
        zones[name] = zavg.tolist()
        saved_all[name] = saved
        print(name, stats)

    # CSV: kare bazli veri (MOG2 referans)
    with open(f"{OUT}/frame_data.csv", "w", newline="") as f:
        wri = csv.writer(f)
        wri.writerow(["frame", "mog2_count", "mog2_risk", "knn_count", "knn_risk"])
        for k in range(len(series["MOG2"]["counts"])):
            wri.writerow([k+1,
                          series["MOG2"]["counts"][k], series["MOG2"]["risks"][k],
                          series["KNN"]["counts"][k], series["KNN"]["risks"][k]])

    json.dump({"summary": summary, "zones": zones},
              open(f"{OUT}/metrics.json", "w"), indent=2, ensure_ascii=False)

    # ornek kareleri diske yaz
    for name, saved in saved_all.items():
        for fr, (orig, mask, vis) in saved.items():
            cv2.imwrite(f"{FIG}/{name}_f{fr}_orig.png", orig)
            cv2.imwrite(f"{FIG}/{name}_f{fr}_mask.png", mask)
            cv2.imwrite(f"{FIG}/{name}_f{fr}_det.png", vis)
    print("OK - outputs & figures written")
