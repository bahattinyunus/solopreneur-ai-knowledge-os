[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Ulaşım Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Transportation engineering** | Transportation engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Köprülü kavşak** | Interchange (road) | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Trafik ışığı** | Traffic light | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Toplu ulaşım** | Public transport | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 206.521 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Ulaşım Mühendisliği"])
    B --> K1["Transportation engineering"]
    K1 -.-> K1_1("Engineering")
    K1 -.-> K1_2("Scientific principles")
    B --> K2["Köprülü kavşak"]
    K2 -.-> K2_1("Kavşak")
    K2 -.-> K2_2("Alt geçit")
    B --> K3["Trafik ışığı"]
    K3 -.-> K3_1("Kavşak")
    B --> K4["Toplu ulaşım"]
    K4 -.-> K4_1("Ulaşım")
    K4 -.-> K4_2("Yük taşımacılığı")
```

---

## 1. Transportation engineering

![Transportation engineering](../../assets/lessons/transportation_engineering.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Transportation engineering or transport engineering is the application of engineering and scientific principles to the planning, design, construction, maintenance, operation, and management of transportation systems and facilities to provide the safe, efficient, rapid, comfortable, convenient, economical, and environmentally compatible movement of people and goods.

Transportation engineering encompasses the planning, design, construction, maintenance, operation, and management of highway, railway, air, pipeline, and water transportation systems and facilities, including travel demand forecasting, traffic operations, logistics, network analysis, financing, and transportation policy.

Highway engineering, railroad engineering, port and harbor engineering, and airport engineering are subdisciplines of transportation engineering.

### 🔎 Theory

The planning aspects of transportation engineering relate to elements of urban planning, and involve technical forecasting decisions and political factors. Technical forecasting of passenger travel usually involves an urban transportation planning model, requiring the estimation of trip generation, trip distribution, mode choice, and route assignment. More sophisticated forecasting can include other aspects of traveler decisions, including auto ownership, trip chaining (the decision to link individual trips together in a tour) and the choice of residential or business location (known as land use forecasting). Passenger trips are the focus of transportation engineering because they often represent the peak of demand on any transportation system.

### 🔎 Specialization

Handle the planning, design, construction, and operation of highways, roads, and other vehicular facilities as well as their related bicycle and pedestrian realms

Estimate the transportation needs of the public and then secure the funding for projects

Analyze locations of high traffic volumes and high collisions for safety and capacity

Use engineering principles to improve the transportation system

Utilize the three design controls, which are the drivers, the vehicles, and the roadways themselves

Railway engineers handle the design, construction, and operation of railroads and mass transit systems that use a fixed guideway (such as light rail or monorails).

Determine horizontal and vertical alignment of the railways

Design functional segments of stations like lines, platforms, etc.

**Maddenin ana başlıkları:** Theory · Specialization

**Komşu kavramlar:**

- [Engineering](https://en.wikipedia.org/wiki/Engineering) — Engineering is the practice of systematically applying natural science and mathematics to design and improve systems, devices, or processes that solve problems under constraints.
- [Scientific principles](https://en.wikipedia.org/wiki/Scientific_principles) — The scientific method is an empirical method for acquiring knowledge through careful observation, rigorous skepticism, hypothesis testing, and experimental validation.
- [Highway engineering](https://en.wikipedia.org/wiki/Highway_engineering) — Highway engineering is a professional engineering discipline branching from the civil engineering subdiscipline of transportation engineering that involves the planning, design, construction, operation, and maintenance…

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Transportation_engineering) · CC BY-SA 4.0 — Görsel: United States Federal Highway Administration · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:US_25E_right-of-way_engineering_drawing.jpg)*

---

## 2. Köprülü kavşak

![Köprülü kavşak](../../assets/lessons/interchange_road.webp)

Köprülü kavşak, en az iki farklı seviyeden (alt geçit ve üst geçit), tünellerden oluşan, kesintisiz ve güvenli trafik akışı sağlayan kavşaklardır. İki veya daha fazla karayolu veya otoyol arasında trafiğin hareketine izin vermek için seviye ayrımı kullanır. Burada hız sınırı kontrollü erişimli otoyol ve sınırlı erişimli otoyola kıyasla daha yüksektir.

**Komşu kavramlar:**

- [Kavşak](https://tr.wikipedia.org/wiki/Kav%C5%9Fak) — Kavşak, farklı istikametlerdeki yolların birbiri ile aynı düzlemde kesiştiği, farklı yönlerden gelen araçların emniyetle birbirlerinin güzergâhlarından geçtiği veya yön değiştirdiği nokta.
- [Alt geçit](https://tr.wikipedia.org/wiki/Alt_ge%C3%A7it) — Alt geçit, trafik akışını kesmemek için bir yolun altından geçirilen, bisikletçiler ve yayaların diğer tarafa güvenli bir şekilde ulaşmalarını sağlayan bir geçit türüdür.
- [Üst geçit](https://tr.wikipedia.org/wiki/%C3%9Cst_ge%C3%A7it) — Üst geçit bir yolun iki yanını, basamaklarla yükseltilmiş bir bağlantı ile birleştiren ve yayaların yoldaki taşıt trafiğinin çekinceleriyle karşılaşmaksızın karşıdan karşıya geçmelerini sağlayan yoldur.
- [Tünel](https://tr.wikipedia.org/wiki/T%C3%BCnel) — Tünel, uluslararası literatürde anlaşma sağlanmış bir tanımı olmamakla birlikte; genel anlamıyla yer altından kazı yapılarak oluşturulan geçitlerdir.
- [Trafik](https://tr.wikipedia.org/wiki/Trafik) — Trafik, kara yollarında taşıtların ve yayaların hareketidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/K%C3%B6pr%C3%BCl%C3%BC_kav%C5%9Fak) · CC BY-SA 4.0 — Görsel: kallerna · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lakalaivan_eritasoliittym%C3%A4_1.jpg)*

---

## 3. Trafik ışığı

![Trafik ışığı](../../assets/lessons/traffic_light.webp)

Trafik ışığı ya da trafik lambası, yol bağlantılarında, kavşaklarda, yaya geçitlerinde ve trafiğin kontrol edilmesi gereken diğer yerlerde bulunan trafik düzenleme aracı. İlk trafik ışığı 1868'de Londra'ya konmuştur. Trafik ışıkları, trafikte geçiş üstünlüğünün yerine, sürücü ve yayalara evrensel bir renk kodu ile renk sinyalleri göstererek trafiği düzenler.

Yeşil ışık: ilgili doğrultuda trafiğin akabileceğini,

Sarı ışık: ışığın yeşilden kırmızıya ya da kırmızıdan yeşile değişmek üzere olduğunu,

Kırmızı ışık: trafiğin durması gerektiğini gösterir.

Tek başına yanan sarı ışık ışığın yeşilden kırmızıya değişmek üzere olduğunu bildirirken, kırmızıyla birlikte yanan sarı ışık yeşil ışığın yanmak üzere olduğunu bildirir.

Yeşil-kırmızı renk körü insanlara kolaylık olması için genellikle kırmızı ışıklar biraz turuncu ve yeşil ışıklar da bir miktar mavi tonu içerir. "Yeşil" ışıklar çoğunlukla sarı ışığın üzerine mavi lens koyularak elde edilir.

Türkiye'de İlk trafik ışığı 1929'da İstanbul'a konmuştur.

**Komşu kavramlar:**

- [Kavşak](https://tr.wikipedia.org/wiki/Kav%C5%9Fak) — Kavşak, farklı istikametlerdeki yolların birbiri ile aynı düzlemde kesiştiği, farklı yönlerden gelen araçların emniyetle birbirlerinin güzergâhlarından geçtiği veya yön değiştirdiği nokta.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Trafik_%C4%B1%C5%9F%C4%B1%C4%9F%C4%B1) · CC BY-SA 4.0 — Görsel: Unisouth · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Modern_British_LED_Traffic_Light.jpg)*

---

## 4. Toplu ulaşım

![Toplu ulaşım](../../assets/lessons/public_transport.webp)

Toplu ulaşım veya kamu ulaşımı, bir ülkede her kullanıcı için erişilebilir olan kişi, mal veya hizmet trafiğinin bir parçasıdır. Özellikle kamu yük taşımacılığı, kamu yolcu taşımacılığı ve kamuya açık posta ve telekomünikasyon hizmetleri, bu kapsamda değerlendirilir.

Şahsî taşıt kullanılmadan yapılan tüm ulaşım sistemlerine verilen genel addır. Bazı özel insanlar için ücretsiz toplu ulaşım hizmeti mevcuttur. Genellikle toplu ulaşımda bir tarifeye göre düzenlenen, belirli güzergahlarda işletilen ve her yolculuk için ilan edilen bir ücret vardır. Bu ulaşım sisteminde birden fazla yolcu taşınmakla, enerji tasarrufu yapılır. Toplu ulaşım, şehir içi ve şehirlerarası olabilir ve kavram genel olarak tren, otobüs, tramvay, troleybüs, metro gibi taşıt ve sistemler için kullanılsa da, havayolları, feribotlar ve dolmuşları da kapsayabilmekte, insanların bir yerden bir yere ulaşımını sağlamayı amaçlamaktadır.

İnsanlar toplu ulaşım araçlarını daha çok kullanmalıdır, çünkü şu anda etkisini gösteren küresel ısınmanın nedenlerinden biri de araçlardan çıkan egzoz dumanlarıdır. Toplu taşıma araçlarında daha çok insan taşındığı için kişi başına egzoz gazı üretimi azalacak ve egzoz gazı kaynaklı kirliliğin azalması sağlanacaktır. Toplu taşıma araçları kullanımları esnasında uyulması gereken kurallar, yukarıda da belirtildiği gibi küresel ısınma faktörünü azaltacak, kişi başına düşen egzoz emisyonunu minimum seviye ye indirecektir. 21. yüzyılda sürdürülebilir ulaşımın yaygın olması amaçlanmaktadır.

### 🔎 Özellikleri

Toplu ulaşımın en önemli özellikleri şunlardır:

Her kullanıcı için genel erişilebilirlik (taşıt trafiğinde taşıma yükümlülüğü veya nakliye yükümlülüğü),

Özel imtiyazlı ulaşım şirketleri tarafından (örneğin demiryolu, havacılık, teleferikler, denizyolu ulaşımı, asansör tesisleri) veya imtiyazlı hatlar veya güzergahlarda veya imtiyazlı hizmet sağlayıcılar tarafından gerçekleştirilmesi

Taşıt trafiğinde, belirli bir tarife gibi şeffaf ve yasalarla güvence altına alınmış norm ve kurallarla ulaşım koşullarının, kurallarının ve fiyatların belirlenmesi.

Burada, kamu ulaşımı temel hizmetlerin veya kamu hizmetlerinin bir parçası olarak, sübvanse edilmiş veya uygun tarifelerle karayolu, demiryolu ve feribot ulaşım araçları, bunlardan ilki genel kullanımda “kamu ulaşım araçları” olarak adlandırılır.

**Maddenin ana başlıkları:** Özellikleri

**Komşu kavramlar:**

- [Ulaşım](https://tr.wikipedia.org/wiki/Ula%C5%9F%C4%B1m) — Ulaşım, bir yük veya kişinin bulunduğu yerden farklı bir yere taşınması faaliyetidir.
- [Yük taşımacılığı](https://tr.wikipedia.org/wiki/Y%C3%BCk_ta%C5%9F%C4%B1mac%C4%B1l%C4%B1%C4%9F%C4%B1) — Yük taşımacılığı, ticari malların ve kargoların taşınmasının fiziksel sürecidir.
- [Yol](https://tr.wikipedia.org/wiki/Yol) — Yol; ulaşımda kullanılan, uzun bir şerit şeklindeki sert yüzey.
- [Telekomünikasyon](https://tr.wikipedia.org/wiki/Telekom%C3%BCnikasyon) — Telekomünikasyon, birden fazla kişinin teknolojiyi kullanarak bilgi alışverişinde bulunmasına denir.
- [Taşıt](https://tr.wikipedia.org/wiki/Ta%C5%9F%C4%B1t) — Taşıt, ulaşım aracı veya vasıta, yük ve yolcu taşımaya yarayan araçların genel adıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Toplu_ula%C5%9F%C4%B1m) · CC BY-SA 4.0 — Görsel: MaedaAkihiko · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Series-E235-0_9.jpg)*

---

## 📝 Çalışma Soruları

1. **Transportation engineering** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Transportation engineering** maddesinin «Theory» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Transportation engineering** ile **Engineering** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Köprülü kavşak** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Köprülü kavşak** ile **Kavşak** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Trafik ışığı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Trafik ışığı** ile **Kavşak** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **Toplu ulaşım** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **Toplu ulaşım** maddesinin «Özellikleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
10. **Toplu ulaşım** ile **Ulaşım** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Transportation engineering**, **Köprülü kavşak**, **Trafik ışığı**, **Toplu ulaşım** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Ulaşım Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Ulaşım Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Ulaşım Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Ulaşım Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Ulaşım Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Ulaşım Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Ulaşım Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
