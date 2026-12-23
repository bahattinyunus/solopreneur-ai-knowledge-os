[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Havacılık ve Uzay Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Havacılık ve uzay mühendisliği** | Aerospace engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 2.748.427 |
| 2 | **Rüzgâr tüneli** | Wind tunnel | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 78.044 |
| 3 | **Roket motoru** | Rocket engine | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 11.226 |
| 4 | **Uluslararası Uzay İstasyonu** | International Space Station | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 17.172 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Havacılık ve Uzay Mühendisliği"])
    B --> K1["Havacılık ve uzay mühendisliği"]
    K1 -.-> K1_1("Havacılık")
    K1 -.-> K1_2("Havacılık ve uzay")
    B --> K2["Rüzgâr tüneli"]
    K2 -.-> K2_1("Katı cisim")
    K2 -.-> K2_2("Aerodinamik")
    B --> K3["Roket motoru"]
    K3 -.-> K3_1("Yükseltgen")
    K3 -.-> K3_2("Balistik füze")
    B --> K4["Uluslararası Uzay İstasyonu"]
    K4 -.-> K4_1("Ay")
    K4 -.-> K4_2("İngilizce")
```

---

## 1. Havacılık ve uzay mühendisliği

![Havacılık ve uzay mühendisliği](../../assets/lessons/aerospace_engineering.webp)

Havacılık ve uzay mühendisliği, insanlı ve insansız hava ve uzay araçlarının geliştirilmesiyle ilgili bir mühendislik dalıdır. Havacılık mühendisliği ve uzay mühendisliği olarak örtüşen iki dalı bulunur. Aviyonik mühendisliği benzerdir, ancak havacılık mühendisliğinin elektronik sistemleri kısmını kapsar.

"Havacılık mühendisliği", bu alan için önceden kullanılan bir terimdi. Uçuş teknolojileri, uzayda faaliyet gösteren araçları da içerecek şekilde geliştikçe daha geniş olan "havacılık ve uzay mühendisliği" terimi kullanılmaya başlandı.

Uçuş taşıtları, araç bileşenlerine uygulanan yapısal yükler ile atmosfer basıncı ve sıcaklıktaki değişikliklerin neden olduğu zorlu koşullara maruz kalmaktadır. Bundan dolayı hava ve uzay taşıtları; aerodinamik, tahrik, aviyonik, malzeme bilimi, yapı statiği ve imalat gibi çok çeşitli teknolojilerin ve mühendislik alanlarının katkılarıyla üretilebilmektedir. Bu teknolojiler arasındaki etkileşim, havacılık ve uzay mühendisliği olarak bilinir. Havacılık ve uzay mühendisliği, ilgili disiplinlerin karmaşıklığı ve artan sayısı nedeniyle her biri kendi uzmanlık alanına sahip mühendis ekipleri tarafından yürütülür.

**Komşu kavramlar:**

- [Havacılık](https://tr.wikipedia.org/wiki/Havac%C4%B1l%C4%B1k) — Havacılık, insanlar tarafından üretilmiş hava taşıtlarıyla uçmak ya da uçmak için gerekli olan makinelerin tasarımıyla veya bakımlarıyla uğraşmak demektir.
- [Havacılık ve uzay](https://tr.wikipedia.org/wiki/Havac%C4%B1l%C4%B1k_ve_uzay) — Havacılık ve uzay, tüm hava taşıt ve platformlarını kapsayan bir bilim dalı ve sektördür.
- [Uzay](https://tr.wikipedia.org/wiki/Uzay) — Uzay veya dış uzay (Arapçadan geçtiği haliyle feza), Dünya atmosferinin ötesinde ve gök cisimleri arasında var olan genişliktir.
- [Mühendis](https://tr.wikipedia.org/wiki/M%C3%BChendis) — Mühendisler, mühendisliğin uygulayıcıları olarak, işlevsel hedefleri ve gereksinimleri yerine getirmek için makineler, karmaşık sistemler, yapılar, aletler ve malzemeler icat eden, tasarlayan, analiz eden, inşa eden ve…
- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Havac%C4%B1l%C4%B1k_ve_uzay_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: NASA · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Apollo_13_Mailbox_at_Mission_Control.jpg)*

---

## 2. Rüzgâr tüneli

![Rüzgâr tüneli](../../assets/lessons/wind_tunnel.webp)

Rüzgâr tüneli, hava, sıvı ve plazma gibi hareketli bir akış içinde bulunan katı cisimlere akışın uyguladığı etkinin ve cisimlerin akış üzerindeki etkisinin incelenmesi, araştırılması ve yorumlanması için tasarlanarak üretilen ve içindeki akışkanla yapay olarak üretilen akışın hızının kontrol edilebildiğitünellere denir.

Hava tünelinden (ya da rüzgâr tüneli)içine yerleştirilen gerçek ya da küçültülmüş boyutlardaki parça ve araçların aerodinamik niteliklerinin, denetlenebilen koşullar altında denenmesinde yararlanılır. Düzgün bir gaz (ya da hava) akışı sağlaması gerektiği gibi, gerekli hızlara göre farklı düzenekler kullanılır.

Eskiden yalnızca uçak gövdelerinin aerodinamik biçimlerinin denetiminde kullanılan hava tünellerinden, günümüzde hem mermilerin ve kara-demir yolu taşıtlarının biçimlerinin belirlenmesinde, hem de yüksek yapıların, köprülerin güç iletim hatlarının ve radar tarayıcılarının rüzgâr yükleri ile gazların güvenlikle boşaltılması için, yüksek binaların çevresinde oluşan rüzgâr girdaplarının incelenmesi için, kara yollarının bulunduğu bölgelere yağan karın ne biçimde biriktiğinin araştırılması için yapılan deneyler sayılabilir.

### 🔎 Tarihçe

19. yüzyıldaki uçma sevdalıları basit bir pervane sitemiyle çalışan kare kesitli her iki ucu açık bir dikdörtgenler prizması olarak yapmışlardır. Ancak daha sonraları bu tür bir sistemin içinden geçen havanın doğrusallığında (lineerliğinde) sorunlar yarattığı anlaşılmış ve bu durum onları başka arayışlara yönlendirmiştir.

İngiliz bilim insanı Francis Herbert Wenham, bir seri insansız başarısız planör imal etme teşebbüsünde bulunmuş. Çalışmaları esnasında, kuş kanadı benzeri bir kanattaki taşımanın çoğunun kanadın önünde oluştuğunu bulmuştur. Bunu daha da ileri götürmüş ve ince kanatların birçok kişinin iddiasının aksine yarasa kanadı tipi kanatlardan daha iyi olduğunu, çünkü bu tür ince kanatların ağırlıklarına oranla daha çok hücum kenarları olduğunu fark etmiştir. Günümüzde bu ölçüm, kanadın açıklık oranı olarak bilinmektedir.

### 🔎 Tipleri

Ses altı rüzgar tünelleri, 0.8 mach (yaklaşık 1000 km/h) altında hızlarda çalışmaktadır. Rüzgar türbinlerinin, gemilerin, uçak kanat profillerinin ve diğer akış içerisinde dinamik halde bulunan araçların; aerodinamik performansını test etmek, araçların rüzgar direncini azaltmak ve yakıt verimliliğini arttıracak optimizasyonlar yapmak için kullanılır. Şehir, bina ve benzeri statik halde bulunan yapıların; aerodinamik durumunu ve dayanımını test etmek için kullanılır.

Ses üstü rüzgar tünelleri, 1.2 ile 5.0 mach arasındaki (yaklaşık 1500 km/h ile 6200 km/h) hızlarda çalışmaktadır. Ses hızının üstünde hareket edebilen hava araçların ve roketlerin aerodinamik özelliklerini test etmek için tasarlanmışlardır ve şok dalgaları, sürükleme ve ısı transferi gibi yüksek hız sonucu oluşan etkileri incelemek için kullanılmaktadırlar.

**Maddenin ana başlıkları:** Tarihçe · Tipleri

**Komşu kavramlar:**

- [Katı cisim](https://tr.wikipedia.org/wiki/Kat%C4%B1_cisim) — Katı, maddenin atomları arasındaki boşluğun en az olduğu halidir. "Katı" olarak adlandırılan bu haldeki maddelerin kütlesi, hacmi ve şekli belirlidir.
- [Aerodinamik](https://tr.wikipedia.org/wiki/Aerodinamik) — Aerodinamik, hareket eden katı kütlelerin havayla etkileşimlerini inceleyen bilim dalıdır.
- [Radar](https://tr.wikipedia.org/wiki/Radar) — Radar, radyo dalgalarının yansıması yardımıyla uzaktaki nesneleri ve bu nesnelerin hız, kerteriz ve mesafesini tespit eden cihazdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/R%C3%BCzg%C3%A2r_t%C3%BCneli) · CC BY-SA 4.0 — Görsel: NASA on The Commons · No restrictions · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:8-Foot_Transonic_Pressure_Tunnel_(9443013405).jpg)*

---

## 3. Roket motoru

![Roket motoru](../../assets/lessons/rocket_engine.webp)

Roket motoru, genellikle yüksek sıcaklıktaki gaz olan yüksek hızlı itici bir sıvı jeti oluşturmak için tepkime kütlesi olarak depolanmış roket itici gazlarını kullanır. Roket motorları, Newton'un üçüncü yasasına göre kütleyi geriye doğru fırlatarak itme üreten tepki motorlarıdır. Çoğu roket motoru, gerekli enerjiyi sağlamak için reaktif kimyasalların yanmasını kullanır, ancak soğuk gaz iticileri ve nükleer termal roketler gibi yanmayan biçimleri de mevcuttur. Roket motorları tarafından tahrik edilen araçlara genellikle roket denir. Roket araçları, çoğu yanmalı motorun aksine kendi yükseltgen taşır, bu nedenle roket motorları, uzay aracını ve balistik füzeleri itmek için bir boşlukta kullanılabilir.

Diğer jet motoru türleriyle karşılaştırıldığında, roket motorları en hafif ve en yüksek itme gücüne sahiptir, ancak en az yakıt verimliliğine sahiptir (en düşük özgül dürtüye sahiptirler). İdeal egzoz, tüm elementlerin en hafifi olan hidrojendir, ancak kimyasal roketler, egzoz hızını azaltan daha ağır türlerin bir karışımını üretir. Oberth etkisi nedeniyle roket motorları yüksek hızlarda daha verimli hale gelir.

### 🔎 Terimler

Kimyasal roketler, yakıtın kimyasal reaksiyonları tarafından ortaya çıkarılan ısı ile güçlendirilmiş roketlerdir. Roket motoru (katı yakıtlı roket motoru) genellikle katı roket motorları anlamına gelen roket motoruna benzer bir terimdir. Sıvı roketler (sıvı yakıtlı roket motoru) öncellikle tankların içinde yakılan sıvıların kullanıldığı roketlerdir. Karma roketler yanma odasının içinde katı bir yakıta sahiptir ve ikinci sıvı ya da gaz oksitleyicisi veya yakıtı yanması amacıyla bu gaz odasına eklenir.

### 🔎 Çalışma prensibi

Roket motorları, bir itme ağzı aracılığıyla yüksek hıza hızlandırılmış bir egzoz sıvısının dışarı atılmasıyla itme üretir. Akışkan genellikle, bir yanma odası içinde yakıt ve oksitleyici bileşenlerden oluşan katı veya sıvı itici gazların yüksek basınçla (inç kare başına 150 ila 4,350 pound (10 ila 300 bar)) yanması ile oluşturulan bir gazdır. Gazlar ağızdan genişledikçe çok yüksek (süpersonik) hıza çıkarlar ve buna verilen tepki, motoru ters yöne doğru iter. Termodinamik yasaları (özellikle Carnot teoremi), en iyi termal verim için yüksek sıcaklıkların ve basınçların arzu edildiğini belirttiğinden, yanma en sık uygulamalı roketler için kullanılır. Nükleer termal roketler daha yüksek verimliliğe sahiptir, ancak şu anda Dünya atmosferinde ve cislunar uzayda rutin kullanımlarını engelleyen çevresel sorunlara sahiptir.

**Maddenin ana başlıkları:** Terimler · Çalışma prensibi · Tam performans · Soğuma · Mekanik sorunlar · Akustik problemler · Deneme · Güvenlik

**Komşu kavramlar:**

- [Yükseltgen](https://tr.wikipedia.org/wiki/Y%C3%BCkseltgen) — Yükseltgen madde (diğer bir adla oksitleyici madde, oksitleyen veya oksidan) bir yükseltgenme-indirgenme (redoks) reaksiyonunda başka bir türden bir elektron alan element ya da bileşiktir.
- [Balistik füze](https://tr.wikipedia.org/wiki/Balistik_f%C3%BCze) — Balistik füze, balistik bir yörünge izleyen ve yalnızca kısa bir ilk aşamada güçle çalışan bir füze türüdür.
- [Jet motoru](https://tr.wikipedia.org/wiki/Jet_motoru) — Jet motoru veya diğer adıyla tepkili motor, atmosferden aldığı havayı sıkıştırıp jet yakıtıyla yakarak ısıtan havacılık motorudur.
- [Hidrojen](https://tr.wikipedia.org/wiki/Hidrojen) — Hidrojen, sembolü H, atom numarası 1 olan kimyasal bir element.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Roket_motoru) · CC BY-SA 4.0 — Görsel: NASA · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:RS-68_rocket_engine_test.jpg)*

---

## 4. Uluslararası Uzay İstasyonu

![Uluslararası Uzay İstasyonu](../../assets/lessons/international_space_station.webp)

Uluslararası Uzay İstasyonu (İngilizce: International Space Station ya da kısaca ISS, Rusça: Междунаро́дная косми́ческая ста́нция (МКС), Mejdunarodnaya kosmiçeskaya stantsiya (MKS)), insanlığın bugüne kadarki en büyük ve en uzun ömürlü uzay istasyonudur. Başlangıçta ABD öncülüğünde planlanan istasyon, yapımına başlandığı 1998 yılından bu yana 16 ülke ve 5 uzay ajansı tarafından uluslararası iş birliği içinde işletilmekte ve geliştirilmektedir. Uzaydaki en büyük insan yapımı nesnedir. Yapım ve işletim masrafları 2018 itibarıyla 100 milyar avroyu aşmıştır.

İstasyon, alçak Dünya yörüngesine yerleştirilmiş bir yörünge üssü, başka bir deyişle üzerinde yaşanabilen yapay bir uydudur. Yörüngede bir araya getirilen modüllerden inşa edilen istasyonun ilk parçası 1998 yılında fırlatılmıştır. İstasyonun yapısı temel olarak basınçlı modüller, destekleyici dış iskelet ve güneş panellerinden meydana gelmektedir. Dünya yörüngesinde bulunan en büyük yapay uydudur. Uygun saatlerde yeryüzünden bakıldığında çıplak gözle görülebilmektedir. ISS, bugüne kadar inşa edilen ve içerisinde mürettebat barındıran dokuzuncu uzay istasyonudur.

Uluslararası Uzay İstasyonu, deneyler için uzay ve düşük yer çekimi ortamı sağlayan bir laboratuvar merkezidir. Mürettebatın biyoloji, fizyoloji, fizik, kimya, astronomi, meteoroloji ve daha birçok dalda deneyler yapmasına olanak verir. İstasyon ayrıca Ay ve Mars görevlerinde kullanılması planlanan ekipman ve sistemlerin, kullanım öncesi uzayda test edilmeleri için uygun bir ortam sağlar.

### 🔎 Amaç

ABD Ulusal Havacılık ve Uzay Dairesi ile Rusya Federal Uzay Ajansı arasındaki orijinal ortak niyet bildirgesine göre Uluslararası Uzay İstasyonu'nun bir laboratuvar, gözlemevi ve fabrika olması planlanmıştı. Ayrıca gelecekteki Ay, Mars ve çeşitli asteroit görevleri için ulaşım, bakım ve ara üs olarak hizmet vermesi de öngörülmüştü. 2010 yılı ABD Ulusal Uzay Politikası'nda istasyona şimdiki görevlerine ek olarak ticari, diplomatik ve eğitim amaçlı görevler verilmiştir.

Uluslararası Uzay İstasyonu başka bir yerde gerçekleştirilemeyecek araştırmaların yürütülmesi için ortam görevi görmektedir. Küçük, insansız uzay araçları yer çekimsiz ortam ve uzay koşullarına maruz kalma deneyleri için olanak sağlarken uzay istasyonları onlarca yıl sürebilecek deneylere ev sahipliği yapabilir. Bu sayede insanlı uzay araçlarının görev sürelerinin ötesine geçebilen bir ortam oluşturulmuş olur.

**Maddenin ana başlıkları:** Amaç

**Komşu kavramlar:**

- [Ay](https://tr.wikipedia.org/wiki/Ay) — Ay, Dünya'nın tek doğal uydusu ve Güneş Sistemi içindeki beşinci büyük doğal uydudur.
- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Rusça](https://tr.wikipedia.org/wiki/Rus%C3%A7a) — Rusça, Hint-Avrupa dil ailesinin Slav dilleri koluna bağlı bir dil.
- [Uzay istasyonu](https://tr.wikipedia.org/wiki/Uzay_istasyonu) — Uzay istasyonu, uzay boşluğunda insanların konaklaması ve çalışması için hazırlanan platformdur.
- [Alçak Dünya yörüngesi](https://tr.wikipedia.org/wiki/Al%C3%A7ak_D%C3%BCnya_y%C3%B6r%C3%BCngesi) — Alçak Dünya yörüngesi (ADY), Dünya'nın etrafında (Yörünge süresi 88 dakika olan) 160 km (99 mi) yüksekliğinden (Yörünge süresi 127 dakika olan) 2000 km (1200 mi) yüksekliğine kadar olan aralığa denk gelen bir yörüngedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Uluslararas%C4%B1_Uzay_%C4%B0stasyonu) · CC BY-SA 4.0 — Görsel: NASA · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_station_pictured_from_the_SpaceX_Crew_Dragon_5.jpg)*

---

## 📝 Çalışma Soruları

1. **Havacılık ve uzay mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Havacılık ve uzay mühendisliği** ile **Havacılık** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Rüzgâr tüneli** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Rüzgâr tüneli** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Rüzgâr tüneli** ile **Katı cisim** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Roket motoru** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Roket motoru** maddesinin «Terimler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Roket motoru** ile **Yükseltgen** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Uluslararası Uzay İstasyonu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Uluslararası Uzay İstasyonu** maddesinin «Amaç» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Uluslararası Uzay İstasyonu** ile **Ay** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Havacılık ve uzay mühendisliği**, **Rüzgâr tüneli**, **Roket motoru**, **Uluslararası Uzay İstasyonu** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Havacılık ve Uzay Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Havacılık ve Uzay Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Havacılık ve Uzay Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Havacılık ve Uzay Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Hipersonik İtki Sistemleri, Scramjet Termodinamiği ve Yörünge Mekaniği](04_Arastirma_ve_Bitirme/arastirma_hipersonik_itki_ve_orbital_mekanik.md)
- [Lisansüstü ve Akademik Kariyer — Havacılık ve Uzay Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Havacılık ve Uzay Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
