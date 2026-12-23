[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Gemi Makineleri İşletme Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 3 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Engine room** | Engine room | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 2.196 |
| 2 | **Gemi makineleri** | Marine propulsion | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Dizel motor** | Diesel engine | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 82.440 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Gemi Makineleri İşletme Mühendisliği"])
    B --> K1["Engine room"]
    K1 -.-> K1_1("Ship")
    K1 -.-> K1_2("Marine propulsion")
    B --> K2["Gemi makineleri"]
    B --> K3["Dizel motor"]
    K3 -.-> K3_1("Oksijen")
    K3 -.-> K3_2("Basınç")
```

---

## 1. Engine room

![Engine room](../../assets/lessons/engine_room.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

On a ship, the engine room (ER) is the compartment where the machinery for marine propulsion is located. The engine room is generally the largest physical compartment of the machinery space. It houses the vessel's prime mover, usually some variations of a heat engine (steam engine, diesel engine, gas or steam turbine). On some ships, there may be more than one engine room, such as forward and aft, or port or starboard engine rooms, or may be simply numbered. To increase a vessel's safety and chances of surviving damage, the machinery necessary for the ship's operation may be segregated into various spaces.

The engine room is usually located near the bottom, at the rear or aft end of the vessel, and comprises few compartments. This design maximizes the cargo carrying capacity of the vessel and situates the prime mover close to the propeller, minimizing equipment cost and problems posed from long shaft lines. On some ships, the engine room may be situated mid-ship, such as on vessels built from 1900 to the 1960s, or forward and even high, such as on diesel-electric vessels.

### 🔎 Equipment

The engine room of a motor vessel typically contains several engines for different purposes. Main, or propulsion, engines are used to turn the ship's propeller and move the ship through the water. They typically burn diesel oil or heavy fuel oil, and may be able to switch between the two. There are many propulsion arrangements for motor vessels, some including multiple engines, propellers, and gearboxes.

Smaller, but still large engines drive electrical generators that provide power for the ship's electrical systems. Large ships typically have three or more synchronized generators to ensure smooth operation. The combined output of a ship's generators is well above the actual power requirement to accommodate maintenance or the loss of one generator.

### 🔎 Engine Control Room

Modern merchant vessels have a special space inside the Engine Room called Engine Control Room (ECR). This is the place where all machinery could be remotely observed and controlled. There are situated also most of or at least main electricity breakers. ECR is connected with the Bridge through compulsory engine-room telegraph which provides visual indication of the orders and responses. Other means of communication are phone and emergency phone lines as well as LAN cables or fiber-optic cables depending on distance.

Human presence is not required to be round the clock in the ER due to high level of automation and computerization. Unattended machinery spaces are common practice nowadays.

**Maddenin ana başlıkları:** Equipment · Engine Control Room · Safety · History

**Komşu kavramlar:**

- [Ship](https://en.wikipedia.org/wiki/Ship) — A ship is a large watercraft designed for travel across the surface of a body of water, carrying cargo or passengers, or in support of specialized tasks such as warfare, oceanography and fishing.
- [Marine propulsion](https://en.wikipedia.org/wiki/Marine_propulsion) — Marine propulsion is the mechanism or system used to generate thrust to move a watercraft through water.
- [Diesel engine](https://en.wikipedia.org/wiki/Diesel_engine) — A diesel engine is an internal combustion engine in which ignition of diesel fuel is caused by the elevated temperature of the air in the cylinder due to mechanical compression; thus, the diesel engine is also called a…
- [Steam turbine](https://en.wikipedia.org/wiki/Steam_turbine) — A steam turbine or steam turbine engine is a machine or heat engine that extracts thermal energy from pressurized steam and uses it to do mechanical work utilising a rotating output shaft.
- [Diesel-electric](https://en.wikipedia.org/wiki/Diesel-electric) — A diesel–electric transmission, or diesel–electric powertrain, is a transmission system powered by diesel engines which generate electricity to power electric motors on vehicles in road, rail, and marine transport.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Engine_room) · CC BY-SA 4.0 — Görsel: No machine-readable author provided. Clipper assumed (based on… · CC BY 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:DSCF0443.JPG)*

---

## 2. Gemi makineleri

![Gemi makineleri](../../assets/lessons/marine_propulsion.webp)

Gemi makineleri, bir geminin ilerlemesini sağlayan gücü ve ihtiyaç duyulan elektriği, suyu, buharı üreten; kullanılan, ihtiyaç duyulan ya da atık olan her türlü akışkanın dolaşımını, ısı değişimini, arıtılmasını ve bertarafını sağlayan; yüklerin transferini sağlayan; seyir halinde, limanda veya demirleme esnasında geminin güvenli bir biçimde kalmasını sağlayan sistemlerdir.

Bu sistemlerin gemi üzerinde güvenli ve ekonomik bir biçimde işletilmesi makine zabitlerinin görevidir.

Ana makine, geminin ilerlemesini sağlayan gücü üreten makinelerdir. Bu amaç dışındaki tüm sistemler yardımcı olarak tanımlanır.

Geçmişte bir çarkı günümüzde ise pervane veya jetleri tahrik ederek itme sağlayan bu sistemler gemi tipine ve büyüklüğüne göre buhar makinesi, buhar türbini, içten yanmalı motor veya gaz türbini olabilmektedir.

Ana makinenin işletilmesine yardımcı olan ve geminin ilerlemesi dışındaki işlevleri yerine getiren tüm sistemler yardımcı makineler veya sistemler olarak sınıflandırılır.

Geminin elektriğini üreten sitemdir. Bağımsız makineler olabildiği gibi, geminin pervane şaftına iletilen gücü kullanan şaft jeneratörleri de sıklıkla kullanılmaktadır. Genellikle dizel motor ve alternatörden oluşan bir sistemdir.

Kazan, gemide ihtiyaç duyulan ısıyı sağlamak üzere buhar üreten sistemdir. Üretilen buhar ısıtma amacı ile ısı değiştiricilerde, tank ısıtma devrelerinde, sıcak su ve klima sistemlerinde kullanılır. Yardımcı kazan olarak adlandırılır. Eğer kazan buhar türbinli bir gemide türbine buhar sağlıyorsa ana kazan olarak adlandırılır.

### 🔎 Ana Makine

Ana makine, geminin ilerlemesini sağlayan gücü üreten makinelerdir. Bu amaç dışındaki tüm sistemler yardımcı olarak tanımlanır.

Geçmişte bir çarkı günümüzde ise pervane veya jetleri tahrik ederek itme sağlayan bu sistemler gemi tipine ve büyüklüğüne göre buhar makinesi, buhar türbini, içten yanmalı motor veya gaz türbini olabilmektedir.

### 🔎 Yardımcı Makineler

Ana makinenin işletilmesine yardımcı olan ve geminin ilerlemesi dışındaki işlevleri yerine getiren tüm sistemler yardımcı makineler veya sistemler olarak sınıflandırılır.

Geminin elektriğini üreten sitemdir. Bağımsız makineler olabildiği gibi, geminin pervane şaftına iletilen gücü kullanan şaft jeneratörleri de sıklıkla kullanılmaktadır. Genellikle dizel motor ve alternatörden oluşan bir sistemdir.

Kazan, gemide ihtiyaç duyulan ısıyı sağlamak üzere buhar üreten sistemdir. Üretilen buhar ısıtma amacı ile ısı değiştiricilerde, tank ısıtma devrelerinde, sıcak su ve klima sistemlerinde kullanılır. Yardımcı kazan olarak adlandırılır. Eğer kazan buhar türbinli bir gemide türbine buhar sağlıyorsa ana kazan olarak adlandırılır.

Kompozit tipte olan kazanlar gemi seyir halindeyken ana makine egzoz gazlarını kullanarak buhar üretir. Seyir dışında ise yakıtın yakılması ile elde edilen ısı kullanılır.

**Maddenin ana başlıkları:** Ana Makine · Yardımcı Makineler · Güverte Yardımcı Makineleri · Seyir ve Manevra Yardımcı Sistemleri

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Gemi_makineleri) · CC BY-SA 4.0 — Görsel: Nimbus227 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:RR_Marine_Spey_RRHT_Derby.jpg)*

---

## 3. Dizel motor

![Dizel motor](../../assets/lessons/diesel_engine.webp)

Dizel motor, içten yanmalı bir motor tipidir. Daha özel bir tanımla, dizel motor oksijen içeren bir gazın (genellikle bu atmosferik havadır) sıkıştırılarak yüksek basınç ve sıcaklığa ulaşması ve silindir içine püskürtülen yakıtın bu sayede alev alması ve patlaması prensibi ile çalışan bir motordur. Bu yüzden benzinli motorlardan farklı olarak ateşleme için bujiye ve yakıt oksijen karışımını oluşturmak için karbüratöre ihtiyaç yoktur.

1892'de Alman mühendis Rudolf Diesel tarafından bulunmuş ve daha sonra 23 Şubat 1893'te patenti alınmış bu süreç diesel çevrimi olarak bilinir. Motorun mucidi, geniş kömür yataklarına sahip olan Almanya'nın petrole bağımlılığını azaltmak için kömürle çalışan bir motor yapmayı hedeflemiştir. Ancak kömür tozunun yanmasından dolayı ortaya çıkan kül büyük sorunlar doğurmuş, daha sonraları ise motorda farklı yakıtların kullanılması tasarlanmıştır. Nitekim Rudolf Diesel, motorun sunumunu 1900'deki Dünya Fuarı'nda, yakıt olarak yer fıstığı yağı (Biodizel) kullanarak yapmıştır.

### 🔎 Çalışma prensipleri

Gaz sıkıştırıldığında, sıcaklığı yükselir; dizel motorda yakıt gazın bu özelliğinden dolayı kendiliğinden ateşlenir. Hava, dizel motorun silindiri içine çekilir ve bir piston tarafından, kıvılcım ateşlemeli (benzinli) motorlardakinden çok daha yüksek (25 katı bulabilir) bir oranda sıkıştırılır. Hava sıcaklığı 500-700 °C'a ulaşır. Piston hareketinin en tepe noktasında, dizel yakıt yüksek basınçla atomizer memeden geçerek yanma odasının içine püskürtülür, burada sıcak ve yüksek basınçlı hava ile karışır. Bu karışım hızla tutuşur ve yanar. Hızlı sıcaklık artışı ile yanma odası içindeki gaz genleşir, artan basınç, pistonu aşağı doğru hareket ettirir. Biyel (piston) kolu vasıtasıyla oluşan bu itme krank miline iletilip, krank milinden de dönme momenti elde edilir.

### 🔎 Enjeksiyon tipleri

Dizel motorlarda yakıt enjeksiyonu, direkt ve endirekt olarak iki tiptir. Endirekt enjeksiyonda yakıt, dizel motorda yanma odası dışında, ön oda olarak adlandırılan yere verilir. Yanma başladığında yanma odasının içine yayılır. Bu tipte motordaki aşırı gürültü ve titreşim düşürülür, fakat ısı kaybı artar ve motor verimi düşük olur. Direkt enjeksiyon ise modern dizel motorlarda kullanılır. Burada motordaki yanma odasına yakıt doğrudan püskürtülür.

**Maddenin ana başlıkları:** Çalışma prensipleri · Enjeksiyon tipleri · Emisyon Kontrolü

**Komşu kavramlar:**

- [Oksijen](https://tr.wikipedia.org/wiki/Oksijen) — Oksijen atom numarası 8 olan ve O harfi ile simgelenen kimyasal elementtir.
- [Basınç](https://tr.wikipedia.org/wiki/Bas%C4%B1n%C3%A7) — Basınç, bir yüzey üzerine etkide bulunan dik kuvvetin, birim alana düşen miktarıdır.
- [Benzinli motor](https://tr.wikipedia.org/wiki/Benzinli_motor) — Benzinli motor, bir tür içten yanmalı motordur.
- [Rudolf Diesel](https://tr.wikipedia.org/wiki/Rudolf_Diesel) — Rudolf Christian Karl Diesel (18 Mart 1858, Paris - 29 Eylül 1913, Manş Denizi), dizel motorun mucidi Alman mühendisidir.
- [Diesel](https://tr.wikipedia.org/wiki/Diesel) — Diesel S.p.A (kısaca Diesel), İtalyan tasarımcı giyim firmasıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Dizel_motor) · CC BY-SA 4.0 — Görsel: High Contrast · CC BY 3.0 de · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:MAN_TGX_V8_engine.JPG)*

---

## 📝 Çalışma Soruları

1. **Engine room** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Engine room** maddesinin «Equipment» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Engine room** ile **Ship** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Gemi makineleri** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Gemi makineleri** maddesinin «Ana Makine» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Dizel motor** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Dizel motor** maddesinin «Çalışma prensipleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Dizel motor** ile **Oksijen** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Engine room**, **Gemi makineleri**, **Dizel motor** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Gemi Makineleri İşletme Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Gemi Makineleri İşletme Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Gemi Makineleri İşletme Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Gemi Makineleri İşletme Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Gemi Makineleri İşletme Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Gemi Makineleri İşletme Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Gemi Makineleri İşletme Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
