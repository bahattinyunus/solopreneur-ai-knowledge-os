[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 İstatistik: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *İstatistik · Kademe 06 Ders ve Uygulama Modülü*

> *“Veri birikimi ancak doğru belirsizlik ölçümü ve denetlenebilir yöntem disiplini ile güvenilir karara dönüşür.” — **C. R. Rao ve Modern İstatistik İlkeleri***

Bu modül, **İstatistik** akademik birikimini resmi istatistik, finansal risk modellemesi, kalite mühendisliği, veri yönetişimi ve endüstriyel yapay zekâ alanlarında geçerli küresel standartlara, akreditasyonlara ve mesleki sertifikasyonlara dönüştürmek için hazırlanmıştır.

---

## 1. Küresel Standartlar ve Sertifikasyon Matrisi

| Kategori | Standart / Sertifikasyon | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **İstatistiksel Etik ve Uygulama** | **ASA Ethical Guidelines / ISI Declaration** | ASA / ISI | Şeffaf yöntem seçimi, $p$-değeri disiplini, veri manipülasyonunu önleme. |
| **Resmi İstatistik Kalitesi** | **GSBPM v5.1 / ESS Code of Practice / SDMX** | UNECE / Eurostat / TÜİK | İstatistiksel iş süreçleri, meta-veri değişimi ve kalite güvence çerçevesi. |
| **Bankacılık ve Model Riski** | **Basel III/IV / SR 11-7 / IFRS 9** | BCBS / Fed / IASB | Model validasyonu, kredi temerrüt olasılığı (PD/LGD), stres testi. |
| **Sigorta ve Aktüerya** | **Solvency II / IFRS 17 / SEG / SOA / IFoA** | EIOPA / IASB / SEG | Sermaye yeterliliği, rezerv tahmini, aktüeryal lisanslama sınavları. |
| **Endüstriyel Kalite ve Güvenilirlik** | **ISO 3534 / ISO 9001 / ASQ CSSBB (Six Sigma)** | ISO / ASQ | İstatistiksel proses kontrolü (SPC), deney tasarımı (DoE), ölçüm sistemi analizi (MSA). |
| **Mesleki Yeterlilik** | **PStat / CStat / GStat / SAS Advanced** | ASA / RSS / SAS | Uluslararası akredite profesyonel istatistikçi unvanları. |

---

## 2. Alan-Özgü Teknik Standartların Derinlemesine İncelenmesi

### 2.1 Model Risk Yönetimi (SR 11-7 & EBA Rehberleri)
Finans, sigorta ve yüksek riskli yapay zekâ sistemlerinde her istatistiksel model üç temel sütun üzerinden denetlenir:
1. **Kavramsal Sağlamlık (Conceptual Soundness):** Varsayımların (bağımsızlık, homoskedastisite, dağılım ailesi) teorik ve ampirik gerekçelendirmesi.
2. **Sürekli İzleme (Ongoing Monitoring):** Popülasyon kararlılık indeksi ($\text{PSI}$), karakteristik kararlılık indeksi ($\text{CSI}$), kalibrasyon kayması (Hosmer–Lemeshow, Brier skoru) ve ayrım gücü (AUC/Gini) takibi.
3. **Çıktı Analizi ve Geriye Dönük Test (Outcomes Analysis / Backtesting):** Tahminlerin gerçekleşen değerlerle karşılaştırılması (ör. VaR aşımları için Kupiec testi).

$$\text{PSI} = \sum_{i=1}^{k} \left(p_i^{\text{güncel}} - p_i^{\text{referans}}\right)\ln\!\left(\frac{p_i^{\text{güncel}}}{p_i^{\text{referans}}}\right)$$

Endüstriyel eşikler: $\text{PSI} < 0.10$ kararlı, $0.10 \le \text{PSI} < 0.25$ izleme gerektirir, $\text{PSI} \ge 0.25$ anlamlı dağılım kaymasıdır ve yeniden kalibrasyon zorunludur.

### 2.2 GSBPM (Generic Statistical Business Process Model) ve Veri Kalitesi
Resmi istatistik kurumları (TÜİK, Eurostat) ve büyük ölçekli anket kuruluşları 8 aşamalı GSBPM standardını uygular: *İhtiyaçların Belirlenmesi → Tasarım → İnşa → Toplama → İşleme → Analiz → Yayım → Değerlendirme*. Kalite boyutu; ilgililik, doğruluk ve güvenilirlik, zamanlılık, erişilebilirlik, karşılaştırılabilirlik ve tutarlılık eksenlerinde ölçülür.

### 2.3 ISO 3534 ve Endüstriyel Kalite Kontrolü (SPC / DoE)
Üretim ve Ar-Ge süreçlerinde istatistiksel proses kontrol kartları ($\bar{X}\text{--}R$, $\bar{X}\text{--}S$, CUSUM, EWMA) ve proses yeterlilik indisleri raporlanır:

$$C_p = \frac{\text{USL} - \text{LSL}}{6\sigma}, \qquad C_{pk} = \min\!\left(\frac{\text{USL} - \mu}{3\sigma}, \frac{\mu - \text{LSL}}{3\sigma}\right)$$

Endüstriyel standartlarda Altı Sigma (Six Sigma) olgunluğu için $C_{pk} \ge 1.33$ minimum yeterlilik, $C_{pk} \ge 1.67$ yüksek yeterlilik hedefi olarak aranır.

---

## 3. Örnek Sertifikasyon ve Sınav Hazırlık Planı

1. **Olasılık ve Matematiksel İstatistik (%25):** Limit teoremleri, yeterlilik, Cramér–Rao alt sınırı, MLE, olasılık oranı testi.
2. **Regresyon, GLM ve Zaman Serileri (%25):** Çoklu doğrusal bağlantı, heteroskedastisite, lojistik/Poisson modelleri, ARIMA/GARCH.
3. **Örnekleme, Deney Tasarımı ve Kalite (%25):** Tabakalı/küme örnekleme, faktöriyel DoE, RSM, SPC ve Gage R&R.
4. **Risk, Validasyon ve Yönetişim (%25):** SR 11-7 validasyon döngüsü, backtesting, ASA etik ilkeleri, tekrarlanabilir kodlama.

---

## 4. Çözümlü Uygulama ve Denetim (Audit) Vakası

**Senaryo:** Bir perakende bankanın kredi skorlama modeli (lojistik regresyon), yıllık bağımsız Model Risk Yönetimi (SR 11-7) denetimine girmiştir. Denetimde eğitim verisinden (2023) üretim verisine (2026) geçişte 5 dilimli (quintile) skor dağılımının aşağıdaki gibi değiştiği görülmüştür:
- Referans oranlar ($p^{\text{ref}}$): `[0.20, 0.20, 0.20, 0.20, 0.20]`
- Güncel üretim oranları ($p^{\text{günc}}$): `[0.08, 0.12, 0.20, 0.25, 0.35]`

Ayrıca aynı dönemde gözlenen temerrüt oranı modelin beklenen oranından %35 daha yüksek çıkmıştır ve model dokümantasyonunda eksik veri atama (imputation) adımlarının *train/test split* öncesinde tüm veri üzerinde yapıldığı tespit edilmiştir.

**Çözüm ve Düzeltici/Önleyici Faaliyet (CAPA):**
1. **PSI Hesabı:** Her dilim için $\Delta_i = (p_i^{\text{günc}} - p_i^{\text{ref}})\ln(p_i^{\text{günc}}/p_i^{\text{ref}})$ hesaplanır:
   - Dilim 1: $(0.08 - 0.20)\ln(0.08/0.20) = (-0.12)(-0.9163) = +0.1100$
   - Dilim 2: $(0.12 - 0.20)\ln(0.12/0.20) = (-0.08)(-0.5108) = +0.0409$
   - Dilim 3: $(0.20 - 0.20)\ln(1) = 0.0000$
   - Dilim 4: $(0.25 - 0.20)\ln(0.25/0.20) = (+0.05)(+0.2231) = +0.0112$
   - Dilim 5: $(0.35 - 0.20)\ln(0.35/0.20) = (+0.15)(+0.5596) = +0.0839$
   - **Toplam $\text{PSI} = 0.2460$** (0.25 eşiğinin hemen sınırında, yüksek riskli kayma!).
2. **Veri Sızıntısı (Data Leakage) Bulgusu (Majör):** Eksik veri atamanın eğitim/test ayrımından önce yapılması test performansını (AUC/Gini) iyimser biçimde şişirir. Model hattı (`scikit-learn Pipeline` / `tidymodels`) yalnızca eğitim katmanına (fold) fit edilecek şekilde yeniden inşa edilir.
3. **Kalibrasyon ve Karar Aksiyonu:** Yüksek risk dilimine doğru kayma ve beklenen temerrüt sapması nedeniyle modelin kesim eşiği (cutoff) geçici olarak muhafazakârlaştırılır; makroekonomik değişkenlerin eklendiği yeniden kalibre edilmiş şampiyon-meydan okuyucu (champion-challenger) model süreci 90 gün içinde başlatılır.

---

## 5. Profesyonel Portfolyo Kontrol Listesi

- [ ] **Model Validasyon Raporu (SR 11-7 Formatında):** Varsayım testleri, KS/Gini/Brier/PSI metrikleri ve duyarlılık analizi.
- [ ] **İstatistiksel Proses Kontrolü (SPC) ve DoE Çalışması:** Kontrol kartı, $C_{pk}$ hesabı ve kesirli faktöriyel analiz.
- [ ] **Örnekleme Tasarım Dosyası:** Tabakalı örnekleme, ağırlıklandırma ve tasarım etkisi (deff) hesabı.
- [ ] **Tekrarlanabilir R/Python Analiz Deposu:** Sabit tohumlu, birim testli ve `renv`/`poetry` kilit dosyalı proje.

---

## 6. İstatistik Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | Veri Analisti / Junior Statistician / Kalite Mühendisi | Keşifsel veri analizi, raporlama, SPC takibi ve temel model kurulumu. |
| **Kıdemli (L5)** | Senior Statistician / Model Validator / Actuary | Deney tasarımı, tahmin ve risk modelleri, bağımsız validasyon. |
| **Kurmay (L6)** | Principal Statistician / Head of Model Risk / Chief Actuary | Kurumsal model yönetişimi, sermaye ve risk bütçeleri, strateji. |
| **Akademik (L7+)** | Araştırmacı / Profesör / Fellow | Yüksek boyutlu çıkarım, nedensel istatistik ve yeni metodoloji üretimi. |

---

## 7. Öz-Değerlendirme ve Sertifikasyon Sınav Soruları

1. SR 11-7 çerçevesinde bir modelin *geliştirilmesi* ile *bağımsız validasyonu* neden birbirinden organizasyonel olarak ayrılmalıdır?
2. İstatistiksel anlamlılık ($p < 0.05$) ile pratik/ekonomik büyüklük (etki büyüklüğü) arasındaki farkı ASA'nın 2016 $p$-değeri bildirisi üzerinden açıklayınız.
3. Üretim sürecinde $C_p = 1.60$ ancak $C_{pk} = 0.85$ ölçülmesi ne anlama gelir? Hangi mühendislik müdahalesi önceliklidir?
4. Anket tasarımında küme örnekleme kullanıldığında basit rastgele örneklemeye göre standart hataların neden büyüdüğünü *sınıf içi korelasyon katsayısı* ($\rho$) ve *tasarım etkisi* ($\text{deff}$) ile gösteriniz.
5. Zaman serisi kestirimlerinde standart $k$-katlı çapraz doğrulama (k-fold CV) yerine neden *kayan pencere (rolling/expanding window)* doğrulaması zorunludur?

---

## 8. Kaynakça

- American Statistical Association (2022). *Ethical Guidelines for Statistical Practice*. ASA.
- Board of Governors of the Federal Reserve System (2011). *Supervisory Guidance on Model Risk Management (SR 11-7)*.
- UNECE (2019). *Generic Statistical Business Process Model (GSBPM), Version 5.1*. United Nations Economic Commission for Europe.
- ISO (2006). *ISO 3534-1 & ISO 3534-2: Statistics — Vocabulary and Symbols*. International Organization for Standardization.
- Montgomery, D. C. (2019). *Introduction to Statistical Quality Control* (8th ed.). Wiley.
- Wasserstein, R. L., & Lazar, N. A. (2016). The ASA Statement on *p*-Values: Context, Process, and Purpose. *The American Statistician*, 70(2), 129–133.
