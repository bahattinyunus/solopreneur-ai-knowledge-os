[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Uzay Madenciliği ve Lojistiği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Asteroit madenciliği** | Asteroid mining | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **433 Eros** | 433 Eros | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Lunar resources** | Lunar resources | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **OSIRIS-REx** | OSIRIS-REx | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Uzay Madenciliği ve Lojistiği"])
    B --> K1["Asteroit madenciliği"]
    K1 -.-> K1_1("Asteroit")
    K1 -.-> K1_2("Hammadde")
    B --> K2["433 Eros"]
    K2 -.-> K2_1("Eros")
    K2 -.-> K2_2("Küçük gezegen")
    B --> K3["Lunar resources"]
    K3 -.-> K3_1("Moon")
    K3 -.-> K3_2("Natural resources")
    B --> K4["OSIRIS-REx"]
    K4 -.-> K4_1("Dünya")
    K4 -.-> K4_2("Asteroit")
```

---

## 1. Asteroit madenciliği

![Asteroit madenciliği](../../assets/lessons/asteroid_mining.webp)

Asteroit madenciliği ya da uzay madenciliği, asteroitlerden ve dünyaya yakın küçük gezegenlerden hammadde çıkarılması işleminin adıdır. Asteroit madenciliği, asteroitlerden mineral ve gaz, uzayda inşa edilecek yapılarda kullanmak üzere demir, nikel ve titanyum, astronotların bu yapılarda çalışmalarını devam ettirebilmeleri için gerekli su ve oksijen, roket yakıtında kullanmak için hidrojen ve oksijen temin etmek gibi görevler üstlenir. Uzay araştırmalarında bu aktivitelere "yerinde kaynak temini" (ing: in-situ resource utilization) denir.

Spekülasyonlara göre; modern endüstrinin ana elementleri olan antimoni, bakır, kalay, çinko, gümüş, kurşun ve altın gibi rezervler gelişmekte olan ülkelerin artan tüketimine paralel olarak 50-60 yıl içerisinde dünya üzerinde tükenmiş olacak. Buna karşılık olarak platinyum ve kobalt gibi değerli elementlerin asteroitlerden çıkartılıp dünyaya gönderilebileceği önerildi.

Aslında altın, kobalt, demir, manganez, molibden, nikel, osmiyum, paladyum, platin, renyum, rodyum, ruthenyum ve tungsten gibi ekonomik ve teknolojik gelişimde önemli yer tutan ve yer kabuğundan çıkarılan elementler, dünyaya çarpan asteroit yağmurları ile gelmiş ve yer kabuğunun soğumasıyla oluşmuşlardır. Çünkü dört milyar yıl önce yer kabuğu erimeye başladığında çekim kuvveti ile ağır siderofilik elementleri arzın merkezine doğru çekti. Böylece yer kabuğundaki değerli elementler çok azaldı veya tükendi. Astreoitlerin çarpmasıyla yer kabuğu tekrar metaller ile doldu.

### 🔎 Amaç

Spekülasyonlara göre; modern endüstrinin ana elementleri olan antimoni, bakır, kalay, çinko, gümüş, kurşun ve altın gibi rezervler gelişmekte olan ülkelerin artan tüketimine paralel olarak 50-60 yıl içerisinde dünya üzerinde tükenmiş olacak. Buna karşılık olarak platinyum ve kobalt gibi değerli elementlerin asteroitlerden çıkartılıp dünyaya gönderilebileceği önerildi.

Aslında altın, kobalt, demir, manganez, molibden, nikel, osmiyum, paladyum, platin, renyum, rodyum, ruthenyum ve tungsten gibi ekonomik ve teknolojik gelişimde önemli yer tutan ve yer kabuğundan çıkarılan elementler, dünyaya çarpan asteroit yağmurları ile gelmiş ve yer kabuğunun soğumasıyla oluşmuşlardır. Çünkü dört milyar yıl önce yer kabuğu erimeye başladığında çekim kuvveti ile ağır siderofilik elementleri arzın merkezine doğru çekti. Böylece yer kabuğundaki değerli elementler çok azaldı veya tükendi.

### 🔎 Ekonomik analizler

Halihazırda, çıkarılacak madenin kalitesi, masraflar ve maden çıkarmak için gerekli ekipman net olarak bilinmiyor ve sadece speküle edilebilir durumda. Ekonomik analizlere göre asteroitten çıkarılacak madenlerin dünyaya getirilmesi için harcanan masraf pazar fiyatını karşılamıyor ve halihazırdaki uzay kargo masraflarının çok fazla olması yüzünden yatırımcıların pek ilgisini çekmiyor. Fakat madenler için potansiyel market belirlenebilir ve kar elde edilebilir. Örneğin uzay turizminde kullanılacak yörüngedeki roketler için birkaç ton suyun taşınması çok büyük kar sağlayabilir.

1997 yılında, çapı 1.6 km olan küçük metalik bir asteroitte 20 trilyon dolardan fazla değerde endüstriyel metal olduğu söylentileri çıktı. Daha küçük bir M-tipi asteroit iki milyar ton demir-nikel madeni içerebilir.

**Maddenin ana başlıkları:** Amaç · Ekonomik analizler · Asteroit seçimi

**Komşu kavramlar:**

- [Asteroit](https://tr.wikipedia.org/wiki/Asteroit) — Asteroit, (Grekçe: ἀστεροειδής, romanize: asteroeidḗs:), iç Güneş Sistemi'nde ya da Jüpiter ile aynı yörüngede (Truva asteroitleri) Güneş etrafında dolanan bir küçük Güneş Sistemi cismidir.
- [Hammadde](https://tr.wikipedia.org/wiki/Hammadde) — Hammadde, endüstride bir ürün ya da yapının elde edilmesinde kullanılan gerekli bileşenlerin işlenip elde edilmesinden önceki durumudur.
- [Titanyum](https://tr.wikipedia.org/wiki/Titanyum) — Titanyum sembolü Ti olan 22 atom numaralı kimyasal elementtir.
- [Uzay araştırmaları](https://tr.wikipedia.org/wiki/Uzay_ara%C5%9Ft%C4%B1rmalar%C4%B1) — Uzay araştırmaları, uzay teknolojisi kullanılarak uzayın keşfi ve incelenmesidir.
- [433 Eros](https://tr.wikipedia.org/wiki/433_Eros) — Eros (küçük gezegen belirtmesi: (433) Eros), geçici belirtmesi 1898 DQ, Amor grubunun silikatlardan oluşmuş bir asteroitidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Asteroit_madencili%C4%9Fi) · CC BY-SA 4.0 — Görsel: Pablo Carlos Budassi · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Inner_solar_system_objects_top_view_for_wiki.png)*

---

## 2. 433 Eros

![433 Eros](../../assets/lessons/433_eros.webp)

Eros (küçük gezegen belirtmesi: (433) Eros), geçici belirtmesi 1898 DQ, Amor grubunun silikatlardan oluşmuş bir asteroitidir. Uzun bir şekle ve yaklaşık 16,8 kilometre ortalama çapa sahip ilk keşfedilen ve ikinci en büyük Dünya'ya yakın cisimdir. NEAR Shoemaker uzay sondası tarafından 1998'de ziyaret edilerek, asteroit etrafındaki yörüngeden incelenen ilk asteroit oldu.

Asteroit, Alman gök bilimci C.G. Witt tarafından 13 Ağustos 1898'de Berlin Gözlemevi'nde Mars ve Dünya arasındaki eksantrik bir yörüngede keşfedildi. Daha sonra Yunan mitolojisinden bir tanrı olan Afrodit'in oğlu Eros'un adını almıştır.

34,4 × 11,2 × 11,2 km boyutlarında düzensiz bir şekle sahiptir. Karakteristik bir merkezi daralmayla, kutuplardan bakıldığında bir muz veya bir Amerikan fıstığını andırır. Yüksek çözünürlüklü görüntüler, kalınlığının 10 ila 100 m arasında olduğu tahmin edilen ve Eros'un her yerini kaplayan bir regolit tabakasının varlığını ortaya koymaktadır.

Asteroitin değişik yapısı, NEAR Shoemaker uzay aracından alınmış ve çift görüntüden üç boyutlu bir görüntü elde etmek için işlemden geçirilmiş birleşik görüntüde iyice vurgulanmıştır. NEAR'ın 3D görüntüleri chiaroscuro tekniği eşliğinde, asteroitin yer şekilleri ve yapısı hakkında önemli ölçümler yapabilmemizi ve güneş sisteminin bir şehir büyüklüğündeki bu parçasının kökeni hakkında ipuçları elde etmemizi sağladı. Near Shoemaker uzay aracı, Eros'un yörüngesinde bir yıl geçirdikten sonra, 12 Şubat 2001 tarihinde asteroitin yüzeyine inmiştir.

**Komşu kavramlar:**

- [Eros](https://tr.wikipedia.org/wiki/Eros) — Eros (Grekçe: Ἔρως, Yunanca: Έρως), Yunan mitolojisinde aşk, seks ve şehvet tanrısıdır.
- [Küçük gezegen](https://tr.wikipedia.org/wiki/K%C3%BC%C3%A7%C3%BCk_gezegen) — Uluslararası Astronomi Birliği'ne (IAU) göre küçük gezegen, Güneş'in etrafında doğrudan yörüngede dönen ve ne gezegen ne de kuyruklu yıldız olarak sınıflandırılmayan bir gök cismidir.
- [Asteroit](https://tr.wikipedia.org/wiki/Asteroit) — Asteroit, (Grekçe: ἀστεροειδής, romanize: asteroeidḗs:), iç Güneş Sistemi'nde ya da Jüpiter ile aynı yörüngede (Truva asteroitleri) Güneş etrafında dolanan bir küçük Güneş Sistemi cismidir.
- [Dünya'ya yakın cisim](https://tr.wikipedia.org/wiki/D%C3%BCnya%27ya_yak%C4%B1n_cisim) — Dünya'ya Yakın Cisimler (DYC, İng. Near-Earth Objects ya da NEOs), yörüngeleri günberi noktasında Dünya'ya 1,3 Astronomik Birim (AB) mesafeden daha yakın olup Dünya'nın çok yakınına gelen gök cisimleridirler.
- [Uzay sondası](https://tr.wikipedia.org/wiki/Uzay_sondas%C4%B1) — Mürettebatsız uzay aracı veya robotik uzay aracı, içerisinde insan bulunmayan uzay araçlarıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/433_Eros) · CC BY-SA 4.0 — Görsel: NASA/JPL/JHUAPL (color version published at Planetary Society) · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Eros_-_PIA02923_(color).jpg)*

---

## 3. Lunar resources

![Lunar resources](../../assets/lessons/lunar_resources.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

The Moon bears substantial natural resources which could be exploited in the future. Potential lunar resources may encompass processable materials such as volatiles and minerals, along with geologic structures such as lava tubes that, together, might enable lunar habitation. The in-situ use (ISRU) of resources on the Moon may provide a means of reducing the cost and risk of lunar exploration and beyond.

Resource mapping and sample-return missions have enhanced the understanding of the potential for lunar ISRU. An assessment in 2019 concluded that knowledge was not yet sufficient to justify the commitment of large financial resources to implement an ISRU-based campaign. The determination of resource availability will drive the selection of sites for human settlement.

### 🔎 Overview

Lunar materials could facilitate continued exploration of the space, facilitate scientific and economic activity in the vicinity of both Earth and Moon (so-called cislunar space), or they could be imported to the Earth's surface where they would contribute directly to the global economy, this contains products such as rare metals and low-gravity processing materials, while the other serves as a fuel resupply station to support resource extraction in deep space.

Regolith (lunar soil) is the easiest product to obtain; it can provide radiation and micrometeoroid protection as well as construction and paving material by melting. Oxygen from lunar regolith oxides can be a source for metabolic oxygen and rocket propellant oxidizer. Water ice can provide water for radiation shielding, life-support, oxygen and rocket propellant feedstock.

### 🔎 Resources

Solar power, oxygen, and metals are abundant resources on the Moon. Elements known to be present on the lunar surface include, among others, hydrogen (H), oxygen (O), silicon (Si), iron (Fe), magnesium (Mg), calcium (Ca), aluminium (Al), manganese (Mn) and titanium (Ti). Among the more abundant are oxygen, iron and silicon. The atomic oxygen content in the regolith is estimated at 45% by weight.

Studies from Apollo 17's Lunar Atmospheric Composition Experiment (LACE) show that the lunar exosphere contains trace amounts of hydrogen (H2), helium (He), argon (Ar), and possibly ammonia (NH3), carbon dioxide (CO2), and methane (CH4).

Daylight on the Moon lasts approximately two weeks, followed by approximately two weeks of night, while both lunar poles are illuminated almost constantly.

**Maddenin ana başlıkları:** Overview · Resources · Mining

**Komşu kavramlar:**

- [Moon](https://en.wikipedia.org/wiki/Moon) — The Moon is the only natural satellite of Earth.
- [Natural resources](https://en.wikipedia.org/wiki/Natural_resources) — Natural resources are resources that are drawn from nature and used with few modifications.
- [Mineral](https://en.wikipedia.org/wiki/Mineral) — In geology and mineralogy, a mineral or mineral species is, broadly speaking, a solid substance with a fairly well-defined chemical composition and a specific crystal structure that occurs naturally in pure form.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Lunar_resources) · CC BY-SA 4.0 — Görsel: NASA/JPL · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Moon_Crescent_-_False_Color_Mosaic.jpg)*

---

## 4. OSIRIS-REx

![OSIRIS-REx](../../assets/lessons/osiris_rex.webp)

OSIRIS-REx, Dünya'ya yakın karbonlu bir asteroit olan 101955 Bennu'yu ziyaret eden ve ondan örnekler toplayan bir NASA asteroit çalışması ve örnek getirme göreviydi. Eylül 2023'te getirilen malzemenin, bilim adamlarının Güneş Sistemi'nin oluşumu ve evrimi, gezegen oluşumunun ilk aşamaları ve Dünya'da yaşamın oluşumuna neden olan organik bileşiklerin kaynağı hakkında daha fazla bilgi edinmelerini sağlaması bekleniyor. Ana görevin tamamlanmasının ardından uzay aracının OSIRIS-APEX adlandırmasıyla, asteroit 99942 Apophis'e yakın bir geçiş yapması planlanmaktadır.

OSIRIS-REx 8 Eylül 2016'da fırlatıldı, 22 Eylül 2017'de Dünya'nın yanından geçti ve 3 Aralık 2018'de Bennu'ya ulaştı. Daha sonra, örnek çıkarmak için uygun bir yer bulmak amacıyla sonraki iki yıl boyunca yüzeyi analiz etti. 12 Aralık 2019'da NASA, Nightingale olarak bilinen ilk örnek toplama alanını duyurdu. Yüzeye iniş ve örnek toplama 20 Ekim 2020 tarihinde 22.12 UTC'de gerçekleşti. OSIRIS-REx, Bennu'dan 10 Mayıs 2021'de ayrıldı ve elde ettiği örneği 24 Eylül 2023'te Dünya'ya geri getirdi. Ardından 99942 Apophis'i incelemek üzere yeni görevine başladı. Uzay aracı, asteroidin Dünya ile yaklaşmasının beklendiği Nisan 2029'da Apophis'e varacak.

101955 Bennu, Güneş Sisteminin doğumundan itibaren bir "zaman kapsülü" olduğu için çalışmanın hedefi olarak seçildi. Bennu'nun çok koyu bir yüzeyi vardır ve karbonlu C tipi asteroitlerin bir alt türü olan B tipi bir asteroit olarak sınıflandırılır. Bu tür asteroitler, oluşum zamanlarından itibaren çok az jeolojik değişikliğe uğramış oldukları için "ilkel" kabul edilirler.

**Komşu kavramlar:**

- [Dünya](https://tr.wikipedia.org/wiki/D%C3%BCnya) — Dünya, Güneş Sistemi'nde Güneş'e en yakın üçüncü gezegen olup şu an için üzerinde yaşam ve sıvı su barındırdığı kesin olarak bilinen tek astronomik cisimdir.
- [Asteroit](https://tr.wikipedia.org/wiki/Asteroit) — Asteroit, (Grekçe: ἀστεροειδής, romanize: asteroeidḗs:), iç Güneş Sistemi'nde ya da Jüpiter ile aynı yörüngede (Truva asteroitleri) Güneş etrafında dolanan bir küçük Güneş Sistemi cismidir.
- [101955 Bennu](https://tr.wikipedia.org/wiki/101955_Bennu) — 101955 Bennu, (geçici tanımı 1999 RQ36), 11 Eylül 1999'da LINEAR Projesi tarafından keşfedilen Apollo grubundaki karbon içerikli bir asteroittir.
- [NASA](https://tr.wikipedia.org/wiki/NASA) — NASA (İngilizce: National Aeronautics and Space Administration, Türkçe: Ulusal Havacılık ve Uzay Dairesi), Amerika Birleşik Devletleri'nin uzay programı çalışmalarından sorumlu olan kurumdur.
- [Örnek getirme görevi](https://tr.wikipedia.org/wiki/%C3%96rnek_getirme_g%C3%B6revi) — Örnek getirme görevi, dünya dışındaki bir yerden örnekler toplayıp analiz için Dünya'ya getiren bir uzay aracı görevidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/OSIRIS-REx) · CC BY-SA 4.0 — Görsel: National Aeronautics and Space Administration (NASA) / Goddard Space… · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:OSIRIS-REx_spacecraft_model.png)*

---

## 📝 Çalışma Soruları

1. **Asteroit madenciliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Asteroit madenciliği** maddesinin «Amaç» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Asteroit madenciliği** ile **Asteroit** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **433 Eros** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **433 Eros** ile **Eros** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Lunar resources** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Lunar resources** maddesinin «Overview» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Lunar resources** ile **Moon** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **OSIRIS-REx** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **OSIRIS-REx** ile **Dünya** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Asteroit madenciliği**, **433 Eros**, **Lunar resources**, **OSIRIS-REx** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Uzay Madenciliği ve Lojistiği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Uzay Madenciliği ve Lojistiği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Uzay Madenciliği ve Lojistiği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Uzay Madenciliği ve Lojistiği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Asteroit Madenciliği, Yerinde Kaynak Kullanımı (ISRU) ve Yörüngesel Yakıt Depoları](04_Arastirma_ve_Bitirme/arastirma_asteroit_madenciligi_ve_in_situ_kaynak_kullanimi.md)
- [Lisansüstü ve Akademik Kariyer — Uzay Madenciliği ve Lojistiği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Uzay Madenciliği ve Lojistiği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
