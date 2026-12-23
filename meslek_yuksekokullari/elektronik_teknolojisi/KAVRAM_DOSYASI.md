[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Elektronik Teknolojisi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Elektronik** | Electronics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 205.096 |
| 2 | **Lehimleme** | Soldering | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 54.921 |
| 3 | **Osiloskop** | Oscilloscope | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Breadboard** | Breadboard | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 5.134 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Elektronik Teknolojisi"])
    B --> K1["Elektronik"]
    K1 -.-> K1_1("Elektron")
    K1 -.-> K1_2("Elektrik")
    B --> K2["Lehimleme"]
    K2 -.-> K2_1("Metal")
    B --> K3["Osiloskop"]
    K3 -.-> K3_1("Elektrik")
    K3 -.-> K3_2("Frekans")
    B --> K4["Breadboard"]
    K4 -.-> K4_1("Electronic circuit")
    K4 -.-> K4_2("Perfboard")
```

---

## 1. Elektronik

![Elektronik](../../assets/lessons/electronics.webp)

Elektronik, elektronları ve diğer elektrik yüklü parçacıkları yönlendiren cihazları tasarlamak, oluşturmak ve çalıştırmak için fizik prensiplerini inceleyen ve uygulayan bir bilim ve mühendislik disiplinidir. Elektronik, transistörler, diyotlar ve entegre devreler gibi aktif cihazları kullanarak elektrik akımının akışını kontrol etmek ve yükseltmek ve onu bir formdan diğerine, örneğin alternatif akımdan (AC) doğru akıma (DC) veya analog sinyallerden dijital sinyallere dönüştürmek için kullanan fizik ve elektrik mühendisliğinin bir alt alanıdır.

Elektronik sözcüğü Türkçeye Fransızcadan geçmiştir, Elektronik sözcüğünün eş anlamlısı çıncalık sözcüğüdür. Elektronik, özellikle serbest elektronların (valans elektron) denetimini konu alır. Atom çekirdeğinin en dış yörüngesindeki elektronun atom çekirdeğine daha zayıf bir kuvvetle bağlı olmasından dolayı valans elektronun enerji seviyesinin arttırılması sonucu atom çekirdeğinden koparılması prensibidir.

Elektronik cihazların temel yapı taşlarında silisyum, germanyum ve galyum gibi yarıiletken malzemeler kullanılır. Bu maddeler aralarında mikro veya nano boşluklar bırakılarak elektronların bu elementler arasında kuantum sıçramaları yani elektronların orbital (yörünge) değiştirmesi sağlanarak mantıksal işlemler yaptırılır. Bilgisayarın ve elektronik cihazların temel çalışma prensibi bu ilkeye dayanır. Elektronik devre elemanları bir hastanenin ameliyathanesinden bin kat daha temiz ortamlarda imal edilir. Bunun nedeni gözle görünmeyen bir toz zerreciğinin bile mikroçip içindeki elektron etkileşimine olumsuz etkisidir.

### 🔎 Elektronik devre türleri

Elektronik devre ve elemanları analog ve sayısal olarak 2 gruba ayrılabilir. Bazı aletler her iki gruba da dahil olabilir.

Analog devreler sürekli sinyal kullanan devrelerdir.

Sayısal veya dijital devreler, birçok ayrı gerilim seviyesine dayanan elektrik devreleridir. Dijital devreler, Boole cebirinin en yaygın fiziksel gösterimidir ve tüm dijital bilgisayarların temelini oluşturur. Çoğu mühendis için, "dijital devre", "dijital sistem" ve "mantık" terimleri dijital devreler bağlamında birbirinin yerine kullanılabilir. Çoğu dijital devre, "0" ve "1" olarak etiketlenen iki voltaj seviyesine sahip ikili sistem kullanır. Genellikle mantık "0" daha düşük bir voltaj olacak ve "Düşük" olarak anılacakken mantık "1" "Yüksek" olarak anılacaktır. Ancak, bazı sistemler ters tanımı kullanır ("0" "Yüksek"tir) veya akım tabanlıdır.

**Maddenin ana başlıkları:** Elektronik devre türleri · Kullanım alanları

**Komşu kavramlar:**

- [Elektron](https://tr.wikipedia.org/wiki/Elektron) — Elektron (e- veya β- simgeleri ile gösterilir), eksi bir temel elektrik yüküne sahip bir atomaltı parçacıktır.
- [Elektrik](https://tr.wikipedia.org/wiki/Elektrik) — Elektrik, elektrik yüküne sahip maddenin varlığı ve hareketiyle ilişkili fiziksel olaylar bütünüdür.
- [Fizik](https://tr.wikipedia.org/wiki/Fizik) — Fizik; maddeyi, maddenin uzayzaman içinde hareketini, enerji ve kuvvetleri inceleyen doğa bilimi.
- [Transistör](https://tr.wikipedia.org/wiki/Transist%C3%B6r) — Transistör veya geçirgeç girişine uygulanan sinyali yükselterek gerilim ve akım kazancı sağlayan, gerektiğinde anahtarlama elemanı olarak kullanılan yarı iletken bir elektronik devre elemanıdır.
- [Diyot](https://tr.wikipedia.org/wiki/Diyot) — Diyot, yalnızca bir yönde akım geçiren devre elemanıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Elektronik) · CC BY-SA 4.0 — Görsel: DustyDingo · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Arduino_ftdi_chip-1.jpg)*

---

## 2. Lehimleme

![Lehimleme](../../assets/lessons/soldering.webp)

Lehimleme iki ya da daha fazla sayıda metal parçanın, görece düşük erime sıcaklığına sahip bir dolgu metali eritilip bağlantı yerine akıtılarak, tutturulması işlemidir.

En yaygın lehimleme uygulaması baskı devrelerdeki (PCB) elektronik bileşenlerin montajıdır.Sıhhi tesisat sistemlerindeki bakır boruların bağlanmasında da lehim kullanılır. Konserve tenekeleri gibi sac metallerdeki bağlantılar, çatı izolasyonu ve yağmur dereleme olukları ve araba radyatörleri de geçmişte geleneksel olarak lehimlendiği gibi günümüzde de kısmen lehimlenmektedir. Mücevher parçalarının bağlanması ve tamirinde, küçük mekanik parçaların tutturulmasında da genellikle lehim kullanılır. Cam vitray yapımı da bir başka uygulama alanıdır.

Lehimleme dolgu malzemesi olarak farklı uygulamalar için çeşitli alaşımlar kullanılır. Örneğin elektronik devre montajında 63% kalay ve 37% kurşun, ötektik alaşımı (ya da performansı ötektik olana çok yakın 60/40) tercih edilir.

Ötektik malzeme bir sıcaklık aralığında değil belli bir sabit 'nokta'da erir ve esnek hal (plastik faz) geçirmediği için lehimlemede çeşitli üstünlükleri vardır. Ötektik olmayan bir alaşımda ise soğuma sırasında esnek haldeyken çok küçük kıpırdamalar bile lehimde çatlaklara ve dolayısıyla güvensiz bağlantılara yol açar. Ayrıca ötektik alaşım mümkün en düşük erime noktasına sahip olduğu için lehimleme sırasında parçalardaki gerilim en düşük düzeydedir.

En yaygın lehim alaşımları kalay/kurşun karışımlarıdır:

63/37: erime noktası 183 °C (361.4 °F) (ötektik)

60/40: erime aralığı 183–190 °C (361–374 °F)

50/50: erime aralığı 185–215 °C (365–419 °F)

### 🔎 Uygulama alanları

En yaygın lehimleme uygulaması baskı devrelerdeki (PCB) elektronik bileşenlerin montajıdır.Sıhhi tesisat sistemlerindeki bakır boruların bağlanmasında da lehim kullanılır. Konserve tenekeleri gibi sac metallerdeki bağlantılar, çatı izolasyonu ve yağmur dereleme olukları ve araba radyatörleri de geçmişte geleneksel olarak lehimlendiği gibi günümüzde de kısmen lehimlenmektedir. Mücevher parçalarının bağlanması ve tamirinde, küçük mekanik parçaların tutturulmasında da genellikle lehim kullanılır. Cam vitray yapımı da bir başka uygulama alanıdır.

### 🔎 Kullanılan malzeme ve araçlar

Lehimleme dolgu malzemesi olarak farklı uygulamalar için çeşitli alaşımlar kullanılır. Örneğin elektronik devre montajında 63% kalay ve 37% kurşun, ötektik alaşımı (ya da performansı ötektik olana çok yakın 60/40) tercih edilir.

Ötektik malzeme bir sıcaklık aralığında değil belli bir sabit 'nokta'da erir ve esnek hal (plastik faz) geçirmediği için lehimlemede çeşitli üstünlükleri vardır. Ötektik olmayan bir alaşımda ise soğuma sırasında esnek haldeyken çok küçük kıpırdamalar bile lehimde çatlaklara ve dolayısıyla güvensiz bağlantılara yol açar. Ayrıca ötektik alaşım mümkün en düşük erime noktasına sahip olduğu için lehimleme sırasında parçalardaki gerilim en düşük düzeydedir.

En yaygın lehim alaşımları kalay/kurşun karışımlarıdır:

63/37: erime noktası 183 °C (361.4 °F) (ötektik)

**Maddenin ana başlıkları:** Uygulama alanları · Kullanılan malzeme ve araçlar · Lehim tekniği · Lehimi çözmek · Dış Kaynaklar

**Komşu kavramlar:**

- [Metal](https://tr.wikipedia.org/wiki/Metal) — Metal (Latince: metallum, Yunanca: μέταλλον metallon), yüksek elektrik ve ısı iletkenliğine, kendine özgü parlaklığa ve kolay şekillendirilebilme özelliğine sahip; katyon oluşturma eğilimi yüksek olan ve oksijenle…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Lehimleme) · CC BY-SA 4.0 — Görsel: U.S. Air Force photo by Airman Jessica Struble · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Desoldering.jpg)*

---

## 3. Osiloskop

![Osiloskop](../../assets/lessons/oscilloscope.webp)

Osiloskop, elektriksel işaretlerin ölçülmesi ve değerlendirilmesi amacıyla kullanılan, en geniş ölçüm olanaklarına sahip cihazlardan biridir. Bir elektriksel işaretin dalga şekli, frekansı ve genliği gibi özelliklerinin aynı anda belirlenebilmesini sağlar. Dalga şeklini grafiksel olarak ekranda göstererek elektrik sinyalinin görselleştirilmesine imkân tanır. Ayrıca, sinyalin frekansı ve genliği hakkında da bilgi edinilmesini mümkün kılar. Osiloskoplar, yüksek iç direnclerinden dolayı ölçüm yapılan elektrik devresine her zaman paralel olarak bağlanır.

Katot Işınlı Tüp (Cathode Ray Tube) elektron üreten flaman ile elektron demetini fosforlu ekrana doğru odaklayıp hızlandıran düzenlerden meydana gelmektedir. Flaman elektron üretir ve katot tarafından yollanır. Katot etrafında bulunan ve negatif gerilim uygulanmış olan elektrot kontrol ızgarası adını alır. Pozitif gerilime sahip olan hızlandırma anotu tarafından çekilen elektronlar kontrol ızgarası deliğinden ışın haline gelerek ilerler. Katot odaklayıcı ve hızlandırıcı anotu meydana getirdiği düzeneğe elektron tabancası adı verilir. Elektron tabancasından çıkan elektronlar düşey ve yatay saptırma plaka çiftleri içinden geçer. Saptırma plakalara uygulanan gerilim ile elektron demetine sapma miktarı ayarlanabilir. Elektron demetinin hareket miktarı saptırma plakalara uygulanan gerilimle orantılıdır. Osiloskobu yatay saptırma plakalarına osiloskobun içinden üretilen rampa veya testere şeklinde gerilim uygular. Ekranda bir görüntü elde edebilmek için tarama işaretine uygulanması gerekir. Elektronlar yatay ve düşey plakalara uygulanan gerilimin fonksiyonu olarak hareket eder.

### 🔎 Sinyal görüntüleme

Katot Işınlı Tüp (Cathode Ray Tube) elektron üreten flaman ile elektron demetini fosforlu ekrana doğru odaklayıp hızlandıran düzenlerden meydana gelmektedir. Flaman elektron üretir ve katot tarafından yollanır. Katot etrafında bulunan ve negatif gerilim uygulanmış olan elektrot kontrol ızgarası adını alır. Pozitif gerilime sahip olan hızlandırma anotu tarafından çekilen elektronlar kontrol ızgarası deliğinden ışın haline gelerek ilerler. Katot odaklayıcı ve hızlandırıcı anotu meydana getirdiği düzeneğe elektron tabancası adı verilir. Elektron tabancasından çıkan elektronlar düşey ve yatay saptırma plaka çiftleri içinden geçer. Saptırma plakalara uygulanan gerilim ile elektron demetine sapma miktarı ayarlanabilir. Elektron demetinin hareket miktarı saptırma plakalara uygulanan gerilimle orantılıdır.

### 🔎 Osiloskopta Bulunan Fonksiyonlar ve Tuşlarının Görevleri

► POWER(On/Off) Düğmesi: Açma-kapamayı sağlar.

► Intens: Ekrandaki çizginin parlaklığını ayarlar.

► Focus: Ekrandaki çizginin uygun incelik görünürlükte olmasını sağlar.

►Vertical-Horizontal Position(düşey-yatay pozisyon): Bu düğmelerle tarama çizgilerinin yatay ve düşey doğrultudaki pozisyonları değiştirilir.

► Volt /div Düğmesi: Giriş duyarlılığını 5 mV/cm den 20 V/cm arasında seçer.

► Time /div Düğmesi: Zamanı 0,5 ms/cm ile 0,2 s/cm aralığında seçer.

► Holdoff: Taramalar arasındaki gecikme zamanını kontrol eder.

• Int(iç tetikleme): Ekranda görülen kanal 1 veya kanal 2 işaretini tetikleme işareti olarak seçer.

• Line: Şebeke frekansını tetikleme kaynağı olarak seçer.

• Ext(dış tetikleme): Bir işaretten uygulanacak olan işarete tetikleme işareti olarak seçer.

**Maddenin ana başlıkları:** Sinyal görüntüleme · Ne Ölçer? · Osiloskobun Parçaları · Osiloskopta Bulunan Fonksiyonlar ve Tuşlarının Görevleri · Osiloskop Ölçümleri

**Komşu kavramlar:**

- [Elektrik](https://tr.wikipedia.org/wiki/Elektrik) — Elektrik, elektrik yüküne sahip maddenin varlığı ve hareketiyle ilişkili fiziksel olaylar bütünüdür.
- [Frekans](https://tr.wikipedia.org/wiki/Frekans) — Frekans, sıklık veya titreşim sayısı bir olayın birim zaman (genel olarak 1 saniye) içinde hangi sıklıkla, kaç defa tekrarlandığının ölçümüdür, matematiksel ifadeyle çarpmaya göre tersi ise "periyot" olarak adlandırılır.
- [Sinyal](https://tr.wikipedia.org/wiki/Sinyal) — Sinyal (işaret), fiziksel değişkenlerin durumu hakkında bilgi taşıyan ve matematiksel olarak fonksiyon (İşlev) biçiminde gösterilen kavrama denir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Osiloskop) · CC BY-SA 4.0 — Görsel: Pittigrilli · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tektronix_Oscilloscope_475A.jpg)*

---

## 4. Breadboard

![Breadboard](../../assets/lessons/breadboard.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A breadboard, solderless breadboard, or protoboard is a construction base used to build semi-permanent prototypes of electronic circuits. Unlike a perfboard or stripboard, breadboards do not require soldering or destruction of tracks and are hence reusable. For this reason, breadboards are also popular with students and in technological education.

A variety of electronic systems may be prototyped by using breadboards, from small analog and digital circuits to complete central processing units (CPUs).

Compared to more permanent circuit connection methods, modern breadboards have high parasitic capacitance, relatively high resistance, and less reliable connections, which are subject to jostle and physical degradation. Signaling is limited to about 10 MHz, and even well below that frequency not everything works properly.

### 🔎 History

In the early days of radio, amateurs nailed bare copper wires or terminal strips to a wooden board (often literally a bread cutting board) and soldered electronic components to them. Sometimes a paper schematic diagram was first glued to the board as a guide to placing terminals, then components and wires were installed over their symbols on the schematic. Using thumbtacks or small nails as mounting posts was also common.

Breadboards have evolved over time with the term now being used for all kinds of prototype electronic devices. For example, US Patent 3,145,483, was filed in 1961 and describes a wooden plate breadboard with mounted springs and other facilities. US Patent 3,496,419, was filed in 1967 and refers to a particular printed circuit board layout as a Printed Circuit Breadboard. Both examples refer to and describe other types of breadboards as prior art.

### 🔎 Design

A modern solderless breadboard socket consists of a perforated block of plastic with numerous tin plated phosphor bronze or nickel silver alloy spring clips under the perforations. The clips are often called tie points or contact points. The number of tie points is often given in the specification of the breadboard.

The spacing between the clips (lead pitch) is typically 0.1 inches (2.54 mm). Integrated circuits (ICs) in dual in-line packages (DIPs) can be inserted to straddle the centerline of the block. Interconnecting wires and the leads of discrete components (such as capacitors, resistors, and inductors) can be inserted into the remaining free holes to complete the circuit. Where ICs are not used, discrete components and connecting wires may use any of the holes. Typically the spring clips are rated for 1 ampere at 5 volts and 0.333 amperes at 15 volts (5 watts).

**Maddenin ana başlıkları:** History · Design · Uses · Limitations · Alternatives

**Komşu kavramlar:**

- [Electronic circuit](https://en.wikipedia.org/wiki/Electronic_circuit) — An electronic circuit is composed of individual electronic components, such as resistors, transistors, capacitors, inductors and diodes, connected by conductive wires or traces through which electric current can flow.
- [Perfboard](https://en.wikipedia.org/wiki/Perfboard) — Perfboard is a material for prototyping electronic circuits.
- [Stripboard](https://en.wikipedia.org/wiki/Stripboard) — Stripboard is the generic name for a widely used type of electronics prototyping material for circuit boards characterized by a pre-formed 0.1 inches (2.54 mm) regular (rectangular) grid of holes, with wide parallel…
- [Soldering](https://en.wikipedia.org/wiki/Soldering) — Soldering (US:; UK: ) joins two metal surfaces using a filler metal called solder.
- [Central processing unit](https://en.wikipedia.org/wiki/Central_processing_unit) — A central processing unit (CPU), also known as a central processor, main processor, or simply processor, is the primary processor in a computer.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Breadboard) · CC BY-SA 4.0 — Görsel: Guhuru · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Breadboard.png)*

---

## 📝 Çalışma Soruları

1. **Elektronik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Elektronik** maddesinin «Elektronik devre türleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Elektronik** ile **Elektron** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Lehimleme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Lehimleme** maddesinin «Uygulama alanları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Lehimleme** ile **Metal** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Osiloskop** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Osiloskop** maddesinin «Sinyal görüntüleme» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Osiloskop** ile **Elektrik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Breadboard** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Breadboard** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Breadboard** ile **Electronic circuit** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Elektronik**, **Lehimleme**, **Osiloskop**, **Breadboard** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Elektronik Teknolojisi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Elektronik Teknolojisi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Elektronik Teknolojisi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Elektronik Teknolojisi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Elektronik Teknolojisi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Elektronik Teknolojisi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Elektronik Teknolojisi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
