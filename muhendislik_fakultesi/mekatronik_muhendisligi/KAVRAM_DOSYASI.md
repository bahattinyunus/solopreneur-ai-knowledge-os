[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Mekatronik Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Mekatronik** | Mechatronics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 32.248 |
| 2 | **Robot** | Robot | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 780.904 |
| 3 | **Servo motor** | Servomotor | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 26.814 |
| 4 | **Arduino** | Arduino | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 42.805 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Mekatronik Mühendisliği"])
    B --> K1["Mekatronik"]
    K1 -.-> K1_1("Mekanik")
    K1 -.-> K1_2("Elektronik")
    B --> K2["Robot"]
    K2 -.-> K2_1("Otonom")
    K2 -.-> K2_2("Makine")
    B --> K3["Servo motor"]
    K3 -.-> K3_1("Elektronik")
    K3 -.-> K3_2("Hidrolik")
    B --> K4["Arduino"]
    K4 -.-> K4_1("Processing")
    K4 -.-> K4_2("Fiziksel programlama")
```

---

## 1. Mekatronik

![Mekatronik](../../assets/lessons/mechatronics.webp)

Mekatronik, mekanik ve elektronik kelimelerinin uygun bir şekilde birleştirilmesinden oluşmuştur ve ilk kez 1969 yılında Japon Yasukawa Elektrik Şirketi'nden bir mühendis makine ve elektronik mühendisliği alanlarının birleşmesi anlamında "mekatronik" kelimesini kullanmıştır.Mekatronik kelimesi aynı zamanda Avrupa Kıtası'nda da yıllardır kullanılmaktadır. Her ne kadar Amerika ve İngiltere'de ayrı bir çalışma ve uygulama alanı olarak kabulü yavaş gerçekleşse de, lisans, yüksek lisans ve doktora seviyesinde açılmakta olan ders sayısındaki artış, mekatroniğin bütün dünyada ayrı bir disiplin olarak kabul edildiğinin bir göstergesidir. Mekatronik, makine, elektronik, yazılım ve kontrol mühendisliğine dayanan, çok kontrollü bir mühendislik dalıdır. Gelişen teknolojiye bağlı olarak birçok alan ve sektörle bağlantılı olan mekatronik hemen her evin içinde kullanılan elektronik cihazların üretiminde kullanılmaktadır.

Mekanik ve elektronik bileşenlerden oluşan, verileri algılayıcıları (sensörler) yardımıyla çevre ortamdan algılayan, toplamış olduğu bu verileri kontrol donanımları (mikroişlemciler vs.) ve hafızasındaki yazılımlar marifetiyle yorumlayan ve gerekli kararları alabilen, tahrik elemanları (aktüatörler) ile de gerekli tepkileri veren tüm makineler, cihazlar ve sistemler birer mekatronik sistemlerdir.

Algılayabilen, ölçebilen, karar verebilen ve bu karar yönünde hareket edebilen otomatik makineler (yani mekatronik sistemler) savunma sanayiinde, güvenlik sistemlerinde, makine sanayinde, endüstriyel otomasyon sistemlerinde, tıpta, tarımda, bankacılıkta, madencilikte ve birçok alanda kullanılmakta ve her geçen gün kullanım alanı artmaktadır.

**Maddenin ana başlıkları:** Mekatroniğin ilgi alanları

**Komşu kavramlar:** [Mekanik](https://tr.wikipedia.org/wiki/Mekanik) · [Elektronik](https://tr.wikipedia.org/wiki/Elektronik) · [Makine](https://tr.wikipedia.org/wiki/Makine) · [Yazılım](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m) · [Algılayıcı](https://tr.wikipedia.org/wiki/Alg%C4%B1lay%C4%B1c%C4%B1)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Mekatronik) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Robot_worker.jpg)*

---

## 2. Robot

![Robot](../../assets/lessons/robot.webp)

Robot, otonom veya önceden programlanmış görevleri yerine getirebilen elektro-mekanik bir makinedir. Güncel tanımı ile robotlar, elektronik ve mekanik birimlerden oluşan, algılama yeteneğine sahip olan ve programlanabilen cihazlardır. Başka bir tanımla robotlar, canlıların işlevlerini ve davranışlarını taklit edebilen, fiziksel yeteneklere ve yapay zekâya sahip, disiplinler arası öğeler içeren mühendislik ürünleridir.

Robotlar doğrudan bir operatörün kontrolünde çalışabildikleri gibi bağımsız olarak bir bilgisayar programının kontrolünde de çalışabilir. Robot deyince insan benzeri makineler akla gelse de robotların çok azı insana benzer.

Günümüzde robotların en büyük kullanım alanı endüstriyel üretimdir. Özellikle otomotiv endüstrisinde çok sayıda robot kullanılır. Bunların çoğu kol şeklindeki robotlardır. Bunlar parçaları monte eden, birleştiren, kaynak ve boya yapan robotlardır.

Evlerde robot kullanımı giderek artmaktadır. Evlere giren ilk robotlar Furby, AIBO gibi oyuncaklardır. Başta ABD'de olmak üzere ev işlerine yardımcı olan robotların kullanımı da giderek yaygınlaşmaktadır. Yerleri kendi kendine süpüren robot elektrik süpürgeleri büyük talep görmektedir.

**Maddenin ana başlıkları:** Tanım · Etimoloji · Modern robotlar · Asimov'un robot yasaları · Robotik · Robotik tarihi · Sinemalardaki robotlar · Robot türleri ve alt dalları

**Komşu kavramlar:** [Otonom](https://tr.wikipedia.org/wiki/Otonom) · [Makine](https://tr.wikipedia.org/wiki/Makine) · [Elektronik](https://tr.wikipedia.org/wiki/Elektronik) · [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) · [Operatör](https://tr.wikipedia.org/wiki/Operat%C3%B6r)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Robot) · CC BY-SA 4.0 — Görsel: Gnsin · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:HONDA_ASIMO.jpg)*

---

## 3. Servo motor

![Servo motor](../../assets/lessons/servomotor.webp)

Servo, herhangi bir mekanizmanın işleyişini hatayı algılayarak yan bir geri besleme düzeneğinin yardımıyla denetleyen ve hatayı gideren otomatik aygıttır. Robot teknolojisinde en çok kullanılan motor çeşididir. Bu sistemler mekanik olabileceği gibi elektronik, hidrolik, pnömatik veya başka alanlarda da kullanılabilmektedir. Servo motorlar; çıkış, mekaniksel konum, hız veya ivme gibi değişkenlerin kontrol edildiği, özetle hareket kontrolü yapılan bir düzenektir. Servo motorlar batlerli motordurlar Servo motor içerisinde herhangi bir motor AC, DC veya step motor bulunmaktadır. Ayrıca sürücü ve kontrol devresini de içerisinde barındırmaktadır.

DC servo motorlar, genel olarak bir DC motoru olup, motora gerekli DC aşağıdaki metotlardan elde edilir.

2- AC akımın doyumlu reaktörden geçirilmesinden.

3- AC akımın tristörden geçirilmesinden.

4- Amplidin, retotrol, regüleks gibi dönel yükselteçlerden.

DC servo motorlar çok küçük güçten çok büyük güce kadar imal edilirler (0,05 HP'den 1000 HP'ye kadar). Bu motorlar klasik DC motorlar gibi imal edilirler. Bu motorlar küçük yapılıdır ve endüvileri (yükseklik. uzunluk / Çap oranıyla) kutup atalet momentini minimum yapacak şekilde tasarlanırlar. Küçük çaplı ve genellikle içerisinde kompanzasyon sargısı olan, kuvvetli manyetik alanı boyu uzun doğru akım motorlarına da servo motor denir. DC servo motor çalışma prensibi açısından aslında, Statoru Daimi Mıknatıs bir DC motordur. Manyetik alan ile içinden akım geçirilen iletkenler arasındaki etkileşim nedeniyle bir döndürme momenti meydana gelir. Bu döndürme momenti manyetik alan vektörü ile sargı akım vektörü arasındaki açı 90° olduğunda maksimum değerini alır.

**Maddenin ana başlıkları:** Servomotor ve AC Servomotorun karşılaştırılması

**Komşu kavramlar:** [Elektronik](https://tr.wikipedia.org/wiki/Elektronik) · [Hidrolik](https://tr.wikipedia.org/wiki/Hidrolik) · [Pnömatik](https://tr.wikipedia.org/wiki/Pn%C3%B6matik) · [Konum](https://tr.wikipedia.org/wiki/Konum) · [Hız](https://tr.wikipedia.org/wiki/H%C4%B1z)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Servo_motor) · CC BY-SA 4.0 — Görsel: SEW-EURODRIVE GmbH & Co KG · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:3417_09_Servogetriebe.jpg)*

---

## 4. Arduino

![Arduino](../../assets/lessons/arduino.webp)

Arduino bir G/Ç (I/O) kartı ve Processing/Wiring dilinin bir uygulamasını içeren geliştirme ortamından oluşan bir fiziksel programlama platformudur. Arduino tek başına çalışan interaktif nesneler geliştirmek için kullanılabileceği gibi bilgisayar üzerinde çalışan yazılımlara da (Macromedia Flash, Processing, Max/MSP, Pure Data, SuperCollider gibi) bağlanabilir. Hazır üretilmiş kartlar satın alınabilir veya kendileri üretmek isteyenler için donanım tasarımı ile ilgili bilgiler mevcuttur.

Arduino Açık kaynak donanım'dır. Donanım referans tasarımları Creative Commons Attribution Share-Alike 2.5 lisansı altında dağıtılır ve Arduino web sitesinde mevcuttur. Donanımın bazı sürümleri için düzen ve üretim dosyaları da mevcuttur.

Arduino kartları bir Atmel AVR mikrodenetleyici (Eski kartlarda ATmega8 veya ATmega168, yenilerinde ATmega328 ya da ATmega4809) ve programlama ve diğer devrelere bağlantı için gerekli yan elemanlardan oluşur. Her kartta en azından bir 5 voltluk lineer regülatör ve bir 16 MHz kristal osilator (bazılarında seramik rezonatör) bulunur. Mikrodenetleyiciye önceden bir bootloader programı yazılı olduğundan programlama için harici bir programlayıcıya ihtiyaç duyulmaz.

Arduino mikrodenetleyicileri, programların çip üzerindeki flash belleğe yüklenmesini kolaylaştıran bir önyükleyici ile önceden programlanmıştır. Arduino Uno'nun varsayılan önyükleyicisi Optiboot önyükleyicisidir. Başka bir bilgisayara seri bağlantı yoluyla bağlanarak kartlara program kodu yüklenir. Bazı seri Arduino kartlarının RS-232 mantık seviyeleri ve transistör–transistör mantığı (TTL) seviye sinyalleri arasında dönüştürme için seviye değiştirici devreleri vardır.

**Maddenin ana başlıkları:** Donanım · Arduino çeşitleri · Yazılım · Özgür donanım ve açık kaynak kodu · Geliştirme takımı

**Komşu kavramlar:** [Processing](https://tr.wikipedia.org/wiki/Processing) · [Fiziksel programlama](https://tr.wikipedia.org/wiki/Fiziksel_programlama) · [Macromedia Flash](https://tr.wikipedia.org/wiki/Macromedia_Flash) · [Mikrodenetleyici](https://tr.wikipedia.org/wiki/Mikrodenetleyici)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Arduino) · CC BY-SA 4.0 — Görsel: Harvie · GPL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Arduino_IDE_-_v0011_Alpha.png)*

---

## 📝 Çalışma Soruları

1. **Mekatronik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Mekatronik** maddesinin «Mekatroniğin ilgi alanları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Mekatronik** ile **Mekanik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Robot** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Robot** maddesinin «Tanım» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Robot** ile **Otonom** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Servo motor** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Servo motor** maddesinin «Servomotor ve AC Servomotorun karşılaştırılması» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Servo motor** ile **Elektronik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Arduino** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Arduino** maddesinin «Donanım» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Arduino** ile **Processing** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Mekatronik**, **Robot**, **Servo motor**, **Arduino** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Mekatronik Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Mekatronik Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Mekatronik Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Mekatronik Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — İnsansı Robotik, Bütünsel Vücut Kontrolü (WBC) ve Sıfır Moment Noktası (ZMP) Dinamiği](04_Arastirma_ve_Bitirme/arastirma_insansi_robotik_ve_dinamik_denge_kontrolu.md)
- [Lisansüstü ve Akademik Kariyer — Mekatronik Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Mekatronik Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
