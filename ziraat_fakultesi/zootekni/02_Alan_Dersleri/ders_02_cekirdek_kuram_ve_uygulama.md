[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Zootekni: Çekirdek Kuram ve Uygulama
### *Zootekni · Kademe 02 Ders ve Uygulama Modülü*

> *“Toprağın sağlığı, toplumun sağlığının ve medeniyetin sürekliliğinin ilk koşuludur.” — **Norman Borlaug***

Toprak/ekoloji temeli, yetiştirme-besleme teknikleri, entegre mücadele, gıda güvenliği (HACCP) ve hassas tarım araçlarını bütünleştirir. Bu modül, **Zootekni** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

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
![Ovis aries](../../../assets/lessons/sheep.webp)

> **🔎 Kavram Odağı · Ovis aries** — Ovis aries, Ovis cinsine bağlı bir memeli türüdür. Kuzey Amerika, Avrupa, Asya ve özellikle Afrika'da yayılmışlardır. Güney Amerika'ya ve Avustralya'ya insan eliyle ulaşmışlardır. Farklı biyotoplarda, özellikle steplerde, dağlık kesimlerde, az da olsa ormanlarda bulunurlar. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Ovis_aries)
>
> *Görsel: Keith Weller · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Flock_of_sheep.jpg)*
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

## 🧪 Çözümlü Hesap Laboratuvarı: Pearson Karesi ile İki Yem Karışımı

**Olay:** %9 ham protein içeren mısır ile %44 ham protein içeren soya küspesinden %18 ham proteinli karışım hazırlanacaktır. Pearson karesinde hedef değer ortaya yazılır; her yemin payı, diğer yemin protein oranı ile hedef arasındaki farktır. Karışım oranlarını ve 1.000 kg'lık karışım için gereken miktarları bulun.

```python
# UAOS-ornek: pearson-karesi
misir, soya, hedef = 9, 44, 18
pay_misir, pay_soya = soya - hedef, hedef - misir
toplam = pay_misir + pay_soya
print(f"Mısır: %{pay_misir / toplam * 100:.1f} ({pay_misir / toplam * 1000:.0f} kg) | Soya küspesi: %{pay_soya / toplam * 100:.1f} ({pay_soya / toplam * 1000:.0f} kg)")
```

**Beklenen çıktı:** `Mısır: %74.3 (743 kg) | Soya küspesi: %25.7 (257 kg)`

### Sık yapılan hatalar

- Hedefi iki yemin değerleri dışında seçmek: yöntem yalnızca hedef, iki yemin oranları arasındaysa çalışır.
- Tek besin ögesiyle rasyon bitirmek: enerji, amino asit, mineral ve maliyet dengesi için doğrusal programlama gerekir; Pearson karesi yalnızca ilk yaklaşımdır.

### Uygulama görevi

Sonucu sağlama yapın (karışımın protein oranını yeniden hesaplayın). Sonra karışımın %10'unu sabit bir premiks ve katkı payına ayırıp kalan %90 için hedefi yeniden kurun.

### Bu bölümün kaynakları

- McDonald, P. ve ark., *Animal Nutrition*.
- Ensminger, M. E., Oldfield, J. E. & Heinemann, W. W., *Feeds & Nutrition*.
