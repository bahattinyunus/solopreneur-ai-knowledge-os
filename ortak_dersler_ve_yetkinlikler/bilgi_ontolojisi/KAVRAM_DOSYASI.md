[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Bilgi Ontolojisi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Ontoloji** | Ontology (information science) | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Semantic network** | Semantic network | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 14.281 |
| 3 | **Porphyrian tree** | Porphyrian tree | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Dewey Onlu Sınıflama Sistemi** | Dewey Decimal Classification | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 2.777 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Bilgi Ontolojisi"])
    B --> K1["Ontoloji"]
    K1 -.-> K1_1("Bilgi")
    K1 -.-> K1_2("Bilgisayar bilimi")
    B --> K2["Semantic network"]
    K2 -.-> K2_1("Knowledge base")
    K2 -.-> K2_2("Concept")
    B --> K3["Porphyrian tree"]
    K3 -.-> K3_1("Philosophy")
    K3 -.-> K3_2("Theory of categories")
    B --> K4["Dewey Onlu Sınıflama Sistemi"]
    K4 -.-> K4_1("Tarih")
    K4 -.-> K4_2("Bilim")
```

---

## 1. Ontoloji

![Ontoloji](../../assets/lessons/ontology_information_science.webp)

Bilgisayar bilimi ve bilgi biliminde ontoloji, kavramlar, veriler ve varlıklar arasındaki, özelliklerin ve ilişkilerin bir temsilini, resmî ismini ve tanımını içerir.

Her alan içerisinde, karmaşıklığı sınırlamak ve bilgileri (enformasyonu), veri ve bilgi olarak düzenlemek için ontolojiler yaratılır. Farklı alanlarda yeni ontolojiler geliştirildikçe, bu alanlardaki problemlerin çözülmesinin kolaylaşacağı umulmaktadır.

Google, Bilgi Grafiği (Knowledge Graph) girişimini başlattığından beri bilgi grafiği ifadesini genelleştirilmiş bir terim olarak kullanmak için önemli miktarda araştırma yapıldı. Bilgi grafiği terimi için net bir tanım olmamasına rağmen, bazen ontoloji ile eşanlamlı olarak kullanılır. Yaygın bir yorum, bir bilgi grafiğinin, varlıkların birbirine bağlı tanımlarının - gerçek dünya nesneleri, olaylar, durumlar veya soyut kavramlar - bir koleksiyonunu temsil ettiğidir. Ontolojilerin aksine, Google'ın Bilgi Grafiği gibi bilgi grafikleri genellikle daha az resmî anlambilimine sahip büyük hacimli bilgiler içerir. Bazı bağlamlarda, bilgi grafiği terimi, bir grafik olarak gösterilen herhangi bir bilgi tabanına atıfta bulunmak için kullanılır.

Günümüzde dijital veri ve kavramlar ile daha alakalı olan bu tanım aslen varlık felsefesi ile kökten bağlıdır ve felsefe tabanından doğmuştur. Başlıca örneklerden Sosyal Ontoloji veya Sanat Ontolojisi gösterilebilir.

**Komşu kavramlar:**

- [Bilgi](https://tr.wikipedia.org/wiki/Bilgi) — Bilgi, genellikle geçerliliği veya doğruluğu varsayılacak şekilde mümkün olan en yüksek kesinlik derecesi ile karakterize edilen, kişiler veya gruplar için mevcut olan bir dizi gerçek.
- [Bilgisayar bilimi](https://tr.wikipedia.org/wiki/Bilgisayar_bilimi) — Bilgisayar bilimi, bilgisayarların tasarımı ve kullanımı için temel oluşturan teori, deney ve mühendislik çalışmasıdır.
- [Bilgi bilimi](https://tr.wikipedia.org/wiki/Bilgi_bilimi) — Bilgi bilimi, bilgi kullanıcıları ve bu kullanıcıların bilgiye erişip kullanabilmelerini, bilgiyi ve bilginin süreçlerini inceleyen bilim dalıdır.
- [Kavram](https://tr.wikipedia.org/wiki/Kavram) — Kavram, nesnelerin ya da olayların ortak özelliklerini kapsayan ve bir ortak ad altında toplayan genel tasarımdır.
- [Veri](https://tr.wikipedia.org/wiki/Veri) — Veri (İng. ve Lat. datum; ç. data), ham (işlenmemiş) gerçek enformasyon parçacığına verilen addır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ontoloji_%28bilgi_bilimi%29) · CC BY-SA 4.0 — Görsel: Peter Shames & Joseph Skipper. NASA, JPL. · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:MBED_Top_Level_Ontology.jpg)*

---

## 2. Semantic network

![Semantic network](../../assets/lessons/semantic_network.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A semantic network, or frame network is a knowledge base that represents semantic relations between concepts in a network. This is often used as a form of knowledge representation. It is a directed or undirected graph consisting of vertices, which represent concepts, and edges, which represent semantic relations between concepts, mapping or connecting semantic fields. A semantic network may be instantiated as, for example, a graph database or a concept map. Typical standardized semantic networks are expressed as semantic triples.

Semantic networks are used in natural language processing applications such as semantic parsing and word-sense disambiguation. Semantic networks can also be used as a method to analyze large texts and identify the main themes and topics (e.g., of social media posts), to reveal biases (e.g., in news coverage), or even to map an entire research field.

### 🔎 History

Examples of the use of semantic networks in logic, directed acyclic graphs as a mnemonic tool, dates back centuries. The earliest documented use being the Greek philosopher Porphyry's commentary on Aristotle's categories in the third century AD.

In computing history, "Semantic Nets" for the propositional calculus were first implemented for computers by Richard H. Richens of the Cambridge Language Research Unit in 1956 as an "interlingua" for machine translation of natural languages. Although the importance of this work and the CLRU was only belatedly realized.

Semantic networks were also independently implemented by Robert F. Simmons and Sheldon Klein, using the first order predicate calculus as a base, after being inspired by a demonstration of Victor Yngve.

### 🔎 Basics of semantic networks

A semantic network is used when one has knowledge that is best understood as a set of concepts that are related to one another.

Most semantic networks are cognitively based. They also consist of arcs and nodes which can be organized into a taxonomic hierarchy. Semantic networks contributed ideas of spreading activation, inheritance, and nodes as proto-objects.

**Maddenin ana başlıkları:** History · Basics of semantic networks · Examples · Software tools

**Komşu kavramlar:**

- [Knowledge base](https://en.wikipedia.org/wiki/Knowledge_base) — In computer science, a knowledge base (KB) is a set of sentences, each sentence given in a knowledge representation language, with interfaces to tell new sentences and to ask questions about what is known, where either…
- [Concept](https://en.wikipedia.org/wiki/Concept) — A concept is a fundamental unit of cognition that classifies things and captures features they share.
- [Undirected graph](https://en.wikipedia.org/wiki/Undirected_graph) — In discrete mathematics, particularly in graph theory, a graph is a structure consisting of a set of objects where some pairs of the objects are in some sense "related". The objects are represented by abstractions…
- [Directed graph](https://en.wikipedia.org/wiki/Directed_graph) — In mathematics, and more specifically in graph theory, a directed graph (or digraph) is a graph that is made up of a set of vertices connected by directed edges, often called arcs.
- [Semantic field](https://en.wikipedia.org/wiki/Semantic_field) — In linguistics, a semantic field is a related set of words grouped semantically (by meaning) that refers to a specific subject.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Semantic_network) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Semantic_Net.svg)*

---

## 3. Porphyrian tree

![Porphyrian tree](../../assets/lessons/tree_of_porphyry.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

In philosophy (particularly the theory of categories), the Porphyrian tree (also spelled Porphyrean tree) or Tree of Porphyry is a classic device for illustrating a "scale of being" (Latin: scala praedicamentalis), attributed to the 3rd-century CE Greek Neoplatonist philosopher and logician Porphyry, and revived through the translations of Boethius.

Porphyry suggests the tree in the Isagoge, his introduction to Aristotle's Categories. Porphyry presented Aristotle's classification of categories in a way that was later adopted into tree-like diagrams of two-way divisions, which indicate that a species is defined by a genus and a differentia and that this logical process continues until the lowest species is reached, which can no longer be so defined. No illustrations or diagrams occur in editions of Porphyry's original work; diagrams were eventually made, and became associated with the scheme that Porphyry describes, following Aristotle.

Porphyry's Isagoge was originally written in Greek, but was translated into Latin in the early 6th century CE by Boethius. Translations by Boethius became the standard philosophical logic textbook in the Middle Ages, and theories of categories based on Porphyry's work were still being taught to students of logic until the late 19th century.

### 🔎 History

Philosopher James Franklin offers some history of the Porphyrian tree:

In medieval education, the standard introduction to Aristotle's works was via Porphyry's Isagoge, and division entered the educated consciousness in the form of 'Porphyry's Tree'. It is not clear that Porphyry himself, in the relevant passage, went any further than Aristotle in recommending division. But his brief comment was developed into the Tree by medieval logicians. It appears in William of Sherwood's Introduction to Logic and is given the name Arbor Porphyrii in the most popular medieval logic, Peter of Spain's Summulae Logicales. Linnaeus's system of static and discrete species was simply the result of filling in the abstract Tree with the names of actual species.

### 🔎 Example

The following Porphyrian tree consists of three columns of words; the middlemost (in boldface) contains the series of genera and species, and we can take it as analogous to the trunk of a tree. The extremes (the terms that jut out to the left and right), containing the differentiae, we can take as analogous to the branches of a tree:

The diagram shows the highest genus to be substance. (Whether substance is a highest genus, really, is not in question here: right now we are only going to discuss what the diagram shows, not whether what it shows is true or false.) The technical term for a highest substance is summum genus. So, substance is the summum genus as far as this diagram goes. The diagram shows that the genus substance has two differentia, namely, "thinking" and "extended." This indicates that there are two species of the genus substance, thinking substance and extended substance.

**Maddenin ana başlıkları:** History · Example

**Komşu kavramlar:**

- [Philosophy](https://en.wikipedia.org/wiki/Philosophy) — Philosophy (from Ancient Greek philosophía, lit. 'love of wisdom') is a systematic study of general and fundamental questions concerning topics like existence, knowledge, mind, reason, language, and value.
- [Theory of categories](https://en.wikipedia.org/wiki/Theory_of_categories) — In ontology, the theory of categories concerns itself with the categories of being: the highest genera or kinds of entities.
- [Logic](https://en.wikipedia.org/wiki/Logic) — Logic is the study of correct reasoning. It includes both formal and informal logic.
- [Boethius](https://en.wikipedia.org/wiki/Boethius) — Anicius Manlius Severinus Boethius, commonly known simply as Boethius (; Latin: Boetius; c. 480 – 524 AD), was a Roman senator, consul, magister officiorum, polymath, historian, and philosopher of the Early Middle Ages.
- [Isagoge](https://en.wikipedia.org/wiki/Isagoge) — The Isagoge (Greek: Εἰσαγωγή, Eisagōgḗ; ) or "Introduction to Aristotle's Categories", written by Porphyry in Greek and translated into Latin by Boethius, was the standard textbook on logic for at least a millennium…

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Porphyrian_tree) · CC BY-SA 4.0 — Görsel: Unknown authorUnknown author · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Porphyrian_Trees_Gallery.png)*

---

## 4. Dewey Onlu Sınıflama Sistemi

![Dewey Onlu Sınıflama Sistemi](../../assets/lessons/dewey_decimal_classification.webp)

Dewey Ondalık Sistemi, kitapları konularına göre sıralamanın bir yoludur. Genellikle Amerika Birleşik Devletleri ve diğer ülkelerdeki halk kütüphanelerinde ve okullarda kullanılır. Kitapları, 000'dan 999'a kadar sayılar kullanarak konuya göre rafa yerleştirir. Daha fazla ayrıntı için ondalık noktasının sağındaki sayıları kullandığı için "ondalık" olarak adlandırılır (örneğin Britanya Tarihi için 944.1). Her konunun kendi sayı grubu vardır. Sistem 1876 yılında Melvil Dewey tarafından oluşturulmuştur. Dewey Onlu Sınıflandırması olarak da adlandırılır. Sınıflandırma birçok kez değiştirilmiştir. En son değişiklik 2011 yılında 23 numara ile yapılmıştır. Küçük kütüphaneler için "Abridged Dewey" adı verilen daha küçük bir sınıflandırma da vardır.

Her konu 10 küçük, daha spesifik kategoriye ayrılmıştır.

000, Genel Eserler, Bilgisayar Bilimleri, Bilgi, Genel Çalışmalar

**Maddenin ana başlıkları:** Dünyada Yaygın Olan Diğer Bilgi sınıflama Sistemleri

**Komşu kavramlar:**

- [Tarih](https://tr.wikipedia.org/wiki/Tarih) — Tarih, geçmiş zamanın incelenmesi bilimidir. "Tarih", geçmişte yaşanan olayların incelenmesinin yanı sıra, bu olaylarla ilgili bilgilerin keşfi, toplanması, organizasyonu, sunumu ve yorumlanması ile ilgilenen…
- [Bilim](https://tr.wikipedia.org/wiki/Bilim) — Bilim veya ilim, nedensellik, merak ve amaç besleyen, olguları ve iddiaları deney, gözlem ve düşünce aracılığıyla sistematik bir şekilde inceleyen entelektüel ve uygulamalı disiplinler bütünüdür.
- [Coğrafya](https://tr.wikipedia.org/wiki/Co%C4%9Frafya) — Coğrafya; beşerî (insanî) sistemleri ve yeryüzünü araştıran, bunlar arasındaki ilişkiyi neden-sonuç ve dağılış ilkesine bağlı olarak inceleyen ve sorgulayan bir bilim dalıdır.
- [Felsefe](https://tr.wikipedia.org/wiki/Felsefe) — Felsefe veya düşünbilim; varlık, bilgi, değerler, gerçek, doğruluk, zihin ve dil gibi konularla ilgili soyut, genel ve temel problemlere ilişkin yapılan sistematik çalışmalardır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Dewey_Onlu_S%C4%B1n%C4%B1flama_Sistemi) · CC BY-SA 4.0 — Görsel: Skwanem · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:HK_Wan_Chai_Library_Inside_Bookcase_a.jpg)*

---

## 📝 Çalışma Soruları

1. **Ontoloji** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Ontoloji** ile **Bilgi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Semantic network** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Semantic network** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Semantic network** ile **Knowledge base** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Porphyrian tree** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Porphyrian tree** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Porphyrian tree** ile **Philosophy** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Dewey Onlu Sınıflama Sistemi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Dewey Onlu Sınıflama Sistemi** maddesinin «Dünyada Yaygın Olan Diğer Bilgi sınıflama Sistemleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Dewey Onlu Sınıflama Sistemi** ile **Tarih** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Ontoloji**, **Semantic network**, **Porphyrian tree**, **Dewey Onlu Sınıflama Sistemi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Bilgi Ontolojisi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Bilgi Ontolojisi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Bilgi Ontolojisi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Bilgi Ontolojisi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Bilgi Ontolojisi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Bilgi Ontolojisi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Bilgi Ontolojisi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
