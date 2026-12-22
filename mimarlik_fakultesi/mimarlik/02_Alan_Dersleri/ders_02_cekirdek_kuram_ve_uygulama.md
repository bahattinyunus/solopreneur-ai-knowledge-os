[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏗️ Mimari Tasarım Stüdyosu, Parametrik Geometri ve Çevresel Simülasyon

### *Mimarlık · Kademe 02 Ders ve Uygulama Modülü*

> *“İyi bir bina yalnızca biçim yaratmaz; gün ışığını yakalar, rüzgârı yönlendirir, malzemeyi israf etmeden strüktürü zarafete dönüştürür.”* — **Renzo Piano (uyarlama)**

---

## 1. Haftalık Çekirdek Müfredat Planı (14 Hafta)

| Hafta | Alan | İşlenecek Çekirdek Konular | Stüdyo / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| **1–2** | Mimarlık Tarihi & Kuramı | Antikite'den Rönesans'a, Osmanlı (Sinan), Modernizm ve Eleştirel Bölgeselcilik | Analitik tipoloji ve kesit eskizleri |
| **3–4** | Stüdyo Program & Konsept | Kentsel bağlam analizi, sirkülasyon omurgası, güneş/rüzgâr diyagramı | Konsept paftası & 1/200 kütle maketi |
| **5–6** | Yapı Teknolojisi & Kabuk | Giydirme cephe, eğimli çatı, temel/su yalıtımı, yangın kompartımanı | 1/20 sistem detayı kesit çizimi |
| **7–8** | Akustik & Aydınlatma Fiziği | Sabine çınlama süresi ($RT_{60}$), kamaşma (UGR), gölgeleme elemanları | Konferans salonu akustik hesabı |
| **9–10** | BIM & OpenBIM (IFC4) | Parametrik family/bileşen üretimi, disiplinlerarası çakışma kontrolü (MEP) | 1/50 BIM uygulama modeli |
| **11–12** | Hesaplamalı Tasarım | Çekici noktalar, güneş açısına duyarlı kinetik cephe, Voronoi kafesleri | Grasshopper / Python parametrik kabuk |
| **13–14** | Stüdyo Final Jürisi | Tüm pafta, fiziksel maket, enerji/karbon özeti ve jüri savunması | Final jüri sunumu & portfolyo |

<!-- uaos:gorsel -->
![Şelale Evi](../../../assets/lessons/fallingwater.webp)

> **🔎 Kavram Odağı · Şelale Evi** — Şelale Evi veya Kaufmann Evi olarak bilinen ve ABD'nin en ünlü konutlarından biri olan ev ismini sahibi ve müşterisi olan Edgar J. Kaufmann adında Amerikalı bir mağaza sahibinden almıştır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/%C5%9Eelale_Evi)
>
> *Görsel: lachrimae72 · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fallingwater3.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Kuramsal Modeller: Akustik Çınlama ve Parametrik Cephe Rasyonalizasyonu

### 2.1 Sabine Çınlama Süresi Denklemi
Hacmi $V$ ($\text{m}^3$), yüzey alanları $S_i$ ve ses yutuculuk katsayıları $\alpha_i$ olan bir salonda sesin 60 dB sönümlenme süresi:

$$RT_{60} = \frac{0.161 \, V}{\sum_{i} S_i \alpha_i} \quad (\text{saniye})$$

Konuşma netliği için $0.6\text{–}1.0\text{ s}$, senfonik müzik salonları için $1.8\text{–}2.2\text{ s}$ hedeflenir.

```mermaid
flowchart LR
    SITE["Arazi & İklim Verisi\n(EPW Hava Dosyası + GIS)"] --> PARA["Parametrik Kütle &\nGüneş Kırıcı Geometri"]
    PARA --> SIM["Simülasyon Motoru\n(EnergyPlus / Radiance / FEA)"]
    SIM --> OPT["Çok Amaçlı Optimizasyon\n(Min Karbon + Max Gün Işığı)"]
    OPT --> BIM["OpenBIM IFC4 &\n1/20 Detay Paftaları"]
```

---

## 3. Hesaplamalı Yapı Fiziği Laboratuvarı: Python ile Oda Akustiği ($RT_{60}$) Hesabı

Aşağıdaki Python betiği; bir amfi/stüdyo mekânının yüzey malzemelerine göre 500 Hz frekansındaki Sabine çınlama süresini ($RT_{60}$) hesaplayıp akustik hedefin tutturulup tutturulmadığını denetler:

```python
# 18m x 12m x 4.5m konferans/stüdyo salonu akustik kontrolü
en, boy, yukseklik = 18.0, 12.0, 4.5
hacim = en * boy * yukseklik
duvar_alani = 2 * (en + boy) * yukseklik

# Yüzeyler: (ad, alan_m2, yutuculuk_alpha_500Hz)
yuzeyler = [
    ("Zemin (Halı kaplı)", en * boy, 0.30),
    ("Tavan (Akustik alçı/panel)", en * boy, 0.72),
    ("Yan Duvarlar (Delikli ahşap akustik)", duvar_alani * 0.65, 0.55),
    ("Arka/Ön Duvar & Cam", duvar_alani * 0.35, 0.12),
]

toplam_yutma = sum(alan * alpha for _, alan, alpha in yuzeyler)
rt60 = 0.161 * hacim / toplam_yutma
print(f"Salon Hacmi: {hacim:.1f} m³ | Toplam Ses Yutma (A): {toplam_yutma:.2f} Sabin")
print(f"Sabine RT60 = {rt60:.2f} s (Hedef konuşma aralığı: 0.60 - 1.00 s)")
assert 0.60 <= rt60 <= 1.00, "Akustik panel oranını artırın!"
```

---

## 4. Kanonik Ders Kitapları

- **Kenneth Frampton**, *Studies in Tectonic Culture* (MIT Press).
- **Helmut Pottmann vd.**, *Architectural Geometry* (Bentley Institute Press).
- **Edward Allen & Joseph Iano**, *Fundamentals of Building Construction* (Wiley).

---

## 🧪 Çözümlü Hesap Laboratuvarı: İmar Hakkı Hesabı: TAKS ve Emsal

**Olay:** 800 m² büyüklüğündeki bir imar parselinde plan notları TAKS = 0,30 ve emsal (KAKS) = 1,20 vermektedir. Taban alanı katsayısı binanın zemine oturabileceği en büyük alanı, emsal ise parsel alanına oranla yapılabilecek toplam katlar alanını belirler. Taban alanını, emsale esas toplam alanı ve taban alanı tam kullanıldığında çıkan kat sayısını bulun.

```python
# UAOS-ornek: emsal
parsel, taks, emsal = 800, 0.30, 1.20
taban = parsel * taks
toplam = parsel * emsal
kat = toplam / taban
print(f"Taban alanı: {taban:.0f} m² | Emsale esas alan: {toplam:.0f} m² | Kat sayısı: {kat:.0f} | Açık alan: {parsel - taban:.0f} m²")
```

**Beklenen çıktı:** `Taban alanı: 240 m² | Emsale esas alan: 960 m² | Kat sayısı: 4 | Açık alan: 560 m²`

### Sık yapılan hatalar

- Brüt parsel alanıyla hesap yapmak: emsal, terkler düşüldükten sonraki net imar parseli üzerinden hesaplanır.
- Emsal harici alanları göz ardı etmek ya da abartmak: yönetmelik hangi alanların emsale dâhil edilmeyeceğini ve bunların üst sınırını ayrıca düzenler.
- Yalnızca katsayılara bakmak: çekme mesafeleri, yükseklik sınırı ve plan notları katsayıların izin verdiği kütleyi daha da daraltabilir.

### Uygulama görevi

Aynı parselde ön bahçe 5 m, yan bahçeler 3 m ve arka bahçe 4 m çekme mesafesi olsun; parsel 20 m × 40 m'dir. Yapılaşabilir zarfın alanını hesaplayın ve TAKS sınırıyla hangisinin bağlayıcı olduğunu gösterin.

### Bu bölümün kaynakları

- 3194 sayılı İmar Kanunu.
- Planlı Alanlar İmar Yönetmeliği, tanımlar (m. 4) ve yapılaşma koşulları (m. 5).
- Ching, F. D. K., *Building Construction Illustrated*.
