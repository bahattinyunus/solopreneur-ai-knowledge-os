[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Finans Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Finans Mühendisliği · Kademe 06 Ders ve Uygulama Modülü*

> *“Risk, ne yaptığınızı bilmemekten doğar.” — **Warren Buffett***

Bu modül, **Finans Mühendisliği** (Nicel Finans / Quantitative Finance) akademik birikimini küresel bankacılık, varlık yönetimi, sigortacılık ve finansal teknoloji (FinTech) sektörlerinde geçerli uluslararası düzenleyici çerçevelere, model risk yönetimi standartlarına ve prestijli mesleki sertifikasyonlara dönüştürmek için hazırlanmıştır.

---

## 1. Küresel Standartlar ve Sertifikasyon Matrisi

| Kategori | Standart / Sertifikasyon | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **Bankacılık Sermaye & Likidite** | **Basel III / Basel IV (FRTB)** | BCBS / BDDK | Riske göre ağırlıklı varlıklar (RWA), CET1, LCR, NSFR ve piyasa riski (ES %97.5) |
| **Sigortacılık Riski** | **Solvency II** | EIOPA | Piyasa, sigorta ve operasyonel riskler için %99.5 1 yıllık SCR sermaye hesabı |
| **Finansal Raporlama** | **IFRS 9 / IFRS 13 (TFRS 9)** | IASB / KGK | Beklenen kredi zararı ($ECL = PD \times LGD \times EAD$) ve türev gerçeğe uygun değer |
| **Model Risk Yönetimi** | **FED SR 11-7** | Federal Reserve | Fiyatlama ve risk modellerinin bağımsız validasyonu, geriye dönük test (backtesting) |
| **Türev Sözleşmeler** | **ISDA Master / CSA** | ISDA | Tezgah üstü (OTC) türevlerde netleştirme (*netting*), teminat ve karşı taraf riski (CVA) |
| **Yatırım & Portföy Sertifikası** | **CFA (Seviye I–III) · CAIA** | CFA Institute / CAIA | Sabit getirili menkul kıymetler, türevler, portföy teorisi ve etik standartlar |
| **Risk & Nicel Sertifikalar** | **FRM · PRM · CQF** | GARP / PRMIA / Fitch | Piyasa/kredi/operasyonel risk, stokastik hesap, Monte Carlo ve algoritmik işlem |
| **Ulusal Lisanslama** | **SPK Düzey 3 & Türev Araçlar** | SPK / SPL | Türkiye sermaye piyasalarında yasal yetki ve düzenleyici uyum |

---

## 2. Örnek Sertifikasyon ve Sınav Hazırlık Planı (FRM / CFA / CQF Odaklı)

1. **Olasılık, İstatistik ve Stokastik Hesap (%30):** Zaman serisi (ARIMA/GARCH), Itô lemması, Black-Scholes-Merton PDE ve Monte Carlo simülasyonu.
2. **Piyasa, Kredi ve Likidite Riski (%25):** VaR, Expected Shortfall (CVaR), PD/LGD/EAD modellemesi, stres testi, CVA/DVA ve LCR.
3. **Türevler ve Sabit Getirili Araçlar (%25):** Verim eğrisi inşası, durasyon/konvekslik, opsiyon *Greeks* ($\Delta, \Gamma, \mathcal{V}, \Theta$), faiz/kredi swapları.
4. **Düzenleme, Model Validasyonu ve Etik (%20):** Basel III/IV, SR 11-7, backtesting (Kupiec POF testi) ve CFA Etik İlkeleri.

---

## 3. Çözümlü Mühendislik Uygulaması (Basel VaR ve Expected Shortfall)

**Senaryo:** Bir hazine masasının yönettiği $V = 10.000.000\text{ TL}$ değerindeki doğrusal (delta-normal) portföyün günlük beklenen getirisi $\mu \approx 0$ ve günlük getiri volatilitesi $\sigma = \%1.5$ ($0.015$) olarak tahmin edilmektedir.

a) %99 güven düzeyinde 1 günlük ve 10 günlük parametrik **VaR** değerlerini,  
b) %99 güven düzeyinde 1 günlük **Expected Shortfall (ES / CVaR)** değerini,  
c) **Basel IV / FRTB** kapsamında kullanılan %97.5 güven düzeyindeki 1 günlük **ES** değerini hesaplayarak karşılaştırınız.

*Standart Normal Değerler:* $z_{0.99} = 2.3263$, $\phi(2.3263) = 0.026655$; $z_{0.975} = 1.9600$, $\phi(1.9600) = 0.05844$.

**Çözüm:**

- Portföyün günlük parasal standart sapması: $\sigma_V = V \cdot \sigma = 10.000.000 \times 0.015 = 150.000\text{ TL}$.

