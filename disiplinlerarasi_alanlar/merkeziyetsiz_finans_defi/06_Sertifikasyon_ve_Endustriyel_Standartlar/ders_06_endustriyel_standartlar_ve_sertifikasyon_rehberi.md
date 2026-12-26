[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Merkeziyetsiz Finans (DeFi): Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Merkeziyetsiz Finans (DeFi) · Kademe 06 Ders ve Uygulama Modülü*

> *“Merkeziyetsiz finansta kod hukuktur iddiası, ancak o kod biçimsel olarak doğrulandığında, ekonomik teşvikler stres testinden geçtiğinde ve küresel düzenleyici çerçeveyle uyum kurulduğunda güvenilir olur.”*

Bu modül, **Merkeziyetsiz Finans (DeFi)** disiplinlerarası birikimini blokzincir ve akıllı sözleşme güvenlik standartlarına (**OWASP SC Top 10, EEA EthTrust, ERC/EIP standartları**), küresel ve ulusal kripto varlık mevzuatına (**AB MiCA, FATF Travel Rule, Türkiye 7518 sayılı Kripto Varlık Düzenlemesi / SPK ikincil mevzuatı**), rezerv kanıtı ve muhasebe ilkelerine (**Proof of Reserve / AICPA dijital varlık kılavuzu, FASB ASU 2023-08**) ve alana özgü mesleki sertifikasyonlara dönüştürmek üzere hazırlanmıştır.

---

## 1. Küresel ve Ulusal Standartlar ile Düzenleyici Çerçeve

| Kategori | Standart / Mevzuat | Kurum | Kapsam ve DeFi / Web3 Açısından Değer |
| :--- | :--- | :--- | :--- |
| **Token & Protokol Standartları** | **ERC-20 / ERC-721 / ERC-1155 / ERC-4626 / EIP-712** | Ethereum Foundation | Değiştirilebilir/nitelikli tokenlar, tokenize getiri kasaları (ERC-4626 vaults) ve okunabilir tipli imza güvenliği. |
| **Akıllı Sözleşme Güvenliği** | **OWASP SC Top 10 / EEA EthTrust / SCVS** | OWASP / EEA | Reentrancy, oracle manipülasyonu, flash loan saldırıları, erişim kontrolü ve yükseltilebilir proxy güvenlik kontrolleri. |
| **AB Kripto Regülasyonu** | **MiCA (EU) 2023/1114 / DORA** | ESMA / EBA | Stablecoin (EMT/ART) rezerv zorunluluğu, kripto varlık hizmet sağlayıcı (CASP) lisansı, beyaz bülten (whitepaper) ve piyasa suistimali. |
| **Ulusal Kripto Mevzuatı** | **7518 Sayılı Kanun (6362 SPKn Ek) / MASAK** | SPK / MASAK / TÜBİTAK | Kripto Varlık Hizmet Sağlayıcı (KVHS) yetkilendirmesi, saklama altyapısı TÜBİTAK kriterleri, müşteri varlık ayrımı ve Travel Rule. |
| **AML & Zincir Üstü Uyum** | **FATF Rec. 15–16 (Travel Rule) / OFAC** | FATF / OFAC | Belirli eşik üstü transferlerde gönderici/alıcı kimlik paylaşımı, yaptırım adresleri ve karıştırıcı (mixer) risk skorlaması. |
| **Rezerv & Muhasebe** | **Proof of Reserve (Merkle Tree / zk-PoR) / FASB ASU 2023-08** | AICPA / FASB / IASB | Yükümlülük ve zincir üstü varlık eşleşmesi; kripto varlıkların gerçeğe uygun değerle (fair value) raporlanması. |
| **Oracle & Çapraz Zincir Güvenliği** | **TWAP / Chainlink OCR / CCIP Standartları** | Endüstri Konsorsiyumu | Tek blok fiyat manipülasyonuna dirençli fiyat beslemeleri ve köprü (bridge) güvenlik mimarisi. |
| **Kurumsal Yönetişim & DAO** | **Multisig (Safe 3/5+), Timelock / Tokenomics Audit** | Sektör En İyi Pratiği | Yönetici anahtar riskinin azaltılması, parametre değişikliklerinde gecikme kilidi ve enflasyonist emisyon denetimi. |

### 1.1. Uluslararası Blokzincir, DeFi Güvenlik ve Kripto Uyum Sertifikasyonları

| Sertifikasyon | Veren Kurum | Ön Koşul | Sınav Formatı & Süre | Yaklaşık Ücret | Yenileme |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CBCA / CBP (Certified Blockchain Prof.)** | C4 (Crypto Consortium) | Ön koşul yok | 100 soru, 20–90 dk | 100–300 USD | 2 yıl |
| **CCSS (CryptoCurrency Security Standard) Auditor** | C4 | Kripto anahtar/saklama güvenliği bilgisi | Denetim kriterleri sınavı + pratik | Kurum tarifesi | 2 yıl |
| **CAMS / Chainalysis CRC (Reactor Cert.)** | ACAMS / Chainalysis | AML/uyum ilgisi | Uygulamalı zincir izleme + sınav | 1.000–2.295 USD | 2–3 yıl |
| **Cyfrin / OpenZeppelin / Secureum Audit Parkuru** | Cyfrin / Secureum | Solidity, EVM ve Foundry bilgisi | Canlı CTF / denetim yarışmaları (Sherlock, Code4rena) | Ücretsiz – düşük ücret | Portfolyo tabanlı |
| **CDAA (Certified Digital Asset Advisor) / CFA Crypto** | Digital Assets Council / CFA | Finans/yatırım ilgisi | Çevrimiçi modüller + sınav | 600–1.500 USD | Sürekli gelişim |
| **MiCA Compliance / TRM Certified Investigator** | TRM Labs / ACAMS | Uyum veya araştırma rolü | Vaka + sınav | 500–1.500 USD | 2 yıl |

---

## 2. Sertifikasyon ve Sınav Hazırlık Yol Haritası

| Dönem | Odak Modülü | Hedef Sertifika / Uygulama | Haftalık Tempo |
| :--- | :--- | :--- | :--- |
| **1–3. Ay** | EVM, token standartları, AMM matematiği ve cüzdan güvenliği | **CBP** + `x·y=k` / `CLMM` ve impermanent loss simülasyonu | 8–10 saat |
| **4–6. Ay** | Akıllı sözleşme güvenliği ve denetim metodolojisi | **OWASP SC Top 10** + **Foundry** ile invariant/fuzz testi | 10–12 saat |
| **7–9. Ay** | Zincir üstü uyum, Travel Rule ve MiCA/SPK | **Chainalysis CRC / TRM** + örnek risk skorlama raporu | 8–10 saat |
| **10–12. Ay** | Protokol ekonomisi, oracle güvenliği ve PoR | **CCSS** temelleri + **ERC-4626 / Lending** stres testi raporu | 10–12 saat |

### Sınav ve Uygulama Ağırlık Dağılımı

1. **DeFi Protokol Mekaniği ve Finansal Matematik (%30):** Sabit çarpım AMM ($x \cdot y = k$), kayma (slippage), geçici kayıp (impermanent loss), aşırı teminatlı borçlanma (LTV, Sağlık Faktörü) ve tasfiye mekanizması.
2. **Akıllı Sözleşme ve Altyapı Güvenliği (%25):** Reentrancy, oracle/flash loan manipülasyonu, MPC/HSM anahtar saklama (CCSS), multisig ve timelock yönetişimi.
3. **Regülasyon, MiCA, 7518 SK ve AML (%25):** CASP/KVHS yükümlülükleri, EMT/ART rezerv kuralları, FATF Travel Rule ve zincir üstü adli analiz.
4. **Risk Yönetimi, Tokenomics ve PoR (%20):** Kötü borç (bad debt) simülasyonu, emisyon/seyrelme takvimi, likidite derinliği ve Merkle Tree rezerv kanıtı.

---

## 3. Uygulamalı Vaka Çalışması: AMM Geçici Kayıp (Impermanent Loss), Borçlanma Tasfiye Eşiği ve Güvenlik/Uyum Denetimi

### Bölüm A: Sabit Çarpım AMM ($x \cdot y = k$) Slippage ve Geçici Kayıp (IL) Hesabı

Bir ETH/USDC havuzunda başlangıçta **100 ETH** ($x_0$) ve **300.000 USDC** ($y_0$) bulunmaktadır (`k = 30.000.000`, spot fiyat $P_0 = 3.000$ USDC/ETH).

**1) Büyük Takasın Fiyat Etkisi (Fee = %0 varsayımıyla):** Bir trader havuza **30.000 USDC** verip ETH almak istiyor.

