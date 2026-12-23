[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Asansör Teknolojisi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Asansör** | Elevator | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Elisha Otis** | Elisha Otis | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Yürüyen merdiven** | Escalator | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Paternoster** | Paternoster lift | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Asansör Teknolojisi"])
    B --> K1["Asansör"]
    B --> K2["Elisha Otis"]
    K2 -.-> K2_1("Vermont")
    B --> K3["Yürüyen merdiven"]
    K3 -.-> K3_1("Merdiven")
    K3 -.-> K3_2("Elektrik")
    B --> K4["Paternoster"]
    K4 -.-> K4_1("Elevator")
    K4 -.-> K4_2("Filing cabinet")
```

---

## 1. Asansör

![Asansör](../../assets/lessons/elevator.webp)

Asansör, dikey olarak yük ve insan taşımada kullanılan bir araçtır. Daha yüksek ve derin yapıların yapılmasıyla, insanların ve yüklerin üst ve alt katlara ulaşabilmesi ihtiyacı asansörleri zorunlu kılmıştır.

19. yüzyılda bazı maden ocakları ve fabrikalarda, kömür ve gerekli maddelerin taşınmasında yük asansörleri kullanılıyordu. İnsanların can güvenliğini tehlikeye atmayan ilk asansörler 19. yüzyıl ortalarında yapıldı. Bu döneme kadar kentlerdeki yapılar insanların merdivenle yukarı çıkabileceği yükseklikte, en çok beş altı katlı yapılıyordu.

Bu güvenli asansörler buhar gücü ile çalışıyordu. Bu asansörlerde buhar makinesi bir tamburu döndürüyor, asansör kabinini çeken halat da tıpkı makaralı balık oltalarında olduğu gibi bu tamburun üzerine sarılıyordu. Asansörü Elisha Graves Otis icat etmiştir.

Asansör kelimesi Fransızca "ascenseur" kelimesinden türetilmiştir. Ascenseur, mekanik yükselme aracı anlamına gelmektedir. Bu kelimeyi ilk kullanan kişinin 1867 yılında Léon Edoux olduğu belirtilmiştir. Asansörün eş anlamlısı götürge sözcüğüdür.

Eski asansörlerde kullanılan halat sarmalı tambur sistemi, buhar makinesi yerine bir elektrik motoruyla döndürülerek bugün de bazı asansörler de uygulanır. Ama elektrikli asansörlerin çoğu artık çekmeli tiptedir. Bu asansörlerde, askı halatlarının bir ucuna asansör kabini, öbür ucuna da kabinin ağırlığını dengeleyen bir karşı ağırlık bağlanmıştır. Askı halatlardan her biri, asansör boşluğunun tepesine yerleştirilmiş bir kasnağın ya da makaranın üzerindeki ayrı bir yive oturur. Bir elektrik motoruyla çalışan bu makara döndükçe halatları hareket ettirir. Böylece asansör bir yöne doğru yol alırken karşı ağırlık ters yönde hareket eder.

### 🔎 Tarihçe

19. yüzyılda bazı maden ocakları ve fabrikalarda, kömür ve gerekli maddelerin taşınmasında yük asansörleri kullanılıyordu. İnsanların can güvenliğini tehlikeye atmayan ilk asansörler 19. yüzyıl ortalarında yapıldı. Bu döneme kadar kentlerdeki yapılar insanların merdivenle yukarı çıkabileceği yükseklikte, en çok beş altı katlı yapılıyordu.

Bu güvenli asansörler buhar gücü ile çalışıyordu. Bu asansörlerde buhar makinesi bir tamburu döndürüyor, asansör kabinini çeken halat da tıpkı makaralı balık oltalarında olduğu gibi bu tamburun üzerine sarılıyordu. Asansörü Elisha Graves Otis icat etmiştir.

### 🔎 Elektrikli Asansörler

Eski asansörlerde kullanılan halat sarmalı tambur sistemi, buhar makinesi yerine bir elektrik motoruyla döndürülerek bugün de bazı asansörler de uygulanır. Ama elektrikli asansörlerin çoğu artık çekmeli tiptedir. Bu asansörlerde, askı halatlarının bir ucuna asansör kabini, öbür ucuna da kabinin ağırlığını dengeleyen bir karşı ağırlık bağlanmıştır. Askı halatlardan her biri, asansör boşluğunun tepesine yerleştirilmiş bir kasnağın ya da makaranın üzerindeki ayrı bir yive oturur. Bir elektrik motoruyla çalışan bu makara döndükçe halatları hareket ettirir. Böylece asansör bir yöne doğru yol alırken karşı ağırlık ters yönde hareket eder.

Bugünün asansörleri, kabinin çok hızlı inip çıkmasını ve en üst ya da en alt kat hizasını çıkmasını ve en üst ya da en alt kat hizasını geçmesini önleyen birçok güvenlik düzeneğiyle donatılmıştır.

**Maddenin ana başlıkları:** Tarihçe · Etimoloji · Elektrikli Asansörler · Elektronik Denetimli Asansörler

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Asans%C3%B6r) · CC BY-SA 4.0 — Görsel: Another Believer · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Spalding_Building,_Portland,_Oregon_(2012)_-_15.JPG)*

---

## 2. Elisha Otis

![Elisha Otis](../../assets/lessons/elisha_otis.webp)

Elisha Graves Otis (3 Ağustos 1811, Halifax-Vermont – 7 Nisan 1861), asansör güvenlik cihazının mucididir.

Otis, Halifax-Vermont'ta Stephen Otis ve Phoebe Glynn'de doğdu. 19 yaşında evden ayrıldı ve sonunda Troy, New York beş yıl yaşadığı yerde vagon şoförü olarak çalıştı. 1834'te Susan A. Houghton ile evlendi. Charles ve Norton adında iki çocukları oldu. O yılın ilerleyen zamanlarında Otis neredeyse onu öldüren korkunç bir zatürre vakası geçirdi, ancak karısını ve üç yaşındaki oğlunu Green River üzerindeki Vermont Tepeleri'ne taşımak için yeterli parayı kazandı. Kendi değirmen'ini tasarladı ve inşa etti ancak bundan yeterince para kazanamadı, bu yüzden onu bir kereste fabrikası'na dönüştürdü ancak yine de müşteri çekmedi. Sonra sahip olduğu ikinci oğlu olduğu için, oldukça yetenekli olduğu vagonlar ve arabalar yapmaya başladı. Karısı daha sonra öldü ve Otis'i biri 8 yaşında, diğeri bebeklik döneminde iki oğluyla bıraktı.

34 yaşında ve yeni bir başlangıç umuduyla evlendi ve Albany, New York'a taşındı. Otis Tingely için oyuncak bebek yapımcısı olarak çalıştı. Bir zanaatkar olarak yetenekli ve sadece on iki oyuncak yapmak için bütün gün çalışmaktan bıktı, bir robot döndürücü icat etti ve patentini aldı. Elle yapılandan dört kat daha hızlı karyola üretebilirdi (günde yaklaşık elli). Patronu ona ikramiye verdi. Otis daha sonra kendi işini kurdu. Kiraladığı binada trenleri anında durdurabilecek güvenlik freni ve otomatik ekmek pişirme fırını tasarlamaya başladı. Bir güç kaynağı için kullandığı dere, tatlı su temini için Albany şehri tarafından yönlendirilince işsiz kaldı.

### 🔎 İlk yıllar

Otis, Halifax-Vermont'ta Stephen Otis ve Phoebe Glynn'de doğdu. 19 yaşında evden ayrıldı ve sonunda Troy, New York beş yıl yaşadığı yerde vagon şoförü olarak çalıştı. 1834'te Susan A. Houghton ile evlendi. Charles ve Norton adında iki çocukları oldu. O yılın ilerleyen zamanlarında Otis neredeyse onu öldüren korkunç bir zatürre vakası geçirdi, ancak karısını ve üç yaşındaki oğlunu Green River üzerindeki Vermont Tepeleri'ne taşımak için yeterli parayı kazandı. Kendi değirmen'ini tasarladı ve inşa etti ancak bundan yeterince para kazanamadı, bu yüzden onu bir kereste fabrikası'na dönüştürdü ancak yine de müşteri çekmedi. Sonra sahip olduğu ikinci oğlu olduğu için, oldukça yetenekli olduğu vagonlar ve arabalar yapmaya başladı. Karısı daha sonra öldü ve Otis'i biri 8 yaşında, diğeri bebeklik döneminde iki oğluyla bıraktı.

### 🔎 Başarı ve aksilik

34 yaşında ve yeni bir başlangıç umuduyla evlendi ve Albany, New York'a taşındı. Otis Tingely için oyuncak bebek yapımcısı olarak çalıştı. Bir zanaatkar olarak yetenekli ve sadece on iki oyuncak yapmak için bütün gün çalışmaktan bıktı, bir robot döndürücü icat etti ve patentini aldı. Elle yapılandan dört kat daha hızlı karyola üretebilirdi (günde yaklaşık elli). Patronu ona ikramiye verdi. Otis daha sonra kendi işini kurdu. Kiraladığı binada trenleri anında durdurabilecek güvenlik freni ve otomatik ekmek pişirme fırını tasarlamaya başladı. Bir güç kaynağı için kullandığı dere, tatlı su temini için Albany şehri tarafından yönlendirilince işsiz kaldı.

1851'de önce tamirci olarak çalışmak için Bergen City, New Jersey'e (şimdi Jersey City'nin bir parçasıdır), sonra karyola fabrikasına dönüştürmesi gereken terk edilmiş bir kereste fabrikası'na yönetici olarak Yonkers, New York'a taşındı.

**Maddenin ana başlıkları:** İlk yıllar · Başarı ve aksilik · Kalıcı başarı · Son yılları ve ölümü · Mirası

**Komşu kavramlar:**

- [Vermont](https://tr.wikipedia.org/wiki/Vermont) — Vermont, Amerika Birleşik Devletleri'nin kuzeydoğusundaki New England bölgesinde yer alan, denize kıyısı olmayan bir eyalettir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Elisha_Otis) · CC BY-SA 4.0 — Görsel: Unknown authorUnknown author · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Elisha_OTIS_1854.jpg)*

---

## 3. Yürüyen merdiven

![Yürüyen merdiven](../../assets/lessons/escalator.webp)

Yürüyen merdiven, basamakları sürekli olarak dönen bir düzenek üzerine yerleştirilmiş, elektrikle çalışan merdivendir. İnsanları yukarı ya da aşağı taşımaya yararlar. Asansörlere göre daha fazla insan taşıyabilirler. Başlıca kullanım alanları oteller, alışveriş merkezleri, tren ve metro istasyonları ile havaalanlarıdır.

Terim olarak yürüyen merdiven anlamına gelen İngilizce "Escalator" ismi ilk kez 1912'de Otis Asansör Şirketi tarafından bir reklam broşünde kullanılmıştır. 9 Ağustos 1859'da ilk yürüyen merdiven patenti "Revolving Stairs (orj İngilizce:Dönen Merdivenler) ismiyle Nathan Ames tarafından 25076 Birleşik Devletkler Pantent Numarası ile Amerika'da alınmıştır. Bu tasarımda yürüyen merdiven, tırnaklı basamakların tahrik edilmesi prensibine dayanmaktaydı ve sabit trabzanlara sahipti. Ancak bu patent ile üretim yapılmamıştır.

1800'lü yılların sonuna kadar hiçbir hareketli merdivene patent verilmedi. Daha sonra verilen üç patent ise 1891 Jesse W. Reno, 1892 George H. Wheeler ve 1898 Charles D. Seeberger tarafından alındı. 15 Mart 1892'de yürüyen merdivenin mucidi Jesse W. Reno (Amerikan İç Savaşı generallerinden Jesse L. Reno'nun oğlu), buluşu için patent aldı. Bu taşıma aracının ilk örneği, patent tarihinden 3 yıl sonra (Eylül 1895) New York'taki Coney Island eğlence merkezinde, 25 derecelik eğimli bir düzenekle kullanıma sunuldu. Yaklaşık 6 yıl sonra Otis Asansör Şirketi, Reno'yla yaptığı anlaşmayla ticari bir ürün olarak yürüyen merdiveni de ürün yelpazesine kattı. Şirket ilk yürüyen merdivenini, 1900'de Fransa'da düzenlenen Paris Dünya Fuarı'nda sergiledi ve ardından yürüyen merdiveni ilk kez Philadelphia'daki çok katlı bir mağazaya kurdu.

### 🔎 Tarih

Terim olarak yürüyen merdiven anlamına gelen İngilizce "Escalator" ismi ilk kez 1912'de Otis Asansör Şirketi tarafından bir reklam broşünde kullanılmıştır. 9 Ağustos 1859'da ilk yürüyen merdiven patenti "Revolving Stairs (orj İngilizce:Dönen Merdivenler) ismiyle Nathan Ames tarafından 25076 Birleşik Devletkler Pantent Numarası ile Amerika'da alınmıştır. Bu tasarımda yürüyen merdiven, tırnaklı basamakların tahrik edilmesi prensibine dayanmaktaydı ve sabit trabzanlara sahipti. Ancak bu patent ile üretim yapılmamıştır.

1800'lü yılların sonuna kadar hiçbir hareketli merdivene patent verilmedi. Daha sonra verilen üç patent ise 1891 Jesse W. Reno, 1892 George H. Wheeler ve 1898 Charles D. Seeberger tarafından alındı. 15 Mart 1892'de yürüyen merdivenin mucidi Jesse W. Reno (Amerikan İç Savaşı generallerinden Jesse L. Reno'nun oğlu), buluşu için patent aldı.

**Maddenin ana başlıkları:** Tarih

**Komşu kavramlar:**

- [Merdiven](https://tr.wikipedia.org/wiki/Merdiven) — Merdiven, (Farsça: Nerdubân) birbirinden farklı yükseklikte bulunan iki yüzeyi eğimli ya da dik basamaklar yardımıyla birbirine bağlayan mimari yapı.
- [Elektrik](https://tr.wikipedia.org/wiki/Elektrik) — Elektrik, elektrik yüküne sahip maddenin varlığı ve hareketiyle ilişkili fiziksel olaylar bütünüdür.
- [Asansör](https://tr.wikipedia.org/wiki/Asans%C3%B6r) — Asansör, dikey olarak yük ve insan taşımada kullanılan bir araçtır.
- [Otel](https://tr.wikipedia.org/wiki/Otel) — Otel, kısa süreli konaklama için ücret karşılığında hizmet veren bir tesistir.
- [Tren](https://tr.wikipedia.org/wiki/Tren) — Tren, raylar üzerinde bir ya da birkaç lokomotif tarafından çekilen veya itilen vagonlardan oluşan ulaşım aracı.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Y%C3%BCr%C3%BCyen_merdiven) · CC BY-SA 4.0 — Görsel: Chepry 💬 (Andrzej Barabasz) 📷 🇵🇱 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Metro_Centrum_Nauki_Kopernik_Schody-AB.jpg)*

---

## 4. Paternoster

![Paternoster](../../assets/lessons/paternoster_lift.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A paternoster (,, or ) or paternoster lift is a passenger elevator, consisting of a chain of open compartments, each usually designed for two people, that move slowly in a loop up and down inside a building without stopping. Passengers can step on or off at any floor.

The same technique is also used for filing cabinets to store documents or for small spare parts, as well as for carpet and vinyl roll, or tyres, in storage/display/dispensing machines. The smaller belt manlift, consisting of an endless belt with steps and rungs, but no compartments, is also sometimes called a paternoster.

The name paternoster ("Our Father", the first two words of the Lord's Prayer in Latin) was originally applied to the device because the elevator is in the form of a loop and is thus similar to rosary beads used as an aid in reciting prayers.

Construction of paternosters was stopped in the mid-1970s out of concern for safety, but many examples remain. By far, most remaining paternosters are in Europe, with 230 examples in Germany and 68 in the Czech Republic. Only three have been identified outside Europe, one each in Malaysia, Sri Lanka and Peru.

### 🔎 History

British architect Peter Ellis obtained a patent in July 1866 for "an improved lift, hoist, or mechanical elevator" with two shafts and subsequently installed the first elevators that could be described as paternoster lifts in Oriel Chambers in Liverpool in 1868. This patent lapsed in July 1873. Another was used in 1876 to transport parcels at the General Post Office in London. In 1878, British engineer Frederick Hart obtained a patent on the paternoster. In 1884, the engineering firm of J & E Hall of Dartford, Kent, installed its first "Cyclic Elevator", using Hart's patent, in a London office block, and the firm is generally considered the company first involved in regular construction of the lifts.

The newly built Dovenhof in Hamburg was inaugurated in 1886. The prototype of the Hamburg office buildings equipped with the latest technology also had a paternoster.

### 🔎 Safety

Paternoster elevators are intended only for transporting people. Accidents have occurred when they have been misused for transporting large items such as ladders or library trolleys. Their overall rate of accidents is estimated as 30 times higher than conventional elevators. A representative of the Union of Technical Inspection Associations stated that Germany saw an average of one death per year due to paternosters prior to 2002, at which point many of them were made inaccessible to the general public.

Because the accident risk is much greater than for conventional elevators, the construction of new paternosters is no longer allowed in many countries. In 2012, an 81-year-old man was killed when he fell into the shaft of a paternoster in the Dutch city of The Hague. Elderly people, disabled people and children are most vulnerable.

**Maddenin ana başlıkları:** History · Safety · Surviving examples

**Komşu kavramlar:**

- [Elevator](https://en.wikipedia.org/wiki/Elevator) — An elevator (North American English, Philippine English) or lift (Commonwealth English except Canada) is a machine that vertically transports people or freight between levels.
- [Filing cabinet](https://en.wikipedia.org/wiki/Filing_cabinet) — A filing cabinet (or sometimes file cabinet in American English) is a piece of office furniture for storing paper documents in file folders.
- [Belt manlift](https://en.wikipedia.org/wiki/Belt_manlift) — A belt manlift, or manlift, is a device for moving passengers between floors of a building.
- [Lord's Prayer](https://en.wikipedia.org/wiki/Lord%27s_Prayer) — The Lord's Prayer, also known by its incipit Our Father (Greek: Πάτερ ἡμῶν, romanized: Páter ēmôn; Latin: Pater Noster), is a central Christian prayer attributed to Jesus.
- [Latin](https://en.wikipedia.org/wiki/Latin) — Latin (lingua Latina or Latinum) is a classical language belonging to the Italic branch of the Indo-European languages.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Paternoster_lift) · CC BY-SA 4.0 — Görsel: Helfmann · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Paternoster.png)*

---

## 📝 Çalışma Soruları

1. **Asansör** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Asansör** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Elisha Otis** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Elisha Otis** maddesinin «İlk yıllar» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Elisha Otis** ile **Vermont** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Yürüyen merdiven** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Yürüyen merdiven** maddesinin «Tarih» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Yürüyen merdiven** ile **Merdiven** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Paternoster** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Paternoster** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Paternoster** ile **Elevator** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Asansör**, **Elisha Otis**, **Yürüyen merdiven**, **Paternoster** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Asansör Teknolojisi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Asansör Teknolojisi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Asansör Teknolojisi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Asansör Teknolojisi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Asansör Teknolojisi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Asansör Teknolojisi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Asansör Teknolojisi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
