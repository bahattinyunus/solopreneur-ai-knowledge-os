[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Akıllı Moleküler Mühendislik — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Molecular engineering** | Molecular engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 4.891 |
| 2 | **Protein yapısı** | Protein structure | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 160.451 |
| 3 | **Moleküler makine** | Molecular machine | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 4.724 |
| 4 | **Drug design** | Drug design | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 4.777 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Akıllı Moleküler Mühendislik"])
    B --> K1["Molecular engineering"]
    K1 -.-> K1_1("Engineering")
    K1 -.-> K1_2("Cheminformatics")
    B --> K2["Protein yapısı"]
    K2 -.-> K2_1("Protein")
    K2 -.-> K2_2("Organizma")
    B --> K3["Moleküler makine"]
    K3 -.-> K3_1("Nanoteknoloji")
    K3 -.-> K3_2("Kimya")
    B --> K4["Drug design"]
    K4 -.-> K4_1("Drug")
    K4 -.-> K4_2("Rational design")
```

---

## 1. Molecular engineering

![Molecular engineering](../../assets/lessons/molecular_engineering.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Molecular engineering is an emerging field of study concerned with the design and testing of molecular properties, behavior and interactions in order to assemble better materials, systems, and processes for specific functions. This approach, in which observable properties of a macroscopic system are influenced by direct alteration of a molecular structure, falls into the broader category of “bottom-up” design. This field is utmost relevant to Cheminformatics, when related to the research in the Computational Sciences.

Molecular engineering is highly interdisciplinary by nature, encompassing aspects of chemical engineering, materials science, bioengineering, electrical engineering, physics, mechanical engineering, and chemistry. There is also considerable overlap with nanotechnology, in that both are concerned with the behavior of materials on the scale of nanometers or smaller. Given the highly fundamental nature of molecular interactions, there are a plethora of potential application areas, limited perhaps only by one's imagination and the laws of physics. However, some of the early successes of molecular engineering have come in the fields of immunotherapy, synthetic biology, and printable electronics (see molecular engineering applications).

Molecular engineering is a dynamic and evolving field with complex target problems; breakthroughs require sophisticated and creative engineers who are conversant across disciplines. A rational engineering methodology that is based on molecular principles is in contrast to the widespread trial-and-error approaches common throughout engineering disciplines.

**Maddenin ana başlıkları:** History · Applications · Techniques and instruments used · Research / Education

**Komşu kavramlar:** [Engineering](https://en.wikipedia.org/wiki/Engineering) · [Cheminformatics](https://en.wikipedia.org/wiki/Cheminformatics) · [Computational science](https://en.wikipedia.org/wiki/Computational_science) · [Chemical engineering](https://en.wikipedia.org/wiki/Chemical_engineering) · [Materials science](https://en.wikipedia.org/wiki/Materials_science)

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Molecular_engineering) · CC BY-SA 4.0 — Görsel: Reneegas1 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Environmental_Transmission_Electron_Microscope.jpg)*

---

## 2. Protein yapısı

![Protein yapısı](../../assets/lessons/protein_structure.webp)

Proteinler her organizmada bulunan önemli bir makromolekül sınıfıdır. Proteinler, 20 farklı tip L-α-amino asitten meydana gelen polimerlerdir. Amino asitler birbiriyle reaksiyona girdikten sonra meydana gelen polimerde bu amino asitlerden arta kalan birimlere amino asit kalıntısı denir. 40 kalıntıdan daha kısa olan zincirler için protein yerine genelde peptit terimi kullanılır. Biyolojik fonksiyonlarını yerine getirebilmek için proteinler uzay içinde belli bir biçim alacak şekilde katlanırlar. Bu katlanmayı yönlendiren güçler, protein atomları arasındaki hidrojen bağı, iyonik etkileşimler, van der Waals kuvvetleri ve hidrofobik istiflenme gibi, kovalent olmayan etkleşimlerdir. Proteinlerin işlevlerini moleküler düzeyde anlayabilmek için genelde onları üç boyutlu yapısının çözülmesi gerekir. Protein yapısını çözmek için X-ışını kristalografisi ve NMR spektroskopisi kullanılır, bunlar yapısal biyolojinin başlıca yöntemleri arasında yer alır.

Proteinlerdeki amino asit kalıntı sayısı birkaç on ile birkaç bin arasında değişebilir. Bazı proteinler daha büyük yapıların protein altbirimidirler. Örneğin, binlerce aktin molekülü bir araya gelerek mikrofilamanları meydana getirir.

Bir protein biyolojik işlevini yerine getirirken tersinir bir yapısal değişiklik geçirebilir. Aynı proteinin alternatif yapıları farklı konformasyonlar olarak adlandırılır, bunlar arasındaki geçişlere konformasyon değişikliği denir.

**Maddenin ana başlıkları:** Protein kovalent yapısı ve stereokimyası · Protein yapısının düzeyleri · Bölgeler, motifler ve katlamalar · Protein katlanması · Protein yapı tespiti · Yapı sınıflandırması · Protein yapısı için berimsel öngörü

**Komşu kavramlar:** [Protein](https://tr.wikipedia.org/wiki/Protein) · [Organizma](https://tr.wikipedia.org/wiki/Organizma) · [Makromolekül](https://tr.wikipedia.org/wiki/Makromolek%C3%BCl) · [Amino asit](https://tr.wikipedia.org/wiki/Amino_asit) · [Polimer](https://tr.wikipedia.org/wiki/Polimer)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Protein_yap%C4%B1s%C4%B1) · CC BY-SA 4.0 — Görsel: Jmarchn, from Thomas Shafee · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Protein_structure_(full)-en.svg)*

---

## 3. Moleküler makine

![Moleküler makine](../../assets/lessons/molecular_machine.webp)

Moleküler makine veya nano makine, belirli uyaranlara (input/girdi) yanıt olarak yarı-mekanik hareketler (output/çıktı) üreten moleküler bileşenlerinin herhangi ayrık bir sayısıdır. Moleküler makine ifadesi çoğunlukla, daha genel olarak sadece makroskobik seviyede meydana gelen işlevleri taklit eden moleküller için kullanılır. Bunun yanında moleküler makineler terimi, moleküler çevirici inşa etme amacı güden ve son derece karmaşık bir dizi moleküler makinelerin mevcut olduğunun ileri sürüldüğü nanoteknoloji biliminde de yaygın olarak kullanılır. Moleküler makineler, sentetik ve biyolojik olarak iki geniş kategoriye ayrılabilir.

Kimyasal veya mekanik süreçlerin yer değişimlerini yönlendirme yeteneğine sahip bu moleküler sistemler, kimya ve nanoteknolojide potansiyel olarak önemli bir dal temsil eder. Bu süreçler sonucu aşamalı gradyan değişimleri oluştuğu için çok yararlı işler meydana getiren bu tür sistemler, tanımı gereği moleküler makinelere örnek gösterilirler.

**Maddenin ana başlıkları:** Tarihi

**Komşu kavramlar:** [Nanoteknoloji](https://tr.wikipedia.org/wiki/Nanoteknoloji) · [Kimya](https://tr.wikipedia.org/wiki/Kimya) · [Gradyan](https://tr.wikipedia.org/wiki/Gradyan)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Molek%C3%BCler_makine) · CC BY-SA 4.0 — Görsel: PKS615 · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Flagellar_Motor_Assembly.jpg)*

---

## 4. Drug design

![Drug design](../../assets/lessons/drug_design.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Drug design, often referred to as rational drug design or simply rational design, is the inventive process of finding new medications based on the knowledge of a biological target. The drug is most commonly an organic small molecule that activates or inhibits the function of a biomolecule such as a protein, which in turn results in a therapeutic benefit to the patient. In the most basic sense, drug design involves the design of molecules that are complementary in shape and charge to the biomolecular target with which they interact and therefore will bind to it. Drug design frequently but not necessarily relies on computer modeling techniques. This type of modeling is sometimes referred to as computer-aided drug design. Finally, drug design that relies on the knowledge of the three-dimensional structure of the biomolecular target is known as structure-based drug design. In addition to small molecules, biopharmaceuticals including peptides and especially therapeutic antibodies are an increasingly important class of drugs and computational methods for improving the affinity, selectivity, and stability of these protein-based therapeutics have also been developed.

**Maddenin ana başlıkları:** Definition · Drug targets · Computer-aided drug design · Types · Examples · Drug screening · Case studies · Criticism

**Komşu kavramlar:** [Drug](https://en.wikipedia.org/wiki/Drug) · [Rational design](https://en.wikipedia.org/wiki/Rational_design) · [Medications](https://en.wikipedia.org/wiki/Medications) · [Biological target](https://en.wikipedia.org/wiki/Biological_target) · [Small molecule](https://en.wikipedia.org/wiki/Small_molecule)

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Drug_design) · CC BY-SA 4.0 — Görsel: Boghog · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Drug_discovery_cycle.svg)*

---

## 📝 Çalışma Soruları

1. **Molecular engineering** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Molecular engineering** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Molecular engineering** ile **Engineering** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Protein yapısı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Protein yapısı** maddesinin «Protein kovalent yapısı ve stereokimyası» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Protein yapısı** ile **Protein** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Moleküler makine** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Moleküler makine** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Moleküler makine** ile **Nanoteknoloji** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Drug design** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Drug design** maddesinin «Definition» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Drug design** ile **Drug** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Molecular engineering**, **Protein yapısı**, **Moleküler makine**, **Drug design** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Akıllı Moleküler Mühendislik Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Akıllı Moleküler Mühendislik: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Akıllı Moleküler Mühendislik: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Akıllı Moleküler Mühendislik: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Akıllı Moleküler Mühendislik: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Akıllı Moleküler Mühendislik: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Akıllı Moleküler Mühendislik: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
