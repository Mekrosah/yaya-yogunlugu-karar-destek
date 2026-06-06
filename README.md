# Video Tabanlı Yaya Yoğunluğu Analizi ile Kalabalık Güvenliği Karar Destek Sistemi

Bu depo, **Yazılım Mühendisliği dönem sonu projesi** kapsamında geliştirilen, arka plan çıkarımı (background subtraction) temelli bir yaya yoğunluğu izleme ve karar destek sistemini içerir. Sistem; video segmentasyonu, bölgesel doluluk analizi ve histerezisli üç seviyeli risk karar mekanizmasını birleştirir.

## Özellikler

- İki segmentasyon yönteminin (MOG2 ve KNN) karşılaştırmalı analizi
- Morfolojik işleme + kontur tabanlı yaya tespiti
- 3x3 ızgara ile bölgesel doluluk analizi
- Histerezisli (çift eşik) üç seviyeli risk kararı: Güvenli / Uyarı / Kritik
- Performans değerlendirmesi (FPS, tespit sayıları, risk dağılımı)

## Klasör Yapısı

```
.
├── makale.docx            # Akademik makale (ana teslim)
├── requirements.txt       # Python bağımlılıkları
├── src/
│   ├── segmentation.py     # Ana segmentasyon + karar bo­ru hattı
│   ├── make_figures.py     # Analiz grafiklerini üretir
│   ├── make_architecture.py# Sistem mimarisi diyagramı
│   └── build_paper.js      # Makaleyi (.docx) üreten betik
├── data/
│   └── README.md           # Veri seti ve indirme bağlantısı
├── figures/                # Tüm görseller ve grafikler
└── outputs/
    ├── metrics.json        # Sayısal sonuçlar
    └── frame_data.csv      # Kare bazlı veri
```

## Kurulum ve Çalıştırma

```bash
pip install -r requirements.txt

# Veri setini indir (bkz. data/README.md)
# Ardından:
cd src
python3 segmentation.py        # segmentasyon + çıktılar
python3 make_figures.py         # grafikler
python3 make_architecture.py    # mimari diyagram
```

## Veri Seti

Deneylerde, sabit kamerayla kaydedilmiş açık alan yaya gözetleme videosu (768x576, 10 fps, 795 kare) kullanılmıştır. İndirme bağlantısı `data/README.md` içinde verilmiştir.

## Sonuçlar (Özet)

| Metrik | MOG2 | KNN |
|--------|------|-----|
| İşleme hızı (FPS, 5 çalışma ort.) | 63,4 ± 1,3 | 83,2 ± 0,8 |
| Ortalama yaya sayısı | 5,04 | 5,17 |
| Toplam tespit | 4010 | 4111 |
| Kritik zaman oranı (%) | 33,3 | 37,6 |
| Titreşim azalması (histerezis vs tek eşik) | %69,3 | %61,1 |

Her iki yöntem de kaynak videonun 10 FPS'inin çok üzerinde, gerçek zamanlı çalışmaktadır. Önerilen histerezisli karar mekanizması, tek eşikli bir temele kıyasla durum titreşimini belirgin biçimde azaltır.

## Lisans

Akademik amaçlı kullanım içindir.
