[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Astronomi ve Uzay Bilimleri: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Astronomi ve Uzay Bilimleri · Kademe 06 Ders ve Uygulama Modülü*

> *“Uzay görevlerinde ve gözlemevlerinde bir milisaniyelik zaman kayması ya da eksik bir WCS başlık anahtarı, milyar dolarlık veriyi bilimsel olarak anlamsız hâle getirebilir.” — **IAU, CCSDS ve IVOA İlkeleri***

Bu modül, **Astronomi ve Uzay Bilimleri** akademik birikimini gözlemevi operasyonları, uzay görev mühendisliği, uydu telemetrisi, astrofiziksel veri arşivciliği ve uzay durumsal farkındalığı (SSA) sektörlerinde geçerli küresel standartlara (IAU, FITS/IVOA, CCSDS, ECSS, NASA-STD, ISO 24113) ve mesleki sertifikasyonlara dönüştürmek için hazırlanmıştır.

---

## 1. Küresel Standartlar ve Sertifikasyon Matrisi

| Kategori | Standart / Sertifikasyon | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **Astronomik Referans ve Zaman** | **IAU SOFA / ICRS / Barycentric TDB–TT** | IAU / IERS | Gök koordinatları, astrometri, presesyon/nutasyon ve yüksek hassasiyetli zaman ölçekleri. |
| **Astronomik Veri ve Sanal Gözlemevi** | **FITS 4.0 / WCS / IVOA (VOTable, ADQL, TAP)** | IAU / IVOA | Görüntü/spektrum veri formatı, gökyüzü-piksel dönüşümü ve açık arşiv sorgulama. |
| **Uzay İletişimi ve Telemetri** | **CCSDS Blue Books (TM/TC, Space Packet, OEM/CDM)** | CCSDS | Uydu telemetri, komutlama, yörünge efemerisi ve çarpışma uyarı mesajları (CDM). |
| **Uzay Mühendisliği ve Kalite** | **ECSS-E / ECSS-Q / ECSS-M / NASA-STD / AS9100** | ESA / NASA / IAQG | Uzay donanımı, yazılım doğrulama, temiz oda, radyasyon ve görev güvencesi. |
| **Uzay Çöpü ve Sürdürülebilirlik** | **ISO 24113 / IADC Guidelines** | ISO / IADC | Yörünge sonu pasivasyon ve 25 yıl / 5 yıl (FCC güncellemesi) görev sonu azaltma kuralları. |
| **Mesleki Yeterlilik** | **CSci (IOP/RAS) / ASEP (INCOSE) / STK Certified** | RAS / INCOSE / Ansys | Astronom, uzay sistem mühendisi ve yörünge analisti yeterlilik sertifikaları. |

---

## 2. Alan-Özgü Teknik Standartların Derinlemesine İncelenmesi

### 2.1 FITS 4.0, WCS ve CCD Kalibrasyon Standartları
Modern gözlemevlerinde ham CCD/CMOS gözlemleri **FITS (Flexible Image Transport System)** formatında saklanır ve başlık (header) kısmında mutlaka izlenebilir anahtar kelimeler taşır: `DATE-OBS` (UTC ISO-8601), `EXPTIME`, `FILTER`, `OBJCTRA/DEC`, `AIRMASS`, `GAIN`, `RDNOISE`, `EQUINOX` ve **WCS** (`CRPIX1/2`, `CRVAL1/2`, `CDELT` veya `CD` matrisi, `CTYPE = RA---TAN / DEC--TAN`). Fotometrik indirgemede **bias/dark/flat-field** kalibrasyonu yapılmadan ve sinyal-gürültü oranı (SNR) **CCD denklemiyle** hesaplanmadan bilimsel parlaklık (kadir/Jy) raporlanamaz:

$$\text{SNR} = \frac{S_\star \cdot t}{\sqrt{S_\star t + n_{\text{pix}}\left(S_{\text{gök}} t + D t + R^2\right)}}$$

Burada $S_\star$ kaynak elektron akışı ($\text{e}^-/\text{s}$), $S_{\text{gök}}$ piksel başına gökyüzü arka planı, $D$ karanlık akım, $R$ okuma gürültüsü ($\text{e}^-$), $n_{\text{pix}}$ açıklık piksel sayısı ve $t$ poz süresidir.

### 2.2 CCSDS Yörünge/Çarpışma Mesajları (OEM / CDM) ve ISO 24113
Alçak Dünya Yörüngesi'nde (LEO) çalışan uyduların çarpışma analizi için **CCSDS Conjunction Data Message (CDM)** standardı iki cismin en yakın yaklaşma anındaki (TCA) konum/hız kovaryans matrislerini ve çarpışma olasılığını ($P_c$) iletir. **ISO 24113** standardı ise görev sonunda:
- Yakıt tankları ve bataryaların **pasivasyonunu** (patlama ve parçalanmayı önleme),
- LEO uydularının **en geç 25 yıl** içinde (güncel uluslararası düzenlemelerde hedef 5 yıl) atmosfere kontrollü/doğal yeniden girişini,
- GEO uydularının mezarlık yörüngesine (GEO $+ \sim 235\text{--}300\,\text{km}$) çıkarılmasını şart koşar.

### 2.3 ECSS ve Görev Yaşam Döngüsü Doğrulaması
Uzay projelerinde (TUA, ESA, NASA) teknik olgunluk **TRL 1–9** ölçeğiyle, proje aşamaları ise **Faz 0/A/B/C/D/E/F** ve standart gözden geçirme kapılarıyla (*SRR → PDR → CDR → TRR → FRR*) yönetilir. Yazılım ve uçuş elektroniğinde radyasyon etkileri (TID, SEE/SEU) için **ECSS-E-ST-10-12C** referans alınır.

---

## 3. Örnek Sertifikasyon ve Sınav Hazırlık Planı

1. **Astrometri, Zaman ve Gök Mekaniği (%25):** IAU ICRS/J2000, TT/UTC/TDB zaman dönüşümleri, Kepler elemanları, TLE/SGP4.
2. **Gözlem, Fotometri ve Veri Formatları (%25):** CCD indirgeme, SNR bütçesi, FITS 4.0, WCS, IVOA/ADQL (Gaia arşivi).
3. **Uzay Sistemleri ve CCSDS/ECSS (%25):** TM/TC paket yapısı, OEM/CDM, link bütçesi, TRL ve PDR/CDR kapıları.
4. **Uzay Çevre, Güvenlik ve Sürdürülebilirlik (%25):** ISO 24113, radyasyon doz/SEU, karanlık gökyüzü (IDA) ve açık bilim.

---

## 4. Çözümlü Uygulama ve Denetim (Audit) Vakası

**Senaryo:** Bir üniversite gözlemevinin ötegezegen geçiş (transit) gözlem verisi ile eşzamanlı yürütülen bir KüpUydu (CubeSat) görev dosyası ortak kalite denetimine girmiştir. Denetçi iki teknik bulgu incelemiştir:
1. **Fotometri SNR ve FITS Bulgusu:** $t = 60\,\text{s}$ poz süreli gözlemde hedef yıldızdan $S_\star = 120\,\text{e}^-/\text{s}$, gökyüzü arka planından $S_{\text{gök}} = 15\,\text{e}^-/\text{s/piksel}$, karanlık akımdan $D = 0.2\,\text{e}^-/\text{s/piksel}$, okuma gürültüsünden $R = 8\,\text{e}^-/\text{piksel}$ ve $n_{\text{pix}} = 25\,\text{piksel}$ ölçülmüştür. Gözlem ekibi $\Delta F/F \approx 1.0\%$ derinliğinde bir ötegezegen geçişini tek bir pozla $5\sigma$ güvenilirlikte saptadığını iddia etmektedir; ayrıca `FITS` başlığında `TIME-SYS` (UTC vs. BJD_TDB) tanımlanmamıştır.
2. **Uzay Çöpü / CDM Bulgusu:** $550\,\text{km}$ irtifadaki 3U KüpUydu için 18.000 km'de patlayan eski bir roket parçası kaynaklı bir **CCSDS CDM** mesajı gelmiştir; çarpışma olasılığı $P_c = 3.2 \times 10^{-4}$ olarak bildirilmiştir (tipik manevra/uyarı eşiği $10^{-4}$).

**Çözüm ve Düzeltici/Önleyici Faaliyet (CAPA):**
1. **Tek Poz SNR ve Transit Duyarlılığı Kontrolü:**
   - Toplam kaynak sinyali: $S_\star t = 120 \times 60 = 7200\,\text{e}^-$.
   - Gökyüzü ve karanlık akım varyansı: $25 \times (15 \times 60 + 0.2 \times 60) = 25 \times 912 = 22800\,\text{e}^-$.
   - Okuma gürültüsü varyansı: $25 \times 8^2 = 1600\,\text{e}^-$.
   - Toplam gürültü (standart sapma): $\sqrt{7200 + 22800 + 1600} = \sqrt{31600} \approx 177.8\,\text{e}^-$.
   - Tek poz **SNR**: $\frac{7200}{177.8} \approx \mathbf{40.5}$ (bağıl fotometrik hassasiyet $\sigma_F / F \approx 1/40.5 \approx \mathbf{\%2.47}$).
   - Dolayısıyla **%1.0**'lik bir geçiş tek bir 60 s pozla $5\sigma$ değil, yalnızca $0.4\sigma$ civarında algılanabilir! Geçişi $5\sigma$ ile saptamak için yaklaşık $\sigma_{\text{hedef}} = 0.2\%$ gerekir; bu da $(2.47/0.20)^2 \approx 153$ adet pozun yığınlanmasını (binning / faz katlama) veya daha büyük açıklıklı teleskop kullanımını gerektirir.
   - **Zaman Ölçeği Düzeltmesi:** Ötegezegen geçiş zamanlaması (TTV) için Güneş Sistemi ağırlık merkezine indirgenmiş **`BJD_TDB`** dönüşümü `astropy.time` ile hesaplanıp `FITS` başlığına (`TIMESYS = 'TDB'`, `TIMEREF = 'SOLARSYSTEM'`) eklenir; çünkü Dünya'nın yörünge ışık-seyahat süresi $\pm 8.3\,\text{dakika}$ ($\pm 500\,\text{s}$) sistematik hata yaratır!
2. **CDM ve Çarpışma Risk Yönetimi:** $P_c = 3.2 \times 10^{-4} > 10^{-4}$ kırmızı eşiği aştığından, görev ekibi 72 saat boyunca takip radar/optik gözlemlerini (18th SDS / EU SST) izleyerek kovaryans elipsoidinin küçülmesini kontrol eder; KüpUydu itki sistemi yoksa diferansiyel sürükleme (drag modulation — güneş panellerini rüzgâra dik/paralel döndürme) planını devreye alır ve tüm kayıtları **CCSDS CDM** standardında arşivler.

---

## 5. Profesyonel Portfolyo Kontrol Listesi

- [ ] **Standart FITS/WCS İndirgeme Hattı:** Bias/Dark/Flat + Astrometry.net/WCS + `astropy` SNR raporu.
- [ ] **IVOA / Gaia ADQL Sorgu Defteri:** Renk-parlaklık diyagramı (CMD) ve astrometrik paralaks hata süzmesi.
- [ ] **Yörünge ve CCSDS Analiz Örneği:** TLE/SGP4 yayılımı, yer izi haritası ve ISO 24113 görev sonu ömür hesabı.
- [ ] **Görev Ön Tasarım Özeti (mini-PDR):** Kütle, güç ve RF link bütçesi tablosu (Eb/N0 marjı).

---

## 6. Astronomi ve Uzay Bilimleri Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | Gözlemevi Operatörü / Uydu Operasyon Analisti | Veri kalibrasyonu, FITS arşivleme, telemetri (TM/TC) takibi. |
| **Kıdemli (L5)** | Senior Astrophysicist / Orbit Analyst / Mission Engineer | Enstrümantasyon, boru hattı geliştirme, çarpışma kaçınma ve görev tasarımı. |
| **Kurmay (L6)** | Mission Systems Architect / Principal Data Scientist | PDR/CDR kapı liderliği, büyük gökyüzü tarama projeleri, SSA stratejisi. |
| **Üst Düzey (L7+)** | Baş Araştırmacı / Profesör / Gözlemevi Müdürü | Uzay teleskobu konsorsiyumları ve ulusal uzay programı liderliği. |

---

## 7. Öz-Değerlendirme ve Sertifikasyon Sınav Soruları

1. Yüksek hassasiyetli pulsar zamanlaması ve ötegezegen geçiş analizlerinde `UTC` yerine neden `BJD_TDB` zaman ölçeği kullanılır? Dünya'nın yörünge hareketinin ve artık saniyelerin (leap seconds) etkisini açıklayınız.
2. CCD fotometrisinde gözlem **gökyüzü-sınırlı (sky-limited)** rejimde mi yoksa **okuma-gürültüsü sınırlı (read-noise limited)** rejimde mi yapıldığını hangi terimleri karşılaştırarak belirlersiniz?
3. **CCSDS CDM** mesajında yalnızca merkezler arası uzaklık (miss distance) yerine *kovaryans matrisi* ve *çarpışma olasılığı* ($P_c$) verilmesinin neden zorunlu olduğunu açıklayınız.
4. `ISO 24113` kapsamında alçak Dünya yörüngesinde (LEO) görevini tamamlamış bir uydunun neden uzayda *pasive* edilmesi gerekir?
5. Bir uzay enstrümanının **PDR (Ön Tasarım Gözden Geçirmesi)** ile **CDR (Kritik Tasarım Gözden Geçirmesi)** aşamaları arasındaki olgunluk farkını ECSS/NASA standartları çerçevesinde açıklayınız.

---

## 8. Kaynakça

- Pence, W. D., Chiappetti, L., Page, C. G., Shaw, R. A., & Stobie, E. (2010). Definition of the Flexible Image Transport System (FITS), version 3.0 (ve FITS 4.0 Standard Document, IAU FWG). *Astronomy & Astrophysics*, 524, A42.
- IAU (2021). *SOFA (Standards of Fundamental Astronomy) Documentation*. International Astronomical Union.
- CCSDS (2013–2023). *Conjunction Data Message (CDM) Recommended Standard (CCSDS 508.0-B-1)* & *Orbit Data Messages (ODM)*.
- ISO (2023). *ISO 24113:2023 — Space systems — Space debris mitigation requirements*.
- ECSS (2017–2022). *ECSS-E-ST-10C Space Engineering — System Engineering General Requirements* & *ECSS-Q-ST-10C Product Assurance*.
- Howell, S. B. (2006). *Handbook of CCD Astronomy* (2nd ed.). Cambridge University Press.
