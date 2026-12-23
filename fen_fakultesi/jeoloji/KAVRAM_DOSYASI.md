[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Jeoloji — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Jeoloji** | Geology | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 26.394.169 |
| 2 | **Stratigrafi** | Stratigraphy | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 56.463 |
| 3 | **Levha tektoniği** | Plate tectonics | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 32.957 |
| 4 | **Yanardağ** | Volcano | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 263.573 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Jeoloji"])
    B --> K1["Jeoloji"]
    K1 -.-> K1_1("Dünya")
    K1 -.-> K1_2("Yer benzeri gezegen")
    B --> K2["Stratigrafi"]
    K2 -.-> K2_1("Yerkabuğu")
    K2 -.-> K2_2("Kaya")
    B --> K3["Levha tektoniği"]
    K3 -.-> K3_1("Yunanca")
    K3 -.-> K3_2("Dünya")
    B --> K4["Yanardağ"]
    K4 -.-> K4_1("Magma")
    K4 -.-> K4_2("Dünya")
```

---

## 1. Jeoloji

![Jeoloji](../../assets/lessons/geology.webp)

Jeoloji ya da yer bilimi, geniş anlamda Yerküreyi, dar anlamda yerkabuğunu oluşum, bileşim, yapı, hareket, değişiklikler ve değişiklikleri yaratan nedenler ve tarihsel evrim açısından inceleyen, yeraltı zenginliklerinin bulunması, doğal afetlerle savaşımda katkı sunulması gibi amaçları olan bir bilimdir. Jeolojinin temel konusu Dünya olmakla birlikte yer benzeri gezegenler (Mars, Venüs, Merkür) ve doğal uyduların incelenmesini de içerir. Yer bilimleri bünyesinde ele alınır.

Jeoloji, dar anlamı ile ya da çoğunlukla algılandığı biçimiyle, bütün yeryuvarlağının değil, özellikle ortalama kalınlığı 35 km olan katı yerkabuğunun bilimidir. Bu şekliyle jeoloji, yeryüzünü ve yeryüzü ile insan toplulukları ilişkisini inceleyen coğrafyadan ve yerküresini tüm olarak fiziksel yöntemlerle inceleyen jeofizikten, jeokimyasından ve jeodeziden ayrılmaktadır.

Astrojeoloji ise güneş sistemindeki diğer cisimlere jeolojik prensiplerin uygulanmasını içerir. Bununla birlikte, selenoloji (Ay bilimi - Ay'ın incelenmesi) gibi, özelleşmiş terimler de kullanılmaktadır.

Jeologlar Dünya'nın yaşının yaklaşık olarak 4,6 milyar (4,6x109) yıl olarak tanımlanmasına yardımcı olmuşlar, Dünya'nın litosferinin hareketli tektonik plakalara ayrıldığını tespit etmişlerdir. Teorik boyutun yanı sıra, jeoloji çok geniş bir pratik alana sahiptir; değerli taşlar ve birçok mineral ile de ilgilenirler.

Jeoloji sözcük olarak ilk kez Jean-André Deluc tarafından 1778 yılında kullanılmış ve Horace-Bénédict de Saussure tarafından 1779 yılında sabit bir terim olarak ortaya atılmıştır.

Türkçede kullanılan sözcük, Türkçeye Fransızca géologie sözcüğünden gelmiştir. Fransızca sözcük ise Latince geologiadan türemiştir.

### 🔎 Tarihçe

Çin'de bilgin Shen Kuo (1031-1095) okyanustan yüzlerce mil uzaktaki bir dağdaki jeolojik tabakada (stratum) gözlemlediği hayvan kabukları fosillerinden yola çıkarak karaların oluşumuna dair bir hipotez formüle etmiştir. Çıkardığı sonuç karaların dağların erozyonu ve silt tortularıyla oluştuğu idi.

Aristo'nun öğrencisi Theophrastus'un (372 - 287 BC) Peri lithon ("Taşlar üstüne") isimli eseri binlerce yıl boyunca alanında otorite olmuştur. Bu eserdeki fosil yorumlamaları Bilim Devrimi'nin sonrasına kadar etkin kalmıştır. Eser Latince ve diğer Avrupa dillerine, örneğin Fransızcaya çevrilmiştir.

Bir hekim olan Georg Bauer (1494-1555) genelde sır olarak saklanan ve nesilden nesile usta çırak ilişkisi ise öğretilen metal işleme teknikleri konusunda yazılmış ilk kitap olan De Re Metallica'yı yazmıştır.

### 🔎 Jeolojik zaman

Jeolojik zaman cetveli, Dünya'nın tarihini kapsamaktadır. Başlangıcı en erken gayriresmî olarak Güneş sistemindeki ilk maddelerinin (4,567 myö) ve Dünya'nın oluşum tarihi (4,54 myö) olarak kabul edilen Hadean üst zamanı olarak kabul edilir. Son kısmı ise günümüzdür (Holosen devri).

Aşağıdaki beş zaman çizelgesi, jeolojik dönemleri ölçeklerine göre göstermektedir. İlk çizelge, Dünya'nın oluşumundan günümüze kadar olan tüm dönemleri göstermektedir fakat bu durum günümüze en yakın dönemi göstermek için az yer kalmasına sebep olmaktadır. İkinci çizelge, ilk çizelgedeki en son dönemi genişletilmiş bir şekilde göstermektedir. Benzer şekilde, ikinci çizelgedeki en son dönem, üçüncü çizelgede genişletilmiş; üçüncüdeki son dönem dördüncü çizelgede ve dördüncüdeki son dönem de en altta bulunan beşinci çizelgede genişletilmiştir.

**Maddenin ana başlıkları:** Tarihçe · Jeolojik zaman · Jeoloji toplulukları

**Komşu kavramlar:**

- [Dünya](https://tr.wikipedia.org/wiki/D%C3%BCnya) — Dünya, Güneş Sistemi'nde Güneş'e en yakın üçüncü gezegen olup şu an için üzerinde yaşam ve sıvı su barındırdığı kesin olarak bilinen tek astronomik cisimdir.
- [Yer benzeri gezegen](https://tr.wikipedia.org/wiki/Yer_benzeri_gezegen) — Karasal gezegen (dünyasal gezegen, kayasal gezegen ya da yerbenzeri gezegen) terimi, yapısının büyük bölümü silikat kayalardan oluşmuş gezegenleri tanımlar.
- [Yer bilimleri](https://tr.wikipedia.org/wiki/Yer_bilimleri) — Yer bilimleri, Dünya'nın ve atmosferinin fiziksel ve kimyasal yapısıyla uğraşan bir bilim dalı olup, Dünya gezegenine ait bütün doğa bilimi alanlarını kapsar.
- [Coğrafya](https://tr.wikipedia.org/wiki/Co%C4%9Frafya) — Coğrafya; beşerî (insanî) sistemleri ve yeryüzünü araştıran, bunlar arasındaki ilişkiyi neden-sonuç ve dağılış ilkesine bağlı olarak inceleyen ve sorgulayan bir bilim dalıdır.
- [Jeofizik](https://tr.wikipedia.org/wiki/Jeofizik) — Jeofizik, yerfiziği olarak da bilinir, fiziğin temel ilkelerinden yararlanılarak, hidrosferi ve atmosferi de içerecek biçimde Dünya'nın araştırılmasını konu edinen yer bilimleri dalı.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Jeoloji) · CC BY-SA 4.0 — Görsel: Tomascastelazo · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Grand_canyon_march_2013.jpg)*

---

## 2. Stratigrafi

![Stratigrafi](../../assets/lessons/stratigraphy.webp)

Stratigrafi, katmanbilim ya da tabakabilim. Yerkabuğunun kısımları olarak ele alınan tabakalı kayaların formasyonlardan, bileşimlerden, istiflenmelerden ve korelasyonlarından söz açan jeoloji koludur. Bir alan veya bölgedeki kayaların nitelik, kalınlık, istiflenme, yaş ve korelasyon yönlerinden ele alan tasvirci jeoloji bölümüdür.

Nicholas Steno, De Solido adlı kitabında bu üç prensibe yer vererek konuyu başlatmıştır.

Süperpozisyon: Üst tabakalar alt tabakalardan sonra oluşmuştur.

Orijinal Yataylık: Tabakalar depolandığında yatay pozisyondadır.

Yanal Devamlılık: Her tabaka bir engel onu durdurana kadar yatay olarak genişler.

William Smith, stratigrafiyi ilk 1790'lı yıllarda ve 19. yüzyıl başlarında pratik amaçlı kullanmıştır. Tabaka Smith adıyla anılan Smith, İngiltere'nin ilk jeolojik haritasını çizmiştir. Aynı tabakaların değişik yerlerde olduğunu fosiller ile anlaşılabileceğini göstermiştir. Örnekleri alarak, tabaka pozisyonlarını haritalayıp, tabakaların dikey genişlemelerini not alarak, kesit ve tablolarını çıkarmıştır.

Smith incelediği tabakalardan büyük bir miktar fosil koleksiyonu oluşturmuştur. En önemli buluşu,

Fauna Ardalanması Kuralı: Sedimanter kayaçlardaki fosillerin varlığına

dayanan bir kuraldır. Sedimanter kayaç tabakaları fosilleşmiş flora ve fauna barındırır. Bu fosiller birbirini dikey olarak belirli ve güvenilir bir şekilde takip ederek geniş yatay uzaklıktan görülebilir.

Canlılar aynı zaman periyodunda dünya çapında yer aldıklarından, bunların varlığı veya yokluğu içinde bulundukları kayaçların göreli olarak yaşlandırılmasında kullanılabilir.

### 🔎 Tarihsel Gelişimi

Nicholas Steno, De Solido adlı kitabında bu üç prensibe yer vererek konuyu başlatmıştır.

Süperpozisyon: Üst tabakalar alt tabakalardan sonra oluşmuştur.

Orijinal Yataylık: Tabakalar depolandığında yatay pozisyondadır.

Yanal Devamlılık: Her tabaka bir engel onu durdurana kadar yatay olarak genişler.

William Smith, stratigrafiyi ilk 1790'lı yıllarda ve 19. yüzyıl başlarında pratik amaçlı kullanmıştır. Tabaka Smith adıyla anılan Smith, İngiltere'nin ilk jeolojik haritasını çizmiştir. Aynı tabakaların değişik yerlerde olduğunu fosiller ile anlaşılabileceğini göstermiştir. Örnekleri alarak, tabaka pozisyonlarını haritalayıp, tabakaların dikey genişlemelerini not alarak, kesit ve tablolarını çıkarmıştır.

Smith incelediği tabakalardan büyük bir miktar fosil koleksiyonu oluşturmuştur. En önemli buluşu,

### 🔎 Litostratigrafi

Litostratigrafi, kayaçların fiziksel çeşitleri ve yer yer değişimlerini ele alır. Kayaçlardaki değişim, çevredeki çökellere etki eder.

Stratigrafinin temel kavramlarından biri de Süperpozisyon kanununda derlenip bozulmamış stratigrafik sırada en yaşlı tabakanın bu dizinin tabanında oluştuğunu söyler.

**Maddenin ana başlıkları:** Tarihsel Gelişimi · Litostratigrafi · Biostratigrafi · Kronostratigrafi · Manyetostratigrafi · İklim Stratigrafisi

**Komşu kavramlar:**

- [Yerkabuğu](https://tr.wikipedia.org/wiki/Yerkabu%C4%9Fu) — Yer kabuğu, taş küre veya litosfer, Yerküre'nin en dış kısmında bulunan yapıdır.
- [Kaya](https://tr.wikipedia.org/wiki/Kaya) — Kayaç, çeşitli minerallerin veya mineral ve taş parçacıklarının bir araya gelmesinden ya da bir mineralin çok miktarda birikmesinden meydana gelen katı birikintilerdir.
- [Jeoloji](https://tr.wikipedia.org/wiki/Jeoloji) — Jeoloji ya da yer bilimi, geniş anlamda Yerküreyi, dar anlamda yerkabuğunu oluşum, bileşim, yapı, hareket, değişiklikler ve değişiklikleri yaratan nedenler ve tarihsel evrim açısından inceleyen, yeraltı…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Stratigrafi) · CC BY-SA 4.0 — Görsel: Matt Affolter (QFL247) (talk) (Transferred by Citypeek/Original… · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SEUtahStrat.JPG)*

---

## 3. Levha tektoniği

![Levha tektoniği](../../assets/lessons/plate_tectonics.webp)

Levha tektoniği (Yunanca: Tekton, τεκτονικός, binayla ilgili anlamında), Dünya'nın litosferinin yaklaşık 3,4 milyar yıl öncesinden beri yavaş hareket eden birçok büyük tektonik levha içerdiği düşünülen genel kabul görmüş bilimsel bir teoridir.

Model, 20. yüzyılın ilk on yıllarında geliştirilen kıta kayması kavramına dayanır. Levha tektoniği, 1960'ların ortalarından sonlarına kadar deniz tabanının yayılması doğrulandıktan sonra yer bilimciler tarafından genel olarak kabul edildi.

Levha tektoniği veya levha hareketleri, en geniş anlamıyla litosferin yapısını ve bu yapıyı oluşturan evreleri araştıran jeoloji dalıdır.

Tektonik, yapısal jeoloji ile yakından ilgili fakat ondan farklı bir jeoloji disiplinidir. Yapısal jeoloji kayaçların geometrisi ile uğraşır; oysa tektonik, yeryuvarının büyük ölçekli yapıları ve bunları oluşturan kuvvetler ve hareketler üzerinde durur.

Gezegenin en sert dış kabuğu olan Dünya'nın litosferi (kabuk ve üst manto), nasıl tanımlandıklarına bağlı olarak yedi veya sekiz ana levhaya ve birçok küçük plakaya bölünmüştür. Plakaların buluştuğu yerde, onların göreli hareketi plaka sınırı tipini belirler: yakınsak, ıraksak veya transform. Depremler, volkanik aktivite, dağ oluşumu ve okyanus çukur oluşumları bu levha sınırlarında veya faylar boyunca meydana gelir. Plakaların göreli hareketi genellikle yılda sıfır ila 10 cm arasında değişir.

### 🔎 Temel ilkeler

Dünyanın dış katmanları litosfer ve astenosfer olarak ikiye ayrılır. Bu bölünüş mekanik özellikler ve ısı transferindeki farklara dayanır. Litosfer daha soğuk ve sertken, astenosfer daha sıcaktır ve daha kolay akar. Isı transferi açısından litosfer ısıyı iletim ile kaybederken, astenosfer ayrıca ısıyı konveksiyon ile aktarır ve hemen hemen adyabatik sıcaklık gradyanlıdır. Bu bölünüş aynı katmanların manto (litosferin hem astenosferi hem de manto kısmını içerir) ve kabuğa "kimyasal" alt bölümü ile karıştırılmamalıdır. Belirli bir manto parçası veya astenosfer sıcaklığına ve basıncına bağlı olarak farklı zamanlarda litosferin parçası olabilir.

Plaka tektoniğinin temel ilkesi, litosferin sıvı benzeri (visko-elastik katı) astenosfer üzerinde hareket eden ayrı ve farklı tektonik plakalar olarak var olmasıdır.

### 🔎 Kıta Kayması Teorisi

Kıtaların birbirlerine ve okyanus havzalarına göre girmiş olduğu büyük ölçekli yatay hareketlere denir. Günümüzdeki kıtaların, büyük taşküre (litosfer) levhalarının sürüklenerek yer değiştirmesi sonucunda ortaya çıktığına ilişkin ilk düşünceler daha 18. yüzyılın sonlarında ortaya atıldı. Güney Amerika'nın doğusundaki çıkıntının Afrika'nın batı kıyılarındaki girintiye tam oturduğuna dikkati çeken Alman doğa bilimci Alexander von Humboldt, 1800 yılında Atlas Okyanusunun iki yakasının çok önceleri bitişik olduğu tezini geliştirdi. Bundan 50 yıl kadar sonra Fransız bilim insanı Antonio Snider, Kuzey Amerika ve Avrupa'daki kömür yataklarında belirlenen benzer bitki fosillerinin Humboldt'un bu varsayımını doğruladığını, aksi halde bu benzerliği açıklamanın başka yolu olmadığını ileri sürdü.1908'de Amerikalı Frank B.

**Maddenin ana başlıkları:** Temel ilkeler · Kıta Kayması Teorisi · Tetis Okyanusu · Resim galerisi

**Komşu kavramlar:**

- [Yunanca](https://tr.wikipedia.org/wiki/Yunanca) — Yunanca (ελληνικά elliniká veya ελληνική γλώσσα ellinikí glóssa Yunanca, dünyada çoğunluğu Yunanistan'da olmakla beraber Avustralya, Almanya ve Amerika Birleşik Devletleri'nde yaşayan yaklaşık 13 milyon kişinin…
- [Dünya](https://tr.wikipedia.org/wiki/D%C3%BCnya) — Dünya, Güneş Sistemi'nde Güneş'e en yakın üçüncü gezegen olup şu an için üzerinde yaşam ve sıvı su barındırdığı kesin olarak bilinen tek astronomik cisimdir.
- [Litosfer](https://tr.wikipedia.org/wiki/Litosfer) — Litosfer, eski Yunancada "kayalık" Hintçede "küre" anlamlarına gelir.
- [Jeoloji](https://tr.wikipedia.org/wiki/Jeoloji) — Jeoloji ya da yer bilimi, geniş anlamda Yerküreyi, dar anlamda yerkabuğunu oluşum, bileşim, yapı, hareket, değişiklikler ve değişiklikleri yaratan nedenler ve tarihsel evrim açısından inceleyen, yeraltı…
- [Yapısal jeoloji](https://tr.wikipedia.org/wiki/Yap%C4%B1sal_jeoloji) — Yapısal jeoloji, kaya birimlerinin deformasyon geçmişlerine bağlı olarak üç boyutlu dağılımlarını inceleyen bilim dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Levha_tektoni%C4%9Fi) · CC BY-SA 4.0 — Görsel: M.Bitton · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tectonic_plates_(2022).svg)*

---

## 4. Yanardağ

![Yanardağ](../../assets/lessons/volcano.webp)

Yanardağ ya da volkanik dağ, magmanın (Dünya'nın iç tabakalarında bulunan, yüksek basınç ve yüksek sıcaklıkla erimiş kayalar) yeryüzünden dışarı püskürerek çıktığı coğrafi yer şekilleridir. Güneş Sistemi'nde bulunan kayalık gezegen ve uydularda (bazıları çok aktif olan) birçok yanardağ olmasına rağmen, bu olgu, en azından Dünya'da, genellikle tektonik plaka sınırlarında görülür. Ne var ki, sıcak nokta yanardağlarında önemli istisnalar vardır. Yanardağların araştırıldığı bilim dalına volkanoloji (yanardağ bilimi) denir.

Öte yandan magma düşük oranlarda (%52'den az) silikat içerirse lava "mafik" adı verilir ve püskürürken çok akışkan hâle gelir. Uzun mesafelerce akabilir. Mafik lav akışının iyi bir örneği, İzlanda'nın neredeyse coğrafî merkezindeki bir püskürme yarığının aşağı yukarı 8.000 yıl önce oluşturduğu Büyük Thjórsárhraun akıntısıdır. Bu lav akıntısı, 130 km ötedeki denize varıncaya kadar akmaya devam etmiş ve 800 km²'lik bir alanı kaplamıştır. Felsik ve mafik terimleri yerine bazen daha eski olan "asidik" ve "bazik" terimlerinin kullanıldığı görülür; ancak bu terimler artık daha az kullanılır olmuşlardır.

### 🔎 Etimoloji

Volkan kelimesi Türkçeye Fransızcadan geçmiş olup Türkçedeki ilk kullanımı 1862'ye tarihlenmiştir. Fransızcaya ise İtalyanca dilinden aktarılmıştır ve köken olarak İtalya'da yer alan Vulcano volkanik adası ile ilişkilidir. Adanın ismi ise Roma mitolojisindeki demircilik, ateş ve yanardağ tanrısı Vulcanus'dan türemiştir. Yanardağ kelimesi ise Türkçe kaynaklarda ilk olarak 1876 yılında kullanılmıştır. 19. yy sonlarında aynı kökten ortaya çıkmış bürkân (بركان) kelimesi ise modern Arap dillerinde yaygındır ve Osmanlıcaya yeni Mısır Arapçasından alınmıştır. Osmanlıcada yanardağlar için kûh-i ateşfeşân kullanımı da yer almıştır.

### 🔎 Yanardağ türleri

Kalkan yanardağlar: Şekli kalkana benzeyen dağlar oluşturacak şekilde zamanla biriken yüksek miktarda lav çıkartan yanardağlar çoklukla Havai ve İzlanda'da görülürler. Lav akışları genellikle çok kızgın ve çok akışkan olup uzun akıntılara neden olurlar. Yeryüzündeki en büyük lav kalkanı, 120 km çapındaki ve deniz tabanından zirvesine 9.000 m yüksekliğindeki Mauna Loa'dır. Mars'taki Olympus Mons, bir kalkan yanardağıdır ve Güneş Sistemi'nde şimdiye kadar keşfedilmiş olan en yüksek dağdır.

Lav kalkanının daha küçük olanlarına "lav kubbesi" (İngilizce: tholoid), "lav konisi" ve "lav kümbeti" adı verilir.

Volkanik koniler, yanardağın ağzında biriken ufak kaya parçacıkları fırlatan püskürmelerden dolayı oluşur. Bu püskürmeler, 30–300 m yüksekliğinde, koni şeklinde tepeler oluşturur ve nispeten kısa ömürlü olurlar.

**Maddenin ana başlıkları:** Etimoloji · Yanardağ türleri · Teoride yanardağlar

**Komşu kavramlar:**

- [Magma](https://tr.wikipedia.org/wiki/Magma) — Magma, yeraltında bulunan, erimiş haldeki kayaçlar.
- [Dünya](https://tr.wikipedia.org/wiki/D%C3%BCnya) — Dünya, Güneş Sistemi'nde Güneş'e en yakın üçüncü gezegen olup şu an için üzerinde yaşam ve sıvı su barındırdığı kesin olarak bilinen tek astronomik cisimdir.
- [Basınç](https://tr.wikipedia.org/wiki/Bas%C4%B1n%C3%A7) — Basınç, bir yüzey üzerine etkide bulunan dik kuvvetin, birim alana düşen miktarıdır.
- [Sıcaklık](https://tr.wikipedia.org/wiki/S%C4%B1cakl%C4%B1k) — Sıcaklık ya da suhunet, bir cismin sıcaklığının ya da soğukluğunun bir ölçüsüdür.
- [Güneş Sistemi](https://tr.wikipedia.org/wiki/G%C3%BCne%C5%9F_Sistemi) — Güneş Sistemi, Güneş'in kütleçekim kuvvetiyle yörüngede tutulan ve çeşitli gök cisimlerinden oluşmuş bir sistemdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Yanarda%C4%9F) · CC BY-SA 4.0 — Görsel: Cyrus Read Geophysicist USGS, Alaska Volcano Observatory… · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Augustine_volcano_Jan_24_2006_-_Cyrus_Read.jpg)*

---

## 📝 Çalışma Soruları

1. **Jeoloji** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Jeoloji** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Jeoloji** ile **Dünya** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Stratigrafi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Stratigrafi** maddesinin «Tarihsel Gelişimi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Stratigrafi** ile **Yerkabuğu** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Levha tektoniği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Levha tektoniği** maddesinin «Temel ilkeler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Levha tektoniği** ile **Yunanca** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Yanardağ** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Yanardağ** maddesinin «Etimoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Yanardağ** ile **Magma** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Jeoloji**, **Stratigrafi**, **Levha tektoniği**, **Yanardağ** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Jeoloji Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Jeoloji: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Jeoloji: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Jeoloji: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Jeoloji: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Jeoloji: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Jeoloji: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
