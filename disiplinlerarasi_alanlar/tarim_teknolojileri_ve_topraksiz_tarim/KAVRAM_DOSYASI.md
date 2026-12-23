[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Tarım Teknolojileri ve Topraksız Tarım — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Hidroponik** | Hydroponics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 17.292 |
| 2 | **Dikey tarım** | Vertical farming | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Aeroponik** | Aeroponics | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Tarımsal drone** | Agricultural drone | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Tarım Teknolojileri ve Topraksız Tarım"])
    B --> K1["Hidroponik"]
    K1 -.-> K1_1("Besin")
    K1 -.-> K1_2("Bitki")
    B --> K2["Dikey tarım"]
    K2 -.-> K2_1("Controlled-environment agriculture")
    K2 -.-> K2_2("Hydroponics")
    B --> K3["Aeroponik"]
    K3 -.-> K3_1("Plants")
    K3 -.-> K3_2("Air")
    B --> K4["Tarımsal drone"]
    K4 -.-> K4_1("Sensör")
    K4 -.-> K4_2("Haşere")
```

---

## 1. Hidroponik

![Hidroponik](../../assets/lessons/hydroponics.webp)

Hidroponik, toprak kullanmadan su içinde mineral besin çözümleri kullanarak bitki yetiştirme yöntemidir. Hidrokültürün bir alt kümesidir. Kara bitkileri mineral besin solüsyonunda veya perlit, çakıl, mineral yünü, genişletilmiş kil ve hindistan cevizi kabuğu gibi nötr bir ortamda kendi kökleri ile yetiştirilebilir.

Toprağa ihtiyaç duymadığı için toprağı verimsiz olan yerlerde de tarım yapılabilir.

Bitkilerin beslenme seviyeleri kontrol edilebilir böylece daha nitelikli deneyler yapılabilir.

Hidroponik sistemlerde kullanılan besinler balık dışkısı, ördek gübresi, kimyasal gübreler ya da yapay besin çözeltileri gibi çok farklı kaynaklardan gelebilir.

Hidroponik olarak asal ortamda yetiştirilen bitkiler, domates, biber, hıyar, marul, haşhaş ve Arabidopsis thaliana gibi model bitkileri kapsar.

Hidroponik az su kullanılarak tarım gibi iyi yanının yanında pek çok avantaj sağlar. 1 kg domates yetiştirmek için yaygın çiftçilik yöntemlerinde 400 litre su kullanmak gerekir; hidroponik kullanarak 70 litre ve aeroponik kullanarak sadece 20 litre su yeterlidir. Üretime gerek duyulan su eksikliği yüzünden yeterli su olmayan ortamlarda böylece gıda maddesi yetiştirilir.

Her ortam için başlıca iki çeşit vardır: alttan sulama ve üstten sulama. Çoğu hidroponik uygulamalarda plastik kaplar kullanılır ama beton, cam, metal ve ağaç gibi katı malzemeler de kullanılmaktadır. Kaplar, besin çözeltisinde yosun ve mantar büyümesini önlemek için ışığı geçirmemelidir. Bunun için bitki köklerini kapatacak şekilde kokopit, perlit, kaolin kili, pomza taşı gibi materyallerle doldurulabilir.

### 🔎 Avantajları

Toprağa ihtiyaç duymadığı için toprağı verimsiz olan yerlerde de tarım yapılabilir.

Bitkilerin beslenme seviyeleri kontrol edilebilir böylece daha nitelikli deneyler yapılabilir.

Hidroponik sistemlerde kullanılan besinler balık dışkısı, ördek gübresi, kimyasal gübreler ya da yapay besin çözeltileri gibi çok farklı kaynaklardan gelebilir.

Hidroponik olarak asal ortamda yetiştirilen bitkiler, domates, biber, hıyar, marul, haşhaş ve Arabidopsis thaliana gibi model bitkileri kapsar.

Hidroponik az su kullanılarak tarım gibi iyi yanının yanında pek çok avantaj sağlar. 1 kg domates yetiştirmek için yaygın çiftçilik yöntemlerinde 400 litre su kullanmak gerekir; hidroponik kullanarak 70 litre ve aeroponik kullanarak sadece 20 litre su yeterlidir. Üretime gerek duyulan su eksikliği yüzünden yeterli su olmayan ortamlarda böylece gıda maddesi yetiştirilir.

### 🔎 Teknikler

Her ortam için başlıca iki çeşit vardır: alttan sulama ve üstten sulama. Çoğu hidroponik uygulamalarda plastik kaplar kullanılır ama beton, cam, metal ve ağaç gibi katı malzemeler de kullanılmaktadır. Kaplar, besin çözeltisinde yosun ve mantar büyümesini önlemek için ışığı geçirmemelidir. Bunun için bitki köklerini kapatacak şekilde kokopit, perlit, kaolin kili, pomza taşı gibi materyallerle doldurulabilir.

Statik çözelti kültüründe bitkiler cam kavanoz, kap, kova, küvet veya tank gibi besin çözeltisi konulan çeşitli kaplarda yetiştirilir. Çözelti genellikle hafifçe havalandırılır ancak havalandırılmamış da olabilir. Havalandırılmamışsa yeterli oksijeni elde etmek için çözeltinin üzerinde yeterli kök olacak kadar çözelti seviyesi az tutulur.

Tek bir rezervuar, tek bir bitkiye veya çeşitli bitkilere ayrılabilir. Rezervuar büyüklüğü bitki büyüklüğü arttıkça arttırılır.

**Maddenin ana başlıkları:** Avantajları [kaynak belirtilmeli] · Teknikler · Aeroponik

**Komşu kavramlar:**

- [Besin](https://tr.wikipedia.org/wiki/Besin) — Besin ya da gıda, yaşamı sürdürmek için gereksinim duyulan inorganik ve organik kimyasal maddeleri topluca belirten terim.
- [Bitki](https://tr.wikipedia.org/wiki/Bitki) — Bitkiler, ağırlıklı olarak fotosentetik ökaryot canlılardır.
- [Hidrokültür](https://tr.wikipedia.org/wiki/Hidrok%C3%BClt%C3%BCr) — Hidrokültür, bir su ortamıdır. Bitki besin maddeleri su ile dağıtılır. "Hidro" kelimesi adını ὕδωρ (hudōr) anlamındaki su kelimesinden alır.
- [Perlit](https://tr.wikipedia.org/wiki/Perlit) — Perlit, petrografide soğumaya bağlı olarak meydana gelen uzamanın, gözle veya mikroskopla görülebilecek konsantrik yapı ya da kırılmasının meydana getirdiği özel bir volkanik camsı kayaç türünü ifade eder.
- [Çakıl](https://tr.wikipedia.org/wiki/%C3%87ak%C4%B1l) — Çakıl taşı ya da çakıl, deniz kıyılarında ve derelerde suyun aşındırması sonucu sivrilikleri kaybolmuş, yuvarlak biçimindeki ufak bir taş türüdür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Hidroponik) · CC BY-SA 4.0 — Görsel: NASA · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hydroponic_onions,_NASA_--_17_June_2004.jpg)*

---

## 2. Dikey tarım

![Dikey tarım](../../assets/lessons/vertical_farming.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Vertical farming is the practice of growing crops in vertically and horizontally stacked layers. It often incorporates controlled-environment agriculture, which aims to optimize plant growth, and soilless farming techniques such as hydroponics, aquaponics, and aeroponics. Some common choices of structures to house vertical farming systems include buildings, shipping containers, underground tunnels, and abandoned mine shafts.

The modern concept of vertical farming was proposed in 1999 by Dickson Despommier, professor of Public and Environmental Health at Columbia University. Despommier and his students came up with a design for a skyscraper farm that could feed 50,000 people. Although the design has not yet been built, it successfully popularized the idea of vertical farming. Current applications of vertical farming coupled with other state-of-the-art technologies, such as specialized LED lights, have resulted in over 10 times the crop yield as would be received through traditional farming methods.

The main advantage of utilizing vertical farming technologies is the increased crop yield that comes with a smaller unit area of land requirement. The increased ability to cultivate a larger variety of crops at once because crops do not share the same plots of land while growing is another sought-after advantage. Additionally, crops are resistant to weather disruptions because of their placement indoors, meaning fewer crops lost to extreme or unexpected weather occurrences. Lastly, because of its limited land usage, vertical farming is less disruptive to the native plants and animals, leading to further conservation of the local flora and fauna.

### 🔎 Types

The term "vertical farming" was coined by Gilbert Ellis Bailey in 1915 in his book Vertical Farming. His use of the term differs from the current meaning—he wrote about farming with a special interest in soil origin, its nutrient content and the view of plant life as "vertical" life forms, specifically relating to their underground root structures. Modern usage of the term "vertical farming" usually refers to growing plants in layers, whether in a multistorey skyscraper, used warehouse, or shipping container.

Mixed-use skyscrapers were proposed and built by architect Ken Yeang. Yeang proposes that instead of hermetically sealed mass-produced agriculture, plant life should be cultivated within open air, mixed-use skyscrapers for climate control and consumption.

### 🔎 Technology

Lighting can be natural or via LEDs. As of 2018 commercial LEDs were about 28% efficient, which keeps the cost of produce high and prevents vertical farms from competing in regions where cheap vegetables are abundant. Energy costs can be reduced because full-spectrum white light is not required. Instead, red and blue or purple light can be generated with less electricity.

Recent advancements in high-efficiency light-emitting diodes (LEDs) and spectral tuning have reduced energy consumption in commercial vertical farms.

By tailoring light wavelengths specifically to chlorophyll absorption peaks—primarily red and blue spectra—indoor growers can accelerate crop growth cycles while cutting electricity usage compared to early fluorescent systems.

**Maddenin ana başlıkları:** Types · Technology · History · Advantages · Problems · Technologies and devices · Vertical farming around the world

**Komşu kavramlar:**

- [Controlled-environment agriculture](https://en.wikipedia.org/wiki/Controlled-environment_agriculture) — Controlled-environment agriculture (CEA)—which includes indoor agriculture (IA) and vertical farming— consists of crop production systems in greenhouses or other structures that use horticulture and engineering…
- [Hydroponics](https://en.wikipedia.org/wiki/Hydroponics) — Hydroponics is a type of horticulture and a subset of hydroculture which involves growing plants, usually crops or medicinal plants, without soil, by using water-based mineral nutrient solutions in an artificial…
- [Aquaponics](https://en.wikipedia.org/wiki/Aquaponics) — Aquaponics is a food production system that couples aquaculture (raising aquatic animals such as fish, crayfish, snails or prawns in tanks) with hydroponics (cultivating plants in water) whereby the nutrient-rich…
- [Aeroponics](https://en.wikipedia.org/wiki/Aeroponics) — Aeroponics is the process of cultivating plants in an air or mist environment, eliminating the need for soil or an aggregate medium.
- [Shipping container](https://en.wikipedia.org/wiki/Shipping_container) — A shipping container is a container with strength suitable to withstand shipment, storage, and handling.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Vertical_farming) · CC BY-SA 4.0 — Görsel: Valcenteu · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:VertiCrop.jpg)*

---

## 3. Aeroponik

![Aeroponik](../../assets/lessons/aeroponics.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Aeroponics is the process of cultivating plants in an air or mist environment, eliminating the need for soil or an aggregate medium. The term "aeroponic" originates from the ancient Greek: aer (air) and ponos (labor, hardship, or toil). It falls under the category of hydroponics, as water is employed in aeroponics to deliver nutrients to the plants.

The fundamental principle of aeroponic growing entails suspending plants in a closed or semi-closed environment whilst spraying their dangling roots and lower stems with a nutrient-rich water solution in an atomized or sprayed form. The upper portion of the plant, including the leaves and crown, referred to as the canopy, extends above. The plant support structure keeps the roots separated. To minimize labor and expenses, closed-cell foam is often compressed around the lower stem and inserted into an opening in the aeroponic chamber. In the case of larger plants, trellising is employed to support the weight of the vegetation and fruits.

The goal is to maintain an environment free from pests and diseases, allowing the plants to thrive and grow faster than those cultivated in a growing medium. However, since most aeroponic environments are not completely sealed off from the outside, pests and diseases can still pose a threat. Controlled environments facilitate the advancement of plant development, health, growth, flowering, and fruiting for various plant species and cultivars.

Due to the sensitivity of root systems, aeroponics is often combined with conventional hydroponics. This serves as a backup nutrition and water supply in case of any failure in the aeroponic system, acting as an emergency "crop saver."

### 🔎 Methods

The fundamental principle of aeroponic growing entails suspending plants in a closed or semi-closed environment whilst spraying their dangling roots and lower stems with a nutrient-rich water solution in an atomized or sprayed form. The upper portion of the plant, including the leaves and crown, referred to as the canopy, extends above. The plant support structure keeps the roots separated. To minimize labor and expenses, closed-cell foam is often compressed around the lower stem and inserted into an opening in the aeroponic chamber. In the case of larger plants, trellising is employed to support the weight of the vegetation and fruits.

The goal is to maintain an environment free from pests and diseases, allowing the plants to thrive and grow faster than those cultivated in a growing medium.

### 🔎 Benefits and drawbacks

Air cultures maximize air exposure to facilitate optimal plant growth. The materials and devices that hold and support aeroponically grown plants must be completely free from disease or pathogens. A vital characteristic of a genuine aeroponic culture and apparatus is minimal plant support features. This design allows maximum airflow around the plant by minimizing contact between the plant and the support structure. In long-term aeroponic cultivation, it is crucial to ensure that the root systems are unconstrained, allowing unrestricted growth, root expansion, unhindered access to pure water, adequate air exchange, and disease-free conditions.

**Maddenin ana başlıkları:** Methods · Benefits and drawbacks · Terminology · Types of aeroponics · History · Aeroponics in space · Benefits of aeroponics for earth and space · 21st century aeroponics

**Komşu kavramlar:**

- [Plants](https://en.wikipedia.org/wiki/Plants) — Plants are the eukaryotic organisms that constitute the kingdom Plantae (/'plænteɪ/). They are predominantly photosynthetic or came from photosynthetic ancestors, meaning that they obtain their energy from sunlight by…
- [Air](https://en.wikipedia.org/wiki/Air) — The atmosphere of Earth consists of a multi-layered gas mixture (commonly referred to as air) surrounding the Earth's planetary surface, which is retained by gravity.
- [Mist](https://en.wikipedia.org/wiki/Mist) — Mist is a natural phenomenon caused by small droplets of water aerosols suspended in the cold air, usually by condensation.
- [Soil](https://en.wikipedia.org/wiki/Soil) — Soil, also commonly referred to as earth, is a mixture of organic matter, minerals, gases, water and organisms that together form the substrate that support the life of plants, macrofungi and various other soil…
- [Hydroponics](https://en.wikipedia.org/wiki/Hydroponics) — Hydroponics is a type of horticulture and a subset of hydroculture which involves growing plants, usually crops or medicinal plants, without soil, by using water-based mineral nutrient solutions in an artificial…

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Aeroponics) · CC BY-SA 4.0 — Görsel: https://www.flickr.com/people/69061470@N05 · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Flickr_-_Government_Press_Office_(GPO)_-_Aeroponics_at_the_Satariya_Settlement.jpg)*

---

## 4. Tarımsal drone

![Tarımsal drone](../../assets/lessons/agricultural_drone.webp)

Bir tarımsal drone, tarım operasyonlarını optimize etmeye, mahsul üretimini artırmaya ve mahsul büyümesini izlemeye yardımcı olmak için kullanılan insansız bir hava aracıdır. Sensörler ve dijital görüntüleme yetenekleri, çiftçilere tarlalarının daha zengin bir resmini sunabilmektedir. Bir tarım drone'u kullanmak ve ondan bilgi toplamak, mahsul verimini ve çiftlik verimliliğini arttırmada faydalı olabilmektedir. Bir drone tarafından sağlanan havadan görünüm, sulama sorunları, toprak çeşitliliği ve haşere, mantar istilası gibi birçok sorunu ortaya çıkarabilir, görüntüleyebilmektedir. Multispektral görüntüler, yakın kızılötesi bir görünümün yanı sıra görsel bir spektrum görünümünü de gösterir. Kombinasyon, çiftçiye sağlıklı ve sağlıksız bitkiler arasındaki farkları göstermektedir. Bu fark her zaman insan gözüyle açıkça görülememektedir. Bu nedenle, bu görüşler mahsulün büyümesini ve üretimini değerlendirmede yardımcı olabilmektedir. Ekinler, herhangi bir zamanda tarımsal dronlar kullanılarak incelenebilir ve bu da sorunların hızlı bir şekilde tanımlanmasına olanak tanır.

### 🔎 Yasallık

Dronlar tarımda kullanılmaya başladığında, Federal Havacılık İdaresi (FAA) çiftçileri tarlalarını izlemek için bu yeni teknolojiyi kullanmaya teşvik etmiştir. Bununla birlikte, tarımsal insansız hava araçlarının beklenmedik patlamasıyla, FAA, yeni kurallar ve düzenlemeler bekleyen bu tür teşvikleri hızla geri çekmiştir. Dronların ekin silicilere çarpması gibi olaylarla birlikte, FAA ve AFBF (Amerikan Çiftlik Bürosu Federasyonu), bu tür drone'ların güvenli ve verimli bir şekilde faydalı kullanımına izin verecek düzenlemeler üzerinde anlaşmaya varmak için görüşmelere başlamıştır.

2016 yılında FAA, ticari drone operasyonları için kurallar yayınlamıştır. Bu kurallar, ticari drone operatörlerinin bir bilgi sınavını geçmelerini, uçaklarını kaydettirmelerini ve yayınlanan kısıtlamalara uygun olarak uçmalarını gerektirmektedir.

### 🔎 Güvenlik ve etik

Tarımsal insansız hava araçlarının kullanımının etik ve sosyal sonuçları vardır. Avantajlardan biri, pestisitlerin kullanımını uygun şekilde izleyebilmeleri ve kontrol edebilmeleridir. Bu, pestisitlerin çevresel etkisini en aza indirmeye izin vermektedir. Bununla birlikte, dronlar, 400 fit (120 m) altındaki irtifalarda (yüksekliklerde) başka bir kişinin mülkü üzerinde uçmak için izin gerektirmemektedir. Potansiyel gizlilik ihlali, dronlara karşı bazı muhalefetlere neden olduğu için ortaya çıkan endişe mikrofon ve kamera bağlanması olabilir diye alternatif sunmuştur.

Diğer şirketler, rekabetlerini ve mahsullerinin, tarımsal verimlerinin durumunu araştırmak için insansız hava araçlarını düzensiz alanlarda uçurmaya başlayabilmektedirler.

**Maddenin ana başlıkları:** Yasallık · Güvenlik ve etik · Gelecekteki kullanım · Tanınmış dronlar

**Komşu kavramlar:**

- [Sensör](https://tr.wikipedia.org/wiki/Sens%C3%B6r) — Sensör,, fiziksel bir olayı tespit etmek amacıyla bir çıkış sinyali üreten cihazdır.
- [Haşere](https://tr.wikipedia.org/wiki/Ha%C5%9Fere) — Haşere, insanlara veya insan faaliyetlerine zarar veren herhangi bir canlıdır.
- [Kızılötesi](https://tr.wikipedia.org/wiki/K%C4%B1z%C4%B1l%C3%B6tesi) — Kızılötesi (IR; bazen kızılötesi ışın olarak da adlandırılır), görünür ışıktan daha uzun ancak mikrodalgalardan daha kısa dalga boylarına sahip elektromanyetik radyasyondur (EMR). Kızılötesi spektral bant, kırmızı…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Tar%C4%B1msal_drone) · CC BY-SA 4.0 — Görsel: Wikideas1 · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Drone_crop_fertilizer.jpg)*

---

## 📝 Çalışma Soruları

1. **Hidroponik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Hidroponik** maddesinin «Avantajları [kaynak belirtilmeli]» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Hidroponik** ile **Besin** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Dikey tarım** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Dikey tarım** maddesinin «Types» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Dikey tarım** ile **Controlled-environment agriculture** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Aeroponik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Aeroponik** maddesinin «Methods» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Aeroponik** ile **Plants** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Tarımsal drone** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Tarımsal drone** maddesinin «Yasallık» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Tarımsal drone** ile **Sensör** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Hidroponik**, **Dikey tarım**, **Aeroponik**, **Tarımsal drone** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Tarım Teknolojileri ve Topraksız Tarım Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Tarım Teknolojileri ve Topraksız Tarım: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Tarım Teknolojileri ve Topraksız Tarım: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Tarım Teknolojileri ve Topraksız Tarım: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Tarım Teknolojileri ve Topraksız Tarım: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Tarım Teknolojileri ve Topraksız Tarım: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Tarım Teknolojileri ve Topraksız Tarım: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
