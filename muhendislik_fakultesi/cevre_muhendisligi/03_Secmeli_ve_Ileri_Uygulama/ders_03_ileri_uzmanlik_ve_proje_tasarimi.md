[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Çevre Mühendisliği: İleri Uzmanlık ve Proje Tasarımı
### *Çevre Mühendisliği · Kademe 03 Ders ve Uygulama Modülü*

> *“Sağlam bir yapı yalnızca yükü taşımaz; zamanı, depremi ve doğanın dengesini saygıyla karşılar.” — **Mimar Sinan***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Çevre Mühendisliği** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Yapı ve Deprem Mühendisliği** | Sismik yalıtım, performans esaslı tasarım ve güçlendirme | Doğrusal olmayan itme analizi raporu |
| **Geoteknik ve Altyapı** | Derin kazılar, tüneller, barajlar ve zemin iyileştirme | Sonlu elemanlar iksa tasarımı |
| **Geomatik, CBS ve Uzaktan Algılama** | LiDAR, uydu fotogrametrisi ve afet risk haritalama | Otomatik CBS risk portalı |
| **Su ve Çevre Teknolojileri** | Döngüsel su ekonomisi, katı atık, hava kalitesi ve arıtma | Entegre havza/arıtma modeli |

<!-- uaos:gorsel -->
![Çöplük](../../../assets/lessons/landfill.webp)

> **🔎 Kavram Odağı · Çöplük** — Çöplük, katı atıkların geleneksel biçimde depolanarak bertaraf edildiği alanlardır. Yakma veya kompostlaştırma gibi bertaraf etme yöntemleri arasında en az maliyetli olduğu için yaygın şekilde tercih edilir. Çöp depolama alanlarında biriktirilen, katı atıklar biyolojik, kimyasal ve fiziksel değişimlere uğrar. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/%C3%87%C3%B6pl%C3%BCk)
>
> *Görsel: Michelle Arseneault · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Landfill.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Çevre Mühendisliği** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

| Boyut | Temel Soru | Doğrulama Yöntemi |
| :--- | :--- | :--- |
| **Performans / Etki** | Hedeflenen ölçüt ölçülebilir düzeyde karşılanıyor mu? | Kıyaslama, test verisi veya pilot uygulama |
| **Güvenilirlik / Risk** | Kenar durumlar ve olası arıza modları yönetiliyor mu? | Stres testi, FMEA veya duyarlılık analizi |
| **Maliyet / Kaynak** | Zaman, bütçe, enerji veya iş gücü sınırı korunuyor mu? | Bütçe/maliyet tablosu ve alternatif analizi |
| **Etik / Sürdürülebilirlik** | Yasal, çevresel ve toplumsal etki kabul edilebilir mi? | Mevzuat, gizlilik ve yaşam döngüsü kontrolü |

---

## 3. Uygulamalı Proje Geliştirme Aşamaları

1. **Kapsam ve Kısıt Belgesi (Hafta 1–2):** Problem tanımı, ölçülebilir başarı kriterleri ve kapsam dışı maddeler netleştirilir.
2. **Alternatif Tasarım İncelemesi (Hafta 3–5):** En az iki yaklaşım avantaj/dezavantaj matrisiyle karşılaştırılır ve gerekçeli seçim yapılır.
3. **Prototip ve Doğrulama (Hafta 6–11):** Çalışan model, analiz, vaka dosyası veya tasarım iterasyonlarla test edilerek revize edilir.
4. **Final Teslim ve Savunma (Hafta 12–14):** Rapor, yeniden üretilebilir dosyalar ve yönetici özeti akran/jüri değerlendirmesine sunulur.

---

## 4. Önerilen İleri Araç Yığını

- **CBS & Uzaktan Algılama:** `QGIS`, `GDAL`, `PostGIS`, `GRASS GIS`, `SNAP (ESA)`
- **Yapı & Hidrolik:** `OpenSees`, `HEC-RAS`, `EPANET`, `SWMM`, `SAP2000/ETABS`
- **BIM & CAD:** `BlenderBIM/IfcOpenShell`, `FreeCAD`, `Revit`, `Civil 3D`

---

## 5. Çözümlü Sürdürülebilirlik Vakası: Yeniden Kullanımın Net Etkisi

Bir tesiste yılda 100 000 m³ suyun yeniden kullanılması planlanıyor. Yerine geçtiği içme suyu arıtma ve dağıtımı 0,80 kWh/m³, geri kazanım sistemi 0,35 kWh/m³ enerji gerektiriyor. Elektrik emisyon etkeni 0,45 kg CO₂e/kWh alınsın.

Enerji tasarrufu $(0{,}80-0{,}35)\times100\,000=45\,000$ kWh/yıl ve brüt kaçınılan emisyon 20,25 tCO₂e/yıl olur. Yeni boru ve ekipmanın yıllıklandırılmış gömülü etkisi 5 tCO₂e/yıl ise net yarar 15,25 tCO₂e/yıl bulunur.

```python
volume = 100000.0
energy_saving = (0.80 - 0.35) * volume
avoided_kg = energy_saving * 0.45
infrastructure_kg = 5000.0
net_kg = avoided_kg - infrastructure_kg
print(f"Brüt: {avoided_kg / 1000:.2f} tCO2e/yıl | Net: {net_kg / 1000:.2f} tCO2e/yıl")
```

**Beklenen çıktı:** `Brüt: 20.25 tCO2e/yıl | Net: 15.25 tCO2e/yıl`.

Bu yalnızca iklim etkisidir. Su kalitesi, halk sağlığı, tuzluluk, taşınan mesafe, kimyasal kullanımı ve kuraklık sırasında sağlanan güvenilirlik ayrıca değerlendirilir. Emisyon etkeni değişirse sonuç da değişir; tek bir ortalama etken gelecekteki marjinal elektrik üretimini tam temsil etmeyebilir.

**Proje görevi:** Enerji farkını 0,20–0,60 kWh/m³, emisyon etkenini 0,20–0,60 kg/kWh aralığında tarayın. Net yararın sıfırlandığı eşiği bulun; su güvenilirliği ve maliyeti aynı karar matrisinde ayrı ölçütler olarak raporlayın.

**Kaynak:** ISO 14040/14044, yaşam döngüsü değerlendirmesi; Metcalf & Eddy, suyun yeniden kullanımı.
