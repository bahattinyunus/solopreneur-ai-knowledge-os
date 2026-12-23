[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Harita ve Kadastro — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Kadastro** | Cadastre | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 19.127 |
| 2 | **Teodolit** | Theodolite | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 41.025 |
| 3 | **Yerölçüm** | Surveying | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Coğrafi bilgi sistemi** | Geographic information system | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 241.932 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Harita ve Kadastro"])
    B --> K1["Kadastro"]
    K1 -.-> K1_1("Türk Dil Kurumu")
    K1 -.-> K1_2("Tapu sicili")
    B --> K2["Teodolit"]
    K2 -.-> K2_1("Cam")
    K2 -.-> K2_2("Fotoğraf")
    B --> K3["Yerölçüm"]
    K3 -.-> K3_1("Yeryüzü")
    K3 -.-> K3_2("Matematik")
    B --> K4["Coğrafi bilgi sistemi"]
    K4 -.-> K4_1("Coğrafi")
    K4 -.-> K4_2("Bilgi Sistemi")
```

---

## 1. Kadastro

![Kadastro](../../assets/lessons/cadastre.webp)

Kadastro, bir bölgedeki özel arsaların kaydıdır; bu arsalar sistematik şekilde numaralandırılır, her birinin çevresi ve parsel tanımlayıcısı büyük ölçekli haritalarda gösterilir, hem haritada hem de kayıt defterinde bu arsanın niteliği, büyüklüğü, değeri ve onunla ilgili hukukî haklar belirtilir. Gündelik dilde kadastronun birkaç anlamı vardır: Birincisi, özel arsaların bir kamu kuruluşunda tutulan kayıtlarıdır. İkinci anlamı bu kayıtları tutan ve onları idare eden kuruluşun adıdır. Üçüncü anlamı bu kuruluşun yaptığı işlerdir. Türk Dil Kurumu kadastroyu "bir ülkedeki her çeşit arazi ve mülk yerinin, alanının, sınırlarının ve değerlerinin devlet eliyle belirlenip plana bağlanması işi" olarak tanımlar. Türk Kadastro Kanunu'nda kadastro "taşınmaz malların sınırlarının arazi ve harita üzerinde belirtilerek hukuki durumlarının ve üzerindeki hakların tespit edilmesi işlemi" olarak tanımlanmıştır. Sıfat hali "kadastral"dir. Kadastral haritalara güncel dilde tapu haritası veya kadastro paftası da denir. Kadastrolar dünyada çoğu ülkede, tapu sicili gibi başka belgelerin eşliğinde kullanılır.

### 🔎 Etimoloji

Kadastro, Fransızca "Cadastre", o dile de İtalyanca "catastro" sözcüğünden gelmiştir. Catastro sözcüğünün kaynağı Yunanca κατάστιχον ([katastikhon], defter veya kayıt) ve ondan önce κατά στίχον ([kata stikhon] "çizgi üzerinden") sözcükleridir; yani kadastro arsa sınırlarını belirleyen köşe taşları arasındaki düz çizgiler ve mesafeler boyunca ilerlemek kavramından türetilmiştir. Bizans İmparatorluğunda toprak vergisinin adı katastikon olmuş, Venedik Cumhuriyeti kendi vergi sistemi için Bizans sistemini uygulamış ve bu adı catasticon olarak yeniden İtalyancalaştırmıştır.

### 🔎 Amaç

Kadastro kayıtlarının üç amacı vardır: 1) ödenecek emlak vergisi miktarını belirlemek için bir toprağın değerini kaydetmek, 2) mülkiyet haklarının korunması için toprağın boyutlarını ve sınırlarını belirlemek, 3) imar planlaması ve kırsal kalkınma için bir temel oluşturmak. Farklı ülkelerde bu amaçların hangisinin önde geldiğine bağlı olarak kadastronun farklı anlamları, farklı kurumlaşmaları olabilir. Örneğin eski Doğu Bloğu ülkelerinde özel mülkiyet olmamasına rağmen kadastro daireleri vardı, bunların amacı beş yıllık kalkınma planlarına destek olmaktı; bu ülkelerin kadastro kayıtlarında toprak kalitesi, su kaynakları ve yollara yakınlık, iklim şartları gibi bilgiler bulunurdu. Batı Avrupa'da kadastronun amacı toprak vergisinin toplanmasını sağlamakken, Büyük Britanya'da esas amaç mülkiyet haklarının korunmasıdır.

**Maddenin ana başlıkları:** Etimoloji · Amaç · Tarih · Kadastral harita · Tapu kayıtları ile ilişki

**Komşu kavramlar:**

- [Türk Dil Kurumu](https://tr.wikipedia.org/wiki/T%C3%BCrk_Dil_Kurumu) — Türk Dil Kurumu (TDK), Türkiye'nin başkenti Ankara'da bulunan, Türk dili üzerine çalışmalar yapan ve eserler yayımlayan bir devlet bilim kurumudur.
- [Tapu sicili](https://tr.wikipedia.org/wiki/Tapu_sicili) — Tapu; bir taşınmaz malın yüzölçümünü, numarasını (pafta, ada ve parsel olarak), mahallesini ve sahibini gösterir belgedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kadastro) · CC BY-SA 4.0 — Görsel: Unknown authorUnknown author · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:FR_schloss_kinsky.jpg)*

---

## 2. Teodolit

![Teodolit](../../assets/lessons/theodolite.webp)

Teodolit, hassas bir ölçüm aletidir. Mesafe ölçme teodoliteleri; sine-teodolit ve foto teodolit olmak üzere iki tip halinde geliştirilmiştir. Foto-teodolitlerin sine-teodolitlerden farkı bu sonuçlara geniş bir görüş sahası sağlayan gayet hassas, sabit cam levha kameranın konmuş olması ve müteaddit ışıklamaların yapılabilmesidir. Sine-teodolitin bir takip aleti olmasına mukabil foto-teodolit fotoğraf çekme sırasında yerine sabit olarak kalmaktadır.

Teodolit ayar vidaları bulunan üç ayrı ayak üzerine oturtulmuştur. Teodolitin ayaklar üzerine oturan gövde kısmında yatay ve düşey açıları gösteren kadranlar, alidat denilen dürbün ile hareketleri sağlayan verniyerleri, kadranları okumaya yarayan optik aletleri taşıyan parçaları bulunur. Teodolit üzerinde yatay ve dikey düzlemdeki konumunu ayarlamakta yardımcı olan yatay ve dikey tesviye ayeti göstergeleri de vardır. Ayar vidaları ve bu tesviye aletleri yardımıyla alet yatay ve dikey düzlemde hassas bir şekilde konup ayarlanabilir.

Teodolit hassas ayara eriştikten sonra, yeryüzünde koordinatları ve ölçü değerleri hesaplanması gereken yatay ve düşey mesafeler ile bulunan konumun deniz seviyesinden yüksekliği (kot farkı) hesaplanabilir.

Teodolitler hassas araçlar oldukları için hesapladıkları ölçü değerlerinin de hassas olması gerekir. Bu nedenle günümüzde eski model teodolitlerin yanı sıra elektronik devreler ve aygıtlarla geliştirilmiş modeller de sıkça kullanılmaktadır. Bunların başında elektronik tabanlı teodolitler (total station) ve uydu destekli teodolitler (GPS) bulunur.

Teodolitlerle ölçüm yapmak için yardımcı bir takım elemanlar gerekir. Bunlar mira, şakül, teodolit sehpası, gibi araçlardır.

**Komşu kavramlar:**

- [Cam](https://tr.wikipedia.org/wiki/Cam) — Cam ya da sırça, saydam veya yarı saydam, sert, kırılgan olan ve sıvıların muhafazasına imkân veren, inorganik amorf yapıda katı bir malzemedir.
- [Fotoğraf](https://tr.wikipedia.org/wiki/Foto%C4%9Fraf) — Fotoğraf (Eski Yunanca Yunanca: φῶς (fos), Yunanca: φωτός (fotos)), “ışık (gök cisimlerinin)“, “aydınlık“ ve Yunanca: γράφειν (grafein), “çizmek“, “kazımak“, “resim yapmak“, "yazmak" kelimeleri birleştirilerek…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Teodolit) · CC BY-SA 4.0 — Görsel: en:User:Rolypolyman - Photo taken and uploaded by contributor. · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SovietTheodolite.jpg)*

---

## 3. Yerölçüm

![Yerölçüm](../../assets/lessons/surveying.webp)

Yerölçüm, yeryüzünün büyüklüğü, biçimi, yerçekim alanları ve üzerindeki değişmez noktaları konu alan bilim dalıdır.

Uygulamada en yaygın kullanımı, yeryüzü üzerinde varsayilan noktalar ağı ve yükseklikler aracılığı ile nesnelerin yerlerinin saptanmasıdır. Yerölçüm bu ve öteki uygulamalarında, matematik, gökbilim ve fizik ilkelerini çağdaş teknolojinin olanakları ile birleştirir.

**Komşu kavramlar:**

- [Yeryüzü](https://tr.wikipedia.org/wiki/Yery%C3%BCz%C3%BC) — Dünya, Güneş Sistemi'nde Güneş'e en yakın üçüncü gezegen olup şu an için üzerinde yaşam ve sıvı su barındırdığı kesin olarak bilinen tek astronomik cisimdir.
- [Matematik](https://tr.wikipedia.org/wiki/Matematik) — Matematik (Yunanca μάθημα máthēma, "bilgi, çalışma, öğrenme"); sayılar, felsefe, uzay ve fizik gibi konularla ilgilenir.
- [Gökbilim](https://tr.wikipedia.org/wiki/G%C3%B6kbilim) — Astronomi veya gök bilimi, gök cisimlerini ve evrende meydana gelen fiziksel olguları inceleyen bir doğa bilimidir.
- [Fizik](https://tr.wikipedia.org/wiki/Fizik) — Fizik; maddeyi, maddenin uzayzaman içinde hareketini, enerji ve kuvvetleri inceleyen doğa bilimi.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Yer%C3%B6l%C3%A7%C3%BCm) · CC BY-SA 4.0 — Görsel: Bureau of Land Management Derivative Work by TBP25 (Cropped) · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:-BLMcareers_(21678771368)_crop.jpg)*

---

## 4. Coğrafi bilgi sistemi

![Coğrafi bilgi sistemi](../../assets/lessons/geographic_information_system.webp)

Coğrafi bilgi sistemi (CBS); Dünya üzerindeki karmaşık sosyal, ekonomik, çevresel vb. sorunların çözümüne yönelik mekana/konuma dayalı karar verme süreçlerinde kullanıcılara yardımcı olmak üzere, büyük hacimli coğrafi verilerin toplanması, depolanması, işlenmesi, yönetimi, mekansal analizi, sorgulaması ve sunulması fonksiyonlarını yerine getiren donanım, yazılım, personel, coğrafi veri ve yöntem bütünüdür.

CBS genel bir kavram olup, çeşitli kullanım alanlarına ve tematik konulara yönelik olarak geliştirilen CBS uygulamaları vardır. Bu CBS uygulamaları, Kent Bilgi Sistemi, Orman Bilgi Sistemi, Karayolları Bilgi Sistemi, Arazi Bilgi Sistemi, Tapu ve Kadastro Bilgi Sistemi (TAKBİS), Lojistik Bilgi Sistemi, İç Güvenlik Bilgi Sistemi, Araç İzleme Bilgi Sistemi, Trafik Bilgi Sistemi, Kampüs Bilgi Sistemi, Deprem Bilgi Sistemi, Harita Bilgi Sistemi vb. şekilde adlandırılırlar.

CBS, kavramsal bir sınıflamada hiyerarşik olarak öncelikle Sistem, sonra Bilgi Sistemi kategorisi altında yer alır. İşlevsel bir sınıflamada ise CBS, öncelikle Teknoloji, sonra Bilgi Teknolojisi altında yer alır.

Coğrafi bilgi sistemi, coğrafya, haritacılık ve bilgisayar bilimleri ile ilgili bir teknoloji olup Coğrafi Veri Altyapısı bileşenlerinden Bilgi Teknolojileri kapsamında yer alır. Görsel tabanlı verilerin işlenip amaca uygun kullanılmasında olanak sağlar.

Coğrafi bilgi sistemleri (CBS), İngilizce Geographical Information Systems (GIS) ifadesinin Türkçeye çevrilmiş hali olup kullanıcıların çok farklı disiplinlerden olması nedeniyle, bu kavram da değişik şekillerde tanımlanmaktadır.

### 🔎 Kullanım alanları

CBS teknolojisi bilimsel araştırmalar, kaynak yönetimi, varlık yönetimi, alt yapılar (doğalgaz, elektrik, su, vb.), arkeoloji, jeoloji, jeokimya, çevresel etki değerlendirmesi, peyzaj mimarlığı, kentsel planlama, kartografya, kriminoloji, coğrafi tarih, pazarlama, lojistik, maden haritalama, haritacılık, tarım (ekili tarım alanlarının tespiti ve toplam mahsulün hesaplanması, tarımsal ürünler için en uygun yerlerin belirlenmesi), askeri uygulamalar, hayvancılık (hayvancılığın yapılabileceği en uygun arazilerin tespiti), hava, deniz ve kara trafiği izleme (araç takip sistemleri), meteoroloji, arama kurtarma ve diğer amaçlar için kullanılabilir. Örneğin, CBS doğal afetlerde acil müdahaleleri kolaylaştırmak için hesaplamalar yapmaya olanak tanır. CBS yeni sulak alanların bulunmasında ve bu alanların korunmasında kullanılabilir.

**Maddenin ana başlıkları:** Kullanım alanları · Tarihi

**Komşu kavramlar:**

- [Coğrafi](https://tr.wikipedia.org/wiki/Co%C4%9Frafi) — Coğrafya; beşerî (insanî) sistemleri ve yeryüzünü araştıran, bunlar arasındaki ilişkiyi neden-sonuç ve dağılış ilkesine bağlı olarak inceleyen ve sorgulayan bir bilim dalıdır.
- [Bilgi Sistemi](https://tr.wikipedia.org/wiki/Bilgi_Sistemi) — Bilgi sistemi; bilgiyi toplamak, işlemek, depolamak ve dağıtmak için tasarlanmış biçimsel, sosyoteknik ve örgütsel bir sistemdir.
- [Sistem](https://tr.wikipedia.org/wiki/Sistem) — Dizge ya da sistem, birbiriyle etkileşen veya ilişkili olan, bir bütün oluşturan cisim veya varlıkların bileşkesidir.
- [CBS](https://tr.wikipedia.org/wiki/CBS) — Columbia Brodcasting System, Inc. (CBS) Amerikalı bir televizyon ve radyo kuruluşudur.
- [Dünya](https://tr.wikipedia.org/wiki/D%C3%BCnya) — Dünya, Güneş Sistemi'nde Güneş'e en yakın üçüncü gezegen olup şu an için üzerinde yaşam ve sıvı su barındırdığı kesin olarak bilinen tek astronomik cisimdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Co%C4%9Frafi_bilgi_sistemi) · CC BY-SA 4.0 — Görsel: original image: Geo arbo vectorization: Own work · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fig_4.4.svg)*

---

## 📝 Çalışma Soruları

1. **Kadastro** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Kadastro** maddesinin «Etimoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Kadastro** ile **Türk Dil Kurumu** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Teodolit** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Teodolit** ile **Cam** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Yerölçüm** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Yerölçüm** ile **Yeryüzü** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **Coğrafi bilgi sistemi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **Coğrafi bilgi sistemi** maddesinin «Kullanım alanları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
10. **Coğrafi bilgi sistemi** ile **Coğrafi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Kadastro**, **Teodolit**, **Yerölçüm**, **Coğrafi bilgi sistemi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Harita ve Kadastro Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Harita ve Kadastro: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Harita ve Kadastro: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Harita ve Kadastro: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Harita ve Kadastro: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Harita ve Kadastro: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Harita ve Kadastro: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
