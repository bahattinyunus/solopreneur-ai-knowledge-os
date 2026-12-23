[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Raylı Sistemler Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Yüksek hızlı demiryolu** | High-speed rail | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Demiryolu ulaşımı** | Rail transport | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Demiryolu hattı** | Railway track | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Demiryolu sinyalizasyon sistemi** | Railway signalling | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Raylı Sistemler Mühendisliği"])
    B --> K1["Yüksek hızlı demiryolu"]
    K1 -.-> K1_1("İngilizce")
    K1 -.-> K1_2("Raylı taşıt")
    B --> K2["Demiryolu ulaşımı"]
    K2 -.-> K2_1("Yol")
    K2 -.-> K2_2("Travers")
    B --> K3["Demiryolu hattı"]
    K3 -.-> K3_1("Travers")
    K3 -.-> K3_2("Raylı taşıt")
    B --> K4["Demiryolu sinyalizasyon sistemi"]
    K4 -.-> K4_1("Railway")
    K4 -.-> K4_2("Railway signal")
```

---

## 1. Yüksek hızlı demiryolu

![Yüksek hızlı demiryolu](../../assets/lessons/high_speed_rail.webp)

Yüksek hızlı demiryolu (YHD) (İngilizce: High-speed rail (HSR)), kendine özgü ray sistemi ve bu sisteme entegre özel raylı taşıtları ile geleneksel demiryolu trafiğinden önemli ölçüde daha hızlı ulaşıma imkân tanıyan demiryolu taşımacılığı türüdür. Dünya çapında bir tek geçerli standart tanım bulunmamakla birlikte, 250 kilometre bölü saat (160 mph) ve üstü hıza uygun yeni demiryolu hatları ve 200 kilometre bölü saat (120 mph) ve üstü hıza uygun geliştirilmiş mevcut demiryolu hatları yaygın olarak yüksek hızlı demiryolu olarak kabul edilir.

İlk yüksek hızlı demiryolu hattı olan Tōkaidō Shinkansen, 1964'te Japonya'da hizmete girmiştir ve bu hat yaygın olarak Şinkansen (Japonca: 新幹線, romanize: Shinkansen (Yeni Ana Hat)) ya da Hızlı Tren (Bullet Train) olarak da bilinmektedir. Yüksek hızlı trenler çoğunlukla, büyük bir kurp yarıçapı ile tasarlanarak standart hat açıklıklı (1435 mm) sürekli kaynaklı raylarla inşa edilen, tamamen kendilerine özel ya da kademeli olarak geçiş üstünlüğüne sahip oldukları ortak yüksek hızlı demiryolu hatlarında sefer yaparlar. Japonya, İspanya, Hindistan gibi ülkelerde -neredeyse- sadece standart hat açıklıklı (1435 mm) yüksek hızlı demiryolu hatları bulunmaktadır. Bununla birlikte, eskiden Rus İmparatorluğu'nun bir parçası olan ve geniş hat açıklıklı (Rus (1524 mm)) demiryolu hatlarına sahip olan Rusya, Özbekistan gibi ülkeler Rus hat açıklıklı (1524 mm) yüksek hızlı demiryolu ağı geliştirmeye çalışmışlardır.

### 🔎 Tanımlar

Yüksek hızlı demiryolu kavramını tanımlamak için dünya çapında birçok farklı tanım kullanılmaktadır.

Avrupa Birliği tarafından yayımlanan Trans-Avrupa yüksek hızlı demiryolu ağı'nın birlikte işletilebilirliğine ilişkin 23 Temmuz 1996 tarih ve 96/48/EC sayılı Konsey Direktifi'nin Ek 1. maddesinde yüksek hızlı demiryolu şu şekilde tanımlanmaktadır:

Altyapı: Yüksek hız için özel olarak inşa edilen ve/veya mevcut demiryolu hatlarının geliştirilmesiyle oluşturulan yüksek hıza uygun demiryolu hatları.

En düşük hız limiti: Özel olarak inşa edilen demiryolu hatlarında asgari 250 kilometre bölü saat (160 mph) ve geliştirilen mevcut hatlarda yaklaşık 200 kilometre bölü saat (120 mph) hız. Demiryolu araçlarının yüksek hızlı olarak kabul edilebilmesi için hattın en az bir bölümünde en az 200 kilometre bölü saat (120 mph) hıza ulaşabilmesi gerekir.

### 🔎 Tarihçe

Demiryolu taşımacılığı, hızlı kara taşımacılığının ilk şeklidir ve 20. yüzyılın başlarından motorlu taşıtların ve yolcu uçaklarının geliştirilmesine kadar uzun mesafeli yolcu taşımacılığı üzerinde etkili bir tekele sahip olmuştur. Hız, demiryolu taşımacılığı için her zaman önemli bir faktör olmuştur ve sürekli olarak daha yüksek hızlara ulaşılmaya ve seyahat süreleri kısaltılmaya çalışılmıştır. 19. yüzyılın sonlarında demiryolu taşımacılığı, bugünkü yüksek hızlı olmayan trenlere oranla çok da yavaş değildi ve birçok demiryolu şirketi düzenli olarak 100 kilometre bölü saat (62 mph) ortalama hıza sahip nispeten hızlı ekspres trenler işletilmekteydi.

**Maddenin ana başlıkları:** Tanımlar · Tarihçe · Ağ · Yüksek hızlı yük demiryolu · Araç stoğu · Diğer ulaşım yöntemleriyle karşılaştırma · Kazalar · Yolcu sayısı

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Raylı taşıt](https://tr.wikipedia.org/wiki/Rayl%C4%B1_ta%C5%9F%C4%B1t) — Raylı taşıt, bir ray üzerinde hareket eden herhangi bir taşıttır.
- [Tōkaidō Shinkansen](https://tr.wikipedia.org/wiki/T%C5%8Dkaid%C5%8D_Shinkansen) — Tōkaidō Shinkansen (Japonca: 東海道新幹線), Japonya'da Central Japan Railway Company tarafından işletilen bir shinkansen demiryolu hattıdır.
- [Japonya](https://tr.wikipedia.org/wiki/Japonya) — Japonya, Doğu Asya'da yer alan bir ada ülkesidir.
- [Şinkansen](https://tr.wikipedia.org/wiki/%C5%9Einkansen) — Şinkansen (Japonca: 新幹線 Shinkansen; "yeni ana hat"), Japonya'da Japan Railways tarafından işletilen yüksek hızlı demiryolu ağıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Y%C3%BCksek_h%C4%B1zl%C4%B1_demiryolu) · CC BY-SA 4.0 — Görsel: MaedaAkihiko · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:N700a-Mt.Fuji.jpg)*

---

## 2. Demiryolu ulaşımı

![Demiryolu ulaşımı](../../assets/lessons/rail_transport.webp)

Bir yerden bir yere madeni bir yol üzerinde, mekanik bir güçle hareket ettirilen araçlar içinde, insan ve eşya taşımasını temin eden tesislerin hepsine birden demiryolu denir.

Buradan demiryolunun bir bütün olduğu, sadece, ray, travers ve balasttan ibaret bulunmadığı, istasyon binalarının, köprü ve tünellerin, lokomotif depolarının, telgraf, telefon direkleri ve benzerlerinin de demiryolunun bir parçası olduğu ve tarifte sözü geçen taşıma işine yardımcı her tesisin aynı şekilde demiryolunun bir kolunu teşkil ettiği anlaşılır. Bu tariften iyi bir demiryolunda sadece yolun iyi nitelikte olmasının yeterli olmayacağı, bütün tesislerin aynı şekilde iyi olmasının gerektiği, dolayısıyla bunu temin etmenin de çok büyük masraflara yol açacağı kendiliğinden anlaşılır.

Traversler üzerine özel tertibatla bağlanan rayların ucuca eklenmesi ile, elde olunan paralel iki demir şerit, en basit şekliyle bir demiryolu olur. Burada ray dizileri arasındaki iç yüzlerden ölçülen uzaklığa hattın açıklığı veya ekartman denir.

George Stephenson'un yaptığı ilk yolda bu açıklık 4 fit 8½ inç = 1435 mm idi. Bundan sonra başkaları tarafından yapılan hatlarda farklı açıklıklar kullanıldı. Ve kısa zamanda Birleşik Krallık'ta yedi muhtelif açıklıkta demiryolu meydana geldi, bir hattan diğerine geçişte meydana gelen zorluklar sebebiyle bu keyfiliğe son verme lüzumunu duyan hükûmet 1846'da çıkarılan bir kanunla bunu yaptı ve standart açıklık olarak 1435 mm kabul edildi.

### 🔎 Tarihi

Arkeologlar Mısır'daki bir piramitin yakınında M.Ö. 2600 yıllarında yapıldığı sanılan bronz ray kalıntılarını gün ışığına çıkarmışlardır. Piramidin yapımında kullanılan taşların ocaklardan taşınmasında bu raylardan yararlanıldığı sanılmaktadır. Mısır'da kullanılan ray örneğinden, lokomotif yapımının gerçekleşmesine dek binlerce yılın geçmesi gerekmiştir. Bu süre içinde raylar, özellikle maden ocaklarında, hayvanların ya da insanların ağır maddelerle yüklü araçları daha kolay çekmelerini sağlamak amacıyla kullanılmıştır. Bu raylar genellikle tahtadan kimi zaman da rayın dayanıklılığını artırmak amacıyla metallerle kaplanarak yapılmaktaydı. İlk demir ray 1738 yılında İngiltere'de, Cumberland'daki bir maden ocağında kullanılmıştır. Demiryollarındaki asıl gelişim ise buhar makinelerinin gelişmesi ile olmuştur.

### 🔎 Osmanlı İmparatorluğu'nda demiryolları

Osmanlı İmparatorluğu'nda ilk demiryolu, imparatorluğa tabi olan Mısır'da yapılmıştır. 1851'de Kahire ile liman kenti İskenderiye arasında demiryolu yapılması planlanmıştır. Bu hattın ilk kısmı İskenderiye ile Kafr El-zayt arasında 1854'te hizmete girmiştir. İskenderiye - Kahire hattının tamamı ise 1856'da açılmıştır. Anadolu'daki ilk demiryolu hattı ise İngilizler tarafından İzmir ile Aydın arasında yapılmıştır. Hattın ilk bölümü İzmir - Gaziemir arasında 30 Ekim 1858'de hizmete girmiştir. 1 Temmuz 1866'da ise İzmir - Aydın demiryolu hattının tamamı hizmete girmiştir.

**Maddenin ana başlıkları:** Tarihi · Osmanlı İmparatorluğu'nda demiryolları · Türkiye Cumhuriyeti'nde demiryolları

**Komşu kavramlar:**

- [Yol](https://tr.wikipedia.org/wiki/Yol) — Yol; ulaşımda kullanılan, uzun bir şerit şeklindeki sert yüzey.
- [Travers](https://tr.wikipedia.org/wiki/Travers) — Travers, demiryolu raylarındaki raylar için dikdörtgen şeklinde bir destektir.
- [Köprü](https://tr.wikipedia.org/wiki/K%C3%B6pr%C3%BC) — Köprü, nehir ve vadi gibi geçilmesi güç bir engelin iki kıyısını bağlayan veya herhangi bir engelle ayrılmış iki yakayı birbirine bağlayan veya trafik akımının, başka bir trafik akımını kesmeden üstten geçmesini…
- [Lokomotif](https://tr.wikipedia.org/wiki/Lokomotif) — Lokomotif, raylar üstünde bir vagon dizisini çekmede kullanılan buharla ya da bir motorla çalışan makinedir.
- [Telgraf](https://tr.wikipedia.org/wiki/Telgraf) — Telgraf, iki merkez arasında, kararlaştırılmış işaretlerin yardımıyla yazılı haberlerin veya belgelerin iletimini sağlayan bir telekomünikasyon düzenidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Demiryolu_ula%C5%9F%C4%B1m%C4%B1) · CC BY-SA 4.0 — Görsel: Carl Chapman from Phoenix · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Alaska_Railroad_oil_train_at_Nenna.jpg)*

---

## 3. Demiryolu hattı

![Demiryolu hattı](../../assets/lessons/railway_track.webp)

Demiryolu hattı, raylar, bağlantı elemanları, traversler ve balast ile alttaki alt kattan oluşan bir yapıdır. Demiryolu hattı, raylı taşıtların tekerlekleri üzerinde dönebilecekleri güvenilir bir yüzey sağlayarak hareket etmesini sağlar. Elektrikli trenlerin veya elektrikli tramvayların geçtiği şeritler, üstten elektrik güç hattı veya ilave elektrikli ray gibi bir elektrifikasyon sistemi ile donatılmıştır.

Raylar çelikten imal edilmiş ve demiryolu araçlarının teker yüklerini karşılamak, tekerlere kılavuzluk etmek ve demiryolu araçlarına düzgün bir sürüş yüzeyi sağlamak için kullanılan yapı elemanlarıdır.

Not: HH: "Head-Hardened" (Mantarı Sertleştirilmiş), HSH: "Special Head Hardened"

Tekerlek yüklerinden kaynaklanan eğilme ve burulma yüklerine,

Sıcaklık değişimlerinin ve demiryolu araçlarının frenleme, ivmelenme hareketlerinin yol açtığı boylamasına yüklere maruz kalırlar.

Raylar, ray-tekerlek temasının yol açtığı aşağıdaki etkilere karşı dirençli olmalıdır;

Yeterli yükseklikte akma/çekme dayanımı ve sertlik

Yüzey kalitesinin yüksek olması özelliklerini taşıması beklenmelidir.

Ray standardı olarak kullanılan EN 13674-1 içerisinde sertlik değerleri 200 Brinell ile 440 Brinell arasında değişen 9 adet perlitik ray sınıfı tanımlanmıştır.

EN13674-1 standardının 5 nolu tablosunda ise ray çeliklerinin kimyasal kompozisyonları ile mekanik özellikleri tanımlanmıştır. Ray çeliği olarak sıklıkla kullanılan bazı çeliklerin eriyik kompozisyonlarına dair tolerans aralıkları şu şekildedir

Alaşım elementlerinin ray çeliği özelliklerine olan etkisi

Karbon(C): Karbon çelik içerisindeki en önemli alaşım elementidir. Karbon içeriğinin artışı çeliğin mekanik dayanımını ve sertliğini artırır.

### 🔎 Raylar

Raylar çelikten imal edilmiş ve demiryolu araçlarının teker yüklerini karşılamak, tekerlere kılavuzluk etmek ve demiryolu araçlarına düzgün bir sürüş yüzeyi sağlamak için kullanılan yapı elemanlarıdır.

Not: HH: "Head-Hardened" (Mantarı Sertleştirilmiş), HSH: "Special Head Hardened"

Tekerlek yüklerinden kaynaklanan eğilme ve burulma yüklerine,

Sıcaklık değişimlerinin ve demiryolu araçlarının frenleme, ivmelenme hareketlerinin yol açtığı boylamasına yüklere maruz kalırlar.

Raylar, ray-tekerlek temasının yol açtığı aşağıdaki etkilere karşı dirençli olmalıdır;

Yeterli yükseklikte akma/çekme dayanımı ve sertlik

Yüzey kalitesinin yüksek olması özelliklerini taşıması beklenmelidir.

Ray standardı olarak kullanılan EN 13674-1 içerisinde sertlik değerleri 200 Brinell ile 440 Brinell arasında değişen 9 adet perlitik ray sınıfı tanımlanmıştır.

### 🔎 Makinalı ray alın kaynağı

Demiryollarında araçların üzerinde ilerlediği rayların her iki uçlarının diğer raylarla birleştiği yerlerin özel kaynak makineleri ile birbirine kaynatılmasıdır. Bu sayede raylar üzerinden araçlar geçerken bu birleşme yerlerinde oluşan sesler ve sarsıntılar engellenmiş olur. Kaynak sırasında her iki ray başı bu özel makine içerisinde yüksek bir ısıda ergime noktasına kadar ısıtılır. Ergime noktasında öndeki ray 4–5 cm civarında arkadaki rayın içerisine çekilir ve ardından ısıtma işlemi durdurulur. Doğal soğuma gerçekleşip raylar soğuduğunda ise kaynak yapılan yer kalın ve ince taşlama ile düzeltilir.

**Maddenin ana başlıkları:** Raylar · Makinalı ray alın kaynağı

**Komşu kavramlar:**

- [Travers](https://tr.wikipedia.org/wiki/Travers) — Travers, demiryolu raylarındaki raylar için dikdörtgen şeklinde bir destektir.
- [Raylı taşıt](https://tr.wikipedia.org/wiki/Rayl%C4%B1_ta%C5%9F%C4%B1t) — Raylı taşıt, bir ray üzerinde hareket eden herhangi bir taşıttır.
- [Tramvay](https://tr.wikipedia.org/wiki/Tramvay) — Tramvay, genel olarak yerleşim yerleri içerisinde insan taşımacılığında kullanılan, kara yolunda tekerlekleri raylar üzerinde hareket eden toplu ulaşım aracıdır.
- [Demiryolu elektrifikasyon sistemi](https://tr.wikipedia.org/wiki/Demiryolu_elektrifikasyon_sistemi) — Demiryolu elektrifikasyonu, trenlerin hareketini sağlamak için elektrik enerjisinin kullanılmasıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Demiryolu_hatt%C4%B1) · CC BY-SA 4.0 — Görsel: Australian National Railways Commission employee · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Australian_National_Railways_track_with_concrete_sleepers.jpg)*

---

## 4. Demiryolu sinyalizasyon sistemi

![Demiryolu sinyalizasyon sistemi](../../assets/lessons/railway_signalling.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Railway signalling (British English), or railroad signaling (American English), is a system used to control the movement of railway traffic. Trains move on fixed rails, making them uniquely susceptible to collision. This susceptibility is exacerbated by the enormous weight and inertia of a train, which makes it difficult to quickly stop when encountering an obstacle. In the UK, the Regulation of Railways Act 1889 introduced a series of requirements on matters such as the implementation of interlocked block signalling and other safety measures as a direct result of the Armagh rail disaster in that year.

Most forms of train control involve movement authority being passed from those responsible for each section of a rail network (e.g. a signalman or stationmaster) to the train crew. The set of rules and the physical equipment used to accomplish this determine what is known as the method of working (UK), method of operation (US) or safe-working (Aus.). Not all these methods require the use of physical signals, and some systems are specific to single-track railways.

The earliest rail cars were hauled by horses or mules. A mounted flagman on a horse preceded some early trains. Hand and arm signals were used to direct the "train drivers". Foggy and poor-visibility conditions later gave rise to flags and lanterns. Wayside signalling dates back as far as 1832, and used elevated flags or balls that could be seen from afar.

### 🔎 Timetable operation

The simplest form of operation, at least in terms of equipment, is to run the system according to a timetable. Every train crew understands and adheres to a fixed schedule. Trains may only run on each track section at a scheduled time, during which they have 'possession' and no other train may use the same section.

When trains run in opposite directions on a single-track railway, meeting points ("meets") are scheduled, at which each train must wait for the other at a passing place. Neither train is permitted to move before the other has arrived.

The timetable system has several disadvantages. First, there is no positive confirmation that the track ahead is clear, only that it is scheduled to be clear.

A second problem is the system's inflexibility. Trains cannot be added, delayed, or rescheduled without advance notice.

### 🔎 Block signalling

Trains cannot collide with each other if they are not permitted to occupy the same section of track at the same time, so railway lines are divided into sections known as blocks. In normal circumstances, only one train is permitted in each block at a time. This principle forms the basis of most railway safety systems. Blocks can either be fixed (block limits are fixed along the line) or moving blocks (ends of blocks defined relative to moving trains).

On double tracked railway lines, which enabled trains to travel in one direction on each track, it was necessary to space trains far enough apart to ensure that they could not collide.

The watchmen had no way of knowing whether a train had cleared the line ahead, so if a preceding train stopped for any reason, the crew of a following train would have no way of knowing unless it was clearly visible.

**Maddenin ana başlıkları:** Timetable operation · Block signalling · Centralized traffic control · Train detection · Fixed signals · Signalling the layout · Safety systems · Cab signalling

**Komşu kavramlar:**

- [Railway](https://en.wikipedia.org/wiki/Railway) — Rail transport (also known as train transport) is a mode of transport using wheeled vehicles running on tracks, which usually consist of two parallel steel rails.
- [Railway signal](https://en.wikipedia.org/wiki/Railway_signal) — A railway signal is a visual display device that conveys instructions or provides warning of instructions regarding the driver's authority to proceed.
- [British English](https://en.wikipedia.org/wiki/British_English) — British English is the set of varieties of the English language native to the United Kingdom, especially Great Britain.
- [American English](https://en.wikipedia.org/wiki/American_English) — American English, sometimes called United States English or U.S. English, is the set of varieties of the English language native to the United States.
- [Collision](https://en.wikipedia.org/wiki/Collision) — In physics, a collision is any event in which two or more bodies exert forces on each other in a relatively short time.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Railway_signalling) · CC BY-SA 4.0 — Görsel: Chris McKenna · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Freightliner_66549_gives_way_to_a_FGW_HST.jpg)*

---

## 📝 Çalışma Soruları

1. **Yüksek hızlı demiryolu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Yüksek hızlı demiryolu** maddesinin «Tanımlar» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Yüksek hızlı demiryolu** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Demiryolu ulaşımı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Demiryolu ulaşımı** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Demiryolu ulaşımı** ile **Yol** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Demiryolu hattı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Demiryolu hattı** maddesinin «Raylar» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Demiryolu hattı** ile **Travers** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Demiryolu sinyalizasyon sistemi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Demiryolu sinyalizasyon sistemi** maddesinin «Timetable operation» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Demiryolu sinyalizasyon sistemi** ile **Railway** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Yüksek hızlı demiryolu**, **Demiryolu ulaşımı**, **Demiryolu hattı**, **Demiryolu sinyalizasyon sistemi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Raylı Sistemler Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Raylı Sistemler Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Raylı Sistemler Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Raylı Sistemler Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Raylı Sistemler Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Raylı Sistemler Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Raylı Sistemler Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
