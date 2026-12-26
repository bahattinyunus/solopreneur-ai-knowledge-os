[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Jeoloji: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Jeoloji · Kademe 06 Ders ve Uygulama Modülü*

> *“Yer kabuğu, yalnızca jeolojik zamanın kayıt defteri değil; mühendislik güvenliğinin ve kaynak sürdürülebilirliğinin temelidir.” — **Modern Mühendislik Jeolojisi ve IUGS İlkeleri***

Bu modül, **Jeoloji** lisans ve lisansüstü birikimini madencilik, petrol/doğalgaz, jeotermal, mühendislik jeolojisi, hidrojeoloji ve laboratuvar jeokimyası sektörlerinde geçerli uluslararası standartlara (IUGS, JORC/NI 43-101/UMREK, ISO/IEC 17025, Eurocode 7, ASTM/ISRM) ve mesleki sertifikasyonlara dönüştürmek için hazırlanmıştır.

---

## 1. Küresel Standartlar ve Sertifikasyon Matrisi

| Kategori | Standart / Sertifikasyon | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **Kronostratigrafi ve Adlandırma** | **IUGS Uluslararası Kronostratigrafik Çizelge / ICS** | IUGS / ICS | Jeolojik zaman birimleri, GSSP (Altın Çivi) ve kayaç sınıflama standartları. |
| **Maden Kaynak / Rezerv Raporlama** | **JORC Code / NI 43-101 / UMREK / PERC** | JORC / CIM / UMREK | Halka açık maden raporlamasında yetkin kişi (CP/QP), şeffaflık ve QA/QC zorunluluğu. |
| **Kaya Mekaniği ve Zemin Deneyleri** | **ISRM Suggested Methods / ASTM / TS EN ISO 14688** | ISRM / ASTM / ISO | Tek eksenli basınç (UCS), üç eksenli deney, RQD, RMR ve zemin tanımlama standartları. |
| **Jeoteknik Tasarım** | **Eurocode 7 (EN 1997)** | CEN | Temel, şev, tünel ve istinat yapılarında jeoteknik risk ve kısmi güvenlik katsayıları. |
| **Jeokimya Laboratuvar Akreditasyonu** | **ISO/IEC 17025:2017** | ISO / IEC / TÜRKAK | XRF, ICP-MS, ICP-OES, ateş analizi (fire assay) doğruluk, tekrarlanabilirlik ve CRMs. |
| **Mesleki Yetkinlik ve Lisans** | **P.Geo / EurGeol / CGeol / UMREK Yetkin Kişi** | EFG / GSL / UMREK | Uluslararası yasal imza yetkisi veren profesyonel jeolog unvanları. |

---

## 2. Alan-Özgü Teknik Standartların Derinlemesine İncelenmesi

### 2.1 UMREK / JORC / NI 43-101 ve Jeokimyasal QA/QC Protokolü
Maden arama ve kaynak kestiriminde sondaj karot örneklerinin finansal ve bilimsel güvenilirliği **QA/QC (Kalite Güvence / Kalite Kontrol)** protokolüne dayanır. Standart bir sevkiyatta (ör. her 20–25 numunede bir) en az üç kontrol numunesi kör olarak laboratuvara eklenir:
- **Sertifikalı Referans Malzeme (CRM / Standart):** Doğruluğu (accuracy / bias) izler. Genellikle kabul sınırı sertifikalı ortalama $\pm 2\sigma$ uyarı, $\pm 3\sigma$ ret (hata/tekrar analiz) şeklindedir.
- **Şahit Numune (Blank):** Numune hazırlama ve analiz aşamasındaki kontaminasyonu (özellikle kırma-öğütme sonrası yüksek tenör taşınmasını) tespit eder; kabul eşiği genelde tespit limitinin $5\text{--}10$ katının altında olmalıdır.
- **İkiz Numune (Duplicate — Saha, Kaba/Pulverize):** Numuneleme ve analitik hassasiyeti (precision) ölçer (RPD / HARD grafikleri).

### 2.2 Karot Loglama, RQD ve Kaya Kütlesi Sınıflaması
Mühendislik jeolojisi ve maden aramada sondaj karotlarının yönlendirilmiş loglaması **ISRM** önerilerine göre yapılır. Kaya kalite göstergesi (RQD — Deere, 1964) $10\,\text{cm}$ ve daha uzun sağlam karot parçalarının toplam ilerlemeye oranıdır:

$$\text{RQD} (\%) = \frac{\sum L_{i \ge 10\,\text{cm}}}{L_{\text{toplam}}} \times 100$$

Bu değer, RMR (Bieniawski) ve Q-sistemi (Barton) tahkimat tasarımları için doğrudan girdi oluşturur.

### 2.3 Ulusal ve Uluslararası Jeoloji Haritalama / CBS Standartları
Jeolojik haritalarda **FGDC Digital Cartographic Standard**, **GeoSciML** (OGC/IUGS) ve **EPSG koordinat referans sistemleri** (ör. UTM / ITRF96) kullanılır. Stratigrafik kontaklar, fay tipleri ve eğim/doğrultu sembolleri standart renk skalaları (IUGS/USGS) ile üretilir.

---

## 3. Örnek Sertifikasyon ve Sınav Hazırlık Planı

1. **Mineraloji, Petroloji ve Stratigrafi (%25):** IUGS magmatik/metamorfik sınıflama (QAPF), kronostratigrafi ve faz diyagramları.
2. **Yapısal Jeoloji ve Haritalama (%25):** Stereonet analizleri, fay/kıvrım kinematiği, kesit çizimi ve CBS/GeoSciML.
3. **Jeokimya ve QA/QC Standartları (%25):** ICP-MS/XRF kalibrasyonu, CRM kontrol kartları, UMREK/JORC kaynak sınıfları (Mümkün/Belirlenmiş/Ölçülmüş).
4. **Mühendislik Jeolojisi ve Hidrojeoloji (%25):** RQD/RMR/Q-sistemi, Eurocode 7, Darcy yasası, akifer testleri ve saha güvenliği.

---

## 4. Çözümlü Uygulama ve Denetim (Audit) Vakası

**Senaryo:** Bir altın-bakır porfiri arama sahasında **UMREK / JORC** uyumlu kaynak tahmini öncesi bağımsız Yetkin Kişi (CP) denetimi yapılmaktadır. Laboratuvardan dönen 500 numunelik altın ateş analizi (fire assay) partisinde şu QA/QC verileri bulunmuştur:
- Eklenen **CRM-Au1** standardının sertifikalı değeri $\mu = 1.50\,\text{g/t}$, standart sapması $\sigma = 0.06\,\text{g/t}$'dir. Partideki ardışık iki CRM ölçümü $1.74\,\text{g/t}$ ve $1.71\,\text{g/t}$ çıkmıştır.
- Yüksek tenörlü bir numunenin ($8.20\,\text{g/t}$) hemen ardından konulan kuvars **blank** numunesinde $0.18\,\text{g/t}$ altın ölçülmüştür (yöntemin alt tespit limiti $\text{LDL} = 0.005\,\text{g/t}$).
- Bir $2.0\,\text{m}$ karot ilerlemesinde sağlam karot parça uzunlukları: `42, 31, 8, 15, 7, 11, 24, 6, 9, 19 cm` olarak ölçülmüştür.

**Çözüm ve Düzeltici/Önleyici Faaliyet (CAPA):**
1. **CRM Kontrolü ($Z$-skoru):**
   - $z_1 = \frac{1.74 - 1.50}{0.06} = +4.00\sigma > +3\sigma$ (**FAIL**)
   - $z_2 = \frac{1.71 - 1.50}{0.06} = +3.50\sigma > +3\sigma$ (**FAIL**)
   - Ardışık iki yüksek yönlü sapma sistematik pozitif önyargıya (bias — ör. tartım, kupelasyon kaybı düzeltmesi veya kalibrasyon hatası) işaret eder. Tüm parti reddedilir ve yeniden analiz edilir.
2. **Blank Kontaminasyon Kontrolü:** Kabul edilebilir üst eşik genellikle $10 \times \text{LDL} = 0.05\,\text{g/t}$ iken $0.18\,\text{g/t}$ ($36 \times \text{LDL}$) ölçülmüştür. Bu durum kırıcı/öğütücü ekipmanında yüksek tenörlü numuneden çapraz bulaşma (carry-over) olduğunu kanıtlar; yüksek tenörlü zonlardan sonra zorunlu kuvars yıkama (barren flush) protokolü eklenir.
3. **RQD Doğrulaması:** $L_i \ge 10\,\text{cm}$ olan parçalar: $42 + 31 + 15 + 11 + 24 + 19 = 142\,\text{cm}$. Toplam ilerleme $L_{\text{toplam}} = 200\,\text{cm}$ olduğundan:

$$\text{RQD} = \frac{142}{200} \times 100 = \%71$$

(Deere sınıflamasına göre *Orta/İyi* sınırında kaya kalitesi: %50–75 *Orta*, %75–90 *İyi*.) Kırılmalar mekanik sondaj kaynaklıysa hesaptan dışlanmalı ve log formunda belirtilmelidir.

---

## 5. Profesyonel Portfolyo Kontrol Listesi

- [ ] **Standart Jeoloji Haritası ve Kesit Paketi:** QGIS/ArcGIS tabanlı, GeoSciML uyumlu, EPSG koordinatlı harita.
- [ ] **QA/QC Kontrol Raporu:** Python/R ile üretilmiş CRM Shewhart kontrol kartları, blank grafiği ve ikiz numune RPD analizi.
- [ ] **Karot Loglama ve RMR/Q Çalışma Sayfası:** Fotoğraflı karot logu, RQD ve kinematik stereonet şev analizi.
- [ ] **UMREK/JORC Tablo 1 Özeti:** Örnekleme teknikleri, sondaj kurtarma oranı ve veri doğrulama bölümü.

---

## 6. Jeoloji Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | Saha Jeoloğu / Karot Loglama / Laboratuvar Jeoloğu | Haritalama, karot loglama, numuneleme ve temel CBS/QA-QC girişi. |
| **Kıdemli (L5)** | Senior Exploration / Engineering Geologist | Sondaj programı tasarımı, kaynak modelleme, jeoteknik raporlama. |
| **Kurmay (L6)** | Yetkin Kişi (CP/QP) / Chief Geologist | UMREK/JORC imzalı raporlama, büyük yatırım kararları, risk denetimi. |
| **Üst Düzey (L7+)** | Teknik Direktör / Baş Araştırmacı / Profesör | Bölgesel tektonik/metalojenik modeller, ulusal yer bilimleri liderliği. |

---

## 7. Öz-Değerlendirme ve Sertifikasyon Sınav Soruları

1. UMREK/JORC kodlarında *Mümkün (Inferred)*, *Belirlenmiş (Indicated)* ve *Ölçülmüş (Measured)* kaynak sınıfları hangi jeolojik güven ve sondaj sıklığı kriterlerine göre ayrılır? Hangileri doğrudan *Rezerv*e dönüştürülebilir?
2. Bir laboratuvarda CRM kontrol numunesi $\pm 3\sigma$ sınırları içinde kalmasına rağmen 10 ardışık ölçümün tamamının ortalamanın üzerinde çıkması hangi kalite sorununa işaret eder?
3. RQD ölçümünde doğal eklem kırıkları ile sondaj/taşıma sırasında oluşan taze mekanik kırıklar arasındaki fark nasıl ayırt edilir ve karot kurtarma oranının (TCR) düşük olması RQD yorumunu nasıl etkiler?
4. Magmatik kayaçların IUGS QAPF diyagramında sınıflandırılabilmesi için neden toplam mafik mineral oranının ($M$) %90'dan küçük olması gerekir?
5. Eurocode 7 kapsamında tasarım yaklaşımı 1, 2 ve 3 arasındaki temel fark kısmi güvenlik katsayılarının hangi terimlere (etkiler, zemin direnci, malzeme parametreleri) uygulanmasında yatar?

---

## 8. Kaynakça

- JORC (2012). *Australasian Code for Reporting of Exploration Results, Mineral Resources and Ore Reserves (The JORC Code)*.
- UMREK (2018). *Ulusal Maden Kaynak ve Rezerv Raporlama Kodu*. Ulusal Maden Kaynak ve Rezerv Raporlama Komisyonu.
- Cohen, K. M., Finney, S. C., Gibbard, P. L., & Fan, J.-X. (2013; günc. 2023). The ICS International Chronostratigraphic Chart. *Episodes*, 36, 199–204.
- ISO/IEC (2017). *ISO/IEC 17025:2017 — General requirements for the competence of testing and calibration laboratories*.
- Ulusay, R., & Hudson, J. A. (Eds.). (2007). *The Complete ISRM Suggested Methods for Rock Characterization, Testing and Monitoring: 1974–2006*. ISRM.
- EN 1997-1 (2004). *Eurocode 7: Geotechnical Design — Part 1: General Rules*. CEN.