**a) %99 Parametrik VaR:**
$$\text{VaR}_{99\%,\text{1g}} = \sigma_V \cdot z_{0.99} = 150.000 \times 2.3263 = \mathbf{348.945\text{ TL}}$$
Karekök-zaman kuralı (i.i.d. getiriler varsayımıyla 10 günlük tutma süresi):
$$\text{VaR}_{99\%,\text{10g}} = \text{VaR}_{99\%,\text{1g}} \times \sqrt{10} = 348.945 \times 3.16228 = \mathbf{1.103.462\text{ TL}}$$

**b) %99 Expected Shortfall (ES):**
Normal dağılımda kuyruk ortalaması formülü $\text{ES}_\alpha = \sigma_V \cdot \frac{\phi(z_\alpha)}{1 - \alpha}$:
$$\text{ES}_{99\%,\text{1g}} = 150.000 \times \frac{0.026655}{0.01} = 150.000 \times 2.6655 = \mathbf{399.825\text{ TL}}$$

**c) Basel IV / FRTB %97.5 ES:**
$$\text{ES}_{97.5\%,\text{1g}} = 150.000 \times \frac{0.05844}{0.025} = 150.000 \times 2.3376 = \mathbf{350.640\text{ TL}}$$

**Mühendislik Yorumu:** FRTB'nin %97.5 ES değeri ($350.640\text{ TL}$), klasik %99 VaR ($348.945\text{ TL}$) ile normal dağılım altında neredeyse özdeş büyüklüktedir. Ancak gerçek piyasa getirilerinde gözlenen **kalın kuyruk (fat-tail / leptokurtosis)** durumunda VaR kuyruk şiddetine kör kalırken, alt-toplanabilir (*coherent*) bir risk ölçütü olan ES aşırı kayıpları doğrudan yakalar.

---

## 4. Profesyonel Portfolyo Kontrol Listesi

- [ ] **Piyasa Riski Motoru (Python):** Tarihsel simülasyon, parametrik ve Monte Carlo VaR/ES + Kupiec/Christoffersen geriye dönük test raporu.
- [ ] **Türev Fiyatlama Defteri:** Black-Scholes analitik çözümü, binom ağacı ve Monte Carlo fiyatlama kıyaslaması (*Greeks* duyarlılıklarıyla).
- [ ] **Kredi Riski & IFRS 9 Modeli:** Lojistik regresyon/XGBoost ile PD tahmini, ROC/AUC ve Kalibrasyon (Brier skoru) raporu.
- [ ] **SR 11-7 Model Validasyon Belgesi:** Varsayım kısıtları, parametre duyarlılığı ve stres senaryosu dokümantasyonu.

---

## 5. Finans Mühendisliği Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | Junior Quant / Risk Analisti / Finansal Analist | Veri boru hatları, VaR raporlama, backtesting ve fiyatlama desteği |
| **Kıdemli (L5)** | Quantitative Researcher / Senior Risk Engineer | Türev/kredi modelleri geliştirme, portföy optimizasyonu ve validasyon |
| **Kurmay (L6)** | Head of Model Validation / Desk Quant Lead | Regülatör (BDDK/ECB) denetimleri, sermaye planlaması ve strateji liderliği |
| **Üst Düzey (L7+)** | Chief Risk Officer (CRO) / Managing Director | Kurumsal risk iştahı, bilanço yönetimi ve nicel yatırım platformu liderliği |

---

## 6. Kaynakça

- Hull, J. C., *Risk Management and Financial Institutions*, 6. Baskı, Wiley.
- Hull, J. C., *Options, Futures, and Other Derivatives*, 11. Baskı, Pearson.
- McNeil, A. J., Frey, R. ve Embrechts, P., *Quantitative Risk Management*, Princeton University Press.
- Shreve, S. E., *Stochastic Calculus for Finance II: Continuous-Time Models*, Springer.
- Basel Committee on Banking Supervision (BCBS), *Minimum Capital Requirements for Market Risk (FRTB)*, BIS.

---

## 7. Öz-Değerlendirme Soruları

1. VaR ölçütünün **alt-toplanabilirlik (subadditivity)** ilkesini ihlal etmesi portföy çeşitlendirme kararlarını nasıl yanlış yönlendirebilir?
2. Normal dağılım varsayımıyla 1 günlük VaR'ı $\sqrt{10}$ ile çarpmak volatilite kümelenmesi (GARCH etkisi) ve otokorelasyon varlığında hangi hataya yol açar?
3. IFRS 9 kapsamında 12 aylık ECL (Aşama 1) ile ömür boyu ECL (Aşama 2/3) arasındaki geçişi tetikleyen "kredi riskinde önemli artış (SICR)" ölçütünü açıklayınız.
4. FED SR 11-7 çerçevesinde bir modeli geliştiren ekiple doğrulayan (validasyon) ekibin neden kurumsal olarak birbirinden bağımsız olması zorunludur?
