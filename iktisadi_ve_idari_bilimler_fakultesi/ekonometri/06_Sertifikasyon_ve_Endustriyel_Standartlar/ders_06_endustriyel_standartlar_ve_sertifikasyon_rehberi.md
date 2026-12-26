[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Ekonometri: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Ekonometri · Kademe 06 Ders ve Uygulama Modülü*

> *“Tüm modeller yanlıştır, ancak bazıları işe yarar.” — **George E. P. Box***

Bu modül, **Ekonometri** lisans/lisansüstü birikimini küresel finansal risk modelleme standartlarına (Basel, SR 11-7), resmi istatistik kalite ilkelerine, tekrarlanabilir araştırma pratiklerine ve endüstride yüksek karşılığı olan nicel sertifikasyonlara dönüştürmek için hazırlanmıştır. Regüle edilmiş bankacılık, merkez bankacılığı, sigorta ve yapay zekâ ekonomisi alanlarında; tahmin performansının yanı sıra model yönetişimi, istatistiksel doğrulama (backtesting) ve nedensel şeffaflık zorunlu hale gelmiştir.

---

## 1. Küresel ve Ulusal Standartlar ile Düzenleyici Çerçeve

| Kategori | Standart / Çerçeve | Kurum | Kapsam ve Ekonometrik Değer |
| :--- | :--- | :--- | :--- |
| **Bankacılık Risk Modellemesi** | **Basel III / IV (IRB, FRTB)** | BCBS / BDDK | Kredi riskinde PD, LGD, EAD ekonometrik tahminleri; piyasa riskinde VaR ve Beklenen Kayıp (ES) kalibrasyonu. |
| **Model Risk Yönetimi** | **SR 11-7 / EBA Model Validation / BDDK Kılavuzları** | FED / EBA / BDDK | Model geliştirme, bağımsız doğrulama, performans izleme, stres testi ve kavramsal sağlamlık belgeleri. |
| **Kredi Karşılık Standardı** | **IFRS 9 / TFRS 9 (ECL)** | IASB / KGK | Makroekonomik senaryo koşullu Beklenen Kredi Zararı (12 aylık ve ömür boyu ECL) modellemesi. |
| **Resmi İstatistik Kalitesi** | **ESS Code of Practice / TÜİK & IMF SDDS+** | Eurostat / IMF / TÜİK | Veri tarafsızlığı, mevsimsel düzeltme standartları (JDemetra+/X-13ARIMA-SEATS), revizyon politikası. |
| **Tahmin & Makine Öğrenmesi** | **M5/M6 Benchmark, NIST AI RMF, AB AI Act** | NIST / AB | Tahmin doğruluğu (MASE, pinball loss), açıklanabilirlik (SHAP), sapma/adil karar denetimi. |
| **Veri Gizliliği & Etik** | **ASA Ethical Guidelines / KVKK (6698) / GDPR** | ASA / KVKK | Mikroveri anonimleştirme, p-hacking/veri madenciliği yasağı, tekrarlanabilir kod/veri arşivi. |
| **Zaman Serisi & Makro** | **TCMB / OECD / BIS İstatistik Çerçeveleri** | TCMB / OECD / BIS | Reel döviz kuru, çıktı açığı, enflasyon beklentisi anketleri ve yüksek frekanslı göstergeler. |
| **Finansal Performans** | **CFA Institute GIPS** | CFA Institute | Portföy getirisi ölçümünde şeffaf ve istatistiksel olarak karşılaştırılabilir raporlama. |

### 1.1. Küresel Nicel ve Ekonometrik Sertifikasyon Karşılaştırması

| Sertifikasyon | Veren Kurum | Ön Koşul | Sınav Formatı & Süre | Yaklaşık Ücret | Yenileme |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **FRM (Financial Risk Manager)** | GARP | Part I+II sonrası 2 yıl risk deneyimi | 2 bölüm (100 + 80 soru, 4’er saat) | 1.200–1.600 USD | İsteğe bağlı CPD |
| **CFA (Chartered Financial Analyst)** | CFA Institute | Lisans/son sınıf + 4.000 saat deneyim | 3 seviye, toplam ~13,5 saat | 2.800–4.000 USD (3 seviye) | Yıllık üyelik |
| **CQF (Certificate in Quantitative Finance)** | Fitch Learning | Güçlü matematik/istatistik altyapısı | 3 proje + 1 final + sınav | ~19.000–21.000 USD | Yaşam boyu kütüphane |
| **SAS Certified Statistical Business Analyst** | SAS | Temel istatistik ve regresyon | 60–65 soru, 100 dk uygulamalı | 180 USD | Ömür boyu |
| **Microsoft PL-300 / DP-100** | Microsoft | SQL/Python veya Power BI bilgisi | 40–60 soru, 100–120 dk | 165 USD (Türkiye indirimli) | Yıllık ücretsiz yenileme |
| **SCR (Sustainability and Climate Risk)** | GARP | Yok (finans/risk bilgisi önerilir) | 80 soru, 4 saat | 650–850 USD | CPD önerilir |
| **SPL Türev Araçlar / Düzey 3** | SPL (Türkiye) | Lisans şartı | Çoktan seçmeli modüller | Modül harcı | Zorunlu yenileme eğitimi |

---

## 2. Sertifikasyon ve Sınav Hazırlık Yol Haritası

| Dönem | Odak Modülü | Hedef Sertifika / Uygulama Çıktısı | Haftalık Çalışma |
| :--- | :--- | :--- | :--- |
| **1–3. Ay** | İstatistiksel programlama ve tekrarlanabilir analiz | **R / Python (statsmodels, linearmodels)** + GitHub portföyü | 8–10 saat |
| **4–6. Ay** | Finansal ekonometri, zaman serisi ve risk metrikleri | **FRM Part I** (nicel analiz, VaR, volatilite GARCH) | 12–15 saat |
| **7–9. Ay** | Kredi riski, IFRS 9 ECL ve model doğrulama | **SAS Statistical Analyst** veya kredi skorlama/PD projesi | 10–12 saat |
| **10–12. Ay** | Uygulamalı nedensellik ve makroekonomik tahmin | **FRM Part II** veya **PL-300/DP-100** + SR 11-7 doğrulama raporu | 10–12 saat |

### Sınav ve Teknik Değerlendirme Ağırlıkları

1. **Klasik ve İleri Regresyon (%25):** OLS Gauss-Markov varsayımları, değişen varyans (White/BP), otokorelasyon (DW/BG), içsellik ve araç değişkenler (2SLS/GMM).
2. **Zaman Serileri ve Tahmin (%25):** Birim kök testleri (ADF, KPSS, PP), eşbütünleşme (Johansen/ARDL), ARIMA, VAR/SVAR ve GARCH/EGARCH volatilite modelleri.
3. **Panel Veri ve Mikroekonometri (%25):** Sabit/rassal etkiler (Hausman), Logit/Probit/Tobit, Farkların Farkı (DiD), regresyon süreksizliği (RDD) ve eğilim skoru eşleme (PSM).
4. **Risk Modellemesi ve Validasyon (%25):** VaR/Expected Shortfall, Kupiec/Christoffersen geriye dönük testleri, ROC-AUC/Gini/KS, PSI (Population Stability Index) ve SR 11-7 yönetişimi.

---

## 3. Uygulamalı Vaka Çalışması: IFRS 9 / TFRS 9 Model Doğrulama ve Basel VaR Backtesting Atölyesi

**Senaryo:** Bir mevduat bankasının Risk Validasyon ekibi, iki kritik ekonometrik modeli denetlemektedir: (a) Kurumsal kredi portföyü için geliştirilen lojistik regresyon temelli **Temerrüt Olasılığı (PD)** modeli ve (b) Hazine portföyü için %99 güven düzeyli **1 Günlük Riske Maruz Değer (VaR)** modeli.

### Adım 1: PD Modeli Ayırt Etme Gücü ve Popülasyon İstikrar Endeksi (PSI)

Örneklem dışı doğrulama verisinde ROC-AUC = **0,79** ölçülmüş; geliştirme ve güncel dönem skor dağılımları aşağıdaki gibi gözlemlenmiştir:

| Skor Dilimi | Geliştirme Oranı ($E_i$) | Güncel Oran ($A_i$) | $\ln(A_i / E_i)$ | $PSI_i = (A_i - E_i)\ln(A_i / E_i)$ |
| :--- | :---: | :---: | :---: | :---: |
| **0,00 – 0,20 (Düşük Risk)** | 0,40 | 0,30 | -0,2877 | 0,0288 |
| **0,20 – 0,50 (Orta Risk)** | 0,35 | 0,33 | -0,0588 | 0,0012 |
| **0,50 – 0,80 (Yüksek Risk)** | 0,15 | 0,22 | +0,3830 | 0,0268 |
| **0,80 – 1,00 (Çok Yüksek Risk)** | 0,10 | 0,15 | +0,4055 | 0,0203 |
| **Toplam** | **1,00** | **1,00** | — | **PSI = 0,0771** |

```text
Gini Katsayısı = 2 × AUC - 1 = 2 × 0,79 - 1 = 0,58  (Kurumsal kredi için eşik ≥ 0,40 -> GÜÇLÜ)
PSI Yorumu (Endüstri Eşiği):
  PSI < 0,10        -> Önemli dağılım kayması yok (Model stabil)
  0,10 ≤ PSI < 0,25 -> Orta düzey kayma (Yakın izleme / yeniden kalibrasyon)
  PSI ≥ 0,25        -> Ciddi kayma (Model yeniden geliştirilmeli)
Ölçülen PSI = 0,0771 -> Stabil, ancak yüksek risk dilimlerinde (+12 puan) artış eğilimi izlenmelidir.
```

### Adım 2: %99 Günlük VaR Modeli İçin Kupiec POF Backtesting

Son **250 işlem gününde** (1 yıl) gerçekleşen zararın VaR eşiğini aştığı gün (istisna / breach) sayısı **$x = 7$** olarak tespit edilmiştir.

```text
Beklenen istisna sayısı: 250 × 0,01 = 2,5 gün
Gözlenen aşım oranı: p_hat = 7 / 250 = 0,028 (%2,8)

Kupiec Olabilirlik Oranı Test İstatistiği (LR_POF):
  p_0 = 0,01,  N = 250,  x = 7
  LR_POF = -2 × ln[ (0,99^243 × 0,01^7) / (0,972^243 × 0,028^7) ]
  ln(pay)   = 243×(-0,010050) + 7×(-4,605170) = -2,4422 - 32,2362 = -34,6784
  ln(payda) = 243×(-0,028399) + 7×(-3,575551) = -6,9010 - 25,0289 = -31,9299
  LR_POF = -2 × (-34,6784 - (-31,9299)) = -2 × (-2,7485) ≈ 5,497

Ki-Kare Kritik Değer (df = 1, α = %5): 3,841
Karar: 5,497 > 3,841 -> H0 REDDEDİLİR! Model piyasa riskini sistematik olarak eksik tahmin etmektedir.
Basel Trafik Işığı Bölgesi: 250 günde 5–9 istisna -> SARI BÖLGE (Sermaye çarpanı cezası uygulanır).
```

### Adım 3: SR 11-7 Doğrulama Karar Matrisi

| Model / Bulgular | Mevzuat / Standart | Karar ve Düzeltici Eylem |
| :--- | :--- | :--- |
| **PD Modeli** (Gini = 0,58, PSI = 0,077) | TFRS 9 / BDDK IRB Kılavuzu | Şartlı onay; yüksek risk segmentinde makroekonomik hassasiyet 3 ayda bir raporlanır |
| **VaR Modeli** ($LR_{POF} = 5,50 > 3,84$) | Basel III/IV (FRTB) / SR 11-7 | Kalibrasyon güncellemesi zorunlu; kalın kuyruk (Student-t GARCH) veya Beklenen Kayıp (ES %97,5) geçişi önerilir |
| **Kod ve Veri Yönetişimi** | Tekrarlanabilirlik / ASA İlkeleri | Sürüm kontrollü (Git) model deposu ve bağımsız validasyon betiği arşivlenir |

---

## 4. Profesyonel Portfolyo Kontrol Listesi

- [ ] **Makroekonomik Zaman Serisi Raporu:** ADF/KPSS birim kök testleri, ARDL/VAR analizi, etki-tepki (IRF) grafikleri ve örneklem dışı tahmin (RMSE/MASE) kıyası.
- [ ] **Mikroekonometrik Nedensellik Çalışması:** Panel veri (FE/RE + Hausman) veya DiD/RDD tasarımı; paralel eğilimler testi ve sağlamlık (robustness) tabloları.
- [ ] **Kredi Riski ve validasyon Dosyası:** Python/R ile kurulmuş Logit PD modeli, Gini/KS/PSI metrikleri ve kısa SR 11-7 doğrulama notu.
- [ ] **Tekrarlanabilir Kod Deposu:** Temizlenmiş veri sözlüğü, `requirements.txt`/`renv.lock`, tek komutla yeniden üretilebilir Jupyter/Quarto raporu.
- [ ] **Politika / Risk Özeti:** Ekonometrik bulguları teknik olmayan yönetim kuruluna aktaran 2 sayfalık kanıt temelli not.

---

## 5. Ekonometri Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Standart Sahipliği |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | Risk / Veri / Ekonomik Analist | Veri temizleme, regresyon/tahmin betikleri, düzenli raporlama ve temel testler. |
| **Kıdemli (L5)** | Kıdemli Ekonometrist, Model Validasyon Uzmanı | PD/LGD/VaR geliştirme, DiD/ML nedensellik, SR 11-7 dokümantasyonu ve backtesting. |
| **Yönetici (L6)** | Model Risk Müdürü, Kıdemli Ekonomist (Araştırma) | BDDK/TCMB denetim yönetimi, FRTB/TFRS 9 mimarisi, ekibin metodolojik liderliği. |
| **Üst Düzey (L7+)** | Baş Ekonomist (Chief Economist), CRO, VP Data Science | Para/maliye/piyasa öngörüleri, kurum çapında risk iştahı ve AI/model yönetişimi. |

---

## 6. Öz Değerlendirme ve Sınav Hazırlık Soruları

1. **Sahte regresyon (spurious regression) riski hangi koşulda ortaya çıkar ve nasıl test edilir?** *(Cevap anahtarı: Durağan olmayan $I(1)$ seriler eşbütünleşik değilken düzeylerinde regresyona sokulduğunda ortaya çıkar; ADF/KPSS birim kök testleri ve Engle-Granger/Johansen eşbütünleşme testleriyle denetlenir.)*
2. **Bir PD modelinde AUC = 0,72 hesaplandığında Gini katsayısı kaçtır?** *(Cevap anahtarı: $Gini = 2 \times 0,72 - 1 = 0,44$.)*
3. **Kupiec POF testi ile Christoffersen koşullu kapsama testi arasındaki fark nedir?** *(Cevap anahtarı: Kupiec yalnızca toplam aşım sayısını —koşulsuz kapsama— test eder; Christoffersen ise aşımların zaman içinde kümelenip kümelenmediğini —bağımsızlık— de test eder.)*
4. **Basel Traffic Light sisteminde 250 işlem günlük %99 VaR testinde 10 ve üzeri istisna hangi bölgeye girer?** *(Cevap anahtarı: Kırmızı bölge; model yetersiz kabul edilir ve sermaye çarpanına en yüksek ceza uygulanır.)*
5. **Farkların Farkı (DiD) tahmincisinin nedensel yorumlanabilmesi için en kritik varsayım hangisidir?** *(Cevap anahtarı: Paralel eğilimler varsayımı; müdahale olmasaydı işlem ve kontrol gruplarının aynı eğilimle hareket edeceğinin kabulüdür.)*

---

## Kaynakça

1. Wooldridge, J. M. (2020). *Introductory Econometrics: A Modern Approach* (7th ed.). Cengage Learning.
2. Gujarati, D. N., & Porter, D. C. (2009). *Basic Econometrics* (5th ed.). McGraw-Hill.
3. Enders, W. (2014). *Applied Econometric Time Series* (4th ed.). Wiley.
4. Cunningham, S. (2021). *Causal Inference: The Mixtape*. Yale University Press.
5. Board of Governors of the Federal Reserve System. (2011). *SR 11-7: Guidance on Model Risk Management*.
6. Basel Committee on Banking Supervision (BCBS). (2019). *Minimum capital requirements for market risk (FRTB)*. BIS.
7. KGK. *TFRS 9: Finansal Araçlar (Beklenen Kredi Zararı Hükümleri)*. Kamu Gözetimi, Muhasebe ve Denetim Standartları Kurumu.
8. BDDK. *Kredi Riskine Esas Tutarın İçsel Derecelendirmeye Dayalı Yaklaşımlar ile Hesaplanmasına İlişkin Tebliğ*.
9. Hull, J. C. (2023). *Risk Management and Financial Institutions* (6th ed.). Wiley.
10. Hyndman, R. J., & Athanasopoulos, G. (2021). *Forecasting: Principles and Practice* (3rd ed.). OTexts.
