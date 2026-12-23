[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Raylı Sistemler İşletmeciliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Demiryolu taşımacılığı operasyonları** | Rail transport operations | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Tren istasyonu** | Train station | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Train dispatcher** | Train dispatcher | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Metro** | Rapid transit | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 4.824 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Raylı Sistemler İşletmeciliği"])
    B --> K1["Demiryolu taşımacılığı operasyonları"]
    K1 -.-> K1_1("Altyapı")
    K1 -.-> K1_2("Lokomotif")
    B --> K2["Tren istasyonu"]
    K2 -.-> K2_1("Tren")
    K2 -.-> K2_2("Gar")
    B --> K3["Train dispatcher"]
    K3 -.-> K3_1("Rail transport")
    K3 -.-> K3_2("Rail transport company")
    B --> K4["Metro"]
    K4 -.-> K4_1("Kentsel alan")
    K4 -.-> K4_2("Otobüs")
```

---

## 1. Demiryolu taşımacılığı operasyonları

![Demiryolu taşımacılığı operasyonları](../../assets/lessons/rail_transport_operations.webp)

Demiryolu taşımacılığı operasyonları, demiryolunun günlük operasyonlarıdır. Bir demiryolunun iki ana bileşeni vardır: altyapı (hat, raylar, istasyonlar, yük tesisleri, viyadükler, tüneller) ve demiryolu araçları (yolcu vagonları, lokomotifler, yük vagonları).

Bu iki bileşenin mülkiyeti ve işletimi yere göre değişmektedir. Bazı yerlerde (özellikle Kuzey Amerika'nın büyük bölümünde) özel demiryolu şirketleri hem altyapının hem de demiryolu araçlarının sahibi ve işletmecisidir (örneğin, Union Pacific). Birleşik Krallık'ta altyapı Network Rail'in mülkiyetinde ve bakımındayken, demiryolu araçları büyük ölçüde özel demiryolu şirketlerine aittir ve onlar tarafından işletilmektedir. Çin Demiryolları ve Fransa Demiryolları gibi ulusallaştırılmış demiryolu sistemlerine sahip ülkelerde, hem altyapı hem de demiryolu araçları doğrudan veya dolaylı olarak ulusal hükümete aittir ve onun tarafından işletilmektedir.

**Komşu kavramlar:**

- [Altyapı](https://tr.wikipedia.org/wiki/Altyap%C4%B1) — Altyapı; bir yapı, kent ve ülke için gerekli olan yol, su, elektrik, gaz, kanalizasyon, peyzaj, çevre ve ulaşım gibi donanımların tümü.
- [Lokomotif](https://tr.wikipedia.org/wiki/Lokomotif) — Lokomotif, raylar üstünde bir vagon dizisini çekmede kullanılan buharla ya da bir motorla çalışan makinedir.
- [Network Rail](https://tr.wikipedia.org/wiki/Network_Rail) — Network Rail, Birleşik Krallık merkezli bir demiryolu altyapı şirketidir.
- [Boji](https://tr.wikipedia.org/wiki/Boji) — Boji, Demiryolu taşıtlarının bir bileşenidir.
- [Demiryolu hattı](https://tr.wikipedia.org/wiki/Demiryolu_hatt%C4%B1) — Demiryolu hattı, raylar, bağlantı elemanları, traversler ve balast ile alttaki alt kattan oluşan bir yapıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Demiryolu_ta%C5%9F%C4%B1mac%C4%B1l%C4%B1%C4%9F%C4%B1_operasyonlar%C4%B1) · CC BY-SA 4.0 — Görsel: Andrewrabbott · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:37800_of_Rail_Operations_Group_at_Derby_02.jpg)*

---

## 2. Tren istasyonu

![Tren istasyonu](../../assets/lessons/train_station.webp)

Tren istasyonu, trenlerin yolcu veya yük alıp bırakmak için düzenli olarak durdukları demiryolu tesisidir. Genellikle en az bir platform ve bilet satışı ile bekleme odalarının olduğu bir istasyon binasına sahiptir. Daha büyük tren istasyonları gar olarak adlandırılır.

Tren istasyonları hemzemin, yer altında veya yerden yüksekte olabilir. Mevcut olması durumunda kesişen tren hatları ile otobüs, metro ya da tramvay gibi diğer ulaşım hatlarına aktarma yapılabilir.

Dünyadaki bilinen ilk tren istasyonu, Swansea, Galler'de 1807'de hizmete giren The Mount Tren İstasyonu'dur.

Gar (Merkezî istasyon): Bir şehirde birden fazla tren istasyonunun bulunmasına rağmen merkez istasyon diğerlerinden büyüklük farkı gösterir. Bunun yanında peron sayısı genelde daha fazladır ve şehirdeki diğer istasyonların aksine aktarmalı yolculuk daha kolaydır ve böylece "Aktarma İstasyonu" olarak da adlandırılabilir.

Bölgesel istasyon: Şehir semtlerinde veya küçük şehirlerde bulunan ve sadece banliyö veya her istasyonda duran trenlerin ama hızlı veya yüksek hızlı trenlerin durmadığı istasyonlar, örneğin "Durak".

Aktarma istasyonu: Yolcu ve eşyaların bir trenden başka bir trene veya bir vagondan başka bir vagona aktarılmasını yapan istasyonlara denir. Aktarma yapılırken yolcu ve eşyaların gidecekleri yönlere dikkat edilmelidir. Aktarma istasyonlarında doğrudan tren teşkili yapılmaz.

Kavşak istasyonu: Değişik yönlerden gelen demir yollarının bir noktada birleştiği istasyonlara denir (Eskişehir Garı, Afyonkarahisar gibi).

Banliyö istasyonu: Şehir içi yolcu taşımasını kolaylaştırmak amacıyla ve kısa aralıklarla kurulmuş ve sadece banliyö trenlerine hizmet veren istasyonlara denir (Kartal, Gazi ve Şirinyer gibi).

### 🔎 İstasyon türleri

Gar (Merkezî istasyon): Bir şehirde birden fazla tren istasyonunun bulunmasına rağmen merkez istasyon diğerlerinden büyüklük farkı gösterir. Bunun yanında peron sayısı genelde daha fazladır ve şehirdeki diğer istasyonların aksine aktarmalı yolculuk daha kolaydır ve böylece "Aktarma İstasyonu" olarak da adlandırılabilir.

Bölgesel istasyon: Şehir semtlerinde veya küçük şehirlerde bulunan ve sadece banliyö veya her istasyonda duran trenlerin ama hızlı veya yüksek hızlı trenlerin durmadığı istasyonlar, örneğin "Durak".

Aktarma istasyonu: Yolcu ve eşyaların bir trenden başka bir trene veya bir vagondan başka bir vagona aktarılmasını yapan istasyonlara denir. Aktarma yapılırken yolcu ve eşyaların gidecekleri yönlere dikkat edilmelidir. Aktarma istasyonlarında doğrudan tren teşkili yapılmaz.

**Maddenin ana başlıkları:** Tarihçe · İstasyon türleri · Resimler

**Komşu kavramlar:**

- [Tren](https://tr.wikipedia.org/wiki/Tren) — Tren, raylar üzerinde bir ya da birkaç lokomotif tarafından çekilen veya itilen vagonlardan oluşan ulaşım aracı.
- [Gar](https://tr.wikipedia.org/wiki/Gar) — Gar, ana tren istasyonu veya merkezî tren istasyonu, (Almanca: Hauptbahnhof, İngilizce: Central station), on dokuzuncu yüzyılın ikinci yarısında, başlangıçta şehir merkezlerinin kenarına inşa edilen tren…
- [Demiryolu ulaşımı](https://tr.wikipedia.org/wiki/Demiryolu_ula%C5%9F%C4%B1m%C4%B1) — Bir yerden bir yere madeni bir yol üzerinde, mekanik bir güçle hareket ettirilen araçlar içinde, insan ve eşya taşımasını temin eden tesislerin hepsine birden demiryolu denir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Tren_istasyonu) · CC BY-SA 4.0 — Görsel: Diliff · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gare_Du_Nord_Interior,_Paris,_France_-_Diliff_(cropped).jpg)*

---

## 3. Train dispatcher

![Train dispatcher](../../assets/lessons/train_dispatcher.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A train dispatcher (US), rail traffic controller (Canada), train controller (Australia), train service controller (Singapore) or signaller (UK), is employed by a rail transport company to direct and facilitate the movement of trains over an assigned territory, which is usually part, or all, of a railroad operating division. The dispatcher is also responsible for cost effective movement of trains and other on-track railroad equipment to optimize physical (trains) and human resource (crews) assets.

Charles Minot, a Division Superintendent on the Erie Railroad is credited with the first effort to control the movement of a train beyond the rule book and operating timetable, when, in September 1851, he sent a telegram to a railroad employee at another location directing that all trains be held at that point until the train Minot was riding could arrive.

From that beginning, a system of train dispatching evolved. The operating rule book, later standardized for all railroads, contained the basic rules for the operation of trains, such as the meaning of the all fixed, audible and hand signals; the form, format and meaning of train orders; and the duties and obligations of each class of employee. The operating, or official, timetable established train numbers and schedules; meeting points for those trains; showed the length of passing tracks at each station as well as indicating the locations where train orders might be issued and contained a variety of other information which might be necessary or useful to train crews operating trains over the territory covered.

### 🔎 History

Charles Minot, a Division Superintendent on the Erie Railroad is credited with the first effort to control the movement of a train beyond the rule book and operating timetable, when, in September 1851, he sent a telegram to a railroad employee at another location directing that all trains be held at that point until the train Minot was riding could arrive.

From that beginning, a system of train dispatching evolved. The operating rule book, later standardized for all railroads, contained the basic rules for the operation of trains, such as the meaning of the all fixed, audible and hand signals; the form, format and meaning of train orders; and the duties and obligations of each class of employee.

### 🔎 By country

In Australia train dispatchers are known as Train/Network controllers. Most train controllers are employed by such government organisations as the Australian Rail Track Corporation, the Public Transport Authority of Western Australia, Queensland Rail and Sydney Trains. Others are the employees of privately operated railways such as those found in the Pilbara region. The mining giants BHP, Fortescue, Rio Tinto and Roy Hill, all operate their own networks from Remote Operation Centres and employ large numbers of train controllers.

In Canada a train dispatcher is known as a rail traffic controller (RTC). The two biggest employers of rail traffic controllers are Canadian National and Canadian Pacific.

**Maddenin ana başlıkları:** History · By country

**Komşu kavramlar:**

- [Rail transport](https://en.wikipedia.org/wiki/Rail_transport) — Rail transport (also known as train transport) is a mode of transport using wheeled vehicles running on tracks, which usually consist of two parallel steel rails.
- [Rail transport company](https://en.wikipedia.org/wiki/Rail_transport_company) — A rail transport company is a company active within the rail industry.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Train_dispatcher) · CC BY-SA 4.0 — Görsel: Petr Štefek · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bohumin_US_20080803.jpg)*

---

## 4. Metro

![Metro](../../assets/lessons/rapid_transit.webp)

Metro, genellikle kentsel alanlarda bulunan yüksek kapasiteli toplu taşıma türüdür. Otobüslerden, fünikülerden veya tramvaylardan farklı olarak, genellikle metro sistemleri özel bir geçiş hakkı üzerinde çalışan, yayalar veya diğer araçlar tarafından erişilemeyen ve tünellerde bulunan demiryollarıdır.

Metro için yeraltında istasyon olarak metro istasyonu kurulur. Metro sistemlerine ilişkin modern hizmetler, genellikle demiryolu hattında elektrikli çoklu birimler kullanılarak istasyonlar arasındaki belirlenmiş hatlarda sağlanmaktadır. Bazı sistemler güdümlü lastik tekerlekler, manyetik raylı tren (maglev) veya monoray kullanır. İstasyonlar tipik olarak trenlerin içinde basamak bulunmayan yüksek platformlara sahiptir ve tren ile platform arasındaki boşlukları en aza indirmek için özel yapım trenler gerektirir. Tipik olarak diğer toplu ulaşım araçlarıyla entegredirler ve genellikle aynı toplu taşıma yetkilileri tarafından işletilirler. Bazı hızlı toplu taşıma sistemlerinde, hızlı bir toplu taşıma hattı ile bir yol arasında veya iki hızlı toplu taşıma hattı arasında hemzemin kesişmeler bulunur. Ayrıca, metro ile otobüsün birleşimi ile ortaya çıkmış bir toplu taşıma olan metrobüs de mevcuttur.

Dünyanın ilk hızlı ulaşım sistemi, Metropolitan Demiryolu'ydu. 1863'te buharlı lokomotifler kullanılarak açıldı ve şu anda Londra Metrosu'nun bir parçasını oluşturur, kısmen yer altında bulunur. 1868'de New York, başlangıçta statik buhar motorları kullanan kablolu bir hat olan yükseltilmiş Batı Yakası ve Yonkers Patent Demiryolunu açtı.

2021 itibarıyla Çin, dünyada en fazla hızlı ulaşım sistemine sahip ülkedir; sayıları 40'tır ve 4.500 km'den (2.800 mil) fazla yol üzerinde çalışmaktadır.

### 🔎 Türkiye'de metro

1875 yılında Fransız mühendis Eugene Henri Gavand tarafından ilk kez Karaköy - Beyoğlu istikametinde ilk raylı sistem kuruldu. Bu, İstanbul'un ve Osmanlı Devleti'nin ilk metro sistemidir. 1980'li yıllarda İstanbul'un metro altyapısı hızla gelişmeye başlamıştır. Şu an Türkiye'de işletmede olan metro sistemleri Adana Metrosu, Ankara Metrosu, BursaRay, İstanbul Metrosu, İzmir Metrosu olup inşa hâlinde olan metrolar ise Kocaeli Metrosu'dur. Planlanan metro projesi ise Gaziantep Metrosu'dur.

**Maddenin ana başlıkları:** Türkiye'de metro

**Komşu kavramlar:**

- [Kentsel alan](https://tr.wikipedia.org/wiki/Kentsel_alan) — Kentsel alan, kentsel yığışım, kentsel yığılma, kent-bölge, kent aglomerasyonu, toplu yerleşim bölgesi, toplu yerleşim alanı veya metropoliten alan, yüksek nüfus yoğunluğuna ve yapılı bir altyapıya sahip bir yerleşimdir.
- [Otobüs](https://tr.wikipedia.org/wiki/Otob%C3%BCs) — Otobüs, sürücü dahil 17 kişiden fazla yolcu kapasitesi olan motorlu kara taşıtıdır.
- [Füniküler](https://tr.wikipedia.org/wiki/F%C3%BCnik%C3%BCler) — Füniküler, bir dağ veya tepe gibi dik eğimli bir araziye döşenen, bir demiryolu hattı boyunca yer alan noktaları birbirine bağlayan bir tür kablolu demiryolu sistemidir.
- [Tramvay](https://tr.wikipedia.org/wiki/Tramvay) — Tramvay, genel olarak yerleşim yerleri içerisinde insan taşımacılığında kullanılan, kara yolunda tekerlekleri raylar üzerinde hareket eden toplu ulaşım aracıdır.
- [Tünel](https://tr.wikipedia.org/wiki/T%C3%BCnel) — Tünel, uluslararası literatürde anlaşma sağlanmış bir tanımı olmamakla birlikte; genel anlamıyla yer altından kazı yapılarak oluşturulan geçitlerdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Metro) · CC BY-SA 4.0 — Görsel: LERK · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Seoul-metro-2009-20180916-103548.jpg)*

---

## 📝 Çalışma Soruları

1. **Demiryolu taşımacılığı operasyonları** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Demiryolu taşımacılığı operasyonları** ile **Altyapı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Tren istasyonu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Tren istasyonu** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Tren istasyonu** ile **Tren** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Train dispatcher** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Train dispatcher** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Train dispatcher** ile **Rail transport** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Metro** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Metro** maddesinin «Türkiye'de metro» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Metro** ile **Kentsel alan** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Demiryolu taşımacılığı operasyonları**, **Tren istasyonu**, **Train dispatcher**, **Metro** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Raylı Sistemler İşletmeciliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Raylı Sistemler İşletmeciliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Raylı Sistemler İşletmeciliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Raylı Sistemler İşletmeciliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Raylı Sistemler İşletmeciliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Raylı Sistemler İşletmeciliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Raylı Sistemler İşletmeciliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
