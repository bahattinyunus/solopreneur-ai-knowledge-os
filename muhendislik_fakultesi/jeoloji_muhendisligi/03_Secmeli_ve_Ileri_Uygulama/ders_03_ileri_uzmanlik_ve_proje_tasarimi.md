[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Jeoloji Mühendisliği: İleri Uzmanlık ve Proje Tasarımı
### *Jeoloji Mühendisliği · Kademe 03 Ders ve Uygulama Modülü*

> *“Sağlam bir yapı yalnızca yükü taşımaz; zamanı, depremi ve doğanın dengesini saygıyla karşılar.” — **Mimar Sinan***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Jeoloji Mühendisliği** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Yapı ve Deprem Mühendisliği** | Sismik yalıtım, performans esaslı tasarım ve güçlendirme | Doğrusal olmayan itme analizi raporu |
| **Geoteknik ve Altyapı** | Derin kazılar, tüneller, barajlar ve zemin iyileştirme | Sonlu elemanlar iksa tasarımı |
| **Geomatik, CBS ve Uzaktan Algılama** | LiDAR, uydu fotogrametrisi ve afet risk haritalama | Otomatik CBS risk portalı |
| **Su ve Çevre Teknolojileri** | Döngüsel su ekonomisi, katı atık, hava kalitesi ve arıtma | Entegre havza/arıtma modeli |

<!-- uaos:gorsel -->
![Heyelan](../../../assets/lessons/landslide.webp)

> **🔎 Kavram Odağı · Heyelan** — Heyelan ya da toprak kayması, zemini kaya veya yapay dolgu malzemesinden oluşan bir yamacın yer çekimi, eğim, su ve benzeri diğer kuvvetlerin etkisiyle aşağı ve dışa doğru hareketidir. Kayalardan, döküntü örtüsünden veya topraktan oluşmuş kütlelerin, çekimin etkisi altında yerlerinden koparak yer değiştirmesine heyelan denir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Heyelan)
>
> *Görsel: Galeria del Ministerio de Defensa del Perú · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Landslide_in_Cusco,_Peru_-_2018.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Jeoloji Mühendisliği** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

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
