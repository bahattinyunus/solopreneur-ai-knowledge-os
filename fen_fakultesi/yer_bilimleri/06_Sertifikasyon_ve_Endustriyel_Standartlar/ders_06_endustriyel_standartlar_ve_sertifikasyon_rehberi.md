[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Yer Bilimleri: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Yer Bilimleri · Kademe 06 Ders ve Uygulama Modülü*

> *“Atmosfer, okyanus, kriyosfer ve katı yer birbiriyle kenetli tek bir sistemdir; standartlaştırılmış küresel gözlem olmadan iklim ve afet tahmini yapılamaz.” — **WMO ve IUGG Yer Sistemi İlkeleri***

Bu modül, **Yer Bilimleri** akademik birikimini meteoroloji, iklim modelleme, sismoloji/afet riski, uzaktan algılama, coğrafi bilgi sistemleri (CBS) ve oşinografi sektörlerinde geçerli küresel standartlara (WMO, IUGG/IUGS, OGC, ISO 19115/19157, IPCC, FDSN/MiniSEED) ve mesleki sertifikasyonlara dönüştürmek için hazırlanmıştır.

---

## 1. Küresel Standartlar ve Sertifikasyon Matrisi

| Kategori | Standart / Sertifikasyon | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **Atmosfer ve İklim Gözlemleri** | **WMO-No. 8 (CIMO Guide) / CF Conventions** | WMO / CF | Meteorolojik sensör kalibrasyonu, ölçüm yüksekliği ve NetCDF iklim verisi standardı. |
| **Sismolojik Veri ve Ağlar** | **FDSN / SEED / MiniSEED / StationXML / QuakeML** | FDSN / IUGG | Deprem dalga formu, istasyon tepki fonksiyonu ve katalog değişim standartları. |
| **Coğrafi Veri ve Meta-veri** | **ISO 19115 / ISO 19157 / OGC WMS-WFS-WCS / GeoTIFF** | ISO / OGC | CBS veri kalitesi, uzaktan algılama arşivleme ve birlikte çalışabilirlik (INSPIRE). |
| **İklim Riski ve Sera Gazı** | **IPCC Guidelines / ISO 14064 / TCFD** | IPCC / ISO | Ulusal/kurumsal karbon envanteri, iklim senaryosu (CMIP6 / SSP) raporlaması. |
| **Afet Risk Azaltma** | **Sendai Framework / ISO 22301 / Eurocode 8** | UNDRR / ISO / CEN | Sismik tehlike haritalama, erken uyarı sistemleri ve yapısal dayanım girdileri. |
| **Mesleki Sertifikasyon** | **GISP / EurGeol / Certified Consulting Meteorologist** | GISCI / EFG / AMS | Uluslararası CBS, jeobilim ve meteoroloji danışmanlığı yeterlilikleri. |

---

## 2. Alan-Özgü Teknik Standartların Derinlemesine İncelenmesi

### 2.1 NetCDF-CF Standartları ve CMIP6 İklim Verileri
İklim modelleri (CMIP6) ve uydu/rean analiz ürünleri (ERA5) **NetCDF4** formatında ve **CF (Climate and Forecast) Conventions** üst verileriyle paylaşılır. Her değişkenin `standard_name`, `units` (UDUNITS uyumlu, ör. `K`, `kg m-2 s-1`), `_FillValue`, `calendar` (`gregorian`, `noleap`, `360_day`) ve koordinat referans sistemi açıkça tanımlanmalıdır. Aksi hâlde küresel model çıktıları farklı kütüphanelerde (`xarray`, `iris`, `CDO`) yanlış zaman ekseni veya birimle okunur.

### 2.2 Sismolojik Veri Kalitesi ve FDSN / StationXML
Ulusal ve uluslararası deprem gözlem ağları (AFAD, KOERI, USGS, GEOFON), ivmeölçer ve geniş bantlı hızölçer kayıtlarını **MiniSEED** formatında yayınlar. Ham sayısal sayımların (counts) gerçek yer hareketine ($\text{m/s}$ veya $\text{m/s}^2$) dönüştürülmesi için kutup-sıfır (poles-and-zeros) ve kazanç bilgilerini barındıran **StationXML** tepki dosyası ile dekonvolüsyon yapılması zorunludur. İstasyon gürültü performansı **Peterson Yeni Yüksek/Düşük Gürültü Modelleri (NHNM/NLNM)** spektrumlarıyla karşılaştırılır.

### 2.3 ISO 19157 Coğrafi Veri Kalitesi ve Uzaktan Algılama Doğrulaması
Uydu görüntülerinden (Sentinel-1/2, Landsat-9) üretilen arazi örtüsü, sel baskını veya heyelan duyarlılık haritaları altı ISO 19157 kalite elementi üzerinden değerlendirilir: *Tamlık (Completeness), Mantıksal Tutarlılık, Konumsal Doğruluk (RMSE), Zamansal Kalite, Tematik Doğruluk (Hata Matrisi / Kappa / F1) ve Kullanılabilirlik*.

---

## 3. Örnek Sertifikasyon ve Sınav Hazırlık Planı

1. **Yer Sistemi Dinamiği (%25):** Plaka tektoniği, atmosferik sirkülasyon, hidrolojik döngü, karbon çevrimi ve radyatif zorlama.
2. **Gözlem, Sensör ve Veri Formatları (%25):** WMO-No. 8 yer seçimi, MiniSEED/StationXML, NetCDF-CF ve Cloud Optimized GeoTIFF (COG).
3. **Uzaktan Algılama ve CBS Standartları (%25):** SAR/InSAR, optik indisler (NDVI, NDWI), ISO 19115/19157, EPSG projeksiyonları.
4. **Risk, İklim Raporlaması ve Etik (%25):** CMIP6 SSP senaryoları, ISO 14064, sismik tehlike (PSHA) ve FAIR açık veri.

---

## 4. Çözümlü Uygulama ve Denetim (Audit) Vakası

**Senaryo:** Bir kıyı havzasında yürütülen **taşkın ve heyelan erken uyarı projesi** teknik denetimden geçmektedir. Denetimde üç veri ve standart ihlali belirlenmiştir:
1. İstasyon verisi meteoroloji standardı olmadan, ağaçların ve 12 m yüksekliğinde bir binanın 8 m yanına kurulmuş bir rüzgâr ölçer (anemometre) ve yağışölçer ile toplanmaktadır.
2. Sentinel-2 görüntüsüyle üretilen 50 kontrol noktalı (referans saha) arazi örtüsü/su sınıflandırmasında aşağıdaki doğruluk matrisi (confusion matrix) raporlanmıştır ve ekip "doğruluk %92" iddiasında bulunmuştur:
   - Gerçek `Su` (20 nokta): 14 doğru `Su`, 6 yanlış `Kara`.
   - Gerçek `Kara` (30 nokta): 2 yanlış `Su`, 28 doğru `Kara`.
3. Sunulan GeoTIFF taşkın haritasında `EPSG` koordinat referans kodu eksiktir ve zamansal meta-veri (`ISO 19115`) girilmemiştir.

**Çözüm ve Düzeltici/Önleyici Faaliyet (CAPA):**
1. **WMO-No. 8 Yerleşim Uygunsuzluğu (Majör):** WMO standartlarına göre rüzgâr hızı ölçümü açık alanda yerden **$10\,\text{m}$** yükseklikte ve çevredeki herhangi bir engelden en az engel yüksekliğinin **10 katı** ($10 \times 12 = 120\,\text{m}$) mesafede yapılmalıdır. Mevcut 8 m mesafe şiddetli türbülans ve rüzgâr gölgesi yarattığından istasyon Sınıf 5 (güvenilmez) kabul edilir; ya yeniden konumlandırılır ya da veriler *kalite bayrağı (QC flag)* ile resmi uyarı modelinden ayrılır.
2. **ISO 19157 Tematik Doğruluk Denetimi:** Doğruluk matrisi yeniden hesaplanır:
   - Toplam doğru = $14 + 28 = 42$, toplam örnek $N = 50$.
   - **Genel Doğruluk (Overall Accuracy):** $42 / 50 = \%84.0$ (raporlanan %92 iddiası yanlıştır!).
   - **`Su` sınıfı Üretici Doğruluğu (Recall):** $14 / 20 = \%70.0$ (taşkın alanlarının %30'u kaçırılmıştır — kritik ihmal hatası!).
   - **`Su` sınıfı Kullanıcı Doğruluğu (Precision):** $14 / (14 + 2) = 14 / 16 = \%87.5$.
   - **`Su` sınıfı F1-skoru:** $2 \times \frac{0.700 \times 0.875}{0.700 + 0.875} \approx 0.778$.
   - Sonuç olarak model taşkın uyarısında doğrudan kullanılamaz; SAR (Sentinel-1) verisiyle bulut/gölge düzeltmesi eklenip yeniden eğitilir.
3. **Meta-veri Düzeltmesi:** `GDAL`/`rasterio` ile `EPSG:32635` (ör. WGS84 / UTM zone 35N) atanır ve ISO 19115 XML dosyasına veri kaynağı, üretim tarihi, piksel çözünürlüğü ve belirsizlik bilgisi işlenir.

---

## 5. Profesyonel Portfolyo Kontrol Listesi

- [ ] **CF Uyumlu NetCDF İklim Analizi:** `xarray` + CF-checker doğrulamalı bölgesel sıcaklık/yağış eğilimi defteri.
- [ ] **Sismoloji İş Akışı (`ObsPy`):** StationXML tepki kaldırma, filtreleme ve PPSD (gürültü spektrumu) raporu.
- [ ] **ISO 19157 Uzaktan Algılama Doğrulama Raporu:** Konumsal RMSE, hata matrisi, F1-skoru ve COG çıktısı.
- [ ] **ISO 14064 / İklim Riski Özet Notu:** Emisyon veya tehlike-maruziyet-kırılganlık çerçevesinde değerlendirme.

---

## 6. Yer Bilimleri Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | CBS / Uzaktan Algılama / Gözlem Ağı Uzmanı | İstasyon işletimi, uydu ön işleme, temel haritalama ve QC bayraklama. |
| **Kıdemli (L5)** | Senior Earth Scientist / Climate Analyst / Seismologist | İklim senaryo modelleme, PSHA, InSAR deformasyon analizi. |
| **Kurmay (L6)** | Principal Scientist / Afet Risk Lideri | Ulusal erken uyarı sistemleri, büyük altyapı iklim dirençliliği stratejisi. |
| **Üst Düzey (L7+)** | Baş Araştırmacı / Profesör / IPCC Yazarı | Küresel yer sistemi modellemesi ve uluslararası bilim politikası liderliği. |

---

## 7. Öz-Değerlendirme ve Sertifikasyon Sınav Soruları

1. NetCDF dosyalarında `CF Conventions` kullanılmadan yalnızca ham dizi olarak saklanan küresel iklim verilerinin yeniden kullanım sırasında hangi kritik hatalara yol açabileceğini açıklayınız.
2. Sismoloji istasyonlarında *StationXML* tepki dosyasının olmadan yalnızca ham *MiniSEED* sayımlarından gerçek deprem büyüklüğü ($M_w$) neden hesaplanamaz?
3. Uydu tabanlı taşkın haritalamasında yüksek *genel doğruluk* (ör. %95) elde edilirken *su sınıfı recall* değerinin düşük (%60) olması sınıf dengesizliği (class imbalance) açısından ne ifade eder?
4. WMO-No. 8 standardında yağışölçerlerde rüzgâr siperinin (wind shield) ve yer seviyesinden standart yüksekliğin ölçüm hatasını (undercatch) azaltmadaki rolünü açıklayınız.
5. ISO 14064 kapsamında Kapsam 1, Kapsam 2 ve Kapsam 3 sera gazı emisyonlarını örneklerle ayırt ediniz.

---

## 8. Kaynakça

- WMO (2023). *Guide to Instruments and Methods of Observation (WMO-No. 8)*. World Meteorological Organization.
- ISO (2013/2014). *ISO 19115-1: Geographic information — Metadata* & *ISO 19157: Data quality*.
- Eaton, B., Gregory, J., Drach, B., et al. (2022). *NetCDF Climate and Forecast (CF) Metadata Conventions*.
- FDSN (2020). *SEED Reference Manual & FDSN StationXML Specification*. International Federation of Digital Seismograph Networks.
- IPCC (2021). *AR6 Climate Change 2021: The Physical Science Basis*. Cambridge University Press.
- UNDRR (2015). *Sendai Framework for Disaster Risk Reduction 2015–2030*.
