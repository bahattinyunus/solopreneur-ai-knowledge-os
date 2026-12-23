[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Açık Kaynak İstihbaratı (OSINT) — Kavram Dosyası

> Bu dosya bölümün 3 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Uydu görüntüleri** | Satellite imagery | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 108.217 |
| 2 | **Geopositioning** | Geopositioning | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Arama motoru** | Search engine | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Açık Kaynak İstihbaratı OSINT"])
    B --> K1["Uydu görüntüleri"]
    K1 -.-> K1_1("Görüntü")
    K1 -.-> K1_2("Dünya")
    B --> K2["Geopositioning"]
    K2 -.-> K2_1("Geographic position")
    K2 -.-> K2_2("Latitude")
    B --> K3["Arama motoru"]
    K3 -.-> K3_1("World Wide Web")
```

---

## 1. Uydu görüntüleri

![Uydu görüntüleri](../../assets/lessons/satellite_imagery.webp)

Uydu görüntüleri (Dünya gözlem görüntüleri, uzaydan fotoğraf ya da kısaca uydu fotoğrafı), dünyada devletler ve işletmeler tarafından işletilen görüntüleme uyduları tarafından toplanan Dünya'nın görüntüleridir. Uydu görüntüleme şirketleri, Apple Haritalar ve Google Haritalar gibi işletmelere ve hükûmetlere lisans vererek görüntüleri satar.

Uzaydan ilk görüntüler yörünge altı uçuşlarında çekildi. 24 Ekim 1946'da ABD tarafından başlatılan V-2 uçuşu, her 1,5 saniyede bir görüntü aldı. 65 mil (105 km) apogee ile çekilen bu fotoğraflar, 1935'te Explorer II balon görevi tarafından kaydedilen bir önceki rekor 13,7 mil (22 km)'den beş kat daha yüksekti. Dünyanın ilk uydu (yörünge) fotoğrafları 14 Ağustos 1959'da ABD Explorer 6 tarafından çekildi. Ay'ın ilk uydu fotoğrafları 6 Ekim 1959'da Sovyet uydusu Luna 3 tarafından Ay'ın uzak tarafını fotoğraflama göreviyle çekilmiş olabilir. Mavi Bilye fotoğrafı 1972 yılında uzaydan çekilmiş ve medyada ve halk arasında çok popüler olmuştur. Yine 1972'de Amerika Birleşik Devletleri, Dünya'nın uzaydan görüntülerinin alınmasına yönelik en büyük program olan Landsat programı'nı başlattı. 1977'de, ilk gerçek zamanlı uydu görüntüleri ABD'nin KH-11 uydu sistemi tarafından elde edildi. En son Landsat uydusu Landsat 9, 27 Eylül 2021'de fırlatıldı.

NASA tarafından çekilen tüm uydu görüntüleri NASA Earth Observatory tarafından yayınlanır ve halka ücretsiz sunulur. Diğer bazı ülkelerde uydu görüntüleme programları vardır ve ortak bir Avrupa çabası, çeşitli sensörler taşıyan Avrupa Uzaktan Algılama Uydusu (ERS) ve Envisat uydularını başlattı. Ticari uydu görüntüleri sağlayan özel şirketler de vardır. 21.

### 🔎 Tarihçe

Uzaydan ilk görüntüler yörünge altı uçuşlarında çekildi. 24 Ekim 1946'da ABD tarafından başlatılan V-2 uçuşu, her 1,5 saniyede bir görüntü aldı. 65 mil (105 km) apogee ile çekilen bu fotoğraflar, 1935'te Explorer II balon görevi tarafından kaydedilen bir önceki rekor 13,7 mil (22 km)'den beş kat daha yüksekti. Dünyanın ilk uydu (yörünge) fotoğrafları 14 Ağustos 1959'da ABD Explorer 6 tarafından çekildi. Ay'ın ilk uydu fotoğrafları 6 Ekim 1959'da Sovyet uydusu Luna 3 tarafından Ay'ın uzak tarafını fotoğraflama göreviyle çekilmiş olabilir. Mavi Bilye fotoğrafı 1972 yılında uzaydan çekilmiş ve medyada ve halk arasında çok popüler olmuştur. Yine 1972'de Amerika Birleşik Devletleri, Dünya'nın uzaydan görüntülerinin alınmasına yönelik en büyük program olan Landsat programı'nı başlattı. 1977'de, ilk gerçek zamanlı uydu görüntüleri ABD'nin KH-11 uydu sistemi tarafından elde edildi.

### 🔎 Veri özellikleri

Uzaktan algılamada uydu görüntülerinden bahsederken beş tür çözünürlük vardır: uzamsal, spektral, zamansal, radyometrik ve geometrik. Campbell (2002) bunları şu şekilde tanımlar:

uzamsal çözünürlük, sensörlerin anlık görüş alanı (IFOV) tarafından belirlenen, zeminde ölçülen yüzey alanının boyutunu (yani m2) temsil eden bir görüntünün piksel boyutu olarak tanımlanır;

spektral çözünürlük, dalga boyu aralığı boyutu (Elektromanyetik Spektrumun ayrık bölümü) ve sensörün ölçtüğü aralık sayısı ile tanımlanır;

zamansal çözünürlük, belirli bir yüzey konumu için görüntü toplama dönemleri arasında geçen süre (örneğin günler) ile tanımlanır

**Maddenin ana başlıkları:** Tarihçe · Veri özellikleri · Görüntüleme uyduları

**Komşu kavramlar:**

- [Görüntü](https://tr.wikipedia.org/wiki/G%C3%B6r%C3%BCnt%C3%BC) — Görüntü veya imge, bir şeyin görsel temsilidir.
- [Dünya](https://tr.wikipedia.org/wiki/D%C3%BCnya) — Dünya, Güneş Sistemi'nde Güneş'e en yakın üçüncü gezegen olup şu an için üzerinde yaşam ve sıvı su barındırdığı kesin olarak bilinen tek astronomik cisimdir.
- [Apple Haritalar](https://tr.wikipedia.org/wiki/Apple_Haritalar) — Apple Haritalar Apple Inc. tarafından geliştirilen bir web haritalama servisidir.
- [Google Haritalar](https://tr.wikipedia.org/wiki/Google_Haritalar) — Google Haritalar (İngilizce: Google Maps), Google tarafından hizmete sunulmuş ve ücretsiz çevrimiçi haritalama servisidir.
- [V-2](https://tr.wikipedia.org/wiki/V-2) — V-2 (Almanca: Vergeltungswaffe 2, anlam: "İntikam silahı", resmî adı: Aggregat 4, kısaca: A4), ilk uzun menzilli balistik füze ve uzaya ulaşan ilk insan yapımı araçlardan biridir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Uydu_g%C3%B6r%C3%BCnt%C3%BCleri) · CC BY-SA 4.0 — Görsel: U.S. Army · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:First_photo_from_space.jpg)*

---

## 2. Geopositioning

![Geopositioning](../../assets/lessons/geolocation.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Geopositioning is the process of determining or estimating the geographic position of an object or a person.

Geopositioning yields a set of geographic coordinates (such as latitude and longitude) in a given map datum. Geographic positions may also be expressed indirectly, as a distance in linear referencing or as a bearing and range from a known landmark.

The resulting geoposition is sometimes referred to as geolocation, and the process of geopositioning may also be described as geo-localization.

In turn, positions can be used to determine a more easily understandable location, such as a street address (see reverse geocoding).

animal geotracking, the process of inferring the location of animals over time;

positioning system, the mechanisms for the determination of geographic positions in general;

internet geolocation, geolocating a device connected to the internet;

### 🔎 Background

Geopositioning uses various visual and electronic methods including position lines and position circles, celestial navigation, radio navigation, radio and WiFi positioning systems, and the use of satellite navigation systems.

The calculation requires measurements or observations of distances or angles to reference points whose positions are known. In 2D surveys, observations of three reference points are enough to compute a position in a two-dimensional plane. In practice, observations are subject to errors resulting from various physical and atmospheric factors that influence the measurement of distances and angles.

A practical example of obtaining a position fix would be for a ship to take bearing measurements on three lighthouses positioned along the coast.

**Maddenin ana başlıkları:** Geofencing · Background

**Komşu kavramlar:**

- [Geographic position](https://en.wikipedia.org/wiki/Geographic_position) — A geographic coordinate system (GCS) is a curvilinear coordinate system for measuring and communicating positions directly on Earth, as latitude and longitude.
- [Latitude](https://en.wikipedia.org/wiki/Latitude) — In geodesy and cartography, latitude is a geographic coordinate that specifies the north-south position of a point on the surface of the Earth or another celestial body.
- [Longitude](https://en.wikipedia.org/wiki/Longitude) — Longitude (, AU and UK also ) is a geographic coordinate that specifies the east-west position of a point on the surface of the Earth, or another celestial body.
- [Map datum](https://en.wikipedia.org/wiki/Map_datum) — A geodetic datum or geodetic system (also: geodetic reference datum, geodetic reference system, or geodetic reference frame, or terrestrial reference frame) is a global datum reference or reference frame for…
- [Linear referencing](https://en.wikipedia.org/wiki/Linear_referencing) — Linear referencing, also called linear reference system or linear referencing system (LRS), is a method of spatial referencing over linear or curvilinear elements, such as roads or rivers.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Geopositioning) · CC BY-SA 4.0 — Görsel: Éric Chassaing · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Geolocation.png)*

---

## 3. Arama motoru

![Arama motoru](../../assets/lessons/web_search_engine.webp)

Web arama motoru veya internet arama motoru, web'de sistematik bir şekilde internet kullanıcılarının istedikleri bilgilere anında erişebilmek için sıkça kullandıkları bir yazılım türüdür. Birincil işlevi internette veya internetin bir kısmında bulunmuş olan verileri bir araya getirmek ve raporlamaktır. Arama sonuçları genellikle satırlara ayrılmış sonuç sayfaları şeklinde sunulur. Bulunan bilgiler arasında web sayfası bağlantıları, görseller, videolar, infografikler, yazılar, akademik makaleler ve diğer dosya türleri yer alabilir. Arama motoru, çıktı olarak elde edilmiş kayıtlar ve bilgilerin hepsini birbiriyle karşılaştırarak sorgulayan, bir sorgunun kabul edilebilmesi için gerekli faaliyetleri gerçekleştiren, elde edilen verilerin performanslarının en yüksek olmasını amaçlayan bir sorgulama ve bulma mekanizmasıdır. Bazı arama motorları, veri tabanlarında ve kamuya açık dizinlerde bulunan bilgileri de indeksler. Bu noktada toplanan veriler, web sitesi URL'sini, web sitesinin içeriğini açıklayan bazı anahtar kelimeleri veya anahtar kelime gruplarını, web sayfasını oluşturan kod yapısını ve web sitesinde verilen bağlantıları içerir. Arama motorları, insanlar tarafından derlenen web dizinlerinin aksine, "örümcek" denilen botlar tarafından toplanan bilgileri belirli bir algoritma yardımıyla gerçek zamanlı olarak yansıtabilirler. Ve de günümüzde World Wide Web ile çok iyi bir hale gelen arama motorları, giderek profesyonelleşmeye devam etmektedir.

### 🔎 Tarihi

İlk arama motoru 1990 yılında bir üniversite öğrencisi olan Alan Emtage tarafından Archie adıyla kuruldu. İngilizce "archive" kelimesinden türemiştir. Bu arama motoru insanların aradıkları dosyaları bulmaya çalışıyordu. Popüler olmaya başladığında Minnesota Üniversitesi'nden Mark P. McCahill, "www.archie.com"un karşısına 1991'de Veronica (Very Easy Rodent-Oriented Net-wide Index to Computerized Archives)'yı çıkardı. Çok geçmeden aynı amaçla Jughead (Jonzy's Universal Gopher Hierarchy Excavation And Display) de kuruldu. İkisi de Dosya aktarım iletişim kuralı çerçevesinde çalışıyordu.

Haziran 1993'te Massachusetts Teknoloji Enstitüsü'nden Matthew Gray, bir indeks adı oluşturmak için kullanılan ve "Wandex" adıyla anılan ilk internet botunu üretti.

### 🔎 Arama Motoru olarak Google

Google 1998 yılında kendi algoritmasını geliştirerek daha güvenilir ve daha hızlı sonuçlar getirebilen bir arama motoru olma iddiasıyla mevcut arama motorlarına rakip olarak piyasaya sürülmüştür. Google sadece sitelerde geçen kelimeleri endekslemekle kalmayıp, diğer sitelerin o siteye verdikleri link, insanların siteye bağlanma sayısı gibi verileri de kullanarak, listelenen sonuçların daha güvenilir olmasını sağlamaya çalışmıştır. Kurulduğu günden bu yana Google endeksleme algoritmasını sıklıkla güncelleyerek, daha hızlı ve daha güvenilir sonuçlar sağlamaya yönelik iyileştirmeler yapmaktadır. Google, bugün kullanıcıların İnternet üzerinden arama yapmak için en çok kullandığı araç konumuna gelmiştir.

**Maddenin ana başlıkları:** Tarihi · Arama Motoru olarak Google · Arama Motoru Optimizasyonu (SEO) · İşlevleri ve Çalışması · Arama Motoru Mimarisi · Arama Motorları ve Dizinler · Arama Motorları Kullanımının Ülkelere Göre Dağılımı

**Komşu kavramlar:**

- [World Wide Web](https://tr.wikipedia.org/wiki/World_Wide_Web) — World Wide Web (Dünya Çapında Ağ; kısaca WWW veya Web), internet üzerinde yayınlanan birbirleriyle bağlantılı hiper-metin dokümanlarından oluşan bir bilgi sistemidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Arama_motoru) · CC BY-SA 4.0 — Görsel: Mplungjan · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Google_search_result_for_Magic_Flute_opera.png)*

---

## 📝 Çalışma Soruları

1. **Uydu görüntüleri** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Uydu görüntüleri** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Uydu görüntüleri** ile **Görüntü** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Geopositioning** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Geopositioning** maddesinin «Geofencing» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Geopositioning** ile **Geographic position** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Arama motoru** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Arama motoru** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Arama motoru** ile **World Wide Web** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Uydu görüntüleri**, **Geopositioning**, **Arama motoru** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Açık Kaynak İstihbaratı (OSINT) Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Açık Kaynak İstihbaratı (OSINT): Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Açık Kaynak İstihbaratı (OSINT): Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Açık Kaynak İstihbaratı (OSINT): İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Açık Kaynak İstihbaratı (OSINT): Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Açık Kaynak İstihbaratı (OSINT): Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Açık Kaynak İstihbaratı (OSINT): Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
