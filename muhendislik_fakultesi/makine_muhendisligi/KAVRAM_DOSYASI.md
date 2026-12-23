[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Makine Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Makine mühendisliği** | Mechanical engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 7.595.559 |
| 2 | **Dişli çark** | Gear | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Buhar makinesi** | Steam engine | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 3.815 |
| 4 | **İçten yanmalı motor** | Internal combustion engine | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 89.748 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Makine Mühendisliği"])
    B --> K1["Makine mühendisliği"]
    K1 -.-> K1_1("Makine")
    K1 -.-> K1_2("Mekanik")
    B --> K2["Dişli çark"]
    K2 -.-> K2_1("Tork")
    K2 -.-> K2_2("Hız")
    B --> K3["Buhar makinesi"]
    K3 -.-> K3_1("Buhar")
    K3 -.-> K3_2("Mekanik enerji")
    B --> K4["İçten yanmalı motor"]
    K4 -.-> K4_1("Motor")
    K4 -.-> K4_2("Yakıt")
```

---

## 1. Makine mühendisliği

![Makine mühendisliği](../../assets/lessons/mechanical_engineering.webp)

Makine mühendisliği, mekanik sistemlerin tasarım, analiz, imalat ve bakımı için mühendislik fiziği ve mühendislik matematiği ilkelerini malzeme bilimi ile birleştiren bir mühendislik dalıdır.

Makine mühendisliği, mekanik, dinamik, termodinamik, malzeme bilimi, yapısal analiz ve elektrik dahil olmak üzere temel disiplinlerin anlaşılmasını gerektirir.

Makine mühendisleri bilgisayar destekli tasarım (CAD), bilgisayar destekli üretim (CAM), ürün yaşam döngü analizi vb. araçları tasarlama ve analiz için kullanır.

Makine mühendisleri, üretim tesisleri, endüstriyel ekipman, makine, ısıtma, havalandırma ve soğutma sistemi, taşıma sistemleri, uçak, su taşıtı, robotik, tıbbi cihazlar, silahlar vb. araçların mekanik, ısı, akışkan parça ve sistemlerinin tasarım ve verim hesaplarını ve çizimlerini yapar.

Makine mühendisliği, makinelerin tasarımını, üretimini ve işletimini içeren mühendislik dalıdır.

Makine mühendisliği, 18. yüzyılda Avrupa'da Sanayi Devrimi sırasında bir alan olarak ortaya çıktı; ancak gelişimi dünyada birkaç bin yıl öncesine kadar izlenebilir. 19. yüzyılda fizik alanındaki gelişmeler makine mühendisliği bilimlerinin gelişmesine yol açtı. Alan, gelişmeleri dahil etmek için sürekli olarak gelişti; bugün makine mühendisleri kompozit malzemeler, mekatronik ve nanoteknoloji gibi alanlardaki gelişmeleri takip ediyor. Aynı zamanda havacılık ve uzay mühendisliği, metalurji mühendisliği, inşaat mühendisliği, elektrik mühendisliği, imalat mühendisliği, kimya mühendisliği, endüstri mühendisliği ile ve diğer mühendislik disiplinlerinde değişen miktarlarda örtüşür.

**Maddenin ana başlıkları:** Ana faaliyet alanları · Eğitim · Makine mühendisliği ders programı · Makine mühendisinin çalışma alanları · Görevler

**Komşu kavramlar:**

- [Makine](https://tr.wikipedia.org/wiki/Makine) — Makine, bir iş yapmak için kuvvet uygulamak ve hareketi kontrol etmek için güç kullanan fiziksel bir sistemdir.
- [Mekanik](https://tr.wikipedia.org/wiki/Mekanik) — Mekanik (Grekçe: μηχανική), fiziğin fiziksel nesnelerin hareketleriyle, özellikle kuvvet, madde ve hareket arasındaki ilişkilerle ilgili alanıdır.
- [Tasarım](https://tr.wikipedia.org/wiki/Tasar%C4%B1m) — Tasarım, bir nesne, süreç veya sistem için kavram veya öneridir.
- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.
- [Malzeme bilimi](https://tr.wikipedia.org/wiki/Malzeme_bilimi) — Malzeme bilimi, malzemelerin yapı ve özelliklerini inceleyen, yeni malzemelerin üretilmesini veya sentezlenmesini de içine alan disiplinlerarası bir bilim dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Makine_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: Simiprof · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mechanical_components.png)*

---

## 2. Dişli çark

![Dişli çark](../../assets/lessons/gear.webp)

Dişliler ya da dişli çarklar, tork ve hız iletmek veya dönüştürmek üzere başka uyumlu dişli çark parçasıyla birbirine geçen kesilmiş dişlere veya bazı durumlarda sonradan eklenmiş dişlere sahip dairesel bir makine elemanıdır. Dişlilerin çalışmasındaki temel prensip kaldıraçların temel prensibine benzemektedir. Dişli çarklar, bir güç kaynağının hızını, torkunu ve yönünü değiştirebilmektedir. Farklı boyutlardaki dişliler, dişli oranı sayesinde torku etkileyerek mekanik bir avantaj yaratabilmektedir ve bu yüzden de bir basit makine olarak tanımlanmaktadır. Birbirine geçen iki dişlinin dairesel hızları ve torkları, çap ölçüleriyle orantılı olarak farklılık göstermektedir. Birbirine geçen iki dişlinin tüm dişlerinin yapısı birbiriyle aynıdır.

Beraber çalışan iki veya daha fazla birbirine geçen dişlilere dişli takımı veya şanzıman (transmisyon) denir. Şanzımandaki dişliler, çapraz kayışlı kasnak sistemindeki tekerlere benzemektedir. Ayrıca dişlilerin dairesel hareket yerine düz bir hat üzerinde hareket sağladığı türü de bulunmaktadır ve bunlara kremayer dişli denmektedir.

Dişli çarkların bir avantajı, dişlerin kaymayı önlemesidir.

**Maddenin ana başlıkları:** Tarih · Avantaj ve Dezavantajları · Formülü

**Komşu kavramlar:**

- [Tork](https://tr.wikipedia.org/wiki/Tork) — Tork, kuvvet momenti ya da dönme momenti, bir cismin bir eksen etrafındaki dönme, bükülme veya burulma eğilimini dönme ekseni merkezine indirgeyerek ölçen fiziksel büyüklüktür.
- [Hız](https://tr.wikipedia.org/wiki/H%C4%B1z) — Hız, bir nesnenin hareket yönü ile birlikte olan süratini ifade eder.
- [Daire](https://tr.wikipedia.org/wiki/Daire) — Daire ya da dönge, çemberin içinde kalan alana verilen isimdir.
- [Makine](https://tr.wikipedia.org/wiki/Makine) — Makine, bir iş yapmak için kuvvet uygulamak ve hareketi kontrol etmek için güç kullanan fiziksel bir sistemdir.
- [Basit makine](https://tr.wikipedia.org/wiki/Basit_makine) — Basit makineler, insanların işlerini kolaylaştırmak için geliştirildiği araçlardır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Di%C5%9Fli_%C3%A7ark) · CC BY-SA 4.0 — Görsel: Inductiveload · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Spur_Gear_12mm,_18t.svg)*

---

## 3. Buhar makinesi

![Buhar makinesi](../../assets/lessons/steam_engine.webp)

Buhar makinesi, buharın içinde var olan ısı enerjisini, mekanik enerjiye dönüştüren bir dıştan yanmalı motordur. Buhar makineleri, lokomotifler, buharlı gemiler, pompalar, buharlı traktörler ve endüstriyel devreler olabilir.

Bir buhar makinesi basınç altında buhar üretmek için suyu kaynatacak bir kazana ihtiyaç duyar. Herhangi bir ısı kaynağı kullanılabilir, fakat genelde odun, kömür veya petrol türevi yakıtların yakılmasından elde edilen ateş kullanılır.

Çalışma prensibi olarak, ısı enerjisini alan su buharlaşarak genişler ve bir odacığa alınır, odacık soğutulduğunda sıvı hale geçen buhar vakum yaratır böylece mekanizmaların hareket alması ile mekanik enerjiye yani işe dönüşür.

**Maddenin ana başlıkları:** İlk örnek · Buhar gücünün ilk faydalı uygulaması · Buhar makineleri · Buhar makinesinin verimi · Buharlı ulaşım araçları · Buhar makinesi tipleri · Bağlantılar

**Komşu kavramlar:**

- [Buhar](https://tr.wikipedia.org/wiki/Buhar) — Buhar, bir maddenin, kritik noktasından düşük bir sıcaklıktaki gaz fazıdır.
- [Mekanik enerji](https://tr.wikipedia.org/wiki/Mekanik_enerji) — Fizikte mekanik enerji, mekanik bir sistemin bileşenlerinde yer alan potansiyel ve kinetik enerjinin toplamı olarak ifade edilir.
- [Dıştan yanmalı motor](https://tr.wikipedia.org/wiki/D%C4%B1%C5%9Ftan_yanmal%C4%B1_motor) — Dıştan yanmalı motor, yakıtın yanması ile sistemde çalışacak olan farklı bir akışkanı ısıtarak o akışkan aracılığı ile enerji dönüşümünü yapan bir motordur (örneğin buhar makinesi ve Stirling motoru).
- [Lokomotif](https://tr.wikipedia.org/wiki/Lokomotif) — Lokomotif, raylar üstünde bir vagon dizisini çekmede kullanılan buharla ya da bir motorla çalışan makinedir.
- [Buharlı gemi](https://tr.wikipedia.org/wiki/Buharl%C4%B1_gemi) — Buharlı gemi, hareket enerjisini su buharı gücünden alan deniz taşıtıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Buhar_makinesi) · CC BY-SA 4.0 — Görsel: Petar Milošević · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Steam_locomotive_gear_(J%C5%BD_06-018;_Slovenia).jpg)*

---

## 4. İçten yanmalı motor

![İçten yanmalı motor](../../assets/lessons/internal_combustion_engine.webp)

İçten yanmalı motorlar, yakıtın motor içinde yanma odası adı verilen sınırlı bir alan içinde yakılması ile oluşan basıncın, piston denen parçayı hareket ettirmesi ile oluşan makinelerdir.

İçten yanmalı motorların öncülü sayılan, içinde bir piston bulunan metalik silindirden oluşan bir düzenek 1673'te Paris'te fizikçi Christiaan Huygens ve asistanı Denis Papin tarafından geliştirilmiştir. Belçikalı mühendis Étienne Lenoir 1859'da "Gazlı ve genleşmiş havalı motor" adı altında iki zamanlı içten yanmalı bir motorun patentini almış ve 1860 yılında elektrik ile ateşlenen ve su soğutmalı ilk içten yanmalı motoru geliştirmiştir.

Bu motorlara içten yanmalı motor adının verilmesinin sebebi, yanma olayının motor içerisinde gerçekleşmesindendir. Dıştan yanmalı motorlarda ise dışarıda yanma gerçekleştiğinden bunlara dıştan yanmalı motorlar denilmiştir. Örneğin: Buhar makinesi.

İçten yanmalı motorlarda yanma odasının motorun içine taşınmasıyla birlikte oldukça kompakt motorlar üretilebilmiştir ve otomobillerin oluşması sağlanmıştır.

Bir enerji formunu (elektrik, kimyasal enerji, benzin, tiner, LPG vb.) mekanik enerjiye çeviren makineye "motor" denir.

**Maddenin ana başlıkları:** Sınıflandırma · Pistonlu motorlar · Çalışma prensibi · Enerji verimi · Diğer bileşenler

**Komşu kavramlar:**

- [Motor](https://tr.wikipedia.org/wiki/Motor) — Motor, herhangi bir enerji formunu (elektrik, kimyasal enerji, ısı vb.) alarak mekanik enerjiye, yani hareket enerjisine dönüştüren düzenektir.
- [Yakıt](https://tr.wikipedia.org/wiki/Yak%C4%B1t) — Yakıt, fiziksel ve kimyasal yapısında bir değişim meydana geldiğinde ısı enerjisi açığa çıkaran her türlü maddenin genel adı.
- [Piston](https://tr.wikipedia.org/wiki/Piston) — Piston veya itenek, bir silindir içine 1000'de 7 boşluk olacak şekilde yerleştirilmiş disk şeklinde parça.
- [Christiaan Huygens](https://tr.wikipedia.org/wiki/Christiaan_Huygens) — Christiaan Huygens (/ˈhaɪɡənz/ HY-gənz, ayrıca US /ˈhɔɪɡənz/ HOY-gənz, Felemenkçe telaffuz: [ˈkrɪstijaːn ˈɦœyɣə(n)s]; Latince: Hugenius; 14 Nisan 1629 - 8 Temmuz 1695), ayrıca Huyghens olarak da yazılır, tanınmış…
- [Denis Papin](https://tr.wikipedia.org/wiki/Denis_Papin) — Denis Papin FRS (Fransızca telaffuz: [dəni papɛ̃]; 22 Ağustos 1647 - 26 Ağustos 1713), Fransız fizikçi.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C4%B0%C3%A7ten_yanmal%C4%B1_motor) · CC BY-SA 4.0 — Görsel: User:Wapcaplet · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Four_stroke_engine_diagram.jpg)*

---

## 📝 Çalışma Soruları

1. **Makine mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Makine mühendisliği** maddesinin «Ana faaliyet alanları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Makine mühendisliği** ile **Makine** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Dişli çark** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Dişli çark** maddesinin «Tarih» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Dişli çark** ile **Tork** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Buhar makinesi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Buhar makinesi** maddesinin «İlk örnek» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Buhar makinesi** ile **Buhar** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **İçten yanmalı motor** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **İçten yanmalı motor** maddesinin «Sınıflandırma» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **İçten yanmalı motor** ile **Motor** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Makine mühendisliği**, **Dişli çark**, **Buhar makinesi**, **İçten yanmalı motor** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Makine Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Makine Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Makine Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Makine Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Hesaplamalı Akışkanlar Dinamiği (CFD), Türbülans Modelleri ve Eklemeli İmalatta Topoloji Optimizasyonu](04_Arastirma_ve_Bitirme/arastirma_hesaplamali_akiskanlar_dinamigi_ve_topoloji_optimizasyonu.md)
- [Lisansüstü ve Akademik Kariyer — Makine Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Makine Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
