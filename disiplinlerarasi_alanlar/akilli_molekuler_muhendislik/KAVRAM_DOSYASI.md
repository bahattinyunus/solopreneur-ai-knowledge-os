[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Akıllı Moleküler Mühendislik — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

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

### 🔎 History

Molecular engineering was first mentioned in the research literature in 1956 by Arthur R. von Hippel, who defined it as "… a new mode of thinking about engineering problems. Instead of taking prefabricated materials and trying to devise engineering applications consistent with their macroscopic properties, one builds materials from their atoms and molecules for the purpose at hand." This concept was echoed in Richard Feynman's seminal 1959 lecture There's Plenty of Room at the Bottom, which is widely regarded as giving birth to some of the fundamental ideas of the field of nanotechnology. In spite of the early introduction of these concepts, it was not until the mid-1980s with the publication of Engines of Creation: The Coming Era of Nanotechnology by Drexler that the modern concepts of nano and molecular-scale science began to grow in the public consciousness.

### 🔎 Applications

Molecular design has been an important element of many disciplines in academia, including bioengineering, chemical engineering, electrical engineering, materials science, mechanical engineering and chemistry. However, one of the ongoing challenges is in bringing together the critical mass of manpower amongst disciplines to span the realm from design theory to materials production, and from device design to product development. Thus, while the concept of rational engineering of technology from the bottom-up is not new, it is still far from being widely translated into R&D efforts.

Molecular engineering is used in many industries. Some applications of technologies where molecular engineering plays a critical role:

Antibiotic surfaces (e.g. incorporation of silver nanoparticles or antibacterial peptides into coatings to prevent microbial infection)

**Maddenin ana başlıkları:** History · Applications · Techniques and instruments used · Research / Education

**Komşu kavramlar:**

- [Engineering](https://en.wikipedia.org/wiki/Engineering) — Engineering is the practice of systematically applying natural science and mathematics to design and improve systems, devices, or processes that solve problems under constraints.
- [Cheminformatics](https://en.wikipedia.org/wiki/Cheminformatics) — Cheminformatics (also known as chemoinformatics) refers to the use of computer and information science techniques—so called "in silico" techniques— alongside physical chemistry theory in application to a range of…
- [Computational science](https://en.wikipedia.org/wiki/Computational_science) — Computational science, also known as scientific computing, technical computing or scientific computation (SC), is a division of science, and more specifically the computer sciences, which uses advanced computing…
- [Chemical engineering](https://en.wikipedia.org/wiki/Chemical_engineering) — Chemical engineering is an engineering field which deals with the study of the operation and design of chemical plants as well as methods of improving production.
- [Materials science](https://en.wikipedia.org/wiki/Materials_science) — Materials science is an interdisciplinary field concerned with understanding the relationships between the structure of materials and their properties and using this knowledge to design materials for specific…

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Molecular_engineering) · CC BY-SA 4.0 — Görsel: Reneegas1 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Environmental_Transmission_Electron_Microscope.jpg)*

---

## 2. Protein yapısı

![Protein yapısı](../../assets/lessons/protein_structure.webp)

Proteinler her organizmada bulunan önemli bir makromolekül sınıfıdır. Proteinler, 20 farklı tip L-α-amino asitten meydana gelen polimerlerdir. Amino asitler birbiriyle reaksiyona girdikten sonra meydana gelen polimerde bu amino asitlerden arta kalan birimlere amino asit kalıntısı denir. 40 kalıntıdan daha kısa olan zincirler için protein yerine genelde peptit terimi kullanılır. Biyolojik fonksiyonlarını yerine getirebilmek için proteinler uzay içinde belli bir biçim alacak şekilde katlanırlar. Bu katlanmayı yönlendiren güçler, protein atomları arasındaki hidrojen bağı, iyonik etkileşimler, van der Waals kuvvetleri ve hidrofobik istiflenme gibi, kovalent olmayan etkleşimlerdir. Proteinlerin işlevlerini moleküler düzeyde anlayabilmek için genelde onları üç boyutlu yapısının çözülmesi gerekir. Protein yapısını çözmek için X-ışını kristalografisi ve NMR spektroskopisi kullanılır, bunlar yapısal biyolojinin başlıca yöntemleri arasında yer alır.

Proteinlerdeki amino asit kalıntı sayısı birkaç on ile birkaç bin arasında değişebilir. Bazı proteinler daha büyük yapıların protein altbirimidirler. Örneğin, binlerce aktin molekülü bir araya gelerek mikrofilamanları meydana getirir.

Bir protein biyolojik işlevini yerine getirirken tersinir bir yapısal değişiklik geçirebilir. Aynı proteinin alternatif yapıları farklı konformasyonlar olarak adlandırılır, bunlar arasındaki geçişlere konformasyon değişikliği denir.

### 🔎 Protein kovalent yapısı ve stereokimyası

Protein amino asitleri bir yoğunlaşma reaksiyonu ile birleşerek bir polipeptit zincir oluştururlar. Canlılarda bu reaksiyon çeviri denen bir süreç ile ribozomlarda gerçekleşir.

Ribozomlar tarafından imal edilen doğal proteinlerde bulunan 20 amino asit farklı fiziksel ve kimyasal özelliklere sahiptir. Taşıdıkları elektrostatik yük, hidrofobiklikleri, asit ayrışma katsayıları (pKa), büyüklükleri ve fonksiyonel grupları farklılık gösterir. Bu özellikler proteinlerin yapısını belirlemekte önemli rol oynar.

Her α-amino asitte bir omurga bölümü vardır ki bu tüm amino asit tiplerinde mevcuttur ve bir yan zincir vardır ki bu her amino asidin kendisine hastır. Amino asitlerin çoğunda alfa karbon atomu dört farklı kimyasal gruba bağlı olduğu için, kiraldir; bir tek glisin kiral değildir, çünkü yan zinciri bir hidrojen atomudur. Canlılarda bulunan proteinler, L-amino asitlerden oluşur.

### 🔎 Protein yapısının düzeyleri

Birincil yapı, bir polipeptit zincirin amino asit dizisidir. Birincil yapı peptit bağlarla bir arada durur, bunlar protein sentezi sırasında meydana gelir. Polipeptit zincirin iki ucu, uçlardaki serbest grubun cinsine bağlı olarak karboksil uç (veya C-uç) ve amino uç (veya N-uç) olarak adlandırılır. Amino asit kalınıtıları N-ucundan başlar, buradaki amino (NH2-group) grubu bir peptit bağı içinde yer almaz. Canlılarda bir proteinin birincil yapısı o proteini kodlayan gen tarafından belirlenir. DNA'daki belli bir nükleotit dizisi (bir gen) okunarak bir mRNA sentezlenir, mRNA da, çeviri olarak adlandırılan bir süreç sonucu, ribozomlar tarafından okunup, genin ürünü olan proteinin sentezlenmesini sağlar. Proteinin dizisi o proteine spesifiktir, proteinin yapısı ve fonksiyonunu belirler. Bir proteinin dizisi Edman yıkımı veya kütle spektrometresi gibi yöntemlerle belirlenebilir.

**Maddenin ana başlıkları:** Protein kovalent yapısı ve stereokimyası · Protein yapısının düzeyleri · Bölgeler, motifler ve katlamalar · Protein katlanması · Protein yapı tespiti · Yapı sınıflandırması · Protein yapısı için berimsel öngörü

**Komşu kavramlar:**

- [Protein](https://tr.wikipedia.org/wiki/Protein) — Proteinler, bir veya daha fazla uzun amino asit artık zincirini içeren büyük biyomoleküller ve makromolekül'lerdir.
- [Organizma](https://tr.wikipedia.org/wiki/Organizma) — Canlı ya da organizma, biyoloji ve ekolojide, yaşam fonksiyonlarını sürdürebilen, çevresine mümkün olduğunca uyum sağlayarak varlığını devam ettiren, basit yapı moleküllerinden ya da karmaşık organ sistemlerinden…
- [Makromolekül](https://tr.wikipedia.org/wiki/Makromolek%C3%BCl) — Makromolekül, küçük yapıtaşlarının yani monomerlerin polimerleşmesiyle (kovalent bağ ile bağlanmasıyla) oluşmuş çok büyük moleküler yapılardır.Örneğin amino asitlerin polimerleşmesiyle proteinler; şeker, fosfat asidi…
- [Amino asit](https://tr.wikipedia.org/wiki/Amino_asit) — Amino asitler (bazı kaynaklardaki yazılışıyla aminoasitler), proteinleri oluşturan temel yapı taşlarıdır.
- [Polimer](https://tr.wikipedia.org/wiki/Polimer) — Polimer, bir veya daha çok monomer türünden türetilen birçok tekrarlayan alt birimden oluşan çok büyük moleküllerden veya makromoleküllerden oluşan bir madde veya malzemedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Protein_yap%C4%B1s%C4%B1) · CC BY-SA 4.0 — Görsel: Jmarchn, from Thomas Shafee · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Protein_structure_(full)-en.svg)*

---

## 3. Moleküler makine

![Moleküler makine](../../assets/lessons/molecular_machine.webp)

Moleküler makine veya nano makine, belirli uyaranlara (input/girdi) yanıt olarak yarı-mekanik hareketler (output/çıktı) üreten moleküler bileşenlerinin herhangi ayrık bir sayısıdır. Moleküler makine ifadesi çoğunlukla, daha genel olarak sadece makroskobik seviyede meydana gelen işlevleri taklit eden moleküller için kullanılır. Bunun yanında moleküler makineler terimi, moleküler çevirici inşa etme amacı güden ve son derece karmaşık bir dizi moleküler makinelerin mevcut olduğunun ileri sürüldüğü nanoteknoloji biliminde de yaygın olarak kullanılır. Moleküler makineler, sentetik ve biyolojik olarak iki geniş kategoriye ayrılabilir.

Kimyasal veya mekanik süreçlerin yer değişimlerini yönlendirme yeteneğine sahip bu moleküler sistemler, kimya ve nanoteknolojide potansiyel olarak önemli bir dal temsil eder. Bu süreçler sonucu aşamalı gradyan değişimleri oluştuğu için çok yararlı işler meydana getiren bu tür sistemler, tanımı gereği moleküler makinelere örnek gösterilirler.

### 🔎 Tarihi

Biyolojik moleküler makineler, yaşamın sürdürülmesindeki hayati rolleri nedeniyle uzun yıllardır bilinmekte ve incelenmektedir ve benzer faydalı işlevselliğe sahip sentetik olarak tasarlanmış sistemler için ilham kaynağı olmuştur. 1950'lerde konformasyonel analizin veya karmaşık kimyasal yapıları analiz etmek için konformerlerin incelenmesinin ortaya çıkması, daha ileri uygulamalar için moleküler bileşenler içindeki göreceli hareketi anlama ve kontrol etme fikrini ateşledi. Bu, triptikenlerdeki aromatik halkaların rotasyonu gibi konformasyonel değişikliklerle karakterize edilen protomoleküler makinelerin yaratılmasına yol açtı. 1980 yılına gelindiğinde, bilim insanları dış uyaranlar yoluyla istenen konformasyonları elde edebildi ve bunu çeşitli uygulamalar için kullanabildi.

**Maddenin ana başlıkları:** Tarihi

**Komşu kavramlar:**

- [Nanoteknoloji](https://tr.wikipedia.org/wiki/Nanoteknoloji) — Nanoteknoloji, maddenin atomik, moleküler ayrıca supramoleküler seviyede kontrolüdür.
- [Kimya](https://tr.wikipedia.org/wiki/Kimya) — Kimya, maddelerin yapısını, özelliklerini, birleşimlerini, etkileşimlerini, tepkimelerini araştıran ve uygulayan bilim dalıdır.
- [Gradyan](https://tr.wikipedia.org/wiki/Gradyan) — Bir skaler alanın yön türevi (gradyan) artımın en çok olduğu yere doğru yönelmiş bir vektör alanını verir ve büyüklüğü değişimin en büyük değerine eşittir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Molek%C3%BCler_makine) · CC BY-SA 4.0 — Görsel: PKS615 · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Flagellar_Motor_Assembly.jpg)*

---

## 4. Drug design

![Drug design](../../assets/lessons/drug_design.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Drug design, often referred to as rational drug design or simply rational design, is the inventive process of finding new medications based on the knowledge of a biological target. The drug is most commonly an organic small molecule that activates or inhibits the function of a biomolecule such as a protein, which in turn results in a therapeutic benefit to the patient. In the most basic sense, drug design involves the design of molecules that are complementary in shape and charge to the biomolecular target with which they interact and therefore will bind to it. Drug design frequently but not necessarily relies on computer modeling techniques. This type of modeling is sometimes referred to as computer-aided drug design. Finally, drug design that relies on the knowledge of the three-dimensional structure of the biomolecular target is known as structure-based drug design. In addition to small molecules, biopharmaceuticals including peptides and especially therapeutic antibodies are an increasingly important class of drugs and computational methods for improving the affinity, selectivity, and stability of these protein-based therapeutics have also been developed.

### 🔎 Definition

The phrase "drug design" is similar to ligand design (i.e., design of a molecule that will bind tightly to its target). Although design techniques for prediction of binding affinity are reasonably successful, there are many other properties, such as bioavailability, metabolic half-life, and side effects, that first must be optimized before a ligand can become a safe and effective drug. These other characteristics are often difficult to predict with rational design techniques.

Due to high attrition rates, especially during clinical phases of drug development, more attention is being focused early in the drug design process on selecting candidate drugs whose physicochemical properties are predicted to result in fewer complications during development and hence more likely to lead to an approved, marketed drug.

### 🔎 Drug targets

A biomolecular target (most commonly a protein or a nucleic acid) is a key molecule involved in a particular metabolic or signaling pathway that is associated with a specific disease condition or pathology or to the infectivity or survival of a microbial pathogen. Potential drug targets are not necessarily disease causing but must by definition be disease modifying. In some cases, small molecules will be designed to enhance or inhibit the target function in the specific disease modifying pathway. Small molecules (for example receptor agonists, antagonists, inverse agonists, or modulators; enzyme activators or inhibitors; or ion channel openers or blockers) will be designed that are complementary to the binding site of target.

**Maddenin ana başlıkları:** Definition · Drug targets · Computer-aided drug design · Types · Examples · Drug screening · Case studies · Criticism

**Komşu kavramlar:**

- [Drug](https://en.wikipedia.org/wiki/Drug) — A drug is any chemical substance other than a nutrient or an essential dietary ingredient, which, when administered to a living organism, produces a biological effect.
- [Rational design](https://en.wikipedia.org/wiki/Rational_design) — In chemical biology and biomolecular engineering, rational design (RD) is an umbrella term which invites the strategy of creating new molecules with a certain functionality, based upon the ability to predict how the…
- [Medications](https://en.wikipedia.org/wiki/Medications) — Medication (also called medicament, medicine, pharmaceutical drug, medicinal product, medicinal drug, or simply drug) is a drug used to diagnose, cure, treat, or prevent disease.
- [Biological target](https://en.wikipedia.org/wiki/Biological_target) — A biological target is anything within a living organism to which some other entity (like an endogenous ligand or a drug) is directed and/or binds, resulting in a change in its behavior or function.
- [Small molecule](https://en.wikipedia.org/wiki/Small_molecule) — In molecular biology and pharmacology, a small molecule or micromolecule is a low molecular weight (≤ 1000 daltons) organic compound that may regulate a biological process, with a size on the order of 1 nm. Larger…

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
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
