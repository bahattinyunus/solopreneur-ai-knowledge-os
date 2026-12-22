[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Fidan Yetiştiriciliği: Çekirdek Kuram ve Uygulama
### *Fidan Yetiştiriciliği · Kademe 02 Ders ve Uygulama Modülü*

> *“Toprağın sağlığı, toplumun sağlığının ve medeniyetin sürekliliğinin ilk koşuludur.” — **Norman Borlaug***

Toprak/ekoloji temeli, yetiştirme-besleme teknikleri, entegre mücadele, gıda güvenliği (HACCP) ve hassas tarım araçlarını bütünleştirir. Bu modül, **Fidan Yetiştiriciliği** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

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
![Aşı](../../../assets/lessons/grafting.webp)

> **🔎 Kavram Odağı · Aşı** — Aşılama, bitkilerde uygulanan eşeysiz bir üreme biçimidir. Çoğaltılması istenilen çeşitten, bir gözün ya da aşı kalemi adı verilen bir dal parçasının anaç adı verilen diğer bir bitki üzerine yerleştirilip tutturulmasıdır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/A%C5%9F%C4%B1_%28botanik%29)
>
> *Görsel: No machine-readable author provided. Kobako assumed (based on… · CC BY-SA 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Zweij%C3%A4hrige-Gei%C3%9Ffu%C3%9Fveredelu.jpg)*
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
