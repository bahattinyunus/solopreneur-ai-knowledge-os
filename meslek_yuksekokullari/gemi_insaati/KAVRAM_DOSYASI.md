[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Gemi İnşaatı — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Tersane** | Shipyard | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 11.277 |
| 2 | **Gemi inşaatı ve deniz mühendisliği** | Shipbuilding | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 24.527 |
| 3 | **Havuz** | Dry dock | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Salma** | Keel | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 7.373 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Gemi İnşaatı"])
    B --> K1["Tersane"]
    K1 -.-> K1_1("Gemi")
    K1 -.-> K1_2("İtalyanca")
    B --> K2["Gemi inşaatı ve deniz mühendisliği"]
    B --> K3["Havuz"]
    K3 -.-> K3_1("Gemi")
    B --> K4["Salma"]
    K4 -.-> K4_1("Structural element")
    K4 -.-> K4_2("Watercraft")
```

---

## 1. Tersane

![Tersane](../../assets/lessons/shipyard.webp)

Tersane veya gemilik, gemilerin inşa ve tamir edildiği tesise verilen addır. Tersane kelimesinin kökeni İtalyancada tersanà kelimesinden gelmektedir. Ürünleri yatlar, ticaret gemileri, endüstriyel gemiler ve savaş gemileri olabilir. Verdiği hizmette kolaylık sağlaması açısından tersane yapılarının bir kısmı deniz veya nehir içinde ve kıyısında bulunur.

Tersanelerin iç alanlarında malzemeler için istif depoları, vinçler, kızaklar, havuz, kesim / CNC, ön imalat, montaj, boru ve boya atölyeleri bulunur. Bu tarz tesislerin iç yapılarını etkileyen en önemli unsur inşa ettiği geminin cinsidir. İçindeki iş akışına göre bu yapıların içerikleri ve yerleri, üretim kolaylığı açısından önem kazanır.

**Komşu kavramlar:**

- [Gemi](https://tr.wikipedia.org/wiki/Gemi) — Gemi; dünya denizlerini, okyanuslarını, nehir, göl ve diğer yeterince derin su yollarını dolaşan, mal ve yolcu taşıyan veya savunma, araştırma ve balıkçılık gibi özel görevleri yapan büyük bir deniz taşıtıdır.
- [İtalyanca](https://tr.wikipedia.org/wiki/%C4%B0talyanca) — İtalyanca (italiano ya da lingua italiana), çoğunluğu İtalya ve İsviçre'nin güneyindeki Ticino kantonunda yaşayan 61 milyon kişi tarafından konuşulan Hint-Avrupa dil ailesine mensup bir Latin dilidir.
- [Yat](https://tr.wikipedia.org/wiki/Yat) — Yat, deniz seyahatlerinde genelde gezi ve iş amaçlı kullanılan lüks teknelerdır.
- [Vinç](https://tr.wikipedia.org/wiki/Vin%C3%A7) — Vinç, genellikle bir halat, tel halat veya zincirlerle donatılmış, malzemeleri hem kaldırmak hem indirmek hem de yatay olarak hareket ettirmek için kullanılabilen bir makine türüdür.
- [CNC](https://tr.wikipedia.org/wiki/CNC) — Sayısal kontrol (İngilizce: numerical control, NC) veya tam ismi ile bilgisayarlı sayısal kontrol (İngilizce: computer numerical control, CNC), işleme takımlarının (matkaplar, delme takımları, torna tezgâhları gibi) ve…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Tersane) · CC BY-SA 4.0 — Görsel: Acaro · CC BY 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Constanta_shipyard.JPG)*

---

## 2. Gemi inşaatı ve deniz mühendisliği

![Gemi inşaatı ve deniz mühendisliği](../../assets/lessons/shipbuilding.webp)

Gemi inşaatı ve deniz mühendisliği, gemilerin, yatların, denizaltıların ve petrol platformları gibi açık deniz yapılarının tasarım, analiz ve üretim süreçlerini kapsayan bir mühendislik disiplinidir. Genel anlamda su yüzeyinde veya altında hareket edebilen her türlü aracın hidrostatik, hidrodinamik ve yapısal hesaplamalarıyla ilgilenir. Uygulamada "gemi inşaatı" daha çok deniz taşıtlarının tekne formu ve sevk sistemlerine odaklanırken; "deniz mühendisliği" (offshore engineering) açık deniz platformları ve kıyı ötesi yapıları da içine alacak şekilde daha geniş bir alanı kapsar.

Bu alandan mezun olan mühendisler; gemi ve yat tasarımı yapan mühendislik ofislerinde, tersanelerde, liman işletmelerinde veya açık deniz yapıları inşa eden tesislerde görev alabilirler. Ayrıca Türk Loydu, Alman Loydu (DNV GL) veya İngiliz Loydu (Lloyd's Register) gibi uluslararası klaslama ve denetim kuruluşlarında enspektör olarak çalışabilirler. Disiplinin temelinde makine ve malzeme bilimi yattığı için, mezunların otomotiv veya havacılık sanayisinde istihdam edildiği de görülmektedir.

Sektörde çalışan mühendisler genellikle iki ana kola ayrılır:

Tasarım mühendisleri: Çoğunlukla ofis ortamında; bilgisayar destekli çizim (CAD), gerilme analizleri, hesaplamalı akışkanlar dinamiği ve simülasyon programları üzerine uzmanlaşırlar.

Saha mühendisleri: Doğrudan tersanelerde veya gemi üzerinde üretim takibi, kalite kontrol ve teorik tasarımda öngörülemeyen pratik sorunların çözümü aşamalarında aktif rol oynarlar.

Halk arasında veya isminden dolayı bazen deniz biyolojisi veya oşinografi ile karıştırılsa da, bu disiplin tamamen mekanik bilimler üzerine kuruludur ve biyolojik araştırmaları kapsamaz.

### 🔎 Çalışma alanları

Bu alandan mezun olan mühendisler; gemi ve yat tasarımı yapan mühendislik ofislerinde, tersanelerde, liman işletmelerinde veya açık deniz yapıları inşa eden tesislerde görev alabilirler. Ayrıca Türk Loydu, Alman Loydu (DNV GL) veya İngiliz Loydu (Lloyd's Register) gibi uluslararası klaslama ve denetim kuruluşlarında enspektör olarak çalışabilirler. Disiplinin temelinde makine ve malzeme bilimi yattığı için, mezunların otomotiv veya havacılık sanayisinde istihdam edildiği de görülmektedir.

Sektörde çalışan mühendisler genellikle iki ana kola ayrılır:

Tasarım mühendisleri: Çoğunlukla ofis ortamında; bilgisayar destekli çizim (CAD), gerilme analizleri, hesaplamalı akışkanlar dinamiği ve simülasyon programları üzerine uzmanlaşırlar.

### 🔎 Akademik tarihçe

Gemi ve deniz mühendisliğinin akademik kökenleri, geleneksel makine mühendisliğine dayanır. Teknolojik gelişmelere paralel olarak, başlangıçta makine mühendisliğinin bir alt dalı olarak öğretilmiş; ancak deniz yapılarının karmaşıklaşmasıyla bağımsız bir birime dönüşmüştür. Türkiye'deki ilk bağımsız akademik örgütlenme, İstanbul Teknik Üniversitesi bünyesinde gerçekleşmiştir.

**Maddenin ana başlıkları:** Çalışma alanları · Akademik tarihçe

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Gemi_in%C5%9Faat%C4%B1_ve_deniz_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: Winslow Homer · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Shipbuilding.png)*

---

## 3. Havuz

![Havuz](../../assets/lessons/dry_dock.webp)

Havuz, tersanelerde gemilerin inşa edildiği veya bakımlarının yapıldığı kuru ya da yüzen yapılardır.

Kuru havuz, önünde bulunan kapakları ile denizden ayrılan yapılardır. Kapaklar kapatılarak pompalar yardımı ile su dışarı basılır. Gemi tekrar yüzdürülmek istendiğinde kapaklar açılarak havuza su dolması sağlanır.

Yüzer havuz, bünyesinde bulunan tankların pompalar ile doldurulması ile batırılarak içerisine geminin girmesi sağlanır. İstendiği takdirde başka yerlere yüzdürülerek götürülebilir.

**Komşu kavramlar:**

- [Gemi](https://tr.wikipedia.org/wiki/Gemi) — Gemi; dünya denizlerini, okyanuslarını, nehir, göl ve diğer yeterince derin su yollarını dolaşan, mal ve yolcu taşıyan veya savunma, araştırma ve balıkçılık gibi özel görevleri yapan büyük bir deniz taşıtıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Havuz_%28Tersane%29) · CC BY-SA 4.0 — Görsel: Unknown; DoD photo (according to its source) · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:USS_Greeneville_(SSN_772)_-_dry_dock_Pearl_Harbor_(1).jpg)*

---

## 4. Salma

![Salma](../../assets/lessons/keel.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

The keel is the bottom-most longitudinal structural element of a watercraft, important for stability. On some sailboats, it may have a hydrodynamic and counterbalancing purpose as well. The laying of the keel is often the initial step in constructing a ship. In the British and American shipbuilding traditions, this event marks the beginning date of a ship's construction.

The word "keel" comes from Old English cēol, Old Norse kjóll, = "ship" or "keel". It has the distinction of being regarded by some scholars as the first word in the English language recorded in writing, having been recorded by Gildas in his 6th century Latin work De Excidio et Conquestu Britanniae, under the spelling cyulae (he was referring to the three ships that the Saxons first arrived in).

Carina is the Latin word for "keel" and is the origin of the term careen (to clean a keel and the hull in general, often by rolling the ship on its side). An example of this use is Careening Cove, a suburb of Sydney, Australia, where careening was carried out in the early colonial days.

The use of a keel in sailing vessels dates back to antiquity.

The wreck of an ancient Greek merchant ship known as the Kyrenia ship establishes the origin of the keel at least as far back as 315 BC.

The Uluburun shipwreck (c. 1325 BC) had a rudimentary keel, but it may have been more of a center plank than a keel.

In carvel-built hulls, construction began with the laying of the keel, followed by the stern and stem. Frames were set up afterward, set at key points along the keel. Later, the keelson was attached to the keel, either bolted or with treenails.

### 🔎 Etymology

The word "keel" comes from Old English cēol, Old Norse kjóll, = "ship" or "keel". It has the distinction of being regarded by some scholars as the first word in the English language recorded in writing, having been recorded by Gildas in his 6th century Latin work De Excidio et Conquestu Britanniae, under the spelling cyulae (he was referring to the three ships that the Saxons first arrived in).

Carina is the Latin word for "keel" and is the origin of the term careen (to clean a keel and the hull in general, often by rolling the ship on its side). An example of this use is Careening Cove, a suburb of Sydney, Australia, where careening was carried out in the early colonial days.

### 🔎 History

The use of a keel in sailing vessels dates back to antiquity.

The wreck of an ancient Greek merchant ship known as the Kyrenia ship establishes the origin of the keel at least as far back as 315 BC.

The Uluburun shipwreck (c. 1325 BC) had a rudimentary keel, but it may have been more of a center plank than a keel.

In carvel-built hulls, construction began with the laying of the keel, followed by the stern and stem. Frames were set up afterward, set at key points along the keel. Later, the keelson was attached to the keel, either bolted or with treenails.

A plank first building system that is still in use today is clinker construction, using overlapping planks which are shaped to produce the hull form. Older systems include the bottom-based method used for the planking on either side of the keel of a cog (and also in Dutch shipbuilding up to and including the 17th century).

**Maddenin ana başlıkları:** Etymology · History · Structural keels · Hydrodynamic keels

**Komşu kavramlar:**

- [Structural element](https://en.wikipedia.org/wiki/Structural_element) — In structural engineering, structural elements are used in structural analysis to split a complex structure into simple elements (each bearing a structural load). Within a structure, an element cannot be broken down…
- [Watercraft](https://en.wikipedia.org/wiki/Watercraft) — A watercraft or waterborne vessel is any vehicle designed for travel across or through water bodies, such as a boat, ship, hovercraft, submersible or submarine.
- [Sailboat](https://en.wikipedia.org/wiki/Sailboat) — A sailboat or sailing boat is a boat propelled partly or entirely by sails and is smaller than a sailing ship.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Keel) · CC BY-SA 4.0 — Görsel: U.S. Navy · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_keel_plate_of_USS_United_States_(CVA-58)_being_laid_in_a_construction_dry_dock_on_18_April_1948.jpg)*

---

## 📝 Çalışma Soruları

1. **Tersane** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Tersane** ile **Gemi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Gemi inşaatı ve deniz mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Gemi inşaatı ve deniz mühendisliği** maddesinin «Çalışma alanları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Havuz** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
6. **Havuz** ile **Gemi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Salma** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Salma** maddesinin «Etymology» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Salma** ile **Structural element** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Tersane**, **Gemi inşaatı ve deniz mühendisliği**, **Havuz**, **Salma** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Gemi İnşaatı Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Gemi İnşaatı: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Gemi İnşaatı: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Gemi İnşaatı: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Gemi İnşaatı: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Gemi İnşaatı: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Gemi İnşaatı: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
