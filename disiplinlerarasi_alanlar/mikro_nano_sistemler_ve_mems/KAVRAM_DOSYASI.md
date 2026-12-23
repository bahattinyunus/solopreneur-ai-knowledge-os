[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Mikro-Nano Sistemler ve MEMS — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Mikro elektro-mekanik sistemler** | MEMS | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Fotolitografi** | Photolithography | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 37.681 |
| 3 | **Cleanroom** | Cleanroom | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 4.869 |
| 4 | **Wafer** | Wafer (electronics) | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Mikro-Nano Sistemler ve MEMS"])
    B --> K1["Mikro elektro-mekanik sistemler"]
    K1 -.-> K1_1("Nanoteknoloji")
    K1 -.-> K1_2("Entegre devre")
    B --> K2["Fotolitografi"]
    K2 -.-> K2_1("Fotomaske")
    K2 -.-> K2_2("Fotorezist")
    B --> K3["Cleanroom"]
    K3 -.-> K3_1("Particulates")
    K3 -.-> K3_2("Contamination")
    B --> K4["Wafer"]
    K4 -.-> K4_1("Silikon")
    K4 -.-> K4_2("Polonya")
```

---

## 1. Mikro elektro-mekanik sistemler

![Mikro elektro-mekanik sistemler](../../assets/lessons/mems.webp)

Mikroelektro-mekanik sistemler (MEMS) günümüzde var olan mekanik ve elektrik sistemlerin entegre ve minyatürize versiyonları olup mikron boyutlarında olan bu sistemleri nanoelektromekanik sistemler (NEMS) vasıtası ile nanoteknoloji uygulamaları için de kullanmak da mümkündür. MEMS kavramı ilk olarak 1987 yılında bir mikrodinamik çalıştayı esnasında telaffuz edilmiştir. Fakat MEMS kavramının ortaya çıkması esas olarak entegre devre çalışmalarında yaşanan gelişmeler ışığında olmuştur. Bu gelişmeler içinde kalıba alma, kaplama teknolojileri, ıslak oyma metotları, kuru oyma metotlarında yaşanan gelişmeler mikro aygıt yapımını mümkün kılmıştır. Küçük aygıtların yapılması konusunda ortaya çıkan ilk fikir ünlü fizikçi Richard Feynman tarafından 1959 yılında yapılan "There's plenty of room at the bottom" isimli konuşmada ortaya atılmıştır. Mikro-elektromekanik sistemlerin boyutları 1 ile 100 mikrometre arasında değişim gösterir. Bu küçük boyutlarda standart fizik kuralları genellikle geçersizdir. MEMS yapılarında yüzey alanının hacme oranı oldukça yüksektir bu sebep ile yüzey etkileri (elektrostatik kuvvetler,ıslatma) hacim etkilerine (eylemsizlik,termal kütle) baskın gelir. Mikro elektro-mekanik sistem yapıları üç bölümden oluşur. Bu bölümler mekanik bölüm, mekanik bölümü çalıştıran tahrik bölümü ve mekanik hareketin davranışını inceleyen algılama bölümü olarak özetlenebilir. MEMS tahrik mekanizmaları verilen tahrik tipine göre farklılık gösterir. MEMS yapıları termal, elektrostatik, manyetik, pnömatik ve optik olarak tahrik edilebilir. Algılama işlemi ise genellikle optik ve elektronik sinyaller vasıtası ile yapılır.

### 🔎 Minimizasyon kavramı

MEMS aygıt tasarımı entegre devre üretiminde gerçekleşen yenilikler ışığında ortaya çıkmıştır. Entegre devre üretiminde ortaya çıkan gereksinimlerden doğan aygıtları küçültme fikri sayesinde küçük aygıt tasarımlarına olanak veren üretim metotları geliştirilmiş ve ilk olarak entegre devre endüstrisinde kullanılmıştır. Entegre devrelerde önemli bir yer teşkil eden transistörün küçültülmesi günümüz modern işlemcilerinin performansına önemli bir katkı sağlamıştır. Günümüzde 45 nanometre boyutunda transistörler hemen hemen bütün işlemcilerde kullanılmaktadır. Entegre devrelerin geneli silikon materyalinden üretilir. Silikon mekanik ve elektronik özellikleri itibarı ile entegre devre yapımına en uygun malzeme olarak göze çarpmaktadır. Entegre devre üretim tekniklerinin büyük bir kısmı silikona yönelik tasarlandığı için silikon MEMS yapıları için de vazgeçilmez bir materyaldir.

### 🔎 Temel üretim teknikleri

MEMS teknolojisinde yer alan ilk üretim aşaması ince film kaplamasıdır. Bu filmlerin ince tabakalar halinde oluşturulması için kullanılan standart metotlar Kimyasal Buhar ile Kaplama (CVD), Fiziksel Buhar ile Kaplama (PVD) olarak sınıflandırılabilir. Bu metotların tercihi elde edilecek aygıtın yapısı, kullanılacak malzeme ve diğer aşamalarda kullanılacak metotlar ile doğrudan ilişkilidir. Fiziksel buhar ile kaplama metotları: Isı ile Buharlaştırma, Saçınım ile kaplama, Elektron demeti ile kaplama, Kathodik Ark ile kaplama, Lazer ile kaplama, Molekül Demeti ile Kaplama, Oksidasyon. Kimyasal buhar ile kaplama metotları: Düşük sıcaklıkta Kimyasal Buhar ile Kaplama, Yüksek sıcaklıkta Kimyasal Buhar ile Kaplama, Düşük basınç altında Kimyasal Buhar ile Kaplama, Plazma destekli Kimyasal Buhar ile Kaplama, Lazer destekli Kimyasal Buhar ile Kaplama, Metal organik Kimyasal Buhar ile Kaplama.

**Maddenin ana başlıkları:** Minimizasyon kavramı · Temel üretim teknikleri · Uygulamaları · Limitleri · Geleceği · Sonuçlar · Konu ile ilgili diğer başlıklar

**Komşu kavramlar:**

- [Nanoteknoloji](https://tr.wikipedia.org/wiki/Nanoteknoloji) — Nanoteknoloji, maddenin atomik, moleküler ayrıca supramoleküler seviyede kontrolüdür.
- [Entegre devre](https://tr.wikipedia.org/wiki/Entegre_devre) — Tümleşik devre (entegre devre ya da tümdevre olarak da bilinir; İngilizce: integrated circuit, IC), transistörlerin, dirençlerin, kondansatörlerin ve bunlar arasındaki bağlantıların tamamının aynı yarı iletken malzeme…
- [Richard Feynman](https://tr.wikipedia.org/wiki/Richard_Feynman) — Richard Phillips Feynman (11 Mayıs 1918 - 15 Şubat 1988), kuantum mekaniğinin ayrılmaz formülasyonu, kuantum elektrodinamiği teorisi, aşırı soğutulmuş sıvı helyumun süper-akışkan fiziği ve partonu önerdiği parçacık…
- [Mikrometre](https://tr.wikipedia.org/wiki/Mikrometre) — Mikrometre (eski adıyla mikron; İngilizce: Micrometer, micrometre, micron), Milimetrenin binde birine (1/1000 mm, 10^-3 mm), metrenin milyonda birine (1/1000000 m, 10^-6 m) eşit uzunluk birimi. µm sembolü ile gösterilir.
- [Elektrostatik kuvvetler](https://tr.wikipedia.org/wiki/Elektrostatik_kuvvetler) — Coulomb yasası ya da Coulomb'un ters kare yasası, bir fizik yasasıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Mikro_elektro-mekanik_sistemler) · CC BY-SA 4.0 — Görsel: Patrick C. Fletcher (talk) 17:48, 20 May 2008 (UTC) · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:MEMS_Microcantilever_in_Resonance.png)*

---

## 2. Fotolitografi

![Fotolitografi](../../assets/lessons/photolithography.webp)

Fotolitografi, bir fotomaske kullanılarak silikon devre levhası üzerinde kaplı olan fotorezistin şekillendirilmesi işlemidir. Özellikle mikroçip çekirdekleri ile cep telefonu parçalarının üretiminde kullanılmaktadır.

**Komşu kavramlar:**

- [Fotomaske](https://tr.wikipedia.org/wiki/Fotomaske) — Fotomaske, ışığın belli bir kalıp içinde parlamasına izin veren delikli veya asetatlı opak bir plakadır.
- [Fotorezist](https://tr.wikipedia.org/wiki/Fotorezist) — Fotorezist, bir yüzey üzerinde desenli bir kaplama oluşturmak için fotolitografi ve fotoengraj gibi birçok endüstriyel işlemde kullanılan ışığa duyarlı bir malzemedir.
- [Mikroçip](https://tr.wikipedia.org/wiki/Mikro%C3%A7ip) — Tümleşik devre (entegre devre ya da tümdevre olarak da bilinir; İngilizce: integrated circuit, IC), transistörlerin, dirençlerin, kondansatörlerin ve bunlar arasındaki bağlantıların tamamının aynı yarı iletken malzeme…
- [Cep telefonu](https://tr.wikipedia.org/wiki/Cep_telefonu) — Cep telefonu, kolayca taşınabilen, geniş kapsama alanlı, kablosuz telefon sistemini kullanan bir iletişim ve multimedya aygıtı.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Fotolitografi) · CC BY-SA 4.0 — Görsel: University College London Faculty of Mathematical & Physical Sciences · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Photolithography_lab_in_the_LCN_cleanroom.jpg)*

---

## 3. Cleanroom

![Cleanroom](../../assets/lessons/cleanroom.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A cleanroom or clean room is an engineered space that maintains a very low concentration of airborne particulates. It is well-isolated, well-controlled from contamination, and actively cleansed. Such rooms are commonly needed for scientific research and in industrial production for all nanoscale processes, such as semiconductor device manufacturing. A cleanroom is designed to keep everything from dust to airborne organisms or vaporised particles away from it, and so from whatever material is being handled inside it.

A cleanroom can also prevent the escape of materials. This is often the primary aim in hazardous biology, nuclear work, pharmaceutics, and virology.

Cleanrooms typically come with a cleanliness level quantified by the number of particles per cubic meter at a predetermined molecule measure. The ambient outdoor air in a typical urban area contains 35,000,000 particles for each cubic meter in the size range 0.5 μm and bigger, equivalent to an ISO 9 certified cleanroom. By comparison, an ISO 14644-1 level 1 certified cleanroom permits no particles in that size range, and just 12 particles for each cubic meter of 0.3 μm and smaller. Semiconductor facilities often get by with level 7 or 5, while level 1 facilities are exceedingly rare.

### 🔎 History

The modern cleanroom was invented by American physicist Willis Whitfield. As an employee of the Sandia National Laboratories, Whitfield created the initial plans for the cleanroom in 1960. Prior to Whitfield's invention, earlier cleanrooms often had problems with particles and unpredictable airflows. Whitfield designed his cleanroom with a constant, highly filtered airflow to flush out impurities. Within a few years of its invention in the 1960s, Whitfield's modern cleanroom had generated more than US\$50 billion in sales worldwide (approximately \$511 billion today).

### 🔎 Overview

A cleanroom is a necessity in the manufacturing of semiconductors, rechargeable batteries, pharmaceutical products, and any other field that is highly sensitive to environmental contamination.

Cleanrooms can range from the very small to the very large. On the one hand, a single-user laboratory can be built to cleanroom standards within several square meters, and on the other, entire manufacturing facilities can be contained within a cleanroom with factory floors covering thousands of square meters. Between the large and the small, there are also modular cleanrooms. They have been argued to lower costs of scaling the technology, and to be less susceptible to catastrophic failure.

**Maddenin ana başlıkları:** History · Overview · Basic construction · Aseptic and sterile processing · Operating procedure · Cleanroom classification and standardization · Ramifications and further applications

**Komşu kavramlar:**

- [Particulates](https://en.wikipedia.org/wiki/Particulates) — Particulate matter (PM) or particulates are microscopic particles of solid or liquid matter suspended in the air.
- [Contamination](https://en.wikipedia.org/wiki/Contamination) — Contamination is the presence of a constituent, impurity, or some other undesirable element that renders something unsuitable, unfit or harmful for the physical body, natural environment, workplace, etc.
- [Virology](https://en.wikipedia.org/wiki/Virology) — Virology is the scientific study of biological viruses.
- [ISO 14644](https://en.wikipedia.org/wiki/ISO_14644) — ISO 14644 Standards were first formed from the US Federal Standard 209E Airborne Particulate Cleanliness Classes in Cleanrooms and Clean Zones.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Cleanroom) · CC BY-SA 4.0 — Görsel: Stan Zurek · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cleanroom_entrance.jpg)*

---

## 4. Wafer

![Wafer](../../assets/lessons/wafer_electronics.webp)

Wafer, bir hammaddenin, disk(yuvarlak) bir plaka şeklinde hazırlanmış halidir. Silikon temelli waferlar başlangıçta saflaştırılmış bir substrattan çekilmiş bir silindirdir. Saflaştırılmış silikon substratın içine daldırılan bir çubuğun etrafında oluşan silindir daha sonra çok ince diskler halinde kesilir; bir nevi dilimlenir. İşte bu dilimler, disk şeklinde waferı oluşturur.

Waferlar, Polonyalı kimyacı Jan Czochralski tarafından bulunan Czochralski işlemiyle, son derece saf(%99.9999999 saflık) ve neredeyse kusursuz olarak kristal silikondan üretilir.

Elektronikte, wafer yarı iletken silikon kristallerinden yapılmış, mikroçiplerin ve diğer elektronik aletlerin yapımında kullanılan, ince yarı iletken bir malzemedir.

Çeşitli tip güneş panelleri waferla yapılır. Güneş pilindeki wafer, waferın tamamından yapılır.

**Maddenin ana başlıkları:** Temizlenmesi ve işlenmesi

**Komşu kavramlar:**

- [Silikon](https://tr.wikipedia.org/wiki/Silikon) — Silikon veya polisiloksan, siloksanlardan (−R2Si−O−SiR2−, burada R = organik grup) oluşan bir polimerdir.
- [Polonya](https://tr.wikipedia.org/wiki/Polonya) — Polonya, resmî adıyla Polonya Cumhuriyeti, Orta Avrupa'da yer alan bir ülkedir.
- [Jan Czochralski](https://tr.wikipedia.org/wiki/Jan_Czochralski) — Jan Czochralski (23 Ekim 1885 - 22 Nisan 1953), Polonyalı kimyager.
- [Elektronik](https://tr.wikipedia.org/wiki/Elektronik) — Elektronik, elektronları ve diğer elektrik yüklü parçacıkları yönlendiren cihazları tasarlamak, oluşturmak ve çalıştırmak için fizik prensiplerini inceleyen ve uygulayan bir bilim ve mühendislik disiplinidir.
- [Yarı iletken](https://tr.wikipedia.org/wiki/Yar%C4%B1_iletken) — Yarı iletken üzerine yapılan mekanik işin etkisiyle iletken özelliği kazanabilen, normal şartlar altında yalıtkan olan maddelerdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Wafer) · CC BY-SA 4.0 — Görsel: FxJ · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ICC_2008_Poland_Silicon_Wafer_1_edit.png)*

---

## 📝 Çalışma Soruları

1. **Mikro elektro-mekanik sistemler** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Mikro elektro-mekanik sistemler** maddesinin «Minimizasyon kavramı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Mikro elektro-mekanik sistemler** ile **Nanoteknoloji** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Fotolitografi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Fotolitografi** ile **Fotomaske** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Cleanroom** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Cleanroom** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Cleanroom** ile **Particulates** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Wafer** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Wafer** maddesinin «Temizlenmesi ve işlenmesi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Wafer** ile **Silikon** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Mikro elektro-mekanik sistemler**, **Fotolitografi**, **Cleanroom**, **Wafer** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Mikro-Nano Sistemler ve MEMS Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Mikro-Nano Sistemler ve MEMS: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Mikro-Nano Sistemler ve MEMS: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Mikro-Nano Sistemler ve MEMS: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Mikro-Nano Sistemler ve MEMS: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Mikro-Nano Sistemler ve MEMS: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Mikro-Nano Sistemler ve MEMS: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
