[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Tıp — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Tıp** | Medicine | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 76.184.109 |
| 2 | **Kalp** | Heart | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Cerrahi** | Surgery | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 9.932.492 |
| 4 | **Stetoskop** | Stethoscope | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 7.689 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Tıp"])
    B --> K1["Tıp"]
    K1 -.-> K1_1("Prognoz")
    K1 -.-> K1_2("Tedavi")
    B --> K2["Kalp"]
    K2 -.-> K2_1("Dolaşım sistemi")
    K2 -.-> K2_2("Akciğer")
    B --> K3["Cerrahi"]
    K3 -.-> K3_1("Cerrah")
    K3 -.-> K3_2("Tedavi")
    B --> K4["Stetoskop"]
    K4 -.-> K4_1("Çan")
    K4 -.-> K4_2("Diyafram")
```

---

## 1. Tıp

![Tıp](../../assets/lessons/medicine.webp)

Tıp, bir hastaya bakma, teşhis, prognoz, önleme, tedavi, yaralanma veya hastalıklarının palyasyonunu yönetme ve sağlığını geliştirme bilimi ve uygulamasıdır. Tıp, hastalıkların önlenmesi ve tedavisi yoluyla sağlığı korumak ve iyileştirmek için geliştirilen çeşitli sağlık uygulamalarını kapsar. Çağdaş tıp, yaralanma ve hastalıkları teşhis etmek, tedavi etmek ve önlemek için biyomedikal bilimleri, biyomedikal araştırmaları, genetiği ve tıbbi teknolojiyi, tipik olarak farmasötikler veya cerrahi yoluyla, ancak aynı zamanda psikoterapi, harici ateller ve traksiyon, tıbbi cihazlar, biyolojikler ve iyonlaştırıcı radyasyon gibi çeşitli tedaviler yoluyla uygular.

Tıp, tarih öncesi çağlardan beri uygulanmaktadır ve bu zamanın çoğunda bir sanat (bir yaratıcılık ve beceri alanı) olmuştur ve sıklıkla yerel kültürün dini ve felsefi inançlarıyla bağlantıları vardır. Örneğin, bir tıp adamı şifa için bitkileri uygular ve dualar ederdi ya da eski bir filozof ve hekim humorizm teorilerine göre kan alma işlemini uygulardı. Son yüzyıllarda, modern bilimin ortaya çıkışından bu yana çoğu tıp, sanat ve bilimin (tıp bilimi şemsiyesi altında hem temel hem de uygulamalı) bir kombinasyonu haline gelmiştir. Örneğin, sütur tekniği uygulama yoluyla öğrenilen bir sanat iken, dikiş atılan dokularda hücresel ve moleküler düzeyde neler olduğuna dair bilgi bilim yoluyla ortaya çıkmaktadır.

Günümüzde geleneksel tıp veya halk tıbbı olarak bilinen bilimsel tıp öncesi tıp biçimleri, bilimsel tıbbın yokluğunda yaygın olarak kullanılmaya devam etmektedir ve bu nedenle alternatif tıp olarak adlandırılmaktadır.

### 🔎 Etimoloji

Tıp, hastalıkların teşhisi, prognozu, tedavisi ve önlenmesi bilimi ve uygulamasıdır. "Tıp" kelimesi Arapça ṭbb kökünden gelen ṭibb طبّ "hekimlik mesleği ve ilmi" kelimesinden türetilmiştir. Arapça kelime, Süryanice ṭbbā טבא "bilgi, ilim" sözcüğünden türetilmiştir. Bu kelime ise yine Süryanicedeki ṭbb טבב "bilme, anlama" kökünden türetilmiştir.

### 🔎 Klinik uygulama

Tıbbi erişilebilirlik ve klinik uygulamalar, kültür ve teknolojideki bölgesel farklılıklar nedeniyle dünya genelinde değişiklik göstermektedir. Batı dünyasında modern bilimsel tıp oldukça gelişmişken, Afrika veya Asya'nın bazı bölgeleri gibi gelişmekte olan ülkelerde nüfus, sınırlı kanıt ve etkinliğe sahip ve uygulayıcılar için gerekli resmi eğitimin olmadığı geleneksel tıbba daha fazla güvenebilir.

Gelişmiş dünyada, kanıta dayalı tıp klinik uygulamalarda evrensel olarak kullanılmamaktadır; örneğin, 2007 yılında yapılan bir literatür taraması, müdahalelerin yaklaşık %49'unun yarar ya da zararı destekleyecek yeterli kanıttan yoksun olduğunu ortaya koymuştur.

Modern klinik uygulamada, doktorlar ve doktor asistanları, klinik muhakeme kullanarak hastalığı teşhis etmek, prognoz etmek, tedavi etmek ve önlemek için hastaları kişisel olarak değerlendirir.

**Maddenin ana başlıkları:** Etimoloji · Klinik uygulama · Kurumlar · Dallar · Eğitim ve yasal kontroller · Tıp etiği · Tarih · Kalite, verimlilik ve erişim

**Komşu kavramlar:**

- [Prognoz](https://tr.wikipedia.org/wiki/Prognoz) — Prognoz ya da öngörü, bir hastalığın seyri hakkında tahmini ve iyileşme şansı olup olmadığı anlamında kullanılan tıbbi bir terimdir.
- [Tedavi](https://tr.wikipedia.org/wiki/Tedavi) — Tedavi (Sağaltım). Sağlığı bozulmuş olan bireyi sağlıklı duruma kavuşturma amacıyla yapılan tıbbi işlemler bütünüdür.
- [Hastalık](https://tr.wikipedia.org/wiki/Hastal%C4%B1k) — Hastalık, bir organizmanın tamamının veya bir kısmının yapısını veya işlevini olumsuz yönde etkileyen ve hemen herhangi bir dış yaralanmaya bağlı olmayan belirli bir anormal durumdur.
- [Bilim](https://tr.wikipedia.org/wiki/Bilim) — Bilim veya ilim, nedensellik, merak ve amaç besleyen, olguları ve iddiaları deney, gözlem ve düşünce aracılığıyla sistematik bir şekilde inceleyen entelektüel ve uygulamalı disiplinler bütünüdür.
- [Sağlık](https://tr.wikipedia.org/wiki/Sa%C4%9Fl%C4%B1k) — Yaygın kullanımda ve tıpta sağlık, Dünya Sağlık Örgütüne göre, "yalnızca hastalık ve sakatlığın olmaması değil, fiziksel, zihinsel ve sosyal açıdan tam bir iyilik halidir". Zaman içinde farklı amaçlar için çeşitli…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/T%C4%B1p) · CC BY-SA 4.0 — Görsel: Luke Fildes · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_Doctor_Luke_Fildes_crop.jpg)*

---

## 2. Kalp

![Kalp](../../assets/lessons/human_heart.webp)

Kalp ya da yürek, pek çok hayvanda bulunan kaslı bir organdır. Bu organ dolaşım sisteminin kan damarları yoluyla kan pompalar. Pompalanan kan besin ve oksijeni vücudun gerekli yerlerine taşırken, karbondioksit gibi metabolik atıkları da gaz alışverişinin gerçekleştiği organlara (örneğin akciğerlere veya solungaçlara) taşır. İnsanlarda kalp yaklaşık olarak kapalı bir yumruk boyutundadır ve akciğerler arasında, göğsün orta bölmesinin hafif sol tarafındadır. Temel görevi kanı vücuda pompalamak olan kalp, metabolizma eylemleri sonucunda oluşan artık ürünlerin vücuttan uzaklaştırılması, vücut ısısının düzenlenmesi, asit-baz dengesinin korunması, hormonlar ve enzimlerin vücudun gerekli bölgelerine taşınması gibi görevleri yapar. Kalp, dolaşım sistemi içerisinde motor görevi yapar. Kalp insanda dakikada 60-80 atım arasında değişen bir hızla dakikada 5-35 litre arası, günlük ise 9.000 litre kanı vücuda pompalar. Günde yaklaşık 100 bin, yılda 40 milyon, tüm insan hayatı boyunca yaklaşık 2,5 milyar kere, hiç durmadan yaklaşık 8 bin ton kanı vücuda pompalar. Yetişkin bir kadında ortalama ağırlığı 200-280 gram, yetişkin bir erkekte ise 250-390 gram ağırlığındadır. Her kişinin, kalbinin yaklaşık kendi yumruğu büyüklüğünde olduğu sanılır.

Kalp, göğüs boşluğunda, 2 akciğer arasında, sternumun arkasında, diyafram kası üzerinde ve 4. 5. ve 6. costa'ların arka yüzünde, üçte ikisi orta çizginin solunda, üçte biri ise sağında yer almaktadır.

Elimizi göğsümüzün sol tarafına koyduğumuzda, kalbimizden gelen sesin nedeni kulakçık ile karıncık arasındaki kapakçıkların açılıp kapanmasıdır.

### 🔎 Köken bilim

Kalp sözcüğünün Türkçedeki karşılığı Yürek'tir, Arapça ḳlb kökünden gelen kalb قلب sözcüğünden alıntıdır. Bu sözcük, Akadca aynı anlama gelen kablu sözcüğü ile eş kökenlidir. Hastane bölümlerinden birisi olan ve kalp düzeneğinin tedavileriyle ilgilenen Kardiyoloji sözcüğü ise; Eski Yunanca kardía καρδία sözcüğünden alıntıdır.

### 🔎 Yapı

Kalbin dört odası vardır, iki üst atriyum, alıcı odacıklar ve iki alt ventrikül, boşaltma odası. Atriyum, atriyoventriküler septum içinde bulunan atriyoventriküler kapaklar vasıtasıyla ventriküllere açılır. Bu ayrım kalbin yüzeyinde koroner sulkus olarak da görülebilir.

Sağ üst atriyumda sağ atrial apendiks veya kulak kepçesi adı verilen kulak şeklinde bir yapı vardır ve sol üst atriyumda sol atrial apendiks adı verilen başka bir yapı vardır.

Sağ atriyum ve sağ ventrikül birlikte bazen sağ kalp olarak adlandırılır. Benzer şekilde, sol atriyum ve sol ventriküle birlikte bazen sol kalp denir. Ventriküller, kalbin yüzeyinde anterior longitudinal sulkus ve posterior interventriküler sulkus] olarak görülen interventriküler septum ile birbirinden ayrılır.

Kalbin içerisinde 4 adet odacık bulunmaktadır:

**Maddenin ana başlıkları:** Köken bilim · Yapı · Fizyoloji

**Komşu kavramlar:**

- [Dolaşım sistemi](https://tr.wikipedia.org/wiki/Dola%C5%9F%C4%B1m_sistemi) — Dolaşım sistemi veya kardiyovasküler sistem maddelerin vücuttaki dolaşımını sağlayan organ sistemidir.
- [Akciğer](https://tr.wikipedia.org/wiki/Akci%C4%9Fer) — Hava soluyan omurgalılardaki temel solunum organıdır.
- [Göğüs](https://tr.wikipedia.org/wiki/G%C3%B6%C4%9F%C3%BCs) — Göğüs ya da toraks, insan ve çeşitli diğer hayvanların anatomik bir parçasıdır.
- [Sternum](https://tr.wikipedia.org/wiki/Sternum) — Sternum veya göğüs kemiği, sağ ve sol kaburga kemiklerini bir arada tutan göğüs kafesi kemiği.
- [Stetoskop](https://tr.wikipedia.org/wiki/Stetoskop) — Stetoskop, vücut içinde oluşan sesleri dinlemek için kullanılan tıbbi bir cihazdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kalp) · CC BY-SA 4.0 — Görsel: Jerm · CC BY 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Heart_anterior_exterior_view.png)*

---

## 3. Cerrahi

![Cerrahi](../../assets/lessons/surgery.webp)

Cerrahi, ilaçla ya da başka tedavi yöntemleriyle iyileştirilemeyen hastalıkların, yaralanmaların, vücuttaki yapı bozukluklarının ameliyatla onarılmasına ya da hastalıklı organı kesip çıkararak iyileştirilmesine dayanır. Tıbbın en eski dallarından biridir. Cerrahide bilgi ve becerinin bir arada bulunmasından dolayı hem bilim hem sanat olarak kabul edilir. Genellikle lokal anestezi veya genel anestezi altında uygulanmaktadır. Ameliyatı alan kişi tipik olarak bir kişidir (yani bir hasta), ancak aynı zamanda insan olmayan bir hayvan da olabilir (yani veteriner cerrahi).

Cerh, yara; cerrahi, yara ile uğraşan bilim; cerrah ise yara ile uğraşan kişi anlamına gelmektedir.

Ameliyat yapma eylemine cerrahi prosedür veya ameliyat ya da kısaca "ameliyat" denilebilir. Cerrahi cerrahi aletler, cerrahi tesis (ameliyathane) veya cerrahi hemşire ile yapılır. Çoğu cerrahi prosedür bir çift operatör tarafından gerçekleştirilir: ameliyatı gerçekleştiren ana operatör olan bir cerrah ve ameliyat sırasında prosedür içi manuel yardım sağlayan bir cerrahi asistanı.

### 🔎 Tarihçe

Cerrahi, insanlığın ilk günleriyle birlikte oluşmuştur. Yaşamak için avlanan insanlar yaralandıklarından kanamayı durdurma amaçlı olarak yaprak ve çeşitli bitkiler ile otlardan yararlanıldıkları bilinmektedir. Ayrıca hastalıkların doğaüstü güçlerden kaynaklandığına, cinlerin ya da kötü ruhların işi olduğuna inanılan tarih öncesi Cilalı Taş Devri'nde saralı (epilepsi) hastaları tedavi amacıyla uygulanan en eski cerrahi yöntemlerden biri, hastalığın vücuttan uzaklaşıp gidebilmesi için hastanın kafatasında küçük bir delik açmaktı. Başta İngiltere ve Fransa olmak üzere Avrupa'nın çeşitli yerlerinde ve Peru'da tarih öncesinden kalma delik kafatasları bulunmuştur. Cezayir, Melanezya ve dünyanın bazı yerlerindeki ilkel kabileler arasında bu yöntem bugün bile uygulanmaktadır.

**Maddenin ana başlıkları:** Tarihçe · Cerrahi branşları

**Komşu kavramlar:**

- [Cerrah](https://tr.wikipedia.org/wiki/Cerrah) — Tıpta cerrah, ameliyat yapan bir tıp doktorudur.
- [Tedavi](https://tr.wikipedia.org/wiki/Tedavi) — Tedavi (Sağaltım). Sağlığı bozulmuş olan bireyi sağlıklı duruma kavuşturma amacıyla yapılan tıbbi işlemler bütünüdür.
- [Hasta](https://tr.wikipedia.org/wiki/Hasta) — Hasta veya sayrı (Latince: patiens), herhangi bir sağlık hizmetleri alıcısıdır.
- [Hastalık](https://tr.wikipedia.org/wiki/Hastal%C4%B1k) — Hastalık, bir organizmanın tamamının veya bir kısmının yapısını veya işlevini olumsuz yönde etkileyen ve hemen herhangi bir dış yaralanmaya bağlı olmayan belirli bir anormal durumdur.
- [Yaralanma](https://tr.wikipedia.org/wiki/Yaralanma) — Yaralanma, zararlı bir fiziksel etki sonucu biyolojik bir organizmanın hasar görmesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Cerrahi) · CC BY-SA 4.0 — Görsel: Pfree2014 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cardiac_surgery_operating_room.jpg)*

---

## 4. Stetoskop

![Stetoskop](../../assets/lessons/stethoscope.webp)

Stetoskop, vücut içinde oluşan sesleri dinlemek için kullanılan tıbbi bir cihazdır. Stetoskop genelde üç ana kısımdan meydana gelir:

Bazı stetoskoplarda ayrıca çan denilen ve alçak perdeden sesleri yükseltmeye yarayan bir kısım da bulunur. Diyafram, stetoskobun tüp kısmının ucunda bulunan ve dinlenmek istenen bölgeye değdirilen yassı koni şeklinde bir parçadır. Bu parçanın içinde ortamdan yalıtılmış bir zar vardır. Yüzeydeki sesle titreyen zar konik parça içindeki havaya basınç uygular ve bu basınç tüp içinden kulaklığa kadar ulaşır ve uygun yapıdaki kulaklık parçaları, sesi kulak içine yayar. Basit bir mantıkla çalışan stetoskop, bir nevi mekanik yükselticidir.

Stetoskopla en çok dinlenen sesler şunlardır:

Bağırsaklarda ve midede ortaya çıkan sesler

Ayrıca kan basıncını ölçmek için de kullanılır.

Stetoskop ile vücuttaki sesleri dinleme işine oskültasyon (auscultation) denir. Oskültasyon, tecrübe gerektiren bir teşhis yöntemidir. Stetoskop ile kulağa ulaşan sesin normal olup olmadığını anlamak, eğitim ve deneyim gerektirir. Kalpten yayılan birçok ses vardır ve bu seslerin bazısı insandan insana farklılık gösterebilir.

### 🔎 Tarihçe

MÖ 400 yılında Hipokrat, kalpten gelen sesleri, göğüs kafesinin içinde kaynayan sirkeye benzetmişti. 2000 yıl sonra, 17. yüzyılda William Harvey, bu sesi akan suyun çıkardığı şırıltı olarak açıkladı.

1816 yılında Rene Theophile Hyancinthe Laennec, kağıdı rulo yaparak bir ucunu hastanın kalbine diğer ucunu kulağına dayayıp kalp sesini dinledi. Kısa süre sonra rulo kağıdın yerini bir tüp aldı ve bu da stetoskobun başlangıcı oldu. Yunanca bir kelime olan stetoskop; stetos (göğüs) ve skopein (bakmak) kelimelerinin birleşmesinden oluşur. Günümüzdeki haline gelmesi için çeşitli malzemelerle deneyler yapıldı. En iyi ses iletimi, 30 cm.lik tahta silindirden elde edildi. Bu alet ile kalp sesleri daha net ayrıştırılmaya başlandı.

1829'da, Dr. Charles Williams, Laennec stetoskobunu iki parçaya bölerek geliştirdi ve değişik açılara bükülüp katlanabilen bir cihaz haline getirdi.

### 🔎 Elektronik stetoskoplar

Mekanik stetoskoplar hafif ve taşınabilir oldukları için kullanımları kolaydır ancak sadece uzman kişiler tarafından yorumlanabilecek veri sunar. Elektronik stetoskoplar ise elde edilen veriyi kullanıcıya yorumlanmış bir şekilde sunabilmektedir.

Elektronik stetoskoplar fazla yaygınlaşmamıştır, gelişmekte olan bir teknolojidir ve pahalıdır. Doktorlar mekanik stetoskopları tercih etmektedir.

Elektronik stetoskopların çalışma prensipleri

Elektronik stetoskop, sesi öncelikle bir dönüştürücü yardımıyla elektriksel bir niceliğe dönüştürür. Havanın titreşimini elektrik işaretlere dönüştüren basınç algılayıcıları kullanılarak vücuttaki sesler elektronik ortama aktarılır. Bu iş için mikrofonlar kullanılır. Kullanılan mikrofonların yalıtılmış olmaları gerekir, çünkü ortamdaki sesler vücuttan gelen sese eklenerek çıktıyı bozar.

**Maddenin ana başlıkları:** Tarihçe · Elektronik stetoskoplar

**Komşu kavramlar:**

- [Çan](https://tr.wikipedia.org/wiki/%C3%87an) — Çan, kökü tarih öncesi zamanlara dayanan bir çalgıdır.
- [Diyafram](https://tr.wikipedia.org/wiki/Diyafram)
- [Koni](https://tr.wikipedia.org/wiki/Koni) — Koni, matematik ve geometride, bir düzlem içindeki dairenin her noktasını, düzlem dışındaki bir noktaya birleştiren doğru parçalarının meydana getirdiği geometrik şekil.
- [Zar](https://tr.wikipedia.org/wiki/Zar) — Zar; çoğunlukla küp şeklinde, her bir yüzünde 1-6 arası rakamlardan birini temsil eden sayıda nokta bulunan, rastgele sayı üretmeye yarayan araç.
- [Kan basıncı](https://tr.wikipedia.org/wiki/Kan_bas%C4%B1nc%C4%B1) — Kan basıncı veya tansiyon, dolaşım sistemi atardamarları içindeki kanın basıncıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Stetoskop) · CC BY-SA 4.0 — Görsel: this version: Sonarpulse. origenal:Huji · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Stethoscope-2.png)*

---

## 📝 Çalışma Soruları

1. **Tıp** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Tıp** maddesinin «Etimoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Tıp** ile **Prognoz** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Kalp** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Kalp** maddesinin «Köken bilim» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Kalp** ile **Dolaşım sistemi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Cerrahi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Cerrahi** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Cerrahi** ile **Cerrah** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Stetoskop** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Stetoskop** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Stetoskop** ile **Çan** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Tıp**, **Kalp**, **Cerrahi**, **Stetoskop** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Tıbbi Terminoloji, Anatomik Latince ve Akademik Hazırlık](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Tıbbın Temel Aksiyomları: Fizyoloji, Biyokimya ve Homeostaz](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Klinik Çekirdek: Patoloji, Farmakoloji ve İç Hastalıkları Entegrasyonu](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İleri Tıbbi Uzmanlık: Hassas Onkoloji, Klinik Yapay Zekâ ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Hassas Tıp (Precision Medicine), CRISPR-Cas9 Gen Düzenleme ve mRNA Terapötikleri](04_Arastirma_ve_Bitirme/arastirma_hassas_tip_ve_mrna_gen_tedavileri.md)
- [Lisansüstü ve Akademik Kariyer — Lisansüstü Tıp Literatürü, Biyoistatistik ve Klinik Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Tıpta Lisanslama, Uluslararası Sınavlar ve Endüstriyel Standartlar](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
