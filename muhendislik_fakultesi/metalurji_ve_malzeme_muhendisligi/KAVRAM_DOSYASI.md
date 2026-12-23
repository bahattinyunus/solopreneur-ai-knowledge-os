[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Metalurji ve Malzeme Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Metalurji** | Metallurgy | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 6.545.717 |
| 2 | **Yüksek fırın** | Blast furnace | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 25.114 |
| 3 | **Çelik** | Steel | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Kristal yapı** | Crystal structure | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 1.686.123 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Metalurji ve Malzeme Mühendisliği"])
    B --> K1["Metalurji"]
    K1 -.-> K1_1("Metal")
    K1 -.-> K1_2("Malzeme bilimi")
    B --> K2["Yüksek fırın"]
    K2 -.-> K2_1("Demir cevheri")
    K2 -.-> K2_2("Hava")
    B --> K3["Çelik"]
    K3 -.-> K3_1("Demir")
    K3 -.-> K3_2("Karbon")
    B --> K4["Kristal yapı"]
    K4 -.-> K4_1("Kristal")
    K4 -.-> K4_2("Malzeme bilimi")
```

---

## 1. Metalurji

![Metalurji](../../assets/lessons/metallurgy.webp)

Metalurji veya diğer adıyla metal bilimi, metal ve alaşımların, cevher veya metal içeren ham maddelerden; kullanım sürecine uygun kalitede üretilmesini, saflaştırılmasını, alaşımlaştırılmasını, şekillendirilmesini, korunmasını ve "üretim-kullanım" ömrü içindeki çevresel kaygı ve sorumlulukları da dikkate alarak insanların ihtiyaçlarına cevap verecek özellikte ve biçimde hazırlanmasını hedef alan bilim ve teknoloji dalı. Metalurji, metal işleme zanaatından farklıdır.

Metalurji, konusu bakımından, üretim metalürjisi (ekstraktif metalürji ya da kimyasal metalurji) ve fiziksel metalurji (malzeme bilimi) olmak üzere iki ana dala ayrılabilmektedir. Üretim metalürjisi, gerek doğada mevcut cevherlerden gerekse metal içeren ham maddelerden veya ikincil kaynaklardan (hurda, artıklar, baca tozları vs.) fiziksel ve kimyasal yöntemlerle saf metallerin veya alaşımların üretimi konularını kapsar.

Öte yandan malzeme mühendisliği, metallerle birlikte seramikleri (porselen, fayans, tuğla, kiremit, cam, ateş tuğlası, refrakter malzemeler, özel sermetler vb. malzemeleri), organik yapı malzemelerini (bilhassa polimerler gibi plastikleri, kauçuk maddesini), çimento, ahşap, fiber ve kompozit malzemeleri, elektrik-elektronik ve manyetik malzemelerini, dişçilik ve tıpta kullanılan malzemeleri, yakıt malzemelerini ve bunların özelliklerinin geliştirilmesini ve üretimini inceleyen bilim dalıdır.

**Maddenin ana başlıkları:** Metalurji dalları

**Komşu kavramlar:**

- [Metal](https://tr.wikipedia.org/wiki/Metal) — Metal (Latince: metallum, Yunanca: μέταλλον metallon), yüksek elektrik ve ısı iletkenliğine, kendine özgü parlaklığa ve kolay şekillendirilebilme özelliğine sahip; katyon oluşturma eğilimi yüksek olan ve oksijenle…
- [Malzeme bilimi](https://tr.wikipedia.org/wiki/Malzeme_bilimi) — Malzeme bilimi, malzemelerin yapı ve özelliklerini inceleyen, yeni malzemelerin üretilmesini veya sentezlenmesini de içine alan disiplinlerarası bir bilim dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Metalurji) · CC BY-SA 4.0 — Görsel: Allen Drebert · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Processing_gold.jpg)*

---

## 2. Yüksek fırın

![Yüksek fırın](../../assets/lessons/blast_furnace.webp)

Yüksek fırın, metal cevherlerini (çoğunlukla demir cevheri) işlemekte kullanılan dikey izabe fırını.

Bir yüksek fırında; demirli malzemeler (demir cevheri, sinter ve pelet), yakıt malzemeleri (metalurjik kok) ve cüruflaştırıcı malzemeler (kireçtaşı) fırının tepesinden kesintisiz bir şekilde şarj edilirken sıcak hava ise fırının alt kısmından (tüyer bölgesinden) üflenir. Bu sayede demir cevheri ergiyerek aşağı doğru akış sağlarken, yüksek fırın gazı yukarı akış ile bir karşı akım süreci ile kimyasal tepkimeler gerçekleşir. Fırındaki işlemin ürünü fırının alt kısmında toplanan sıvı ham demirin yanında yan ürün olarak curuf ve yüksek fırın gazı da elde edilir.

En geniş tanımı ile yüksek fırınlar cevherin yakıtla doğrudan temas halinde olduğu izabe üniteleridir. Bu tanıma göre yansımalı fırınlar (İng: reveberatory furnace) haricinde kalan bütün demirci ocakları (İng: bloomery), kalay üfleme ocakları (İng: blowing house) ve tarihte kurşun izabesinde kullanılan izabe değirmenleri (İng: smeltmill) bir yüksek fırındır. Ancak günümüzde yüksek fırın terimi çelik üretiminde bir ara ürün olan pik demir elde edilen fırınlar için kullanılmaktadır.

Yüksek fırınların 1900 ve 2015 yılları arasında küresel sera gazı emisyonlarının %4'ünden fazlasından sorumlu olduğu tahmin edilmektedir, ancak bu işlemin karbondan arındırılması zordur.

### 🔎 Tarihçe

MÖ 5. yüzyıldan itibaren Çin'de kullanılan yüksek fırınların Avrupa'da kullanımı ise Orta Çağ’ın Zirve Dönemine rastlar. Valonya'nın (Belçika) Namur bölgesinde 15. yüzyılda görülen metodun İngiltere'de yerini alması 1491 yılındadır. Bu dönemde tüm yüksek fırınlarda yakıt olarak odun kömürü kullanılmıştır. Daha verimli bir yakıt olan kokun, Abraham Darby'nin araştırmaları sonucunda, odun kömürünün yerini alması 1709 yılını bulmuştur. 1828 yılında James Beaumont Neilson'un geliştirdiği basınçlı üfleme havasını (İng: blast) önısıtma yöntemi yüksek fırınların verimi arttıran çalışmalardandır.

### 🔎 Türkiye

Türkiye'de 9 adet yüksek fırın bulunur. Yüksek fırınlara üretimlerinin artması için doğurganlık özelliği nedeniyle kadın isimleri verilir. İskenderun Demir-Çelik Fabrikası'nda Cemile, Ayfer, Gönül, Dilek isimlerinde 4 adet, Ereğli Demir-Çelik Fabrikası'nda Ayşe ve Atatürk'ün annesinin adının verildiği Zübeyde olmak üzere iki adet, Karabük Demir-Çelik Fabrikası'nda ise Fatma (1939-Türkiye'nin ilk Yüksek Fırını), Zeynep (1950) ve Ülkü (1962) fırınlarına ek olarak 10 Ocak 2015 tarihinde hizmete giren yeni fırın ile5 adet ve toplam 11 adet yüksek fırın mevcuttur.

Kardemir 4. Yüksek Fırın projesine 2007 Ocak ayında başlamış olup bir Çin firması ile ortak yürüttüğü bu projeyi 2008 Şubat ayında bitirmeyi planlamaktadır. İsdemir 4. Yüksek Fırın projesini bir Çin firmasına vermiş ve inşaatını başlatmıştır.

**Maddenin ana başlıkları:** Tarihçe · Türkiye

**Komşu kavramlar:**

- [Demir cevheri](https://tr.wikipedia.org/wiki/Demir_cevheri) — Demir cevheri ekonomik anlamda demir çıkarılabilen tüm kaya ve taş parçalarına denir.
- [Hava](https://tr.wikipedia.org/wiki/Hava) — Dünya atmosferi, Dünya'nın kütleçekimi ile gezegenin çevresini sarmalayan gaz tabakası.
- [Curuf](https://tr.wikipedia.org/wiki/Curuf) — Cüruf, tamamen saf olmayan metallerin veya metal içeren cevherlerin, eritilmesi gibi pirometalurjik işlemler sonucunda oluşan bir yan üründür.
- [Kalay](https://tr.wikipedia.org/wiki/Kalay) — Kalay, periyodik tabloda atom numarası 50 olan elementtir.
- [Çelik](https://tr.wikipedia.org/wiki/%C3%87elik) — Çelik, demir elementi ile genellikle %0,02 ila %2,1 oranlarında değişen karbon miktarının bileşiminden meydana gelen bir alaşımdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Y%C3%BCksek_f%C4%B1r%C4%B1n) · CC BY-SA 4.0 — Görsel: Diego Delso · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Alto_Horno,_Puerto_de_Sagunto,_Espa%C3%B1a,_2015-01-04,_DD_91.JPG)*

---

## 3. Çelik

![Çelik](../../assets/lessons/steel.webp)

Çelik, demir elementi ile genellikle %0,02 ila %2,1 oranlarında değişen karbon miktarının bileşiminden meydana gelen bir alaşımdır. Çelik alaşımındaki karbon miktarları çeliğin sınıflandırılmasında etkin rol oynar. Karbon genel olarak demir'in alaşımlayıcı maddesi olsa da demir elementini alaşımlamada magnezyum, krom, vanadyum ve tungsten gibi farklı elementler de kullanılabilir. Karbon ve diğer elementler demir atomundaki kristal kafeslerin kayarak birbirine geçmesini engelleyerek sertleşme aracı rolü üstlenirler. Alaşımlayıcı elementlerin, çelik içerisindeki, değişen miktarları ve mevcut bulundukları formlar (çözünen elementler, çökelti evresi) oluşan çelikte sertlik, süneklik ve gerilme noktası gibi özellikleri kontrol eder. Karbon miktarı yüksek olan çelikler demirden daha sert ve güçlü olmasına rağmen daha az sünektirler.

Yüksek çekme mukavemeti ve düşük maliyeti nedeniyle çelik, binalarda, altyapıda, aletlerde, gemilerde, trenlerde, arabalarda, makinelerde, elektrikli cihazlarda ve silahlarda kullanılmaktadır. Demir, çeliğin ana metalidir. Sıcaklığa bağlı olarak, iki kübik kristal yapı (allotropik form) alabilir: hacim merkezli kübik ve yüzey merkezli kübik. Demirin allotroplarının, başta karbon olmak üzere alaşım elementleriyle etkileşimi, çeliğe ve dökme demire benzersiz özellikler kazandırır.

Yüksek karbon içeren alaşımlar, düşük erime noktaları ve dökme kabiliyetleri nedeniyle dökme demir olarak bilinirler. Çelik ayrıca az miktarda karbon içeren fakat demir cüruflarını da kapsayan dövme demir olarak da ayırt edilir. İki ayırt edici faktör de çeliklerin pas önleyiciliklerini artırır ve daha iyi kaynaklanabilirlik sağlar.

### 🔎 Çeliğin maddesel özellikleri

Demir, birçok metal gibi, yeryüzü kabuğunda oksijen veya sülfür gibi diğer elementlerle kombine olmuş halde, sadece cevher şeklinde bulunur. Standart demirin içerdiği mineraller arasında Fe2O3 demir oksit (esmer renkte olan doğal demir oksidineden ibaret bir maden filizi) ve FeS2 pirit (budala altını) vardır. Demir, oksijenin uzaklaştırılması ve cevherin kimyasal açıdan tercih edilen eşi karbon ile birleştirilmesi ile cevherden çekilir. Bu süreç, ilk olarak kalay (yaklaşık olarak erime noktası 250 °C (482 °F)) ve bakır (yaklaşık olarak erime noktası 1.000 °C (1.830 °F)) gibi erime noktası düşük metallerde tatbiki yapılmış ve madeni tasfiye etme işlemi olarak bilinmektedir. Karşılaştırma yapılırsa dökme demirin yaklaşık olarak 1.370 °C (2.500 °F)

### 🔎 Çelik sınıfları

Çeliklerin fiziksel ve mekanik özellikleri, içlerinde bulunan karbon yüzdesine göre değişir. Karbon yüzdelerine göre çelikler üç grupta toplanır;

Düşük karbonlu çelikler: Bileşimlerinde en çok %0,2 oranında karbon içeren düşük karbonlu çelikler yumuşak, çekme mukavemetleri düşük, sertleştirilebilme yetenekleri çok az, kaynak olma özellikleri çok iyidir.

Orta karbonlu çelikler: Bileşimlerinde %0,2-0,6 arasında içeren orta karbonlu çeliklerin çekme mukavemetleri düşük ancak yumuşak çeliklere göre yüksektir. Sertleştirilebilme yetenekleri ve kaynak olma özelliği orta derecededir.

Yüksek karbonlu çelikler: Bileşimlerinde %0,6-2 arasında karbon içeren çeliklerdir. İçerdikleri karbon miktarına göre sertten çok serte doğru bir özellik gösterirler. Çekme mukavemetleri diğer çeliklere göre daha fazla olup, sertleştirilebilme yetenekleri çok iyi fakat, kaynak olma özellikleri çok zayıftır.

**Maddenin ana başlıkları:** Çeliğin maddesel özellikleri · Çelik sınıfları · Paslanmaz çelik

**Komşu kavramlar:**

- [Demir](https://tr.wikipedia.org/wiki/Demir) — Demir, simgesi Fe (Latince Ferrum'dan) ve atom numarası 26 olan kimyasal bir elementtir.
- [Karbon](https://tr.wikipedia.org/wiki/Karbon) — Karbon, doğada yaygın bulunan ametal kimyasal elementtir.
- [Alaşım](https://tr.wikipedia.org/wiki/Ala%C5%9F%C4%B1m) — Alaşım, bir metal elementin en az bir başka element (metal, ametal) ile birleşmesiyle oluşan homojen karışımıdır.
- [Magnezyum](https://tr.wikipedia.org/wiki/Magnezyum) — Magnezyum (Mg), gümüş beyazlığında bir metaldir ve genellikle alaşım maddesi olarak, yani başka metallerle karıştırılarak kullanılır.
- [Krom](https://tr.wikipedia.org/wiki/Krom) — Krom, simgesi Cr, atom numarası 24 ve atom ağırlığı 51.996 olan, gümüşi gri renkte, sert, kırılgan ve yüksek polisaj (parlatılma) özelliğine sahip bir geçiş metalidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C3%87elik) · CC BY-SA 4.0 — Görsel: ArcelorMittal Kryvyi Rih · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:%D0%90%D1%80%D0%BC%D0%B0%D1%82%D1%83%D1%80%D0%BD%D1%8B%D0%B9_%D0%BF%D1%80%D0%BE%D0%BA%D0%B0%D1%82.jpg)*

---

## 4. Kristal yapı

![Kristal yapı](../../assets/lessons/crystal_structure.webp)

Kristal yapı, malzeme biliminde makroskopik olarak kristalli minerallerin yüzeyleri arasında, mikroskobik olarak ise çoğu katının atomları arasında görülen tekrarlı düzeni ifade eder. Mineraloji ve kristalografide kristaller, yüzey düzlemlerinin birbirlerine göre yerleşimi esas alınarak sınıflandırılırlar. Benzer bir örüntü, kristal yapılı katıların atomları ya da iyonları arasında da görülmekte ve yoğun madde fiziğinde yerleşik bir model olarak kullanılmaktadır.

Bir kristalin yüzey düzlem geometrisi kendi karakteristiğidir. Bu özelliğine göre kristalografideki 32 farklı nokta grubundan birine dahil olur. Nokta grupları ise kristal sistemi adı verilen 7 başlık altında toplanır. Kristal sistemleri tekrarlı en basit geometrisinin gösterdiği simetrikliğe göre birbirlerinden ayrılırlar. Eğer örüntü kübik ise kenar uzunlukları ve birleşim açıları eşit olacağı için yapı tamamen simetriktir. Bunun tam tersi durumda -hiçbir simetriye sahip değilse- kristal sistemi triklinik olarak adlandırılır.

Katılardaki atom yerleşimi de genellikle (örneğin cam bu sınıflandırmanın dışındadır) benzer bir örüntüyü içerir. Bu nedenle atomların dizilişleri bir kristal kafesi olarak modellenebilir. Auguste Bravais'in ortaya koyduğu bu modelde atomlar merkezleri ile çakışan noktalar uzayında dizilidir. Bu örüntünün üç boyutta da tekrarlayan en temel elemanı birim hücre olarak adlandırılır.

### 🔎 Mikroskobik kristal yapı

Kristal yapıya sahip katılarda atomların birbirlerine göre konumları tekrarlı bir düzen içerir. Atom merkezlerinin koordinatları uzayda işaretlendiğinde, tekrarlayan nokta kümelerinden oluşan bir kafes yapısı elde edilir. Bu yapı, kristal kafesi olarak adlandırılır. Nokta kafeslerin tekrarlabilir olması, onları tanımlayabilecek olan birim hücre - ya da birim kafes - olarak adlandırılan basit geometrilere indirgenmelerine olanak sağlar. Yapının tekrarlayan en temel elemanı birim hücredir. Bir yapı için birden farklı geometriye sahip birim hücre bulunabilir. Bu hücreler arasından en fazla simetriye sahip olanı birim hücre olarak adlandırılır. Birim hücreler azami simetriye ve uzun mesafeli diziliş düzenine sahip olmalıdır.

**Maddenin ana başlıkları:** Mikroskobik kristal yapı

**Komşu kavramlar:**

- [Kristal](https://tr.wikipedia.org/wiki/Kristal) — Kristal, billur ya da kesme cam, kimyadaki katı haldeki bir elementin veya bileşiğin, molekül, atom veya iyon yığınlarının (paketinin) kesin geometrik bir yapı göstermesidir.
- [Malzeme bilimi](https://tr.wikipedia.org/wiki/Malzeme_bilimi) — Malzeme bilimi, malzemelerin yapı ve özelliklerini inceleyen, yeni malzemelerin üretilmesini veya sentezlenmesini de içine alan disiplinlerarası bir bilim dalıdır.
- [Mineral](https://tr.wikipedia.org/wiki/Mineral) — Mineral, doğal şekilde oluşan, homojen, belirli kimyasal bileşime sahip inorganik kristalleşmiş katı bir maddedir.
- [Katı](https://tr.wikipedia.org/wiki/Kat%C4%B1) — Katı, maddenin atomları arasındaki boşluğun en az olduğu halidir. "Katı" olarak adlandırılan bu haldeki maddelerin kütlesi, hacmi ve şekli belirlidir.
- [Atom](https://tr.wikipedia.org/wiki/Atom) — Atom veya ögecik, bilinen evrendeki tüm maddenin kimyasal ve fiziksel niteliklerini taşıyan en küçük yapı taşıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kristal_yap%C4%B1) · CC BY-SA 4.0 — Görsel: Benjah-bmm27 (talk · contribs) · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sodium-chloride-3D-ionic.png)*

---

## 📝 Çalışma Soruları

1. **Metalurji** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Metalurji** maddesinin «Metalurji dalları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Metalurji** ile **Metal** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Yüksek fırın** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Yüksek fırın** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Yüksek fırın** ile **Demir cevheri** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Çelik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Çelik** maddesinin «Çeliğin maddesel özellikleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Çelik** ile **Demir** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Kristal yapı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Kristal yapı** maddesinin «Mikroskobik kristal yapı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Kristal yapı** ile **Kristal** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Metalurji**, **Yüksek fırın**, **Çelik**, **Kristal yapı** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Metalurji ve Malzeme Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Metalurji ve Malzeme Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Metalurji ve Malzeme Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Metalurji ve Malzeme Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Metalurji ve Malzeme Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Metalurji ve Malzeme Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Metalurji ve Malzeme Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