```text
y_1 = 300.000 + 30.000 = 330.000 USDC
x_1 = k / y_1 = 30.000.000 / 330.000 ≈ 90,9091 ETH
Alınan ETH = 100 - 90,9091 = 9,0909 ETH

Etkin Alım Fiyatı = 30.000 / 9,0909 = 3.300 USDC/ETH
Fiyat Kayması (Slippage) = (3.300 - 3.000) / 3.000 = +%10,0!
```

**2) Geçici Kayıp (Impermanent Loss — ETH fiyatı 4 katına çıkarsa, $r = P_1 / P_0 = 4$):**

$$\text{IL}(r) = \frac{2\sqrt{r}}{1 + r} - 1 = \frac{2\sqrt{4}}{1 + 4} - 1 = \frac{4}{5} - 1 = -0,20 = \mathbf{-\%20,0}$$

*Yorum:* Likidite sağlayıcının (LP) havuzdaki varlığı, aynı ETH ve USDC’yi cüzdanda sadece tutma (HODL) stratejisine göre işlem ücreti gelirleri hariç **%20 daha az** değerdedir.

### Bölüm B: Teminatlı Borçlanma Protokolünde Sağlık Faktörü (Health Factor) ve Tasfiye Fiyatı

Bir kullanıcı **10 ETH** (fiyat = 3.000 USD, teminat değeri = **30.000 USD**) yatırarak **18.000 USDC** borç almıştır. Protokolün Tasfiye Eşiği (**Liquidation Threshold — LT**) **%80**’dir.

