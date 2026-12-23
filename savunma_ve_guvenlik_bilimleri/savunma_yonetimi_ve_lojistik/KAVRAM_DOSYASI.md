[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Savunma Yönetimi ve Lojistik — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Ulaştırma** | Military logistics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 1.929 |
| 2 | **Askerî tedarik zinciri yönetimi** | Military supply-chain management | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Lockheed C-130 Hercules** | Lockheed C-130 Hercules | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Konvoy** | Convoy | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Savunma Yönetimi ve Lojistik"])
    B --> K1["Ulaştırma"]
    K1 -.-> K1_1("Muharebe")
    B --> K2["Askerî tedarik zinciri yönetimi"]
    K2 -.-> K2_1("Tedarik")
    K2 -.-> K2_2("Tedarik zinciri yönetimi")
    B --> K3["Lockheed C-130 Hercules"]
    K3 -.-> K3_1("Lockheed")
    K3 -.-> K3_2("Lockheed Martin")
    B --> K4["Konvoy"]
    K4 -.-> K4_1("Motorlu taşıt")
    K4 -.-> K4_2("Gemi")
```

---

## 1. Ulaştırma

![Ulaştırma](../../assets/lessons/military_logistics.webp)

Ulaştırma ya da nakliye, muharebe hizmet destek grubunda bir sınıftır. Amacı her türlü taşımacılığı (personel, mühimmat, ikmal, akaryakıt vb.) tabur, tugay vb. ağırlıklar bölgesinden alarak cephe gerisinde lojistik merkezine götürmektir.

Ulaştırma askerî olarak güçlerin yerleşim ve hareketlenmesine uygun lojistik planlama ve operasyon bilimi, sanatıdır. Şu başlıklarla uğraşır:

Alet, mühimmat, araç ve gereçlerin tasarımı, geliştirilmesi, satın alması, depolanması, dağıtımı, bakımı, tahliyesi ve bertarafı.

Askerî bireylerin taşınması ve tahliyesi.

Yapı satın alma, tesislerin bakım, işletme ve bertarafı.

Hizmetleri bulundurmak ve teslimini sağlamak.

**Komşu kavramlar:**

- [Muharebe](https://tr.wikipedia.org/wiki/Muharebe) — Muharebe, iki veya daha fazla sayıda ordunun birbirlerine askerî açıdan üstün gelmek üzere belirli bir süre ve askerî güç kullanarak yaptıkları çatışma.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ula%C5%9Ft%C4%B1rma_%28asker%C3%AE%29) · CC BY-SA 4.0 — Görsel: Sgt. Anthony Ortiz · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:U.S._Marines_from_Combat_Logistics_Battalion_8,_Transportation_Support_Company,_work_together_with_Navy_personnel_from_Beach_Master_Unit_2_off-loading_ISO_containers_off_a_Landing_Craft_Utility_during_120615-M-KS710-039.jpg)*

---

## 2. Askerî tedarik zinciri yönetimi

![Askerî tedarik zinciri yönetimi](../../assets/lessons/military_supply_chain_management.webp)

Askerî tedarik zinciri yönetimi, askeriyede tedarik zinciri yönetimidir. Bu, askerî malzeme uygulamaları için ürün ve hizmetlerin tedarik edilmesi, imalat ve sunulmasına yönelik çapraz fonksiyonlu bir yaklaşımdır. Geniş yönetim kapsamı alt tedarikçileri, tedarikçileri, dahili bilgileri fonlamanı içerir. Askerî lojistik de, silahlı kuvvetlerin hareketini ve bakımını planlama ve yürütme bilimidir.

Sağlama, tedariklerin türü ve miktarının belirlenmesi, tedariklerin depolanması ve kurtarılması, tedariki, dağıtımı, bakımıdır. Bir askerî tedarik aşaması, tedarik programlarının belirlenmesinden bitmiş malzemelerin askerlik hizmeti tarafından kabul edilmesine kadar uzanır.

**Komşu kavramlar:**

- [Tedarik](https://tr.wikipedia.org/wiki/Tedarik) — Tedarik, bir kurum için ihtiyaç duyulan bir şeyin dış kaynaklardan uygun şartlarla elde edilmesi ve sağlanması sürecidir.
- [Tedarik zinciri yönetimi](https://tr.wikipedia.org/wiki/Tedarik_zinciri_y%C3%B6netimi) — Tedarik Zinciri Yönetimi (İng: Supply Chain Management, SCM) müşteriye, doğru ürünün, doğru zamanda, doğru yerde, doğru fiyata tüm tedarik zinciri için mümkün olan en düşük maliyetle ulaşmasını sağlayan malzeme, bilgi…
- [Fonlama](https://tr.wikipedia.org/wiki/Fonlama) — Fonlama (İngilizce: financing), finans jargonunda özkaynaklarını kullanarak kaynak sağlama yöntemidir.
- [Askerî lojistik](https://tr.wikipedia.org/wiki/Asker%C3%AE_lojistik) — Askerî lojistik, silahlı kuvvetlerin harekât, tedarik ve bakımının planlanması ve yürütülmesi bilim dalıdır.
- [Askerlik hizmeti](https://tr.wikipedia.org/wiki/Askerlik_hizmeti) — Askerlik hizmeti, herhangi bir ülkede belirli bir yaşa gelen vatandaşların, zorunlu olarak, belirli bir süre orduda görev yapması veya anlaşmalı oldukları bir süre boyunca meslek olarak icra etmesi.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Asker%C3%AE_tedarik_zinciri_y%C3%B6netimi) · CC BY-SA 4.0 — Görsel: Navy Petty Officer 2nd Class Damon Grosvenor · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Navy_Petty_Officer_fires_a_line_to_the_USNS_Supply_in_the_Baltic_Sea.jpg)*

---

## 3. Lockheed C-130 Hercules

![Lockheed C-130 Hercules](../../assets/lessons/lockheed_c_130_hercules.webp)

Lockheed C-130 Hercules, Lockheed (günümüzde Lockheed Martin) tarafından tasarlanan ve üretilen dört motorlu turboprop askerî nakliye uçağıdır. Hazırlanmamış pistlere inip kalkabilen uçak, başlangıçta asker, kargo ve tıbbi tahliye için tasarlandı. Çok yönlü uçak gövdesi, silahlı helikopter (AC-130), hava indirme, arama ve kurtarma, bilimsel araştırma desteği, havadan keşif, havada yakıt ikmali, deniz devriyesi ve havadan yangın söndürme gibi diğer görevlerde de kullanılmaktadır. Günümüzde birçok ülkenin ana taktik nakliye uçağı konumundaki C-130'un, sivil kullanım için geliştirilen Lockheed L-100 modeli de dâhil olmak üzere 40'tan fazla varyantı, 60'tan fazla ülkede hizmet vermektedir.

C-130, 1956 yılında ABD'de hizmete girdi ve kısa süre sonra Avustralya başta olmak üzere birçok ülke tarafından kullanılmaya başlandı. Hizmet verdiği yıllar boyunca Hercules, çok sayıda askerî, sivil ve insani yardım operasyonuna katıldı. 2007 yılında orijinal müşterisi olan ABD Hava Kuvvetleri'ne 50 yıl kesintisiz hizmet veren beşinci uçak oldu. 2024 itibarıyla 70 yıllık üretim süresine ulaşarak en uzun süre kesintisiz üretilen askerî uçak olma özelliğini korumaktadır.

### 🔎 Geliştirilmesi

1950 yılında başlayan Kore Savaşı'nda C-119 Flying Boxcars, C-46 Commandos ve C-47 Skytrains gibi II. Dünya Savaşı nakliye platformlarının o gününün muharebe sahası ihtiyaçlarını karşılamada yetersiz kaldığını gören ABD Hava Kuvvetleri, 1951 yılında Boeing, Douglas, Fairchild, Lockheed, Martin, Chase Aircraft, North American, Northrop ve Airlifts firmalarına bir Genel Harekât İhtiyacı (GOR) bildirisi yayınlayarak yeni bir nakliye uçağı ihtiyacı olduğunu belirtti.

Bu yeni nakliye uçağının acele ile hazırlanmış ham pistlerden hareket edebilmesi, 92 yolcu / 72 tam teşekküllü asker / 64 paraşütçü kapasiteli olması, asgari 2,000 km uçuş menziline sahip olması ve bir motoru dursa dahi uçuşa devam edebilmesi istenmekteydi.

### 🔎 Üretimi

Nakliye, havada yakıt ikmali, arama ve kurtarma, deniz karakol, silah platformu, yangın söndürme, kutup araştırmaları, meteoroloji, haritacılık, hedef çekici, füze izleyici, uzay kapsülü kurtarma, STOL araştırma, insansız hava aracı kumanda, VIP ve komuta kontrol gibi değişik görevlere yönelik 40'tan fazla versiyonda 2.300'den fazla C-130 Hercules üretilmiştir. Bunlara ilaveten uzatılmış gövdeli sivil kargo versiyonu da (L-100) vardır.

C-130 Hercules, her biri 4.508 beygir gücünde dört adet Allison T56-A15 propjet motoru ile güçlendirilmiştir. T56-A15 motorları uçağa sürat, kısa kalkış ve düşük bakım giderleri sağlamıştır. Hamilton Standart tarafından yapılan pervaneler motor başına dört adettir. Uçuşta pervaneler sabit hızla döner ve uçuş için gerekli kaldırmayı, yerde ise frenleme ve hareketi sağlar. Pervane kanatlarının uzunluğu bir uçtan bir uca 4,11 metredir.

**Maddenin ana başlıkları:** Geliştirilmesi · Üretimi · Türk Hava Kuvvetlerinde C-130 Hercules · Kullanıcılar · Teknik özellikler (C-130H Hercules)

**Komşu kavramlar:**

- [Lockheed](https://tr.wikipedia.org/wiki/Lockheed) — Lockheed Corporation, ilk olarak Loughead Aircraft Manufacturing Company (Loughead Havaaracı Üretim Şirketi) olarak kurulmuş olan Amerikan havacılık şirketi idi.
- [Lockheed Martin](https://tr.wikipedia.org/wiki/Lockheed_Martin) — Lockheed Martin çok uluslu, 1995 yılında Lockheed Corporation ve Martin Marietta iştiraki olarak kurulmuş ileri teknoloji ve havacılık şirketidir.
- [Turboprop](https://tr.wikipedia.org/wiki/Turboprop) — Turboprop, arkasında çalışan bir turbojet motorundan aldığı güçle bir pervaneyi çeviren motor türüdür.
- [Askerî nakliye uçağı](https://tr.wikipedia.org/wiki/Asker%C3%AE_nakliye_u%C3%A7a%C4%9F%C4%B1) — Askerî nakliye uçağı veya askerî taşıma uçağı, askerleri, silahları ve diğer askerî teçhizatı birçok yöntem ile herhangi bir askerî harekâtın olduğu yere (ki genellikle ticari uçuş yolları dışında kontrolsüz hava…
- [Tıbbi tahliye](https://tr.wikipedia.org/wiki/T%C4%B1bbi_tahliye) — Genellikle tıbbi tahliye, savaş alanından tahliye edilen yaralılara sıhhiyeciler tarafından sağlanan zamanında verimli hareket ve yolda bakımdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Lockheed_C-130_Hercules) · CC BY-SA 4.0 — Görsel: U.S. Air Force photo by Tech. Sgt. Howard Blair · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lockheed_C-130_Hercules.jpg)*

---

## 4. Konvoy

![Konvoy](../../assets/lessons/convoy.webp)

Konvoy, karşılıklı destek ve koruma için birlikte seyahat eden, genellikle motorlu taşıt veya gemilerden oluşan bir grup araçtır. Genellikle silahlı savunma desteğiyle bir konvoy düzenlenir. Ayrıca, uzak bölgelerden geçerken örneğin askeri olmayan bir anlamda da kullanılabilir.

**Komşu kavramlar:**

- [Motorlu taşıt](https://tr.wikipedia.org/wiki/Motorlu_ta%C5%9F%C4%B1t) — Motorlu taşıt veya otomotiv taşıtı olarak da bilinen motorlu taşıt kendinden tahrikli bir araç olup genellikle tekerlekli, demiryolu üzerinde çalışmayan (tren veya tramvay gibi) ve insan veya kargo taşımacılığı için…
- [Gemi](https://tr.wikipedia.org/wiki/Gemi) — Gemi; dünya denizlerini, okyanuslarını, nehir, göl ve diğer yeterince derin su yollarını dolaşan, mal ve yolcu taşıyan veya savunma, araştırma ve balıkçılık gibi özel görevleri yapan büyük bir deniz taşıtıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Konvoy_%28ta%C5%9F%C4%B1t%29) · CC BY-SA 4.0 — Görsel: The U.S. Army · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Flickr_-_The_U.S._Army_-_Convoy_Operations.jpg)*

---

## 📝 Çalışma Soruları

1. **Ulaştırma** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Ulaştırma** ile **Muharebe** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Askerî tedarik zinciri yönetimi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Askerî tedarik zinciri yönetimi** ile **Tedarik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
5. **Lockheed C-130 Hercules** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
6. **Lockheed C-130 Hercules** maddesinin «Geliştirilmesi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
7. **Lockheed C-130 Hercules** ile **Lockheed** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **Konvoy** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **Konvoy** ile **Motorlu taşıt** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Ulaştırma**, **Askerî tedarik zinciri yönetimi**, **Lockheed C-130 Hercules**, **Konvoy** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Savunma Yönetimi ve Lojistik Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Savunma Yönetimi ve Lojistik: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Savunma Yönetimi ve Lojistik: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Savunma Yönetimi ve Lojistik: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Savunma Yönetimi ve Lojistik: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Savunma Yönetimi ve Lojistik: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Savunma Yönetimi ve Lojistik: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
