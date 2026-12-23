[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Deniz Bilimleri ve Teknolojisi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Okyanus bilimi** | Oceanography | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 3.724.825 |
| 2 | **Mercan resifi** | Coral reef | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 74.096 |
| 3 | **Araştırma gemisi** | Research vessel | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 24.096 |
| 4 | **Okyanus akıntısı** | Ocean current | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 43.126 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Deniz Bilimleri ve Teknolojisi"])
    B --> K1["Okyanus bilimi"]
    K1 -.-> K1_1("Okyanus")
    K1 -.-> K1_2("Bilim")
    B --> K2["Mercan resifi"]
    K2 -.-> K2_1("Mercan")
    K2 -.-> K2_2("Aragonit")
    B --> K3["Araştırma gemisi"]
    B --> K4["Okyanus akıntısı"]
    K4 -.-> K4_1("Dalga kırılması")
    K4 -.-> K4_2("Rüzgâr")
```

---

## 1. Okyanus bilimi

![Okyanus bilimi](../../assets/lessons/oceanography.webp)

Oseonografya, oşinografi ya da okyanus bilimi; okyanusları ve denizleri inceleyen bilim dalıdır.

Okyanuslar ve onlarla ilişkili ekosistemleri, kimyasal ve fiziksel süreçleri inceler. Deniz kaynaklarının geliştirilmesine, kullanılmasına ve denizlerin doğal özelliklerinin korunmasına katkıda bulunur. Fiziksel ve kimyasal oşinografi, deniz biyolojisi ve balıkçılık, deniz jeolojisi ve deniz jeofiziği gibi alt dallara ayrılır.

Bilim olarak oşinografi oldukça genç bir bilim gibi gözükse de kökeni insanoğlunun doğa hakkında ilk soruları sormaya başladığı güne kadar götürülebilir. Luigi Ferdinando Marsigli'nin de 17. yüzyılda İstanbul'da Venedik elçiliğinde çalışırken İstanbul Boğazı ile ilgili çalışmaları da oseonografyanın ilk örneklerindendir.

Oşinografide geleneksel olarak dört alt çalışma alanı vardır: fiziksel, kimyasal, jeolojik ve biyolojik oşinografi. Zaten doğası gereği disiplinlerarası olan bu bilim, bu dört alanın ötesine de taşmış durumdadır. Uzaktan algılama sistemleri ve moleküler çalışmalar da buna eklenebilir.

**Komşu kavramlar:**

- [Okyanus](https://tr.wikipedia.org/wiki/Okyanus) — Okyanus (Eski Yunanca: Ὠκεανός, trans. Okeanós), bir gezegenin hidrosferinin çoğunu oluşturan bir su kütlesidir.
- [Bilim](https://tr.wikipedia.org/wiki/Bilim) — Bilim veya ilim, nedensellik, merak ve amaç besleyen, olguları ve iddiaları deney, gözlem ve düşünce aracılığıyla sistematik bir şekilde inceleyen entelektüel ve uygulamalı disiplinler bütünüdür.
- [Deniz](https://tr.wikipedia.org/wiki/Deniz) — Deniz, bir okyanus ile bağı olan ve büyük bir alanı kaplayan ve genellikle tuzlu olan su kütlesi.
- [Ekosistem](https://tr.wikipedia.org/wiki/Ekosistem) — Ekosistem, belirli bir kısımda bulunan canlılar ile bunları saran cansız çevrelerinin karşılıklı ilişkileri ile meydana gelen ve süreklilik arz eden ekolojik sistemlerdir.
- [Kimya](https://tr.wikipedia.org/wiki/Kimya) — Kimya, maddelerin yapısını, özelliklerini, birleşimlerini, etkileşimlerini, tepkimelerini araştıran ve uygulayan bilim dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Okyanus_bilimi) · CC BY-SA 4.0 — Görsel: Robert Simmon, NASA. Minor modifications by Robert A. Rohde also… · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Thermohaline_Circulation_2.png)*

---

## 2. Mercan resifi

![Mercan resifi](../../assets/lessons/coral_reef.webp)

Mercan resifleri canlı organizmaların ürettiği aragonit yapılardır. Az miktar besin içeren deniz sularında bulunur. Çoğu resifte, baskın organizmalar kalsiyum karbonattan oluşan bir dış iskelete sahip taş mercanları, kolonyal sölenterlerdir. İskeletsel materyaller, dalga hareketleri ve biyoerozyon ile parçalanıp yığılarak yaşayan mercanlar ve çok çeşitli hayvanlar ve bitkilerden oluşan yaşamı destekleyen kalsiyumlu bir oluşum meydana getirirler.

Bir mercan kayalığı, resif inşa mercanları ile karakterize sualtı ekosistemidir. Resifler, kalsiyum karbonat tarafından bir arada tutulan mercan polip kolonilerinden oluşur. Çoğu mercan kayalığı, polipleri gruplar halinde kümelenmiş taşlı mercanlardan yapılır.

Mercan, deniz anemonları ve denizanası içeren hayvan filesi Cnidaria'daki Anthozoa sınıfına aittir. Deniz anemonlarından farklı olarak, mercanlar, mercanı destekleyen ve koruyan sert karbonat dış iskeletleri salgılar. Çoğu resif ılık, sığ, berrak, güneşli ve tedirgin suda büyür. Mercan resifleri ilk olarak 485 milyon yıl önce, Erken Ordovisiyenin şafağında, Kambriyen'in mikrobiyal ve sünger resiflerinin yerini aldı.

Bazen denizin yağmur ormanları olarak adlandırılan sığ mercan kayalıkları, Dünya'nın en çeşitli ekosistemlerini oluşturur. Dünya okyanus alanının% 0.1'inden daha azını, Fransa'nın yaklaşık yarısını işgal ediyorlar, ancak tüm deniz türlerinin en az% 25'ine ev sağlıyorlar, balık, yumuşakçalar dahil, solucanlar, kabuklular, ekinodermler, süngerler, tunikler ve diğer cnidarians. Mercan kayalıkları, az miktarda besin sağlayan okyanus sularında gelişir.

### 🔎 Formasyon

Çoğu mercan kayalığı, buzulların erimesinin deniz seviyesinin yükselmesine ve kıta sahanlığına su basmasına neden olduğu son buzul döneminden sonra oluşmuştur. Çoğu mercan kayalığı 10.000 yaşından küçüktür. Topluluklar kendilerini kurdukça, resifler yükselerek deniz seviyelerinin yükselmesine neden oldu. Çok yavaş yükselen resifler, yeterli ışık olmadan boğulabilir. Mercan kayalıkları derin denizde kıta sahanlıklarından uzakta, okyanus adaları ve atollerin çevresinde bulunur. Bu adaların çoğu volkanik kökenlidir. Diğerleri plaka hareketlerinin derin okyanus tabanını kaldırdığı tektonik kökene sahiptir.

Mercan Resiflerinin Yapısı ve Dağılımı'nda Charles Darwin, Beagle'ın yolculuğu sırasında tasarladığı bir fikir olan atol resiflerinin oluşumu teorisini ortaya koydu. Okyanusların altındaki Dünya kabuğunun yükselmesi ve çöküşünün atolleri oluşturduğunu teorize etti.

### 🔎 Tipleri

Darwin'in üç klasik resif oluşumunu tanımlamasından bu yana - volkanik bir ada çevresindeki saçaklı resif, daha sonra bir bariyer resifi ve ardından bir Mercan adası - bilim adamları daha fazla resif türü belirlediler. Bazı kaynaklar sadece üçünü bulurken, Thomas ve Goudie dört "başlıca büyük ölçekli mercan kayalığı türü" - saçaklı resif, bariyer resifi, atol ve masa resifi listelerken Spalding ve diğerleri beş "ana tip" - saçaklı resif, bariyer resifi, atol, platform resifi ve yama resifi listelediler.

Kıyı resifi olarak da adlandırılan bir saçak resifi doğrudan bir kıyıya bağlıdır veya araya giren dar, sığ bir kanal veya lagün ile sınırlar. En yaygın resif türüdür. Saçak resifleri sahilleri takip eder ve kilometrelerce uzayabilir. [Genellikle 100 metreden daha azdı. Saçak resifleri başlangıçta düşük su seviyesinde sahilde oluşur ve büyüdükçe denize doğru genişler.

**Maddenin ana başlıkları:** Formasyon · Tipleri · Bölgeler · Mekanlar · Mercan

**Komşu kavramlar:**

- [Mercan](https://tr.wikipedia.org/wiki/Mercan) — Mercanlar (Anthozoa), omurgasız hayvanların Knidliler şubesinin denizlerde yaşayan bir sınıfıdır.
- [Aragonit](https://tr.wikipedia.org/wiki/Aragonit) — Aragonit (CaCO₃), kalsiyum karbonatın en yaygın üç kristal formundan biri olan bir karbonat mineralidir.
- [Kalsiyum karbonat](https://tr.wikipedia.org/wiki/Kalsiyum_karbonat) — Kalsiyum karbonat, halk arasında kireç taşı olarak bilinen bir tür kimyasal bileşiktir.
- [Dış iskelet](https://tr.wikipedia.org/wiki/D%C4%B1%C5%9F_iskelet) — Dış iskelet, omurgasız hayvanlardan eklembacaklılar ve yumuşakçalarda görülen iskelet türü.
- [Sölenter](https://tr.wikipedia.org/wiki/S%C3%B6lenter) — Knidliler, Sölenterler veya Haşlamlılar (Cnidaria /nɪˈdɛəriə, naɪ-/), hem tatlı su hem de deniz ortamlarında bulunan 11.000'den fazla tür içeren Animalia krallığı altındaki bir filumdur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Mercan_resifi) · CC BY-SA 4.0 — Görsel: Richard Ling wikipedia@rling.com · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Blue_Linckia_Starfish.JPG)*

---

## 3. Araştırma gemisi

![Araştırma gemisi](../../assets/lessons/research_vessel.webp)

Araştırma gemisi, denizde araştırma yapmak için özel olarak dizayn edilmiş ve donatılmış gemi türüdür. Araştırma gemileri, bilimsel araştırmalar, balıkçılık araştırmaları, petrol - gaz araştırmaları, deprem araştırmaları gibi çeşitli görevler yapabilir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ara%C5%9Ft%C4%B1rma_gemisi) · CC BY-SA 4.0 — Görsel: NASA · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Deployment_of_oceanographic_research_vessels.png)*

---

## 4. Okyanus akıntısı

![Okyanus akıntısı](../../assets/lessons/ocean_current.webp)

Okyanus akıntısı, dalga kırılması, rüzgâr, Coriolis etkisi, gelgitler, sıcaklık ve tuzluluk farklılıkları gibi ortalama akışa etki eden kuvvetlerin yönlendirdiği deniz suyu hareketidir. Derinlik konturları, kıyı şeridi konfigürasyonları ve diğer akımlarla olan etkileşimler bir akımın yönünü ve gücünü etkilemektedir. Bu nedenle, okyanus akıntıları öncelikle yatay su hareketleridir.

**Komşu kavramlar:**

- [Dalga kırılması](https://tr.wikipedia.org/wiki/Dalga_k%C4%B1r%C4%B1lmas%C4%B1) — Dalgaların derinlikleri farklı bir ortamdan diğerine geçerken doğrultu değiştirmesine kırılma denir.
- [Rüzgâr](https://tr.wikipedia.org/wiki/R%C3%BCzg%C3%A2r) — Rüzgâr ya da yel, hava veya diğer gazların gezegen yüzeyine göre doğal hareketidir.
- [Coriolis etkisi](https://tr.wikipedia.org/wiki/Coriolis_etkisi) — Coriolis kuvveti, dönen bir platformun merkezinden karşı tarafına yürümeye çalışan biri tarafından anlaşılabilir.
- [Gelgit](https://tr.wikipedia.org/wiki/Gelgit) — Gelgit veya med cezir, bir gök cisminin başka bir gök cismine uyguladığı kütleçekimi nedeniyle her iki cisimde meydana gelen şekil bozulmaları.
- [Sıcaklık](https://tr.wikipedia.org/wiki/S%C4%B1cakl%C4%B1k) — Sıcaklık ya da suhunet, bir cismin sıcaklığının ya da soğukluğunun bir ölçüsüdür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Okyanus_ak%C4%B1nt%C4%B1s%C4%B1) · CC BY-SA 4.0 — Görsel: Dr. Michael Pidwirny (see http://www.physicalgeography.net) · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Corrientes-oceanicas.png)*

---

## 📝 Çalışma Soruları

1. **Okyanus bilimi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Okyanus bilimi** ile **Okyanus** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Mercan resifi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Mercan resifi** maddesinin «Formasyon» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Mercan resifi** ile **Mercan** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Araştırma gemisi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Okyanus akıntısı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Okyanus akıntısı** ile **Dalga kırılması** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Okyanus bilimi**, **Mercan resifi**, **Araştırma gemisi**, **Okyanus akıntısı** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Deniz Bilimleri ve Teknolojisi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Deniz Bilimleri ve Teknolojisi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Deniz Bilimleri ve Teknolojisi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Deniz Bilimleri ve Teknolojisi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Deniz Bilimleri ve Teknolojisi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Deniz Bilimleri ve Teknolojisi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Deniz Bilimleri ve Teknolojisi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
