[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Gıda Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Gıda mühendisliği** | Food engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Pastörizasyon** | Pasteurization | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 24.300 |
| 3 | **Gıda işleme** | Food processing | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 191.312 |
| 4 | **Gıda ambalajı** | Food packaging | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 47.359 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Gıda Mühendisliği"])
    B --> K1["Gıda mühendisliği"]
    K1 -.-> K1_1("Bilim")
    K1 -.-> K1_2("Mühendislik")
    B --> K2["Pastörizasyon"]
    K2 -.-> K2_1("Gıda")
    K2 -.-> K2_2("Louis Pasteur")
    B --> K3["Gıda işleme"]
    K3 -.-> K3_1("Besin")
    K3 -.-> K3_2("Tahıl")
    B --> K4["Gıda ambalajı"]
    K4 -.-> K4_1("Gıda")
    K4 -.-> K4_2("Ambalaj")
```

---

## 1. Gıda mühendisliği

![Gıda mühendisliği](../../assets/lessons/food_engineering.webp)

Gıda mühendisliği, bilimsel bilgiler ve mühendislik bilgileri yardımıyla gıdaların güvenilir bir şekilde üretimini, hazırlanmasını, işlenmesini, paketlenmesini, dağıtılmasını ve gıdalardan uygun bir şekilde yararlanılmasını sağlayan mühendislik dalıdır. Temel amacı insanların sağlıklı beslenmesidir.

Gıda Bilimleri Dalı: Gıda kimyası, gıda mikrobiyolojisi, gıda kalite kontrolü ve beslenme bilim dalları olarak kendi arasında ayrılır.

Gıda Teknolojileri Bilim Dalı: Gıda mühendisliği temel işlemleri, yağ teknolojisi, meyve-sebze teknolojisi, hububat teknolojisi, süt teknolojisi, et teknolojisi, gıda maddelerinin ambalajlanması, biyoteknoloji, gıda ekonomisi ve endüstrisi işletmeciliği bilim dalları olarak kendi arasında ayrılır.

Gıda mühendisliği bölümlerinin eğitim süresi 4 veya 5 (hazırlık sınıfı olan okullarda) yıldır. Eğitimin ilk yıllarında matematik, fizik, kimya ağırlıklı dersler ile birlikte ekonomi, biyoloji ve temel mühendislik dersleri okutulmakta, eğitim ilerledikçe gıda mühendisliği alanına özgü olan yağ teknolojisi, meyve-sebze teknolojisi, hububat teknolojisi, süt teknolojisi, et teknolojisi, gıda maddelerinin ambalajlanması, duyusal analiz, temel işlemler, moleküler biyoloji, mikrobiyoloji, fizikokimya, organik kimya, akışkanlar mekaniği, kütle aktarımı, ısı aktarımı, mühendislik termodinamiği, gıda katkı maddeleri gibi derslere yoğunlaşılmaktadır. Öğrencilere ayrıca gıda sanayisini tanıması, uygulama bilgileri edinmesi ve beceri kazanması amacıyla endüstride staj yaptırılmaktadır.

### 🔎 Gıda mühendisliği bölümünün bilim dalları

Gıda Bilimleri Dalı: Gıda kimyası, gıda mikrobiyolojisi, gıda kalite kontrolü ve beslenme bilim dalları olarak kendi arasında ayrılır.

Gıda Teknolojileri Bilim Dalı: Gıda mühendisliği temel işlemleri, yağ teknolojisi, meyve-sebze teknolojisi, hububat teknolojisi, süt teknolojisi, et teknolojisi, gıda maddelerinin ambalajlanması, biyoteknoloji, gıda ekonomisi ve endüstrisi işletmeciliği bilim dalları olarak kendi arasında ayrılır.

### 🔎 Belli başlı dersler

Gıda mühendisliği bölümlerinin eğitim süresi 4 veya 5 (hazırlık sınıfı olan okullarda) yıldır. Eğitimin ilk yıllarında matematik, fizik, kimya ağırlıklı dersler ile birlikte ekonomi, biyoloji ve temel mühendislik dersleri okutulmakta, eğitim ilerledikçe gıda mühendisliği alanına özgü olan yağ teknolojisi, meyve-sebze teknolojisi, hububat teknolojisi, süt teknolojisi, et teknolojisi, gıda maddelerinin ambalajlanması, duyusal analiz, temel işlemler, moleküler biyoloji, mikrobiyoloji, fizikokimya, organik kimya, akışkanlar mekaniği, kütle aktarımı, ısı aktarımı, mühendislik termodinamiği, gıda katkı maddeleri gibi derslere yoğunlaşılmaktadır. Öğrencilere ayrıca gıda sanayisini tanıması, uygulama bilgileri edinmesi ve beceri kazanması amacıyla endüstride staj yaptırılmaktadır.

**Maddenin ana başlıkları:** Gıda mühendisliği bölümünün bilim dalları · Belli başlı dersler · Kullanım alanları · Tarihi · Gereken nitelikler · Kazandıkları unvan ve yaptıkları işler

**Komşu kavramlar:**

- [Bilim](https://tr.wikipedia.org/wiki/Bilim) — Bilim veya ilim, nedensellik, merak ve amaç besleyen, olguları ve iddiaları deney, gözlem ve düşünce aracılığıyla sistematik bir şekilde inceleyen entelektüel ve uygulamalı disiplinler bütünüdür.
- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/G%C4%B1da_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: KUKA Roboter GmbH, Bachmann · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Factory_Automation_Robotics_Palettizing_Bread.jpg)*

---

## 2. Pastörizasyon

![Pastörizasyon](../../assets/lessons/pasteurization.webp)

Pastörizasyon, gıda sanayide, besin maddelerini hastalık yapıcı mikroorganizmalardan arındırmak amacıyla uygulanan ısıtma yöntemi. İlk kez 1860'larda Fransız bilim insanı Louis Pasteur tarafından geliştirilen ve onun adıyla anılan bu yöntem, mikroorganizmaların ısı yardımıyla tahrip edilmesi esasına dayanır. İçinde enzim ve bakteri bulunan besleyici özelliği olan maddenin 60 °C'den 100 °C dereceye kadar ısıl işlemle öldürme veya etkisiz hale getirilme işlemidir.

Bakterilerin ölüm eğrisi canlının bulunduğu asitlik yüzdesi ve uygulanan sıcakla orantılıdır ve bazı sebzelerdeki enzimlerin parçalanma başlangıcı olan 60 °C'den 100 °C'ye kadar ısı uygulanarak o besin maddesindeki bozulma enzimi parçalanana ve o besin maddesine özgü bakteri öldürme ya da etkisiz hâle getirilme derecesine kadar ısı uygulanır. Besinin merkezindeki sıcaklık esas alınır. Ürünler besi kuvvetine göre bir yıldan bir haftaya kadar dayanıklık kazanır. Pastörize gıdaların ev buzdolabı şartlarında (5-7 °C) saklanması ve satışa sunulması uygundur. Tazeden daha uzun süre tüketilecek gıdalar pastörize edilerek kullanma süresi uzatılır. Süt 63 °C, turşular 82 °C, domates suyu ise 94 °C'ye kadar ısıtılarak bakterileri etkisiz hale getirilir. Pastörize etme süresinin yarı süresinde madde genellikle suyla soğutularak 40 °C'ye getirilmelidir, yoksa renk, kalite kayıpları olur.

Et ve etsular pastörize edilemez, faydası çok kısa süreli olur. Bu yöntemin yaygın olarak uygulandığı gıdaların başında süt gelir. Ayrıca meyve suları, bira ve şarap gibi içeceklerle bazı katı yiyecekler için de bu yöntem kullanılır. Isıl işlemin 101 ve üstündeki derecelerinde basınç da uygulanması gerekir ve buna sterilizasyon denir.

**Komşu kavramlar:**

- [Gıda](https://tr.wikipedia.org/wiki/G%C4%B1da) — Gıda veya yemek, bir organizmanın besin desteği için tükettiği herhangi bir maddedir.
- [Louis Pasteur](https://tr.wikipedia.org/wiki/Louis_Pasteur) — Louis Pasteur (27 Aralık 1822, Dole, Fransa - 28 Eylül 1895 Saint-Cloud, Fransa), aşılama, mikrobiyal fermantasyon ve kendi adıyla anılan pastörizasyon ilkelerine ilişkin keşifleriyle tanınan Fransız kimyager, eczacı…
- [Bakteri](https://tr.wikipedia.org/wiki/Bakteri) — Bakteri (İngilizce telaffuz: [bækˈtɪəriə] ( dinle); tekil isim: bacterium), tek hücreli mikroorganizma grubudur.
- [Buzdolabı](https://tr.wikipedia.org/wiki/Buzdolab%C4%B1) — Buzdolabı veya dondurucu; yaygın olarak buhar sıkıştırma çevrimine göre çalışan, gıdaların soğuk tutularak uzun zaman muhafaza edilmesini sağlayan beyaz eşya, dondurma ve soğutma makinesidir.
- [Süt](https://tr.wikipedia.org/wiki/S%C3%BCt) — Süt, memelilerin meme bezleri tarafından üretilen beyaz sıvı bir besindir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Past%C3%B6rizasyon) · CC BY-SA 4.0 — Görsel: Chicago Department of Health artist · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Give_The_Bottle-Fed_Baby_a_Chance_For_It%27s_Life_poster.jpg)*

---

## 3. Gıda işleme

![Gıda işleme](../../assets/lessons/food_processing.webp)

Gıda işleme, tarımsal veya hayvani besin hammaddelerinin gıdaya ya da daha evvel tüketilebilir gıda haline getirilmiş maddelerin başka bir gıda maddesine dönüştürülmesidir. Gıda işleme; tahılın öğütülmesinden un yapımına, evde yemek pişirmekten hazır yemek yapmak için kullanılan karmaşık sanayi yöntemlerine kadar gıda işlemesinin pek çok şeklini kapsar. Gıda işlemesiyle hasat edilmiş ekinler ya da kesilmiş hayvansal ürünlerden pazarlanabilir ve görece uzun raf ömrüne sahip yiyecekler yapılır. Hayvan yemi üretiminde de benzer yöntemler uygulanır. Birincil gıda işleme çoğu gıdaları yenilebilir yapmak için gereklidir. İkincil işleme malzemeleri ekmek gibi bilinen gıdalara dönüştürür. Üçüncül gıda işleme, çok şeker ve tuz içerdiği, çok az lifli olduğu, beslenme ihtiyaçları açısından sağlıksız olduğu, beslenmeyi ve obeziteyi artırdığı için eleştirilir.

### 🔎 Sınıflandırma

Birincil gıda işleme, ham buğday taneleri gibi tarımsal ürünleri ya da çiftlik hayvanlarını sonunda yiyeceğe çevirir. Bu grup kurutma, harmanlama, ayıklama, tahıl öğütme, kabuklu yemişler, kasaplık hayvanlardan et gibi antik süreçlerce üretilen malzemelerdir. Ayrıca bu konu etin kesilmesini, dondurulmasını, kemiğin sıyrılmasını, tütsülenmeyi, bitkisel yağların çıkarılmasını ve filtrenmesini, konserve yapımını, gıdanın ışınlanmasını, yumurtanın mumlanmasını ve bunların yanı sıra homojenize ve sütün pastorizasyonu yoluyla gıdanın korunmasını kapsar.

Üretilen gıdalar bu kadar çok yaygın kullanılırken birincil gıda işlemesinde kirlenme ve gıda bozulma problemleri önemli halk sağlığı tehditlerine yol açabilir. Ancak, gıda bozulmazdan önce çoğu işleme şekli iyileştirilmiş gıda güvenliği ve daha uzun raf ömrü sağlar.

### 🔎 Yararları ve Sakıncaları

Gıda işlemenin yararları toksin ortadan kaldırma, koruma, pazarlamanın, dağıtım vazifelerinin kolaylaşması ve artan gıda tutarlılığıdır. Ayrıca, birçok gıdanın yıllık kullanılabilirliğini arttırır, hassas bozulabilir gıdaların uzun mesafelere taşınmasını sağlar, bozulma ve patojenik mikroorganizmaları yok ederek birçok gıda türünü yemeyi güvenli hale getirir. Modern gıda işleme teknikleri olmadan modern süpermarketler ve uzun yolculuklar mümkün olmayacaktır. işlenmiş gıdalar kaynaktan müşteriye uzun mesafeli nakliye için daha uygundur ve erken bozulmaya taze gıdalardan daha az duyarlıdır. İlk piyasaya çıktıklarında, bazı işlenmiş gıdalar yiyecek kıtlıklarını hafifletmeye yardım etti ve kitlelere birçok yeni yiyecek sunabildiğinden, nüfusun genel beslenmesini geliştirdi.

**Maddenin ana başlıkları:** Sınıflandırma · Yararları ve Sakıncaları · Sodyum eklenmesi · Eklenen şekerler · Besin kaybı · Trans yağlar · Diğer olası dezavantajlar · Gıda işleme için performans parametreleri

**Komşu kavramlar:**

- [Besin](https://tr.wikipedia.org/wiki/Besin) — Besin ya da gıda, yaşamı sürdürmek için gereksinim duyulan inorganik ve organik kimyasal maddeleri topluca belirten terim.
- [Tahıl](https://tr.wikipedia.org/wiki/Tah%C4%B1l) — Tahıl ya da hububat genellikle buğdaygillerden hasat edilen ürünlere ve onların tohumlarına verilen addır.
- [Hasat](https://tr.wikipedia.org/wiki/Hasat) — Hasat; bostan, sera ve tarladan ekin toplama işine verilen genel ad. Orak ve tırpan gibi el aletleriyle yapılabilen hasat işleminde makineleşme süreci sonrasında traktör ve biçerdöver gibi araçlar da kullanılmaya…
- [Hayvansal ürün](https://tr.wikipedia.org/wiki/Hayvansal_%C3%BCr%C3%BCn) — Hayvansal ürün, bir hayvanın vücudundan elde edilen herhangi bir malzemedir.
- [Hayvan yemi](https://tr.wikipedia.org/wiki/Hayvan_yemi) — Hayvan yemi, hayvancılık döneminde çiftlik hayvanları ve evcil hayvanlara verilen yemektir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/G%C4%B1da_i%C5%9Fleme) · CC BY-SA 4.0 — Görsel: No machine-readable author provided. MatthiasKabel assumed (based on… · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Production_of_cheese_1.jpg)*

---

## 4. Gıda ambalajı

![Gıda ambalajı](../../assets/lessons/food_packaging.webp)

Gıda ambalajı gıda ve içecek türleri için özel olarak tasarlanmış bir ambalaj sistemidir. Gıda ambalajının temel amacı, gıda ürünlerinin taşınması, korunması ve kullanılmasını sağlamaktır. En yaygın gıda ambalajları paket, torba, kutu, teneke, poşet, çuval, kova, sepet, şişe, kavanoz, tub ve diğerleridir. Gıda ambalajları üretiminde polimer, plastik, plastik film, seramik, porselen, cam, metal, ahşap, kağıt, karton, tekstil, kompozit malzemelergibi malzemeler kullanılır.

**Komşu kavramlar:**

- [Gıda](https://tr.wikipedia.org/wiki/G%C4%B1da) — Gıda veya yemek, bir organizmanın besin desteği için tükettiği herhangi bir maddedir.
- [Ambalaj](https://tr.wikipedia.org/wiki/Ambalaj) — Ambalaj, ürünlerin, tüketiciye ulaştırılması aşamasında, taşınması, korunması, saklanması ve satışa sunulması için kullanılan herhangi bir malzemeden yapılmış ürünlerdir.
- [Paket](https://tr.wikipedia.org/wiki/Paket)
- [Torba](https://tr.wikipedia.org/wiki/Torba) — Torba, küçük malları taşımak için kullanılan çanta.
- [Kutu](https://tr.wikipedia.org/wiki/Kutu) — Kutu; çoğunlukla düz bir tabanı ve kapağı bulunan; genellikle küp veya dikdörtgenler prizması şeklinde üretilmiş kap.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/G%C4%B1da_ambalaj%C4%B1) · CC BY-SA 4.0 — Görsel: Photo by Peggy Greb. · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Testing_MAP_for_carrots.jpg)*

---

## 📝 Çalışma Soruları

1. **Gıda mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Gıda mühendisliği** maddesinin «Gıda mühendisliği bölümünün bilim dalları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Gıda mühendisliği** ile **Bilim** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Pastörizasyon** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Pastörizasyon** ile **Gıda** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Gıda işleme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Gıda işleme** maddesinin «Sınıflandırma» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Gıda işleme** ile **Besin** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Gıda ambalajı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Gıda ambalajı** ile **Gıda** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Gıda mühendisliği**, **Pastörizasyon**, **Gıda işleme**, **Gıda ambalajı** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Gıda Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Gıda Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Gıda Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Gıda Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Gıda Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Gıda Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Gıda Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
