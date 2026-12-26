[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Biyoistatistik: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Biyoistatistik · Kademe 06 Ders ve Uygulama Modülü*

> *“Klinik bir araştırmada iyi tasarlanmış bir analiz planı, ilacın gerçek etkisini gürültüden ayıran tek bilimsel kalkandır.” — **R. A. Fisher geleneği ve ICH E9 ilkesi***

Bu modül, **Biyoistatistik** akademik birikimini klinik araştırmalar, ilaç ruhsatlandırma, halk sağlığı ve biyomedikal veri bilimi sektörlerinde geçerli küresel standartlara (ICH, CDISC, FDA/EMA, STROBE, CONSORT), mesleki sertifikasyonlara ve denetime hazır bir uygulama portfolyosuna dönüştürmek için hazırlanmıştır.

---

## 1. Küresel Standartlar ve Sertifikasyon Matrisi

| Kategori | Standart / Sertifikasyon | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **Klinik İstatistik İlkeleri** | **ICH E9 / E9(R1)** | ICH | Klinik araştırmalarda istatistiksel ilkeler, estimand çerçevesi ve duyarlılık analizleri. |
| **İyi Klinik Uygulamalar** | **ICH E6(R3) GCP** | ICH | İnsan gönüllü güvenliği, protokol uyumu ve kaynak veri doğrulanabilirliği. |
| **Veri Standartları** | **CDISC (CDASH / SDTM / ADaM / Define-XML)** | CDISC | FDA/EMA/PMDA ruhsat başvurularında zorunlu klinik veri modelleme ve analiz veri setleri. |
| **Elektronik Kayıt ve İmza** | **21 CFR Part 11 / EU Annex 11** | FDA / EMA | Denetim izi (audit trail), erişim kontrolü ve valide edilmiş analiz yazılımı şartları. |
| **Gözlemsel ve Deneysel Raporlama** | **CONSORT / STROBE / PRISMA** | EQUATOR Network | Randomize kontrollü çalışma, kohort/vaka-kontrol ve meta-analiz şeffaflık rehberleri. |
| **Mesleki Sertifikasyon** | **ASA PStat / RSS CStat / SAS Clinical Trials Programmer** | ASA / RSS / SAS | Biyoistatistikçi ve klinik programcı yeterlilik belgeleri. |

---

## 2. Alan-Özgü Teknik Standartların Derinlemesine İncelenmesi

### 2.1 ICH E9(R1) Estimand Çerçevesi
Klinik çalışmalarda tedavi etkisinin belirsizliğe yer bırakmayacak biçimde tanımlanması için beş temel bileşen zorunludur:
1. **Hedef popülasyon (Population):** Dahil etme/dışlama kriterleriyle tanımlı hasta grubu.
2. **Tedavi koşulu (Treatment):** Karşılaştırılan aktif ilaç ve kontrol/plasebo rejimi.
3. **Uç nokta / Değişken (Variable):** Sağkalım süresi, HbA1c değişimi veya olay insidansı.
4. **Araya giren olay stratejisi (Intercurrent Events):** Tedaviyi bırakma, kurtarma ilacı alma veya ölüm gibi durumların *treatment policy*, *composite*, *hypothetical*, *while on treatment* veya *principal stratum* stratejilerinden hangisiyle ele alınacağı.
5. **Popülasyon düzeyi özet ölçüt (Summary Measure):** Tehlike oranı (HR), olasılıklar oranı (OR), ortalama fark ($\Delta\mu$).

### 2.2 CDISC Veri Akışı ve Analiz İzlenebilirliği
Düzenleyici otoriteye (FDA, EMA, TİTCK) sunulan her tablo, liste ve şekil (TLF) ham veriden tam izlenebilir (end-to-end traceability) olmalıdır:
- **CDASH:** Veri toplama formlarının (eCRF) standart alan adları.
- **SDTM:** Düzenli klinik gözlem verileri (`DM`, `AE`, `LB`, `VS`, `EX` alanları).
- **ADaM:** Doğrudan istatistiksel modele giren, türetilmiş analiz veri setleri (`ADSL`, `ADAE`, `ADTTE`, `ADLB`). Tek bir analiz modeli, ADaM tablosu üzerinden *one-proc-away* (tek işlemle üretilebilir) olmalıdır.
- **Define-XML ve ADRG:** Değişken türetme algoritmalarını makinece okunabilir biçimde belgeleyen üst veri katmanı.

### 2.3 Tekrarlanabilirlik, Çoklu Test ve Tip I Hata Kontrolü
Ruhsatlandırma dosyalarında tek birincil uç noktada genellikle iki yönlü $\alpha = 0.05$ anlamlılık eşiği kullanılır. Birden fazla birincil/ikincil uç nokta veya ara analiz (interim analysis) bulunduğunda aile-bazlı hata oranını (FWER) kontrol etmek için Bonferroni, Holm, Hochberg, hiyerarşik kapılama (gatekeeping) veya grup-ardışık (O'Brien–Fleming / Lan–DeMets alfa harcama fonksiyonu) yöntemleri İstatistiksel Analiz Planında (SAP) **veri körü kırılmadan önce** kilitlenir.

---

## 3. Örnek Sertifikasyon ve Sınav Hazırlık Planı

1. **Klinik Deneme Tasarımı ve Estimand (%30):** Randomizasyon, körleme, güç/örneklem büyüklüğü hesabı, grup-ardışık tasarımlar.
2. **Sağkalım ve Boylamsal Analiz (%25):** Kaplan–Meier, log-rank testi, Cox orantılı tehlikeler modeli, MMRM ve karışık etkiler.
3. **Düzenleyici Standartlar ve CDISC (%25):** ICH E9(R1), ICH E6, SDTM/ADaM kuralları, Pinnacle 21 doğrulama hataları.
4. **Raporlama Etiği ve Programlama (%20):** CONSORT/STROBE uyumu, SAS/R (tidyverse, survival) çift programlama (double programming) validasyonu.

---

## 4. Çözümlü Uygulama ve Denetim (Audit) Vakası

**Senaryo:** Faz III onkoloji klinik çalışmasında yeni bir immünoterapi ajanı (A kolu) standart kemoterapi (B kolu) ile genel sağkalım (OS) açısından karşılaştırılmaktadır. İç denetçi (QA/Biostatistics Auditor) veri kilidi öncesi üç kritik bulgu tespit etmiştir:
- **Bulgu 1:** B kolundaki hastaların %28'i hastalık progresyonu sonrası kurtarma amaçlı A ajanına geçiş (crossover) yapmıştır; SAP'ta buna ilişkin araya giren olay stratejisi belirtilmemiştir.
- **Bulgu 2:** `ADTTE` veri setinde sansürleme tarihi (`CNSR=1`) için son vizit tarihi yerine veritabanı kesim tarihi kullanılmıştır.
- **Bulgu 3:** İkincil uç nokta olan objektif yanıt oranı (ORR) için Bonferroni düzeltmesi yapılmadan $p = 0.032$ "anlamlı" olarak raporlanmıştır.

**Çözüm ve Düzeltici/Önleyici Faaliyet (CAPA):**
1. **Estimand ve Crossover Düzeltmesi:** İmmünoterapi geçişi gerçek klinik uygulamayı yansıtıyorsa *treatment policy* stratejisiyle birincil ITT (tedavi amaçlı) analiz korunur; ancak saf biyolojik etkiyi değerlendirmek için *Rank Preserving Structural Failure Time (RPSFT)* veya *Inverse Probability of Censoring Weights (IPCW)* duyarlılık analizleri SAP revizyonuna (veri kilidi öncesi versiyon kontrollü ek) dahil edilir.
2. **ADaM Sansürleme Hatası (Majör Bulgu):** Hayatta kaldığı bilinen son tarih yerine kesim tarihinin kullanılması sağkalım süresini yapay olarak uzatır ve tehlike oranını saptırır. `ADTTE` türetme kodu `ALVDT` (son canlı temas tarihi) kullanacak şekilde güncellenir, bağımsız ikinci programcı tarafından çift programlama (`PROC COMPARE` / `diffdf`) ile sıfır fark doğrulanır ve Pinnacle 21 raporu yeniden alınır.
3. **Çoklu Test ve Tip I Hata Düzeltmesi:** Birincil OS hipotezi reddedildiyse önceden tanımlı sabit sıralı (hierarchical) test prosedürü uygulanabilir; aksi hâlde SAP'ta önceden belirtilmemişse ORR sonucu *keşifsel (exploratory)* olarak yeniden etiketlenir ve nominal $p$-değeri ile %95 güven aralığı sunulur.

**Örnek Güç/Örneklem Hesabı Kontrolü:** İki kol arasında $\text{HR} = 0.72$, iki yönlü $\alpha = 0.05$ ($z_{0.975} = 1.96$), güç $1 - \beta = 0.85$ ($z_{0.85} = 1.036$) ve 1:1 tahsis ($p = 0.5$) için Schoenfeld formülü ile gereken toplam **ölüm olayı** sayısı:

$$D = \frac{(z_{1-\alpha/2} + z_{1-\beta})^2}{p(1-p)\,[\ln(\text{HR})]^2} = \frac{(1.96 + 1.036)^2}{0.25 \times [\ln(0.72)]^2} = \frac{8.976}{0.25 \times 0.1079} \approx 333\text{ olay}$$

Bu sayı, örneklem büyüklüğünün yalnızca hasta sayısına değil, takip süresi boyunca gözlenen olay sayısına bağlı olduğunu denetçiye nicel olarak kanıtlar.

---

## 5. Profesyonel Portfolyo Kontrol Listesi

- [ ] **Klinik Çalışma Protokolü ve SAP Taslağı:** ICH E9(R1) estimand tablosu ve örneklem büyüklüğü kodu içeren belge.
- [ ] **Mini SDTM → ADaM Dönüşüm Paketi:** Sentetik veriden `ADSL` ve `ADTTE` üreten, Define-XML özetli R/SAS deposu.
- [ ] **TLF Çıktı ve Çift Programlama Raporu:** Kaplan–Meier grafiği, Cox tablosu ve bağımsız doğrulama kaydı.
- [ ] **CONSORT / STROBE Kontrol Listesi:** Örnek bir epidemiyolojik çalışmanın eksiksiz raporlama denetimi.

---

## 6. Biyoistatistik Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | Junior Biostatistician / Clinical Statistical Programmer | SDTM/ADaM veri seti üretimi, TLF çıktıları, temel QC kontrolleri. |
| **Kıdemli (L5)** | Senior Biostatistician | SAP yazarlığı, örneklem büyüklüğü/simülasyon, FDA/EMA veri sorgularına yanıt. |
| **Kurmay (L6)** | Lead / Principal Biostatistician | Çok merkezli Faz III program yönetimi, DMC (Veri İzleme Komitesi) sunumları. |
| **Üst Düzey (L7+)** | Head of Biostatistics / Profesör | Düzenleyici strateji, uyarlanabilir/Bayesci klinik tasarım metodolojisi liderliği. |

---

## 7. Öz-Değerlendirme ve Sertifikasyon Sınav Soruları

1. ICH E9(R1) kapsamında *treatment policy* ile *hypothetical* araya giren olay stratejileri arasındaki temel farkı diyabet veya onkoloji çalışması üzerinden açıklayınız.
2. SDTM ve ADaM veri katmanlarının ayrılma nedenini, doğrudan SDTM üzerinden analiz yapmanın doğuracağı izlenebilirlik riskleriyle tartışınız.
3. Çoklu ara analiz yapılan bir klinik çalışmada her analizde düzeltilmemiş $\alpha = 0.05$ kullanılmasının kümülatif Tip I hata oranını nasıl şişirdiğini açıklayınız; O'Brien–Fleming alfa harcama fonksiyonunun neden erken durdurmaya karşı muhafazakâr olduğunu belirtiniz.
4. `PROC COMPARE` / bağımsız çift programlama doğrulamasında hangi değişken düzeyleri ve kayan nokta toleransları kritik hata sayılır?
5. Bir faz III çalışmada protokol dışı hasta çıkarma (per-protocol) analizinin birincil ITT analizinin yerini neden alamayacağını seçim yanlılığı açısından açıklayınız.

---

## 8. Kaynakça

- ICH (2019). *E9(R1) Addendum on Estimands and Sensitivity Analysis in Clinical Trials to the Guideline on Statistical Principles for Clinical Trials*. International Council for Harmonisation.
- CDISC (2021). *Analysis Data Model (ADaM) Implementation Guide v1.3 & SDTMIG v3.4*. Clinical Data Interchange Standards Consortium.
- FDA (2003). *Guidance for Industry: Part 11, Electronic Records; Electronic Signatures — Scope and Application*. U.S. Food and Drug Administration.
- Schulz, K. F., Altman, D. G., & Moher, D. (2010). CONSORT 2010 Statement: updated guidelines for reporting parallel group randomised trials. *BMJ*, 340, c332.
- Schoenfeld, D. A. (1983). Sample-size formula for the proportional-hazards regression model. *Biometrics*, 39(2), 499–503.
- Chow, S.-C., Shao, J., Wang, H., & Lokhnygina, Y. (2017). *Sample Size Calculations in Clinical Research* (3rd ed.). Chapman and Hall/CRC.
