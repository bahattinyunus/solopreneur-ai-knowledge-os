[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Nanoteknoloji Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Nanoteknoloji** | Nanotechnology | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 5.746.497 |
| 2 | **Karbon nanotüp** | Carbon nanotube | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 272.896 |
| 3 | **Taramalı tünelleme mikroskobu** | Scanning tunneling microscope | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 48.104 |
| 4 | **Grafen** | Graphene | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 347.427 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Nanoteknoloji Mühendisliği"])
    B --> K1["Nanoteknoloji"]
    K1 -.-> K1_1("Atom")
    K1 -.-> K1_2("Molekül")
    B --> K2["Karbon nanotüp"]
    K2 -.-> K2_1("Karbon")
    K2 -.-> K2_2("Allotrop")
    B --> K3["Taramalı tünelleme mikroskobu"]
    K3 -.-> K3_1("Atom")
    K3 -.-> K3_2("Gerd Binnig")
    B --> K4["Grafen"]
    K4 -.-> K4_1("Karbon")
    K4 -.-> K4_2("Grafit")
```

---

## 1. Nanoteknoloji

![Nanoteknoloji](../../assets/lessons/nanotechnology.webp)

Nanoteknoloji, maddenin atomik, moleküler ayrıca supramoleküler seviyede kontrolüdür.

Nanoteknolojinin bugün moleküler nanoteknoloji olarak bahsedilen en eski ve yaygın tanımı, tam olarak makroölçek ürünlerinin imalatı için atomların ve moleküllerin kontrolünün belirli bir amacını ifade etmektedir. Nanoteknolojinin daha genel tanımı sonradan National Nanotechnology Initiative tarafından yapılmıştır. National Nanotechnology Initiative, nanoteknolijiyi en az bir boyutunun büyüklüğü 1’den 100 nanometreye kadar olan maddenin kontrolü olarak tanımlar. Bu tanım şu gerçeği gösteriyor ki; kuantum mekaniği etkileri bu kuantum-alan ölçeğinde önemlidir. Bu yüzden tanım belirli bir teknolojik amaçtan çok, verilen büyüklük sınırının altında oluşan maddenin özel niteliklerini ele alan tüm teknoloji ve araştırma türlerini kapsayan bir araştırma kategorisine dönüştü. Bu yüzden "nanoteknolojileri"nin ve "nanoölçek teknolojileri"nin çoğul formunun ‘ortak özelliği büyüklük olan geniş bir dizi araştırma ve uygulamaları ifade ettiğine sıkça rastlanır. Potansiyel uygulamaların (endüstriyel ve askeri uygulamalar dahil) çeşitliliği yüzünden devletler nanoteknoloji araştırmaları için milyarlarca dolar yatırım yaptı. Ulusal Nanoteknoloji Girişimi (National Nanotechnology Initiative) dolayısıyla ABD 3,7 milyar dolar yatırım yaptı. Avrupa Birliği 1,2 milyar dolar ve Japonya 750 milyon dolar yatırım yaptı.

Nanoteknoloji büyüklükle tanımlandığı için yer bilimi, organik kimya, moleküler biyoloji, yarı iletken fiziği, mikrofabrikasyon gibi bilim alanlarını içerir ve doğal olarak çok geniştir. İlgili araştırma ve uygulamalar da aynı şekilde çeşitlidirler.

### 🔎 Tarihi

Nanoteknolojiyi besleyen ilk kavramlar, ünlü fizikçi Richard Feynman tarafından atomların direkt kontrolü aracılığıyla bir sentezin olasılığından bahsettiği konuşması There's Plenty of Room at the Bottom sırasında tartışılmıştır. "Nanoteknoloji" terimi ilk kez 1974'te Norio Taniguchi tarafından kullanılmış olsa da yine de çok bilinmiyordu.

Feynman'ın kavramlarından etkilenen K. Eric Drexler, "nanoteknoloji" terimini bağımsız olarak 1986'da kitabı Engines of Creation: The Coming Era of Nanotechnology'de kullanmıştır. Bu kitap, hem kendinin hem diğer kestirilmiş karmaşıklık maddelerinin atomik kontrol ile bir kopyasını oluşturabilecek nano-ölçek çevirici fikrini öne sürmüştür. Drexler ayrıca 1986'da nanoteknoloji kavramları ve sonuçları hakkında toplum bilinci oluşturmak için Öngörü Enstitüsü'nü (The Foresight Institute) kurmuştur.

### 🔎 Temel kavramlar

Nanoteknoloji, fonksiyonel sistemlerin moleküler ölçekte mühendisliğidir. Bu, güncel çalışmayı ve daha gelişmiş kavramları içerir. Orijinal anlamıyla nanoteknoloji, bugün tam ve yüksek performanslı ürünler yapmak için geliştirilen araçlar ve teknikleri kullanarak maddeleri aşağıdan yukarıya oluşturmada tahmini gücü ifade eder.

Bir nanometre (nm), metrenin milyarda biri ya da 10-9 katıdır. Tipik karbon-karbon bağ uzunluğu ya da bir moleküldeki atomların arasındaki boşluk 0,12–0,15 nm arasında değişiklik gösterir ve bir DNA çift sarmalı yaklaşık 2 nm çapa sahiptir. Diğer yandan, en küçük hücresel yaşam formları, Mikoplazma familyasının bakterileri, yaklaşık 200 nm uzunluğundadır. Genel kabul ile, ABD'deki National Nanotechnology Initiative tarafından kullanılan tanımın ardınca nanoteknoloji 1'den 100'e ölçü aralığı olarak alınmaktadır.

**Maddenin ana başlıkları:** Tarihi · Temel kavramlar · Güncel araştırma · Araçlar ve teknikler · Uygulamalar · Sonuçlar · Sağlık ve çevre endişeleri · Düzenleme

**Komşu kavramlar:**

- [Atom](https://tr.wikipedia.org/wiki/Atom) — Atom veya ögecik, bilinen evrendeki tüm maddenin kimyasal ve fiziksel niteliklerini taşıyan en küçük yapı taşıdır.
- [Molekül](https://tr.wikipedia.org/wiki/Molek%C3%BCl) — Molekül, birbirine bağlı gruplar halindeki atomların oluşturduğu kimyasal bileşiklerin en küçük temel yapısına verilen addır.
- [Moleküler nanoteknoloji](https://tr.wikipedia.org/wiki/Molek%C3%BCler_nanoteknoloji) — Moleküler nanoteknoloji (MNT) mekanosentez yoluyla atomik özellikli, kompleks yapılar yapabilen bir teknolojidir.
- [Kuantum mekaniği](https://tr.wikipedia.org/wiki/Kuantum_mekani%C4%9Fi) — Kuantum mekaniği veya kuantum fiziği, atom altı parçacıkları inceleyen temel bir fizik dalıdır.
- [Avrupa Birliği](https://tr.wikipedia.org/wiki/Avrupa_Birli%C4%9Fi) — Avrupa Birliği (AB), yirmi yedi üye ülkeden oluşan ve toprakları büyük ölçüde Avrupa kıtasında bulunan siyasi ve ekonomik bir örgütlenmedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Nanoteknoloji) · CC BY-SA 4.0 — Görsel: NASA · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fullerene_Nanogears_-_GPN-2000-001535.jpg)*

---

## 2. Karbon nanotüp

![Karbon nanotüp](../../assets/lessons/carbon_nanotube.webp)

Karbon Nanotüp, karbon elementinin uzunluk-çap oranı 28x106:1 olan allotropu. Bu oran başka herhangi bir malzemenin sahip olabileceğinden daha büyüktür. Tek katmanlı (tek duvarlı) ya da çok katmanlı (çoklu duvarlı) karbon nanotüpler mevcuttur. Karbon nanotüplerin yapısını açıklayabilecek en basit model tek duvarlı bir tüp için şu şekildedir: Tek sıra karbon atomundan oluşan bir grafen katmanının, silindir şeklinde bükülerek uçlarının birleştirildiği ve grafen içerisindeki bağların aynısından oluşturulduğu düşünülürse bu yapı tek duvarlı bir karbon nanotüple aynı yapı olur. Nanoteknolojide karbon elementinin allotropu olan grafitten yapay olarak üretilir.

**Komşu kavramlar:**

- [Karbon](https://tr.wikipedia.org/wiki/Karbon) — Karbon, doğada yaygın bulunan ametal kimyasal elementtir.
- [Allotrop](https://tr.wikipedia.org/wiki/Allotrop) — Allotrop (Yunanca'da "diğer" anlamına gelen ἄλλος (allos) sözcüğü ile biçim anlamına gelen τρόπος (tropos) sözcüklerininden oluşur), aynı elementin uzayda farklı şekilde dizilerek farklı geometrik şekillerdeki…
- [Grafen](https://tr.wikipedia.org/wiki/Grafen) — Grafen, karbon atomunun bal peteği örgülü yapılarından bir tanesine verilen isimdir.
- [Nanopartikül](https://tr.wikipedia.org/wiki/Nanopartik%C3%BCl) — Nanopartikül veya nanoparçacık, bir maddenin boyutları 100 nanometre ve altında kalan toz parçalarına verilen addır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Karbon_nanot%C3%BCp) · CC BY-SA 4.0 — Görsel: User Mstroeck on en.wikipedia · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Types_of_Carbon_Nanotubes.png)*

---

## 3. Taramalı tünelleme mikroskobu

![Taramalı tünelleme mikroskobu](../../assets/lessons/scanning_tunneling_microscope.webp)

Taramalı tünelleme mikroskobu, yüzeyleri atomik düzeyde görüntülemek için kullanılan alettir. 1981'de, Gerd Binnig ve Heinrich Rohrer tarafından icat edilmiş olup, kendileri 1986 yılında bu icatla Nobel Fizik Ödülü'nü kazanmışlardır.

**Komşu kavramlar:**

- [Atom](https://tr.wikipedia.org/wiki/Atom) — Atom veya ögecik, bilinen evrendeki tüm maddenin kimyasal ve fiziksel niteliklerini taşıyan en küçük yapı taşıdır.
- [Gerd Binnig](https://tr.wikipedia.org/wiki/Gerd_Binnig) — Gerd Binning (d. 20 Temmmuz 1947) Frankfurt doğumlu Alman fizikçi.
- [Heinrich Rohrer](https://tr.wikipedia.org/wiki/Heinrich_Rohrer) — Heinrich Rohrer (6 Haziran 1933 - 16 Mayıs 2013), Gerd Binnig ile taramalı tünelleme mikroskobunu tasarlayıp 1986 Nobel Fizik Ödülü'nü paylaşan İsviçreli bilim insanı.
- [Nobel Fizik Ödülü](https://tr.wikipedia.org/wiki/Nobel_Fizik_%C3%96d%C3%BCl%C3%BC) — Nobel Fizik Ödülü, İsveç Kraliyet Bilimler Akademisi tarafından her yıl Stokholm'de Alfred Nobel'in ölüm günü olan 10 Aralık'ta verilir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Taramal%C4%B1_t%C3%BCnelleme_mikroskobu) · CC BY-SA 4.0 — Görsel: Erwinrossen · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Atomic_resolution_Au100.JPG)*

---

## 4. Grafen

![Grafen](../../assets/lessons/graphene.webp)

Grafen, karbon atomunun bal peteği örgülü yapılarından bir tanesine verilen isimdir.

Karbonun grafit (kurşun kalem, katı yağlayıcılar vb.) ve elmas gibi gündelik hayattan çok iyi bilinen allotroplarının yanında nanotüp ve fulleren gibi yeni sentezlenen formları da mevcuttur. Özellikle karbon nanotüpler ve C60 (fulleren) molekülleri ilk sentezlendikleri yıllardan günümüze kadar katı hal fiziğini son derece aktif araştırma alanları arasına girmiştir. Bal peteği kristal yapısında, sp2 melezleşmesi yapan; grafitin, nanotübün ve C60'ın ana yapıtaşı olan grafen ise ancak 2004 yılında sentezlenebilmiştir. İngilizcede "Graphite" ve "ene" kelimelerinden türetilen "graphene" terimi Türkçede grafen olarak karşılık bulmuştur. 2010 Nobel Fizik Ödülü, "iki-boyutlu grafen malzemesine ilişkin çığır açan deneyleri için" Andre Geim ve Konstantin Novoselov'a verilmiştir.

### 🔎 Tanım

Karbonun bal peteği örgülü yapıları olan grafen, grafit, karbon nanotüp ve fulleren sp2 melezleşmesi nin ürünüyken elmas ise sp3 melezleşmesi ve dört-yüzlü ağ örgüsü ile öncekilerden farklı bir kategoride değerlendirilir. Grafen, iki boyutlu planar yapıların çok ender örneklerinden birisidir. Karbon atomları 1s ve 2p orbitallerinin birleşimi ile 120 derece açılı sp2 melezleşmesi yaparken boşta kalan pz orbitalleri de grafen malzemesine sıra dışı özellikler kazandırmaktadır.

Grafen yapısında karbon-karbon bağ uzaklığı yaklaşık olarak 1.42 Angstrom iken grafen tabakalarının üst üste gelmesi ile meydana gelen grafitte iki grafen tabakası arasındaki mesafe yaklaşık 3,35 Angstrom'dur. Grafendeki güçlü karbon bağları ona yeryüzündeki bilinen en sağlam malzemelerden biri olma özelliğini kazandırmıştır. Bununla birlikte grafitteki grafen katmanlar arasındaki bağlar oldukça zayıftır.

### 🔎 Sentezlenmesi

2004 yılında şaşırtıcı bir şekilde bilimadamları iki boyutlu grafen kristallerini ayırmayı başardılar. Andre Geim, Kostya Novoselov ve proje arkadaşları sıradan bir yapışkan selobantı grafit üzerine tekrar tekrar yapıştırıp kaldırarak tekil grafen katmanını ayırmayı başardılar ve izole ettikleri grafen katmanını basit bir optik mikroskop ile gözlemlediler.

Bu olay ilk başlarda pek dikkat çekmedi. Fakat daha sonraları grafende keşfedilen kütlesiz Dirac fermiyonları, anormal kuantum hall etkisi, oda sıcaklığında balistik taşınma, Klein paradoksu gibi yeni olgular grafende deneysel olarak gözlendi. Bunlar sonucunda grafene olan ilgi son derece arttı ve artmaya da devam etmekte.

Grafen yaygın olarak şu yöntemler ile elde edilmekte:

Katman Ayırma Yöntemi (Eksfoliasyon Yontemi)

**Maddenin ana başlıkları:** Tanım · Sentezlenmesi · Atomik Yapısı · Elektronik Yapı · Grafen Nanoşeritler · Kullanım alanları · Özellikler

**Komşu kavramlar:**

- [Karbon](https://tr.wikipedia.org/wiki/Karbon) — Karbon, doğada yaygın bulunan ametal kimyasal elementtir.
- [Grafit](https://tr.wikipedia.org/wiki/Grafit) — Grafit ya da karataş yumuşak, yağlı, kâğıt üzerinde iz bırakan, gri-siyah renkli katı bir maddedir.
- [Elmas](https://tr.wikipedia.org/wiki/Elmas) — Elmas, bilinen en sert maddelerden biridir ve değerli bir taştır.
- [Fulleren](https://tr.wikipedia.org/wiki/Fulleren) — Fulleren, Fransa'nın Grand Est bölgesine bağlı Haut-Rhin ilinde bulunan bir komündür.
- [Karbon nanotüpler](https://tr.wikipedia.org/wiki/Karbon_nanot%C3%BCpler) — Karbon Nanotüp, karbon elementinin uzunluk-çap oranı 28x106:1 olan allotropu.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Grafen) · CC BY-SA 4.0 — Görsel: AlexanderAlUS · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Graphen.jpg)*

---

## 📝 Çalışma Soruları

1. **Nanoteknoloji** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Nanoteknoloji** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Nanoteknoloji** ile **Atom** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Karbon nanotüp** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Karbon nanotüp** ile **Karbon** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Taramalı tünelleme mikroskobu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Taramalı tünelleme mikroskobu** ile **Atom** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **Grafen** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **Grafen** maddesinin «Tanım» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
10. **Grafen** ile **Karbon** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Nanoteknoloji**, **Karbon nanotüp**, **Taramalı tünelleme mikroskobu**, **Grafen** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Nanoteknoloji Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Nanoteknoloji Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Nanoteknoloji Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Nanoteknoloji Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Nanoteknoloji Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Nanoteknoloji Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Nanoteknoloji Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
