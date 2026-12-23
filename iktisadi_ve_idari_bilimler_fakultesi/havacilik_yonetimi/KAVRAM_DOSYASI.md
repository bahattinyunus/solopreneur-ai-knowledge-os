[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Havacılık Yönetimi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Havaalanı** | Airport | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Hava trafik kontrol** | Air traffic control | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 44.330 |
| 3 | **Havayolu şirketi** | Airline | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Hava trafik kontrol** | Air traffic control | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 44.330 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Havacılık Yönetimi"])
    B --> K1["Havaalanı"]
    K1 -.-> K1_1("Liman")
    K1 -.-> K1_2("Yol")
    B --> K2["Hava trafik kontrol"]
    K2 -.-> K2_1("Hava trafik hizmeti")
    B --> K3["Havayolu şirketi"]
    K3 -.-> K3_1("Uçak")
    K3 -.-> K3_2("Şirket")
    B --> K4["Hava trafik kontrol"]
    K4 -.-> K4_1("Hava trafik hizmeti")
```

---

## 1. Havaalanı

![Havaalanı](../../assets/lessons/airport.webp)

Havaalanı, hava meydanı veya havalimanı; hava araçlarının kalkması ve inmesi için özel olarak hazırlanmış, hava araçlarının bakım ve diğer ihtiyaçlarının karşılanmasına, yolcu ve yük alınmasına ve verilmesine ilişkin tesisleri bünyesinde bulunduran yerlerdir.

Havaalanında hava araçlarının inip kalkması için en az bir yüzey (uçaklar için pist, helikopterler için heliped veya deniz uçakları için bir su kıyısı) bulunur, ayrıca genelde hava trafik kontrol kulesi, hangar, terminal binası gibi binalar da vardır.

Havaalanı veya heliport niteliğinde olmayıp hava araçlarının performanslarına uygun olarak, pilot sorumluluğunda iniş ve/veya kalkış yapabileceği alanlara hava kampüsü denir. Büyük havaalanlarında kontrol kulesi, yolcu tesisleri (lokanta, bekleme alanları vb.), bakım tesisleri, hangarlar, kargo depoları, gümrük tesisleri, itfaiye ve acil müdahale bölümleri gibi birçok bölüm ve altyapı teşkilatını kapsayabilir. Askeri havaalanına hava üssü denir. Sırf helikopterler için olan havaalanlarına heliport denir.

Çoğu dilde uçakların destinasyonuna iniş yapması, gemilerin limana yanaşmasına benzetilerek iniş kalkış yapılan yere "hava limanı" denir (örneğin airport, aéroport, flughafen, vs.). Bir havaalanının havalimanı teriminin kullanılabilmesi yerel sivil havacılık kurumunun tesciline bağlıdır (örneğin ABD'de Federal Havacılık İdaresi FAA veya Türkiye'de Devlet Hava Meydanları İşletmesi (DHMİ)). Türkiye'de bir havaalanının DHMİ tarafından havalimanı olarak tescil edilebilmesi için birden fazla pisti ve uçak yanaşma yeri bulunması, gece uçuşlarına açık, gerekli teknik donanım ve malzemeye sahip, hava trafiği yoğun olması gerekmektedir.

### 🔎 Terminoloji

Türkçede havaalanları için hava meydanı, uçak alanı, havalimanı terimleri de kullanılabilir, bunların en yaygın olanı havaalanıdır ('uçak alanı' Kuzey Kıbrıs'ta kullanılanılır). Tarihsel nedenlerden dolayı havaalanları ile ilgili resmî kuruluşların adlarında "hava meydanı" geçer (Türkiye Cumhuriyeti Ulaştırma ve Altyapı Bakanlığı'na bağlı Demiryollar, Limanlar ve Hava Meydanları İnşaatı Genel Müdürlüğü ve Devlet Hava Meydanları İşletmesi) ve pek çok kanun ve yönetmelikte havaalanlarından "hava meydanı" terimi kullanılır. Türkiye'deki hava meydanlarının işletmesinden sorumlu olan DHMİ, bunları hava limanı ve havaalanı olarak ikiye ayırır.

**Maddenin ana başlıkları:** Terminoloji

**Komşu kavramlar:**

- [Liman](https://tr.wikipedia.org/wiki/Liman) — Liman; gemi, tekne gibi deniz araçlarının park yeri, gemilerin konteyner ve kargolarını boşaltıp yüklediği ticaret merkezi, vinç barındıran ve genellikle gümrük de bulunduran mekanlardır.
- [Yol](https://tr.wikipedia.org/wiki/Yol) — Yol; ulaşımda kullanılan, uzun bir şerit şeklindeki sert yüzey.
- [Uçak](https://tr.wikipedia.org/wiki/U%C3%A7ak) — Uçak veya tayyare; hava akımının başta kanatlar olmak üzere kanat profilli parçaların alt ve üst yüzeyleri arasında basınç farkı oluşturması sayesinde havada tutunarak yükselebilen, uçma özellikli motorlu bir hava…
- [Pist](https://tr.wikipedia.org/wiki/Pist) — Pist sözcüğü ile şunlardan biri kastedilmiş olabilir:
- [Helikopter](https://tr.wikipedia.org/wiki/Helikopter) — Helikopter, dikey kalkış ve iniş yapabilen döner kanatlı bir hava taşıtıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Havaalan%C4%B1) · CC BY-SA 4.0 — Görsel: CellarDoor85 (Robert Aehnelt). · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Airport_infrastructure.png)*

---

## 2. Hava trafik kontrol

![Hava trafik kontrol](../../assets/lessons/air_traffic_control.webp)

Hava trafik kontrol hizmeti (ATC), hava araçlarının manevra sahasında, apronda veya uçuşun herhangi bir safhasında birbirleriyle ve manialarla çarpışmalarını önlemek; emniyetli, verimli ve düzenli hava trafik akışını sağlamak amacıyla verilen hava trafik hizmeti (ATS) türü. ATC kısaltması İngilizce Air Traffic Control kavramının akronimidir. ATC hizmeti veren görevlilere hava trafik kontrolörü (ATCO) denir.

ATC hizmetleri uluslararası şekilde İngilizce olarak yerine getirilir. ATC birimleri fonksiyonlarına göre şu çağrı adlarından birini alırlar:

Herhangi bir hava trafik hizmet biriminin görevini belirtmeyen (yanıltıcı) bir çağrı adı kullanması suç teşkil eder.

### 🔎 Hava trafik kontrolörleri

ATC'ler Ulaştırma Bakanlığı Sivil Havacılık genel Müdürlüğü tarafından yapılan lisans sınavı sonucunda lisanslandırılmış lisanslı kişilerdir. Türkiye'deki ilgili kurum Ulaştırma Bakanlığı Devlet Hava Meydanları İşletmesi'dir.

Hava trafik kontrolörleri lisanslarına ek olarak aşağıdaki alanlarda derece sınavlarına girerler ve bu sınavlarda başarılı oldukları takdirde dereceleriyle ilgili hava trafik hizmeti görevini yerine getirirler.İlgili dereceler şunlardır:

Hava trafik kontrolörleri, iyi derece İngilizce bilmek ve her sene, çalıştıkları bölgeyle ilgili derece yenileme sınavlarına girmek zorundadırlar. Bu sınavlara girebilmek için her sene SHGM tarafından yetkilendirmiş havacılık tıp merkezlerinden ICAO Ek-1 Sınıf 3'e uygun heyet raporu almak zorunlulukları vardır.

**Maddenin ana başlıkları:** Görevler · Hava trafik kontrolörleri

**Komşu kavramlar:**

- [Hava trafik hizmeti](https://tr.wikipedia.org/wiki/Hava_trafik_hizmeti) — Hava trafik hizmeti (ATS), uçuş ve yer emniyetini artırmak ve uçuşların akıcı gerçekleşmesine yardımcı olmak için çeşitli havacılık birimleri tarafından, gerçek zamanlı olarak, havacılara sağlanan hizmet.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Hava_trafik_kontrol) · CC BY-SA 4.0 — Görsel: Yatrik Sheth · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:New-MIAL-ATC-Tower.jpg)*

---

## 3. Havayolu şirketi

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

## 4. Hava trafik kontrol

![Hava trafik kontrol](../../assets/lessons/control_tower.webp)

Hava trafik kontrol hizmeti (ATC), hava araçlarının manevra sahasında, apronda veya uçuşun herhangi bir safhasında birbirleriyle ve manialarla çarpışmalarını önlemek; emniyetli, verimli ve düzenli hava trafik akışını sağlamak amacıyla verilen hava trafik hizmeti (ATS) türü. ATC kısaltması İngilizce Air Traffic Control kavramının akronimidir. ATC hizmeti veren görevlilere hava trafik kontrolörü (ATCO) denir.

ATC hizmetleri uluslararası şekilde İngilizce olarak yerine getirilir. ATC birimleri fonksiyonlarına göre şu çağrı adlarından birini alırlar:

Herhangi bir hava trafik hizmet biriminin görevini belirtmeyen (yanıltıcı) bir çağrı adı kullanması suç teşkil eder.

### 🔎 Hava trafik kontrolörleri

ATC'ler Ulaştırma Bakanlığı Sivil Havacılık genel Müdürlüğü tarafından yapılan lisans sınavı sonucunda lisanslandırılmış lisanslı kişilerdir. Türkiye'deki ilgili kurum Ulaştırma Bakanlığı Devlet Hava Meydanları İşletmesi'dir.

Hava trafik kontrolörleri lisanslarına ek olarak aşağıdaki alanlarda derece sınavlarına girerler ve bu sınavlarda başarılı oldukları takdirde dereceleriyle ilgili hava trafik hizmeti görevini yerine getirirler.İlgili dereceler şunlardır:

Hava trafik kontrolörleri, iyi derece İngilizce bilmek ve her sene, çalıştıkları bölgeyle ilgili derece yenileme sınavlarına girmek zorundadırlar. Bu sınavlara girebilmek için her sene SHGM tarafından yetkilendirmiş havacılık tıp merkezlerinden ICAO Ek-1 Sınıf 3'e uygun heyet raporu almak zorunlulukları vardır.

**Maddenin ana başlıkları:** Görevler · Hava trafik kontrolörleri

**Komşu kavramlar:**

- [Hava trafik hizmeti](https://tr.wikipedia.org/wiki/Hava_trafik_hizmeti) — Hava trafik hizmeti (ATS), uçuş ve yer emniyetini artırmak ve uçuşların akıcı gerçekleşmesine yardımcı olmak için çeşitli havacılık birimleri tarafından, gerçek zamanlı olarak, havacılara sağlanan hizmet.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Hava_trafik_kontrol) · CC BY-SA 4.0 — Görsel: Yatrik Sheth · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:New-MIAL-ATC-Tower.jpg)*

---

## 📝 Çalışma Soruları

1. **Havaalanı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Havaalanı** maddesinin «Terminoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Havaalanı** ile **Liman** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Hava trafik kontrol** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Hava trafik kontrol** maddesinin «Görevler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Hava trafik kontrol** ile **Hava trafik hizmeti** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Havayolu şirketi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Havayolu şirketi** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Havayolu şirketi** ile **Uçak** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Hava trafik kontrol** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Hava trafik kontrol** maddesinin «Görevler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Hava trafik kontrol** ile **Hava trafik hizmeti** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Havaalanı**, **Hava trafik kontrol**, **Havayolu şirketi**, **Hava trafik kontrol** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Havacılık Yönetimi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Havacılık Yönetimi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Havacılık Yönetimi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Havacılık Yönetimi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Havacılık Yönetimi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Havacılık Yönetimi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Havacılık Yönetimi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
