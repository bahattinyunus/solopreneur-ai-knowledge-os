[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Siber Savunma ve Elektronik Harp — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Elektronik harp** | Electronic warfare | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 4.454 |
| 2 | **Radar** | Radar | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 533.034 |
| 3 | **Siber savaş** | Cyberwarfare | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 12.540 |
| 4 | **Radar jamming and deception** | Radar jamming and deception | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 3.227 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Siber Savunma ve Elektronik Harp"])
    B --> K1["Elektronik harp"]
    K1 -.-> K1_1("Elektronik")
    K1 -.-> K1_2("Savaş")
    B --> K2["Radar"]
    K2 -.-> K2_1("Radyo dalgaları")
    K2 -.-> K2_2("Kerteriz")
    B --> K3["Siber savaş"]
    K3 -.-> K3_1("Bilgisayar güvenliği")
    K3 -.-> K3_2("Güvenlik duvarı")
    B --> K4["Radar jamming and deception"]
    K4 -.-> K4_1("Radar")
    K4 -.-> K4_2("Electronic countermeasure")
```

---

## 1. Elektronik harp

![Elektronik harp](../../assets/lessons/electronic_warfare.webp)

Elektronik savaş veya elektronik harp, askerî terminolojiye radyo dalgalarının kullanımı ve bir ordunun taktik teknolojik üstünlüğünün savaşın sonucunda belirleyici rol oynamaya başlaması ile girmiş bir harp terimidir. Genel olarak, çeşitli tekniklerin kullanımı ile elektromanyetik tayfın düşman güçlerince kullanımını tamamen engellerken bir taraftan dost güçlerce kullanımını askerî amaçlara en uygun şekilde, azami yararı sağlayacak hale getirmeyi hedefler. Elektronik savaş kendi içinde üç ana bölümde incelenebilir; elektronik destek, elektronik saldırı ve elektronik savunma. 2020’li yıllarda elektronik harp, insansız hava araçları, uydu tabanlı seyrüsefer sistemleri, radar ağları ve taktik veri bağlarının yaygınlaşmasıyla modern çatışmalarda daha görünür hale gelmiştir. Modern çatışmalarda haberleşme ve seyrüsefer sinyallerinin karıştırılması, radarların aldatılması ve insansız sistemlerin bağlantılarının kesilmesi, fiziksel imha kadar belirleyici sonuçlar doğurabilmektedir. Özellikle Rusya-Ukrayna Savaşı, GNSS karıştırma ve İHA bağlantılarının bastırılması gibi elektronik harp uygulamalarının cephe hattındaki etkisini görünür hale getirmiştir.

### 🔎 Elektronik destek

Elektronik destek, elektromanyetik tayfın pasif olarak kullanımı ile savaş bölgesindeki dost ve düşman ünitelerinin konumları, hareket yönleri, hızları, ateş güçleri, kendi aralarındaki haberleşmenin içeriği gibi taktik açıdan önemli, zaman-kritik istihbarat verilerinin, düşmanın yaydığı sinyallerin yakalanıp analiz edilmesi yolu ile edinilerek güvenli kanallardan ilgili komuta kontrol veya harp birimlerine aktarılmasından oluşur. Bu istihbarat karargâh veya siyasal düzeyinde makrostratejik kararların alınmasında rol olabileceği gibi, savaş alanında anlık taktik seçimlerde, saldırının yönü ve gücünün belirlenmesi, savunma kademelerinin organizasyonu ve derinliğinin kararlaştırılması gibi ünite düzeyinde de kullanılabilir.

Elektronik destek genellikle pasif olarak icra edildiği ve herhangi bir elektromanyetik iz yaratılmadığı için bu aktiviteler düşman güçleri tarafından da fark edilemez.

### 🔎 Elektronik saldırı

Elektronik saldırı, askerî güç ve teknolojik altyapı kullanılarak düşman güçlerinin radyo dalgaları ve radar frekans bandı başta olmak üzere, elektromanyetik tayfı kullanmalarının engellenmesi, bu suretle seyrüsefer, hedef tespit, takip, telekomünikasyon ve istihbarat paylaşım yeteneklerinin azaltılması, komuta zincirini oluşturan halkaların birbiri ile elektronik haberleşmesinin engellenmesidir. Elektronik saldırı aktif veya pasif olarak icra edilebilir.

**Maddenin ana başlıkları:** Elektronik destek · Elektronik saldırı · Elektronik savunma

**Komşu kavramlar:**

- [Elektronik](https://tr.wikipedia.org/wiki/Elektronik) — Elektronik, elektronları ve diğer elektrik yüklü parçacıkları yönlendiren cihazları tasarlamak, oluşturmak ve çalıştırmak için fizik prensiplerini inceleyen ve uygulayan bir bilim ve mühendislik disiplinidir.
- [Savaş](https://tr.wikipedia.org/wiki/Sava%C5%9F) — Savaş veya harp; ülkeler, hükûmetler, bloklar ya da bir ülke içerisindeki toplumlar, isyancılar veya milisler gibi büyük gruplar arasında gerçekleşen silahlı çatışmaya denir.
- [Asker](https://tr.wikipedia.org/wiki/Asker) — Asker; orduda görevli, erden mareşale kadar rütbeye sahip kişi.
- [Askerî terminoloji](https://tr.wikipedia.org/wiki/Asker%C3%AE_terminoloji) — Askerî terminoloji, askerî örgüt ve çeşitli ordu mensupları tarafından kullanılan kelimeler ve kısaltmalardır.
- [Radyo dalgaları](https://tr.wikipedia.org/wiki/Radyo_dalgalar%C4%B1) — Radyo dalgaları, radyo frekansı ile gerçekleşen elektromanyetik dalgalardır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Elektronik_harp) · CC BY-SA 4.0 — Görsel: U.S. Space Force photo by Tech. Sgt. Luke Kitterman · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:BLACK_SKIES_22-_STARCOM_debuts_new_cyber_warfare_exercise_(7426228).jpeg)*

---

## 2. Radar

![Radar](../../assets/lessons/radar.webp)

Radar, radyo dalgalarının yansıması yardımıyla uzaktaki nesneleri ve bu nesnelerin hız, kerteriz ve mesafesini tespit eden cihazdır. Radar, RAdio Detection And Ranging (radyo ile tespit etme ve menzil tayini) sözcüklerinin akronimidir.

Radarlar; kullanım alanlarına göre hava ve deniz radarları olmak üzere ikiye ayrılır. Hava radarları; askeri (stratejik) meteorolojik, astronomik, hava limanlarında ve uçaklarda kullanılır. Deniz radarları; askeri ve ticari gemilerde kullanılır. Radarlar çalıştığı frekans bandına göre de isimlendirilebilmektedir.

Alman mühendis Christian Hülsmeyer elektromanyetik dalgalar ile gemilerin yerini belirlemekte kullanılabilen icadını tescil ettirmek için 1904 yılında Almanya ve İngiltere'de patent başvurusunda bulundu.

30 Nisan 1904 tarihinde Kraliyet Patent Dairesi, Christian Hülsmeyer tarafından geliştirilen, "uzaktaki metal nesnelerin yerini bir gözlemciye bildiren" cihazı 165 546 Nolu belge ile tescil etti.

Patent belgesinde bir yansıma sayesinde, gelmekte olan bir gemiyi tespit eden bir buharlı geminin resmi yer almaktadır. Ren nehrinde yapılan bir denemeyle cihazın kullanılabilirliği kanıtlandı. Daha sonra savaşın doğurduğu ihtiyaçlar ve zorlamalar sonunda geliştirilmiştir.

Radar, elektromanyetik enerji darbelerini yandaki şekilde görüldüğü gibi sesin yansımasına benzer bir şekilde kullanır. Radyo dalgaları ile taşınan enerji nesneye ulaşır ve tekrar nesneden yansıyarak geri döner. Enerjinin buradan küçük bir kısmı yansır ve radara geri gelir. Dönen bu bölüme aynen ses terminolojisinde olduğu gibi "yankı" adı verilir. Radar seti yankıyı yansıtan nesnenin yön ve mesafesini tespit etmek için kullanır.

### 🔎 Tarihçe

Alman mühendis Christian Hülsmeyer elektromanyetik dalgalar ile gemilerin yerini belirlemekte kullanılabilen icadını tescil ettirmek için 1904 yılında Almanya ve İngiltere'de patent başvurusunda bulundu.

30 Nisan 1904 tarihinde Kraliyet Patent Dairesi, Christian Hülsmeyer tarafından geliştirilen, "uzaktaki metal nesnelerin yerini bir gözlemciye bildiren" cihazı 165 546 Nolu belge ile tescil etti.

Patent belgesinde bir yansıma sayesinde, gelmekte olan bir gemiyi tespit eden bir buharlı geminin resmi yer almaktadır. Ren nehrinde yapılan bir denemeyle cihazın kullanılabilirliği kanıtlandı. Daha sonra savaşın doğurduğu ihtiyaçlar ve zorlamalar sonunda geliştirilmiştir.

### 🔎 Çalışma prensibi

Radar, elektromanyetik enerji darbelerini yandaki şekilde görüldüğü gibi sesin yansımasına benzer bir şekilde kullanır. Radyo dalgaları ile taşınan enerji nesneye ulaşır ve tekrar nesneden yansıyarak geri döner. Enerjinin buradan küçük bir kısmı yansır ve radara geri gelir. Dönen bu bölüme aynen ses terminolojisinde olduğu gibi "yankı" adı verilir. Radar seti yankıyı yansıtan nesnenin yön ve mesafesini tespit etmek için kullanır.

c ışık hızı ve t yansıma zamanı olmak üzere bir cismin radara olan menzili (R) şu formül ile bulunur:

Bir alıcı verici düzeninden oluşan radar, bir cismin varlığını tayin etme, bulunduğu yön ve uzaklığı ölçme işlevlerini yerine getirir. Radar cihazları temel olarak bir sinyal üreteci, bir verici, bir alıcı ve bir veya daha çok antenden oluşur.

**Maddenin ana başlıkları:** Tarihçe · Çalışma prensibi · Havacılıkta kullanımı

**Komşu kavramlar:**

- [Radyo dalgaları](https://tr.wikipedia.org/wiki/Radyo_dalgalar%C4%B1) — Radyo dalgaları, radyo frekansı ile gerçekleşen elektromanyetik dalgalardır.
- [Kerteriz](https://tr.wikipedia.org/wiki/Kerteriz) — Kerteriz, herhangi bir cismin yönü ile esas alınan yön arasındaki açıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Radar) · CC BY-SA 4.0 — Görsel: US Army · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Radar_antenna.jpg)*

---

## 3. Siber savaş

![Siber savaş](../../assets/lessons/cyberwarfare.webp)

Siber savaş, bir devletin, başka bir devletin bilgisayar sistemlerine veya ağlarına hasar vermek ya da kesinti yaratmak üzere gerçekleştirilen sızma faaliyetleridir.

Zararlı yazılım (virüs, truva atı, solucan vb.)

Siber güvenlik ile ilgili kurumlar şunlardır: Türkiye Cumhuriyeti Ulaştırma ve Altyapı Bakanlığı, Bilgi Teknolojileri ve İletişim Kurumu, Siber Güvenlik Kurulu, TÜBİTAK, TSK Siber Savunma Merkezi Başkanlığı.

Millî Güvenlik Kurulunun 27 Ekim 2010 tarihli bildirisinde "Siber tehdidin global düzeyde ulaştığı boyut ve bu tehdidin ulusal güvenliğe etkileri kapsamlı surette ele alınmıştır. Bu bağlamda, siber tehdidin engellenebilmesi açısından millî düzeyde yürütülen çalışmalar değerlendirilmiştir." denmiştir. 29 Eylül 2011 tarihinde "Siber Güvenlik Çalıştayı" düzenlenmiştir. 25-26 Ocak 2012 tarihlerinde "Siber Güvenlik Hukuku Çalıştayı" düzenlenmiştir.

Amerika Birleşik Devletleri'nin siber güvenlikle ilgilenen kurumları şunlardır: USCYBERCOM, National Security Agency, Department of Homeland Security, Federal Bureau of Investigation.

Çin Halk Cumhuriyeti, 2011 yılında Mavi Ordu isimli siber savaş biriminin varlığını açıklamıştır.

2001 yılında Voronezh'da profesyonel siber korsanlık eğitimi veren Voronezh Askerî Telsiz-Elektrik Elektronik Enstitüsü kurulmuştur. Rusya Federal Güvenlik Servisi, Rusya'nın en önemli siber güvenlik birimidir.

İngiltere Kasım 2011'de The UK Cyber Security Strategy:Protecting and promoting the UK in a digital world 25 Ekim 2013 tarihinde Wayback Machine sitesinde arşivlendi. isimli siber güvenlik belgesini ortaya koymuştur. Bu kapsamda siber güvenlik için 2009-2013 yılları arasında 650 milyon Sterlin bütçe ayrılmıştır.

### 🔎 Ülkelerin kabiliyetleri

Siber güvenlik ile ilgili kurumlar şunlardır: Türkiye Cumhuriyeti Ulaştırma ve Altyapı Bakanlığı, Bilgi Teknolojileri ve İletişim Kurumu, Siber Güvenlik Kurulu, TÜBİTAK, TSK Siber Savunma Merkezi Başkanlığı.

Millî Güvenlik Kurulunun 27 Ekim 2010 tarihli bildirisinde "Siber tehdidin global düzeyde ulaştığı boyut ve bu tehdidin ulusal güvenliğe etkileri kapsamlı surette ele alınmıştır. Bu bağlamda, siber tehdidin engellenebilmesi açısından millî düzeyde yürütülen çalışmalar değerlendirilmiştir." denmiştir. 29 Eylül 2011 tarihinde "Siber Güvenlik Çalıştayı" düzenlenmiştir. 25-26 Ocak 2012 tarihlerinde "Siber Güvenlik Hukuku Çalıştayı" düzenlenmiştir.

Amerika Birleşik Devletleri'nin siber güvenlikle ilgilenen kurumları şunlardır: USCYBERCOM, National Security Agency, Department of Homeland Security, Federal Bureau of Investigation.

### 🔎 Siber savaşta olabilecekler

Nükleer tesislerde, petrol ve doğalgaz hatlarında sorun çıkabilir.

Hava kontrol sisteminin kaybedilmesi sonucu uçaklar havada çarpışabilir. Uydu sistemlerinin ele geçirilmesi uyduların düşmesine ya da yörüngeden çıkmasına sebep olur.

Elektronik bankacılık durursa bankalardan ve ATM'lerden para çekilemez.

Metro, tren hatları ve trafik ışıklarının arızalanması büyük kazalara yol açabilir.

Elektrik dağıtım şebekesine yapılan olası bir saldırı durumunda elektrikle çalışan hiçbir alet kullanılamaz.

**Maddenin ana başlıkları:** Saldırı türleri · Ülkelerin kabiliyetleri · Siber savaşta olabilecekler

**Komşu kavramlar:**

- [Bilgisayar güvenliği](https://tr.wikipedia.org/wiki/Bilgisayar_g%C3%BCvenli%C4%9Fi) — Bilgisayar güvenliği, bilgisayar sistemlerinin ve bu sistemlerde işlenen bilgilerin yetkisiz erişim, kullanım, değiştirme, ifşa, kesinti ve yok edilmeye karşı korunmasıyla ilgili önlem ve süreçleri kapsar.
- [Güvenlik duvarı](https://tr.wikipedia.org/wiki/G%C3%BCvenlik_duvar%C4%B1) — Güvenlik duvarı veya ateş duvarı, (İngilizce: Firewall), güvenlik duvarı yazılımı, bir kural kümesi temelinde ağa gelen giden paket trafiğini kontrol eden donanım tabanlı ağ güvenliği sistemidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Siber_sava%C5%9F) · CC BY-SA 4.0 — Görsel: U.S. Army Cyber Command · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cyber_support_to_1st_Cavalry_Division_at_National_Training_Center_(47019434371).jpg)*

---

## 4. Radar jamming and deception

![Radar jamming and deception](../../assets/lessons/radar_jamming_and_deception.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Radar jamming and deception is a form of electronic countermeasures (ECMs) that intentionally sends out radio frequency signals to interfere with the operation of radar by saturating its receiver with noise or false information. Concepts that blanket the radar with signals so its display cannot be read are normally known as jamming, while systems that produce confusing or contradictory signals are known as deception, but it is also common for all such systems to be referred to as jamming.

There are two general classes of radar jamming, mechanical and electronic. Mechanical jamming entails reflecting enemy radio signals in various ways to provide false or misleading target signals to the radar operator. Electronic jamming works by transmitting additional radio signals towards enemy receivers, making it difficult to detect real target signals, or take advantage of known behaviors of automated systems like radar lock-on to confuse the system.

Various Electronic counter-countermeasures (ECCMs) can sometimes help radar operators maintain target detection despite jamming.

### 🔎 Mechanical jamming

Mechanical jamming is caused by devices that reflect or re-reflect radar energy back to the radar to produce false target returns on the operator's scope. Mechanical jamming devices include chaff, corner reflectors, and decoys.

Chaff is made of different length metallic strips, which reflect different frequencies, to create a large area of false returns in which a real contact would be difficult to detect. Modern chaff is usually aluminum-coated glass fibers of various lengths. Their extremely low weight and small size allow them to form a dense, long-lasting cloud of interference. This cloud is only effective in the range cell that it occupies. The slow movement of the chaff (compared to a flying target) makes it easily discriminated, based on the lacking Doppler shift. Ships, on the other hand, can benefit greatly from a slow-moving chaff cloud.

### 🔎 Electronic jamming

Electronic jamming is a form of electronic warfare where jammers radiate interfering signals toward an enemy's radar, blocking the receiver with highly concentrated energy signals. The two main technique styles are noise techniques and repeater techniques. The three types of noise jamming are spot, sweep, and barrage.

Spot jamming or spot noise occurs when a jammer focuses all of its power on a single frequency. This overwhelms the reflection of the original radar signal off the targets, the "skin return" or "skin reflection", making it impossible to pick out the target on the radar display. This technique is only useful against radars that broadcast on a single frequency, and can be countered by changing the frequency or other operational parameters like the pulse repetition frequency (PRF) so the jammer is no longer broadcasting on the same frequency or at the right times.

**Maddenin ana başlıkları:** Mechanical jamming · Electronic jamming · Inadvertent jamming · Countermeasures · Stealth · Interference · Jamming police radar · Jamming in nature

**Komşu kavramlar:**

- [Radar](https://en.wikipedia.org/wiki/Radar) — Radar is a system that uses radio waves to determine the distance (ranging), direction (azimuth and elevation angles), and radial velocity of objects relative to the site.
- [Electronic countermeasure](https://en.wikipedia.org/wiki/Electronic_countermeasure) — An electronic countermeasure (ECM) is an electrical or electronic device designed to trick or deceive radar, sonar, or other detection systems, like infrared (IR) or lasers.
- [Radio](https://en.wikipedia.org/wiki/Radio) — Radio is the technology of communicating using radio waves.
- [Frequency](https://en.wikipedia.org/wiki/Frequency) — Frequency is the number of occurrences of a repeating event per unit of time.
- [Radar lock-on](https://en.wikipedia.org/wiki/Radar_lock-on) — Lock-on is a feature of many radar systems that allow it to automatically follow a selected target.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Radar_jamming_and_deception) · CC BY-SA 4.0 — Görsel: U.S. Air Force · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:AGM-88_and_AIM-9_on_Tornado.jpg)*

---

## 📝 Çalışma Soruları

1. **Elektronik harp** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Elektronik harp** maddesinin «Elektronik destek» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Elektronik harp** ile **Elektronik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Radar** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Radar** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Radar** ile **Radyo dalgaları** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Siber savaş** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Siber savaş** maddesinin «Saldırı türleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Siber savaş** ile **Bilgisayar güvenliği** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Radar jamming and deception** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Radar jamming and deception** maddesinin «Mechanical jamming» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Radar jamming and deception** ile **Radar** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Elektronik harp**, **Radar**, **Siber savaş**, **Radar jamming and deception** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Siber Savunma ve Elektronik Harp Terminolojisi, Spektrum Dili ve Hazırlık](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Elektromanyetik Spektrum Fiziği, Radar Denklemi ve Siber Tehdit Temelleri](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Sinyal İşleme, Bilişsel EW ve Taktik Siber Savunma Sistemleri](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Bilişsel Elektronik Harp, RF-Siber Füzyon ve İleri Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Elektronik Harp (EW), Bilişsel Radar Karıştırıcılar ve Sayısal RF Bellek (DRFM) Mimarisi](04_Arastirma_ve_Bitirme/arastirma_elektronik_harp_ve_bilissel_radar_karistiricilar.md)
- [Lisansüstü ve Akademik Kariyer — Lisansüstü Savunma Literatürü, Bilişsel EW ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Savunma Standartları, Askeri Akreditasyonlar ve Endüstriyel Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
