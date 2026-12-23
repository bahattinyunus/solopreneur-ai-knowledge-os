[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Bağlam Mühendisliği (Context Engineering) — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Büyük dil modeli** | Large language model | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Transformer** | Transformer (deep learning) | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Knowledge graph** | Knowledge graph | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Attention** | Attention (machine learning) | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Bağlam Mühendisliği Context Engineering"])
    B --> K1["Büyük dil modeli"]
    K1 -.-> K1_1("Dil modeli")
    K1 -.-> K1_2("İngilizce")
    B --> K2["Transformer"]
    K2 -.-> K2_1("Derin öğrenme")
    K2 -.-> K2_2("Google")
    B --> K3["Knowledge graph"]
    K3 -.-> K3_1("Knowledge representation and reasoning")
    K3 -.-> K3_2("Knowledge base")
    B --> K4["Attention"]
    K4 -.-> K4_1("Machine learning")
    K4 -.-> K4_2("Attention")
```

---

## 1. Büyük dil modeli

![Büyük dil modeli](../../assets/lessons/large_language_model.webp)

Büyük dil modeli (BDM) (İngilizce: Large language model; LLM), genel amaçlı olarak dili anlama ve üretme becerisiyle öne çıkan bir yapay zekâ dil modelidir. BDM'ler bu yetenekleri, eğitimleri sırasında milyarlarca parametreyi öğrenebilmek için niceliksel olarak çok büyük miktarda veri kullanarak kazanır. Bu süreçte, aşırı derecede büyük hesaplama kaynakları tüketirler. BDM'ler, gelişmiş yapay sinir ağlarıdır (temelde dönüştürücüler) ve özdenetimli öğrenme veya yarı denetimli öğrenme yöntemleri kullanılarak eğitilirler.

BDM'ler özbağlanımlı dil modelleri olarak, bir giriş metnini alıp bir sonraki belirteci veya sözcüğü tekrar tekrar tahmin ederek çalışır. 2020 yılına kadar, bir modelin belirli görevleri gerçekleştirebilmesi için uyarlanmasının tek yolu ince ayardı. Ancak günümüzde GPT-3 gibi popüler olan daha büyük ölçekli modeller, benzer sonuçlar elde etmek için istem mühendisliğini kullanacak şekilde tasarlanmaya başlandı. BDM'lerin, insan dili derleminde bulunan sözdizimi, anlambilim ve ontoloji hakkında somut bilgi edinebilmenin yanı sıra, aynı zamanda derlemde yer alan hataları ve önyargıları da öğrendikleri düşünülmektedir.

### 🔎 Gelecek perspektifi

BDM'lerin çok modlu modeller ile birleşmesi, görsel, işitsel ve metinsel verilerle bütünleşik yapay zekâ sistemlerinin oluşmasını sağlayacaktır. Ayrıca, küçük ve verimli modellerin artmasıyla yerel cihazlarda kullanım olanakları genişlemektedir. BDM'ler, yapay genel zekâya (AGI) yönelik kritik bir basamak olarak değerlendirilmektedir.

**Maddenin ana başlıkları:** Uygulama alanları · Etik ve eleştiriler · Gelecek perspektifi

**Komşu kavramlar:**

- [Dil modeli](https://tr.wikipedia.org/wiki/Dil_modeli) — Dil modeli, kelimelerin dizileri üzerinde bir olasılık dağılımıdır.
- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Yapay sinir ağları](https://tr.wikipedia.org/wiki/Yapay_sinir_a%C4%9Flar%C4%B1) — Yapay sinir ağları (YSA), insan beyninin bilgi işleme tekniğinden esinlenerek geliştirilmiş bir sinir ağı ve bilgi işlem teknolojisidir.
- [GPT-3](https://tr.wikipedia.org/wiki/GPT-3) — Generative Pre-trained Transformer 3 (Türkçe: Üretken Ön İşlemeli Dönüştürücü 3) kısaca GPT-3, insanların yazdığı metinlere benzer içerik üretmek için derin öğrenmeyi kullanan özbağlanımlı dil modelidir.
- [Sözdizimi](https://tr.wikipedia.org/wiki/S%C3%B6zdizimi) — Sözdizim, söz dizimi ya da Fransızcadan ödünçleme biçimiyle sentaks, doğal dillerdeki cümle kurma ilke ve kurallarını inceleyen ve bu dildeki cümlelerin esnekliğini inceleyen dilbilim dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/B%C3%BCy%C3%BCk_dil_modeli) · CC BY-SA 4.0 — Görsel: Original: Alisneaky Vector: Zirguezi · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kernel_Machine.svg)*

---

## 2. Transformer

![Transformer](../../assets/lessons/transformer_deep_learning_architecture.webp)

Derin öğrenme alanında Transformer mimarisi, Google araştırmacıları tarafından geliştirilen ve çok başlı dikkat (multi-head attention) mekanizmasına dayanan bir derin öğrenme mimarisidir. İlk kez 2017 tarihli "Attention Is All You Need" başlıklı makale ile önerilmiştir. Metin verileri "token" adı verilen sayısal temsillere dönüştürülür ve her bir token, bir kelime gömme (embedding) tablosundan eşleme yapılarak bir vektöre çevrilir. Her katmanda, her bir token, bağlam penceresi içindeki diğer (maskelenmemiş) tokenlerle etkileşime girerek ilişkisel bilgileri çıkartır. Elde edilen dikkat çıktıları, tam bağlantılı ileri beslemeli katmana aktarılır; burada her token için ayrı ayrı uygulanan doğrusal dönüşümler ve aktivasyon fonksiyonlarıyla öğrenilen özellikler zenginleştirilir. Bu iki adımın ardışık olarak işlenmesi ile model önemli bilgileri öne çıkarırken gereksiz detayları filtrelemiş olur ve derin bağlamsal anlayış sağlanır.

**Komşu kavramlar:**

- [Derin öğrenme](https://tr.wikipedia.org/wiki/Derin_%C3%B6%C4%9Frenme) — Derin öğrenme (aynı zamanda derin yapılandırılmış öğrenme, hiyerarşik öğrenme ya da derin makine öğrenmesi) bir veya daha fazla gizli katman içeren yapay sinir ağları ve benzeri makine öğrenme algoritmalarını kapsayan…
- [Google](https://tr.wikipedia.org/wiki/Google) — Google LLC, internet araması, çevrim içi bilgi dağıtımı, reklam teknolojileri ve arama motorları için yatırımlar yapan çok uluslu Amerikan şirketidir.
- [Attention Is All You Need](https://tr.wikipedia.org/wiki/Attention_Is_All_You_Need) — Attention Is All You Need, Google tarafından 2017 yılında yayımlanan bir bilimsel makaledir.
- [Bilgisayarlı görü](https://tr.wikipedia.org/wiki/Bilgisayarl%C4%B1_g%C3%B6r%C3%BC) — Bilgisayarlı görü, bilgisayarların dijital görüntülerden veya videolardan nasıl bir anlam çıkarabileceğiyle ilgilenen disiplinler arası bilimsel bir alandır.
- [Doğal dil işleme](https://tr.wikipedia.org/wiki/Do%C4%9Fal_dil_i%C5%9Fleme) — Doğal Dil İşleme, yaygın olarak NLP (Natural Language Processing) olarak bilinen yapay zekâ ve dilbilim alt kategorisidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Transformer_%28derin_%C3%B6%C4%9Frenme_mimarisi%29) · CC BY-SA 4.0 — Görsel: dvgodoy · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Transformer,_full_architecture.png)*

---

## 3. Knowledge graph

![Knowledge graph](../../assets/lessons/knowledge_graph.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

In knowledge representation and reasoning, a knowledge graph is a knowledge base that uses a graph-structured data model or topology to represent and operate on data. Knowledge graphs are often used to store interlinked descriptions of entities – objects, events, situations or abstract concepts – while also encoding the free-form semantics or relationships underlying these entities.

Since the development of the Semantic Web, knowledge graphs have often been associated with linked open data projects, focusing on the connections between concepts and entities. They are also historically associated with and used by search engines such as Google, Bing, and Yahoo; knowledge engines and question-answering services such as WolframAlpha, Apple's Siri, and Amazon Alexa; and social networks such as LinkedIn and Facebook.

Recent developments in data science and machine learning, particularly in graph neural networks, representation learning, and machine learning, have broadened the scope of knowledge graphs beyond their traditional use in search engines and recommender systems. They are increasingly used in scientific research, with notable applications in fields such as genomics, proteomics, and systems biology.

### 🔎 History

In December 1968, the Human Resources Research Organization (HumRRO) delivered a presentation for the Society for General Systems Research's Annual Meeting in which they described the "Subject-Matter Map," and formalized the idea of representing knowledge as a graph. In 1972, the Austrian linguist Edgar W. Schneider cited HumRRO's presentation in his discussion of how to build modular instructional systems for courses, and coined the term "Knowledge Graph." In the late 1980s, the University of Groningen and University of Twente jointly began a project called Knowledge Graphs, focusing on the design of semantic networks with edges restricted to a limited set of relations, to facilitate algebras on the graph. In subsequent decades, the distinction between semantic networks and knowledge graphs was blurred.

### 🔎 Definitions

There is no single commonly accepted definition of a knowledge graph. Most definitions view the topic through a Semantic Web lens and include these features:

Flexible relations among knowledge in topical domains: A knowledge graph (i) defines abstract classes and relations of entities in a schema, (ii) mainly describes real world entities and their interrelations, organized in a graph, (iii) allows for potentially interrelating arbitrary entities with each other, and (iv) covers various topical domains.

General structure: A network of entities, their semantic types, properties, and relationships. To represent properties, categorical or numerical values are often used.

Supporting reasoning over inferred ontologies: A knowledge graph acquires and integrates information into an ontology and applies a reasoner to derive new knowledge.

**Maddenin ana başlıkları:** History · Definitions · Using a knowledge graph for reasoning over data

**Komşu kavramlar:**

- [Knowledge representation and reasoning](https://en.wikipedia.org/wiki/Knowledge_representation_and_reasoning) — Knowledge representation (KR) aims to model information in a structured manner to formally represent it as knowledge in knowledge-based systems whereas knowledge representation and reasoning (KRR, KR&R, or KR²) also…
- [Knowledge base](https://en.wikipedia.org/wiki/Knowledge_base) — In computer science, a knowledge base (KB) is a set of sentences, each sentence given in a knowledge representation language, with interfaces to tell new sentences and to ask questions about what is known, where either…
- [Data](https://en.wikipedia.org/wiki/Data) — Data ( DAY-tə, US also DAT-ə) is a collection of discrete or continuous values that conveys information, describing the quantity, quality, fact, statistics, other basic units of meaning, or simply sequences of symbols…
- [Data model](https://en.wikipedia.org/wiki/Data_model) — A data model is an abstract model that organizes elements of data and standardizes how they relate to one another and to the properties of real-world entities.
- [Topology](https://en.wikipedia.org/wiki/Topology) — Topology (from the Greek words τόπος, 'place, location', and λόγος, 'study') is the branch of mathematics concerned with the properties of a geometric object that are preserved under continuous deformations, such as…

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Knowledge_graph) · CC BY-SA 4.0 — Görsel: Jayarathina · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Conceptual_Diagram_-_Example.svg)*

---

## 4. Attention

![Attention](../../assets/lessons/attention_machine_learning.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

In machine learning, attention is a method that determines the importance of, or "attends to", each component in a sequence relative to the other components in that sequence. In natural language processing, importance is represented by weights assigned to each word in a sentence. More generally, attention encodes vectors called token embeddings across a fixed-width sequence that can range from tens to millions of tokens in size.

Earlier designs implemented the attention mechanism in a serial recurrent neural network (RNN) language translation system, but a more recent design, namely the transformer, removed the slower sequential RNN and relied more heavily on the faster parallel attention scheme, which has largely replaced RNN in frontier models since BERT, T5 and GPT.

Inspired by ideas about attention in humans, the attention mechanism was developed to address the weaknesses of using information from the hidden layers of recurrent neural networks. Recurrent neural networks favor information contained in words at the end of a sentence and thus deemed more recent, thereby tending to attenuate the significance and associated predictive weight assigned to information earlier in the sentence. Attention allows a token equal access to any part of a sentence directly, rather than only through the previous state.

### 🔎 History

Academic reviews of the history of the attention mechanism are provided in Niu et al. and Soydaner.

Selective attention in humans had been well studied in neuroscience and cognitive psychology. In 1953, Colin Cherry studied selective attention in the context of audition, known as the cocktail party effect.

In 1958, Donald Broadbent proposed the filter model of attention. Selective attention of vision was studied in the 1960s by George Sperling's partial report paradigm. It was also noticed that saccade control is modulated by cognitive processes, insofar as the eye moves preferentially towards areas of high salience. As the fovea of the eye is small, the eye cannot sharply resolve the entire visual field at once. The use of saccade control allows the eye to quickly scan important features of a scene.

### 🔎 Dot-product attention

Given three matrices: Q∈ℝm×dQ,K∈ℝn×dK and V∈ℝn×dV, the scaled dot-product attention is defined as:Attention(Q,K,V)=softmax(λQKT)V∈ℝm×dvwhere T denotes transpose and the softmax function is applied independently to every row of its argument. λ is a scalar. It is usually set to 1/dK.

The matrix Q contains m queries, while matrices K,V jointly contain n key-value pairs. Value vectors in matrix V are weighted using the weights resulting from the softmax operation, so that the rows of the m-by-dv output matrix are confined to the convex hull of the points in ℝdv given by the rows of V.

The attention mechanism without positional encoding is permutation-invariant.

For decoder self-attention, all-to-all attention is inappropriate, because during the autoregressive decoding process, the decoder cannot attend to future outputs that have yet to be decoded.

**Maddenin ana başlıkları:** History · Dot-product attention · Linear attention · Optimizations · Applications

**Komşu kavramlar:**

- [Machine learning](https://en.wikipedia.org/wiki/Machine_learning) — Machine learning (ML) is a process in the field of artificial intelligence where a computer system uses statistical algorithms, often neural networks, to encode underlying patterns from data and becomes able to…
- [Attention](https://en.wikipedia.org/wiki/Attention) — Attention is the concentration of awareness directed at some task or phenomenon while mostly excluding others.
- [Natural language processing](https://en.wikipedia.org/wiki/Natural_language_processing) — Natural language processing (NLP) is the processing of natural language information by a computer.
- [Recurrent neural network](https://en.wikipedia.org/wiki/Recurrent_neural_network) — In artificial neural networks, recurrent neural networks (RNNs) are designed for processing sequential data, such as text, speech, and time series, where the order of elements is important.
- [Hidden layer](https://en.wikipedia.org/wiki/Hidden_layer) — In artificial neural networks, a hidden layer is a layer of artificial neurons that is neither an input layer nor an output layer.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Attention_%28machine_learning%29) · CC BY-SA 4.0 — Görsel: Zhang, Aston and Lipton, Zachary C. and Li, Mu and Smola, Alexander J. · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Attention_mechanism_overview.svg)*

---

## 📝 Çalışma Soruları

1. **Büyük dil modeli** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Büyük dil modeli** maddesinin «Uygulama alanları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Büyük dil modeli** ile **Dil modeli** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Transformer** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Transformer** ile **Derin öğrenme** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Knowledge graph** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Knowledge graph** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Knowledge graph** ile **Knowledge representation and reasoning** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Attention** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Attention** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Attention** ile **Machine learning** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Büyük dil modeli**, **Transformer**, **Knowledge graph**, **Attention** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Bağlam Mühendisliği (Context Engineering) Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Bağlam Mühendisliği (Context Engineering): Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Bağlam Mühendisliği (Context Engineering): Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Bağlam Mühendisliği (Context Engineering): İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Bağlam Mühendisliği (Context Engineering): Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Bağlam Mühendisliği (Context Engineering): Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Bağlam Mühendisliği (Context Engineering): Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
