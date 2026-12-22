[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Tarla Bitkileri: Çekirdek Kuram ve Uygulama
### *Tarla Bitkileri · Kademe 02 Ders ve Uygulama Modülü*

> *“Toprağın sağlığı, toplumun sağlığının ve medeniyetin sürekliliğinin ilk koşuludur.” — **Norman Borlaug***

Toprak/ekoloji temeli, yetiştirme-besleme teknikleri, entegre mücadele, gıda güvenliği (HACCP) ve hassas tarım araçlarını bütünleştirir. Bu modül, **Tarla Bitkileri** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Biyoloji, Ekoloji ve Toprak Temelleri | Toprak yapısı, su-hava dengesi, organik madde ve pH | Toprak örnekleme ve analiz raporu |
| 3–4 | Bitki / Hayvan Fizyolojisi ve Yetiştirme | Büyüme evreleri, iklim isteği, barınak ve bakım | Dönemsel yetiştirme takvimi |
| 5–6 | Besleme, Gübreleme ve Rasyon | Makro/mikro elementler, yem değerleri ve maliyet dengesi | Besin/rasyon dengeleme tablosu |
| 7–8 | Sağlık, Hastalık ve Entegre Mücadele | Teşhis, biyolojik mücadele, aşılama ve biyogüvenlik | IPM / biyogüvenlik protokolü |
| 9–10 | Hasat, Depolama ve Gıda İşleme | Olgunluk indeksleri, soğuk zincir, kalite ve HACCP | Hasat sonrası kalite dosyası |
| 11–12 | Hassas Tarım, Sensörler ve CBS | Damla sulama otomasyonu, NDVI ve verim haritalama | QGIS NDVI analiz haritası |
| 13–14 | Mevzuat, Sertifikasyon ve İşletme | İyi Tarım, organik belgelendirme, maliyet ve pazarlama | Sürdürülebilir işletme planı |

<!-- uaos:gorsel -->
![Ekim nöbeti](../../../assets/lessons/crop_rotation.webp)

> **🔎 Kavram Odağı · Ekim nöbeti** — Ekim nöbeti (münavebe), bir tarlaya aynı ürünleri arka arkaya ekilmemesi, farklı bitkilerin bir düzen içinde birbirinin peşi sıra ekilmesini ifade eden tarım yöntemidir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Ekim_n%C3%B6beti)
>
> *Görsel: Lesław Zimny · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Plodozmian.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["Toprak / İklim / Gen Kaynağı"] --> B["Planlama & Yetiştirme / Üretim"]
    B --> C["Besleme, Sulama & Biyogüvenlik"]
    C --> D["Hasat & Soğuk Zincir"]
    D --> E["Kalite Kontrol & İzlenebilirlik"]
    E -->|"Sertifikasyon & Toprak Geri Dönüşü"| A
```

---

## 3. Çalıştırılabilir Python Laboratuvarı: NDVI Hesabı ve Sulama Suyu Bütçesi

```python
def ndvi(nir: float, red: float) -> float:
    return (nir - red) / (nir + red) if (nir + red) != 0 else 0.0

def net_irrigation_m3(area_da: float, et0_mm: float, kc: float, rain_eff_mm: float, eff: float = 0.88) -> float:
    need_mm = max(0.0, et0_mm * kc - rain_eff_mm)
    gross_mm = need_mm / eff
    return gross_mm * area_da  # 1 mm * 1 da (1000 m²) = 1 m³

if __name__ == "__main__":
    print(f"Sağlıklı kanopi NDVI (NIR=0.72, RED=0.12): {ndvi(0.72, 0.12):.2f}")
    print(f"15 da damla sulama ihtiyacı: {net_irrigation_m3(15, 6.2, 1.05, 1.0):.1f} m³/gün")
```

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Ekoloji, Toprak ve Temel Bilim (%25)** | — | pH, besin döngüsü, su ve iklim ilişkisi. |
| **Üretim, Yetiştirme ve Besleme (%30)** | — | Bakım takvimi, rasyon/gübreleme ve verim. |
| **Hastalık, Hijyen ve HACCP (%25)** | — | IPM, biyogüvenlik ve gıda güvenliği. |
| **Hassas Tarım ve Sertifikasyon (%20)** | — | CBS/NDVI, maliyet ve İyi Tarım/organik. |

---

## 5. Kanonik Ders Kitapları

- **R. R. Weil & N. C. Brady** — *The Nature and Properties of Soils*: Toprak bilimi başyapıtı.
- **L. Taiz & E. Zeiger** — *Plant Physiology and Development*: Bitki fizyolojisi kanonu.
- **J. M. Jay** — *Modern Food Microbiology*: Gıda mikrobiyolojisi ve güvenliği.
- **D. H. Farm / NRC** — *Nutrient Requirements & Ration Guides*: Hayvan besleme standartları.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Verim Bileşenlerinden Tane Verimi Tahmini

**Olay:** Hasat öncesi sayımda metrekarede 500 başak, başakta ortalama 30 tane bulunmuş; bin tane ağırlığı 40 g'dır. Tane verimi bu üç bileşenin çarpımıdır. Metrekaredeki gram, sayıca dekardaki kilograma eşittir (1 da = 1.000 m²).

```python
# UAOS-ornek: verim-bilesenleri
basak_m2, tane_basak, bin_tane_g = 500, 30, 40
verim_g_m2 = basak_m2 * tane_basak * bin_tane_g / 1000
print(f"Tane sayısı: {basak_m2 * tane_basak} adet/m² | Verim: {verim_g_m2:.0f} g/m² = {verim_g_m2:.0f} kg/da")
```

**Beklenen çıktı:** `Tane sayısı: 15000 adet/m² | Verim: 600 g/m² = 600 kg/da`

### Sık yapılan hatalar

- Bileşenleri bağımsız sanmak: başak sayısı arttıkça başaktaki tane sayısı ve tane ağırlığı genellikle düşer (telafi etkisi).
- Tek noktadan sayım yapmak: tarla içi değişkenlik yüksektir; tahmin, rastgele seçilmiş birden çok örnekleme alanının ortalamasına dayanmalıdır.

### Uygulama görevi

Hasat kaybını %5 ve tane nemini %14'e düzeltmeyi hesaba katarak tahmini yeniden yapın. Beş örnekleme noktasından aldığınız varsayımsal sayımlarla ortalama ve standart sapmayı raporlayın.

### Bu bölümün kaynakları

- Gardner, F. P., Pearce, R. B. & Mitchell, R. L., *Physiology of Crop Plants*.
- Kün, E., *Serin İklim Tahılları*, Ankara Üniversitesi Ziraat Fakültesi Yayınları.
