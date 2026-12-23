[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Biyoteknik Nanotıp — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Nanotıp** | Nanomedicine | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 49.178 |
| 2 | **Lipozom** | Liposome | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 79.334 |
| 3 | **Nanopartikül** | Nanoparticle | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 1.027.616 |
| 4 | **Drug delivery** | Drug delivery | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 242.606 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Biyoteknik Nanotıp"])
    B --> K1["Nanotıp"]
    K1 -.-> K1_1("Nanoteknoloji")
    K1 -.-> K1_2("Nanomalzemeler")
    B --> K2["Lipozom"]
    K2 -.-> K2_1("Çift katlı lipit katmanı")
    K2 -.-> K2_2("Vezikül")
    B --> K3["Nanopartikül"]
    K3 -.-> K3_1("Madde")
    K3 -.-> K3_2("Nanometre")
    B --> K4["Drug delivery"]
    K4 -.-> K4_1("Pharmaceutical")
    K4 -.-> K4_2("Therapeutic effect")
```

---

## 1. Nanotıp

![Nanotıp](../../assets/lessons/nanomedicine.webp)

Nanotıp ya da nanaomedikal, nanoteknolojinin tıbbi uygulamada kullanan, tarihi nanobilim anlayışlarını ve buluşları pratik uygulamaya dönüştüren tıp dalıdır. Nanotıp, nanomalzemelerin ve biyolojik cihazların tıbbi uygulamalarından nanoelektronik biyosensörlere ve hatta biyolojik makineler gibi moleküler nanoteknolojinin olası gelecekteki uygulamalarına kadar uzanır. Nanotıbbın güncel sorunları, nano-ölçekteki malzemelerin (yapısı nanometre ölçeğinde, yani bir metrenin milyarda biri olan malzemeler) toksisitesi ve çevresel etkisiyle ilgili endişelerdir.

Nanomedikal, yakın gelecekte değerli bir araştırma araçları ve klinik olarak yararlı cihazlar seti sunmayı amaçlamaktadır. Ulusal Nanoteknoloji Girişimi, gelişmiş ilaç verme sistemleri, yeni terapiler ve in vivo görüntüleme içerebilecek ilaç endüstrisinde yeni ticari uygulamalar beklemektedir. Nanomedikal araştırmaları, dört nanomedikal geliştirme merkezini destekleyen ABD Ulusal Sağlık Enstitüleri Ortak Fon programından fon almaktadır. Bu yeni bilim biçiminin fonlanmasının amacı, canlı dokuların biyolojik, biyokimyasal ve biyofiziksel mekanizmalarını daha da geliştirmektir. Günümüzde daha fazla tıp ve ilaç şirketi nanomedikal araştırma ve ilaçlara dahil olmaktadır. Bunlar arasında immünoloji ve fibrotik hastalıklar için ilaç verme sistemlerine odaklanan Bristol-Myers Squibb; COVID-19 aşısı ve mRNA terapötikleri üzerindeki çalışmalarıyla bilinen Moderna; ve kansere odaklanan ve şu anda hedeflenen hücreler üzerindeki radyasyonun etkisini artıran bir ilacı test aşamasında olan bir şirket olan Nanobiotix bulunmaktadır.

**Komşu kavramlar:**

- [Nanoteknoloji](https://tr.wikipedia.org/wiki/Nanoteknoloji) — Nanoteknoloji, maddenin atomik, moleküler ayrıca supramoleküler seviyede kontrolüdür.
- [Nanomalzemeler](https://tr.wikipedia.org/wiki/Nanomalzemeler) — ISO / TS 80004'te nanomateryal, "nano ölçekte herhangi bir dış boyuta sahip olan veya nano ölçekte iç yapıya veya yüzey yapısına sahip malzeme" olarak tanımlanmaktadır.
- [Nanoelektronik](https://tr.wikipedia.org/wiki/Nanoelektronik) — Nanoelektronik, nanoteknolojinin elektronik bileşenlerde kullanımıdır.
- [Moleküler nanoteknoloji](https://tr.wikipedia.org/wiki/Molek%C3%BCler_nanoteknoloji) — Moleküler nanoteknoloji (MNT) mekanosentez yoluyla atomik özellikli, kompleks yapılar yapabilen bir teknolojidir.
- [Metre](https://tr.wikipedia.org/wiki/Metre) — Metre (Fransızca birim mètre ve Yunancadaki ölçüm anlamındaki μετρούν isminden gelir), Uluslararası Birimler Sistemi'nce uzunluğun temel birimi olarak belirlenmiştir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Nanot%C4%B1p) · CC BY-SA 4.0 — Görsel: Yesint · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cylindrical_squalenoyl-doxorubicin_nanoparticle.png)*

---

## 2. Lipozom

![Lipozom](../../assets/lessons/liposome.webp)

Bir lipozom, en az bir çift katlı lipit katmanına sahip, küre şeklinde küçük ve yapay bir veziküldür. Lipozomlar, hidrofobiklikleri ve/veya hidrofiliklikleri, biyouyumlulukları, partikül büyüklükleri ve diğer birçok özelliklerinden dolayı, mRNA aşılarındaki lipit nanopartiküller ve DNA aşıları gibi farmasötik ilaçların ve besin maddelerinin uygulanması için birer ilaç dağıtım aracı olarak kullanılabilir. Lipozomlar, biyolojik zarları parçalayarak (sonikasyon gibi) hazırlanabilir.

Lipozomlar çoğunlukla fosfolipitlerden, özellikle de fosfatidilkolin ve kolesterolden oluşur ancak çift katlı lipit katmanıyla uyumlu oldukları sürece yumurta, fosfatidiletanolamin gibi diğer lipitleri de içerebilirler. Bir lipozomun tasarımında, sağlıksız dokuya bağlanmak için yüzey ligandları kullanılabilir.

Çok lamelli vezikül (birkaç lamellar fazda çift katlı lipit katmanına sahip MLV), küçük tek lamelli lipozom vezikülü (bir çift katlı lipit katmanına sahip SUV), büyük tek lamelli vezikül (LUV) ve kokleat vezikülü, başlıca lipozom çeşitleridir. Daha az tercih edilen bir çeşidi de, bir vezikülün bir veya daha fazla küçük vezikül içerdiği multivesiküler lipozomlardır.

Lipozomlar, lizozomlarla, misellerle ve tek katmandan oluşan ters misellerle karıştırılmamalıdır.

**Komşu kavramlar:**

- [Çift katlı lipit katmanı](https://tr.wikipedia.org/wiki/%C3%87ift_katl%C4%B1_lipit_katman%C4%B1) — Bir çift katlı lipit veya çift katmanlı lipit katmanı lipit moleküllerinden (genellikle fosfolipitlerden) meydana gelmiş bir zardır.
- [Vezikül](https://tr.wikipedia.org/wiki/Vezik%C3%BCl) — Hücre biyolojisi'nde vezikül, maddeleri (ing:substance) depolayan veya taşıyan kapalı zardan oluşan, görece küçük hücre içi bir kesedir.
- [Partikül](https://tr.wikipedia.org/wiki/Partik%C3%BCl) — Partikül madde (PM) veya partiküller, havada asılı duran mikroskobik katı veya sıvı maddelerdir.
- [DNA](https://tr.wikipedia.org/wiki/DNA) — Deoksiribonükleik asit veya kısaca DNA, tüm organizmaların ve bazı virüslerin canlılık işlevleri ve biyolojik gelişmeleri için gerekli olan genetik talimatları taşıyan bir nükleik asittir.
- [Besin](https://tr.wikipedia.org/wiki/Besin) — Besin ya da gıda, yaşamı sürdürmek için gereksinim duyulan inorganik ve organik kimyasal maddeleri topluca belirten terim.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Lipozom) · CC BY-SA 4.0 — Görsel: SuperManu · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Liposome_scheme-en.svg)*

---

## 3. Nanopartikül

![Nanopartikül](../../assets/lessons/nanoparticle.webp)

Nanopartikül veya nanoparçacık, bir maddenin boyutları 100 nanometre ve altında kalan toz parçalarına verilen addır. Nanoteknolojinin temelini oluşturmaktadır. Nanopartiküller hacimsel yapılı malzemelerden çok daha üstün özellikler sergilemektedir.

Nanopartikül demir, çinko, demiroksit ve magnetaktik cisimlerden elde edilir. Nanopartikül kimyasal, fiziksel ve biyolojik yöntemlerle üretilir. Kimyasal yöntemlere daha çok üretilir ama bazen toksik etki yaratabilir. Nanopartikül kutuplu yapılardır.

**Komşu kavramlar:**

- [Madde](https://tr.wikipedia.org/wiki/Madde) — Madde ya da özdek, uzayda yer kaplayan hacmi ve kütlesi olan tanecikli yapılara denir.
- [Nanometre](https://tr.wikipedia.org/wiki/Nanometre) — Nanometre (Uluslararası Ağırlıklar ve Ölçüler Bürosu tarafından kullanılan uluslararası yazım; SI sembolü: nm), bir metrenin milyarda birine denk gelen uzunluk birimidir.
- [Nanoteknoloji](https://tr.wikipedia.org/wiki/Nanoteknoloji) — Nanoteknoloji, maddenin atomik, moleküler ayrıca supramoleküler seviyede kontrolüdür.
- [Teknoloji](https://tr.wikipedia.org/wiki/Teknoloji) — Teknoloji ya da uygulayım bilimi, (Yunanca: τέχνη, tekno; "zanaat, beceri, el sanatları"; Yunanca: -λογία; -loji) İnsanlığın, içinde bulunduğu koşullarla baş etmedeki yetersizliğini gidermek üzere faydalanabileceği…
- [Karbon nanotüp](https://tr.wikipedia.org/wiki/Karbon_nanot%C3%BCp) — Karbon Nanotüp, karbon elementinin uzunluk-çap oranı 28x106:1 olan allotropu.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Nanopartik%C3%BCl) · CC BY-SA 4.0 — Görsel: Nandiyanto · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mesoporous_Silica_Nanoparticle.jpg)*

---

## 4. Drug delivery

![Drug delivery](../../assets/lessons/drug_delivery.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Drug delivery involves various methods and technologies designed to transport pharmaceutical compounds to their target sites helping therapeutic effect. It involves principles related to drug preparation, route of administration, site-specific targeting, metabolism, and toxicity all aimed to optimize efficacy and safety, while improving patient convenience and compliance. A key goal of drug delivery is to modify a drug's pharmacokinetics and specificity by combining it with different excipients, drug carriers, and medical devices designed to control its distribution and activity in the body. Enhancing bioavailability and prolonging duration of action are essential strategies for improving therapeutic outcomes, particularly in chronic disease management. Additionally, some research emphasizes on improving safety for the individuals administering the medication. For example, microneedle patches have been developed for vaccines and drug delivery to minimize the risk of needlestick injuries.

Drug delivery is closely linked with dosage form and route of administration, the latter of which is sometimes considered to be part of the definition. Although the terms are often used interchangeably, they represent distinct concepts. The route of administration refers specifically to the path by which a drug enters the body, such as oral, parenteral, or transdermal. In contrast, the dosage form refers to the physical form in which the drug is manufactured and delivered, such as tablets, capsules, patches, inhalers or injectable solutions.

### 🔎 Current efforts

Current efforts in drug delivery are vast and include topics such as controlled-release formulations, targeted delivery, nanomedicine, drug carriers, 3D printing, and the delivery of biologic drugs.

Nanotechnology is a broad field of research and development that deals with the manipulation of matter at the atomic or subatomic level. It is used in fields such as medicine, energy, aerospace engineering, and more. One of the applications of nanotechnology is in drug delivery. This is a process by which nanoparticles are used to carry and deliver drugs to a specific area in the body. There are several advantages of using nanotechnology for drug delivery, including precise targeting of specific cells, increased drug potency, and lowered toxicity to the cells that are targeted. Nanoparticles can also carry vaccines to cells that might be hard to reach with traditional delivery methods.

**Maddenin ana başlıkları:** Current efforts

**Komşu kavramlar:**

- [Pharmaceutical](https://en.wikipedia.org/wiki/Pharmaceutical) — Medication (also called medicament, medicine, pharmaceutical drug, medicinal product, medicinal drug, or simply drug) is a drug used to diagnose, cure, treat, or prevent disease.
- [Therapeutic effect](https://en.wikipedia.org/wiki/Therapeutic_effect) — Therapeutic effect refers to the response(s) after a treatment of any kind, the results of which are judged to be useful or favorable.
- [Route of administration](https://en.wikipedia.org/wiki/Route_of_administration) — In pharmacology and toxicology, a route of administration (ROA) is the way by which a drug, fluid, poison, or other substance is introduced into the body.
- [Metabolism](https://en.wikipedia.org/wiki/Metabolism) — Metabolism (, from Greek μεταβολή (metabolē) 'change') refers to the set of life-sustaining chemical reactions that occur within living organisms.
- [Toxicity](https://en.wikipedia.org/wiki/Toxicity) — Toxicity is the degree to which a chemical substance or a particular mixture of substances can damage an organism.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Drug_delivery) · CC BY-SA 4.0 — Görsel: robin24 · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Action_photo_of_nasal_spray_on_a_black_background.jpg)*

---

## 📝 Çalışma Soruları

1. **Nanotıp** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Nanotıp** ile **Nanoteknoloji** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Lipozom** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Lipozom** ile **Çift katlı lipit katmanı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
5. **Nanopartikül** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
6. **Nanopartikül** ile **Madde** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Drug delivery** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Drug delivery** maddesinin «Current efforts» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Drug delivery** ile **Pharmaceutical** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Nanotıp**, **Lipozom**, **Nanopartikül**, **Drug delivery** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Biyoteknik Nanotıp Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Biyoteknik Nanotıp: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Biyoteknik Nanotıp: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Biyoteknik Nanotıp: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Biyoteknik Nanotıp: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Biyoteknik Nanotıp: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Biyoteknik Nanotıp: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
