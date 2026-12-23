[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Mekatronik — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Mekatronik** | Mechatronics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 32.248 |
| 2 | **Stepper motor** | Stepper motor | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 12.300 |
| 3 | **Sensör** | Sensor | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Pnömatik** | Pneumatics | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 9.431 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Mekatronik"])
    B --> K1["Mekatronik"]
    K1 -.-> K1_1("Mekanik")
    K1 -.-> K1_2("Elektronik")
    B --> K2["Stepper motor"]
    K2 -.-> K2_1("Brushless DC electric motor")
    K2 -.-> K2_2("Feedback")
    B --> K3["Sensör"]
    K3 -.-> K3_1("Nem")
    K3 -.-> K3_2("Ses")
    B --> K4["Pnömatik"]
    K4 -.-> K4_1("Vakum")
```

---

## 1. Mekatronik

![Mekatronik](../../assets/lessons/mechatronics.webp)

Mekatronik, mekanik ve elektronik kelimelerinin uygun bir şekilde birleştirilmesinden oluşmuştur ve ilk kez 1969 yılında Japon Yasukawa Elektrik Şirketi'nden bir mühendis makine ve elektronik mühendisliği alanlarının birleşmesi anlamında "mekatronik" kelimesini kullanmıştır.Mekatronik kelimesi aynı zamanda Avrupa Kıtası'nda da yıllardır kullanılmaktadır. Her ne kadar Amerika ve İngiltere'de ayrı bir çalışma ve uygulama alanı olarak kabulü yavaş gerçekleşse de, lisans, yüksek lisans ve doktora seviyesinde açılmakta olan ders sayısındaki artış, mekatroniğin bütün dünyada ayrı bir disiplin olarak kabul edildiğinin bir göstergesidir. Mekatronik, makine, elektronik, yazılım ve kontrol mühendisliğine dayanan, çok kontrollü bir mühendislik dalıdır. Gelişen teknolojiye bağlı olarak birçok alan ve sektörle bağlantılı olan mekatronik hemen her evin içinde kullanılan elektronik cihazların üretiminde kullanılmaktadır.

Mekanik ve elektronik bileşenlerden oluşan, verileri algılayıcıları (sensörler) yardımıyla çevre ortamdan algılayan, toplamış olduğu bu verileri kontrol donanımları (mikroişlemciler vs.) ve hafızasındaki yazılımlar marifetiyle yorumlayan ve gerekli kararları alabilen, tahrik elemanları (aktüatörler) ile de gerekli tepkileri veren tüm makineler, cihazlar ve sistemler birer mekatronik sistemlerdir.

Algılayabilen, ölçebilen, karar verebilen ve bu karar yönünde hareket edebilen otomatik makineler (yani mekatronik sistemler) savunma sanayiinde, güvenlik sistemlerinde, makine sanayinde, endüstriyel otomasyon sistemlerinde, tıpta, tarımda, bankacılıkta, madencilikte ve birçok alanda kullanılmakta ve her geçen gün kullanım alanı artmaktadır.

**Maddenin ana başlıkları:** Mekatroniğin ilgi alanları

**Komşu kavramlar:**

- [Mekanik](https://tr.wikipedia.org/wiki/Mekanik) — Mekanik (Grekçe: μηχανική), fiziğin fiziksel nesnelerin hareketleriyle, özellikle kuvvet, madde ve hareket arasındaki ilişkilerle ilgili alanıdır.
- [Elektronik](https://tr.wikipedia.org/wiki/Elektronik) — Elektronik, elektronları ve diğer elektrik yüklü parçacıkları yönlendiren cihazları tasarlamak, oluşturmak ve çalıştırmak için fizik prensiplerini inceleyen ve uygulayan bir bilim ve mühendislik disiplinidir.
- [Makine](https://tr.wikipedia.org/wiki/Makine) — Makine, bir iş yapmak için kuvvet uygulamak ve hareketi kontrol etmek için güç kullanan fiziksel bir sistemdir.
- [Yazılım](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m) — Yazılım, değişik ve çeşitli görevler yapma amaçlı tasarlanmış elektronik aygıtların birbirleriyle haberleşebilmesini ve uyumunu sağlayarak görevlerini ya da kullanılabilirliklerini geliştirmeye yarayan makine…
- [Algılayıcı](https://tr.wikipedia.org/wiki/Alg%C4%B1lay%C4%B1c%C4%B1) — Sensör,, fiziksel bir olayı tespit etmek amacıyla bir çıkış sinyali üreten cihazdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Mekatronik) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Robot_worker.jpg)*

---

## 2. Stepper motor

![Stepper motor](../../assets/lessons/stepper_motor.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A stepper motor, also known as step motor or stepping motor, is a brushless DC electric motor that rotates in a series of small and discrete angular steps. Stepper motors can be set to any given step position without needing a position sensor for feedback. The step position can be rapidly increased or decreased to create continuous rotation, or the motor can be ordered to actively hold its position at one given step. Motors vary in size, speed, step resolution, and torque.

Switched reluctance motors are very large stepping motors with a reduced pole count. They generally employ closed-loop commutators.

### 🔎 Mechanism

Brushed DC motors rotate continuously when DC voltage is applied to their terminals. The stepper motor is known for its property of converting a train of input pulses (typically square waves) into a precisely defined increment in the shaft’s rotational position. Each pulse rotates the shaft through a fixed angle.

Stepper motors effectively have multiple "toothed" electromagnets arranged as a stator around a central rotor, a gear-shaped piece of iron. The electromagnets are energized by an external driver circuit or a micro controller. To make the motor shaft turn, one electromagnet is first given power, which magnetically attracts the gear's teeth. When the gear's teeth are aligned to the first electromagnet, they are slightly offset from the next electromagnet.

### 🔎 Types

There are three main types of stepper motors: permanent magnet, variable reluctance, and hybrid synchronous.

Permanent magnet motors use a permanent magnet (PM) in the rotor and operate on the attraction or repulsion between the rotor magnet and the stator electromagnets. Pulses move the rotor clockwise or anticlockwise in discrete steps. If left powered at a final step, a strong detent remains at that shaft location. This detent has a predictable spring rate and specified torque limit; slippage occurs if the limit is exceeded. If current is removed, a lesser detent still remains, holding shaft position against spring or other torque influences. Stepping can then be resumed while reliably being synchronized with control electronics.

**Maddenin ana başlıkları:** Mechanism · Types · Phases · Driver circuits · Phase current waveforms · Theory · Ratings and specifications · Applications

**Komşu kavramlar:**

- [Brushless DC electric motor](https://en.wikipedia.org/wiki/Brushless_DC_electric_motor) — A brushless DC electric motor (BLDC), also known as an electronically commutated motor, is a synchronous motor using a direct current (DC) electric power supply.
- [Feedback](https://en.wikipedia.org/wiki/Feedback) — Feedback occurs when outputs of a system are routed back as inputs as part of a chain of cause and effect that forms a circuit or loop.
- [Torque](https://en.wikipedia.org/wiki/Torque) — In classical mechanics, torque is the rotational correspondent of linear force.
- [Switched reluctance motor](https://en.wikipedia.org/wiki/Switched_reluctance_motor) — The switched reluctance motor (SRM) is a type of reluctance motor.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Stepper_motor) · CC BY-SA 4.0 — Görsel: Nicolas Kruse · CC BY-SA 2.0 de · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Schrittmotorfoto.jpg)*

---

## 3. Sensör

![Sensör](../../assets/lessons/sensor.webp)

Sensör,, fiziksel bir olayı tespit etmek amacıyla bir çıkış sinyali üreten cihazdır.

Sensör, ısı, ışık, nem, ses, basınç, kuvvet, elektrik, uzaklık, ivme gibi fiziksel ya da pH gibi kimyasal büyüklükleri elektrik sinyallerine çeviren düzeneklerin genel adıdır.

İnsanların çevrelerinde olup bitenleri duyu organlarıyla algılamasına benzer biçimde, makineler de sıcaklık, basınç, hız ve benzeri değerleri algılayıcıları vasıtasıyla algılarlar. Örneğin, sıcaklık sensörü değişen ortam sıcaklığına bağlı olarak bacakları arasında elektrik potansiyel farkı (gerilim) oluşturur. Bu bilgi bir mikrodenetleyiciye aktarıldığında kapalı çevrim bir sıcaklık kontrol ünitesi elde edilir.

Sensör her zaman diğer elektronik cihazlarla kullanılır.

Sensörler çoğu insanın hiç farkında olmadığı sayısız uygulamanın yanı sıra dokunmaya duyarlı asansör düğmeleri (dokunsal sensör) ve tabanına dokunulduğunda kararan veya parlaklaşan lambalar gibi çeşitli nesnelerde kullanılır.

Mikro makine ve kullanımı kolay mikrodenetleyici platformlardaki gelişmelerle sensörlerin kullanımı geleneksel sıcaklık, basınç veya debi ölçüm alanlarının (örneğin MARG sensörleri gibi) ötesine geçti. Ayrıca potansiyometre ve kuvvet algılama direnci gibi analog sensörler de hala kullanılmaktadır. Uygulamalar arasında imalat, makine, uçaklar ve havacılık, arabalar, tıp, robotik ve günlük yaşamımızdaki teknolojik araçlar vardır.

Malzemelerin, kırılma indisi ölçen optik sensörler, viskozite ölçümü için titreşim sensörleri ve sıvı pH'ını izlemek için elektro-kimyasal sensörler gibi kimyasal ve fiziksel özelliklerini ölçen çeşitli sensörler de vardır.

### 🔎 Ölçüm hatalarının sınıflandırılması

İyi bir sensör aşağıdaki kurallara uyar:

Uygulamada karşılaşılması muhtemel diğer özelliklere karşı duyarsızdır ve

Çoğu sensörün doğrusal bir transfer fonksiyonu vardır. Daha sonra hassasiyet, çıkış sinyali ile ölçülen özellik arasındaki oran olarak tanımlanır. Örneğin, eğer sensör sıcaklık ölçüyorsa ve voltaj çıkışlısa hassasiyet [V/K] birimleriyle sabittir. Duyarlılık transfer fonksiyonunun eğimidir. Sensörün elektrik çıkışını (örneğin V) ölçülen birimlere (örneğin K) dönüştürmek, elektrik çıkışının eğime bölünmesini (veya bunun tersi ile çarpılmasını) gerektirir. Ayrıca çoğu zaman bir ofset eklenir veya çıkarılır. Örneğin 0 V çıkışı −40 C girişine karşılık geliyorsa çıkışa −40 eklenmelidir.

Analog sensör sinyalinin dijital ekipmanda işlenmesi veya kullanılması için analogdan dijitale dönüştürücü kullanılarak dijital sinyale dönüştürülmesi gerekir.

### 🔎 Sensör tipleri

Temelde iki tip sensör vardır, analog sensörler, dijital sensörler.

Algıladıkları fiziksel büyüklüğe orantılı olarak değişen bir akım veya gerilim çıktısı verirler. Bu tipte sensörleri dijital çalışan kontrol kartlarımıza bağlayabilmek için analog-dijital çeviriciler (ADC) kullanılır.

Örneğin: LM35 birçok projede kullanılan ısı sensörüdür.

Genellikle I2C, SPI, OneWire vb bir haberleşme protokolü aracılığıyla mikroişlemci ile haberleşir. Bunun yanı sıra, çoğu analog sensör bir op-amp ile birlikte kullanılarak belirli bir seviyenin üzerinde lojik 1 (genellikle 5V veya 3.3V) çıkışı verecek şekilde kullanılabilir. Böylelikle analog çıkışlı sensörler, Raspberry Pi gibi ADC'ye sahip olmayan kontrolcüler ile kullanılabilir.

Ayrıca sensörler aktif sensör ve pasif sensör olarak da ikiye ayrılırlar.

**Maddenin ana başlıkları:** Ölçüm hatalarının sınıflandırılması · Sensör tipleri · Sensör çeşitleri

**Komşu kavramlar:**

- [Nem](https://tr.wikipedia.org/wiki/Nem) — Nem ölçümlerinde; mutlak nem, bağıl nem ve spesifik nem gibi türler hesaplanır.
- [Ses](https://tr.wikipedia.org/wiki/Ses) — Ses, canlıların işitme organları tarafından algılanabilen periyodik basınç değişimleridir.
- [Basınç](https://tr.wikipedia.org/wiki/Bas%C4%B1n%C3%A7) — Basınç, bir yüzey üzerine etkide bulunan dik kuvvetin, birim alana düşen miktarıdır.
- [Kuvvet](https://tr.wikipedia.org/wiki/Kuvvet) — Fizik disiplininde, kuvvet bir cismin hızını değiştirmeye zorlayabilen, yani ivmelenmeye sebebiyet verebilen — hızında veya yönünde bir değişiklik oluşturabilen — bir etki olarak tanımlanır; bu etki diğer kuvvetlerle…
- [Elektrik](https://tr.wikipedia.org/wiki/Elektrik) — Elektrik, elektrik yüküne sahip maddenin varlığı ve hareketiyle ilişkili fiziksel olaylar bütünüdür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Sens%C3%B6r) · CC BY-SA 4.0 — Görsel: www.robotplatform.com · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Infrared_Transceiver_Circuit.jpg)*

---

## 4. Pnömatik

![Pnömatik](../../assets/lessons/pneumatics.webp)

Pnömatik, gaz basıncını mekanik harekete çevirme amaçlı eğitim ve uygulamaları içeren endüstriyel bir bilim dalıdır. Pratik olarak vakum ve pozitif hava basıncı ile çalışan sistemler ve kullanılan devre elemanları pnömatiğin kapsamı içerisinde değerlendirilir. Pnömatik sistemlerin en yaygın kullanım alanı imalat endüstrisidir.

Farklı bir tanım olarak da "yararlı bir iş yapabilmek için sıkıştırılmış hava olarak depolanan enerjiyi kullanan sistemlere pnömatik sistemler denir." Pnömatik aygıtlar için gerekli hava, basınçlı bir kompresörden sağlanır. Kompresör havayı sıkıştırarak sağlam bir hava tankında depolar.

### 🔎 Tarihçe

Eski Yunan dilinde rüzgâr ya da nefes manasına gelen "pneuma" (bu kelime ayrıca "ruh" anlamına da gelir) kelimesinden gelen pnömatik, basınçlı hava ile çalışan mekanik sistemlerin hareket ve kontrolünü inceleyen bilim ve mühendislik dalıdır.

Basınçlı hava, insanların kullandıklari ilk enerji türlerinden biridir. Havanın bilinçli şekilde algılanması, aynı zamanda bu araçla bilinçli çalışma yüzyıllar öncesine gitmektedir. Bilinen en eski uygulama MÖ 2500 yıllarında kullanılan hava körüğüdür. Pnömatiğin sistematik olarak güç uygulamalarında kullanılmaya başlaması 19. yüzyılın ortalarına dayanır. O dönemlerde özellikle basınçlı hava ile çalışan el aletleri, matkaplar, lokomotifler ve benzeri güç sistemleri pnömatiğin gelişimine ve hızla yaygınlaşmasına öncülük etmişti. Ancak günümüzde de çeşitli uygulamalarda yer alan modern kontrol elemanları ilk kez 20.

### 🔎 Pnömatik Sistemlerde Kullanılan Gazlar

Sabit ve hareketli uygulamaların çok büyük bir bölümünde basınçla sıkıştırılmış ortam havası kullanılır. Bunun en büyük iki sebebi kaynak temininin devamlılığı ve ortaya herhangi bir zararlı atığın çıkmıyor olmasıdır. Pnömatik sistemlerde kullanılan ortam havası, kullanıldıktan sonra genellikle ortama geri salınır.

Bazı küçük, bağımsız ortamlarda çalışan sistemler, solunum sorunlarına yol açabilecek gazlarla çalışabilirler. Bunlardan en yaygın kullanılanları nitrojen ve karbondioksit gazlarıdır. Saf oksijen ortamda solunum açısından sıkıntı yaratmamakla birlikte çok yanıcı olduğundan pnömatik uygulamalarda kullanılmaz.

**Maddenin ana başlıkları:** Tarihçe · Pnömatik Sistemlerde Kullanılan Gazlar · Hidrolik Sistemlerle Karşılaştırma

**Komşu kavramlar:**

- [Vakum](https://tr.wikipedia.org/wiki/Vakum) — Vakum, içinde hiç atom ya da molekül bulunmayan boşluk.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Pn%C3%B6matik) · CC BY-SA 4.0 — Görsel: User:Wikibofh · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:0-4-0-engine.JPG)*

---

## 📝 Çalışma Soruları

1. **Mekatronik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Mekatronik** maddesinin «Mekatroniğin ilgi alanları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Mekatronik** ile **Mekanik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Stepper motor** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Stepper motor** maddesinin «Mechanism» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Stepper motor** ile **Brushless DC electric motor** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Sensör** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Sensör** maddesinin «Ölçüm hatalarının sınıflandırılması» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Sensör** ile **Nem** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Pnömatik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Pnömatik** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Pnömatik** ile **Vakum** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Mekatronik**, **Stepper motor**, **Sensör**, **Pnömatik** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Mekatronik Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Mekatronik: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Mekatronik: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Mekatronik: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Endüstriyel PLC Gerçek Zamanlı Kontrol, Deterministik Ağlar ve Kestirimci Bakım](04_Arastirma_ve_Bitirme/arastirma_endustriyel_plc_gercek_zamanli_kontrol_ve_kestirimci_bakim.md)
- [Lisansüstü ve Akademik Kariyer — Mekatronik: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Mekatronik: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
