[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏗️ Çevre Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü
### *Çevre Mühendisliği · Kademe 00 Ders ve Uygulama Modülü*

> *“Sağlam bir yapı yalnızca yükü taşımaz; zamanı, depremi ve doğanın dengesini saygıyla karşılar.” — **Mimar Sinan***

Bu modül, **Çevre Mühendisliği** (İnşaat, Yapı, Altyapı, Harita ve Çevre Mühendisliği) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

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
![Atık su arıtımı](../../../assets/lessons/sewage_treatment.webp)

> **🔎 Kavram Odağı · Atık su arıtımı** — Atık su arıtma, gün geçtikçe hızlı bir şekilde kirlenmekte olan temel yaşam kaynağı olan suyun evsel veya endüstriyel amaçlarla kullanıldıktan sonra arıtılması işidir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/At%C4%B1k_su_ar%C4%B1t%C4%B1m%C4%B1)
>
> *Görsel: A.Savin · FAL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Moscow_Kuryanovo_wastewater_plant_asv2018-08.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **Deprem ve Tasarım Yönetmelikleri:** Yapısal tasarımda TBDY 2018, TS 500, Eurocode 2/3/8 esas alınır.
- **Koordinat ve Datum:** Harita ve altyapı projelerinde ITRF96/TM veya WGS84 datum ve yükseklik sistemi açıkça yazılır.
- **Çevresel Limit Değerler:** Emisyon ve deşarj analizlerinde WHO/AB direktifleri ve ulusal çevre yönetmelikleri referans alınır.
- **Metraj ve Maliyet:** Birim fiyat, keşif ve iş programları standart poz tanımlarına göre hazırlanır.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *Çevre Mühendisliği* bağlamındaki ana problem, yöntem ve katkı belirlenir.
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

---

## 6. Çözümlü Başlangıç Atölyesi: Debi, Konsantrasyon ve Kirlilik Yükü

Bir atıksu tesisinin debisi $Q=10\,000$ m³/gün, giriş KOİ konsantrasyonu $C=400$ mg/L olsun. Su için $1$ mg/L $=1$ g/m³ olduğundan günlük kütle yükü:

$$\dot M=QC=10\,000\times400\ \text{g/gün}=4\,000\ \text{kg/gün}$$

Konsantrasyon tek başına toplam kirliliği söylemez. Aynı 400 mg/L konsantrasyon iki kat debide iki kat kütle yükü oluşturur. Tesis verimi %90 ise çıkış yükü ideal kütle dengesinde 400 kg/gün, uzaklaştırılan yük 3600 kg/gün olur; çıkış konsantrasyonu debi değişmiyorsa 40 mg/L'dir.

| Ölçüm | Anlamı | Tipik hata |
| :--- | :--- | :--- |
| Debi | Birim zamanda geçen hacim | Anlık ölçümü günlük ortalama sanmak |
| Konsantrasyon | Hacim başına madde miktarı | Numune saklama süresini ihmal etmek |
| Yük | Debi × konsantrasyon | mg/L'yi doğrudan kg/gün yazmak |
| Verim | Giriş ve çıkış yükü farkı | Yalnızca iki konsantrasyonu karşılaştırmak |

**Örnekleme notu:** Günlük kompozit numune, tek bir sabah numunesinden daha temsil edici olabilir; ancak numune noktası, karıştırma, saklama sıcaklığı ve analiz süresi belgelenmeden sonuç karşılaştırılmamalıdır.

**Uygulama görevi:** Saatlik 24 debi ve KOİ ölçümünden günlük yükü hesaplayın. Ortalama debi × ortalama konsantrasyon ile saatlik yüklerin toplamı neden farklı olabilir, gösterin.

**Kaynak:** Metcalf & Eddy, *Wastewater Engineering*, debi ve kirlilik yükü; APHA, *Standard Methods for the Examination of Water and Wastewater*.
