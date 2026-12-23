[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Yapay Zeka Destekli Nanoteknoloji — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Nanoteknoloji** | Nanotechnology | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 5.746.497 |
| 2 | **Atomic force microscopy** | Atomic force microscopy | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Moleküler dinamik** | Molecular dynamics | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 298.657 |
| 4 | **Fulleren** | Fullerene | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 48.596 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Yapay Zeka Destekli Nanoteknoloji"])
    B --> K1["Nanoteknoloji"]
    K1 -.-> K1_1("Atom")
    K1 -.-> K1_2("Molekül")
    B --> K2["Atomic force microscopy"]
    K2 -.-> K2_1("Scanning probe microscopy")
    B --> K3["Moleküler dinamik"]
    K3 -.-> K3_1("Molekül")
    K3 -.-> K3_2("Atom")
    B --> K4["Fulleren"]
    K4 -.-> K4_1("Karbon")
    K4 -.-> K4_2("Atom")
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

## 2. Atomic force microscopy

![Atomic force microscopy](../../assets/lessons/atomic_force_microscopy.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Atomic force microscopy (AFM) or scanning force microscopy (SFM) is a very-high-resolution type of scanning probe microscopy (SPM), with demonstrated resolution on the order of fractions of a nanometer, more than 1,000 times better than the optical diffraction limit.

Atomic force microscopy (AFM) gathers information by "feeling" or "touching" the surface with a mechanical probe. Piezoelectric elements that facilitate tiny but accurate and precise movements on (electronic) command enable precise scanning. Despite the name, the atomic force microscope does not use the nuclear force.

The AFM has three major abilities: force measurement, topographic imaging, and manipulation.

In force measurement, AFMs can be used to measure the forces between the probe and the sample as a function of their mutual separation. This can be applied to perform force spectroscopy, to measure the mechanical properties of the sample, such as the sample's Young's modulus, a measure of stiffness.

For imaging, the reaction of the probe to the forces that the sample imposes on it can be used to form an image of the three-dimensional shape (topography) of a sample surface at a high resolution. This is achieved by raster scanning the position of the sample with respect to the tip and recording the height of the probe that corresponds to a constant probe-sample interaction (see § Topographic image for more). The surface topography is commonly displayed as a pseudocolor plot.

### 🔎 Overview

Atomic force microscopy (AFM) gathers information by "feeling" or "touching" the surface with a mechanical probe. Piezoelectric elements that facilitate tiny but accurate and precise movements on (electronic) command enable precise scanning. Despite the name, the atomic force microscope does not use the nuclear force.

The AFM has three major abilities: force measurement, topographic imaging, and manipulation.

In force measurement, AFMs can be used to measure the forces between the probe and the sample as a function of their mutual separation. This can be applied to perform force spectroscopy, to measure the mechanical properties of the sample, such as the sample's Young's modulus, a measure of stiffness.

### 🔎 Principles

The AFM consists of a cantilever with a sharp tip (probe) at its end that is used to scan the specimen surface. The cantilever is typically silicon or silicon nitride with a tip radius of curvature on the order of nanometers. When the tip is brought into proximity of a sample surface, forces between the tip and the sample lead to a deflection of the cantilever according to Hooke's law. Depending on the situation, forces that are measured in AFM include mechanical contact force, van der Waals forces, capillary forces, chemical bonding, electrostatic forces, magnetic forces (see magnetic force microscope, MFM), Casimir forces, solvation forces, etc. Along with force, additional quantities may simultaneously be measured through the use of specialized types of probes (see scanning thermal microscopy, scanning joule expansion microscopy, photothermal microspectroscopy, etc.).

**Maddenin ana başlıkları:** Overview · Principles · Topographic image · Force spectroscopy · Identification of individual surface atoms · Probe · Forces as a function of tip geometry · AFM cantilever-deflection measurement

**Komşu kavramlar:**

- [Scanning probe microscopy](https://en.wikipedia.org/wiki/Scanning_probe_microscopy) — Scanning probe microscopy (SPM) is a branch of microscopy that forms images of surfaces using a physical probe that scans the specimen.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Atomic_force_microscopy) · CC BY-SA 4.0 — Görsel: Gannu03 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Atomic_Force_Microscope_01.jpg)*

---

## 3. Moleküler dinamik

![Moleküler dinamik](../../assets/lessons/molecular_dynamics.webp)

Moleküler dinamik (MD), atomların ve moleküllerin fiziksel hareketlerini incelemek için bir bilgisayar simülasyon yöntemidir. Atomların ve moleküllerin sabit bir süre boyunca etkileşime girmesine izin verilir ve bu da sistemin dinamik evrimi hakkında bilgi verir. En yaygın versiyonda, atomların ve moleküllerin yörüngeleri, parçacıklar ve bunların potansiyel enerjileri arasındaki kuvvetlerin çoğu zaman atomlararası potansiyeller veya moleküler mekanik kuvvet alanları kullanılarak hesaplandığı, etkileşen parçacıkların bir sistemi için Newton'un hareket denklemlerinin sayısal olarak çözülmesiyle belirlenir. Metot ilk olarak 1950'lerin sonunda teorik fizik alanında geliştirildi, ancak günümüzde çoğunlukla kimyasal fizik, malzeme bilimi ve biyomoleküllerin modellenmesinde uygulanmaktadır.

Moleküler sistemler tipik olarak çok sayıda parçacıktan oluştuğundan, bu tür karmaşık sistemlerin özelliklerini analitik olarak belirlemek mümkün değildir; MD simülasyonu, sayısal yöntemleri kullanarak bu sorunu çözmektedir. Bununla birlikte, uzun MD simülasyonları matematiksel olarak kötü koşullandırılmıştırlar (yüksek koşul sayısına sahiptir), yani sayısal entegrasyonda uygun algoritma ve parametrelerin seçimi ile minimize edilebilecek, ancak tamamen ortadan kalkamayan kümülatif hatalar oluştururlar.

Ergodik hipoteze uyan sistemler için, bir moleküler dinamik simülasyonunun evrimi, sistemin makroskopik termodinamik özelliklerini belirlemek için kullanılabilir: bir ergodik sistemin zaman ortalamaları, mikrokanonik topluluk ortalamalarına karşılık gelir.

### 🔎 Tarih

Monte Carlo simülasyonlarının önceki başarılarından sonra, yöntem ilk kez 1950'lerin ortalarında Fermi, Pasta, Ulam ve Tsingou tarafından geliştirilmiştir. 1957'de Alder ve Wainwright, sert küreler arasında mükemmel elastik çarpışmaları simüle etmek için bir IBM 704 bilgisayarı kullandı. 1960 yılında Gibson ve ark. yapışkan bir yüzey kuvveti ile birlikte Born-Mayer tipi itici etkileşimi kullanarak katı bakırın radyasyon hasarını simüle etti. 1964 yılında, Rahman, bir Lennard-Jones potansiyeli kullanan, sıvı argonun dönüm noktası simülasyonlarını yayınladı. Kendi kendine yayılma katsayısı gibi sistem özelliklerinin hesaplanması deneysel verilerle deneysel verilerle iyi karşılaştırıldı.

### 🔎 Uygulama alanları

İlk olarak teorik fizikte kullanılan MD yöntemi, malzeme biliminde kısa süre sonra popülerlik kazanmıştır ve 1970'lerden beri biyokimya ve biyofizikte de yaygındır. MD, X ışını kristalografisi veya NMR spektroskopisinden elde edilen deneysel kısıtlamalara dayanarak proteinlerin ve diğer makromoleküllerin 3 boyutlu yapılarını geliştirmek/daha iyi hale getirmek için sıklıkla kullanılır. Fizikte, MD, ince film büyümesi ve iyon alt ekimi gibi doğrudan gözlemlenemeyen atomik seviye fenomenlerin dinamiklerini incelemek ve ayrıca henüz yaratılmayan veya henüz yaratılamayan nanoteknolojik cihazların fiziksel özelliklerini incelemek için kullanılır. Biyofizik ve yapısal biyolojide, bu yöntem proteinler ve nükleik asitler gibi makromoleküllerin hareketlerini incelemek için sıkça uygulanır.

**Maddenin ana başlıkları:** Tarih · Uygulama alanları · Uygulama örnekleri · Moleküler dinamik algoritmaları · MD simülasyonları için özel donanım · MD simülasyonları için bir donanım olarak grafik kartı

**Komşu kavramlar:**

- [Molekül](https://tr.wikipedia.org/wiki/Molek%C3%BCl) — Molekül, birbirine bağlı gruplar halindeki atomların oluşturduğu kimyasal bileşiklerin en küçük temel yapısına verilen addır.
- [Atom](https://tr.wikipedia.org/wiki/Atom) — Atom veya ögecik, bilinen evrendeki tüm maddenin kimyasal ve fiziksel niteliklerini taşıyan en küçük yapı taşıdır.
- [Potansiyel enerji](https://tr.wikipedia.org/wiki/Potansiyel_enerji) — Potansiyel enerji, cisimlerin bir alanda bulundukları fiziksel durumlardan ötürü depoladığı kabul edilen enerjidir.
- [Kuvvet](https://tr.wikipedia.org/wiki/Kuvvet) — Fizik disiplininde, kuvvet bir cismin hızını değiştirmeye zorlayabilen, yani ivmelenmeye sebebiyet verebilen — hızında veya yönünde bir değişiklik oluşturabilen — bir etki olarak tanımlanır; bu etki diğer kuvvetlerle…
- [Teorik fizik](https://tr.wikipedia.org/wiki/Teorik_fizik) — Teorik fizik, fiziğin matematiksel modellemeler ve fiziksel nesnelerin soyutlandırılmaları çalışmaları ve doğa olaylarını açıklayan, gerçekselleştiren ve tahmin yürüten fizik dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Molek%C3%BCler_dinamik) · CC BY-SA 4.0 — Görsel: Knordlun · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Molecular_dynamics_algorithm.png)*

---

## 4. Fulleren

![Fulleren](../../assets/lessons/fullerene.webp)

Fulleren veya Buckminster fulleren (diğer ismiyle "Buckyballs"), tamamen 60 Karbon atomuyla meydana gelmiş bir tür moleküldür. Küre, silindir veya elipsoit şekillerinde bulunabilir.

Fullerenler, sadece 1 nanometre çapındadırlar. 1 nanometrenin ise, 1 milimetrenin milyonda biri olduğu düşünülürse, bu bir insan tırnağının her saniyede uzadığı miktar kadardır. Fulleren'ın kimyasal formülü C60'tır. Fulleren'ın asıl ismi ise, Buckminster Fullerene'dir. Daha sonra kimyacılar tarafından bu isim, "Buckyball" olarak kısaltılmıştır. "Bucky" ismi ise, bu buluşun sahibi Buckminster Fuller'den gelmektedir.

Ayrıca, yalnızca 1 Buckyball; 20 altıgen ve 12 beşgen şeklinde dizili 60 Karbondan oluşmaktadır (C60).

"Küresel Fullerenes" olarak da adlandırılan Buckyballs'ın silindirik olanlarına Karbon nanotüpler veya buckytubeslar da denir. Buckyballs, dünyada çok nadir de olsa bulunuyor.

Fullerenler üzerine ilk yayın Japon kimyager Eiji Osawa tarafından 1970 yılında yapıldı. Eiji Osawa teorik yöntemler ile Fullerenlerin kararlı olabileceklerini tahmin etti.

Bu ve diğer yayınları Japon dilinde olduğu için, dünya çapında tanınmadı. 15 yıl sonra 14 Kasım 1985 Nature dergisinde Robert F. Curl, Jr (ABD), Sör Harold W. Kroto (İngiltere) ve Richard E. Smalley (ABD) araştırmacılar tarafından yayınlanan yayın dünya çapında ilgi görmüştür. Bunlar 1996 Nobel Kimya Ödülü'nü kazanırken, Osawa göz ardı edildi.

2010 yılında fullerenlerin varlığı Hubble Uzay Teleskobu Spitzer ile gezegenimsi bulutsu Tc 1'de kızılötesi görüntüleri ile tespit edildi. Fullerenler böylece dünyadışı en büyük kanıtlanmış moleküllerdir.

### 🔎 Genel bilgi

Fullerenler, sadece 1 nanometre çapındadırlar. 1 nanometrenin ise, 1 milimetrenin milyonda biri olduğu düşünülürse, bu bir insan tırnağının her saniyede uzadığı miktar kadardır. Fulleren'ın kimyasal formülü C60'tır. Fulleren'ın asıl ismi ise, Buckminster Fullerene'dir. Daha sonra kimyacılar tarafından bu isim, "Buckyball" olarak kısaltılmıştır. "Bucky" ismi ise, bu buluşun sahibi Buckminster Fuller'den gelmektedir.

Ayrıca, yalnızca 1 Buckyball; 20 altıgen ve 12 beşgen şeklinde dizili 60 Karbondan oluşmaktadır (C60).

"Küresel Fullerenes" olarak da adlandırılan Buckyballs'ın silindirik olanlarına Karbon nanotüpler veya buckytubeslar da denir. Buckyballs, dünyada çok nadir de olsa bulunuyor.

### 🔎 Tarihi

Fullerenler üzerine ilk yayın Japon kimyager Eiji Osawa tarafından 1970 yılında yapıldı. Eiji Osawa teorik yöntemler ile Fullerenlerin kararlı olabileceklerini tahmin etti.

Bu ve diğer yayınları Japon dilinde olduğu için, dünya çapında tanınmadı. 15 yıl sonra 14 Kasım 1985 Nature dergisinde Robert F. Curl, Jr (ABD), Sör Harold W. Kroto (İngiltere) ve Richard E. Smalley (ABD) araştırmacılar tarafından yayınlanan yayın dünya çapında ilgi görmüştür. Bunlar 1996 Nobel Kimya Ödülü'nü kazanırken, Osawa göz ardı edildi.

2010 yılında fullerenlerin varlığı Hubble Uzay Teleskobu Spitzer ile gezegenimsi bulutsu Tc 1'de kızılötesi görüntüleri ile tespit edildi. Fullerenler böylece dünyadışı en büyük kanıtlanmış moleküllerdir.

**Maddenin ana başlıkları:** Genel bilgi · Tarihi · Üretimi · Varyasyonlar

**Komşu kavramlar:**

- [Karbon](https://tr.wikipedia.org/wiki/Karbon) — Karbon, doğada yaygın bulunan ametal kimyasal elementtir.
- [Atom](https://tr.wikipedia.org/wiki/Atom) — Atom veya ögecik, bilinen evrendeki tüm maddenin kimyasal ve fiziksel niteliklerini taşıyan en küçük yapı taşıdır.
- [Molekül](https://tr.wikipedia.org/wiki/Molek%C3%BCl) — Molekül, birbirine bağlı gruplar halindeki atomların oluşturduğu kimyasal bileşiklerin en küçük temel yapısına verilen addır.
- [Karbon nanotüp](https://tr.wikipedia.org/wiki/Karbon_nanot%C3%BCp) — Karbon Nanotüp, karbon elementinin uzunluk-çap oranı 28x106:1 olan allotropu.
- [Nanopartikül](https://tr.wikipedia.org/wiki/Nanopartik%C3%BCl) — Nanopartikül veya nanoparçacık, bir maddenin boyutları 100 nanometre ve altında kalan toz parçalarına verilen addır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Fulleren_%28molek%C3%BCl%29) · CC BY-SA 4.0 — Görsel: The original uploader was Mstroeck at English Wikipedia. Later… · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:C60a.png)*

---

## 📝 Çalışma Soruları

1. **Nanoteknoloji** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Nanoteknoloji** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Nanoteknoloji** ile **Atom** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Atomic force microscopy** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Atomic force microscopy** maddesinin «Overview» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Atomic force microscopy** ile **Scanning probe microscopy** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Moleküler dinamik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Moleküler dinamik** maddesinin «Tarih» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Moleküler dinamik** ile **Molekül** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Fulleren** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Fulleren** maddesinin «Genel bilgi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Fulleren** ile **Karbon** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Nanoteknoloji**, **Atomic force microscopy**, **Moleküler dinamik**, **Fulleren** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Yapay Zeka Destekli Nanoteknoloji Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Yapay Zeka Destekli Nanoteknoloji: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Yapay Zeka Destekli Nanoteknoloji: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Yapay Zeka Destekli Nanoteknoloji: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Yapay Zeka Destekli Nanoteknoloji: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Yapay Zeka Destekli Nanoteknoloji: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Yapay Zeka Destekli Nanoteknoloji: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
