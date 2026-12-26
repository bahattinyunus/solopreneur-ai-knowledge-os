[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Biyoinformatik: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Biyoinformatik · Kademe 06 Ders ve Uygulama Modülü*

> *“Yaşam, moleküler bilginin termodinamik ve evrimsel zaman içinde ustaca orkestrasyonudur.” — **Francis Crick***

Bu modül, **Biyoinformatik** akademik birikimini klinik genomik, hesaplamalı ilaç keşfi ve biyoteknoloji endüstrisinde küresel ölçekte geçerli veri standartlarına, yazılım validasyon kurallarına, düzenleyici akreditasyonlara ve doğrulanabilir bir kariyer portfolyosuna dönüştürmek için hazırlanmıştır.

---

## 1. Küresel Biyoinformatik Standartları ve Sertifikasyon Matrisi

| Kategori | Standart / Sertifikasyon | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **Klinik Genomik Kalite** | **ISO 15189 & CAP / CLIA** | ISO / CAP / CMS | Klinik NGS laboratuvarlarında analitik doğruluk, varyant raporlama ve yeterlilik testleri. |
| **Varyant Sınıflandırma** | **ACMG/AMP 2015 Kılavuzu** | ACMG / AMP | Germline genetik varyantların 5 kademeli (patojenikten benigne) klinik yorum standardı. |
| **Sağlık Veri Değişimi** | **HL7 FHIR Genomics & GA4GH** | HL7 / GA4GH | VRS, Beacon v2, htsget ve EHR entegrasyonu için birlikte çalışabilir genomik API standardı. |
| **Tekrarlanabilir İş Akışı** | **Nextflow / Snakemake + CWL + GA4GH TRS** | Topluluk / GA4GH | Konteynerize (Docker/Singularity), sürüm-sabit ve denetlenebilir boru hattı yürütme. |
| **İyi Uygulamalar & Yazılım** | **21 CFR Part 11 / GAMP 5 / GLP** | FDA / ISPE / OECD | Denetim izi (audit trail), elektronik imza ve klinik çalışma yazılım validasyonu (IQ/OQ/PQ). |
| **Genomik Veri Gizliliği** | **GDPR / KVKK / HIPAA** | Düzenleyici Otoriteler | Özel nitelikli genetik verilerin psödonimizasyonu, güvenli erişimi ve yeniden kimliklendirme riski yönetimi. |
| **Açık Veri Standardı** | **FAIR (Findable, Accessible, Interoperable, Reusable)** | Force11 / ELIXIR | FASTQ/CRAM/VCF üstverilerinin (MIAME, MINSEQE) standart depolanması. |

---

## 2. Örnek Sertifikasyon ve Sınav Hazırlık Planı

1. **Dizileme Teknolojileri ve Algoritmik Temeller (%30):** Kısa/uzun okuma (Illumina, ONT, PacBio), hizalama (BWA-MEM2, minimap2), varyant çağırma (GATK HaplotypeCaller, DeepVariant) ve filogenetik.
2. **İstatistik, Biyoistatistik ve Yapay Zeka (%25):** Çoklu test düzeltmesi (FDR/Benjamini-Hochberg), diferansiyel ekspresyon (DESeq2/edgeR), parti etkisi (batch effect) giderme ve protein yapı tahmini.
3. **Klinik Standartlar ve İş Akışı Mühendisliği (%25):** ACMG kriterleri, VCF/BAM/CRAM formatları, Nextflow/Snakemake validasyonu, Docker sürüm sabitleme ve CI/CD testleri.
4. **Veri Gizliliği, Biyoetik ve Düzenleme (%20):** ISO 15189, 21 CFR Part 11, GDPR/KVKK genetik veri koruması ve klinik karar destek (SaMD) sınıflandırması.

---

## 3. Çözümlü Vaka Analizi: Klinik NGS Varyant Boru Hattı Validasyonu

**Senaryo:** Bir moleküler tanı merkezi, kalıtsal kanser paneli için yeni bir ekzom boru hattını (`FASTQ → FastQC/fastp → BWA-MEM2 → GATK4 → VEP`) rutin klinik kullanıma geçirmek istemektedir. ISO 15189 / CAP akreditasyon denetimi öncesinde doğrulama ekibi hangi nicel metrikleri ve kontrol örneklerini sunmalıdır?

**Çözüm ve Validasyon Protokolü:**
1. **Altın Standart Referans Küme:** NIST **GIAB (Genome in a Bottle — HG001/HG002)** yüksek-güvenilirlikli referans DNA örnekleri en az 3 farklı günde ve 2 farklı operatörle çalıştırılarak tekrarlanabilirlik (repeatability) ve yeniden üretilebilirlik (reproducibility) ölçülür.
2. **Nicel Performans Eşikleri:** `hap.py` ile SNV ve Indel kategorileri ayrı raporlanır:
   - SNV için Duyarlılık (Sensitivity / Recall) $\ge \%99.0$ ve Kesinlik (Precision / PPV) $\ge \%99.5$.
   - Indel için Duyarlılık $\ge \%95.0$ ve Kesinlik $\ge \%95.0$.
   - Örnek için ortalama derinlik $\ge 100\times$ ve hedef bölgelerin en az $\%98$'inde $\ge 30\times$ kapsama (uniformity).
3. **Kontaminasyon ve Örnek Karışması Kontrolü:** `VerifyBamID2` ile tahmini kontaminasyon oranı $< \%1.5$; cinsiyet/SNP parmak izi uyumu %100 olmalıdır.
4. **Sürüm ve Denetim İzi:** Referans genom (GRCh38), veritabanı sürümleri (gnomAD, ClinVar), Docker imaj SHA-256 özetleri ve her rapor için değiştirilemez SHA checksum manifest dosyası arşivlenir.

**Örnek Değerlendirme Hesabı:** Bir GIAB HG002 koşusunda SNV için `TP = 49{,}600`, `FN = 300`, `FP = 120` bulunmuşsa:
- $\mathrm{Recall} = \frac{49{,}600}{49{,}600 + 300} = 0.9940$ (**%99.40 — Geçer**).
- $\mathrm{Precision} = \frac{49{,}600}{49{,}600 + 120} = 0.9976$ (**%99.76 — Geçer**).
- $\mathrm{F1} = \frac{2 \times 0.9940 \times 0.9976}{0.9940 + 0.9976} = 0.9958$.

---

## 4. Profesyonel Portfolyo Kontrol Listesi

- [ ] **Konteynerize İş Akışı Deposu:** GitHub üzerinde `Nextflow` veya `Snakemake` + `Docker` ile çalışan, küçük test verili ve GitHub Actions CI testi geçen boru hattı.
- [ ] **Validasyon ve QC Raporu:** MultiQC çıktısı, kapsama grafiği ve `hap.py` hassasiyet/kesinlik tablosu içeren örnek validasyon dosyası.
- [ ] **Transkriptomik / Tek-Hücre Defteri:** Tekrarlanabilir Python (`scanpy`) veya R (`DESeq2`/`Seurat`) analiz defteri ve parti etkisi kontrolü.
- [ ] **ACMG Varyant Yorum Örneği:** En az 3 sentetik/kamusal ClinVar varyantının kanıt kodlarıyla (PVS1, PM2, PP3 vb.) gerekçelendirilmiş rapor taslağı.

---

## 5. Biyoinformatik Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | Bioinformatics Analyst / QC Specialist | NGS boru hattı işletimi, QC raporlama ve veri yönetimi. |
| **Kıdemli (L5)** | Senior Bioinformatics / Computational Biologist | Yeni algoritma/pipeline tasarımı, validasyon ve klinik destek. |
| **Kurmay (L6)** | Lead Bioinformatician / Clinical Genomics Manager | ISO 15189/CAP denetimi, mimari kararlar ve ekip yönetimi. |
| **Üst Düzey (L7+)** | Principal Scientist / Director of Data & Genomics | Çok-omik ilaç keşif platformları ve kurumsal strateji. |

---

## 6. Kaynakça

- Richards, S., et al. (2015). Standards and guidelines for the interpretation of sequence variants (ACMG/AMP). *Genetics in Medicine*, 17(5), 405–424.
- ISO. (2022). *ISO 15189:2022 Medical Laboratories — Requirements for Quality and Competence*.
- Jennings, L. J., et al. (2017). Guidelines for validation of next-generation sequencing-based oncology panels (AMP/CAP). *Journal of Molecular Diagnostics*, 19(3), 341–365.
- Wilkinson, M. D., et al. (2016). The FAIR Guiding Principles for scientific data management and stewardship. *Scientific Data*, 3, 160018.
- Zook, J. M., et al. (2019). An open resource for accurately benchmarking small variant and reference calls (GIAB). *Nature Biotechnology*, 37, 561–566.

---

## 7. Öz-Değerlendirme Soruları

1. Bir klinik NGS boru hattında yazılım sürümünü "latest" etiketiyle çalıştırmak neden ISO 15189 ve 21 CFR Part 11 uyumluluğunu ihlal eder?
2. `FASTQ` ve `CRAM` formatlarını depolama maliyeti, kayıpsızlık ve referans bağımlılığı açısından karşılaştırın.
3. RNA-seq diferansiyel ekspresyon analizinde ham sayımlar (raw counts) yerine doğrudan TPM değerleriyle DESeq2 çalıştırmak neden metodolojik olarak hatalıdır?
4. ACMG/AMP 2015 kılavuzuna göre gnomAD veri tabanında popülasyon frekansı beklenenden yüksek olan bir varyant hangi kanıt koduyla değerlendirilir?
5. Bir biyobanka verisindeki genetik bilginin "ad-soyad silinmiş olsa bile" neden anonim kabul edilemeyeceğini ve GDPR/KVKK risklerini açıklayın.
