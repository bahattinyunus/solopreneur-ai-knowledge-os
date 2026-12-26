[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Moleküler Biyoloji ve Genetik: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Moleküler Biyoloji ve Genetik · Kademe 06 Ders ve Uygulama Modülü*

> *“Klinik ve endüstriyel genetikte tek bir baz okuma hatası ya da izlenemeyen bir PCR kontrolü, tüm tanısal ve terapötik kararı tersine çevirebilir.” — **Modern Moleküler Tanı ve Biyogüvenlik İlkeleri***

Bu modül, **Moleküler Biyoloji ve Genetik** akademik birikimini moleküler tanı laboratuvarları, biyofarmasötik üretim, klinik genomik/NGS, biyoinformatik ve biyoetik alanında geçerli küresel standartlara (ISO 15189, CLSI, ACMG/AMP, MIQE, GLP/GMP, ICH Q5/Q2, WHO Biyogüvenlik) ve mesleki sertifikasyonlara dönüştürmek için hazırlanmıştır.

---

## 1. Küresel Standartlar ve Sertifikasyon Matrisi

| Kategori | Standart / Sertifikasyon | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **Klinik Genetik ve Tanı Lab** | **ISO 15189:2022 / CAP / CLIA** | ISO / CAP / CMS | Tıbbi genetik ve moleküler tanı laboratuvarları için akreditasyon ve kalite standardı. |
| **PCR ve NGS Metodolojisi** | **MIQE Guidelines / CLSI MM03–MM22 / GATK Best Practices** | CLSI / Broad Inst. | RT-qPCR şeffaf raporlaması, NGS kütüphane QC, hizalama ve varyant çağırma. |
| **Varyant Sınıflandırma** | **ACMG/AMP 2015 / HGVS Nomenclature** | ACMG / AMP / HGVS | Germline varyantların (P, LP, VUS, LB, B) kanıt temelli klinik yorumu ve adlandırması. |
| **İyi Laboratuvar / Biyoüretim** | **OECD GLP / EU GMP (Annex 1 & 2) / ICH Q5** | OECD / EMA / ICH | Biyoteknolojik ilaçlar, aşılar, hücre/gen terapileri (ATMP) ve stabilite testleri. |
| **Biyogüvenlik ve Kalite** | **WHO Lab Biosafety Manual / ISO 13485 / IVDR** | WHO / ISO / AB | BSL-1..4 yalıtım, in vitro tanı (IVD) cihazları ve CRISPR/GMO biyorisk yönetimi. |
| **Mesleki Sertifikasyon** | **ABMGG / EBMG / ASCP MB / CBiol** | ACMG / ESHG / ASCP | Klinik moleküler biyolog, genetik danışman ve tıbbi tanı uzmanı sertifikaları. |

---

## 2. Alan-Özgü Teknik Standartların Derinlemesine İncelenmesi

### 2.1 RT-qPCR İçin MIQE ve ISO 15189 Kontrolleri
Nicel PCR (qPCR) verilerinin yayın ve klinik tanıda geçerli olabilmesi için **MIQE** ilkeleri aşağıdaki kontrolleri zorunlu kılar:
- **Reaksiyon Verimliliği ($E$):** Standart eğri eğiminden hesaplanan amplifikasyon verimliliği %90–110 aralığında ($R^2 \ge 0.985$) olmalıdır:

$$E = \left(10^{-1/\text{eğim}} - 1\right) \times 100\%$$

- **Kontrol Paneli:** Her plakada **NTC** (kalıpsız negatif kontrol — kontaminasyon), **NRT** (ters transkriptazsız kontrol — genomik DNA bulaşması), **IC** (iç kontrol — PCR inhibisyonu) ve **pozitif referans kontrol** yer almalıdır.
- **Referans Gen Stabilitesi:** $\Delta\Delta C_q$ normalizasyonunda tek bir "housekeeping" gene güvenmek yerine en az iki kararlı referans gen (geNorm/NormFinder) doğrulanmalıdır.

### 2.2 NGS Kalite Eşikleri ve ACMG/AMP Varyant Yorumlama
Klinik ekzom/hedef panel dizilemesinde (NGS) **Phred kalite skoru** ($Q = -10\log_{10} P_{\text{hata}}$) tipik olarak $\ge Q30$ ($P_{\text{hata}} \le 0.001$, yani baz başına $\ge \%99.9$ doğruluk), hedef bölge kapsama derinliği ise germline tanıda genelde ortalama $\ge 30\times\text{--}100\times$ (somatik onkoloji panellerinde $\ge 500\times$) istenir. Tespit edilen varyantlar **HGVS** notasyonuyla (ör. `NM_007294.4:c.68_69delAG (p.Glu23Valfs*17)`) yazılır ve **ACMG/AMP** 28 kanıt kriterine (*PVS1, PS1–4, PM1–6, PP1–5, BA1, BS1–4, BP1–7*) göre 5 sınıfa ayrılır: *Patojenik (P), Muhtemel Patojenik (LP), Klinik Önemi Belirsiz (VUS), Muhtemel Benign (LB), Benign (B)*.

### 2.3 Tek Yönlü Laboratuvar İş Akışı ve Veri Koruma (KVKK/GDPR)
PCR ve NGS laboratuvarlarında amplikon kontaminasyonunu önlemek için fiziksel olarak ayrılmış üç alan (*Pre-PCR temiz oda → Ekstraksiyon/Hazırlık → Post-PCR analiz*) ve **tek yönlü personel/malzeme akışı** zorunludur. Genomik veriler yeniden kimliklendirilebilir yüksek hassasiyetli kişisel veri olduğundan şifreleme, pseudonimizasyon ve aydınlatılmış onam **KVKK / GDPR** kapsamında denetlenir.

---

## 3. Örnek Sertifikasyon ve Sınav Hazırlık Planı

1. **Moleküler Genetik ve Hücre Biyolojisi (%25):** Replikasyon, gen ifadesi, epigenetik, CRISPR düzenleme ve RNA teknolojileri.
2. **Tanı Yöntemleri ve Validasyon (%25):** MIQE/qPCR, NGS boru hattı (FASTQ → BAM → VCF), Sanger doğrulama ve CLSI doğrulama.
3. **Varyant Yorumlama ve Biyoinformatik (%25):** ACMG/AMP kriterleri, HGVS, gnomAD/ClinVar kullanımı, FAIR veri.
4. **Kalite, Biyogüvenlik ve Biyoetik (%25):** ISO 15189, GLP/GMP, IVDR, BSL-1..4 ve KVKK/GDPR genomik veri etiği.

---

## 4. Çözümlü Uygulama ve Denetim (Audit) Vakası

**Senaryo:** Bir tıbbi genetik tanı laboratuvarı **ISO 15189 / CAP** denetiminde üç kritik noktada değerlendirilmiştir:
1. SARS-CoV-2 / viral yük RT-qPCR standart eğrisinde eğim **$-3.85$** olarak ölçülmüştür ve NTC kuyucuğunda $C_q = 36.2$ sinyali görülmüştür.
2. Kanser yatkınlık panelinde *BRCA1* geninde daha önce raporlanmamış bir *loss-of-function* (nonsense) varyant saptanmış; `gnomAD` toplum veritabanında alel frekansı $0$ (çok nadir/yok), *in silico* patojenite öngörücüleri zararlı ve hastanın klinik fenotipiyle uyumlu (ailesel meme/yumurtalık kanseri) bulunmuştur. Analist bunu yalnızca tek kanıtla "Patojenik" raporlamaya çalışmaktadır.
3. Aynı hafta RNA ekstraksiyonu için kullanılan `Post-PCR` mikropipeti, temiz `Pre-PCR` master-mix hazırlama odasına taşınmıştır.

**Çözüm ve Düzeltici/Önleyici Faaliyet (CAPA):**
1. **qPCR Verimliliği ve NTC Kontaminasyonu:** Verimlilik hesabı:

$$E = \left(10^{-1/(-3.85)} - 1\right) \times 100\% = \left(10^{0.2597} - 1\right) \times 100\% \approx \%81.9$$

%81.9 değeri kabul aralığının (**%90–110**) oldukça altındadır (muhtemelen inhibitör, hatalı seyreltme veya primer dimer/tasarım sorunu). Ayrıca NTC kuyucuğunda amplifikasyon ($C_q = 36.2$) amplikon veya çapraz kontaminasyon kanıtıdır. İlgili çalışma **geçersiz (invalid)** sayılır; primer/prob ve seyreltme serisi kontrol edilir, temiz çalışma alanı UV/sodyum hipoklorit ile dekontamine edilerek tüm analiz tekrarlanır.
2. **ACMG/AMP Kural Birleştirme Doğrulaması:**
   - **PVS1** (çok güçlü): *BRCA1* için fonksiyon kaybı bilinen hastalık mekanizmasıdır.
   - **PM2_Supporting** (destekleyici — güncel ClinGen SVI önerisi): gnomAD'da yok.
   - **PP4** (destekleyici — uygunsa): Özgül fenotip uyumu.
   - ACMG/AMP birleştirme kuralına göre `1 PVS1 + 1 PM (veya 2 PP)` = **Muhtemel Patojenik (LP)**; `1 PVS1 + 1 PM + 2 PP` (ör. ailede segregasyon PP1 dahil) gibi daha güçlü kanıt setiyle **Patojenik (P)** olur. Bu nedenle destekleyici kanıtların tam puanlanması belgelenir; aile segregasyon verisi yoksa abartılı sınıflandırmadan kaçınılarak **LP** olarak raporlanır ve rapor *doğrulayıcı Sanger/MLPA* notuyla imzalanır.
3. **Tek Yönlü Akış İhlali (Majör):** `Post-PCR` ekipmanın `Pre-PCR` alana taşınması laboratuvardaki tüm gelecek testleri amplikon bulaşması riskine sokar; ekipman derhâl karantinaya alınır, renk kodlama ve fiziksel kilit sistemi kurulur, personel CAPA eğitimi kaydedilir.

---

## 5. Profesyonel Portfolyo Kontrol Listesi

- [ ] **MIQE Uyumlu qPCR Analiz Defteri:** Standart eğri, verimlilik ($E$), erime eğrisi (melt curve) ve $\Delta\Delta C_q$ hata çubuklu raporu.
- [ ] **NGS Kalite ve Varyant Boru Hattı:** `FastQC`, `MultiQC`, kapsama grafiği ve örnek ACMG/AMP kanıt tablosu.
- [ ] **Biyogüvenlik ve Tek Yönlü İş Akışı SOP'si:** Pre/Post-PCR ayrımı, atık inaktivasyonu ve dökülme prosedürü.
- [ ] **IVDR / GLP Teknik Dosya Özeti:** Bir moleküler tanı testinin analitik duyarlılık (LOD), özgüllük ve kesinlik özeti.

---

## 6. Moleküler Biyoloji ve Genetik Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | Moleküler Tanı / QC / Biyoinformatik Uzmanı | DNA/RNA izolasyonu, qPCR/NGS yürütme, temel QC ve pipeline çalıştırma. |
| **Kıdemli (L5)** | Senior Scientist / Clinical Variant Scientist | ACMG yorumlama, CLSI validasyon, CRISPR/protein mühendisliği tasarımı. |
| **Kurmay (L6)** | QA / Regulatory Affairs Manager / Lab Direktörü | ISO 15189/CAP denetimleri, IVDR/FDA ruhsat dosyaları, ATMP stratejisi. |
| **Üst Düzey (L7+)** | Principal Scientist / CSO / Profesör | Yeni nesil gen terapileri, mRNA/hücre platformları ve klinik liderlik. |

---

## 7. Öz-Değerlendirme ve Sertifikasyon Sınav Soruları

1. RT-qPCR'da verimlilik eğiminin $-3.32$ olması neden tam olarak **%100** amplifikasyon verimliliğine karşılık gelir? Matematiksel olarak gösteriniz.
2. ACMG/AMP 2015 rehberinde **VUS (Klinik Önemi Belirsiz Varyant)** sonucunun klinik yönetimde "tedavi değiştirme gerekçesi" olarak kullanılmaması gerektiğini nedenleriyle açıklayınız.
3. NGS analizinde `Q30` skorunun olasılıksal anlamını hesaplayınız; düşük kapsama derinliğinde ($<10\times$) heterozigot bir varyantın yanlışlıkla kaçırılma olasılığını binom dağılımı ile yorumlayınız.
4. ISO 15189 ile ISO/IEC 17025 arasındaki temel kapsam farkını tıbbi örneklerin etik, raporlama ve klinik yorumlama gereksinimleri açısından açıklayınız.
5. Hücre ve gen terapileri (ATMP) üretiminde `EU GMP Annex 1` sterilite güvencesi ile geleneksel küçük moleküllü ilaç üretimi arasındaki temel kalite risk farklarını belirtiniz.

---

## 8. Kaynakça

- ISO (2022). *ISO 15189:2022 — Medical laboratories — Requirements for quality and competence*.
- Richards, S., Aziz, N., Bale, S., et al. (2015). Standards and guidelines for the interpretation of sequence variants (ACMG/AMP). *Genetics in Medicine*, 17(5), 405–424.
- Bustin, S. A., Benes, V., Garson, J. A., et al. (2009). The MIQE Guidelines: Minimum Information for Publication of Quantitative Real-Time PCR Experiments. *Clinical Chemistry*, 55(4), 611–622.
- CLSI (2019). *MM03: Molecular Diagnostic Methods for Infectious Diseases* & *MM09: Human Genetic Variation Testing*.
- WHO (2020). *Laboratory Biosafety Manual* (4th ed.). World Health Organization.
- ICH (2005–2023). *Q5A–Q5E Biotechnological Products Quality Guidelines*.
