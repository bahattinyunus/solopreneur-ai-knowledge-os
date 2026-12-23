[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Deniz Ulaştırma İşletme Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Konteyner gemisi** | Container ship | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Köprü üstü** | Bridge (nautical) | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Nautical chart** | Nautical chart | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 2.860 |
| 4 | **Liman** | Port | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Deniz Ulaştırma İşletme Mühendisliği"])
    B --> K1["Konteyner gemisi"]
    K1 -.-> K1_1("Konteyner")
    K1 -.-> K1_2("Konteyner taşımacılığı")
    B --> K2["Köprü üstü"]
    K2 -.-> K2_1("Gemi")
    K2 -.-> K2_2("Seyir")
    B --> K3["Nautical chart"]
    K3 -.-> K3_1("Sea")
    K3 -.-> K3_2("Water body")
    B --> K4["Liman"]
    K4 -.-> K4_1("Gemi")
    K4 -.-> K4_2("Tekne")
```

---

## 1. Konteyner gemisi

![Konteyner gemisi](../../assets/lessons/container_ship.webp)

Konteyner gemisi, konteyner taşımacılığı denilen teknikle tüm yükünü kamyon boyutundaki konteynerlerde taşıyan kargo gemisidir. Konteyner gemileri, ticari intermodal yük taşımacılığının yaygın bir yoludur ve artık çoğu denizde taşınan dökme olmayan kargoyu taşır.

Konteyner gemisi kapasitesi Yirmi ayak eşdeğer birimi (TEU) cinsinden ölçülür. Tipik yükler 20 fit (1-TEU) ve 40 fit (2-TEU) ISO standart konteynerlerin karışımıdır ve ikincisi baskındır.

Bugün, dünyadaki dökme olmayan kargoların yaklaşık %90'ı konteyner gemileriyle taşınmaktadır ve bunların en büyüğü 2023'ten itibaren 24.000 TEU'nun üzerinde yük taşıyabilir.

Uluslararası ticari yük taşımacılığında diğer taşımacılık araçlarına kıyasla maliyetleri düşürdüğü için çoğunlukla tercih edilir. Bu yaygın kullanımından dolayı uluslararası ticaretin simgelerinden biri haline gelmiştir. Birleşmiş Milletler Ticaret ve Kalkınma Konferansı 2019 verilerine göre dünyada konteyner gemisi kapasitesi 265.668.000 tondur.

**Maddenin ana başlıkları:** Genel Özellikleri · Büyüklüklerine göre sınıflandırılması

**Komşu kavramlar:**

- [Konteyner](https://tr.wikipedia.org/wiki/Konteyner) — Konteyner, uluslararası standartlara sahip taşımacılık sistemi içinde verimli, güvenli ve hasarsız bir şekilde malzeme taşıması için üretilmiş, yeniden kullanılabilir çelik kutu şeklinde yapılardır.
- [Konteyner taşımacılığı](https://tr.wikipedia.org/wiki/Konteyner_ta%C5%9F%C4%B1mac%C4%B1l%C4%B1%C4%9F%C4%B1) — Konteyner taşımacılığı, çeşitli konteyner türleri sayesinde yapılan taşımacılığı anlatır.
- [Kargo gemisi](https://tr.wikipedia.org/wiki/Kargo_gemisi) — Kargo gemisi veya şilep, bir limandan başka bir limana kargo, mal veya malzeme taşıyan herhangi bir gemi veya tekne türüdür.
- [Yirmi ayak eşdeğer birimi](https://tr.wikipedia.org/wiki/Yirmi_ayak_e%C5%9Fde%C4%9Fer_birimi) — Yirmi ayak eşdeğer birimi (İngilizce: twenty-foot equivalent unit) veya kısaca TEU, genellikle kargo kapasitesi bir kesin olmayan konteyner gemileri ve konteyner terminallerinin kapasitesini tanımlamak için kullanılan…
- [Birleşmiş Milletler Ticaret ve Kalkınma Konferansı](https://tr.wikipedia.org/wiki/Birle%C5%9Fmi%C5%9F_Milletler_Ticaret_ve_Kalk%C4%B1nma_Konferans%C4%B1) — Birleşmiş Milletler Ticaret ve Kalkınma Konferansı, Birleşmiş Milletler Genel Kurulunun ticaret ve kalkınma alanında temel organıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Konteyner_gemisi) · CC BY-SA 4.0 — Görsel: kees torn · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:MAERSK_MC_KINNEY_M%C3%96LLER_%26_MARSEILLE_MAERSK_(48694054418).jpg)*

---

## 2. Köprü üstü

![Köprü üstü](../../assets/lessons/bridge_nautical.webp)

Köprü üstü, geminin sevk ve idaresinin yapıldığı mahaldir. Seyir, haberleşme ekipmanlarının bulunduğu, üst yapının en üst kısmında bulunur.

**Komşu kavramlar:**

- [Gemi](https://tr.wikipedia.org/wiki/Gemi) — Gemi; dünya denizlerini, okyanuslarını, nehir, göl ve diğer yeterince derin su yollarını dolaşan, mal ve yolcu taşıyan veya savunma, araştırma ve balıkçılık gibi özel görevleri yapan büyük bir deniz taşıtıdır.
- [Seyir](https://tr.wikipedia.org/wiki/Seyir) — Seyir, yolbul, seyrüsefer ya da navigasyon, bir noktadan başka bir noktaya gitmek için en elverişli yolu tayin etme ve planlanan rota üzerinde yolculuğu gerçekleştirme anlamına gelir.
- [Haberleşme](https://tr.wikipedia.org/wiki/Haberle%C5%9Fme) — İletişim, iletilmek istenen bilginin hem gönderici hem de alıcı tarafından anlaşıldığı ortamda, bilginin bir göndericiden bir alıcıya aktarılma sürecidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/K%C3%B6pr%C3%BC_%C3%BCst%C3%BC) · CC BY-SA 4.0 — Görsel: Yanjipy · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bridge_of_Cargo_Ship_in_Port_Everglades.jpg)*

---

## 3. Nautical chart

![Nautical chart](../../assets/lessons/nautical_chart.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A nautical chart or hydrographic chart is a graphic representation of a sea region or water body and adjacent coasts or banks. Depending on the scale of the chart, it may show depths of water (bathymetry) and heights of land (topography), natural features of the seabed, details of the coastline, navigational hazards, locations of natural and human-made aids to navigation, information on tides and currents, local details

of the Earth's magnetic field, and human-made structures such as harbours, buildings, and bridges. Nautical charts are essential tools for marine navigation; many countries require vessels, especially commercial ships, to carry them. Nautical charting may take the form of charts printed on paper (raster navigational charts) or computerized electronic navigational charts. Recent technologies have made available paper charts which are printed "on demand" with cartographic data that has been downloaded to the commercial printing company as recently as the night before printing. With each daily download, critical data such as Local Notices to Mariners are added to the on-demand chart files so that these charts are up to date at the time of printing.

### 🔎 Data sources

Nautical charts are based on hydrographic surveys and bathymetric surveys. As surveying is laborious and time-consuming, hydrographic data for many areas of sea may be dated and are sometimes unreliable. Depths are measured in a variety of ways. Historically the sounding line was used. In modern times, echo sounding is used for measuring the seabed in the open sea. When measuring the safe depth of water over an entire obstruction, such as a shipwreck, the minimum depth is checked by sweeping the area with a length of horizontal wire. All depths on charts is measured with respect to a datum/reference level. This ensures that difficult to find projections, such as masts, do not present a danger to vessels navigating over the obstruction.

### 🔎 Publication

Nautical charts are issued by power of the national hydrographic offices in many countries. These charts are considered "official" in contrast to those made by commercial publishers. Many hydrographic offices provide regular, sometimes weekly, manual updates of their charts through their sales agents. Individual hydrographic offices produce national chart series and international chart series. Coordinated by the International Hydrographic Organization, the international chart series is a worldwide system of charts ("INT" chart series), which is being developed with the goal of unifying as many chart systems as possible.

There are also commercially published charts, some of which may carry additional information of particular interest, e.g. for yacht skippers.

**Maddenin ana başlıkları:** Data sources · Publication · Chart correction · Map projection, positions, and bearings · Electronic and paper charts · Details on a nautical chart

**Komşu kavramlar:**

- [Sea](https://en.wikipedia.org/wiki/Sea) — A sea is a very large body of salty water. The term has two distinct meanings.
- [Water body](https://en.wikipedia.org/wiki/Water_body) — A body of water is a significant accumulation of water on the surface of the earth.
- [Coast](https://en.wikipedia.org/wiki/Coast) — A coast (also called the coastline, shoreline, or seashore) is the land next to the sea or the line that forms the boundary between the land and the ocean.
- [Bathymetry](https://en.wikipedia.org/wiki/Bathymetry) — Bathymetry (/bəˈθɪmətɹi/) is the study of underwater depth of ocean floors (seabed topography), river floors, or lake floors; the underwater equivalent to hypsometry or topography.
- [Topography](https://en.wikipedia.org/wiki/Topography) — Topography is the study of forms and features of land surfaces.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Nautical_chart) · CC BY-SA 4.0 — Görsel: National Oceanic and Atmospheric Administration · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:NOAA_chart_25664_1976.png)*

---

## 4. Liman

![Liman](../../assets/lessons/port.webp)

Liman; gemi, tekne gibi deniz araçlarının park yeri, gemilerin konteyner ve kargolarını boşaltıp yüklediği ticaret merkezi, vinç barındıran ve genellikle gümrük de bulunduran mekanlardır.

Özellikle Demiryolu ve kara yolu çıkış yerleriyle kesişir. Ekonomik olarak gelişmiş yerlerde kuruludur. Liman trafiğinde akaryakıt, özellikle petrol trafiği büyük yer tutar. Genel liman ve özel liman olarak ikiye ayrılır. Genel limanlar her tür yük trafiğine açıktır. Özel limanlar belirli maddelere özgüdür. Yapı olarak ise limanlar doğal koylarda veya dalgakıranla korunan kıyılardakiler, akarsu ve göl limanlarıdır. Türlere göre yükleme boşaltma tesisleri de değişiklik gösterir.

Limanlar küresel ekonomi için son derece önemlidir. Değer olarak küresel mal ticaretinin %70'i bir limandan geçmektedir. Bu nedenle limanlar aynı zamanda malların ve ilgili hizmetlerin işlenmesi ve elleçlenmesi için işgücü sağlayan yoğun nüfuslu yerleşim yerleridir. Bugün liman gelişimindeki en büyük büyüme Asya'da yaşanıyor. Kıta, Singapur ve Çin'in Şanghay Limanı ve Ningbo-Zhoushan Limanı gibi dünyanın en büyük ve en yoğun limanlarından bazılarına ev sahipliği yapıyor. 2020 yılı itibarıyla Avrupa'nın en yoğun yolcu limanı Finlandiya'nın Helsinki Limanı'dır. Bununla birlikte, yalnızca yerel turizme veya balıkçılık endüstrilerine hizmet edebilecek sayısız küçük liman mevcuttur.

Limanların yerel ekolojiler ve su yolları üzerinde, en önemlisi de su kalitesi üzerinde tarama, dökülme ve diğer kirliliklerden kaynaklanabilecek geniş bir çevresel etkisi olabilir.

**Maddenin ana başlıkları:** Bazı antik limanlar

**Komşu kavramlar:**

- [Gemi](https://tr.wikipedia.org/wiki/Gemi) — Gemi; dünya denizlerini, okyanuslarını, nehir, göl ve diğer yeterince derin su yollarını dolaşan, mal ve yolcu taşıyan veya savunma, araştırma ve balıkçılık gibi özel görevleri yapan büyük bir deniz taşıtıdır.
- [Tekne](https://tr.wikipedia.org/wiki/Tekne) — Tekne ya da bot, su üzerinde kalmak ve hareket etmek amacıyla inşa edilen araçlara verilen genel addır.
- [Deniz](https://tr.wikipedia.org/wiki/Deniz) — Deniz, bir okyanus ile bağı olan ve büyük bir alanı kaplayan ve genellikle tuzlu olan su kütlesi.
- [Konteyner](https://tr.wikipedia.org/wiki/Konteyner) — Konteyner, uluslararası standartlara sahip taşımacılık sistemi içinde verimli, güvenli ve hasarsız bir şekilde malzeme taşıması için üretilmiş, yeniden kullanılabilir çelik kutu şeklinde yapılardır.
- [Kargo](https://tr.wikipedia.org/wiki/Kargo) — Yük, herhangi bir araç veya yük hayvanı ile, genellikle kazanç elde etmek amacıyla taşınan emtia ve mal.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Liman) · CC BY-SA 4.0 — Görsel: Maureen from Buffalo, USA · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Manhattan.jpg)*

---

## 📝 Çalışma Soruları

1. **Konteyner gemisi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Konteyner gemisi** maddesinin «Genel Özellikleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Konteyner gemisi** ile **Konteyner** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Köprü üstü** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Köprü üstü** ile **Gemi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Nautical chart** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Nautical chart** maddesinin «Data sources» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Nautical chart** ile **Sea** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Liman** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Liman** maddesinin «Bazı antik limanlar» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Liman** ile **Gemi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Konteyner gemisi**, **Köprü üstü**, **Nautical chart**, **Liman** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Deniz Ulaştırma İşletme Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Deniz Ulaştırma İşletme Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Deniz Ulaştırma İşletme Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Deniz Ulaştırma İşletme Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Deniz Ulaştırma İşletme Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Deniz Ulaştırma İşletme Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Deniz Ulaştırma İşletme Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
