[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Organik Tarım — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Organik tarım** | Organic farming | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 61.090 |
| 2 | **Kompost** | Compost | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 57.288 |
| 3 | **Cover crop** | Cover crop | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 25.746 |
| 4 | **Çiftçi pazarı** | Farmers' market | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Organik Tarım"])
    B --> K1["Organik tarım"]
    B --> K2["Kompost"]
    K2 -.-> K2_1("Solucan")
    B --> K3["Cover crop"]
    K3 -.-> K3_1("Agriculture")
    K3 -.-> K3_2("Harvest")
    B --> K4["Çiftçi pazarı"]
    K4 -.-> K4_1("Çiftçi")
    K4 -.-> K4_2("Et")
```

---

## 1. Organik tarım

![Organik tarım](../../assets/lessons/organic_farming.webp)

Organik tarım, bitki nöbetleşmesi, yeşil gübre, kompost, "biyolojik zararlı kontrolü"nü içeren ve toprak üretkenliğini sağlamada mekanik işlemeye dayanan; sentetik gübre, pestisit, hormon, hayvan yem katkıları ve genetiği değiştirilmiş organizmaların kullanımını reddeden veya sınırlayan tarım yöntemidir. Organik tarımda toprak ve su gibi doğal çevrenin tarım eliyle kirletilmesini engellemek, temiz malzeme ve teknikler kullanılarak üretilen tarım ürünleri ile insan, hayvan ve çevrenin sağlığı üzerinde olumlu katkı sağlamak amaçlanır. Yapay tohumlar ve kimyasal ilaçlama yöntemleri kullanılmadan insana ve çevreye en faydalı şekilde besin üretmeyi hedefler.

### 🔎 Yaygınlık

1990'dan beri organik ürün pazarı hızlı bir artış göstermiş ve 2007 yılında 46 milyar dolara ulaşmıştır. Bu talep artışı, organik üretim yapılan tarım alanlarının artışına yol açmıştır. Yaklaşık 32.2 milyon hektarda organik üretim yapılmaktadır ve toplam tarım alanlarının %0.8'ini temsil etmektedir. Ayrıca, 2007 yılında doğadan toplanan organik ürünler 30 milyon hektardan hasat edilmektedir.

### 🔎 Kurallar ve amaç

Bu yöntemde çevreye veya insan sağlığına olumsuz etkiler yapan kimyasal gübre, ilaçlama, hormon uygulamaları gibi verim artırıcı yöntemler kullanılmaz. Organik tarım doğal üretim yöntemlerinin günümüz agronomik bilgiler ışığında yapılmasıdır. Organik tarımda izin verilen kimyasal elementlerin toprağa ilave edilmesi, elementer kükürt gibi ekolojik sisteme ve insan sağlığına zararlı kabul edilmeyen ilaç uygulamaları yapılması mümkündür. Ekolojik (organik) üretim yapan bir çiftçi, uluslararası bir denetleme şirketi tarafından verilen sertifikayı almak zorundadır. Bu sertifikayı alabilmesi için ürünlerini gerekli koşullarda üretmelidir. Gerekli koşullar sağlandığında bu denetçi firmalar ürünü denetleyerek sertifika verirler. "Ekolojik tarım" ismi üzerinde önemli anlaşmazlıklar vardır.

**Maddenin ana başlıkları:** Yaygınlık · Kurallar ve amaç · Organik sebze yetiştiriciliği · Organik hobi bahçeleri · Dış okuma

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Organik_tar%C4%B1m) · CC BY-SA 4.0 — Görsel: Hajhouse · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Organic-vegetable-cultivation.jpeg)*

---

## 2. Kompost

![Kompost](../../assets/lessons/compost.webp)

Kompost, bitkisel ve hayvansal atıkların nemli-oksijenli ortamda bozunarak dönüştüğü organik gübredir.

Kompost değişik şekillerde ve değişik araçlar kullanarak elde edilebilir. Doğal ortamdakine benzer şekilde bitkisel artıklar koku yapan anaerobik bozunmaya izin vermeyecek şekilde oksijenli bozunmaya uğratılır, böylece hızlı ve temiz bir gübre elde edilmiş olur. Bu sistemde yer solucanlarının ve bakteri kültürlerinin kullanımı da söz konusu olabilir. Bakteri kültürü ile uygun nem ve ısı koşulları sağlandığında çok hızlı bir kompost eldesi mümkün hale gelmektedir.

Evsel Organik Mutfak Atıklarının ayrıştırılarak, kimi uygulamalarda solucanlar yardımıyla geri dönüşüm yapılarak yüksek kaliteli organik gübre elde etmek için tasarlanan bir araçtır.

ABD Kaliforniya eyaletinde, evsel atıkları değerlendirme için geliştirilen bir proje sonucu dünya ilk kez KompostBox ile tanıştı.

Eyaletin amacı, kâğıt, plastik, cam vb. evsel atıkları değerlendiren “Evsel atıkları değerlendirme” projelerine bir yenisini eklemek ve evlerden çöpe atılan ve koku, sinek yaratan sebze, meyve benzeri organik atıkları ayrıştırarak geri dönüşüme dahil edip, tekrar doğaya kazandırmaktı. Çünkü evlerden atılan sebze ve meyve atıkları, aslında kompostlaştırıldığında (yığın haline getirip, bekletildiğinde) verimli bir gübre haline gelmekteydi.

Proje çalışmaları başladığında, Kaliforniya Üniversitesi, bu evsel atıkların toplanması için yine kamyonlarla taşıma yapılacağı, bunun da yine mazot, yağ, lastik vs.

Bunun üzerine Eyalet, Evsel Atıkları tüketicinin evlerinde kompost'a nasıl çevrilebileceği üzerine bir proje sipariş etti.

### 🔎 Yapımı

Evsel Organik Mutfak Atıklarının ayrıştırılarak, kimi uygulamalarda solucanlar yardımıyla geri dönüşüm yapılarak yüksek kaliteli organik gübre elde etmek için tasarlanan bir araçtır.

ABD Kaliforniya eyaletinde, evsel atıkları değerlendirme için geliştirilen bir proje sonucu dünya ilk kez KompostBox ile tanıştı.

Eyaletin amacı, kâğıt, plastik, cam vb. evsel atıkları değerlendiren “Evsel atıkları değerlendirme” projelerine bir yenisini eklemek ve evlerden çöpe atılan ve koku, sinek yaratan sebze, meyve benzeri organik atıkları ayrıştırarak geri dönüşüme dahil edip, tekrar doğaya kazandırmaktı. Çünkü evlerden atılan sebze ve meyve atıkları, aslında kompostlaştırıldığında (yığın haline getirip, bekletildiğinde) verimli bir gübre haline gelmekteydi.

### 🔎 Tarımda kırmızı Kaliforniya solucanının faydaları

Kırmızı Kaliforniya solucanı 40 yıla yakındır başta ABD olmak üzere birçok Avrupa ülkesinde tarım sektöründe kullanılıyor. Kırmızı Kaliforniya solucanı adıyla bilinen Lumbricus rubellis ve Eisenia foetida solucan gübreleri, toprağın dengesini düzenlemesi ve bitkileri beslemesi amacıyla üretilip kullanılır.

Solucan gübresi yüksek oranda (rhizobium) ve asimbiyotik (serbest ve azot fiske eden bakteriler ve mikoriza mantarları) bakteriler içerir. Bu sayede toprağa canlılık kazandırmaktadır.

Toprakta bulunan zararlı bakterileri pasife ederek bakterilerin zararlı etkilerini ortadan kaldırır.

Don, aşırı sıcaklık gibi bitkilere zarar veren hava şartlarına karşı bitkileri koruma altına alır.

Topraktaki asit seviyesini dengeler ve tarıma daha elverişli hale getirir.

0 ekolojik ve organik olması tercih edilmesinin başlıca sebeplerinden biridir.

**Maddenin ana başlıkları:** Yapımı · Tarımda kırmızı Kaliforniya solucanının faydaları

**Komşu kavramlar:**

- [Solucan](https://tr.wikipedia.org/wiki/Solucan) — Solucanlar, polifiletik omurgasız türlerdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kompost) · CC BY-SA 4.0 — Görsel: Crystalclear · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Compost_site_germany.JPG)*

---

## 3. Cover crop

![Cover crop](../../assets/lessons/cover_crop.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

In agriculture, cover crops are plants that are planted to cover the soil rather than for the purpose of being harvested. Cover crops manage soil erosion, soil fertility, soil quality, water, weeds, pests, diseases, biodiversity and wildlife in an agroecosystem—an ecological system managed and shaped by humans. Cover crops can increase microbial activity in the soil, which has a positive effect on nitrogen availability, nitrogen uptake in target crops, and crop yields. Cover crops reduce water pollution risks and remove CO2 from the atmosphere. Cover crops may be an off-season crop planted after harvesting the cash crop. Cover crops are nurse crops in that they increase the survival of the main crop being harvested, and are often grown over the winter.

### 🔎 Soil erosion

Although cover crops can perform multiple functions in an agroecosystem simultaneously, they are often grown for the sole purpose of preventing soil erosion. Soil erosion is a process that can irreparably reduce the productive capacity of an agroecosystem. Cover crops reduce soil loss by improving soil structure and increasing infiltration, protecting the soil surface, scattering raindrop energy, and reducing the velocity of the movement of water over the soil surface. Dense cover crop stands physically slow down the velocity of rainfall before it contacts the soil surface, preventing soil splashing and erosive surface runoff. Additionally, vast cover crop root networks help anchor the soil in place and increase soil porosity, producing suitable habitat networks for soil macrofauna. It keeps the enrichment of the soil good for the next few years.

### 🔎 Soil fertility management

One of the primary uses of cover crops is to increase soil fertility. These types of cover crops are referred to as "green manure". They are used to manage a range of soil macronutrients and micronutrients. Of the various nutrients, the impact that cover crops have on nitrogen management has received the most attention from researchers and farmers because nitrogen is often the most limiting nutrient in crop production.

Often, green manure crops are grown for a specific period, and then plowed under before reaching full maturity to improve soil fertility and quality. The stalks left block the soil from being eroded.

Green manure crops are commonly leguminous, meaning they are part of the pea family, Fabaceae. This family is unique in that all of the species in it set pods, such as bean, lentil, lupins and alfalfa.

**Maddenin ana başlıkları:** Soil erosion · Soil fertility management · Soil quality management · Water management · Weed management · Disease management · Pest management · Biodiversity and wildlife

**Komşu kavramlar:**

- [Agriculture](https://en.wikipedia.org/wiki/Agriculture) — Agriculture is the practice of cultivating the soil, planting, raising, and harvesting both food and non-food crops, as well as livestock production.
- [Harvest](https://en.wikipedia.org/wiki/Harvest) — Harvesting is the process of collecting plants, animals, or fish (as well as fungi) as food, especially the process of gathering mature crops, and "the harvest" also refers to the collected crops.
- [Erosion](https://en.wikipedia.org/wiki/Erosion) — Erosion is the action of surface processes (such as water flow or wind) that removes soil, rock, or dissolved material from one location on the Earth's crust and then transports it to another location where it is…
- [Soil fertility](https://en.wikipedia.org/wiki/Soil_fertility) — Soil fertility refers to the ability of soil to sustain agricultural plant growth, i.e. to provide plant habitat and result in sustained and consistent yields of high quality (see also soil health). A fertile soil has…
- [Soil quality](https://en.wikipedia.org/wiki/Soil_quality) — Soil quality refers to the condition of soil based on its capacity to perform ecosystem services that meet the needs of human and non-human life.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Cover_crop) · CC BY-SA 4.0 — Görsel: Ethanstuckey · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:A_cover_crop_of_Tillage_Radish_in_early_November.jpg)*

---

## 4. Çiftçi pazarı

![Çiftçi pazarı](../../assets/lessons/farmers_market.webp)

Çiftçi marketi veya çiftçi pazarı, gıdaları doğrudan çiftçiler tarafından tüketicilere satmayı amaçlayan perakende pazar alanıdır. Çiftçi pazarları kapalı mekânda veya açık alanda olabilir. Çiftçi pazarları dünya çapında birçok ülkede bulunmakta olup yerel kültür ve ekonomiyi yansıtmaktadır. Çiftçi pazarlarında en yaygın satılan ürünler meyve, sebze, et, balık, mandıra ürünü, bal, kuru yemiş, içecekler, baharat gibi ürünlerdir.

**Komşu kavramlar:**

- [Çiftçi](https://tr.wikipedia.org/wiki/%C3%87ift%C3%A7i) — Çiftçi, yiyecek ya da hammadde elde etmek için hayvan yetiştiren veya tarımla uğraşan kişidir.
- [Et](https://tr.wikipedia.org/wiki/Et) — Et, hayvanlarda deri ile kemik arasındaki kas ve yağdan oluşan tabakaya, kasaplıkta ise hayvanlardan sağlanan kaslardan oluşmuş besin maddesine denir.
- [Gıda](https://tr.wikipedia.org/wiki/G%C4%B1da) — Gıda veya yemek, bir organizmanın besin desteği için tükettiği herhangi bir maddedir.
- [Tüketici](https://tr.wikipedia.org/wiki/T%C3%BCketici) — Tüketici, iktisadi mal ve hizmetleri belirli bir bedel karşılığında satın alarak kullanan kişidir.
- [Perakende](https://tr.wikipedia.org/wiki/Perakende) — Perakende satış, son tüketicilere veya alım amacı ticari kâr sağlamak olmayan kuruluşlara yapılan ürün veya hizmet satışıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C3%87ift%C3%A7i_pazar%C4%B1) · CC BY-SA 4.0 — Görsel: No machine-readable author provided. Sstevenson24 assumed (based on… · CC BY-SA 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Farmers_and_Artisans_Market_at_Farmington_-_Michigan.jpg)*

---

## 📝 Çalışma Soruları

1. **Organik tarım** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Organik tarım** maddesinin «Yaygınlık» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Kompost** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Kompost** maddesinin «Yapımı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Kompost** ile **Solucan** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Cover crop** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Cover crop** maddesinin «Soil erosion» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Cover crop** ile **Agriculture** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Çiftçi pazarı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Çiftçi pazarı** ile **Çiftçi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Organik tarım**, **Kompost**, **Cover crop**, **Çiftçi pazarı** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Organik Tarım Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Organik Tarım: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Organik Tarım: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Organik Tarım: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Organik Tarım: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Organik Tarım: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Organik Tarım: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