```text
Mevcut Sağlık Faktörü (HF):
  HF = (Teminat Değeri × LT) / Borç
  HF = (30.000 × 0,80) / 18.000 = 24.000 / 18.000 = 1,333  (HF > 1,0 -> GÜVENLİ)

Tasfiye Tetikleme Fiyatı (HF = 1,0 olduğu ETH fiyatı):
  (10 × P_liq × 0,80) = 18.000
  8 × P_liq = 18.000  =>  P_liq = 2.250 USD/ETH
  (ETH %25 düşerse pozisyon tasfiye edilir!)
```

### Bölüm C: MiCA / 7518 SK ve OWASP SC Güvenlik Denetim Kontrol Tablosu

| Denetim Alanı | Standart / Mevzuat | Kritik Bulgu Örneği | Düzeltici Aksiyon |
| :--- | :--- | :--- | :--- |
| **Fiyat Beslemesi (Oracle)** | OWASP SC / Economic Audit | Protokol tek bir AMM havuzunun spot fiyatını okuyor | Manipülasyona dirençli TWAP + Chainlink medyan oracle ve sapma devresi (circuit breaker) |
| **Yönetici Yetkisi (Admin)** | CCSS / DeFi Governance | Tek EOA (bireysel cüzdan) `upgradeTo` ve `pause` yetkisine sahip | 4/7 donanım imzalı Multisig (Safe) + en az 48 saat Timelock kontratı |
| **Müşteri Varlıkları & Rezerv** | AB MiCA / 7518 SK (SPK) | Soğuk/sıcak cüzdan ayrımı ve rezerv doğrulaması eksik | Kurumsal MPC/HSM saklama, %95+ soğuk cüzdan ve aylık Merkle-Tree PoR raporu |
| **AML & Travel Rule** | FATF Rec. 16 / MASAK | Yüksek tutarlı transferlerde karşı taraf VASP bilgisi alınmıyor | Travel Rule mesajlaşma protokolü + gerçek zamanlı zincir üstü yaptırım taraması |

---

## 4. Profesyonel Portfolyo Kontrol Listesi

- [ ] **AMM & Borçlanma Simülatörü:** Python/Jupyter ile `x·y=k`, konsantre likidite (v3) IL eğrileri ve tasfiye kaskadı stres testi.
- [ ] **Akıllı Sözleşme Güvenlik Raporu:** Bir ERC-20/ERC-4626 sözleşmesinde Foundry/Slither ile yapılmış örnek güvenlik ve invariant test özeti.
- [ ] **Zincir Üstü AML Vaka Dosyası:** Bir örnek hacker/phishing fon akışının adres kümeleme ve köprü izleme grafiği.
- [ ] **MiCA / 7518 SK Uyum Matrisi:** Token sınıflandırması (EMT, ART, hizmet tokenı, menkul kıymet testi) ve beyaz bülten kontrol listesi.
- [ ] **Tokenomics & Yönetişim İncelemesi:** Emisyon/kilit açılım (vesting) takvimi, hazine çeşitlendirme ve multisig mimarisi raporu.

