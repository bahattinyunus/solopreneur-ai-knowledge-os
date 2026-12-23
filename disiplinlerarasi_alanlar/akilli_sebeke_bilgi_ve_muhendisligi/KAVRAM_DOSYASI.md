[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Akıllı Şebeke Bilgi ve Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Akıllı şebeke** | Smart grid | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 93.723 |
| 2 | **Akıllı sayaç** | Smart meter | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 8.446 |
| 3 | **Şalt sahası** | Substation | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Elektrik iletim hattı** | Electric power transmission | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 103.264 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Akıllı Şebeke Bilgi ve Mühendisliği"])
    B --> K1["Akıllı şebeke"]
    K1 -.-> K1_1("Akıllı sayaç")
    K1 -.-> K1_2("Elektrik")
    B --> K2["Akıllı sayaç"]
    K2 -.-> K2_1("Elektrik enerjisi")
    K2 -.-> K2_2("Voltaj")
    B --> K3["Şalt sahası"]
    K3 -.-> K3_1("Transformatör")
    K3 -.-> K3_2("Elektrik")
    B --> K4["Elektrik iletim hattı"]
    K4 -.-> K4_1("Electrical energy")
    K4 -.-> K4_2("Power plant")
```

---

## 1. Akıllı şebeke

![Akıllı şebeke](../../assets/lessons/smart_grid.webp)

Akıllı şebekeler, içlerinde çeşitli işlemlerin yürütüldüğü, akıllı sayaçlar ile enerji ölçümlerinin yapıldığı ve yenilenebilir enerji kaynakları ile birlikte diğer verimli enerji kaynaklarının bulunduğu bir çeşit elektrik şebekeleridir. Elektriksel gücü düzenleme, kontrolü ve dağıtımı akıllı şebekelerin önemli özelliklerindendir.

Bununla birlikte, akıllı şebeke teknolojisinin önceliği temel şehir şebeke hizmetinin teknik altyapısının yeniden ele alınıp tasarlanması anlamına gelmektedir.

Alternatif akım ile çalışan elektrik şebekeleri ilk olarak 1886'da Great Barrington, Massachusetts'de kurulmuştur. O sıralarda, şebekede tek yönlü elektrik enerjisi iletimi, dağıtımı ve talebe dayalı kontrol merkezde toplanmıştı.

20. yüzyılda yerel şebekeler zamanla gelişti ve sonunda ekonomik ve güvenilirlik açısından birbirilerine bağlandılar. 1960'lara kadar, gelişmiş ülkelerin elektrik şebekeleri inanılmaz büyüme gösterdi ve pek çok enterkonnekte sistemler ile birbirine bağlandı. Binlerce merkezi üretim istasyonları evsel kullanım ve daha küçük endüstriyel bölgelere yüksek kapasiteli iletim hatları aracılığıyla çeşitli dallara ayrılarak elektriği tedarik etti. 1960'larda şebeke topolojileri güçlü ölçekteki ekonomilerin bir sonucuydu. Halen 1 GW (1000 MW) ile 3 GW arasındaki büyük ölçekli kömür ve gaz yakıtlı ve diğer çeşitli termik santraller maliyet açısından verimli bulunmaktadır.

Elektrik üretim santralleri genelde fosil yakıt rezervlerine yakın konumlandırılmıştır. Bunun yanında, ya madenlere ya petrol kuyularına ya da demir yolu, otoyol, liman gibi stratejik noktalara uzak olmayacak şekilde kurulmuşlardır.

### 🔎 Tarihi

Alternatif akım ile çalışan elektrik şebekeleri ilk olarak 1886'da Great Barrington, Massachusetts'de kurulmuştur. O sıralarda, şebekede tek yönlü elektrik enerjisi iletimi, dağıtımı ve talebe dayalı kontrol merkezde toplanmıştı.

20. yüzyılda yerel şebekeler zamanla gelişti ve sonunda ekonomik ve güvenilirlik açısından birbirilerine bağlandılar. 1960'lara kadar, gelişmiş ülkelerin elektrik şebekeleri inanılmaz büyüme gösterdi ve pek çok enterkonnekte sistemler ile birbirine bağlandı. Binlerce merkezi üretim istasyonları evsel kullanım ve daha küçük endüstriyel bölgelere yüksek kapasiteli iletim hatları aracılığıyla çeşitli dallara ayrılarak elektriği tedarik etti. 1960'larda şebeke topolojileri güçlü ölçekteki ekonomilerin bir sonucuydu. Halen 1 GW (1000 MW) ile 3 GW arasındaki büyük ölçekli kömür ve gaz yakıtlı ve diğer çeşitli termik santraller maliyet açısından verimli bulunmaktadır.

### 🔎 Akıllı şebekelerin özellikleri

Akıllı şebeke, elektrik arzının zorluklarına karşı mevcut ve önerilen yanıtların tamamını temsil eder. Çok çeşitli faktörler nedeniyle evrensel bir tanım üzerinde anlaşma sağlanamamıştır. Bununla birlikte, burada olası bir sınıflandırma verilmiştir.

Akıllı şebekeler, bir teknisyenin veya mühendisin müdahalesi olmaksızın kendi kendini onarmaya izin veren ve hata tespitini geliştirmeye yönelik durum tahmini yaparak teknolojik altyapıdan faydalanması anlamına gelmektedir. Bu, elektriğin doğal felaketler, çeşitli saldırılar ve hasar görebilirliği açısından tedarikinin sağlama alınması anlamına gelmektedir.

**Maddenin ana başlıkları:** Tarihi · Akıllı şebekelerin özellikleri

**Komşu kavramlar:**

- [Akıllı sayaç](https://tr.wikipedia.org/wiki/Ak%C4%B1ll%C4%B1_saya%C3%A7) — Akıllı sayaç elektronik bir cihazdır. Elektrik enerjisi tüketimi, voltaj seviyeleri, akım ve güç faktörü gibi bilgileri kaydeder.
- [Elektrik](https://tr.wikipedia.org/wiki/Elektrik) — Elektrik, elektrik yüküne sahip maddenin varlığı ve hareketiyle ilişkili fiziksel olaylar bütünüdür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ak%C4%B1ll%C4%B1_%C5%9Febeke) · CC BY-SA 4.0 — Görsel: Bartz/Stockmar · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Staying_big_or_getting_smaller.jpg)*

---

## 2. Akıllı sayaç

![Akıllı sayaç](../../assets/lessons/smart_meter.webp)

Akıllı sayaç elektronik bir cihazdır. Elektrik enerjisi tüketimi, voltaj seviyeleri, akım ve güç faktörü gibi bilgileri kaydeder. Akıllı sayaçlar, tüketim davranışının daha net olması için tüketiciye sistem izleme ve müşteri faturalandırması için elektrik tedarikçilerini iletir.

**Komşu kavramlar:**

- [Elektrik enerjisi](https://tr.wikipedia.org/wiki/Elektrik_enerjisi) — Elektrik enerjisi, elektriksel potansiyel enerjiden yeniden türetilen enerjidir.
- [Voltaj](https://tr.wikipedia.org/wiki/Voltaj) — Gerilim ya da voltaj (elektrik potansiyeli farkı) elektronları maruz kaldıkları elektrostatik alan kuvvetine karşı hareket ettiren kuvvettir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ak%C4%B1ll%C4%B1_saya%C3%A7) · CC BY-SA 4.0 — Görsel: EVB Energy Ltd (no mention of the photographer required) · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Intelligenter_zaehler-_Smart_meter.jpg)*

---

## 3. Şalt sahası

![Şalt sahası](../../assets/lessons/electrical_substation.webp)

Şalt sahası, transformatörler kullanılarak gerilimin yükseltildiği veya alçaltıldığı elektrik üretim, iletim ve dağıtım sisteminin bir alt istasyonudur. Genellikle gerilim, üretim santrali yakınında yükseltilir, tüketilecegi yer yakınında düşürülür. Şalt sahaları enterkonnekte sistemin birer parçasıdır.

Şalt sahası modern şebeke sistemi oluşmadan önce de vardı. İlk şalt sahaları, bir generatör odası ve güç istasyonunun bulunduğu bir yapıdaydı.

Şalt sahaları genellikle anahtarlar, koruma ve kontrol araçları ile bir veya daha fazla transformatörden oluşur. Büyük şalt sahasındaki kesiciler herhangi kısa devredeki akımı veya şebekede meydana gelebilecek aşırı akımları kesmek için kullanılır. Daha küçük dağıtım sahalarında otomatik devre kesicisi veya dağıtım devrelerinin korunması için sigortalar kullanılır. Her ne kadar elektrik santrali şalt sahasının yakınında olsa, şalt sahalarında genellikle generatörler bulunmaz. Güç faktörü kondansatörleri ve gerilim regülatörü gibi diğer aygıtlarda şalt sahasında olabilir.

Şalt sahaları çitle çevrilirler veya yeraltına inşa edilebilirler. Çok yüksek binaların içinde birkaç şalt odası olabilir. Trafo merkezleri transformatörlerden gelen sesi azaltmak, hava şartları veya nüfuzdan dolayı oluşabilecek zararlardan korumak için genellikle kentsel yerlerde yapılır.

### 🔎 Şalt sahasının elemanları

Şalt sahaları genellikle anahtarlar, koruma ve kontrol araçları ile bir veya daha fazla transformatörden oluşur. Büyük şalt sahasındaki kesiciler herhangi kısa devredeki akımı veya şebekede meydana gelebilecek aşırı akımları kesmek için kullanılır. Daha küçük dağıtım sahalarında otomatik devre kesicisi veya dağıtım devrelerinin korunması için sigortalar kullanılır. Her ne kadar elektrik santrali şalt sahasının yakınında olsa, şalt sahalarında genellikle generatörler bulunmaz. Güç faktörü kondansatörleri ve gerilim regülatörü gibi diğer aygıtlarda şalt sahasında olabilir.

Şalt sahaları çitle çevrilirler veya yeraltına inşa edilebilirler. Çok yüksek binaların içinde birkaç şalt odası olabilir. Trafo merkezleri transformatörlerden gelen sesi azaltmak, hava şartları veya nüfuzdan dolayı oluşabilecek zararlardan korumak için genellikle kentsel yerlerde yapılır.

**Maddenin ana başlıkları:** Şalt sahasının elemanları

**Komşu kavramlar:**

- [Transformatör](https://tr.wikipedia.org/wiki/Transformat%C3%B6r) — Transformatör ya da kısa adıyla trafo iki veya daha fazla elektrik devresini elektromanyetik indüksiyonla birbirine bağlayan bir elektrik aletidir.
- [Elektrik](https://tr.wikipedia.org/wiki/Elektrik) — Elektrik, elektrik yüküne sahip maddenin varlığı ve hareketiyle ilişkili fiziksel olaylar bütünüdür.
- [Elektrik iletim hattı](https://tr.wikipedia.org/wiki/Elektrik_iletim_hatt%C4%B1) — Elektrik iletim hattı (kısaca EİH), elektrik santralinde kontrollü ve planlı olarak elde edilmiş elektrik enerjisinin, santrallerden dağıtım hatlarına iletilmesini sağlayan hatlardır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C5%9Ealt_sahas%C4%B1) · CC BY-SA 4.0 — Görsel: Allalone89 · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Melbourne_Terminal_Station.JPG)*

---

## 4. Elektrik iletim hattı

![Elektrik iletim hattı](../../assets/lessons/electric_power_transmission.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Electric power transmission is the bulk movement of electrical energy from a generating site, such as a power plant, to an electrical substation. A long conductor used to facilitate such movement is called a transmission line. The interconnected transmission lines form a transmission network. In the power industry, electric power transmission is distinct from the local wiring between high-voltage substations and customers, which is typically referred to as electric power distribution, even though power distribution is semantically a type of power transmission in common parlance. The combined transmission and distribution network is part of electricity delivery, known as the electrical grid.

Transmission lines transmit either alternating current (AC) or direct current (DC). To increase the efficiency of long-distance electric power transmission, the voltage is often increased for transmission, then reduced for local distribution. This is because higher voltages corresponds to lower currents and lower losses caused by such currents. The AC voltage level is often changed with transformers.

A wide area synchronous grid, known as an interconnection in North America, directly connects generators delivering AC power with the same relative frequency to many consumers. North America has four major interconnections: Western, Eastern, Quebec and Texas. One grid connects most of continental Europe.

Historically, transmission and distribution lines were often owned by the same company, but starting in the 1990s, many countries liberalized the regulation of the electricity market in ways that led to separate companies handling transmission and distribution.

### 🔎 Systems

Most North American transmission lines are high-voltage three-phase AC, although single phase AC is sometimes used in railway electrification systems. DC technology is used for greater efficiency over longer distances, typically hundreds of miles. High-voltage direct current (HVDC) technology is also used in submarine power cables (typically longer than 30 miles (50 km)), and in the interchange of power between grids that are not mutually synchronized. HVDC links stabilize power distribution networks where sudden new loads, or blackouts, in one part of a network might otherwise result in synchronization problems and cascading failures.

Electricity is transmitted at high voltages to reduce the energy loss due to resistance that occurs over long distances. Power is usually transmitted through overhead power lines.

### 🔎 History

Commercial electric power was initially transmitted at the same voltage used by lighting and mechanical loads. This restricted the distance between generating plant and loads. In 1882, DC voltage could not easily be increased for long-distance transmission. Different classes of loads (for example, lighting, fixed motors, and traction/railway systems) required different voltages, and so used different generators and circuits.

Thus, generators were sited near their loads, a practice that later became known as distributed generation using large numbers of small generators.

Transmission of alternating current (AC) became possible after Lucien Gaulard and John Dixon Gibbs built what they called the secondary generator, an early transformer provided with 1:1 turn ratio and open magnetic circuit, in 1881.

**Maddenin ana başlıkları:** Systems · History · Bulk transmission · Advantage of high-voltage transmission · Modeling · High-voltage direct current · Capacity · Control

**Komşu kavramlar:**

- [Electrical energy](https://en.wikipedia.org/wiki/Electrical_energy) — Electrical energy is the energy transferred as electric charges move between points with different electric potential, that is, as they move across a potential difference.
- [Power plant](https://en.wikipedia.org/wiki/Power_plant) — A power station, also referred to as a power plant and sometimes generating station or generating plant, is an industrial facility for the generation of electric power.
- [Electrical substation](https://en.wikipedia.org/wiki/Electrical_substation) — A substation is a part of an electrical generation, transmission, and distribution system.
- [Voltage](https://en.wikipedia.org/wiki/Voltage) — Voltage, also known as (electrical) potential difference, electric pressure, or electric tension, is the difference in electric potential between two points.
- [Electric power distribution](https://en.wikipedia.org/wiki/Electric_power_distribution) — Electric power distribution is the final stage in the delivery of electricity.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Electric_power_transmission) · CC BY-SA 4.0 — Görsel: Varistor60 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:500kV_3-Phase_Transmission_Lines.png)*

---

## 📝 Çalışma Soruları

1. **Akıllı şebeke** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Akıllı şebeke** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Akıllı şebeke** ile **Akıllı sayaç** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Akıllı sayaç** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Akıllı sayaç** ile **Elektrik enerjisi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Şalt sahası** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Şalt sahası** maddesinin «Şalt sahasının elemanları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Şalt sahası** ile **Transformatör** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Elektrik iletim hattı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Elektrik iletim hattı** maddesinin «Systems» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Elektrik iletim hattı** ile **Electrical energy** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Akıllı şebeke**, **Akıllı sayaç**, **Şalt sahası**, **Elektrik iletim hattı** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Akıllı Şebeke Bilgi ve Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Akıllı Şebeke Bilgi ve Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Akıllı Şebeke Bilgi ve Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Akıllı Şebeke Bilgi ve Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Akıllı Şebeke Bilgi ve Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Akıllı Şebeke Bilgi ve Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Akıllı Şebeke Bilgi ve Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
