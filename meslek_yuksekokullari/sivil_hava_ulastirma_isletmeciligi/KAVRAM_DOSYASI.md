[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Sivil Hava Ulaştırma İşletmeciliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Havalimanı terminali** | Airport terminal | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Havayolu şirketi** | Airline | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Pist** | Runway | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 22.119 |
| 4 | **Ground support equipment** | Ground support equipment | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Sivil Hava Ulaştırma İşletmeciliği"])
    B --> K1["Havalimanı terminali"]
    K1 -.-> K1_1("Havalimanı")
    K1 -.-> K1_2("Uçak")
    B --> K2["Havayolu şirketi"]
    K2 -.-> K2_1("Uçak")
    K2 -.-> K2_2("Şirket")
    B --> K3["Pist"]
    K3 -.-> K3_1("Kalkış")
    K3 -.-> K3_2("Dikdörtgen")
    B --> K4["Ground support equipment"]
    K4 -.-> K4_1("Airport")
    K4 -.-> K4_2("Aircraft")
```

---

## 1. Havalimanı terminali

![Havalimanı terminali](../../assets/lessons/airport_terminal.webp)

Havalimanı terminali veya havaalanı terminali, bir havalimanında yer alan ve yolcuların havalimanına gelişleri ile en son kalkmadan önce uçağa binişlerini sağlamak amacıyla yapılmış olan ve çeşitli bölümlerden oluşan bir binadır.

Uçuşa gidecek tipik yolcu, otomobil, taksi, otobüs veya tren ile havalimanına gelir ve terminal binasına girer. Terminal binasındaki yolcu eğer bileti hazır ise kontuar denilen yerlerde biletini vererek eğer var ise bagajını teslim eder ve uçağa binmek için gerekli olan biniş kartını alır. Sonrasında uçağa binmek üzere güvenlik bölgesine gelir, burada üst aramasındna geçtikten sonra eğer yurt dışı bir uçuş yapacak ise pasaport kontrolünden geçer, yurt içi bir uçuş ise direkt olarak uçağa bineceği ve boarding kartında yazılı olan kapıya gider. Bu kapıdan eğer uçak bu kapıya bağlı bir körüğe yanaşmış ise körükten geçerek ve eğer uçak kapıya yananaşmamış ve apronda park halinde ise bir havalimanı yolcu taşıma otobüsüne binerek uçağa gider ve boarding kartında yazan numaralı koltuğa oturur.

Özellikle bir havalimanında, yolcunun terminal binasına girişinden uçaktaki koltuğuna oturuşuna kadar izlediği yol, bazı havalimanlarında uygulanan ufak tefek değişiklikler dışında, yukarıda sıralandığı gibidir.

Kontuarlar: Bunlar biletli yolcuların biletlerinin ve bagajlarının alınıp uçağa binmelerinin sağlandığı bir çeşit gişedirler.

Güvenlik kontrolü: Özellikle 11 Eylül Olayları'ndan sonra daha da sıkılaştırılan ve bazı havalimanlarında terminalin girişinde dahi bulunan ve yolcunun uçağa binmeden önce üstünün ve bagajının arandığı bölümdür.

Pasaport kontrolü: Uluslararası uçuşa gidecek olan yolcuların pasaportalrının ulusal polis tarafından kontrol edildiği yerler.

### 🔎 İşleyiş yöntemi

Uçuşa gidecek tipik yolcu, otomobil, taksi, otobüs veya tren ile havalimanına gelir ve terminal binasına girer. Terminal binasındaki yolcu eğer bileti hazır ise kontuar denilen yerlerde biletini vererek eğer var ise bagajını teslim eder ve uçağa binmek için gerekli olan biniş kartını alır. Sonrasında uçağa binmek üzere güvenlik bölgesine gelir, burada üst aramasındna geçtikten sonra eğer yurt dışı bir uçuş yapacak ise pasaport kontrolünden geçer, yurt içi bir uçuş ise direkt olarak uçağa bineceği ve boarding kartında yazılı olan kapıya gider. Bu kapıdan eğer uçak bu kapıya bağlı bir körüğe yanaşmış ise körükten geçerek ve eğer uçak kapıya yananaşmamış ve apronda park halinde ise bir havalimanı yolcu taşıma otobüsüne binerek uçağa gider ve boarding kartında yazan numaralı koltuğa oturur.

### 🔎 İçerdiği bölümler

Kontuarlar: Bunlar biletli yolcuların biletlerinin ve bagajlarının alınıp uçağa binmelerinin sağlandığı bir çeşit gişedirler.

Güvenlik kontrolü: Özellikle 11 Eylül Olayları'ndan sonra daha da sıkılaştırılan ve bazı havalimanlarında terminalin girişinde dahi bulunan ve yolcunun uçağa binmeden önce üstünün ve bagajının arandığı bölümdür.

Pasaport kontrolü: Uluslararası uçuşa gidecek olan yolcuların pasaportalrının ulusal polis tarafından kontrol edildiği yerler.

Biniş kapıları: Uçağa binmeden önce yolcunun elindeki boarding kartın kontrol edildiği ve yolcunun uçağa alındığı kapı. Buradan geçen yolcu artık ya uçağın içindedir ya da limanın apron kısmına geçmiştir.

Duty free: Uluslararası uçacak olan yolcuların faydalanması için bulunan ve gümrüksüz çeşitli elektronik eşya, parfüm ve yiyecek gibi malzemelerin satıldığı alışveriş mekanıdır.

**Maddenin ana başlıkları:** İşleyiş yöntemi · İçerdiği bölümler

**Komşu kavramlar:**

- [Havalimanı](https://tr.wikipedia.org/wiki/Havaliman%C4%B1) — Havaalanı, hava meydanı veya havalimanı; hava araçlarının kalkması ve inmesi için özel olarak hazırlanmış, hava araçlarının bakım ve diğer ihtiyaçlarının karşılanmasına, yolcu ve yük alınmasına ve verilmesine ilişkin…
- [Uçak](https://tr.wikipedia.org/wiki/U%C3%A7ak) — Uçak veya tayyare; hava akımının başta kanatlar olmak üzere kanat profilli parçaların alt ve üst yüzeyleri arasında basınç farkı oluşturması sayesinde havada tutunarak yükselebilen, uçma özellikli motorlu bir hava…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Havaliman%C4%B1_terminali) · CC BY-SA 4.0 — Görsel: Benoît Prieur · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Aerial_wiew_of_Los_Angeles_International_Airport,_Juy_2022_(2).jpg)*

---

## 2. Havayolu şirketi

![Havayolu şirketi](../../assets/lessons/airline.webp)

Havayolu ya da hava yolu, hava taşıtlarıyla (büyük oranda uçaklarla), insan ve yük taşımacılığı yapan ticari şirket. Hızlı bir taşıma türü olan havayolu taşımacılığı diğer ulaşım metotlarına göre daha masraflıdır. Havayolu taşımacılığının önemli bir kısmı ekspres ve kurye kargo taşımacılığıdır.

Havayolu ulaşımı, I. Dünya Savaşı'ndan sonra hızla gelişti. İlk seferler 1919'da Fransa'da başladı. Atlantik seferleri 1930'da başladı. Havayolu ulaşımı uçak, yakıt, havaalanı, yol, vs. unsurlarını kapsar. Havaalanları büyük, küçük, hafif, basit uçakları kabul etmelerine göre sınıflandırılırlar.

Hav yolu sektöründe başlıca dört farklı iş modeli bulunmaktadır:

Hibrit (Network ve Düşük Maliyetli İş Modelinin Karışımı)

Bununla birlikte, önümüzdeki yıllarda bu iş modellerinin farklılaşacağı ve charter tipi iş modelinin tamamen ortadan kalkarken, ultra düşükten, premium hizmete kadar beş farklı iş modelinin sektöre hâkim olacağı belirtilmektedir.

Günümüzde, network taşıyıcılara örnek olarak Türk Hava Yolları, düşük maliyetli taşıyıcılara örnek olarak ise Ryanair gösterilebilir. Amerika Birleşik Devletleri'de jetBlue ve Avrupa'da airberlin ise, hibrit iş modelini takip eden havayolu şirketlerindendir.

### 🔎 Tarihçe

Havayolu ulaşımı, I. Dünya Savaşı'ndan sonra hızla gelişti. İlk seferler 1919'da Fransa'da başladı. Atlantik seferleri 1930'da başladı. Havayolu ulaşımı uçak, yakıt, havaalanı, yol, vs. unsurlarını kapsar. Havaalanları büyük, küçük, hafif, basit uçakları kabul etmelerine göre sınıflandırılırlar.

### 🔎 İş Modelleri

Hav yolu sektöründe başlıca dört farklı iş modeli bulunmaktadır:

Hibrit (Network ve Düşük Maliyetli İş Modelinin Karışımı)

Bununla birlikte, önümüzdeki yıllarda bu iş modellerinin farklılaşacağı ve charter tipi iş modelinin tamamen ortadan kalkarken, ultra düşükten, premium hizmete kadar beş farklı iş modelinin sektöre hâkim olacağı belirtilmektedir.

Günümüzde, network taşıyıcılara örnek olarak Türk Hava Yolları, düşük maliyetli taşıyıcılara örnek olarak ise Ryanair gösterilebilir. Amerika Birleşik Devletleri'de jetBlue ve Avrupa'da airberlin ise, hibrit iş modelini takip eden havayolu şirketlerindendir.

**Maddenin ana başlıkları:** Tarihçe · İş Modelleri

**Komşu kavramlar:**

- [Uçak](https://tr.wikipedia.org/wiki/U%C3%A7ak) — Uçak veya tayyare; hava akımının başta kanatlar olmak üzere kanat profilli parçaların alt ve üst yüzeyleri arasında basınç farkı oluşturması sayesinde havada tutunarak yükselebilen, uçma özellikli motorlu bir hava…
- [Şirket](https://tr.wikipedia.org/wiki/%C5%9Eirket) — Şirket veya firma, Türkiye yasalarına göre iki veya daha fazla gerçek veya tüzel kişinin bir araya gelerek emek veya mallarını müşterek (ortak) bir amaçla bir sözleşme ile birleştirmeleri sonucu ortaya çıkan ticari…
- [Kargo](https://tr.wikipedia.org/wiki/Kargo) — Yük, herhangi bir araç veya yük hayvanı ile, genellikle kazanç elde etmek amacıyla taşınan emtia ve mal.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Havayolu_%C5%9Firketi) · CC BY-SA 4.0 — Görsel: MarcelX42 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Frankfurt_Airport_United_Airlines_Boeing_777-224ER_N77006_(DSC02815).jpg)*

---

## 3. Pist

![Pist](../../assets/lessons/runway.webp)

Pist, hava araçlarının iniş ve kalkış yapması için kullanılan dikdörtgen şeklindeki alan. Türkçeye Fransızca piste sözcüğünden geçmiştir. Asfalt, toprak veya çim gibi farklı yüzeylere sahip olabilir. Piste geliş-gidişlerde ve meydanın diğer kısımlarında hava taşıtlarının kendi motor gücü ile yerdeki hareketlerine (rule) tahsis edilmiş yollara taksi veya rule yolları denir. Pistler ve rule yolları, bir meydandaki manevra sahasını (manoeuvring area) oluşturur.

Pistler ikişer haneli iki rakam grubu ile tanımlanırlar. İki rakam grubu arasında 180 derece açı farkı olur. Örneğin 09-27 pistindeki rakamlar bahsi geçen pistin yaklaşık olarak 090-270 derece manyetik istikametlerinde olduğunu belirtir. Pist istikametleri belirlenirken en yakın 10 dereceye tamamlanırlar.

Başta rüzgâr istikameti olmak üzere çeşitli etkenlere bakılarak pistin iniş ve kalkış istikametleri belirlenir. Her meydanda en az bir adet rüzgâr tulumu olmak zorundadır.

### 🔎 Eğim

Pist başı ile pist sonu arasındaki yükseklik farkına bağlı olarak pistler belirli bir istikamette eğimli olabilir. Kalkış yönündeki (yokuş yukarı) bir eğim uçağın kalkıştaki koşu mesafesini (ground run) azaltır. Yokuş aşağı bir eğim ise iniş mesafesini uzatır. Yokuş yukarı eğimin inişteki ve yokuş aşağı eğimin kalkıştaki faydası ise genellikle oldukça küçüktür ve uçucular tarafından bir faktörden ziyade sadece "bonus" olarak görülmelidir.

Yüksek eğim nedeniyle -rüzgâra bakılmaksızın- sürekli olarak aynı yönde kalkış veya iniş yapılan pistler mevcuttur. Bazı pistlerde içbükey veya dışbükey şekilde bombeli kısımlar olabilir. AIP AD ve benzeri havacılık yayınlarındaki pist verilerini inceleyip gerekli tedbirleri almak uçucuların sorumluluğudur.

### 🔎 Tanımlar

Eşik (threshold), pistin kullanılabilir kısmının başında, piyana tuşları şeklindeki beyaz işaretler ile belirtilen bölge.

RVR (runway visual range), pist orta hattındaki bir uçağın pilotunun pist yüzey işaretlerini ve ışıklarını görebildiği maksimum mesafe.

**Maddenin ana başlıkları:** Eğim · Tanımlar · Beyan edilen mesafeler · İşaretler

**Komşu kavramlar:**

- [Kalkış](https://tr.wikipedia.org/wiki/Kalk%C4%B1%C5%9F) — Kalkış; uçabilen canlılar ve hava taşıtlarının yer, su ve diğer yüzeylerle temasının kesilerek uçmaya başlaması.
- [Dikdörtgen](https://tr.wikipedia.org/wiki/Dikd%C3%B6rtgen) — Dikdörtgen, karşılıklı kenarları birbirine eşit, dik ve paralel olan dörtgene denir.
- [Rule](https://tr.wikipedia.org/wiki/Rule) — Rule veya taksi; bir hava taşıtının kendi gücünü (motor vs.) kullanarak yerdeki yolculuğu.
- [Açı](https://tr.wikipedia.org/wiki/A%C3%A7%C4%B1) — Açı, başlangıç noktaları ortak olan iki ışının birleşimidir.
- [Rüzgâr tulumu](https://tr.wikipedia.org/wiki/R%C3%BCzg%C3%A2r_tulumu) — Rüzgâr tulumu; yüzey rüzgârının yönünü ve şiddetini tespit etmekte kullanılan, içi hava ile dolduğunda yere paralel konuma gelen ve rüzgâr içine dönen, kumaş vb. malzemelerden üretilmiş araç.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Pist_%28havac%C4%B1l%C4%B1k%29) · CC BY-SA 4.0 — Görsel: Don Ramey Logan · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Palm_Springs_International_Airport_photo_Don_Ramey_Logan.jpg)*

---

## 4. Ground support equipment

![Ground support equipment](../../assets/lessons/ground_support_equipment.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Ground support equipment (GSE) is the support equipment found at an airport, usually on the apron, the servicing area by the terminal. This equipment is used to service the aircraft between flights. As the name suggests, ground support equipment is there to support the operations of aircraft whilst on the ground. The role of this equipment generally involves ground power operations, aircraft mobility, and cargo/passenger loading operations.

Many airlines subcontract ground handling to an airport or a handling agent, or even to another airline. Ground handling addresses the many service requirements of a passenger aircraft between the time it arrives at a terminal gate and the time it departs for its next flight. Speed, efficiency, and accuracy are important in ground handling services in order to minimize the turnaround time (the time during which the aircraft remains parked at the gate).

Small airlines sometimes subcontract maintenance to a larger carrier, as it may be a better alternative to setting up an independent maintenance base. Some airlines may enter into a Maintenance and Ground Support Agreement (MAGSA) with each other, which is used by airlines to assess costs for maintenance and support to aircraft.

Most ground services are not directly related to the actual flying of the aircraft, and instead involve other service tasks. Cabin services ensure passenger comfort and safety. They include such tasks as cleaning the passenger cabin and replenishment of on-board consumables or washable items such as soap, pillows, tissues, blankets, and magazines. Security checks are also made to make sure no threats have been left on the aircraft.

### 🔎 Non-powered equipment

Dollies are used for the transportation of loose baggages, oversized bags, mail bags, loose cargo carton boxes, etc. between the aircraft and the terminal or sorting facility. Dollies for loose baggage are fitted with a brake system which blocks the wheels from moving when the connecting rod is not attached to a tug. Most dollies for loose baggage are completely enclosed except for the sides which use plastic curtains to protect items from weather. In the US, these dollies are called Baggage Cart, but in Europe Baggage Cart means passenger baggage trolleys.

Chocks are used to prevent an aircraft from moving while parked at the gate or in a hangar. Chocks are placed in the front ('fore') and back ('aft') of the wheels of landing gear. They are made out of hard wood or hard rubber.

### 🔎 Powered equipment

Aircraft refuelers can be either a self-contained fuel truck, or a hydrant truck/cart (this variant sometimes called servicer). Fuel trucks are self-contained, typically containing up to 57,000 litres (15,000 US gal; 13,000 imp gal) of fuel and have their own pumps, filters, hoses, and other equipment. A hydrant cart or truck hooks into a central pipeline network and provides fuel to the aircraft. There is a significant advantage with hydrant systems when compared to fuel trucks, as fuel trucks must be periodically replenished.

The tugs and tractors at an airport have several purposes and represent the essential part of ground support services. They are used to move all equipment that can not move itself. This includes bag carts, mobile air conditioning units, air starters, and lavatory carts.

**Maddenin ana başlıkları:** Non-powered equipment · Powered equipment

**Komşu kavramlar:**

- [Airport](https://en.wikipedia.org/wiki/Airport) — An airport is an aerodrome with extended facilities, mostly for commercial air transport.
- [Aircraft](https://en.wikipedia.org/wiki/Aircraft) — An aircraft or aerial vehicle is a vehicle that can fly by gaining support from the air.
- [Airline](https://en.wikipedia.org/wiki/Airline) — An airline is a company that provides a regular service of air transportation for passengers or freight (cargo). Airlines use aircraft to supply these services.
- [Turnaround time](https://en.wikipedia.org/wiki/Turnaround_time) — Turnaround time (TAT) is the amount of time taken to complete a process or fulfill a request.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Ground_support_equipment) · CC BY-SA 4.0 — Görsel: darwinfish105 · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Time-lapse_and_tilt-shift_views_of_Osaka_International_Airport,_Osaka,_Japan.webm)*

---

## 📝 Çalışma Soruları

1. **Havalimanı terminali** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Havalimanı terminali** maddesinin «İşleyiş yöntemi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Havalimanı terminali** ile **Havalimanı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Havayolu şirketi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Havayolu şirketi** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Havayolu şirketi** ile **Uçak** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Pist** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Pist** maddesinin «Eğim» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Pist** ile **Kalkış** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Ground support equipment** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Ground support equipment** maddesinin «Non-powered equipment» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Ground support equipment** ile **Airport** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Havalimanı terminali**, **Havayolu şirketi**, **Pist**, **Ground support equipment** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Sivil Hava Ulaştırma İşletmeciliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Sivil Hava Ulaştırma İşletmeciliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Sivil Hava Ulaştırma İşletmeciliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Sivil Hava Ulaştırma İşletmeciliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Sivil Hava Ulaştırma İşletmeciliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Sivil Hava Ulaştırma İşletmeciliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Sivil Hava Ulaştırma İşletmeciliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
