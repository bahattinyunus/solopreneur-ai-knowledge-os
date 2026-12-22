[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🎓 Lisansüstü Literatür, Ampirik Araştırma ve Biçimsel Metodoloji
### *Yazılım Mühendisliği · Kademe 05 Ders ve Uygulama Modülü*

> *“Bilgiyi üretmek yetmez; yazılım mühendisliğinde iddiaların geçerlilik tehditlerini (threats to validity) dürüstçe ortaya koymak bilimsel yöntemin özüdür.”* — **Claes Wohlin et al.** (*Experimentation in Software Engineering*)

Bu modül, yazılım mühendisliği alanında lisansüstü araştırma yürütecek adaylara klasik literatürün eleştirel okumasını, ampirik araştırma tasarımını, biçimsel doğrulama metodolojilerini ve önde gelen akademik yayın standartlarını kazandırır.

---

## 1. Kanonik Lisansüstü Makale Okuma Listesi

| Yıl | Yazarlar | Makale Başlığı | Yayın Yeri | Çekirdek Katkı |
| :---: | :--- | :--- | :--- | :--- |
| 1972 | David L. Parnas | *On the Criteria to Be Used in Decomposing Systems into Modules* | CACM | Bilgi gizleme (information hiding) ilkesi ve değişime göre modüler ayrıştırma temeli. |
| 1987 | Frederick P. Brooks Jr. | *No Silver Bullet — Essence and Accident in Software Engineering* | IEEE Computer | Özsel ve arızi karmaşıklık ayrımı ile üretkenlik artışının yapısal sınırları. |
| 1994 | Leslie Lamport | *The Temporal Logic of Actions (TLA)* | ACM TOPLAS | Eşzamanlı ve dağıtık sistemlerin tek bir mantıksal çerçevede belirtimi ve doğrulanması. |
| 2002 | Daniel Jackson | *Alloy: A Lightweight Object Modelling Notation* | ACM TOSEM | İlişkisel mantık ve SAT çözücülerle hafif ağırlıklı otomatik tasarım analizi. |
| 2008 | C. Cadar, D. Dunbar, D. Engler | *KLEE: Unassisted and Automatic Generation of High-Coverage Tests* | OSDI | Sembolik yürütme (symbolic execution) ile yüksek kapsamlı otomatik test ve hata bulma. |
| 2015 | C. Newcombe et al. (AWS) | *How Amazon Web Services Uses Formal Methods* | CACM | Endüstriyel ölçekli dağıtık sistemlerde TLA+ kullanımının ince tasarım hatalarını yakalama gücü. |
| 2018 | N. Forsgren, J. Humble, G. Kim | *Accelerate: The Science of Lean Software and DevOps* | Ampirik Çalışma | DORA metrikleri üzerinden yazılım teslimat performansı ile örgütsel başarının istatistiksel ilişkisi. |

---

## 2. Ampirik ve Biçimsel Araştırma Metodolojisi

Yazılım mühendisliği araştırmaları, insan/örgüt faktörleriyle matematiksel doğrulamanın kesişiminde yer alır ve şu metodolojik güvenceleri gerektirir:

1. **Ampirik Yazılım Mühendisliği (Empirical SE):**
   - **Araştırma Desenleri:** Kontrollü deneyler, vaka çalışmaları (case studies), depo madenciliği (Mining Software Repositories — MSR) ve sistematik literatür taramaları (SLR).
   - **Geçerlilik Tehditleri (Threats to Validity):** Her çalışmada dört boyut ayrı ayrı tartışılır: *Yapı Geçerliliği (Construct)*, *İç Geçerlilik (Internal)*, *Dış Geçerlilik (External)* ve *Sonuç Geçerliliği (Conclusion)*.
   - **Kayıtlı Raporlar ve Açık Bilim:** Veri kümelerinin, analiz betiklerinin ve çoğaltma paketlerinin (replication package) Zenodo/GitHub üzerinde DOI ile arşivlenmesi.
2. **Biçimsel Yöntemler ve Program Analizi:**
   - **Model Kontrolü ve Teorem İspatı:** TLA+/TLC, SPIN, Coq ve Lean 4 kullanılarak protokol veya derleyici/algoritma değişmezlerinin makine tarafından doğrulanması.
   - **Statik ve Dinamik Analiz:** Soyut yorumlama (abstract interpretation), sembolik yürütme ve fuzzer karşılaştırmalarında standart kıyaslama kümelerinin (ör. Defects4J, SWE-bench, Magma) kullanılması.

<!-- uaos:literatur -->
### 📚 Güncel Literatür Taraması

Aşağıdaki çalışmalar **Yazılım mühendisliği** alanında 2020'den beri en çok atıf alanlardır. Literatür taramanıza bu beş çalışmayla başlayın; her biri için problem, yöntem ve bulguyu birer cümleyle özetleyin.

1. [SciPy 1.0: fundamental algorithms for scientific computing in Python](https://doi.org/10.1038/s41592-019-0686-2) — Pauli Virtanen, Ralf Gommers, Travis E. Oliphant ve 97 diğer. *Nature Methods*, 2020 · 59.021 atıf
2. [Array programming with NumPy](https://doi.org/10.1038/s41586-020-2649-2) — Charles R. Harris, KJ Millman, Stefan Johann Van Walt ve 23 diğer. *Nature*, 2020 · 38.570 atıf
3. [seaborn: statistical data visualization](https://doi.org/10.21105/joss.03021) — Michael Waskom. *The Journal of Open Source Software*, 2021 · 9.468 atıf
4. [The Astropy Project: Sustaining and Growing a Community-oriented Open-source Project and the Latest Major Release (v5.0) of the Core Package](https://doi.org/10.3847/1538-4357/ac7c74) — Adrian M. Price-Whelan, Pey Lian Lim, N. Earl ve 97 diğer. *The Astrophysical Journal*, 2022 · 7.467 atıf
5. [Machine Learning Testing: Survey, Landscapes and Horizons](https://doi.org/10.1109/tse.2019.2962027) — Jie M. Zhang, Mark Harman, Lei Ma ve 1 diğer. *IEEE Transactions on Software Engineering*, 2020 · 1.332 atıf

> Listenin tamamı: [Araştırma Gündemi](../ARASTIRMA_GUNDEMI.md) · Kaynak: OpenAlex (CC0)
<!-- /uaos:literatur -->

---

## 3. A* Düzeyi Konferanslar ve Hakemli Dergiler

- **Ana Yazılım Mühendisliği Konferansları:** ICSE (ACM/IEEE), FSE (ACM), ASE (IEEE/ACM), ISSTA (Test ve Analiz).
- **Biçimsel Yöntemler ve Programlama Dilleri:** CAV, FM, POPL, PLDI, OOPSLA.
- **Önde Gelen Dergiler:** *IEEE Transactions on Software Engineering (TSE)*, *ACM Transactions on Software Engineering and Methodology (TOSEM)*, *Empirical Software Engineering (EMSE)*, *Journal of Systems and Software (JSS)*.

---

## 4. Tez Önerisi (Thesis Proposal) Kontrol Listesi

- [ ] **Araştırma Soruları (RQ1–RQ3):** Açık, ölçülebilir ve seçilen metodolojiyle (ampirik veya biçimsel) doğrudan yanıtlanabilir sorular tanımlandı.
- [ ] **Sistematik Literatür Sentezi:** Son 5–10 yılın ICSE/FSE/ASE/TSE yayınları taranarak mevcut araç ve yöntemlerin eksik kaldığı boşluk kanıtlandı.
- [ ] **Geçerlilik Tehditleri Planı:** Örneklem yanlılığı, karıştırıcı değişkenler (confounding variables) ve genellenebilirlik sınırları için önlemler yazıldı.
- [ ] **Çoğaltma Paketi (Replication Package) Tasarımı:** Veri toplama, etiketleme rehberi, istatistiksel testler (ör. Wilcoxon, Cliff's Delta) ve kod paylaşım planı hazırlandı.
- [ ] **Etik Kurul ve Veri Gizliliği:** İnsan katılımcılı deneyler veya açık kaynak geliştirici verileri için etik onay ve anonimleştirme protokolü oluşturuldu.
