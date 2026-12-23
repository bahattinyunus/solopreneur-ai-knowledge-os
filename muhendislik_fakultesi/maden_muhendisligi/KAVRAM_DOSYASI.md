[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Maden Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Maden mühendisliği** | Mining engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 570.543 |
| 2 | **Açık ocak madenciliği** | Open-pit mining | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 7.531 |
| 3 | **Underground hard-rock mining** | Underground hard-rock mining | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Döner kepçeli ekskavatör** | Bucket-wheel excavator | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Maden Mühendisliği"])
    B --> K1["Maden mühendisliği"]
    K1 -.-> K1_1("Mühendislik")
    K1 -.-> K1_2("Açık ocak madenciliği")
    B --> K2["Açık ocak madenciliği"]
    K2 -.-> K2_1("Surface mining")
    K2 -.-> K2_2("Minerals")
    B --> K3["Underground hard-rock mining"]
    K3 -.-> K3_1("Mining")
    K3 -.-> K3_2("Mineral")
    B --> K4["Döner kepçeli ekskavatör"]
    K4 -.-> K4_1("Ekskavatör")
    K4 -.-> K4_2("Madencilik")
```

---

## 1. Maden mühendisliği

![Maden mühendisliği](../../assets/lessons/mining_engineering.webp)

Maden mühendisliği, madenlerin bulunması, çıkarılması ve zenginleştirilmesi konularında eğitim ve araştırma yapan mühendislik dalıdır.

Açık ocak madenciliği; yer altında bulunduğu saptanmış ya da mostra vermiş cevherin ekonomik olarak, üzerindeki örtü tabakasının kaldırılarak kazanılması işlemini anlatan madencilik yöntemidir.

Madencilik; yer altında bulunduğu saptanmış ya da mostra vermiş cevherin ekonomik olarak, yer altından çeşitli yöntemlerle çıkarılmasını işlemini anlatan madencilik yöntemidir.

Cevher hazırlama, temel olarak, ekonomik olarak kıymetli mineralleri cevherden ayırma işlemidir. Cevher hazırlama genel olarak dört aşamadan oluşur. Bu aşamalar, boyut küçültme, sınıflandırma, zenginleştirme ve susuzlandırmadır. Bunun yanında cevher zenginleştirme için çeşitli hidrometalurjik ve pirometalurjik yöntemlerden de yararlanılmaktadır.

Madenlerin çıkarılması genel olarak açık ocak madenciliği ve Madencilik diye ikiye ayrılmıştır. Bunun yanında cevher zenginleştirme işlemi de maden mühendislerinin öncelikli çalıştığı alanlar arasındadır. Bu alanlar dışında maden mühendisleri, kaya ve zemin mekaniği araştırmalarında ve su sondaj, temel sondaj, zemin iyileştirme dallarında da çalışmaktadır. Yeni gelişmekte olan derin deniz madenciliği ve uzay madenciliği gibi konular da ileride maden mühendislerinin çalışma alanları olacaklardır. Son yıllarda ise disiplinler arası konulardan olan beton endüstrisi (agrega, çimento), kil endüstrisi (tuğla, kiremit, seramik) ve cam endüstrisi gibi sektörlerde maden mühendisleri kalite ve üretim sahalarında çalışmaktadırlar.

### 🔎 Dalları

Açık ocak madenciliği; yer altında bulunduğu saptanmış ya da mostra vermiş cevherin ekonomik olarak, üzerindeki örtü tabakasının kaldırılarak kazanılması işlemini anlatan madencilik yöntemidir.

Madencilik; yer altında bulunduğu saptanmış ya da mostra vermiş cevherin ekonomik olarak, yer altından çeşitli yöntemlerle çıkarılmasını işlemini anlatan madencilik yöntemidir.

Cevher hazırlama, temel olarak, ekonomik olarak kıymetli mineralleri cevherden ayırma işlemidir. Cevher hazırlama genel olarak dört aşamadan oluşur. Bu aşamalar, boyut küçültme, sınıflandırma, zenginleştirme ve susuzlandırmadır. Bunun yanında cevher zenginleştirme için çeşitli hidrometalurjik ve pirometalurjik yöntemlerden de yararlanılmaktadır.

### 🔎 Çalışma alanları

Madenlerin çıkarılması genel olarak açık ocak madenciliği ve Madencilik diye ikiye ayrılmıştır. Bunun yanında cevher zenginleştirme işlemi de maden mühendislerinin öncelikli çalıştığı alanlar arasındadır. Bu alanlar dışında maden mühendisleri, kaya ve zemin mekaniği araştırmalarında ve su sondaj, temel sondaj, zemin iyileştirme dallarında da çalışmaktadır. Yeni gelişmekte olan derin deniz madenciliği ve uzay madenciliği gibi konular da ileride maden mühendislerinin çalışma alanları olacaklardır. Son yıllarda ise disiplinler arası konulardan olan beton endüstrisi (agrega, çimento), kil endüstrisi (tuğla, kiremit, seramik) ve cam endüstrisi gibi sektörlerde maden mühendisleri kalite ve üretim sahalarında çalışmaktadırlar. Maden mühendisleri kazı ve hafriyat bilgilerinden dolayı ise yoğun bir şekilde metro, baraj, otoyol yapımı aşamalarında da çalışmaktadırlar.

**Maddenin ana başlıkları:** Dalları · Çalışma alanları

**Komşu kavramlar:**

- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.
- [Açık ocak madenciliği](https://tr.wikipedia.org/wiki/A%C3%A7%C4%B1k_ocak_madencili%C4%9Fi) — Açık ocak madenciliği; yer altında bulunduğu saptanmış ya da mostra vermiş madenin ekonomik olarak, yer altına inilmeden üzerindeki örtü tabakasının kaldırılarak kazanılması işlemini anlatan madencilik yöntemidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Maden_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: Stephen Codrington · CC BY 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kalgoorlie_open_cast_mine.jpg)*

---

## 2. Açık ocak madenciliği

![Açık ocak madenciliği](../../assets/lessons/open_pit_mining.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Open-pit mining, also known as open-cast or open-cut mining and in larger contexts mega-mining, is a surface mining technique that extracts rock or minerals from the earth.

Open-pit mines are used when deposits of commercially useful ore or rocks are found near the surface where the overburden is relatively thin. In contrast, deeper mineral deposits can be reached using underground mining.

This form of mining can have a significant negative impact on the environment.

Miners typically drill a series of test holes to locate an underground ore body. From the extracted samples, they can determine the extent of the ore. This helps them determine the likely location of the veins or benches of ore and its commercial value. Open-pit mines that produce building materials and dimension stone are commonly referred to as quarries.

Open-cast mines are dug on benches, which describe vertical levels of the hole. The interval of the benches depends on the deposit being mined, the mineral being mined, and the size of the machinery that is being used. Generally, large mine benches are 12 to 15 metres thick. In contrast, many quarries do not use benches, as they are usually shallow. Mining can be conducted on more than one bench at a time, and access to different benches is done with a system of ramps. The width of each bench is determined by the size of the equipment being used, generally 20–40 metres wide. Downward ramps are created to allow mining on a new level to begin. This new level will become progressively wider to form the new pit bottom. As mining progresses, more benches are created at the bottom of the pit as the pit becomes deeper to extract more ore from the bottom of the pit.

### 🔎 Extraction

Miners typically drill a series of test holes to locate an underground ore body. From the extracted samples, they can determine the extent of the ore. This helps them determine the likely location of the veins or benches of ore and its commercial value. Open-pit mines that produce building materials and dimension stone are commonly referred to as quarries.

Open-cast mines are dug on benches, which describe vertical levels of the hole. The interval of the benches depends on the deposit being mined, the mineral being mined, and the size of the machinery that is being used. Generally, large mine benches are 12 to 15 metres thick. In contrast, many quarries do not use benches, as they are usually shallow. Mining can be conducted on more than one bench at a time, and access to different benches is done with a system of ramps.

### 🔎 After closure

Open-pit mines are typically worked until either the mineral resource is exhausted, or an increasing ratio of overburden to ore makes further mining uneconomic. After open-pit mines are closed, they are sometimes converted to landfills for disposal of solid waste. Some form of water control is usually required to keep the mine pit from becoming a lake. Several former open-pit mines have been deliberately converted into artificial lakes, forming areas such as the Lusatian Lake District, the Central German Lake District or the Upper Palatinate Lake District. A particular concern in the formation of these lakes is acid mine drainage.

**Maddenin ana başlıkları:** Extraction · After closure · Impacts · Hydrology in mining · Untopping · Rehabilitation · Typical open cut grades

**Komşu kavramlar:**

- [Surface mining](https://en.wikipedia.org/wiki/Surface_mining) — Surface mining, including strip mining, open-pit mining and mountaintop removal mining, is a broad category of mining in which soil and rock overlying the mineral deposit (the overburden) are removed, in contrast to…
- [Minerals](https://en.wikipedia.org/wiki/Minerals) — In geology and mineralogy, a mineral or mineral species is, broadly speaking, a solid substance with a fairly well-defined chemical composition and a specific crystal structure that occurs naturally in pure form.
- [Overburden](https://en.wikipedia.org/wiki/Overburden) — In mining, overburden (also called waste or spoil) is the material that lies above an area that lends itself to economical exploitation, such as the rock, soil, and ecosystem that lies above a coal seam or ore body.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Open-pit_mining) · CC BY-SA 4.0 — Görsel: Geomartin · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Twincreeksblast.jpg)*

---

## 3. Underground hard-rock mining

![Underground hard-rock mining](../../assets/lessons/underground_mining_hard_rock.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Underground hard-rock mining refers to various underground mining techniques used to excavate "hard" minerals, usually those containing metals, such as ore containing gold, silver, iron, copper, zinc, nickel, tin, and lead. It also involves the same techniques used to excavate ores of gems, such as diamonds and rubies. Soft-rock mining refers to the excavation of softer minerals, such as salt, coal, and oil sands.

Accessing underground ore can be achieved via a decline (ramp), inclined vertical shaft or adit.

Declines can be a spiral tunnel which circles either the flank of the deposit or circles around the deposit. The decline begins with a box cut, which is the portal to the surface. Depending on the amount of overburden and quality of bedrock, a galvanized steel culvert may be required for safety purposes. They may also be started into the wall of an open cut mine.

Shafts are vertical excavations sunk adjacent to an ore body. Shafts are sunk for ore bodies where haulage to surface via truck is not economical. Shaft haulage is more economical than truck haulage at depth, and a mine may have both a decline and a ramp.

Adits are horizontal excavations into the side of a hill or mountain. Adits are used for horizontal or near-horizontal ore bodies where there is no need for a ramp or shaft.

Declines are often started from the side of the high wall of an open cut mine when the ore body is of a payable grade sufficient to support an underground mining operation, but the strip ratio has become too great to support open cast extraction methods.

### 🔎 Mine access

Accessing underground ore can be achieved via a decline (ramp), inclined vertical shaft or adit.

Declines can be a spiral tunnel which circles either the flank of the deposit or circles around the deposit. The decline begins with a box cut, which is the portal to the surface. Depending on the amount of overburden and quality of bedrock, a galvanized steel culvert may be required for safety purposes. They may also be started into the wall of an open cut mine.

Shafts are vertical excavations sunk adjacent to an ore body. Shafts are sunk for ore bodies where haulage to surface via truck is not economical. Shaft haulage is more economical than truck haulage at depth, and a mine may have both a decline and a ramp.

Adits are horizontal excavations into the side of a hill or mountain. Adits are used for horizontal or near-horizontal ore bodies where there is no need for a ramp or shaft.

### 🔎 Development mining vs. production mining

There are two principal phases of underground mining: development mining and production mining.

Development mining is composed of excavation almost entirely in (non-valuable) waste rock in order to gain access to the orebody. There are six steps in development mining: remove previously blasted material (muck out round), scaling (removing any unstable slabs of rock hanging from the roof and sidewalls to protect workers and equipment from damage), installing support or/and reinforcement using shotcrete or other supports, drill face rock, load explosives, and blast explosives. To start the mining, the first step is to make the path to go down. The path is defined as 'Decline' as describe above. Before the start of a decline, all pre-planning of the power facility, drilling arrangement, de-watering, ventilation and, muck withdrawal facilities are required.

**Maddenin ana başlıkları:** Mine access · Development mining vs. production mining · Ventilation · Ground support · Stope and retreat vs. stope and fill · Methods · Ore removal · Deepest mines

**Komşu kavramlar:**

- [Mining](https://en.wikipedia.org/wiki/Mining) — Mining is the extraction of geological materials and minerals from Earth's surface.
- [Mineral](https://en.wikipedia.org/wiki/Mineral) — In geology and mineralogy, a mineral or mineral species is, broadly speaking, a solid substance with a fairly well-defined chemical composition and a specific crystal structure that occurs naturally in pure form.
- [Metal](https://en.wikipedia.org/wiki/Metal) — A metal (from Ancient Greek μέταλλον (métallon) 'mine, quarry, metal') is a material that, when polished or fractured, shows a lustrous appearance, and conducts electricity and heat relatively well.
- [Ore](https://en.wikipedia.org/wiki/Ore) — Ore is natural rock or sediment that contains one or more valuable minerals, typically including metals, concentrated above background levels, and that is economically viable to mine and process.
- [Gold](https://en.wikipedia.org/wiki/Gold) — Gold is a chemical element; its chemical symbol is Au (from Latin aurum) and atomic number 79. In its pure form, it is a bright-metallic-yellow, dense, soft, malleable, and ductile metal.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Underground_hard-rock_mining) · CC BY-SA 4.0 — Görsel: Kelapstick · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Underground_3D_model.jpg)*

---

## 4. Döner kepçeli ekskavatör

![Döner kepçeli ekskavatör](../../assets/lessons/bucket_wheel_excavator.webp)

Döner kepçeli ekskavatörler madencilikte ve inşaatlarda kullanılan ağır araçlardır. Günümüze kadar yapılmış olan en büyük araçlar döner kepçeli ekskavatörlerdir.

Ekskavatörün kendisi, büyük bir disk üzerinde dönebilen bir gövdeden oluşmaktadır. Gövdeye yerleştrilmiş kol üzerinde bir tambur, tamburun üzerinde ise kepçeler yer almaktadır. Tambur döndükçe, kepçeler yumuşak olan veya daha önceden belli yöntemlerle (Ör. Patlatma) gevşetilmiş malzemeyi kopartırlar. Sökülen malzeme, tambur üzerinde dönen kepçelerden, konveyör bant üzerine dökülür. Bu bant malzemeyi tüm gövde boyunca taşır. Konveyör bant ile, ekskavatörün son ucuna taşınan malzeme, bu noktadan itibaren başka bantlar vasıtasıyla nakledilebilir.

Orta ölçekli olanlar hidrolik yürüyüş takımlarıyla hareket ederken, daha büyük boyutlardakiler çelik paletlerle hareket ederler. En önemli hususlardan birisi; kazı yapan kolun 20o'den fazla eğimle çalıştırılamayacağıdır. 20o'den fazla eğim kullanılırsa, malzeme banttan dökülerek nakliye problerine sebep olur.

Özellikle büyük boyutlardaki döner kepçeli ekskavatörler 200 m. uzunluğunda ve 100 m. yükseliğinde üretilmektedirler. Bu dev makinaların üretimi yaklaşık 100 milyon dolara mal olmaktadır. Montaj süreleri ortalama 5 yıldır ve makineyi 5 kişilik bir operatör grubu kontrol eder. Ağırlıkları 13.000 tondan fazladır. Teorik kapasiteleri ise 12.000 m³/s'dir.

### 🔎 Çalışma şekli

Ekskavatörün kendisi, büyük bir disk üzerinde dönebilen bir gövdeden oluşmaktadır. Gövdeye yerleştrilmiş kol üzerinde bir tambur, tamburun üzerinde ise kepçeler yer almaktadır. Tambur döndükçe, kepçeler yumuşak olan veya daha önceden belli yöntemlerle (Ör. Patlatma) gevşetilmiş malzemeyi kopartırlar. Sökülen malzeme, tambur üzerinde dönen kepçelerden, konveyör bant üzerine dökülür. Bu bant malzemeyi tüm gövde boyunca taşır. Konveyör bant ile, ekskavatörün son ucuna taşınan malzeme, bu noktadan itibaren başka bantlar vasıtasıyla nakledilebilir.

Orta ölçekli olanlar hidrolik yürüyüş takımlarıyla hareket ederken, daha büyük boyutlardakiler çelik paletlerle hareket ederler. En önemli hususlardan birisi; kazı yapan kolun 20o'den fazla eğimle çalıştırılamayacağıdır. 20o'den fazla eğim kullanılırsa, malzeme banttan dökülerek nakliye problerine sebep olur.

### 🔎 Boyut

Özellikle büyük boyutlardaki döner kepçeli ekskavatörler 200 m. uzunluğunda ve 100 m. yükseliğinde üretilmektedirler. Bu dev makinaların üretimi yaklaşık 100 milyon dolara mal olmaktadır. Montaj süreleri ortalama 5 yıldır ve makineyi 5 kişilik bir operatör grubu kontrol eder. Ağırlıkları 13.000 tondan fazladır. Teorik kapasiteleri ise 12.000 m³/s'dir.

**Maddenin ana başlıkları:** Çalışma şekli · Boyut

**Komşu kavramlar:**

- [Ekskavatör](https://tr.wikipedia.org/wiki/Ekskavat%C3%B6r) — Ekskavatör (kazaratar, kazmaç), toprak işlerinde kullanılan bir iş makinesidir.
- [Madencilik](https://tr.wikipedia.org/wiki/Madencilik) — Madencilik, yeraltındaki maden cevherlerinin araştırılması, çıkarılması ve işletilmesiyle ilgili teknik ve yöntemlerin bütünüdür.
- [İnşaat](https://tr.wikipedia.org/wiki/%C4%B0n%C5%9Faat) — İnşaat ya da yapım, bina, altyapı, endüstriyel sanayi yapıları gibi insan ihtiyaçlarına karşılık gelen, üretime dayalı her çeşit yapının amacına uygun inşa edilme sürecidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/D%C3%B6ner_kep%C3%A7eli_ekskavat%C3%B6r) · CC BY-SA 4.0 — Görsel: Raimond Spekking · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Garzweiler_Tagebau-1230.jpg)*

---

## 📝 Çalışma Soruları

1. **Maden mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Maden mühendisliği** maddesinin «Dalları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Maden mühendisliği** ile **Mühendislik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Açık ocak madenciliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Açık ocak madenciliği** maddesinin «Extraction» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Açık ocak madenciliği** ile **Surface mining** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Underground hard-rock mining** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Underground hard-rock mining** maddesinin «Mine access» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Underground hard-rock mining** ile **Mining** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Döner kepçeli ekskavatör** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Döner kepçeli ekskavatör** maddesinin «Çalışma şekli» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Döner kepçeli ekskavatör** ile **Ekskavatör** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Maden mühendisliği**, **Açık ocak madenciliği**, **Underground hard-rock mining**, **Döner kepçeli ekskavatör** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Maden Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Maden Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Maden Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Maden Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Maden Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Maden Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Maden Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
