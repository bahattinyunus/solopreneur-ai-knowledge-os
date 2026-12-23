[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Yapay Zeka Destekli 3B Baskı — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Üç boyutlu baskı** | 3D printing | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 76.456 |
| 2 | **Fused filament fabrication** | Fused filament fabrication | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Generative design** | Generative design | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Stereolithography** | Stereolithography | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 9.248 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Yapay Zeka Destekli 3B Baskı"])
    B --> K1["Üç boyutlu baskı"]
    K1 -.-> K1_1("Üç boyutlu yazıcı")
    B --> K2["Fused filament fabrication"]
    K2 -.-> K2_1("3D printing")
    K2 -.-> K2_2("Thermoplastic")
    B --> K3["Generative design"]
    K3 -.-> K3_1("Iterative design")
    K3 -.-> K3_2("Art")
    B --> K4["Stereolithography"]
    K4 -.-> K4_1("3D printing")
    K4 -.-> K4_2("Prototype")
```

---

## 1. Üç boyutlu baskı

![Üç boyutlu baskı](../../assets/lessons/3d_printing.webp)

Üç boyutlu baskı; sanal ortamda tasarlanmış bir nesnenin polimer, kompozit veya reçine gibi malzemeler kullanılarak, ısıl ya da kimyasal yöntemlerle katı bir forma dönüştürülmesi sürecidir.

Bu işlemi gerçekleştiren cihazlara ise üç boyutlu yazıcı adı verilir. Baskılar, filament denilen birden fazla türde ham maddenin kullanılması ile yapılabilmektedir. Yaygın olarak kullanılan ham maddeler PLA ve ABS adı verilen sert plastiklerdir.

Farklı türlerde ve tekniklerde baskı yapabilen üç boyutlu yazıcılar vardır. En yaygın kullanıma sahip olan üç boyutlu yazıcıların çalışma prensibi bilgisayar ortamında hazırlanmış herhangi bir üç boyutlu nesnenin sanal olarak katmanlara bölünmesine ve her bir katmanının eritilen

ham madde dökülerek üst üste gelecek şekilde basılmasına dayanır.

### 🔎 Tarihçe

3B baskı konsepti ilk olarak Murray Leinster tarafından 1945 tarihli "Things Pass By" adlı kısa öyküsünde tanımlanmıştır: “Ama bu yapıcı (constructor) hem verimli hem de esnektir. Bu hareketli kola manyetronik plastikleri günümüzde evler ve gemiler yapmak için kullanılan malzemeyi besliyorum. Kol, foto-hücrelerle taradığı çizimleri takip ederek havada çizimler yapıyor. Ancak çizim kolunun ucundan plastik çıkıyor ve çıkarken sertleşiyor… yalnızca çizimleri takip ederek.”

Ayrıca Raymond F. Jones tarafından, Astounding Science Fiction dergisinin Kasım 1950 yılında yayımlanan "Mesleğin Araçları" adlı öyküsünde de tanımlanmıştır. Jones, öyküde buna "Moleküler püskürtme" adını vermiştir.

### 🔎 Genel ilkeler

Üç boyutlu tasarımlar bilgisayar ortamında CAD (Bilgisayar Destekli Tasarım) programları ile tasarlanabilir. Ayrıca herhangi bir obje üç boyutlu tarayıcılar ile taranıp sanal ortama üç boyutlu tasarım olarak geçirilebilir. Üç boyutlu tarama işlemi gerçek bir objenin analiz edilmesi ve veri toplanması ile yapılır. Bu sayede üç boyutlu taranan herhangi bir objenin dijital ikizini basmak mümkün hale gelmektedir.

Bilgisayar ortamında 3B tasarım yapmak deneyim gerektirebilir. Shapeways, Thingiverse bu tasarımların bulunabileceği web sitelerinden bazılardır. Bu web siteleri üzerinde birçok baskıya hazır üç boyutlu tasarım ücretsiz olarak indirilebilir ve basılabilir.

Konvansiyonel FDM tipi 3D yazıcılarda baskı işlemi bilgisayar ortamında başlayıp yazıcının baskıyı yapmasıyla tamamlanır.

**Maddenin ana başlıkları:** Tarihçe · Genel ilkeler · Kullanım alanları

**Komşu kavramlar:**

- [Üç boyutlu yazıcı](https://tr.wikipedia.org/wiki/%C3%9C%C3%A7_boyutlu_yaz%C4%B1c%C4%B1) — Üç boyutlu baskı; sanal ortamda tasarlanmış bir nesnenin polimer, kompozit veya reçine gibi malzemeler kullanılarak, ısıl ya da kimyasal yöntemlerle katı bir forma dönüştürülmesi sürecidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C3%9C%C3%A7_boyutlu_bask%C4%B1) · CC BY-SA 4.0 — Görsel: RepRapPro · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Robot_3D_print_timelapse_on_RepRapPro_Fisher.webm)*

---

## 2. Fused filament fabrication

![Fused filament fabrication](../../assets/lessons/fused_filament_fabrication.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Fused filament fabrication (FFF), also known as fused deposition modeling (with the trademarked acronym FDM), or filament freeform fabrication, is a 3D printing process that uses a continuous filament of a thermoplastic material. Filament is fed from a large spool through a moving, heated printer extruder head, and is deposited on the growing work. The toolhead, also known as printhead with the heated nozzle is controlled by a computer executing g-code files that are generated by a slicer which generates movements to match a 3D file. In one common design, the toolhead moves in two dimensions to deposit one horizontal plane, or layer, at a time; the work or the print head is then moved vertically by a small amount to begin a new layer. "Fused filament fabrication" was coined by the members of the RepRap project to give an acronym (FFF) that would be legally unconstrained in use.

Fused filament printing has in the 2010s–2020s been the most popular process (by number of machines) for hobbyist-grade 3D printing because of its relatively low cost and ease of use. Other techniques such as photopolymerisation and powder sintering may offer better results, but they are much more costly.

The 3D printer head or 3D printer extruder is a part in material extrusion additive manufacturing responsible for raw material melting or softening and forming it into a continuous profile.

### 🔎 History and spread

Fused deposition modeling was developed by S. Scott Crump, co-founder of Stratasys, in 1988.

The patent on FDM technology expired in 2009, so people could use this type of printing without asking or paying Stratasys for the right to do so. Soon after, a large industry of commercial FFF-based 3D printers could flourish. Additionally, there would be a litany of DIY and open-source 3D printer designs popular with amateurs and institutions, including designs produced by RepRap. The expiry of the patent has been credited for enabling a two-orders-of-magnitude price drop since this technology's creation.

As with Chevron's Techron, Stratasys still owns the trademark on the term "FDM," leading to the adoption of the alternative name FFF by RepRap and others.

### 🔎 Process

3D printing, also referred to as additive manufacturing (AM), involves manufacturing a part by depositing material layer by layer. There is a wide array of different AM technologies that can do this, including material extrusion, binder jetting, material jetting and directed energy deposition. These processes have varied types of extruders and extrude different materials to achieve the final product.

Fused filament fabrication uses material extrusion to print items, where a feedstock material is pushed through an extruder. In most fused filament fabrication 3D printing machines, the feedstock material comes in the form of a filament wound onto a spool.

The 3D printer liquefier is the component predominantly used in this type of printing. Extruders for these printers have a cold end and a hot end.

**Maddenin ana başlıkları:** History and spread · Process · Applications · Print head kinematics · Ambient temperature · Health

**Komşu kavramlar:**

- [3D printing](https://en.wikipedia.org/wiki/3D_printing) — 3D printing, also called additive manufacturing, is the construction of a three-dimensional object from a CAD model or a digital 3D model.
- [Thermoplastic](https://en.wikipedia.org/wiki/Thermoplastic) — A thermoplastic, or thermosoftening plastic, is any plastic polymer material that becomes pliable or moldable at a certain elevated temperature and solidifies upon cooling.
- [G-code](https://en.wikipedia.org/wiki/G-code) — G-code (abbreviation for geometric code; also called RS-274, standardized today in ISO 6983-1) is the most widely used computer numerical control (CNC) and 3D printing programming language.
- [RepRap](https://en.wikipedia.org/wiki/RepRap) — RepRap (a contraction of replicating rapid prototyper) is a project to develop low-cost 3D printers that can print most of their own components.
- [Stereolithography](https://en.wikipedia.org/wiki/Stereolithography) — Stereolithography (SLA or SL; also known as vat photopolymerisation, optical fabrication, photo-solidification, or resin printing) is a form of 3D printing technology used for creating models, prototypes, patterns, and…

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Fused_filament_fabrication) · CC BY-SA 4.0 — Görsel: John Abella · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Prusa_i3_3D_Printer_-_Reprap_-_Completed.jpg)*

---

## 3. Generative design

![Generative design](../../assets/lessons/generative_design.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Generative design is an iterative design process that uses software to generate outputs that fulfill a set of constraints iteratively adjusted by a designer. Whether a human, test program, or artificial intelligence, the designer algorithmically or manually refines the feasible region of the program's inputs and outputs with each iteration to fulfill evolving design requirements. By employing computing power to evaluate more design permutations than a human alone is capable of, the process is capable of producing an optimal design that mimics nature's evolutionary approach to design through genetic variation and selection. The output can be images, sounds, architectural models, animation, and much more. It is, therefore, a fast method of exploring design possibilities that is used in various design fields such as art, architecture, communication design, and product design.

Generative design has become more important, largely due to new programming environments or scripting capabilities that have made it relatively easy, even for designers with little programming experience, to implement their ideas. Additionally, this process can create solutions to substantially complex problems that would otherwise be resource-exhaustive with an alternative approach, making it a more attractive option for problems with a large or unknown solution set. It is also facilitated with tools in commercially available CAD packages. Not only are implementation tools more accessible, but also tools leveraging generative design as a foundation.

### 🔎 Use in architecture

Generative design in architecture is an iterative design process that enables architects to explore a wider solution space with more possibility and creativity. Architectural design has long been regarded as a wicked problem. Compared with traditional top-down design approach, generative design can address design problems efficiently, by using a bottom-up paradigm that uses parametric-defined rules to generate complex solutions. The solution itself then evolves to a good, if not optimal, solution. The advantage of using generative design as a design tool is that it does not construct fixed geometries, but take a set of design rules that can generate an infinite set of possible design solutions. The generated design solutions can be more sensitive, responsive, and adaptive to the problem.

### 🔎 Use in sustainable design

Generative design in sustainable design is an effective approach addressing energy efficiency and climate change at the early design stage, recognizing buildings contribute to approximately one-third of global greenhouse gas emissions and 30%-40% of total building energy use. It integrates environmental principles with algorithms, enabling exploration of countless design alternatives to enhance energy performance, reduce carbon footprints, and minimize waste.

A key feature of generative design in sustainable design is its ability to incorporate Building Performance Simulations (BPS) into the design process. Simulation programs such as EnergyPlus, Ladybug Tools,, and so on, combined with generative algorithms, can optimize design solutions for cost-effective energy use and zero-carbon building designs.

**Maddenin ana başlıkları:** Use in architecture · Use in sustainable design · Use in additive manufacturing

**Komşu kavramlar:**

- [Iterative design](https://en.wikipedia.org/wiki/Iterative_design) — Iterative design is a design methodology based on a cyclic process of prototyping, testing, analyzing, and refining a product or process.
- [Art](https://en.wikipedia.org/wiki/Art) — Art is a diverse range of human activity centered around works, crafted as an expression of creativity or imagination, which are expected to provide an audience with a worthwhile experience—generally, an experience of…
- [Artificial intelligence](https://en.wikipedia.org/wiki/Artificial_intelligence) — Artificial intelligence (AI) is the capability of computational systems to perform tasks typically associated with human intelligence, such as learning, reasoning, problem-solving, perception, and decision-making.
- [Algorithm](https://en.wikipedia.org/wiki/Algorithm) — In mathematics and computer science, an algorithm  is a finite sequence of mathematically rigorous instructions, typically used to solve a class of specific problems or to perform a computation.
- [Feasible region](https://en.wikipedia.org/wiki/Feasible_region) — In mathematical optimization and computer science, a feasible region, feasible set, or solution space is the set of all possible points (sets of values of the choice variables) of an optimization problem that satisfy…

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Generative_design) · CC BY-SA 4.0 — Görsel: Hartmut Bohnacker · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Generative_Design_Process.png)*

---

## 4. Stereolithography

![Stereolithography](../../assets/lessons/stereolithography.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Stereolithography (SLA or SL; also known as vat photopolymerisation, optical fabrication, photo-solidification, or resin printing) is a form of 3D printing technology used for creating models, prototypes, patterns, and production parts in a layer-by-layer fashion using photochemical processes by which light causes chemical monomers and oligomers to cross-link together to form polymers. Those polymers then make up the body of a three-dimensional solid. Research in the area had been conducted during the 1970s, but the term was coined by Chuck Hull in 1984 when he applied for a patent on the process, which was granted in 1986. Stereolithography can be used to create prototypes for products in development, medical models, and computer hardware, as well as in many other applications.

### 🔎 History

Stereolithography is an early and widely-used 3D printing technology. In the early 1980s, Japanese researcher Hideo Kodama first invented the modern layered approach to stereolithography by using ultraviolet light to cure photosensitive polymers. In 1984, just before Chuck Hull filed his own patent, Alain Le Mehaute, Olivier de Witte, and Jean Claude André, filed a patent for the stereolithography process. The French inventors' patent application was abandoned by the French General Electric Company (now Alcatel-Alsthom) and CILAS (The Laser Consortium). Le Mehaute believes that the abandonment reflects a problem with innovation in France.

The term “stereolithography” (Greek: stereo-solid and lithography) was coined in 1984 by Chuck Hull when he filed his patent for the process.

### 🔎 Technology

Stereolithography is an additive manufacturing process that, in its most common form, works by focusing an ultraviolet (UV) laser on to a vat of photopolymer resin. With the help of computer-aided manufacturing or computer-aided design (CAM/CAD) software, the UV laser is used to draw a pre-programmed design or shape on to the surface of the photopolymer vat. Photopolymers are sensitive to ultraviolet light, so the resin is photochemically solidified and forms a single layer of the desired 3D object. Then, the build platform lowers one layer and a blade recoats the top of the tank with resin. This process is repeated for each layer of the design until the 3D object is complete. Completed parts must be washed with a solvent to clean wet resin from their surfaces.

**Maddenin ana başlıkları:** History · Technology · Materials · Uses · Advantages and disadvantages

**Komşu kavramlar:**

- [3D printing](https://en.wikipedia.org/wiki/3D_printing) — 3D printing, also called additive manufacturing, is the construction of a three-dimensional object from a CAD model or a digital 3D model.
- [Prototype](https://en.wikipedia.org/wiki/Prototype) — A prototype is an early sample, model, or release of a product built to test a concept or process.
- [Pattern](https://en.wikipedia.org/wiki/Pattern) — A pattern is a regularity in the world, in human-made design, or in abstract ideas.
- [Monomer](https://en.wikipedia.org/wiki/Monomer) — A monomer ( MON-ə-mər; mono-, "one" + -mer, "part") is a molecule that can react together with other monomer molecules to form a larger polymer chain or two- or three-dimensional network in a process called…
- [Oligomer](https://en.wikipedia.org/wiki/Oligomer) — In chemistry and biochemistry, an oligomer  is a molecule that consists of a few repeating units which could be derived, actually or conceptually, from smaller molecules, monomers.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Stereolithography) · CC BY-SA 4.0 — Görsel: Paolo Cignoni · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Schematic_representation_of_Stereolithography.png)*

---

## 📝 Çalışma Soruları

1. **Üç boyutlu baskı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Üç boyutlu baskı** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Üç boyutlu baskı** ile **Üç boyutlu yazıcı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Fused filament fabrication** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Fused filament fabrication** maddesinin «History and spread» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Fused filament fabrication** ile **3D printing** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Generative design** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Generative design** maddesinin «Use in architecture» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Generative design** ile **Iterative design** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Stereolithography** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Stereolithography** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Stereolithography** ile **3D printing** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Üç boyutlu baskı**, **Fused filament fabrication**, **Generative design**, **Stereolithography** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Yapay Zeka Destekli 3B Baskı Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Yapay Zeka Destekli 3B Baskı: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Yapay Zeka Destekli 3B Baskı: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Yapay Zeka Destekli 3B Baskı: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Yapay Zeka Destekli 3B Baskı: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Yapay Zeka Destekli 3B Baskı: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Yapay Zeka Destekli 3B Baskı: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