---

## 5. Merkeziyetsiz Finans (DeFi) Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Standart Sahipliği |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | DeFi Araştırma Analisti, Zincir Üstü Uyum Analisti | TVL/likidite analizi, Dune/SQL panoları, KYC/yaptırım taraması ve dokümantasyon. |
| **Kıdemli (L5)** | Smart Contract Auditor, Tokenomics/Risk Uzmanı, AML Uzm. | Foundry/fuzz denetimi, LTV/parametre kalibrasyonu, Travel Rule ve incident analizi. |
| **Yönetici (L6)** | DeFi Risk Lideri, KVHS Uyum Müdürü, Protokol Ürün Müdürü | Çoklu denetim koordinasyonu, SPK/MiCA yetkilendirme, rezerv kanıtı (PoR) yönetimi. |
| **Üst Düzey (L7+)** | Protocol Architect, Head of Institutional DeFi, CRO / CISO | Kurumsal RWA/tokenizasyon stratejisi, çok zincirli güvenlik ve DAO yönetişimi. |

---

## 6. Öz Değerlendirme ve Sınav Hazırlık Soruları

1. **Sabit çarpım AMM’de ($x \cdot y = k$) bir tokenın fiyatı 4 katına çıkarsa ($r=4$) geçici kayıp (IL) oranı kaçtır?** *(Cevap anahtarı: $(2\sqrt{4})/(1+4) - 1 = 4/5 - 1 = -\%20,0$.)*
2. **Bir kredi protokolünde 50.000 USD değerinde teminat, %75 tasfiye eşiği ve 30.000 USD borç varsa Sağlık Faktörü (HF) kaçtır?** *(Cevap anahtarı: $(50.000 \times 0,75) / 30.000 = 37.500 / 30.000 = 1,25$.)*
3. **AB MiCA düzenlemesinde EMT (E-Money Token) ile ART (Asset-Referenced Token) arasındaki temel fark nedir?** *(Cevap anahtarı: EMT yalnızca tek bir resmi itibari para birimine endeksli stablecoin’dir; ART ise birden fazla para birimi, emtia veya varlık sepetine endeksli tokendir.)*
4. **DeFi borçlanma protokollerinde tek bir AMM havuzunun anlık spot fiyatını oracle olarak kullanmak neden tehlikelidir?** *(Cevap anahtarı: Flash loan kullanılarak aynı blok içinde havuz dengesi bozulup fiyat manipüle edilebilir ve protokolden teminatsız/eksik teminatlı fon çekilebilir.)*
5. **ERC-4626 standardı DeFi ekosisteminde hangi bileşeni standartlaştırır?** *(Cevap anahtarı: Getiri üreten tokenize kasaların (tokenized yield vaults) yatırma, çekme, pay hesaplama ve muhasebe arayüzlerini standartlaştırır.)*

---

## Kaynakça

1. Antonopoulos, A. M., & Wood, G. (2018). *Mastering Ethereum: Building Smart Contracts and DApps*. O’Reilly Media.
2. Harvey, C. R., Ramachandran, A., & Santoro, J. (2021). *DeFi and the Future of Finance*. Wiley.
3. Schär, F. (2021). *Decentralized Finance: On Blockchain- and Smart Contract-Based Financial Markets*. Federal Reserve Bank of St. Louis Review.
4. European Union. *Regulation (EU) 2023/1114 on Markets in Crypto-Assets (MiCA)*.
5. FATF. (2021). *Updated Guidance for a Risk-Based Approach to Virtual Assets and Virtual Asset Service Providers*.
6. OWASP Foundation. *OWASP Smart Contract Top 10 & Smart Contract Verification Standard (SCVS)*.
7. CryptoCurrency Certification Consortium (C4). *CryptoCurrency Security Standard (CCSS)*.
8. T.C. Mevzuat. *7518 sayılı Sermaye Piyasası Kanununda Değişiklik Yapılmasına Dair Kanun (Kripto Varlık Düzenlemesi)* ve SPK/MASAK ikincil düzenlemeleri.
