[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Enerji Yönetimi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Energy management** | Energy management | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 81.439 |
| 2 | **Elektrik şebekesi** | Electrical grid | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Akıllı sayaç** | Smart meter | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 8.446 |
| 4 | **Elektrik santrali** | Power station | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 106.107 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Enerji Yönetimi"])
    B --> K1["Energy management"]
    K1 -.-> K1_1("Energy production")
    K1 -.-> K1_2("Energy consumption")
    B --> K2["Elektrik şebekesi"]
    B --> K3["Akıllı sayaç"]
    K3 -.-> K3_1("Elektrik enerjisi")
    K3 -.-> K3_2("Voltaj")
    B --> K4["Elektrik santrali"]
    K4 -.-> K4_1("Elektrik")
    K4 -.-> K4_2("Santral")
```

---

## 1. Energy management

![Energy management](../../assets/lessons/energy_management.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Energy management includes planning and operation of energy production and energy consumption units as well as energy distribution and storage. Energy management is performed via energy management systems (EMS), which are designed with hardware and software components to implement the tasks. Energy management can be classified into building energy management, grid-scale energy management (including grid energy storage), and marine energy management.

Energy management objectives are resource conservation, climate protection and cost savings, while the users have permanent access to the energy they need. It is connected closely to environmental management, production management, logistics and other established business functions. The VDI-Guideline 4602 released a definition which includes the economic dimension: "Energy management is the proactive, organized and systematic coordination of procurement, conversion, distribution and use of energy to meet the requirements, taking into account environmental and economic objectives". It is a systematic endeavor to optimize energy efficiency for specific political, economic, and environmental objectives through engineering and management techniques.

The framework most widely used to structure such a system is ISO 50001, an international standard published by the International Organization for Standardization. ISO 50001 specifies requirements for establishing, implementing, maintaining, and improving an energy management system, providing organizations a systematic approach to achieve continual improvement in energy performance, energy efficiency, and energy use.

### 🔎 Energy efficiency

One of the initial steps for an effective energy cost control program is the base line energy assessment, which examines the pattern of existing energy usage by the government or any sub-entity of the government or private organization. This program will set the reference point for improvements in energy efficiency. Energy efficiency can improve the existing energy usage and benchmarking of every individual section such as area, sub-area, and the industry.

### 🔎 Organizational integration

It is important to integrate the energy management in the organizational structure, so that the energy management can be implemented. Responsibilities and the interaction of the decision makers should be regularized. The delegation of functions and competencies extend from the top management to the executive worker. Furthermore, a comprehensive coordination can ensure the fulfillment of the tasks. This kind of organizational integration is one of the core requirements of ISO 50001, which requires top management to demonstrate leadership and commitment to the energy management system, for example by defining an energy policy, assigning roles and responsibilities, and ensuring that necessary resources are made available.

**Maddenin ana başlıkları:** Energy efficiency · Organizational integration · Energy management in operational functions · Energy strategies

**Komşu kavramlar:**

- [Energy production](https://en.wikipedia.org/wiki/Energy_production) — Energy development is the field of activities focused on obtaining sources of energy from natural resources.
- [Energy consumption](https://en.wikipedia.org/wiki/Energy_consumption) — Energy consumption is the amount of energy used.
- [Energy distribution](https://en.wikipedia.org/wiki/Energy_distribution) — Electric power distribution is the final stage in the delivery of electricity.
- [Grid energy storage](https://en.wikipedia.org/wiki/Grid_energy_storage) — Grid energy storage, also known as large-scale energy storage, is a set of technologies connected to the electrical power grid that store energy for later use.
- [Energy storage](https://en.wikipedia.org/wiki/Energy_storage) — Energy storage is the capture of energy produced at one time for use at a later time to reduce imbalances between energy demand and energy production.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Energy_management) · CC BY-SA 4.0 — Görsel: Jonfranconia · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:HEMS_-_Home_Energy_Management_System.png)*

---

## 2. Elektrik şebekesi

![Elektrik şebekesi](../../assets/lessons/electrical_grid.webp)

Elektrik şebekesi üretilen elektrik enerjisini kullanıcılara iletmek için oluşturulmuş bileşik bir ağdır. Elektrik gücü üreten enerji santralları, üretim kaynaklarından talep merkezlerine enerji aktaran iletim (nakil) hatları ve kullanıcılara bağlantı sağlayan bileşik dağıtım hatlarından oluşur.

Enerji santralları yakıt kaynaklarına erişim olan yerlerde, baraj bölgelerinde ya da yenilenebilir enerji kaynaklarına yakın olan bölgelerde ve de çoğunlukla yerleşim alanlarından uzakta konumlanmıştır. Ekonomik ölçekli olması için genellikle oldukça büyük boyutlarda inşa edilirler. Üretilen elektrik enerjisi, gerilimi yükseltilerek iletim şebekesine aktarılır.

İletim şebekesi elektrik enerjisini uzak mesafelere, zaman zaman bir ülkenin sınırları haricinde de olabilen dağıtım merkezlerine aktarır. Bu dağıtım merkezleri genellikle yerel dağıtım ağını işleten kuruluşlardır.

İkincil(indirici) merkeze ulaşan elektrik enerjisi, iletim hattı gerilim seviyelerinden dağıtım gerilimi seviyesine indirilir. İndirici merkez çıkışında elektrik enerjisi dağıtım şebekesine aktarılır. Son olarak da servis merkezine ulaşan elektrik enerjisi dağıtım gerilimi seviyesinden gereksinim duyulan servis gerilim(ler)ine indirilir.

### 🔎 Şebeke

Şebeke terimi genel olarak bütünleşik bir ağ anlamında kullanılır ve belirli bir fiziksel nitelik ya da ölçeği ifade etmez. Tüm bir kıtanın elektrik ağını ifade edebileceği gibi bir sistem operatörüne ait iletim ağını ya da yerel bir dağıtım ağını da ifade edebilir.

### 🔎 Tarihçe

Sanayi Devrimi ile birlikte öncelikle birbirinden tecrit edilmiş ve belirli bir coğrafi alanı kapsayacak şekilde kurulan elektrik şebekeleri, zaman içinde genişleyerek pek çok alanı kapsayan bütünleşik ağlara dönüşmüştür. Önceleri tüm enerji üretimi talep merkezleri yakınında yapılmaktaydı. 19. yüzyıl başlarında elektrik enerjisi, buhar, hidrolik güç, ısı enerjisi, ışık ve en önemlisi doğalgaz ile rekabet edebilecek yenilikçi bir buluş haline gelmişti. Bu dönemde doğal gazın üretim ve dağıtımı çağdaş enerji endüstrisinin başlıca unsuruydu. Gaz üretimi öncelikle kullanıcının mülkiyetinde olarak başlamış, daha sonra büyük ölçekli gaz üretim tesisleri kurulmuştur. Konutlardaki enerji tüketimi ağırlıklı olarak gaza dayalı olduğundan, Amerika Birleşik Devletleri'nde hemen her kent belediyesinin bir gaz dağıtım sistemi mevcuttu.

**Maddenin ana başlıkları:** Şebeke · Tarihçe · Özellikler · Yaşlanan altyapı · Modern eğilimler · Geleceğin eğilimleri · Akıllı şebekelerin ortaya çıkması

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Elektrik_%C5%9Febekesi) · CC BY-SA 4.0 — Görsel: United States Department of Energy, SVG version by User:J JMesserly · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Electricity_grid_simple-_North_America.svg)*

---

## 3. Akıllı sayaç

![Akıllı sayaç](../../assets/lessons/smart_meter.webp)

Akıllı sayaç elektronik bir cihazdır. Elektrik enerjisi tüketimi, voltaj seviyeleri, akım ve güç faktörü gibi bilgileri kaydeder. Akıllı sayaçlar, tüketim davranışının daha net olması için tüketiciye sistem izleme ve müşteri faturalandırması için elektrik tedarikçilerini iletir.

**Komşu kavramlar:**

- [Elektrik enerjisi](https://tr.wikipedia.org/wiki/Elektrik_enerjisi) — Elektrik enerjisi, elektriksel potansiyel enerjiden yeniden türetilen enerjidir.
- [Voltaj](https://tr.wikipedia.org/wiki/Voltaj) — Gerilim ya da voltaj (elektrik potansiyeli farkı) elektronları maruz kaldıkları elektrostatik alan kuvvetine karşı hareket ettiren kuvvettir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ak%C4%B1ll%C4%B1_saya%C3%A7) · CC BY-SA 4.0 — Görsel: EVB Energy Ltd (no mention of the photographer required) · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Intelligenter_zaehler-_Smart_meter.jpg)*

---

## 4. Elektrik santrali

![Elektrik santrali](../../assets/lessons/power_station.webp)

Elektrik santralı, elektrik üretecek bir fabrikayı meydana getiren tesislerin tümü.

Bir elektrik santralı, jeotermik, hidrolik, nükleer, termik, rüzgâr ve gelgit enerjileri gibi değişik doğal enerjiler kullanan motorların çalıştırdığı alternatörlerle elektrik üretir. Hangi türde olursa olsun, her elektrik santralı, bir enerji kaynağı, bir motor, bir alternatör ve bir transformatör merkezinden oluşur. Transformatör, alternatörün ürettiği akımın gerilimini, ulusal veya uluslararası genel bağlantı şebekesinin füderlerini beslemek üzere uygun bir değere yükseltir. Elektrik santral tipinin seçimi, kilowatt/saatin maliyetini belirleyen ilk yatırıma, işletme ve bakım masraflarına bağlıdır.

Termik santralın kuruluş masrafları, aynı güçteki hidroelektrik santrala oranla iki veya üç kat daha düşüktür. Buna karşılık, hidroelektrik santralın işletme masrafı çok azdır, termik santralda ise, daima pahalı yakıt kullanıldığından işletme masrafı çok yüksektir. Hidroelektrik santralda amortismanın yüksek olmasına rağmen kilowatt/saat, termik kilowatt/saate oranla daha ucuza malolur. Bugün, nükleer termik santralın ilk kuruluş masrafı, yaklaşık olarak hidroelektrik santral için yapılacak yatırıma eşittir. Hidroelektrik santralın işletme masrafları ihmal edilebilirse de bir nükleer santralın bakım ve işletme masrafları, neredeyse kuruluş masrafı daha düşük olan bir termik santral kadar yüksektir. Nükleer santralları, bugünden inşa etmek gerekiyorsa, bunun nedeni, verdikleri enerji fiyatının ucuz oluşu veya yakın bir gelecekte ucuzlama ihtimali değildir. Bu girişim iklim değişikliğini hafifletmeye dayanır.

### 🔎 Elektrik santral türleri

Hava jeneratörlü santral, rüzgâr enerjisinden yararlanılarak elektrik üretilen elektrik santralı türüdür. Bugün için, rüzgârla üretilen elektrik enerjisi, maliyet fiyatı yüksek olan sınıfa girer ve ancak kentten uzak olan çiftçiler, bağımsız radyoelektrik istasyonları, deniz fenerleri vb. yerlerde kullanılır. Gerçekten büyük hava jeneratörlü santrallar için rüzgâr, ancak belirli bir hızdan sonra elverişlidir. Elde edilebilen enerji, yaklaşık olarak rüzgâr hızının küpüyle orantılıdır. Saniyede 6 m, yani saatte 21,6 Km'den daha düşük hızlarda rüzgâr enerjisi çok zaman yetersiz kalır. Özel ihtiyaçlar için, akümülatörlerle düzenlilik verilen küçük hava jeneratörleriyle elektrik üretme tekniği nispeten isteneni verir. Fakat, 10 Kw'ı geçen makinelerin üretimini elverişli şekilde düzenleme çaresi henüz bulunamamıştır.

**Maddenin ana başlıkları:** Elektrik santral türleri

**Komşu kavramlar:**

- [Elektrik](https://tr.wikipedia.org/wiki/Elektrik) — Elektrik, elektrik yüküne sahip maddenin varlığı ve hareketiyle ilişkili fiziksel olaylar bütünüdür.
- [Santral](https://tr.wikipedia.org/wiki/Santral) — Elektrik santrali, elektrik üretilen tesis
- [Fabrika](https://tr.wikipedia.org/wiki/Fabrika) — Fabrika, üretimevi ya da imalathane, içerisinde işlenmemiş veya yarı işlenmiş ürünün işçiler tarafından, makine, araç ve aygıtlar yardımıyla işlenerek tüketime hazır duruma getirildiği sanayi kuruluşu.
- [Hidrolik](https://tr.wikipedia.org/wiki/Hidrolik) — Hidrolik kelimesi (hydraulics) Yunan dilindeki ὑδϱαυλικός (hydraulikos) kelimesinden gelir.
- [Nükleer](https://tr.wikipedia.org/wiki/N%C3%BCkleer) — Nükleer enerji, atomun çekirdeğinden elde edilen bir enerji türüdür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Elektrik_santrali) · CC BY-SA 4.0 — Görsel: Dirk Jansen · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kraftwerk_Niederau%C3%9Fem_2006.jpg)*

---

## 📝 Çalışma Soruları

1. **Energy management** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Energy management** maddesinin «Energy efficiency» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Energy management** ile **Energy production** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Elektrik şebekesi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Elektrik şebekesi** maddesinin «Şebeke» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Akıllı sayaç** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Akıllı sayaç** ile **Elektrik enerjisi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **Elektrik santrali** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **Elektrik santrali** maddesinin «Elektrik santral türleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
10. **Elektrik santrali** ile **Elektrik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Energy management**, **Elektrik şebekesi**, **Akıllı sayaç**, **Elektrik santrali** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Enerji Yönetimi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Enerji Yönetimi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Enerji Yönetimi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Enerji Yönetimi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Enerji Yönetimi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Enerji Yönetimi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Enerji Yönetimi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
