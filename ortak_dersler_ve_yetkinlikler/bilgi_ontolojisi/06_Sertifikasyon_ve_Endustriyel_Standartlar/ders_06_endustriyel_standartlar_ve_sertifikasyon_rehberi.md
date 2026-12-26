[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Bilgi Ontolojisi: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Bilgi Ontolojisi · Kademe 06 Ders ve Uygulama Modülü*

> *“Kendi zihnini ve alışkanlıklarını yöneten insan, dış dünyanın dalgalanmaları karşısında sarsılmaz.” — **Marcus Aurelius***

Bu modül, **Bilgi Ontolojisi** akademik birikimini küresel semantik web ve kurumsal bilgi grafiği standartlarına (`W3C`, `ISO`), doğrulanabilir ontoloji mühendisliği pratiklerine ve yapay zekâ/kurumsal veri mimarisi kariyer portfolyosuna dönüştürmek için hazırlanmıştır.

---

## 1. Küresel Semantik Standartlar ve Sertifikasyon Matrisi

| Kategori | Standart / Çerçeve / Sertifika | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **Veri Modeli & Graf** | **RDF 1.1 & RDFS** | W3C | Özne–yüklem–nesne üçlüleriyle makinelerce okunabilir bilgi temsili |
| **Biçimsel Ontoloji** | **OWL 2 (DL / RL / QL / EL)** | W3C | Sınıf hiyerarşisi, mantıksal kısıtlar, çıkarsama (*reasoning*) ve tutarlılık denetimi |
| **Sorgulama & Doğrulama** | **SPARQL 1.1 & SHACL** | W3C | Bilgi grafiklerini sorgulama ve şekil/şema kısıtlarıyla veri kalitesi doğrulama |
| **Taksonomi & Sözlük** | **SKOS & Dublin Core** | W3C / DCMI | Kontrollü kelime dağarcığı, tezarus, üstveri ve dijital arşiv tanımları |
| **Üst-Seviye Ontoloji** | **ISO/IEC 21838 (BFO / DOLCE)** | ISO/IEC | Alanlar arası birlikte çalışabilirlik için temel ontolojik kategori standardı |
| **Web & Arama** | **Schema.org & JSON-LD** | Schema.org / W3C | Arama motorları ve kurumsal API'ler için yapılandırılmış veri işaretleme |
| **Bilgi Yönetimi** | **ISO 30401 (KMS) & FAIR İlkeleri** | ISO / GO FAIR | Kurumsal bilgi yönetim sistemi; bulunabilir, erişilebilir, birlikte çalışabilir, yeniden kullanılabilir veri |
| **İlgili Sertifikasyonlar** | **CDMP (DAMA) / Neo4j Certified Professional / GraphAcademy** | DAMA / Neo4j | Veri yönetişimi, üstveri yönetimi ve bilgi grafiği uygulama yetkinliği |

---

## 2. Ontoloji Mühendisliği Yaşam Döngüsü ve Kalite Kriterleri

Bir ontolojinin endüstriyel üretime alınabilmesi için yalnızca kavram listesi olması yeterli değildir; aşağıdaki mühendislik standartlarından geçmelidir:

1. **Yetkinlik Soruları (*Competency Questions*):** Tasarıma başlamadan önce ontolojinin hangi iş/araştırma sorularını yanıtlayacağı `SPARQL` karşılıklarıyla birlikte tanımlanır.
2. **Açık Dünya (OWA) vs. Kapalı Dünya (CWA) Disiplini:** `OWL` varsayılan olarak açık dünya varsayımı kullanır; eksik veri doğrulaması için `SHACL` kısıtları ayrıca yazılmalıdır.
3. **Mantıksal Tutarlılık Denetimi:** `HermiT`, `Pellet` veya `ELK` çıkarsama motorlarıyla (*reasoner*) çelişkili sınıf (*unsatisfiable class*) kalmadığı doğrulanır.
4. **Yeniden Kullanım ve Hizalama (*Alignment*):** Yeni sınıf tanımlamadan önce `FOAF`, `PROV-O` (köken/izlenebilirlik), `Time Ontology`, `DCAT` ve `BFO` gibi standart ontolojiler hizalanır (`owl:equivalentClass`, `skos:exactMatch`).
5. **Sürümleme ve Yönetişim:** Her ontoloji sürümü kalıcı URI (`w3id.org` veya kurumsal alan adı), `owl:versionIRI`, değişiklik notu ve lisans bilgisiyle yayınlanır.

---

## 3. Uygulamalı Atölye / Vaka Senaryosu: Kurumsal RAG ve Bilgi Grafiği Şeması Tasarımı

**Senaryo:** Bir üniversite araştırma merkezi, ders içerikleri, yönetmelikler, öğretim üyeleri ve laboratuvar ekipmanları hakkında doğru yanıt veren bir **GraphRAG** (Bilgi Grafiği destekli Yapay Zekâ) sistemi kurmak istemektedir. Mevcut vektör arama sistemi benzer kelimeleri eşleştirmekte ancak *"Hangi zorunlu dersin ön koşulu geçilmeden laboratuvar cihazına erişim izni verilmez?"* gibi çok adımlı ilişkisel sorularda hatalı yanıt üretmektedir.

**Uygulama Adımları:**
1. **Çekirdek Sınıflar ve İlişkiler:** `Ders`, `Program`, `OgretimUyesi`, `Ekipman`, `YonetmelikMaddesi` sınıfları ile `onKosuluVar`, `erisimGerektirir`, `yurutulur`, `dayanir` nesne özellikleri `OWL 2` (Turtle `.ttl` sözdizimi) ile tanımlanır.
2. **SHACL Veri Doğrulama Kapısı:** Her `Ders` örneğinin tam olarak 1 `dersKodu`, en az 1 `AKTS` değeri (pozitif tam sayı) ve geçerli bir `Program` bağlantısı içermesi zorunlu kılınır.
3. **Örnek Turtle ve SPARQL Doğrulaması:**

```turtle
@prefix zu: <https://example.org/zehra/ontology#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .

zu:Ders a owl:Class .
zu:Ekipman a owl:Class .
zu:onKosuluVar a owl:ObjectProperty ;
    rdfs:domain zu:Ders ;
    rdfs:range zu:Ders .
zu:erisimGerektirir a owl:ObjectProperty ;
    rdfs:domain zu:Ekipman ;
    rdfs:range zu:Ders .
```

4. **Kalite Testi:** 10 adet yetkinlik sorusu `SPARQL` sorgusuna dönüştürülür, `HermiT` ile mantıksal çelişki taraması yapılır ve `FAIR` uyumluluk kontrol listesi doldurulur.

---

## 4. Örnek Sertifikasyon ve Sınav Hazırlık Planı

1. **Veri Modelleme ve Semantik Temeller (%25):** Üçlüler (`RDF`), `URI/IRI`, `RDFS`, `SKOS` ve üst-seviye ontolojiler (`ISO 21838`).
2. **Biçimsel Temsil ve Mantık (%30):** `OWL 2` profilleri (`DL`, `RL`, `QL`, `EL`), tanım mantığı (*Description Logics*), kısıtlar ve çıkarsama.
3. **Sorgulama, Doğrulama ve Uygulama (%25):** `SPARQL 1.1`, `SHACL`, `JSON-LD`, `Protégé` ve bilgi grafiği veritabanları.
4. **Yönetişim ve Yapay Zekâ Entegrasyonu (%20):** `ISO 30401`, `FAIR`, `PROV-O` ve GraphRAG/LLM topraklama (*grounding*).

---

## 5. Profesyonel Portfolyo Kontrol Listesi

- [ ] **Yayınlanmış Bir Ontoloji (`.ttl` / `.owl`):** En az 20 sınıf, 15 ilişki, `Protégé` ekran çıktısı ve sıfır mantıksal çelişki raporu.
- [ ] **SHACL Şema Paketi:** Veri kalitesini doğrulayan en az 5 kısıt kuralı ve bilinçli hatalı test verisi.
- [ ] **SPARQL Sorgu Koleksiyonu:** 10 yetkinlik sorusuna karşılık gelen belgelenmiş sorgular.
- [ ] **Standart Eşleştirme Tablosu:** Kendi şemanızın `Schema.org`, `Dublin Core` veya `BFO` ile hizalanma haritası.
- [ ] **Kişisel Bilgi Grafiği:** Zettelkasten / Obsidian not ağında en az 25 atomik, bağlantılı ve etiketli kavram kartı.

---

## 6. Bilgi Ontolojisi Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Temel Seviye** | Taksonomi Uzmanı / Veri Kataloglama | Kontrollü sözlükler (`SKOS`), üstveri etiketleme ve veri temizliği |
| **İleri Seviye** | Ontoloji Mühendisi / Bilgi Grafiği Geliştirici | `OWL 2`, `SPARQL`, `SHACL` geliştirme ve kurumsal veri entegrasyonu |
| **Liderlik** | Semantik Mimar / Veri Yönetişimi Lideri | `ISO 30401`, `FAIR` stratejisi ve GraphRAG / yapay zekâ bilgi omurgası |
| **Uzman / Araştırmacı** | Baş Bilgi Mimarı / Bilim Ontolojisi Lideri | Disiplinlerarası üst-ontoloji standartlaştırması ve uluslararası komite katkısı |

---

## 7. Değerlendirme ve Öz-Sınama Soruları

1. `OWL` dünyasındaki *Açık Dünya Varsayımı (OWA)* nedeniyle *"Bir öğrencinin kayıtlı dersi görünmüyorsa dersi almamıştır"* sonucunu çıkaramamanın pratik etkisi nedir? Bu boşluğu `SHACL` nasıl kapatır?
2. `SKOS` taksonomisi ile `OWL 2` ontolojisi arasındaki ifade gücü farkını bir kurumsal kütüphane örneğinde açıklayın.
3. `ISO/IEC 21838` kapsamında *BFO* gibi bir üst-seviye ontoloji kullanmak iki farklı kurumun verisini birleştirirken ne tür kavramsal çatışmaları önler?
4. Büyük dil modellerinde (LLM) halüsinasyon riskini azaltmak için bilgi grafiği (`GraphRAG`) neden tek başına vektör benzerliğinden üstündür?
5. Bir ontolojide `owl:equivalentClass` yerine `skos:closeMatch` kullanmak hangi durumlarda daha güvenli bir mühendislik tercihidir?

---

## 8. Kaynakça

- W3C. (2012). *OWL 2 Web Ontology Language Document Overview (Second Edition)*. https://www.w3.org/TR/owl2-overview/
- W3C. (2014). *RDF 1.1 Primer* & *SPARQL 1.1 Query Language*. W3C Recommendations.
- W3C. (2017). *Shapes Constraint Language (SHACL)*. https://www.w3.org/TR/shacl/
- International Organization for Standardization. (2021). *ISO/IEC 21838-1/2 — Information technology — Top-level ontologies (TLO) & BFO*. ISO/IEC.
- International Organization for Standardization. (2018). *ISO 30401:2018 — Knowledge management systems — Requirements*. ISO.
- Arp, R., Smith, B., & Spear, A. D. (2015). *Building Ontologies with Basic Formal Ontology*. MIT Press.
- Allemang, D., Hendler, J., & Gandon, F. (2020). *Semantic Web for the Working Ontologist* (3rd ed.). ACM Books.
- Wilkinson, M. D., et al. (2016). The FAIR Guiding Principles for scientific data management and stewardship. *Scientific Data*, 3, 160018.
