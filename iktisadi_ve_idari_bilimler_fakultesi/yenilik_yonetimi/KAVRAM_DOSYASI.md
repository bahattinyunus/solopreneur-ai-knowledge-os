[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Yenilik Yönetimi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **İnovasyon** | Innovation | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Diffusion of innovations** | Diffusion of innovations | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Araştırma ve geliştirme** | Research and development | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Technology adoption life cycle** | Technology adoption life cycle | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Yenilik Yönetimi"])
    B --> K1["İnovasyon"]
    K1 -.-> K1_1("Ticaret")
    K1 -.-> K1_2("Hizmet")
    B --> K2["Diffusion of innovations"]
    K2 -.-> K2_1("Diffusion of Innovations")
    K2 -.-> K2_2("Innovation")
    B --> K3["Araştırma ve geliştirme"]
    K3 -.-> K3_1("OECD")
    B --> K4["Technology adoption life cycle"]
    K4 -.-> K4_1("Demographic")
    K4 -.-> K4_2("Psychological")
```

---

## 1. İnovasyon

![İnovasyon](../../assets/lessons/innovation.webp)

İnovasyon (günlük dilde yenilik), yeni yaratıcı fikirlerin veya buluşların ticaret, endüstri ve hizmet gibi ekonomik alanlara uygun hale getirilip uygulanmasıdır. Uluslararası ölçü standartları kurumu ISO, inovasyonu "değeri gerçekleştiren veya yeniden dağıtan yeni veya değiştirilmiş bir varlık" olarak tanımlamaktadır. Diğerlerinin farklı tanımları vardır; tanımlardaki ortak unsur yeniliğe, iyileştirmeye ve fikirlerin veya teknolojilerin yayılmasına odaklanmaktır.

Bir diğer tanımıyla, gözle görülür açık ihtiyaçların çözümüne yönelik sunulmuş yaratıcı çözümler süreci. İnovasyonun tanımı konusunda, uluslararası düzeyde kabul gören kaynakların başında OECD ile Avrupa İstatistik Kurumu'nun birlikte yayınladığı Oslo Kılavuzu gelir. Kılavuzun halen yürürlükte olan 2005 sürümünde inovasyon aşağıdaki şekilde tanımlanır:

"İnovasyon, yeni veya önemli ölçüde değiştirilmiş ürün (ürün veya hizmet) veya sürecin; yeni bir pazarlama yönteminin veya iş uygulamalarında, iş yeri organizasyonunda veya dış ilişkilerde yeni bir organizasyonel yöntemin uygulanmasıdır."

### 🔎 Döngüsü

İnovasyon, yeni fikirleri (ürün, metot veya hizmet gibi) değer yaratan çıktılara dönüştürme sürecidir. Bu süreç iki temel basamaktan oluşur. İnovasyon sürecini başlatması bakımından önem arz eden ilk basamak, yeni ve yaratıcı fikirlerin ortaya çıkmasıdır. Emek ve yatırım gerektiren ikinci basamak ise ortaya çıkartılan yeni ve yaratıcı fikirlerin ticarileştirilmesi, başka bir deyişle katma değer yaratan ürün, metot veya hizmetlere dönüştürülmesidir.

### 🔎 Sistemi

İnovasyon, bir ülke için sürdürülebilir büyüme, toplumsal gönenç ve artan iş olanakları anlamına geldiğinden, inovasyon için gereken ortamın oluşturulması devletler için birinci öncelik olarak kabul edilir. Bu da başarıyla çalışan bir sistemin kurulmasını ve etkin politikaların tasarlanıp uygulanmasını gerektirir. İnovasyonda sistem yaklaşımı, hem bilginin üretilmesi hem de yayılarak uygulanması süreçlerini kapsadığından politikanın odağı, kurumlar arasındaki etkileşime dayanır. ‘Ulusal inovasyon sistemi’ bu kurumlar bütününü ve aralarındaki bilgi, finansman ve regülasyon akışını tanımlayan dinamik bir sistemi ifade eder.

**Maddenin ana başlıkları:** Döngüsü · Sistemi · Yönetimi

**Komşu kavramlar:**

- [Ticaret](https://tr.wikipedia.org/wiki/Ticaret) — Ticaret, malların/ürünlerin üretim sürecinden tüketimine kadar geçen zamanda, ekonomik değer taşıyan başka nesneler ile değiştirilmesi, alışı ve satışı anlamında kullanılmaktadır.
- [Hizmet](https://tr.wikipedia.org/wiki/Hizmet) — Hizmet, ekonomide fiziksel özelliğe sahip malın tersine, elle tutulamayan ve saklanması mümkün olmayan, insan ihtiyaçlarının giderilmesine yönelik olarak üretilen veya organize edilen, turizm, haberleşme, danışmanlık…
- [ISO](https://tr.wikipedia.org/wiki/ISO) — Uluslararası Standardizasyon Örgütü (İngilizce: International Organization for Standardization; ISO), Uluslararası Elektroteknik Komisyonu'nun çalışma sahasına giren elektrik ve elektronik mühendisliği konuları…
- [OECD](https://tr.wikipedia.org/wiki/OECD) — Ekonomik Kalkınma ve İş Birliği Örgütü bazen de İktisadi İş Birliği ve Gelişme Teşkilatı (İngilizce: Organisation for Economic Co-operation and Development -OECD, Fransızca: Organisation de coopération et de…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C4%B0novasyon) · CC BY-SA 4.0 — Görsel: Levin C. Handy (per http://hdl.loc.gov/loc.pnp/cwpbh.04326) · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Edison_and_phonograph_edit2.jpg)*

---

## 2. Diffusion of innovations

![Diffusion of innovations](../../assets/lessons/diffusion_of_innovations.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Diffusion of innovations is a theory that seeks to explain how, why, and at what rate new ideas and technology spread. The theory was popularized by Everett Rogers in his book Diffusion of Innovations, first published in 1962. Rogers argues that diffusion is the process by which an innovation is communicated through certain channels over time among the participants in a social system. The origins of the diffusion of innovations theory are varied and span multiple disciplines. This concept has also influenced modern design and human-computer interaction.

Rogers proposes that five main elements influence the spread of a new idea: the innovation itself, adopters, communication channels, time, and a social system. This process relies heavily on social capital. The innovation must be widely adopted in order to self-sustain. Within the rate of adoption, there is a point at which an innovation reaches critical mass. In 1989, management consultants working at the consulting firm Regis McKenna, Inc. theorized that this point lies at the boundary between the early adopters and the early majority. This gap between niche appeal and mass (self-sustained) adoption was originally labeled "the marketing chasm".

The categories of adopters are innovators, early adopters, early majority, late majority, and laggards. Diffusion manifests itself in different ways and is highly subject to the type of adopters and innovation-decision process. The criterion for the adopter categorization is innovativeness, defined as the degree to which an individual adopts a new idea.

### 🔎 History

The concept of diffusion was first studied by the French sociologist Gabriel Tarde in late 19th century and by German and Austrian anthropologists and geographers such as Friedrich Ratzel and Leo Frobenius. The study of diffusion of innovations took off in the subfield of rural sociology in the midwestern United States in the 1920s and 1930s. Agriculture technology was advancing rapidly, and researchers started to examine how independent farmers were adopting hybrid seeds, equipment, and techniques. A study of the adoption of hybrid corn seed in Iowa by Ryan and Gross (1943) solidified the prior work on diffusion into a distinct paradigm that would be cited consistently in the future.

In 1962, Everett Rogers, a professor of rural sociology at Ohio State University, published his seminal work: Diffusion of Innovations.

### 🔎 Elements

The key elements in diffusion research are:

Studies have explored many characteristics of innovations. Meta-reviews have identified several characteristics that are common among most studies. These are in line with the characteristics that Rogers initially cited in his reviews.

Rogers describes five characteristics that potential adopters evaluate when deciding whether to adopt an innovation (his 'ACCORD' model):

Advantage: In what way is this innovation better than the alternatives?

Compatibility: How well does this innovation fit with existing values, patterns of behavior, or tools?

Complexity / Simplicity: The easier it is to learn or grasp, the faster it diffuses.

Observability: Are its benefits noticeable? If someone else is using the innovation, can I see it being used?

**Maddenin ana başlıkları:** History · Elements · Process · Decisions · Rate of adoption · Adopter categories · Failed diffusion · Heterophily and communication channels

**Komşu kavramlar:**

- [Diffusion of Innovations](https://en.wikipedia.org/wiki/Diffusion_of_Innovations) — Diffusion of Innovations is a 1962 book by Everett Rogers.
- [Innovation](https://en.wikipedia.org/wiki/Innovation) — Innovation is the practical implementation of ideas that result in the creation or improvements of goods or services.
- [Theory](https://en.wikipedia.org/wiki/Theory) — A theory is, in general, a set of propositions or ideas about something, developed in a variety of ways through any sort of reasoning.
- [Idea](https://en.wikipedia.org/wiki/Idea) — An idea (from the Greek word: ἰδέα (idea), meaning 'a form, or a pattern') is the result of thought.
- [Technology](https://en.wikipedia.org/wiki/Technology) — Technology is the application of conceptual knowledge to achieve practical goals, especially in a reproducible way.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Diffusion_of_innovations) · CC BY-SA 4.0 — Görsel: Rogers Everett · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Diffusion_of_ideas.svg)*

---

## 3. Araştırma ve geliştirme

![Araştırma ve geliştirme](../../assets/lessons/research_and_development.webp)

Araştırma ve geliştirme (veya kısaca Ar-Ge) OECD tarafından, "bilgi dağarcığını artırmak amacıyla sistematik olarak sürdürülen yaratıcı çalışma ve bu bilginin yeni uygulamalar yaratmak için kullanılması" olarak tanımlanmıştır. Araştırma ve geliştirmenin üç bölümü vardır:

Araştırma ve geliştirme, kültür, insan ve toplumun bilgisinden oluşan bilgi dağarcığının artırılması ve bunun yeni süreç, sistem ve uygulamalar tasarlamak üzere kullanılması için sistematik bir temelde yürütülen yaratıcı çalışmaları, çevre uyumlu ürün tasarımı veya yazılım faaliyetleri ile alanında bilimsel ve teknolojik gelişme sağlayan, bilimsel ve teknolojik bir belirsizliğe odaklanan, çıktıları özgün, deneysel, bilimsel ve teknik içerik taşıyan faaliyetleri kapsamaktadır.

Araştırma ve geliştirme; hem bir şirket, hem de bir ülke için yenilikçilik yoluyla büyüme ve gelişmenin başlıca bir unsurudur. Ar-Ge yapan kuruluşlar, üretkenliklerini ve üretim kalitelerini artırmak veya yeni ürün ve hizmetler yaratmak amacını güderler.

**Komşu kavramlar:**

- [OECD](https://tr.wikipedia.org/wiki/OECD) — Ekonomik Kalkınma ve İş Birliği Örgütü bazen de İktisadi İş Birliği ve Gelişme Teşkilatı (İngilizce: Organisation for Economic Co-operation and Development -OECD, Fransızca: Organisation de coopération et de…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ara%C5%9Ft%C4%B1rma_ve_geli%C5%9Ftirme) · CC BY-SA 4.0 — Görsel: Gorantek-en · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cycle_of_Research_and_Development.svg)*

---

## 4. Technology adoption life cycle

![Technology adoption life cycle](../../assets/lessons/technology_adoption_life_cycle.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

The technology adoption lifecycle is a sociological model that describes the adoption or acceptance of a new product or innovation, according to the demographic and psychological characteristics of defined adopter groups. The process of adoption over time is typically illustrated as a classical normal distribution or "bell curve". The model calls the first group of people to use a new product "innovators", followed by "early adopters". Next come the "early majority" and "late majority", and the last group to eventually adopt a product are called "laggards" or "phobics". For example, a phobic may only use a cloud service when it is the only remaining method of performing a required task, but the phobic may not have an in-depth technical knowledge of how to use the service.

The demographic and psychological (or "psychographic") profiles of each adoption group were originally specified by agricultural researchers in 1956:

innovators – had larger farms, were more educated, more prosperous and more risk-oriented

early adopters – younger, more educated, tended to be community leaders, less prosperous

early majority – more conservative but open to new ideas, active in community and influence to neighbors

late majority – older, less educated, fairly conservative and less socially active

laggards – very conservative, had small farms and capital, oldest and least educated

The model has subsequently been adapted for many areas of technology adoption in the late 20th century, for example in the spread of policy innovations among U.S. states.

### 🔎 Adaptations of the model

The model has spawned a range of adaptations that extend the concept or apply it to specific domains of interest.

In his book Crossing the Chasm, Geoffrey Moore proposes a variation of the original lifecycle. He suggests that for discontinuous innovations, which may result in a Foster disruption based on an s-curve, there is a gap or chasm between the first two adopter groups (innovators/early adopters), and the vertical markets.

Disruption as it is used today are of the Clayton M. Christensen variety. These disruptions are not s-curve based.

In educational technology, Lindy McKeown has provided a similar model (a pencil metaphor) describing the Information and Communications Technology uptake in education.

In medical sociology, Carl May has proposed normalization process theory that shows how technologies become embedded and integrated in health care and other kinds of organization.

### 🔎 Examples

One way to model product adoption is to understand that people's behaviors are influenced by their peers and how widespread they think a particular action is. For many format-dependent technologies, people have a non-zero payoff for adopting the same technology as their closest friends or colleagues. If two users both adopt product A, they might get a payoff a > 0; if they adopt product B, they get b > 0. But if one adopts A and the other adopts B, they both get a payoff of 0.

A threshold can be set for each user to adopt a product. Say that a node v in a graph has d neighbors: then v will adopt product A if a fraction p of its neighbors is greater than or equal to some threshold. For example, if v's threshold is 2/3, and only one of its two neighbors adopts product A, then v will not adopt A. Using this model, we can deterministically model product adoption on sample networks.

**Maddenin ana başlıkları:** Adaptations of the model · Examples · History

**Komşu kavramlar:**

- [Demographic](https://en.wikipedia.org/wiki/Demographic) — Demography (from Ancient Greek δῆμος (dêmos) 'people, society' and -γραφία (-graphía) 'writing, drawing, description') is the statistical study of human populations: their size, composition (e.g., ethnic group, age),…
- [Psychological](https://en.wikipedia.org/wiki/Psychological) — Psychology is the scientific study of the mind and behavior.
- [Normal distribution](https://en.wikipedia.org/wiki/Normal_distribution) — In probability theory and statistics, a normal distribution or Gaussian distribution is a type of continuous probability distribution for a real-valued random variable.
- [Innovators](https://en.wikipedia.org/wiki/Innovators) — Innovation is the practical implementation of ideas that result in the creation or improvements of goods or services.
- [Early adopter](https://en.wikipedia.org/wiki/Early_adopter) — An early adopter or lighthouse customer is an early customer of a given company, product, or technology.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Technology_adoption_life_cycle) · CC BY-SA 4.0 — Görsel: Jim McKeeth · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Innovation_Adoption_Curve.svg)*

---

## 📝 Çalışma Soruları

1. **İnovasyon** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **İnovasyon** maddesinin «Döngüsü» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **İnovasyon** ile **Ticaret** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Diffusion of innovations** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Diffusion of innovations** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Diffusion of innovations** ile **Diffusion of Innovations** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Araştırma ve geliştirme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Araştırma ve geliştirme** ile **OECD** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Technology adoption life cycle** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Technology adoption life cycle** maddesinin «Adaptations of the model» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Technology adoption life cycle** ile **Demographic** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **İnovasyon**, **Diffusion of innovations**, **Araştırma ve geliştirme**, **Technology adoption life cycle** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Yenilik Yönetimi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Yenilik Yönetimi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Yenilik Yönetimi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Yenilik Yönetimi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Yenilik Yönetimi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Yenilik Yönetimi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Yenilik Yönetimi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
