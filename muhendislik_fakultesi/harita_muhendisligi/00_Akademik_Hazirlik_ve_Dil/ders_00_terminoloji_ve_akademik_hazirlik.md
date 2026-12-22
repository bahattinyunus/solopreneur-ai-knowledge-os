[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏗️ Harita Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü
### *Harita Mühendisliği · Kademe 00 Ders ve Uygulama Modülü*

> *“Sağlam bir yapı yalnızca yükü taşımaz; zamanı, depremi ve doğanın dengesini saygıyla karşılar.” — **Mimar Sinan***

Bu modül, **Harita Mühendisliği** (İnşaat, Yapı, Altyapı, Harita ve Çevre Mühendisliği) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

---

## 1. Çekirdek TR / EN Terminoloji Sözlüğü

| Türkçe Terim | İngilizce Karşılık | Teknik ve Kavramsal Tanım |
| :--- | :--- | :--- |
| **Süneklik** | Ductility | Yapı elemanının taşıma gücünü kaybetmeden plastik şekil değiştirme yeteneği. |
| **Zemin Sıvılaşması** | Liquefaction | Deprem sırasında suya doygun gevşek kumların kayma direncini yitirmesi. |
| **BIM** | Building Information Modeling | Yapının geometri, maliyet, takvim ve işletme verilerini bütünleştiren dijital model. |
| **GNSS / RTK** | Real-Time Kinematic | Santimetre düzeyinde anlık uydu konumlandırma tekniği. |
| **BOİ / KOİ** | BOD / COD | Su ve atıksuda organik kirlilik yükünü ölçen biyokimyasal/kimyasal oksijen ihtiyacı. |
| **Hidrolik İletkenlik** | Hydraulic Conductivity | Zemin veya kaya ortamının suyu iletme yeteneği (m/s). |
| **Spektral İvme** | Spectral Acceleration | Belirli periyot ve sönümdeki yapıların maruz kaldığı tasarım deprem ivmesi. |
| **Taşıma Gücü** | Bearing Capacity | Zeminin kesme kırılması yaşamadan taşıyabileceği maksimum temel basıncı. |
| **CBS / GIS** | Geographic Information Systems | Mekansal verilerin depolanması, analizi ve haritalandırılması platformu. |
| **Yaşam Döngüsü Değerlendirmesi** | LCA | Bir yapının hammaddeden yıkıma toplam çevresel etkisinin nicel hesabı. |
| **Kararlı Akım** | Steady Flow | Zamanla hız ve debi özelliklerinin sabit kaldığı hidrolik rejim. |
| **Kentsel Isı Adası** | Urban Heat Island | Yapılı çevrenin doğal çevreye göre daha yüksek sıcaklık göstermesi. |

<!-- uaos:gorsel -->
![Yerölçüm](../../../assets/lessons/surveying.webp)

> **🔎 Kavram Odağı · Yerölçüm** — Yerölçüm, yeryüzünün büyüklüğü, biçimi, yerçekim alanları ve üzerindeki değişmez noktaları konu alan bilim dalıdır. Uygulamada en yaygın kullanımı, yeryüzü üzerinde varsayilan noktalar ağı ve yükseklikler aracılığı ile nesnelerin yerlerinin saptanmasıdır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Yer%C3%B6l%C3%A7%C3%BCm)
>
> *Görsel: Bureau of Land Management Derivative Work by TBP25 (Cropped) · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:-BLMcareers_(21678771368)_crop.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **Deprem ve Tasarım Yönetmelikleri:** Yapısal tasarımda TBDY 2018, TS 500, Eurocode 2/3/8 esas alınır.
- **Koordinat ve Datum:** Harita ve altyapı projelerinde ITRF96/TM veya WGS84 datum ve yükseklik sistemi açıkça yazılır.
- **Çevresel Limit Değerler:** Emisyon ve deşarj analizlerinde WHO/AB direktifleri ve ulusal çevre yönetmelikleri referans alınır.
- **Metraj ve Maliyet:** Birim fiyat, keşif ve iş programları standart poz tanımlarına göre hazırlanır.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *Harita Mühendisliği* bağlamındaki ana problem, yöntem ve katkı belirlenir.
2. **İkinci Geçiş (30–60 dk — Yapısal Kavrama):** Şekiller, tablolar, diyagramlar ve temel bulgular dikkatle incelenir; ana argümanların ispat veya veri zinciri kenar notlarıyla özetlenir.
3. **Üçüncü Geçiş (2–4 saat — Eleştirel Yeniden İnşa):** Varsayımlar, sınırlılıklar ve örneklem/sınır koşulları sorgulanır; bulgu küçük bir özet, hesap veya vaka üzerinde yeniden test edilir.

---

## 4. Kademe 00 Önkoşul ve Ortam Hazırlık Kontrol Listesi

- [ ] **Matematik ve Fizik:** Kalkülüs, lineer cebir, vektör statiği ve temel hidrostatik.
- [ ] **CAD ve Harita Okuma:** Plan/kesit çizimi, ölçek ve koordinat okuma becerisi.
- [ ] **Malzeme ve Ölçüm Temeli:** Temel deney raporlama ve istatistiksel hata analizi.
- [ ] **Yönetmelik Okuryazarlığı:** Standart ve teknik şartname yapılarını takip edebilme.

---

## 5. Kademe 00 Başlangıç Araç Seti

- **CBS & Uzaktan Algılama:** `QGIS`, `GDAL`, `PostGIS`, `GRASS GIS`, `SNAP (ESA)`
- **Yapı & Hidrolik:** `OpenSees`, `HEC-RAS`, `EPANET`, `SWMM`, `SAP2000/ETABS`
- **BIM & CAD:** `BlenderBIM/IfcOpenShell`, `FreeCAD`, `Revit`, `Civil 3D`
