[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Kağıt Bilimi ve Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Kâğıt makinesi** | Paper machine | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 1.045 |
| 2 | **Kâğıt hamuru** | Pulp (paper) | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Papermaking** | Papermaking | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 7.103 |
| 4 | **Kâğıt fabrikası** | Paper mill | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 6.413 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Kağıt Bilimi ve Mühendisliği"])
    B --> K1["Kâğıt makinesi"]
    K1 -.-> K1_1("Kâğıt")
    K1 -.-> K1_2("Kâğıt hamuru")
    B --> K2["Kâğıt hamuru"]
    K2 -.-> K2_1("Kâğıt")
    K2 -.-> K2_2("Tahta")
    B --> K3["Papermaking"]
    K3 -.-> K3_1("Paper")
    K3 -.-> K3_2("Cardboard")
    B --> K4["Kâğıt fabrikası"]
    K4 -.-> K4_1("Fabrika")
    K4 -.-> K4_2("Odun")
```

---

## 1. Kâğıt makinesi

![Kâğıt makinesi](../../assets/lessons/paper_machine.webp)

Kâğıt makinesi, kâğıt hamuru ve kâğıt endüstrisinde yüksek hızda büyük miktarlarda kâğıt üretmek için kullanılan endüstriyel bir makinedir. Modern kâğıt yapım makineleri, kağıt stoğunda tutulan lifleri filtreleyerek ve sürekli hareket eden ıslak bir lif matı üreterek sürekli bir kağıt ağı oluşturmak için hareketli bir dokuma ağ kullanan Fourdrinier makinesinin prensiplerine dayanmaktadır. Bu, güçlü bir kağıt ağı üretmek için makinede kurutulur.

**Komşu kavramlar:**

- [Kâğıt](https://tr.wikipedia.org/wiki/K%C3%A2%C4%9F%C4%B1t) — Kâğıt, çoğunlukla yazma işlemlerinde kullanılan, üzerine baskı ya da çizim yapılabilen veya ambalaj amacıyla kullanılan ince malzemedir.
- [Kâğıt hamuru](https://tr.wikipedia.org/wiki/K%C3%A2%C4%9F%C4%B1t_hamuru) — Kâğıt hamuru, kâğıt yapımında kullanılan ve tahtadan kimyasal ya da mekanik olarak ayrılmış selüloz elyafları, lif bitkilerinin veya atık kâğıt ile hazırlanan bir lignoselülozik elyaflı malzemedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/K%C3%A2%C4%9F%C4%B1t_makinesi) · CC BY-SA 4.0 — Görsel: Chris Allen · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fourdrinier_paper_machine,_Frogmore_Mills_-_geograph.org.uk_-_1544694.jpg)*

---

## 2. Kâğıt hamuru

![Kâğıt hamuru](../../assets/lessons/pulp_paper.webp)

Kâğıt hamuru, kâğıt yapımında kullanılan ve tahtadan kimyasal ya da mekanik olarak ayrılmış selüloz elyafları, lif bitkilerinin veya atık kâğıt ile hazırlanan bir lignoselülozik elyaflı malzemedir. Kâğıt hamuru dünyada en bol bulunan hammaddelerden biridir.

**Komşu kavramlar:**

- [Kâğıt](https://tr.wikipedia.org/wiki/K%C3%A2%C4%9F%C4%B1t) — Kâğıt, çoğunlukla yazma işlemlerinde kullanılan, üzerine baskı ya da çizim yapılabilen veya ambalaj amacıyla kullanılan ince malzemedir.
- [Tahta](https://tr.wikipedia.org/wiki/Tahta) — Tahta, ağaçların gövdelerini ve dallarını meydana getiren sert bir maddedir.
- [Banknot](https://tr.wikipedia.org/wiki/Banknot) — Banknot ya da kâğıt para; taşıyana üzerinde yazan miktarın ödenmesi basan kurum tarafından garanti edilen, faiz taşımayan, yasal bir ödeme aracı.
- [Kâğıt fabrikası](https://tr.wikipedia.org/wiki/K%C3%A2%C4%9F%C4%B1t_fabrikas%C4%B1) — Kâğıt fabrikası veya kâğıthane, odun hamuru, eski paçavralar ve diğer bileşenler gibi bitkisel liflerden kağıt yapmaya adanmış bir fabrikadır.
- [Oluklu mukavva](https://tr.wikipedia.org/wiki/Oluklu_mukavva) — Oluklu mukavva iki düz kâğıt kökenli plaka arasına yivle dalga verilmiş kâğıt kökenli malzeme konulması ile oluşturulan malzemedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/K%C3%A2%C4%9F%C4%B1t_hamuru) · CC BY-SA 4.0 — Görsel: Jan Homann · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Zellstoff_200_fach_Polfilter.jpg)*

---

## 3. Papermaking

![Papermaking](../../assets/lessons/papermaking.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Papermaking is the process of manufacturing paper and cardboard, which are widely used for printing, writing, and packaging, and numerous other purposes. Today almost all paper is made using industrial machinery, while handmade paper survives as a specialized craft and a medium for artistic expression.

In papermaking, a dilute suspension consisting mostly of separate cellulose fibres in water is drained through a sieve-like screen, so that a mat of randomly interwoven fibres is laid down. Water is further removed from this sheet by pressing, sometimes aided by suction or vacuum, or heating. Once dry, a generally flat, uniform and strong sheet of paper is achieved.

Before the invention and current widespread adoption of automated machinery, all paper was made by hand, formed or laid one sheet at a time by specialized laborers. Even today those who make paper by hand use tools and technologies quite similar to those existing hundreds of years ago, as originally developed in China and other regions of Asia, or those further modified in Europe. Handmade paper is still appreciated for its distinctive uniqueness and the skilled craft involved in making each sheet, in contrast with the higher degree of uniformity and perfection at lower prices achieved among industrial products.

### 🔎 History

The word "paper" is etymologically derived from papyrus, Ancient Greek for the Cyperus papyrus plant. Papyrus is a thick, paper-like material produced from the pith of the Cyperus papyrus plant which was used in ancient Egypt and other Mediterranean societies for writing long before paper was used in China. Papyrus is prepared by cutting off thin ribbon-like strips of the pith (interior) of the Cyperus papyrus plant and then laying out the strips side-by-side to make a sheet. A second layer is then placed on top, with the strips running perpendicular to the first. The two layers are then pounded together using a mallet to make a sheet. The result is very strong, but has an uneven surface, especially at the edges of the strips. When used in scrolls, repeated rolling and unrolling causes the strips to come apart again, typically along vertical lines.

### 🔎 Manual

Papermaking, regardless of the scale on which it is done, involves making a dilute suspension of fibres in water, called "furnish", and forcing this suspension to drain through a screen, to produce a mat of interwoven fibres. Water is removed from this mat of fibres using a press.

The method of manual papermaking changed very little over time, despite advances in technologies. The process of manufacturing handmade paper can be generalized into five steps:

Separating the useful fibre from the rest of raw materials. (e.g. cellulose from wood, cotton, etc.)

Adjusting the colour, mechanical, chemical, biological, and other properties of the paper by adding special chemical premixes

Pressing and drying to get the actual paper

**Maddenin ana başlıkları:** History · Manual · Industrial · Notable papermakers · Notes and references

**Komşu kavramlar:**

- [Paper](https://en.wikipedia.org/wiki/Paper) — Paper is a thin sheet of matted cellulose fibers.
- [Cardboard](https://en.wikipedia.org/wiki/Cardboard) — Cardboard is a generic term for heavy paper-based products ranging from a thick paper known as paperboard to corrugated fiberboard.
- [China](https://en.wikipedia.org/wiki/China) — China, officially the People's Republic of China (PRC), is a country in East Asia.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Papermaking) · CC BY-SA 4.0 — Görsel: Matti&Keti · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Paper_museum_20250309_144543.jpg)*

---

## 4. Kâğıt fabrikası

![Kâğıt fabrikası](../../assets/lessons/paper_mill.webp)

Kâğıt fabrikası veya kâğıthane, odun hamuru, eski paçavralar ve diğer bileşenler gibi bitkisel liflerden kağıt yapmaya adanmış bir fabrikadır. Ahşap ve diğer ham maddeler küçük talaşlara kesilir ve büyük kaplarda kimyasallarla pişirilir. Kimyasallar, selüloz adı verilen bir maddeyi ahşap liflerinden ayırır. Selüloz daha sonra diğer kimyasallar ve katkı maddeleriyle eklenir ve kâğıt makineleri adı verilen büyük makinelerde kağıda preslenir. Çoğu kağıt çam, ladin ve okaliptüsten yapılır. Sıklıkla kullanılan diğer şeyler arasında paçavralar da bulunur.

Fourdrinier makinesinin ve sonsuz bir bant kullanan diğer kâğıt makinesi türlerinin icat edilmesinden ve benimsenmesinden önce, bir kâğıt fabrikasında tüm kağıtlar, uzman işçiler tarafından, her seferinde bir yaprak olmak üzere elle yapılırdı.

**Komşu kavramlar:**

- [Fabrika](https://tr.wikipedia.org/wiki/Fabrika) — Fabrika, üretimevi ya da imalathane, içerisinde işlenmemiş veya yarı işlenmiş ürünün işçiler tarafından, makine, araç ve aygıtlar yardımıyla işlenerek tüketime hazır duruma getirildiği sanayi kuruluşu.
- [Odun](https://tr.wikipedia.org/wiki/Odun) — Odun, ağaçlardan yakıt için toplanan ve kullanılan herhangi bir ahşap malzemedir.
- [Hamur](https://tr.wikipedia.org/wiki/Hamur) — Hamur, tahıl veya baklagillerden üretilen yoğrulabilir, bazen elastik bir besin maddesidir.
- [Selüloz](https://tr.wikipedia.org/wiki/Sel%C3%BCloz) — Selüloz, formülü (C6H10O5)n olan ve birkaç yüz ila binlerce β(1→4) bağlantılı D-glikoz biriminden ve doğrusal zincirden oluşan polisakkarit ve organik bir bileşiktir.
- [Kâğıt makinesi](https://tr.wikipedia.org/wiki/K%C3%A2%C4%9F%C4%B1t_makinesi) — Kâğıt makinesi, kâğıt hamuru ve kâğıt endüstrisinde yüksek hızda büyük miktarlarda kâğıt üretmek için kullanılan endüstriyel bir makinedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/K%C3%A2%C4%9F%C4%B1t_fabrikas%C4%B1) · CC BY-SA 4.0 — Görsel: Quintin Soloviev · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Thunder_Bay_Pulp_and_Paper.jpg)*

---

## 📝 Çalışma Soruları

1. **Kâğıt makinesi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Kâğıt makinesi** ile **Kâğıt** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Kâğıt hamuru** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Kâğıt hamuru** ile **Kâğıt** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
5. **Papermaking** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
6. **Papermaking** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
7. **Papermaking** ile **Paper** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **Kâğıt fabrikası** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **Kâğıt fabrikası** ile **Fabrika** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Kâğıt makinesi**, **Kâğıt hamuru**, **Papermaking**, **Kâğıt fabrikası** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Kağıt Bilimi ve Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Kağıt Bilimi ve Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Kağıt Bilimi ve Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Kağıt Bilimi ve Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Kağıt Bilimi ve Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Kağıt Bilimi ve Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Kağıt Bilimi ve Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
