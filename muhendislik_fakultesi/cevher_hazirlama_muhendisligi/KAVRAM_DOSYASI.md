[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Cevher Hazırlama Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Cevher hazırlama** | Mineral processing | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 14.222 |
| 2 | **Flotasyon** | Froth flotation | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 6.250 |
| 3 | **Ball mill** | Ball mill | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 34.557 |
| 4 | **Kırıcı** | Crusher | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 8.177 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Cevher Hazırlama Mühendisliği"])
    B --> K1["Cevher hazırlama"]
    K1 -.-> K1_1("Cevher")
    K1 -.-> K1_2("Mineral")
    B --> K2["Flotasyon"]
    K2 -.-> K2_1("Su")
    K2 -.-> K2_2("Hidrofili")
    B --> K3["Ball mill"]
    K3 -.-> K3_1("Mineral dressing")
    K3 -.-> K3_2("Selective laser sintering")
    B --> K4["Kırıcı"]
    K4 -.-> K4_1("Maden")
    K4 -.-> K4_2("Çeneli kırıcı")
```

---

## 1. Cevher hazırlama

![Cevher hazırlama](../../assets/lessons/mineral_processing.webp)

Cevher hazırlama, temel olarak, kıymetli mineralleri cevherden ayırma işlemidir. Endüstriyel ölçekli cevher hazırlama işlemleri birçok aşamadan oluşur. Cevher temelde fiziksel, kimyasal ve fizikokimyasal özelliklerinden oluşan farklara göre ayrılmaktadır.

Cevher hazırlama genel olarak dört aşamadan oluşur. Boyut küçültme, sınıflandırma, zenginleştirme ve susuzlandırmadır. Bununla birlikte cevher hazırlamada kullanılacak ekipmanların boyutlandırılması da cevher hazırlama başlığı altında incelenebilir. Ayrıca birçok tesiste zenginleştirme için hidrometalurjik ve pirometalurjik yöntemlerden de yararlanılmaktadır.

### 🔎 Cevher hazırlama aşamaları

Boyut küçültme işlemi, malzemenin ileri prosesler için hazırlanması için yapılır. Kırıcılarda yapılan işleme kırma denir. Kırma işlemi genelde tüvenan cevhere uygulanır. Değirmenlerde yapılan boyut küçültme işlemi ise mineral taneciklerinin serbestleşmesi için yapılır. Bu işleme de öğütme adı verilir. Boyut küçültme işlemi susuz yapılabileceği gibi malzemeyi suyla karıştırarak pulp şeklinde de yapılabilir.

Sınıflandırma temel olarak malzemeyi boyutlarına göre ayırma işlemidir.

En temel sınıflandırma eleklerle yapılır. Bu işlem için bir veya daha çok elek kullanılabilir. Bu elekler titreşimli veya sabit olabilir. Sabit elekler genelde çok iri malzemeler için tercih edilir. Sınıflandırmada taneciklerin genelde fiziksel özellikleri veya taneciklere uygulanan yerçekimi, merkezkaç gibi kuvvetlerden yararlanılır.

**Maddenin ana başlıkları:** Cevher hazırlama aşamaları

**Komşu kavramlar:**

- [Cevher](https://tr.wikipedia.org/wiki/Cevher) — Cevher sözcüğü ile şunlardan biri kastedilmiş olabilir:
- [Mineral](https://tr.wikipedia.org/wiki/Mineral) — Mineral, doğal şekilde oluşan, homojen, belirli kimyasal bileşime sahip inorganik kristalleşmiş katı bir maddedir.
- [Fiziksel](https://tr.wikipedia.org/wiki/Fiziksel) — Fizik; maddeyi, maddenin uzayzaman içinde hareketini, enerji ve kuvvetleri inceleyen doğa bilimi.
- [Kimyasal](https://tr.wikipedia.org/wiki/Kimyasal) — Kimyasal madde, kimyevî madde veya kısaca kimyasal, sabit bir kimyasal bileşimi ve karakteristik özelliklere sahip bir madde türüdür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Cevher_haz%C4%B1rlama) · CC BY-SA 4.0 — Görsel: AnonymousUnknown author · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:EB1911_-_Ore-dressing_Fig_10.png)*

---

## 2. Flotasyon

![Flotasyon](../../assets/lessons/froth_flotation.webp)

Flotasyon veya yüzdürme yöntemi, üretilecek cevherin suya yatkınlığı (hidrofilik) ve suya karşıtlığı (hidrofobik) özelliklerini kullanarak sıvı içerisinde kabarcık oluşturarak suda yüzmesi veya batması ile diğer malzemelerden ayrılmasını sağlayan bir zenginleştirme yöntemidir.

Genelde sülfür cevherlerin ayrıştırılmasında kullanılır. Dünyada flotasyon özellikle bakır, kurşun ve çinko cevherlerinin zenginleştirme yöntemlerinden biridir. Örnek: porfirik bakır cevherlerinde (hem oksitli hem sülfürlü) flotasyon ile sülfürlü ve oksitli olarak ayırmak mümkündür.

Yüzdürme işlemi sadece suyla yapılamadığından flotasyon için malzeme içine reaktifler eklenir. Bunlar sırası ile pH ayarlayıcı, bastırıcı, canlandırıcı, toplayıcı (kollektör), köpürtücüdür. Bu zenginleştirme yöntemi gravite ile yapılamayan zenginleştirme için uygulanır. Madencilik sektöründe önemli bir zenginleştirme yöntemidir.

Flotasyon ile zenginleştirmede verimli bir proses için, tane iriliğinin en fazla 45 mesh olması gerekmektedir. Flotasyonun uygulanabilmesi için aşağıdaki şartların aynı anda oluşması gerekmektedir:

Cevherdeki minerallerden birisi havaya karşı yüzey gerilime sahip olmalıdır.

Hidrofobik mineraller hava kabarcıklarıyla taşınabilmelidirler.

Flotasyon sıvısı, yüzey gerilimini aktif yapan maddeler içermelidir.

### 🔎 Hidrofobi ve Hidrofili

Hidrofobi ve hidrofili tanımları, flotasyon için en önemli özelliklerdir. Flotasyonda kolay yüzen taneciklere hidrofobik (su sevmeyen) denir. Eğer mineral taneciği hidrofobik değilse ve yine de yüzdürülmek isteniyorsa, yüzey kimyasının reaktiflerle değiştirilmesi gerekir. Bu taneciklerinin yüzmesinin sebebi; yüzey kimyasının doğal özelliği sayesinde, hava kabarcıklarına kolayca tutunması ve yüzeye çıkmasıdır. Bu da, tanecik ile kabarcık arasındaki adhezyon kuvvetinden kaynaklanır. Hidrofilik özellikteki minerallerde ise, hava ile tanecik arasında adhezyon kuvveti çok düşük olduğundan veya hiç olmadığından, tanecik kabarcığa tutunamamakta ve sonuç olarak batmaktadır.

### 🔎 Flotasyon Reaktifleri

Kollektörlerin esas görevi, minerali hidrofobik yapmaktır. İki grupta toplanabilirler:

Temel olarak; anyon aktif grubu sülfür flotasyonunda, katyon aktif grubu ise oksit flotasyonunda kullanılır.

Ksantatlar genelde sülfürlü minerallerin flotasyonunda kullanılır. Ksantatlar asidik ortamda hidrolize olur ve bu nedenle alkali ortamda etkili olur. Ticari isimlerinden bazıları: KEX, SEX, NaIPX, KAX.

Ksantatların kullanıldığı cevher tiplerinde tercih edilir. Bu toplayıcı ksantatlarla beraber kullanılırsa, flotasyon veriminde artış sağlanabilir. Ksantatların aksine, asidik ortamda kullanılabilir. Sıvı hâlde satılır.

Endüstriyel hammaddelerin (metalik olmayan) flotasyonunda tercih edilir.

Flotasyonun ortamının pH'ını değiştirmek amacıyla kullanılır. Minerallerin yüzdürülüp batırılmasında pH önemli bir değişken olduğundan, flotasyon işlemi boyunca kontrol edilmeli ve düzenlenmelidir.

**Maddenin ana başlıkları:** Hidrofobi ve Hidrofili · Flotasyon Reaktifleri · Kolon Flotasyonu

**Komşu kavramlar:**

- [Su](https://tr.wikipedia.org/wiki/Su) — Su, Dünya üzerinde bol miktarda bulunan ve tüm canlıların yaşaması için vazgeçilmez olan, kokusuz ve tatsız bir kimyasal bileşiktir.
- [Hidrofili](https://tr.wikipedia.org/wiki/Hidrofili) — Hidrofili, bir molekülün hidrojen bağları kurarak suya bağlanabilme özelliğidir.
- [Hidrofobi](https://tr.wikipedia.org/wiki/Hidrofobi) — Kimyada hidrofobi, bir molekülün sudan kaçınma özelliğidir.
- [Sıvı](https://tr.wikipedia.org/wiki/S%C4%B1v%C4%B1) — Sıvı, maddenin ana hâllerinden biridir. Sıvılar, belli bir şekli olmayan maddelerdir; içine konuldukları kabın şeklini alır, akışkandırlar.
- [Sülfür](https://tr.wikipedia.org/wiki/S%C3%BClf%C3%BCr) — Kimyada, sülfür terimi -2 yükseltgenme seviyesinde kükürt içeren kimyasal bileşiklerin birkaç tipi için kullanılır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Flotasyon) · CC BY-SA 4.0 — Görsel: Dhatfield · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Flotation_cell.jpg)*

---

## 3. Ball mill

![Ball mill](../../assets/lessons/ball_mill.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A ball mill is a type of grinder filled with grinding balls, used to grind or blend materials for use in mineral dressing processes, paints, pyrotechnics, ceramics, and selective laser sintering. It works on the principle of impact and attrition: size reduction is done by impact as the balls drop from near the top of the shell.

A ball mill consists of a hollow cylindrical shell rotating about its axis. The axis of the shell may be either horizontal or at a small angle to the horizontal. It is partially filled with balls. The grinding media are the balls, which may be made of steel (chrome steel), stainless steel, ceramic, or rubber. The inner surface of the cylindrical shell is usually lined with an abrasion-resistant material such as manganese steel or rubber lining. Less wear takes place in rubber lined mills. The length of the mill is approximately equal to its diameter.

The general idea behind the ball mill is an ancient one, but it was not until the Industrial Revolution and the invention of steam power that an effective ball milling machine could be built. It is reported to have been used for grinding flint for pottery in 1870.

### 🔎 Working

In case of continuously operated ball mill, the material to be ground is fed from the left through a 60° cone and the product is discharged through a 30° cone to the right. As the shell rotates, the balls are lifted up on the rising side of the shell and then they cascade down (or drop down on to the feed), from near the top of the shell. In doing so, the solid particles in between the balls and ground are reduced in size by impact.

### 🔎 Applications

Ball mills are used for grinding materials such as mining ores, coal, pigments, and feldspar for pottery. Grinding can be carried out wet or dry, but the former is performed at low speed. Ball mills are used often in scientific work to reduce the particle size, eliminate agglomeration, change the shape of particles, provide for mechanical alloying, mixing, producing powders and changing materials properties. An open source ball mill has been designed that can be fabricated with a 3D printer for a few hundred dollars. It is able to be operated both on grid for lab work and off grid with solar photovoltaics and a battery for field work. Blending of explosives is an example of an application for rubber balls. For systems with multiple components, ball milling has been shown to be effective in increasing solid-state chemical reactivity.

**Maddenin ana başlıkları:** Working · Applications · Description · Advantages of the ball mill · Varieties

**Komşu kavramlar:**

- [Mineral dressing](https://en.wikipedia.org/wiki/Mineral_dressing) — Mineral processing is the process of separating commercially valuable minerals from their ores in the field of extractive metallurgy.
- [Selective laser sintering](https://en.wikipedia.org/wiki/Selective_laser_sintering) — Selective laser sintering (SLS) is an additive manufacturing (AM)(3D printing) technique that uses a laser as the power and heat source to sinter powdered material (typically nylon or polyamide), aiming the laser…
- [Chrome steel](https://en.wikipedia.org/wiki/Chrome_steel) — Chrome steel is the name for any one of a class of non-stainless steels such as AISI 52100, SUJ2, 100Cr6, En31, 100C6, and DIN 5401 which are used for applications such as bearings, tools, drills and utensils.
- [Industrial Revolution](https://en.wikipedia.org/wiki/Industrial_Revolution) — The Industrial Revolution, sometimes called the First Industrial Revolution in contrast to the subsequent Second Industrial Revolution, was a transitional period of the global economy toward more widespread, efficient…
- [Steam power](https://en.wikipedia.org/wiki/Steam_power) — A steam engine is a heat engine that performs mechanical work using steam as its working fluid.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Ball_mill) · CC BY-SA 4.0 — Görsel: Rusch, Heather, creator · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Marcy_Ball_Mill_-_Shenandoah-Dives_Mill,_135_County_Road_2,_Silverton,_San_Juan_County,_CO_HAER_CO-91_(sheet_21_of_27)_(cropped).png)*

---

## 4. Kırıcı

![Kırıcı](../../assets/lessons/crusher.webp)

Kırıcı, madenlerde ortaya çıkan ürünün işlenmesinde ilk aşama sayılır. Açık maden işletmeciliğinde alınan taşlar belli oranlarda küçültülmek için kullanılır. Çeneli kırıcı, paletli kırıcı, çekiçli kırıcı gibi modelleri vardır. Madencilikte ve inşaatlarda beton kırma amaçlı kullanılmaktadır.

**Komşu kavramlar:**

- [Maden](https://tr.wikipedia.org/wiki/Maden) — Maden cevheri ya da kısaca maden ya da cevher, yer kabuğunda iç ve dış doğal etkenlerle oluşan, ekonomik yönden değer taşıyan minerallere verilen ad. Her mineral cevher değeri taşımaz.
- [Çeneli kırıcı](https://tr.wikipedia.org/wiki/%C3%87eneli_k%C4%B1r%C4%B1c%C4%B1) — Çeneli kırıcı, Madencilik ve inşaat sektöründe kayaları ve büyük malzemeleri daha küçük parçalara ezmek için kullanılan bir tür mekanik ekipmandır.
- [Madencilik](https://tr.wikipedia.org/wiki/Madencilik) — Madencilik, yeraltındaki maden cevherlerinin araştırılması, çıkarılması ve işletilmesiyle ilgili teknik ve yöntemlerin bütünüdür.
- [Açık ocak madenciliği](https://tr.wikipedia.org/wiki/A%C3%A7%C4%B1k_ocak_madencili%C4%9Fi) — Açık ocak madenciliği; yer altında bulunduğu saptanmış ya da mostra vermiş madenin ekonomik olarak, yer altına inilmeden üzerindeki örtü tabakasının kaldırılarak kazanılması işlemini anlatan madencilik yöntemidir.
- [Cevher hazırlama](https://tr.wikipedia.org/wiki/Cevher_haz%C4%B1rlama) — Cevher hazırlama, temel olarak, kıymetli mineralleri cevherden ayırma işlemidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/K%C4%B1r%C4%B1c%C4%B1) · CC BY-SA 4.0 — Görsel: Steve Ford Elliott · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Rock_crusher_jaws.jpg)*

---

## 📝 Çalışma Soruları

1. **Cevher hazırlama** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Cevher hazırlama** maddesinin «Cevher hazırlama aşamaları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Cevher hazırlama** ile **Cevher** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Flotasyon** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Flotasyon** maddesinin «Hidrofobi ve Hidrofili» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Flotasyon** ile **Su** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Ball mill** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Ball mill** maddesinin «Working» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Ball mill** ile **Mineral dressing** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Kırıcı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Kırıcı** ile **Maden** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Cevher hazırlama**, **Flotasyon**, **Ball mill**, **Kırıcı** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Cevher Hazırlama Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Cevher Hazırlama Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Cevher Hazırlama Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Cevher Hazırlama Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Cevher Hazırlama Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Cevher Hazırlama Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Cevher Hazırlama Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
