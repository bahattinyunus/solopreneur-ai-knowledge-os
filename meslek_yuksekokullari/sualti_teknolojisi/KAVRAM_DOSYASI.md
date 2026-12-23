[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Sualtı Teknolojisi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Dalgıçlık** | Underwater diving | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Aletli dalış** | Scuba diving | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 5.998 |
| 3 | **Uzaktan kumandalı sualtı aracı** | Remotely operated underwater vehicle | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 28.125 |
| 4 | **Dalgıç çanı** | Diving bell | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Sualtı Teknolojisi"])
    B --> K1["Dalgıçlık"]
    K1 -.-> K1_1("Dalgıç")
    K1 -.-> K1_2("Spor")
    B --> K2["Aletli dalış"]
    K2 -.-> K2_1("Sualtı")
    K2 -.-> K2_2("Avlanma")
    B --> K3["Uzaktan kumandalı sualtı aracı"]
    K3 -.-> K3_1("Sualtı")
    K3 -.-> K3_2("Petrol ve doğalgaz endüstrisi")
    B --> K4["Dalgıç çanı"]
    K4 -.-> K4_1("Dalış")
    K4 -.-> K4_2("Alet")
```

---

## 1. Dalgıçlık

![Dalgıçlık](../../assets/lessons/underwater_diving.webp)

Dalgıçlık veya dalıcılık, su altında kalmak üzere suya dalma sporu. Bu sporda nefes alma aygıtları kullanıldığı gibi, bu aygıtlar olmadan da bu spor yapılabilmektedir. Dalgıçlık zamanı farklı dalgıç elbisesi, dalış ekipmanı ve dalış destek ekipmanı kullanılır. Dalış yapan kişiye dalgıç da denir.

Ortam basıncında dalışta, dalgıç doğrudan çevredeki suyun basıncına maruz kalır. Ortam basıncında dalış yapanlar nefeslerini tutarak (serbest dalış) veya tüplü dalışta kullanılan solunum cihazlarını kullanarak ya da yüzeyden beslemeli dalış yaparak dalış yapabilirler. Doygunluk dalışı tekniği ise uzun süreli derin dalışlardan sonra dekompresyon hastalığı (DCS) riskini azaltır. Atmosferik dalış kıyafetleri (ADS), dalgıcı yüksek ortam basıncından izole etmek için kullanılabilir. Mürettebatlı denizaltılar, derinlik aralığını okyanusun tam derinliğine kadar genişletebilir ve uzaktan kumandalı veya robotik makineler insanlara yönelik riski azaltabilir.

### 🔎 Tarihi

İnsanlar çok eski çağlardan beri değişik aparatlar kullanarak su altında daha uzun süreler kalmayı denemiştir. MÖ 500 yıllarına ait resimlerde su altında, hayvan derilerinden yapılmış tulumlar içindeki havayı soluyarak avlanan Eski Yunan dalgıçlar betimlenmiştir. Özellikle Amerika'daki kolonilerden Avrupa'ya değerli eşyalar taşıyan gemilerin, korsanların ilgi odağı haline gelip birçok geminin batırılmasıyla, bu batan gemilerdeki yüklerin çıkartılması ihtiyacı insanoğlunu daha derine inmek ve orada daha uzun süre kalabilmek için yeni icatlar yapmaya itmiştir. Dalış Çanları'nın kullanılmaya başlanması bu yıllara dayanır. Bir sonraki gelişme yüzey destekli su altı soluma aparatlarıdır ki, Jules Verne'in Denizler Altında Yirmi Bin Fersah kitabı yayınlandığında bunlar 20 yıla yakın bir zamandır kullanılmaktaydı.

### 🔎 Tüplü dalış donanımları

Tüp; İçine yüksek basınçlı kompresörler vasıtası ile filtre edilerek soluduğumuz hava (%21 oksijen %78 azot %1 asal gazlar) nemi alınarak doldurulur, çelik ya da aluminyum'dan yapılır. Ortalama scuba dalışlar için kullanılan tüpler 350 bar olarak tasarlanmışlardır;fakat sağlıklı dalış gereği 200 bar doldurulur ve bu tüpler yılda bir kez dalış merkezi yetkilileri tarafından gözle her 5 yılda bir hidrostatikteste tabi tutulur. Testi geçen tüpler kullanımı devam ederken, geçemeyen tüpler imha edilir asla geri kullanılmaz veya iade edilmez.

Regülatör; iki kademeden oluşur. Birinci kademe tüpten gelen sıkıştırılmış havanın ara basıncını alır. İkinci kademe ise tüpten gelen havayı ortam basıncına indirerek sağlıklı solunumu sağlar.

Manometre; Regülatörün yüksek basınç çıkışlarından birine bağlıdır ve tüp içinde kalan havanın basıncını gösterir.

**Maddenin ana başlıkları:** Tarihi · Nefes alma aygıtı olmadan dalış · Nefes alma aygıtlarını kapsayan dalışlar (SCUBA) · Tüplü dalış donanımları · Dalgıçlığın tehlikeleri · Dalış sporunun türleri (amaca göre) · Rekreasyonel dalışta eğitim seviyeleri · Rekreasyonel(Sportif) ve teknik dalgıç eğitim kuruluşları

**Komşu kavramlar:**

- [Dalgıç](https://tr.wikipedia.org/wiki/Dalg%C4%B1%C3%A7) — Dalgıç, su altına dalma işini gerçekleştiren kişidir.
- [Spor](https://tr.wikipedia.org/wiki/Spor) — Spor, önceden belirlenmiş kurallara göre bireysel veya takım halinde yapılan, genellikle rekabete dayalı yarışma ve kişisel eğlence veya mükemmelliğe ulaşmak için yapılan fiziksel veya zihinsel aktivite.
- [Dalgıç elbisesi](https://tr.wikipedia.org/wiki/Dalg%C4%B1%C3%A7_elbisesi) — Dalgıç elbisesi, dalgıçların kullandıkları özel sentetik bazlı giysiye verilen ad. Modern otonom dalgıç giysisi, 1943'te, Jacques-Yves Cousteau ve Emile Gagnan tarafından icat edilmiştir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Dalg%C4%B1%C3%A7l%C4%B1k) · CC BY-SA 4.0 — Görsel: U.S. Navy photo by Senior Chief Mass Communication Specialist Andrew… · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Diving_stage.jpg)*

---

## 2. Aletli dalış

![Aletli dalış](../../assets/lessons/scuba_diving.webp)

Donanımlı (aletli) dalış, sualtında nefes almak için özel donanımların kullanıldığı dalış türüdür. Scuba diving, sualtında bağımsız ve taşınabilen bir tüpte taşıdığımız basınçlı hava ve/ veya gazların ortam basıncına regüle edilerek solunmasını sağlayan sistemi tarif eder. Scuba, scuba ekipmanı, scuba yapmak gibi farklı kullanımlarla yapılan sporu, kullanılan ekipmanı ya da rekreasyonel aktiviteyi tanımlayabilir

Dünya'nın eski mesleklerinden biri olan sualtına dalma öncelerde batan gemilerin mallarını çıkarmak, hazine arayışları, avlanma veya inci, sünger ve benzeri kıymetli malzemenin çıkarılması için yapılırdı. Kore ve Japonya'da AMA adı verilen kadın dalgıçlar halen çalışmaktadır. Arthur J. Bachrach 1982 yılında dalışı beş ana metot tanımlamaktadır.

4- Satıhtan(Yüzeyden) destekli veya kasklı dalış, scuba dalışı

Bugün bu yöntemlerin hepsi uygulanmaktadır.

### 🔎 Tarihçe

Askeri amaçlı dalışlar ise M.Ö. 1194 - 1195 yıllarında Truva savaşları sırasında başlamış olup ilk faaliyetler ise düşman gemilerinin halatlarını kesmek ya da gemilerin altında delikler açmaktan ibaretti. Romalılar zamanında ise dalgıçlara karşı gemiler halat yerine zincir kullanmaya başladılar. Tarihi kayıtlara göre Büyük İskender M.Ö. 332 yılında kuşattığı Tyre limanı (şimdiki Lübnan da) önündeki sualtı engellerini dalgıçlar kullanarak temizletmiş, hatta kendisinin de cam bir fanus içerisinde dalarak dalgıçları denetlemiştir. Bu çağda Doğu Akdeniz’de aktif sualtı arama kurtarma işleri bir düzene bağlanarak kanun kapsamına alındı. Derinlik ve risk faktörleri hesaplanarak ücret cetvelleri buna göre düzenlenmiştir. Yunan tarihçi Herodotos, Pers kralı Xerxes in batık bir defineyi çıkartması için esir dalgıç Scyllis’i kullandığından bahseder.

### 🔎 Gerekli malzemeler

Gerek nefes tutularak gerekse de aletli dalışta ile yapılan dalışlarda kullanılan en temel malzemeler maske, şnorkel ve palettir. Bu temel donanıma A B C adı verilir.

Bu ekipmanların dışında sualtında hareket rahat hareket edebilmek ve keyifli bir dalış yapabilmek için suyun kaldırma kuvvetine karşı önlem almak gerekir. Dalıcılar dalış sırasında bir kemer yardımıyla ağırlık kullanarak dalışlarını gerçekleştirirler. Diğer malzemeler ise dalış elbisesi (ıslak-yarık kuru-kuru olmak üzere üç türdür) nefes kaynağı regülatör, hava göstergesi, derinlik göstergesi, navigasyon, BC ya da BCD (denge yeleği), pusula ve diğer elektronik aletlerdir.

**Maddenin ana başlıkları:** Tarihçe · Gerekli malzemeler · Sualtında iletişim · Dalış hastalıkları

**Komşu kavramlar:**

- [Sualtı](https://tr.wikipedia.org/wiki/Sualt%C4%B1) — Sualtı, suyun altı yani deniz, göl ve ırmak gibi doğal ya da yapay su kütleleri için su yüzeyinin altını ifade eden birleşik sözcük.
- [Avlanma](https://tr.wikipedia.org/wiki/Avlanma) — Avcılık, başlangıçta insanların ve etçil hayvanların karınlarını doyurmasına yönelik olan bir faaliyet.
- [Dalgıçlık](https://tr.wikipedia.org/wiki/Dalg%C4%B1%C3%A7l%C4%B1k) — Dalgıçlık veya dalıcılık, su altında kalmak üzere suya dalma sporu.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Aletli_dal%C4%B1%C5%9F) · CC BY-SA 4.0 — Görsel: Soljaguar · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Underwater_photograph_of_a_recreational_scuba_diver_in_Playa_del_Carmen_2006.jpg)*

---

## 3. Uzaktan kumandalı sualtı aracı

![Uzaktan kumandalı sualtı aracı](../../assets/lessons/remotely_operated_underwater_vehicle.webp)

Uzaktan kumandalı sualtı aracı (ROV), sualtı gözlemi, incelemesi ve valf işlemleri, hidrolik işlevler ve deniz altı petrol ve doğalgaz endüstrisi, askeri, bilimsel ve diğer uygulamalar diğer genel görevler gibi fiziksel görevleri gerçekleştirmek için kullanılan, serbest yüzen bir dalgıç aracıdır. ROV'ler ayrıca esnek akış hatlarının ve göbek bağlantılarının içeri çekilmesi ve bağlanması ve bileşen değişimi gibi belirli görevleri üstlenmek için takım paketleri de taşıyabilir.

**Komşu kavramlar:**

- [Sualtı](https://tr.wikipedia.org/wiki/Sualt%C4%B1) — Sualtı, suyun altı yani deniz, göl ve ırmak gibi doğal ya da yapay su kütleleri için su yüzeyinin altını ifade eden birleşik sözcük.
- [Petrol ve doğalgaz endüstrisi](https://tr.wikipedia.org/wiki/Petrol_ve_do%C4%9Falgaz_end%C3%BCstrisi) — Petrol endüstrisi, petrol sanayi veya petrol ve doğal gaz endüstrisi, küresel olarak petrol ve petrol ürünlerinin aranması, çıkarılması, rafine edilmesi, taşınması ve pazarlanması süreçlerini kapsayan terimdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Uzaktan_kumandal%C4%B1_sualt%C4%B1_arac%C4%B1) · CC BY-SA 4.0 — Görsel: Mountains in the Sea Research Team; the IFE Crew; and NOAA/OAR/OER. · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Expl1196_-_Flickr_-_NOAA_Photo_Library.jpg)*

---

## 4. Dalgıç çanı

![Dalgıç çanı](../../assets/lessons/diving_bell.webp)

Dalgıç çanı, insanlık tarihinin en eski ve en ilkel dalış aletlerindendir. Bu aletin amacı, dalgıçların suyun içerisinde nefes alacakları bir ortam oluşturmaktır.

Uygulanması kolaydır, evde de imal edilebilir. Su dolu bir kabın içine boş bir bardağı ağzı suya bakacak şekilde suya daldırdığımızda içerisine bir hava sıkıştığını göreceğiz. İşte dalgıç çanında da bunun aynısı yapılmaktadır. Ve dalgıcın suda nefes alması sağlanır. Bunu yaparken suyun kaldırma kuvveti de hesaba alınarak bir ağırlık (yük) sayesinde suyun içerisinde kalması sağlanır.

Dalgıç çanı suya battıkça kabın dışarıya uyguladığı hava basıncı suyun kaba uyguladığı basınç su basıncından az olmaya başlar ve basınç farkınca kabın içerisindeki hava azalır.

**Komşu kavramlar:**

- [Dalış](https://tr.wikipedia.org/wiki/Dal%C4%B1%C5%9F) — Dalgıçlık veya dalıcılık, su altında kalmak üzere suya dalma sporu.
- [Alet](https://tr.wikipedia.org/wiki/Alet) — Alet, belirli bir işi yapmak için özel olarak üretilmiş, iş sürecinde kullanılan ancak tüketilmeyen nesnedir.
- [Nefes](https://tr.wikipedia.org/wiki/Nefes) — Nefes, akciğerlere çekilen veya akciğerlerden atılan hava.
- [Hava](https://tr.wikipedia.org/wiki/Hava) — Dünya atmosferi, Dünya'nın kütleçekimi ile gezegenin çevresini sarmalayan gaz tabakası.
- [Ağırlık](https://tr.wikipedia.org/wiki/A%C4%9F%C4%B1rl%C4%B1k) — Ağırlık, bir cisme uygulanan kütleçekim kuvvetidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Dalg%C4%B1%C3%A7_%C3%A7an%C4%B1) · CC BY-SA 4.0 — Görsel: Davidhv22 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Campana_h%C3%BAmeda.JPG)*

---

## 📝 Çalışma Soruları

1. **Dalgıçlık** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Dalgıçlık** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Dalgıçlık** ile **Dalgıç** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Aletli dalış** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Aletli dalış** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Aletli dalış** ile **Sualtı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Uzaktan kumandalı sualtı aracı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Uzaktan kumandalı sualtı aracı** ile **Sualtı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Dalgıç çanı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Dalgıç çanı** ile **Dalış** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Dalgıçlık**, **Aletli dalış**, **Uzaktan kumandalı sualtı aracı**, **Dalgıç çanı** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Sualtı Teknolojisi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Sualtı Teknolojisi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Sualtı Teknolojisi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Sualtı Teknolojisi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Sualtı Teknolojisi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Sualtı Teknolojisi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Sualtı Teknolojisi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
