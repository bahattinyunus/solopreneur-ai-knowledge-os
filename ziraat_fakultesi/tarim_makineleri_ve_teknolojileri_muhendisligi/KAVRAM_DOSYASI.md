[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Tarım Makineleri ve Teknolojileri Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Traktör** | Tractor | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 30.862 |
| 2 | **Biçerdöver** | Combine harvester | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 5.949 |
| 3 | **Tarım makineleri** | Agricultural machinery | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 46.884 |
| 4 | **Saban** | Plough | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 24.592 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Tarım Makineleri ve Teknolojileri Mühendisliği"])
    B --> K1["Traktör"]
    K1 -.-> K1_1("Tarla")
    K1 -.-> K1_2("Bahçe")
    B --> K2["Biçerdöver"]
    K2 -.-> K2_1("Tahıl")
    K2 -.-> K2_2("Claas")
    B --> K3["Tarım makineleri"]
    K3 -.-> K3_1("Tarım")
    K3 -.-> K3_2("Çiftlik")
    B --> K4["Saban"]
    K4 -.-> K4_1("Tarım")
    K4 -.-> K4_2("Alet")
```

---

## 1. Traktör

![Traktör](../../assets/lessons/tractor.webp)

Traktör, tarla, bahçe, bağlarda ve şehirlerin parklarında kullanılan tarım aletlerine (pulluk, orak makinesi, mibzer, pülverizatör, ekin biçme makinesi vb.) çekicilik yapan kendinden itimli motoru olan kara taşıtıdır. Lokomobiller traktörlerin ilk öncüleri sayılsa da,

İçten yanmalı motoru olan ilk traktörü 1892 yılında ABD'de Iowa'lı John Froehlich yapmıştır.

Çalışma ilkesi otomobillerden pek farklı olmamasına karşın yine de karakteristik özellikleri vardır. Yerden oldukça yüksek dingillere oturtulmuş dar kesitli karoser, ön tekerlere oranla çok büyük derin yivleri olan arka tekerlekler en belirgin özellikleridir. Arka tekerleklerin bu şekli aracın her türlü arazi koşulunda ve yumuşak zeminde patinaj yapmadan ve devrilmeden çalışmasını sağlar. Bazı özel şartlara göre paletli traktörler de vardır. Paletler traktörün ağırlığını daha geniş bir alana yaydıklarından üzerinden geçtiği toprağın sıkışıp kalmasını önler ve traktörün toprağı daha iyi kavramasına yardımcı olur.

**Komşu kavramlar:**

- [Tarla](https://tr.wikipedia.org/wiki/Tarla) — Tarla, ekin yetiştirmek veya hayvancılık için kullanılan arazi alanıdır.
- [Bahçe](https://tr.wikipedia.org/wiki/Bah%C3%A7e)
- [Pulluk](https://tr.wikipedia.org/wiki/Pulluk) — Saban, tarımda yararlanılan tarlayı ekme öncesi toprağı havalandırmakta kullanılan bir alettir.
- [Orak](https://tr.wikipedia.org/wiki/Orak) — Orak, özellikle tarımda kullanılan yarım çember biçiminde yassı, ensiz ve keskin metal bir bıçakla, buna bağlı bir saptan oluşan ekin biçme aracıdır.
- [Mibzer](https://tr.wikipedia.org/wiki/Mibzer) — Mibzer veya tohum ekici (Ayrıca çapa matkabı ve ekim makinesi de denir), tohum atmak için kullanılan bir tarım aletidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Trakt%C3%B6r) · CC BY-SA 4.0 — Görsel: Mulad · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ford_8N.jpg)*

---

## 2. Biçerdöver

![Biçerdöver](../../assets/lessons/combine_harvester.webp)

Biçerdöver, tahıl hasadında kullanılan ve hasat ve harman işlerini aynı anda yapan bir tarım makinesidir.

Claas, John Deere, Massey Ferguson ve Fendt gibi biçerdöver üreticilerinin yanında ayrıca Grimme gibi patates, Ropa ve Holmer gibi de pancar hasadı için özel kombine biçerdöver üreticileri de vardır.

Biçerdöverler icat edilmeden önce hasat işlemleri insan ve hayvan gücüyle yapılmaktaydı. Sanayi Devrimi ile birlikte tarım alanında da önemli gelişmeler yaşandı ve ilk olarak tarımı kolaylaştıracak küçük aletler ve makineler üretildi. İlk biçerdöver 1835 yılında ABD'de Hiram Moore tarafından icat edildi.

1911 yılında Holt Manufacturing Company ilk motorlu biçerdöveri üretti. I. Dünya Savaşı'nın ortalarında tarım işçisi eksikliğinden dolayı biçerdöverlerin kullanımı yaygınlaştı.

Biçerdöverlerin icadı tarımın köklü bir biçimde değişmesini sağlamıştır ve ekonomik açıdan en önemli emek tasarrufu icatlarından biri olup önemli ölçüde tarımla uğraşan gereken kesimi azaltmıştır.

### 🔎 Tarihçe

Biçerdöverler icat edilmeden önce hasat işlemleri insan ve hayvan gücüyle yapılmaktaydı. Sanayi Devrimi ile birlikte tarım alanında da önemli gelişmeler yaşandı ve ilk olarak tarımı kolaylaştıracak küçük aletler ve makineler üretildi. İlk biçerdöver 1835 yılında ABD'de Hiram Moore tarafından icat edildi.

1911 yılında Holt Manufacturing Company ilk motorlu biçerdöveri üretti. I. Dünya Savaşı'nın ortalarında tarım işçisi eksikliğinden dolayı biçerdöverlerin kullanımı yaygınlaştı.

Biçerdöverlerin icadı tarımın köklü bir biçimde değişmesini sağlamıştır ve ekonomik açıdan en önemli emek tasarrufu icatlarından biri olup önemli ölçüde tarımla uğraşan gereken kesimi azaltmıştır.

**Maddenin ana başlıkları:** Tarihçe

**Komşu kavramlar:**

- [Tahıl](https://tr.wikipedia.org/wiki/Tah%C4%B1l) — Tahıl ya da hububat genellikle buğdaygillerden hasat edilen ürünlere ve onların tohumlarına verilen addır.
- [Claas](https://tr.wikipedia.org/wiki/Claas) — CLAAS KGaA mbH, Almanya merkezli bir tarım makineleri üreticisidir.
- [John Deere](https://tr.wikipedia.org/wiki/John_Deere) — John Deere (7 Şubat 1804 - 17 Mayıs 1886) Amerikan traktör üreticisi Deere & Company markasının kurucusudur.
- [Massey Ferguson](https://tr.wikipedia.org/wiki/Massey_Ferguson) — Massey Ferguson, 1847 yılında Daniel Massey tarafından Newcastle Ontario, Kanada'da “Massey Manufacturing Company” adıyla basit bir tarım aletleri tamir atölyesi olarak kurulan ve Alanson Harris tarafından kurulan “A.
- [Fendt](https://tr.wikipedia.org/wiki/Fendt) — Fendt, genel merkezi Marktoberdorf, Almanya’da olan, ürün yelpazesinde traktör, biçerdöver, balya makinaları, teleskopik yükleyiciler ve sıralı ekim makinası bulunan 1930 yılında Xaver Fendt tarafından Almanya’nın…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bi%C3%A7erd%C3%B6ver) · CC BY-SA 4.0 — Görsel: Wikideas1 · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Corn_combine_harvest_with_grain_cart-4.jpg)*

---

## 3. Tarım makineleri

![Tarım makineleri](../../assets/lessons/agricultural_machinery.webp)

Tarım makineleri tarım ve çiftlik faaliyetlerinde kullanılan makinelerdir. Tarım makinelerine traktör, biçerdöver, patoz, saban, diskaro ve çim biçme makinesi örnek verilebilir.

Önceleri insan ve hayvan gücüyle yapılan tarım yöntemleri Sanayi Devrimi ile birlikte daha karmaşık makinelerin gelişmesiyle birlikte büyük bir sıçrama yapmıştır. İlk traktörler 19. yüzyılın sonlarında ortaya çıktı. Makineler ilk başta buharla çalışmaktaydılar ve daha sonra içten yanmalı motorların gelişmesiyle biçerdöverler ve patozlar gelişmiştir.

Industry of Machinery and Tractors (IMT)

### 🔎 Tarihçe

Önceleri insan ve hayvan gücüyle yapılan tarım yöntemleri Sanayi Devrimi ile birlikte daha karmaşık makinelerin gelişmesiyle birlikte büyük bir sıçrama yapmıştır. İlk traktörler 19. yüzyılın sonlarında ortaya çıktı. Makineler ilk başta buharla çalışmaktaydılar ve daha sonra içten yanmalı motorların gelişmesiyle biçerdöverler ve patozlar gelişmiştir.

**Maddenin ana başlıkları:** Tarihçe · En büyük üreticiler

**Komşu kavramlar:**

- [Tarım](https://tr.wikipedia.org/wiki/Tar%C4%B1m) — Tarım veya ziraat, bitkisel ve hayvansal ürünlerin üretilmesi, bunların kalite ve verimlerinin yükseltilmesi, bu ürünlerin uygun koşullarda muhafazası, işlenip değerlendirilmesi ve pazarlanmasını ele alan bilim dalıdır.
- [Çiftlik](https://tr.wikipedia.org/wiki/%C3%87iftlik) — Çiftlik, insanların kırsal alan'da bitki ve hayvanları yetiştirip yararlandıkları işletme.
- [Traktör](https://tr.wikipedia.org/wiki/Trakt%C3%B6r) — Traktör, tarla, bahçe, bağlarda ve şehirlerin parklarında kullanılan tarım aletlerine (pulluk, orak makinesi, mibzer, pülverizatör, ekin biçme makinesi vb.) çekicilik yapan kendinden itimli motoru olan kara taşıtıdır.
- [Biçerdöver](https://tr.wikipedia.org/wiki/Bi%C3%A7erd%C3%B6ver) — Biçerdöver, tahıl hasadında kullanılan ve hasat ve harman işlerini aynı anda yapan bir tarım makinesidir.
- [Patoz](https://tr.wikipedia.org/wiki/Patoz) — Patoz, tahılı döven, tohumları sap ve kabuğundan ayıran, tarım aletidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Tar%C4%B1m_makineleri) · CC BY-SA 4.0 — Görsel: Bob Nichols · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Agricultural_machinery.jpg)*

---

## 4. Saban

![Saban](../../assets/lessons/plough.webp)

Saban, tarımda yararlanılan tarlayı ekme öncesi toprağı havalandırmakta kullanılan bir alettir. Büyük sabanlara köten ya da kotan adı verilir ve bu adlandırma aynı anlamdaki Gürcüce "gutani" (გუთანი) kelimesinden gelir. Çok dişli ve genellikle motorlu araçlarla çekilen sabanlara pulluk denir. Sabanlar ayrıca yer altına kablo döşemek gibi endüstri amaçlı olarak da kullanılmaktadır.

Saban, basit olarak kazma veya bahçıvan beline benzer bir alettir. Sabanlar, ilk geliştirildiğinde insanlar tarafından çekilirken, zamanla yük ve binek hayvanları kullanılmaya başlanmıştır. Modern sabanlar ise traktörler tarafından çekilmektedir ve pulluk olarak da adlandırılmaktadır.

### 🔎 Pulluk

Toprağı devirip parçalayarak fiziksel yapısını kültür bitkileri için elverişli yapan aletlerdir. Pulluk ile yapılan toprak işlemeye çift sürme denilir.

Pulluklar işleyici gövdelerin şekillerine göre, Kulaklı Pulluklar ve Diskli Pulluklar olmak üzere ikiye ayrılır. Kulaklı pulluklar en çok kullanılan pulluk tipidir. Uç demiri, kulak, keski demiri, payanda gibi parçalardan oluşturulmuştur. Diskli pulluğun işleyici gövdesi ise içbükey bir diskten oluşturulmuştur. Bu disk, iş verimini artırması için belirli açılarla monte edilmiştir. Diskli pulluk toprağı iyi parçalar fakat kesip kaldırdığı toprağı tam deviremez. Kulaklı pulluk devirme işini daha iyi yerine getirir.

**Maddenin ana başlıkları:** Pulluk

**Komşu kavramlar:**

- [Tarım](https://tr.wikipedia.org/wiki/Tar%C4%B1m) — Tarım veya ziraat, bitkisel ve hayvansal ürünlerin üretilmesi, bunların kalite ve verimlerinin yükseltilmesi, bu ürünlerin uygun koşullarda muhafazası, işlenip değerlendirilmesi ve pazarlanmasını ele alan bilim dalıdır.
- [Alet](https://tr.wikipedia.org/wiki/Alet) — Alet, belirli bir işi yapmak için özel olarak üretilmiş, iş sürecinde kullanılan ancak tüketilmeyen nesnedir.
- [Kazma](https://tr.wikipedia.org/wiki/Kazma) — Kazma, genellikle kazı yapmak için kullanılan T şeklinde bir el aletidir.
- [Traktör](https://tr.wikipedia.org/wiki/Trakt%C3%B6r) — Traktör, tarla, bahçe, bağlarda ve şehirlerin parklarında kullanılan tarım aletlerine (pulluk, orak makinesi, mibzer, pülverizatör, ekin biçme makinesi vb.) çekicilik yapan kendinden itimli motoru olan kara taşıtıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Saban) · CC BY-SA 4.0 — Görsel: Ralf Roletschek · CC BY-SA 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:04-09-12-Schaupfl%C3%BCgen-Fahrenwalde-RalfR-IMG_1232.jpg)*

---

## 📝 Çalışma Soruları

1. **Traktör** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Traktör** ile **Tarla** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Biçerdöver** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Biçerdöver** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Biçerdöver** ile **Tahıl** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Tarım makineleri** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Tarım makineleri** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Tarım makineleri** ile **Tarım** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Saban** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Saban** maddesinin «Pulluk» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Saban** ile **Tarım** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Traktör**, **Biçerdöver**, **Tarım makineleri**, **Saban** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Tarım Makineleri ve Teknolojileri Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Tarım Makineleri ve Teknolojileri Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Tarım Makineleri ve Teknolojileri Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Tarım Makineleri ve Teknolojileri Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Tarım Makineleri ve Teknolojileri Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Tarım Makineleri ve Teknolojileri Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Tarım Makineleri ve Teknolojileri Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
