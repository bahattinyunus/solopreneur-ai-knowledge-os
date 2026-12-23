[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Optik Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Optik** | Optics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 10.014.811 |
| 2 | **Mercek** | Lens | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Prizma** | Prism (optics) | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Optik fiber** | Optical fiber | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 319.904 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Optik Mühendisliği"])
    B --> K1["Optik"]
    K1 -.-> K1_1("Göz")
    K1 -.-> K1_2("Morötesi")
    B --> K2["Mercek"]
    K2 -.-> K2_1("Lens")
    K2 -.-> K2_2("Optik")
    B --> K3["Prizma"]
    K3 -.-> K3_1("Optik")
    K3 -.-> K3_2("Cam")
    B --> K4["Optik fiber"]
    K4 -.-> K4_1("Optik")
    K4 -.-> K4_2("Plastik")
```

---

## 1. Optik

![Optik](../../assets/lessons/optics.webp)

Optik, ışık hareketlerini, özelliklerini, ışığın diğer maddelerle etkileşimini inceleyen; fiziğin ışığın ölçümünü ve sınıflandırması ile uğraşan bir alt dalı. Optik, genellikle gözle görülebilen ışık dalgalarının ve gözle görülemeyen morötesi ve kızılötesi ışık dalgalarının hareketini inceler. Çünkü ışık bir elektromanyetik dalgadır ve diğer elektromanyetik dalga türleri (X-ray, mikrodalga, radyo dalgaları gibi) ile benzer özellikler gösterir.

Çoğu optik olay ışığın klasik elektromanyetizma tanımı ile açıklanabilmektedir. Işığın elektromanyetik tanımlarını tam anlamıyla pratikte kullanmak zordur. Pratik (uygulanabilir) optikte genelde basitleştirilmiş modeller kullanılır. Bu modellerin en yaygını olan geometrik optik; ışığı bir demet olarak ele alır ve ışığı yüzeylerden yansırken, geçerken bükülen bir çizgi varsayar. Fiziksel optik ise ışığın daha kapsamlı bir modelidir. Geometrik optikle açıklanamayan dalga, kırınım, girişim olaylarını barındırır. Tarihsel olarak ışığın demet temelli modeli dalga modelinden önce geliştirilmiştir. 19. yüzyılda elektromanyetik teorideki gelişim ışık dalgalarının aslında elektromanyetik dalga olduğunu göstermiştir.

Bazı optik fenomenleri dalga parçacık ikiliğini ortaya çıkarır. Bu etkiler kuantum mekaniği ile açıklanır. Işığın parçacık modeli söz konusu olduğunda ışık foton adı verilen parçacıkların birleşimi olarak modellenir. Kuantum optiği, kuantum mekaniğini optik sistemlerine uyarlar.

Bir bilim ve fizik dalı olarak optik, astronomi, mühendislik, fotoğrafçılık ve tıp (ağırlıklı olarak oftalmoloji ve optometri) gibi bilim dallarıyla ilintilidir ve bu dallarla birlikte çalışır.

### 🔎 Tarihçe

Optiğin tarihi Antik Mısır ve Mezopotamya uygarlıklarının merceği geliştirmesiyle başlar. Bilinen ilk mercekler, M.Ö. 700'lerde Asurlular tarafından cilalı kristalden ya da genellikle kuartz, yapılmıştır. Layard/Nimrud Merceği bunun bir örneğidir. Antik Romalılar, cam kürelere su doldurup mercek olarak kullanmışlardır. Optik alanında gelişmeler, ışık hakkındaki genel teoriler ile Yunan ve Hint filozofların geliştirdiği görme kuramlarını beraberinde getirdi. Bu ilerlemeler, Greko-Romen kültüründe geometrik optiğin gelişimini sağladı. "Optik" sözcüğü Yunanca görünüş, görünüm anlamına gelen "ὀπτική" sözcüğünden türemiştir.

Yunan felsefesi görme eyleminin nasıl gerçekleştiği konusunda iki teoriye ayrılmıştır; emisyon (yayılma) ve içe giriş teorisi. İçe giriş teorisine göre nesnelerden nesnenin kopyaları (eidola) göze gelir ve kopya göz tarafından yakalanınca görme eylemi gerçekleşir.

### 🔎 Klasik optik

Klasik optik iki ana dala ayrılır: geometrik optik ve fiziksel optik. Geometrik optikte ya da ışın optiği, ışığın düz çizgiler üzerinde yol aldığı varsayılır. Fiziksel optikte ya da dalga optiği, ışık elektromanyetik bir dalga olarak düşünülür.

Geometrik optik, dalga boyu optik elemanlar ve modellenen sistem için çok küçükse fiziksel optiğin indirgenmiş hali olarak düşünülebilir.

Geometrik optik ya da ışın optiği, ışığın dalga olarak yayılmasını farklı ortamlara geçerken yansıma veya kırılma yasalarıyla düz yolda ilerleyen ışınlar şeklinde gösterir. Bu yasaların ampirik keşfi 984 yıllarına kadar uzanır. Bu süreç içinde optik cihaz ve araç tasarımında bu yasalar kullanılmıştır. Yasalar şu şekilde özetlenebilir:

Işık ışını iki geçirgen yüzey arasından geçerken yansıyan ve kırılan ışınlar olmak üzere ikiye ayrılır.

**Maddenin ana başlıkları:** Tarihçe · Klasik optik · Modern optik

**Komşu kavramlar:**

- [Göz](https://tr.wikipedia.org/wiki/G%C3%B6z) — Göz, göz çukurunda bulunan, iri bir bilye büyüklüğünde, görmeyi sağlayan küremsi bir organdır.
- [Morötesi](https://tr.wikipedia.org/wiki/Mor%C3%B6tesi) — Ultraviyole (UV) veya morötesi; dalga boyu görünür ışıktan kısa, ancak X-ışınlarından uzun olan bir elektromanyetik radyasyon şeklidir.
- [Kızılötesi](https://tr.wikipedia.org/wiki/K%C4%B1z%C4%B1l%C3%B6tesi) — Kızılötesi (IR; bazen kızılötesi ışın olarak da adlandırılır), görünür ışıktan daha uzun ancak mikrodalgalardan daha kısa dalga boylarına sahip elektromanyetik radyasyondur (EMR). Kızılötesi spektral bant, kırmızı…
- [Mikrodalga](https://tr.wikipedia.org/wiki/Mikrodalga) — Mikrodalga, 1 metre ile 1 milimetre arasında değişen dalga boyları ile bir elektromanyetik radyasyon biçimidir.
- [Radyo dalgaları](https://tr.wikipedia.org/wiki/Radyo_dalgalar%C4%B1) — Radyo dalgaları, radyo frekansı ile gerçekleşen elektromanyetik dalgalardır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Optik) · CC BY-SA 4.0 — Görsel: D-Kuru · CC BY-SA 3.0 at · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Light_dispersion_of_a_mercury-vapor_lamp_with_a_flint_glass_prism_IPNr%C2%B00125.jpg)*

---

## 2. Mercek

![Mercek](../../assets/lessons/lens.webp)

Mercek ya da lens ışığın yönünü değiştiren (kıran), ışık ışınlarını birbirine yaklaştıran ya da uzaklaştıran optik alet.

Basit mercek tek bir optik elemanın kullanıldığı, bileşik mercek ise iki optik elemanın bir arada olduğu mercek tipidir. Bileşik mercek, basit mercek kullanıldığında ortaya çıkan sapınç olayının etkisini azaltmak için kullanılır. Mercekler genelde camdan ve saydam plastikten yapılır. Lensler, gereken şekle göre taşlanır, parlatılır veya kalıplanır. Bir mercek, ışığı odaklamadan kıran bir prizmadan farklı olarak, bir görüntü oluşturmak için ışığı odaklayabilir. Mikrodalga lensler, elektron lensler, akustik lensler veya patlayıcı lensler gibi görünür ışık dışındaki dalgaları ve radyasyonu benzer şekilde odaklayan veya dağıtan cihazlara da "mercekler" denir.

### 🔎 Tarihi

Lens (mercek) kelimesinin kökeni Latince'deki lentil kelimesinden gelmektedir. Lentil Latincede mercimek demektir.

İnsan yapımı en eski mercek antik Asur kentlerinden Nimrud'da bulunmuştur. David Brewster bu merceğin büyüteç olarak ya da ateş başlatma amaçlı kullanıldığını düşünmektedir çünkü Asurlular zamanında bulunan ince işlemeli oyma resimlerin büyüteç kullanılmadan yapılması imkânsızdır.

İçinde merceklerin geçtiği ilk yazılı eser Antik Yunan filozoflarından Aristofanes'in Bulutlar (MÖ 424)'ıdır. Bu eserde bir mercek, yangın çıkartma amacıyla kullanılmıştır.

### 🔎 Terimler

Mercekler temel olarak iki eğrisel kırıcı yüzeyden oluşur. (Kimi zaman bu yüzeylerden biri düz olabilir.)

Bu eğrileri uzatıp çember yaptığımızda oluşan çemberlerin yarıçapları eğrilik yarıçapı olarak adlandırılır. R1 ve R2 olarak gösterilir.

f merceğin odak uzaklığı, optik eksene paralel gelen ışınların toplandığı (ince kenarlıda) ya da bir noktadan çıkıyormuşçasına dağıldığı nokta(kalın kenarlıda)

n merceğin yapıldığı maddenin kırıcılık indisi

Bir merceğin odak uzaklığı mercekçi denklemi kullanılarak hesaplanır.

Mercekçi denklemindeki R1 ve R2'nin işareti seçilirken içbükeylik dikkate alınır. Eğer yüzey dışbükeyse + işaretli, içbükeyse - işaretli olur. Eğer yüzey eğri değil de düzse R=∞ alınır.

**Maddenin ana başlıkları:** Tarihi · Terimler · Çeşitleri · Sapınç · Kullanıldığı alanlar

**Komşu kavramlar:**

- [Lens](https://tr.wikipedia.org/wiki/Lens) — Lens (fotoğrafçılık), fotoğraf makinesi objektifi
- [Optik](https://tr.wikipedia.org/wiki/Optik) — Optik, ışık hareketlerini, özelliklerini, ışığın diğer maddelerle etkileşimini inceleyen; fiziğin ışığın ölçümünü ve sınıflandırması ile uğraşan bir alt dalı.
- [Sapınç](https://tr.wikipedia.org/wiki/Sap%C4%B1n%C3%A7) — Sapınç veya aberasyon, gerçek görüntünün, basit bir teorinin tahminlerinden olan farklılıklarına denir.
- [Cam](https://tr.wikipedia.org/wiki/Cam) — Cam ya da sırça, saydam veya yarı saydam, sert, kırılgan olan ve sıvıların muhafazasına imkân veren, inorganik amorf yapıda katı bir malzemedir.
- [Plastik](https://tr.wikipedia.org/wiki/Plastik) — Plastik; karbon (C), hidrojen (H), oksijen (O), azot (N) ve diğer organik ya da inorganik elementlerin oluşturduğu monomer adı verilen; basit yapıdaki moleküllü gruplardaki bağın koparılarak polimer adı verilen uzun ve…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Mercek) · CC BY-SA 4.0 — Görsel: Daderot · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Double-lens_burning_apparatus,_Ehrenfried_Walther_von_Tschirnhaus,_Kieslingswalde_(today_Slawonice,_Poland),_c._1690_-_Mathematisch-Physikalischer_Salon,_Dresden_-_DSC08133.JPG)*

---

## 3. Prizma

![Prizma](../../assets/lessons/prism_optics.webp)

Prizma, ışığın kırılması ve ayrıştırılması prensibine dayanan bir optik araçtır. Prizmalar, cam ya da plastik gibi saydam malzemelerden yapılmış, üçgen biçimindeki bir optik elemandır.

Bir prizma, ışığın farklı dalga boylarına göre farklı bir şekilde kırılması nedeniyle, beyaz ışığı ayrıştırabilir. Bu olaya disperisyon denir ve prizmanın ayrıntılı çalışma prensibi budur. Aynı zamanda prizmalar ışığı kırdıkları doğrultuda veya bir başka doğrultuda yön vermek için kullanılabilirler.

Prizmalar, optik aletlerde ve spektrometrelerde kullanılır. Spektrometreler, ışığın farklı dalga boylarını ölçerek, bir maddenin kimyasal bileşimini belirlemek için kullanılır. Prizmalar ayrıca, fotoğraf makinesi objektiflerinde, dürbünlerde ve teleskoplarda da kullanılır.

### 🔎 Prizma imalatı

Prizmalar kullanım amaçlarınca özelleştirilebilen optik araçlardır. Bu sebeple birçok çeşit prizma imalatı yöntemi bulunmaktadır. Ancak genel olarak prizma üretimi, ilk olarak, belirli bir sınıf ve cam türünden oluşan bir cam bloku (bir "blanck") elde edilir. Bu blok daha sonra metal elmaslı bir tekerlek tarafından bir neredeyse tamamen taşlanmış bir cam bloku şeklinde taşlanır veya oluşturulur. Bu aşamada, camın büyük bir kısmı hızlı bir şekilde tıraşlanır ve düz ama yine de pürüzlü yüzeyler elde edilir. Bu noktada, prizma olacak boyutlar çok yakın ve istenen özelliklere çok yakındır. Sonraki adım, yüzeyden alt tabakaları kaldıran ince taşlama işlemidir; bu aşama pürüzsüzleştirme olarak bilinir. İlk aşamadan kalan çizikler ikinci aşamada çıkarılır. Pürüzsüzleştirme işleminden sonra, cam yüzeyleri buzulu ve opak görünmektedir.

**Maddenin ana başlıkları:** Prizma imalatı

**Komşu kavramlar:**

- [Optik](https://tr.wikipedia.org/wiki/Optik) — Optik, ışık hareketlerini, özelliklerini, ışığın diğer maddelerle etkileşimini inceleyen; fiziğin ışığın ölçümünü ve sınıflandırması ile uğraşan bir alt dalı.
- [Cam](https://tr.wikipedia.org/wiki/Cam) — Cam ya da sırça, saydam veya yarı saydam, sert, kırılgan olan ve sıvıların muhafazasına imkân veren, inorganik amorf yapıda katı bir malzemedir.
- [Plastik](https://tr.wikipedia.org/wiki/Plastik) — Plastik; karbon (C), hidrojen (H), oksijen (O), azot (N) ve diğer organik ya da inorganik elementlerin oluşturduğu monomer adı verilen; basit yapıdaki moleküllü gruplardaki bağın koparılarak polimer adı verilen uzun ve…
- [Üçgen](https://tr.wikipedia.org/wiki/%C3%9C%C3%A7gen) — Bir üçgen düzlemde birbirine doğrusal olmayan üç noktayı birleştiren üç doğru parçasının birleşimidir.
- [Beyaz](https://tr.wikipedia.org/wiki/Beyaz) — Beyaz veya ak, görülebilir dalga boylarındaki tüm renkleri kapsayan renk.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Prizma) · CC BY-SA 4.0 — Görsel: Kelvinsong · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dispersive_prism.png)*

---

## 4. Optik fiber

![Optik fiber](../../assets/lessons/optical_fiber.webp)

Fiberoptik ya da optik fiber, kendi boyunca içinden ışığın yönlendirebildiği plastik veya cam fiberlerden oluşmuş bir optik liftir. Optik fiberler diğer iletişim malzemelerine oranla uzun mesafelerdeki veri iletişiminin daha hızlı ve yüksek değerlerde yapılabilmesine olanak verdikleri için fiberoptik haberleşme sistemlerinde çok sıklıkla kullanılmaktadırlar. Metal kablolar yerine fiber kabloların kullanılmasının nedeni, daha az kayba neden olmaları ve elektromanyetik etkileşimden etkilenmemeleridir. Optik fiberler aynı zamanda birçok sensör (alıcı) ve benzeri uygulamaların yapımında oldukça sık olarak kullanılmaktadırlar.

Işık, iç yansımalar aracılığıyla Optik fiberin merkezinde tutulmaktadır. Bu sayede fiber bir dalga kılavuzu gibi hareket etmektedir. Çoklu yayınma hatlarını ya da çapraz modları destekleyen fiberlere çok modlu fiberler (İngilizce, multimode fibers- MMF) denilir. Sadece tek bir modu destekleyen fiberlere ise tek modlu fiberler (İngilizce, singlemode fibers - SMF) denilmektedir. Çok modlu fiberler genellikle geniş çaplı bir merkeze sahiptir ve daha çok gücün iletilmesinin gerekli olduğu kısa mesafeli iletişim hatlarında kullanılırlar. Tek modlu fiberler ise 200 metrenin üzerindeki iletişim hatlarında kullanılmaktadırlar.

Fiberoptik kabloları birbirine eklemek elektrik tellerini ya da kablolarını eklemekten çok daha karmaşık bir işlemdir. Fiberlerin birleştirilecek uçları dikkatlice ayrılmalı ve mekanik olarak ya da elektrik arkı ile eritilerek birleştirilmelidir. Ayrıca daha sonra ayrılabilecek şekilde tasarlanmış özel konnektörler de mevcuttur.

### 🔎 Tarihi

Işığın haberleşmede kullanılması çok eskiye dayanmaktadır. İlk çağlarda itibaren kullanılmaya başlanmıştır. Kızılderililerin dumanla haberleşmesi bir optik haberleşme yöntemidir.

İlk adı ışık kablo olarak 1842'de kullanılmıştır. Bunun nedeni ışığın yansımalar yaparak bir kablo içerisinden akmasıdır.Bu popüler tanım

1884 yılında Colladonun hazırladığı bir makalede geçmektedir.18.yy sonlarına gelindiğinde Avrupa'da, semafor denilen işaret kollarından yararlanılan, optik telgraf sistemleri kullanılmaya başlanmıştır.

Modern anlamıyla ışığın iletiminden yararlanarak haberleşme sağlama çalışmaları eskiye dayanmaktadır. Graham Bell, gün ışığını taşıyıcı sinyal olarak kullanıp telefon sinyallerini yaklaşık 200 metrelik bir uzklığa göndermeyi başardı. Ancak bu buluş teknolojik yetersizlik ve hava koşullarının olumsuz etkisinden dolayı yaygınlaşamadı.

### 🔎 Plastik fiberler

Fiberler günlük hayatta plastikten de üretilebilir. Plastik kaplamalı fiberler ve silika özlü fiberler buna örnek olabilir. Fiber özü basitçe katı bir kaplama sağlamak için yüksek sıcaklıkta ısıtarak polimer banyosu içinden çekilir. Çok düşük enerjinin taşındığı, büyük öz yarıçaplı basamak indisli fiber üretimini bu işlem kolaylıkla ayarlar. Fazla maliyeti olmayan uygulamalarda bu tarz fiberler orta mesafe, orta bant genişliği iletişim sistemlerinde kullanılabilir. Fiberler plastikten de yapılabilir. Plastikten yapılan bu fiberler çok yüksek kayıplardan etkilenmektedir. Bunun sebebi büyükçe bir Rayleigh katkısıdır.

Camdan daha esnek bir yapıya sahip olan plastikler bu özelliklerinden dolayı daha büyük yarıçaplı plastik fiber üretimine katkı sağlamaktadır.

Telekomünikasyon alanında kullanılan fiberoptik kablolar veri taşıma altyapılarında kullanılan bir veri kablosu çeşididir.

**Maddenin ana başlıkları:** Tarihi · Plastik fiberler · Elektrik güç transferi · Preform · Türleri

**Komşu kavramlar:**

- [Optik](https://tr.wikipedia.org/wiki/Optik) — Optik, ışık hareketlerini, özelliklerini, ışığın diğer maddelerle etkileşimini inceleyen; fiziğin ışığın ölçümünü ve sınıflandırması ile uğraşan bir alt dalı.
- [Plastik](https://tr.wikipedia.org/wiki/Plastik) — Plastik; karbon (C), hidrojen (H), oksijen (O), azot (N) ve diğer organik ya da inorganik elementlerin oluşturduğu monomer adı verilen; basit yapıdaki moleküllü gruplardaki bağın koparılarak polimer adı verilen uzun ve…
- [Cam](https://tr.wikipedia.org/wiki/Cam) — Cam ya da sırça, saydam veya yarı saydam, sert, kırılgan olan ve sıvıların muhafazasına imkân veren, inorganik amorf yapıda katı bir malzemedir.
- [Lif](https://tr.wikipedia.org/wiki/Lif) — Lif, bitkilerden, hayvanlardan veya sentetik malzemelerden elde edilebilen, ince, uzun ve esnek yapılı ipliksi maddelerdir.
- [Kablo](https://tr.wikipedia.org/wiki/Kablo) — Kablo, elektrik akımı iletiminde kullanılan üzeri yalıtkan bir madde ile kaplı metalik bir iletken tel.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Optik_fiber) · CC BY-SA 4.0 — Görsel: Hustvedt · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fiber_optic_illuminated.jpg)*

---

## 📝 Çalışma Soruları

1. **Optik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Optik** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Optik** ile **Göz** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Mercek** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Mercek** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Mercek** ile **Lens** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Prizma** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Prizma** maddesinin «Prizma imalatı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Prizma** ile **Optik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Optik fiber** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Optik fiber** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Optik fiber** ile **Optik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Optik**, **Mercek**, **Prizma**, **Optik fiber** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Optik Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Optik Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Optik Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Optik Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Optik Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Optik Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Optik Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
