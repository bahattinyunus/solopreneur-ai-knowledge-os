[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Makine Resim ve Konstrüksiyon — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Teknik resim** | Technical drawing | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 5.332 |
| 2 | **Engineering drawing** | Engineering drawing | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 1.360.064 |
| 3 | **Kumpas** | Calipers | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 11.854 |
| 4 | **Screw thread** | Screw thread | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 2.687 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Makine Resim ve Konstrüksiyon"])
    B --> K1["Teknik resim"]
    K1 -.-> K1_1("Mühendis")
    K1 -.-> K1_2("Mimar")
    B --> K2["Engineering drawing"]
    K2 -.-> K2_1("Technical drawing")
    K2 -.-> K2_2("Assembly drawing")
    B --> K3["Kumpas"]
    K3 -.-> K3_1("Ölçüm")
    B --> K4["Screw thread"]
    K4 -.-> K4_1("Helix")
    K4 -.-> K4_2("Threaded fastener")
```

---

## 1. Teknik resim

![Teknik resim](../../assets/lessons/technical_drawing.webp)

Teknik resim, bir şeyin nasıl çalıştığını veya üretildiğini anlamak üzere yapılan çizim. Mühendisler ve mimarlar arasındaki iletişimi en kolay ve en doğru şekilde sağlaması açısından büyük öneme sahip teknik bir alfabedir. Temelde doğrular ve eğrilerin çeşitli şekillerde bir araya gelmesiyle oluşan teknik resim, yapılması istenen konstrüksiyon ve tasarımın kâğıt üzerinde tanımlanması sanatıdır.

Teknik resim, tasarımdan üretime, pazarlamadan kullanıma kadar bir ürünün başından geçen her aşamada ilgili kişilere yol gösterir. Teknik resim, ürünün malzemesini, nasıl imal edileceğini, boyutlarını, toleranslarını, yüzey kalitesini, sertlik değerlerini, ısıl işlemini vb. tüm imalat yöntemlerini daha sonrasında ürünün montajını, taşınmasını ve hatta kullanımını belirli kurallar ve standartlar çerçevesinde anlatır.

Daha önceleri çeşitli takımların (cıvata, somun ve sembol şablonları, aydınger kağıdı, iletki (minkale), gönyeler, kurşun kalemler, silgiler, resim kâğıtları, çini mürekkebi, resim masası, resim tahtası, cetvel, daire şablonu, pistole'ler (yay cetvelleri), yazı şablonları, rapido takımı, T cetveli (85 veya 100 cm), pergel takımı vs.) yardımıyla el ile çizilen teknik resimler, gelişen teknolojiye ayak uydurmuş ve günümüzde büyük bir oranda bilgisayarlarda CAD (Computer-Aided Design) programları yardımıyla çizilmektedir.

### 🔎 CAD (Bilgisayarlı Tasarım)

Solid Edge 2D Drafting ücretsizdir. Yani çizim masasından kalkıp bilgisayara geçmek istiyorsanız hemen indirin-kurun-çizin. Solid Edge 2D Teknik resim programı parametrik yapıya sahip olmakla birlikte kullanımı son derece kolaydır.

En yaygın çizim programı AutoCAD'dir. Ancak katı modelleme (3 boyutlu çizim) kabiliyetleri gelişmiş değildir. Bu tür çizimler için 3ds-max,

Sketchup, CATIA, UGNX, Solidworks, Autodesk Inventor Solid Edge ve PRO/ENGINEER gibi programlar kullanılır. Günümüzde kullandığımız birçok araç ve alet bu programlarla tasarlanmaktadır.

AutoCAD ile sayılan diğer programlar arasındaki fark, 3 boyutlu çizim kabiliyetlerindeki gelişmişlikten çok parametrik (ölçülerin ve çizimlerin geri dönüşümlü değiştirilebilinirliği) olup olmamalarından kaynaklanmaktadır. AutoCAD bir parametrik çizim programı değildir.

### 🔎 CAM (Bilgisayarlı Üretim)

Bu tip çizim ya da modelleme programları sayesinde günümüz teknolojik koşulları çerçevesinde CNC tezgâhlarda üretim yapılmaktadır. Bu tür uygulamalar için CAM (Computer Aided Manufacturing) programları kullanılmaktadır.Cam yapmak için solidcam, catia, ezcam, powermill, mastercam vb.birçok CNC kod üreten program vardır.

**Maddenin ana başlıkları:** CAD (Bilgisayarlı Tasarım) · CAM (Bilgisayarlı Üretim) · Teknik resimde kullanılan araçlar · Görüntüler

**Komşu kavramlar:**

- [Mühendis](https://tr.wikipedia.org/wiki/M%C3%BChendis) — Mühendisler, mühendisliğin uygulayıcıları olarak, işlevsel hedefleri ve gereksinimleri yerine getirmek için makineler, karmaşık sistemler, yapılar, aletler ve malzemeler icat eden, tasarlayan, analiz eden, inşa eden ve…
- [Mimar](https://tr.wikipedia.org/wiki/Mimar) — Mimar veya arkitekt, yapıları mimari ilkeler (sağlamlık, işlevsellik, estetik) doğrultusunda dizayn eden, bunu yaparken kullanıcı isteklerini göz önünde bulunduran ve genellikle yapım sürecini de kontrol eden,…
- [Tasarım](https://tr.wikipedia.org/wiki/Tasar%C4%B1m) — Tasarım, bir nesne, süreç veya sistem için kavram veya öneridir.
- [Cıvata](https://tr.wikipedia.org/wiki/C%C4%B1vata) — Cıvata, birbirine bağlanmak istenen parçaların üzerine delik açılıp ucuna somun takılarak sıkıştırılan bir bağlantı elemanıdır.
- [Aydınger kağıdı](https://tr.wikipedia.org/wiki/Ayd%C4%B1nger_ka%C4%9F%C4%B1d%C4%B1) — Aydınger kağıdı; kaygan yüzeyli, yarı saydam, genel olarak çizim yaparken ve yapılan çizimleri kopyalarken kullanılan özel bir kâğıt çeşididir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Teknik_resim) · CC BY-SA 4.0 — Görsel: Wedrey · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:AcotacionTecnico.svg)*

---

## 2. Engineering drawing

![Engineering drawing](../../assets/lessons/engineering_drawing.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

An engineering drawing is a type of technical drawing. A common use is to specify the geometry necessary for the construction of a component and is called a detail drawing. Usually, a number of drawings are necessary to completely specify even a simple component. These drawings are linked together by a "master drawing." This "master drawing" is more commonly known as an assembly drawing. The assembly drawing gives the drawing numbers of the subsequent detailed components, quantities required, construction materials and possibly 3D images that can be used to locate individual items. Although mostly consisting of pictographic representations, abbreviations and symbols are used for brevity and additional textual explanations may also be provided to convey the necessary information.

The process of producing engineering drawings is often referred to as technical drawing or drafting (draughting). Drawings typically contain multiple views of a component, although additional scratch views may be added of details for further explanation. Only the information that is a requirement is typically specified. Key information such as dimensions is usually only specified in one place on a drawing, avoiding redundancy and the possibility of inconsistency. Suitable tolerances are given for critical dimensions to allow the component to be manufactured and function. More detailed production drawings may be produced based on the information given in an engineering drawing. Drawings have an information box or title block containing who drew the drawing, who approved it, units of dimensions, meaning of views, the title of the drawing and the drawing number.

### 🔎 History

Technical drawing has existed since ancient times. Complex technical drawings were made in renaissance times, such as the drawings of Leonardo da Vinci. Modern engineering drawing, with its precise conventions of orthographic projection and scale, arose in France at a time when the Industrial Revolution was in its infancy. L. T. C. Rolt's biography of Isambard Kingdom Brunel says of his father, Marc Isambard Brunel, that "It seems fairly certain that Marc's drawings of his block-making machinery (in 1799) made a contribution to British engineering technique much greater than the machines they represented. For it is safe to assume that he had mastered the art of presenting three-dimensional objects in a two-dimensional plane which we now call mechanical drawing.

### 🔎 Standardization and disambiguation

Engineering drawings specify the requirements of a component or assembly which can be complicated. Standards provide rules for their specification and interpretation. Standardization also aids internationalization, because people from different countries who speak different languages can read the same engineering drawing, and interpret it the same way.

One major set of engineering drawing standards is ASME Y14.5 and Y14.5M (most recently revised in 2018). These apply widely in the United States, although ISO 8015 (Geometrical product specifications (GPS) — Fundamentals — Concepts, principles and rules) is now also important. In 2018, ASME AED-1 was created to develop advanced practices unique to aerospace and other industries and supplement to Y14.5 Standards.

**Maddenin ana başlıkları:** History · Standardization and disambiguation · Media · Systems of dimensioning and tolerancing · Common features · Conventional parts (areas) · Abbreviations and symbols · Example

**Komşu kavramlar:**

- [Technical drawing](https://en.wikipedia.org/wiki/Technical_drawing) — Technical drawing, or drafting, is the act and discipline of composing drawings that visually communicate how something functions or is constructed.
- [Assembly drawing](https://en.wikipedia.org/wiki/Assembly_drawing) — Technical drawing, or drafting, is the act and discipline of composing drawings that visually communicate how something functions or is constructed.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Engineering_drawing) · CC BY-SA 4.0 — Görsel: Sven Gleich · CC BY-SA 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:DIN_69893_hsk_63a_drawing.png)*

---

## 3. Kumpas

![Kumpas](../../assets/lessons/vernier_caliper.webp)

Kumpas, hassas ölçüm aletidir. Nesnelerin genişlik, uzunluk ve derinliğini ölçmek için kullanılır.

Ölçüm hassasiyetine, ölçüm şekline göre çeşitleri bulunur. Derinlik kumpası, delik kumpası gibi çeşitleri vardır ama tümünün ölçüm sistemleri aynıdır.

İki çenesi arasında kalan kısmı ölçen, sürgülü bir alettir. Şekli kabaca boru anahtarını andırır. Bir sabit cetvel üzerinde gezen hareketli bir parçadan oluşur. Gezen kısmına verniyer adı verilir. Birçok sektörde kullanılır. Hassasiyeti, yapılan işe göre değişir.

Sabit ve Hareketli Çeneler; parçanın dış ebatlarını ölçmek için kullanılır.

Sabit ve Hareketli İç Çap Çenesi (Horoz); parçanın içinde kalan genişlikleri, delik ve kanalları ölçmek için kullanılır.

Derinlik ölçme çubuğu (Kılıç); parça yüksekliğini ölçmede kolaylık sağlar, parçanın üzerinde bulunan derinlikleri ölçmek için kullanılır.

Metrik Cetvel; kumpasın “mm” cinsinden değerleri okunması için kullanılan bölümüdür.

İnç ölçüm cetveli; kumpasın “inç” cinsinden değerleri okunması için kullanılan bölümüdür.

Metrik verniyer; parçanın" mm" cinsinden ondalık değerinin okunmasını sağlar. “mm” cinsinde daha hassas ölçünün alındığı yerdir.

İnç verniyer; parçanın “inç” cinsinden ondalık değerinin okunmasını sağlar.” İnç” cinsinden daha hassas ölçünün alındığı yerdir.

Sabitleme mandalı; hareketli çeneyi sabitler

### 🔎 Standart kumpas

İki çenesi arasında kalan kısmı ölçen, sürgülü bir alettir. Şekli kabaca boru anahtarını andırır. Bir sabit cetvel üzerinde gezen hareketli bir parçadan oluşur. Gezen kısmına verniyer adı verilir. Birçok sektörde kullanılır. Hassasiyeti, yapılan işe göre değişir.

Sabit ve Hareketli Çeneler; parçanın dış ebatlarını ölçmek için kullanılır.

Sabit ve Hareketli İç Çap Çenesi (Horoz); parçanın içinde kalan genişlikleri, delik ve kanalları ölçmek için kullanılır.

Derinlik ölçme çubuğu (Kılıç); parça yüksekliğini ölçmede kolaylık sağlar, parçanın üzerinde bulunan derinlikleri ölçmek için kullanılır.

Metrik Cetvel; kumpasın “mm” cinsinden değerleri okunması için kullanılan bölümüdür.

İnç ölçüm cetveli; kumpasın “inç” cinsinden değerleri okunması için kullanılan bölümüdür.

Metrik verniyer; parçanın" mm" cinsinden ondalık değerinin okunmasını sağlar. “mm” cinsinde daha hassas ölçünün alındığı yerdir.

**Maddenin ana başlıkları:** Standart kumpas

**Komşu kavramlar:**

- [Ölçüm](https://tr.wikipedia.org/wiki/%C3%96l%C3%A7%C3%BCm) — Ölçme ya da ölçüm, bilinmeyen bir büyüklüğün aynı türden olan, ancak bilinen bir büyüklükle kıyaslanmasına denir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kumpas) · CC BY-SA 4.0 — Görsel: Simon A. Eugster · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Caliper_detail_view.jpeg)*

---

## 4. Screw thread

![Screw thread](../../assets/lessons/screw_thread.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A screw thread is a helical structure used to convert between rotational and linear movement or force. A screw thread is a ridge wrapped around a cylinder or cone in the form of a helix, with the former being called a straight thread and the latter called a tapered thread. A screw thread is the essential feature of the screw as a simple machine and also as a threaded fastener.

The mechanical advantage of a screw thread depends on its lead, which is the linear distance the screw travels in one revolution. In most applications, the lead of a screw thread is chosen so that friction is sufficient to prevent linear motion being converted to rotary, that is so the screw does not slip even when linear force is applied, as long as no external rotational force is present. This characteristic is essential to the vast majority of its uses. The tightening of a fastener's screw thread is comparable to driving a wedge into a gap until it sticks fast through friction and slight elastic deformation.

### 🔎 Applications

Screw threads have several applications:

Fasteners such as wood screws, plastic screws, machine screws, nuts, and bolts.

Connecting threaded pipes and hoses to each other and to caps and fixtures.

Moving objects linearly by converting rotary motion to linear motion, as in the leadscrew of a jack.

Measuring by correlating linear motion to rotary motion (and simultaneously amplifying it), as in a micrometer.

Linearly moving an object a precise distance, as in a leadscrew of a lathe.

In all of these applications, the screw thread has two main functions:

Convert rotary motion into linear motion.

Prevent linear motion without the corresponding rotation.

### 🔎 Design

Every matched pair of threads, external and internal, can be described as male and female. Generally speaking, the threads on an external surface are considered male, while the ones on an internal surface are considered female. For example, a screw has male threads, while its matching hole (whether in nut or substrate) has female threads. This property is called gender. Assembling a male-threaded fastener to a female-threaded one is called mating.

The helix of a thread can twist in two possible directions, which is known as handedness. Most threads are oriented so that the threaded item, when seen from a point of view on the axis through the center of the helix, moves away from the viewer when it is turned in a clockwise direction, and moves towards the viewer when it is turned counterclockwise. This is known as a right-handed (RH) thread, because it follows the right-hand grip rule.

**Maddenin ana başlıkları:** Applications · Design · History · Standardization · Engineering drawing · Manufacturing · Inspection

**Komşu kavramlar:**

- [Helix](https://en.wikipedia.org/wiki/Helix) — A helix (; pl. helices) is a shape like a cylindrical coil spring or the thread of a machine screw.
- [Threaded fastener](https://en.wikipedia.org/wiki/Threaded_fastener) — A fastener (US English) or fastening (UK English) is a hardware device that mechanically joins or affixes two or more objects together.
- [Mechanical advantage](https://en.wikipedia.org/wiki/Mechanical_advantage) — Mechanical advantage is a measure of the force amplification achieved by using a tool, mechanical device or machine system.
- [Friction](https://en.wikipedia.org/wiki/Friction) — Friction is the force resisting the relative motion of solid surfaces, fluid layers, and material elements sliding or grinding against each other.
- [Linear motion](https://en.wikipedia.org/wiki/Linear_motion) — Linear motion, also called rectilinear motion, is one-dimensional motion along a straight line, and can therefore be described mathematically using only one spatial dimension.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Screw_thread) · CC BY-SA 4.0 — Görsel: Audrius Meskauskas · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dubendorf_floodgate.jpg)*

---

## 📝 Çalışma Soruları

1. **Teknik resim** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Teknik resim** maddesinin «CAD (Bilgisayarlı Tasarım)» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Teknik resim** ile **Mühendis** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Engineering drawing** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Engineering drawing** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Engineering drawing** ile **Technical drawing** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Kumpas** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Kumpas** maddesinin «Standart kumpas» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Kumpas** ile **Ölçüm** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Screw thread** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Screw thread** maddesinin «Applications» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Screw thread** ile **Helix** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Teknik resim**, **Engineering drawing**, **Kumpas**, **Screw thread** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Makine Resim ve Konstrüksiyon Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Makine Resim ve Konstrüksiyon: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Makine Resim ve Konstrüksiyon: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Makine Resim ve Konstrüksiyon: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Makine Resim ve Konstrüksiyon: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Makine Resim ve Konstrüksiyon: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Makine Resim ve Konstrüksiyon: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
