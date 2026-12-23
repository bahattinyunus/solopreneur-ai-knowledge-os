[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Otomotiv Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Otomotiv mühendisliği** | Automotive engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 1.394.905 |
| 2 | **Otomobil** | Car | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Çarpışma testi** | Crash test | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 5.617 |
| 4 | **Elektrikli araç** | Electric vehicle | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 104.003 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Otomotiv Mühendisliği"])
    B --> K1["Otomotiv mühendisliği"]
    K1 -.-> K1_1("Makine mühendisliği")
    K1 -.-> K1_2("Elektrik mühendisliği")
    B --> K2["Otomobil"]
    K2 -.-> K2_1("Tekerlek")
    K2 -.-> K2_2("Taşıt")
    B --> K3["Çarpışma testi"]
    K3 -.-> K3_1("Test")
    K3 -.-> K3_2("Insurance Institute for Highway Safety")
    B --> K4["Elektrikli araç"]
    K4 -.-> K4_1("Elektrik motoru")
    K4 -.-> K4_2("Pil")
```

---

## 1. Otomotiv mühendisliği

![Otomotiv mühendisliği](../../assets/lessons/automotive_engineering.webp)

Otomotiv mühendisliği, taşıt mühendisliğinin bir koludur, makine mühendisliği, elektrik mühendisliği, elektronik mühendisliği, yazılım mühendisliği ve güvenlik mühendisliği dallarının tasarımda ve üretimde ortak olarak çalışmasıyla yapılır. Motosikletler, otomobiller, otobüsler ve kamyonlar otomotiv mühendisliğinin ana uğraş alanlarıdır.

Otomotiv Mühendisleri arabaların ve kamyonların neredeyse bütün tasarım süreci boyunca çalışmada bulunurlar, küçük parçalardan üretimine kadar tüm işlem ile ilgilenir ve çalışırlar.

Genel olarak, otomotiv mühendisleri üç ana dala ayrılmıştır: ürün mühendisliği, ar-ge mühendisliği ve üretim mühendisliği.

Ürün Mühendisi (Tasarım Mühendisi olarak da kullanılır), parça ve sistemleri tasarlar (örnek fren mühendisi ve pil mühendisi). Bu mühendisler belirli parçaları tek tek tasarlar ve test ederler, bütün yeterlilikleri sağlayıp sağlamadıklarına bakarlar (Ör: Amortisör), gerektiği gibi çalışıyor mu, malzeme gerekli şartlara dayanıklı mı?. Eğer tasarım testi geçerse ar-ge'de yerini alır.

Ar-ge Mühendisi, tasarlanan parçaları daha verimli daha kullanışlı hale getirirler. Bu mühendisler tasarım mühendisinden örnek olarak istediği yay sıkışma oranını söyleyerek arabanın istenen yol karakteristiğini sağlamasını denetler.

Üretim Mühendisi, Aracın nasıl ve hangi sırayla üretileceğini tasarlar.

Servis Mühendisi, Araçların nasıl servis olacağını ve serviste servisin teknik kontrolünü sağlar.

Örnek olarak Toyota'da, üretim mühendisliği tasarım ve geliştirme mühendisliğinden daha prestijli kabul edilir. Bu BMW ve Audi gibi Alman firmalarında tam tersidir. Buna daha çok şirket işleyişine göre karar verilir.

### 🔎 Alanları

Otomotiv Mühendisleri arabaların ve kamyonların neredeyse bütün tasarım süreci boyunca çalışmada bulunurlar, küçük parçalardan üretimine kadar tüm işlem ile ilgilenir ve çalışırlar.

Genel olarak, otomotiv mühendisleri üç ana dala ayrılmıştır: ürün mühendisliği, ar-ge mühendisliği ve üretim mühendisliği.

Ürün Mühendisi (Tasarım Mühendisi olarak da kullanılır), parça ve sistemleri tasarlar (örnek fren mühendisi ve pil mühendisi). Bu mühendisler belirli parçaları tek tek tasarlar ve test ederler, bütün yeterlilikleri sağlayıp sağlamadıklarına bakarlar (Ör: Amortisör), gerektiği gibi çalışıyor mu, malzeme gerekli şartlara dayanıklı mı?. Eğer tasarım testi geçerse ar-ge'de yerini alır.

### 🔎 Diğer Otomotiv Mühendisliği Dalları

Başka tür otomotiv mühendisleri de bulunmaktadır:

Aerodinamik mühendisleri tasarım bölümüne tasarım aşamasında rehberlik eder böylece yapılan tasarım etkileyici olduğu kadar aerodinamik bir yapıda gerçekleştirilir.

Gövde mühendisleri tasarım bölümüne tasarımın gövde ve parçalarının ne şekilde olursa daha rahat üretilebileceği konusunda rehberlik eder.

Servis Mühendisleri servis bölümünde tamir aşamasında servis görevlilerine "Foreman, Teknisyen vb." rehberlik eder böylece yapılan tamirin doğru yapıldığını kontrol eder ve onaylar.

**Maddenin ana başlıkları:** Alanları · Diğer Otomotiv Mühendisliği Dalları

**Komşu kavramlar:**

- [Makine mühendisliği](https://tr.wikipedia.org/wiki/Makine_m%C3%BChendisli%C4%9Fi) — Makine mühendisliği, mekanik sistemlerin tasarım, analiz, imalat ve bakımı için mühendislik fiziği ve mühendislik matematiği ilkelerini malzeme bilimi ile birleştiren bir mühendislik dalıdır.
- [Elektrik mühendisliği](https://tr.wikipedia.org/wiki/Elektrik_m%C3%BChendisli%C4%9Fi) — Dünyada Elektrik mühendisliği; genellikle elektrik, elektronikle ilgili tüm mühendislik disiplinlerinin genel adı olarak kullanılır. bu madde Elektrik-Elektronik Mühendisliği ile ilgilidir.
- [Elektronik mühendisliği](https://tr.wikipedia.org/wiki/Elektronik_m%C3%BChendisli%C4%9Fi) — Elektronik mühendisliği, zayıf elektrik akımlarının karakteristikleri, haberleşme teknolojileri, elektromanyetik ve sinyal işleme teknolojilerini inceleyen mühendislik dalıdır.
- [Yazılım mühendisliği](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m_m%C3%BChendisli%C4%9Fi) — Yazılım mühendisliği, yazılım geliştirme ile ilgilenen mühendislik dalıdır.
- [Motosiklet](https://tr.wikipedia.org/wiki/Motosiklet) — Motosiklet, iki ya da üç tekerlekli, bisiklet benzeri, içten yanmalı motora sahip bir ya da iki kişilik ulaşım aracıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Otomotiv_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: Brady Holt · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:IIHS_Hyundai_Tucson_crash_test.jpg)*

---

## 2. Otomobil

![Otomobil](../../assets/lessons/car.webp)

Otomobil, yolcu veya yük taşımak üzere tasarlanmış, motorlu ve tekerlekli kara ulaşım aracı. Otomobil, yakıtla çalışan bir motor sayesinde hayvan gücü kullanılmadan, itmeden veya çekmeden hareket edebilen ve üzerindekileri de taşıyabilen bir taşıttır. Halk arasında -ve bundan sonra bu maddede de- "araba" olarak isimlendirilir ve bilinir.

Genel olarak otomobiller içten yanmalı motorlarla ve dört lastiğin dönmesiyle çalışır. Ancak 2001 yılı itibarıyla, hibrit motorlu otomobiller satılmaya başlamıştır. Elektrikle çalışan hibrit motorlar için şu an Amerika Birleşik Devletleri de başta olmak üzere, birçok ülke vergilerini minimuma indirmiş ve ücretsiz elektrik dolum istasyonlarını otoparklara ve benzincilere yerleştirmiştir.

3 teker üzerinde hareket edebilen arabalar da üretildi, ancak ortaya çıkan denge ve dayanıklılık sorununa bağlı olarak kullanışlı olamadığı için yaygınlık kazanamadı.

### 🔎 Kelimenin kökeni

Otomobil sözcüğü Türkçeye, Fransızca automobile sözcüğünden geçmiştir. Fransızca sözcük ilk kez 1865 dolayında elektrikli motorlar için kullanılmış, 1894 dolayında Daimler-Benz ve Peugeot'nun imal ettiği benzin motorlu araçlara uygulanmıştır.

Fransızca kelime, Grekçe "kendi" anlamındaki αὐτός (autós) ve Latince "hareket eden" manasındaki mobilis sözcüklerinin birleştirilmesiyle oluşturulan ve başka bir hayvan ya da araç tarafından itilmek ya da çekilmek yerine kendi kendine hareket eden araç anlamına gelir. Yunanca zamire Latince sıfat eklenerek yeni sözcük üretilmesi zamanında eleştiriye tabi tutulmuştur. Türkçede ilk olarak Ahmet Rasim tarafından Şehir Mektupları yapıtında 1898'de kullanılmıştır.

### 🔎 Otomobillerin teknolojik gelişim kronolojisi

1670'ler: Sözcük anlamına uygun olarak kendi kendine hareket eden ilk araç büyük olasılıkla 1679-1681 yılları arasında Pekin'de Cizvit misyoner Ferdinand Verbiest tarafından Çin imparatoru için bir oyuncak olarak yapılan küçük buharlı araçtır.

1680: Çalışabilen ancak kullanışlı olmayan ilk içten yanmalı motor 1680 yılında Hollandalı Christiaan Huygens'in yaptığı barutun yanması ile çalışan pistonlu makine oldu. Kapalı bir silindir içinde patlayan barut kayabilen bir pistona etki ederek pistonun hareket etmesini sağlamaktaydı.

1698: İngiliz Thomas Savery ilk buharlı makineyi yaptı

1769: İngiliz James Watt uzun süreli çalışan buharlı makineyi yaptı

1769: Kendi kendine hareket eden ilk araç Fardier Fransız mühendis ve topçu yüzbaşı Nicolas Joseph Cugnot (1725-1804) tarafından yapıldı.

**Maddenin ana başlıkları:** Kelimenin kökeni · Otomobillerin teknolojik gelişim kronolojisi · Binek taşıtlarında karoseri yapı çeşitleri · Otomobil tekniği · Otomobillerin gelişmesine katkıda bulunan kişiler · Tüm zamanların dünyada en çok satan otomobilleri · Otomobil markaları · Otomobil hakkında yayınlar

**Komşu kavramlar:**

- [Tekerlek](https://tr.wikipedia.org/wiki/Tekerlek) — Tekerlek ya da teker; daire veya çember şeklinde, bir eksen etrafında dönen ve çoğunlukla taşımacılıkta kullanılan araç.
- [Taşıt](https://tr.wikipedia.org/wiki/Ta%C5%9F%C4%B1t) — Taşıt, ulaşım aracı veya vasıta, yük ve yolcu taşımaya yarayan araçların genel adıdır.
- [Araba](https://tr.wikipedia.org/wiki/Araba) — Araba (tekerlekli taşıt), yolcu ve yük taşımaya uygun tekerlekli, motorlu veya motorsuz hareket edebilen her türlü kara ulaşım taşıtı.
- [Amerika Birleşik Devletleri](https://tr.wikipedia.org/wiki/Amerika_Birle%C5%9Fik_Devletleri) — Amerika Birleşik Devletleri (ABD), daha yaygın kullanılan adıyla Amerika veya Birleşik Devletler, Kuzey Amerika kıtasında Kanada ve Meksika arasında bulunan bir ülkedir.
- [İçten yanmalı motor](https://tr.wikipedia.org/wiki/%C4%B0%C3%A7ten_yanmal%C4%B1_motor) — İçten yanmalı motorlar, yakıtın motor içinde yanma odası adı verilen sınırlı bir alan içinde yakılması ile oluşan basıncın, piston denen parçayı hareket ettirmesi ile oluşan makinelerdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Otomobil) · CC BY-SA 4.0 — Görsel: Daniel Lu (User:dllu) · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:White_Toyota_Corolla_sedan_in_San_Jose_California_dllu.jpg)*

---

## 3. Çarpışma testi

![Çarpışma testi](../../assets/lessons/crash_test.webp)

Çarpışma testi, yıkıcı bir test biçimi ve ürün testi türüdür. Otomobil güvenliği için önemli testtir. Genellikle çeşitli nakliye modları için çarpışmaya dayanıklılık ve çarpışma uyumluluğunda güvenli tasarım standartlarını sağlamak için gerçekleştirilir. En önemli testler Insurance Institute for Highway Safety (IIHS), EuroNCAP, Avustralya Yeni Araba Değerlendirme Programı (ANCAP) ve ASEAN NCAP tarafından yapılır.

**Komşu kavramlar:**

- [Test](https://tr.wikipedia.org/wiki/Test) — Test, bir kişi ya da öbeğin bilgi birikimi ve diğer becerilerini ölçmeye yarayan araç
- [Insurance Institute for Highway Safety](https://tr.wikipedia.org/wiki/Insurance_Institute_for_Highway_Safety) — Yol Güvenliği Sigorta Enstitüsü (İngilizce: Insurance Institute for Highway Safety (IIHS)) ABD'de 1959 yılında kurulan ve kâr amacı gütmeyen bir kuruluştur.
- [EuroNCAP](https://tr.wikipedia.org/wiki/EuroNCAP) — Euro NCAP, (İngilizce: European New Car Assessment Programme, Türkçe: Avrupa Yeni Otomobil Değerlendirme Programı) Avrupa pazarındaki otomobillerin güvenlik ve performanslarının değerlendirildiği bir düzenlemedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C3%87arp%C4%B1%C5%9Fma_testi) · CC BY-SA 4.0 — Görsel: NASA photo (ID: EC84-31805) · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CID_Array.jpg)*

---

## 4. Elektrikli araç

![Elektrikli araç](../../assets/lessons/electric_vehicle.webp)

Elektrikli araç veya elektronik taşıt tahrik için bir veya daha fazla elektrik motoru kullanan bir araçtır. Araç dışı kaynaklardan elektrikle bir toplayıcı sistemle çalıştırılabilir veya bir pille bağımsız olarak çalıştırılabilir. Bazen güneş panelleri tarafından yakıt hücreleri veya bir jeneratör kullanılarak yakıtın elektriğe dönüştürülmesiyle de olabilir. EV'ler arasında, bunlarla sınırlı olmamak üzere, karayolu ve demiryolu araçları, yüzey ve su altı araçları, elektrikli uçaklar ve elektrikli uzay araçları yer alır. Otonom sürüş, bağlantılı araçlar ve paylaşımlı mobilite gibi gelişmekte olan diğer otomotiv teknolojileriyle birlikte karayolu araçları için Connected, Autonomous, Shared ve Electric (CASE) Mobility adlı geleceğin mobilite vizyonunu oluşturur.

Endüstriyel araçlar için kullanılan bir elektrikli araç aküsü (EVB), bir akülü elektrikli aracın (BEV'ler) tahrik sistemine güç sağlamak için kullanılan pillerdir. Elektrikli araç şarj istasyonu veya evde şarjolunabilir.

Elektrikli araç tarihi ilk olarak 19. yüzyılın sonlarından başladı. İçten yanmalı motorlar, yaklaşık 100 yıl boyunca otomobiller ve kamyonlar için baskın tahrik yöntemiydi, ancak elektrik gücü, trenler ve her türden diğer araç türlerinde yaygın olarak kullanılmaya devam etti.

Kabulü artırmak için devlet teşvikleri ilk kez 2000'lerin sonlarında, Amerika Birleşik Devletleri ve Avrupa Birliği de dahil olmak üzere tanıtıldı ve 2010'larda büyüyen bir araç pazarına yol açtı. COVID-19 salgınından sonra yapısal teşviklerin elektrikli araç pazarını büyük ölçüde artırması bekleniyor. COVID-19 salgını sırasında sokağa çıkma yasakları, benzinli veya dizel araçlardaki sera gazı sayısını azalttı.

### 🔎 Elektrik kaynakları

Elektrik üretmenin, değişen maliyetler, verimlilik ve ekolojik arzu edilen birçok yolu vardır.

Elektrikli lokomotifler, tramvaylar, troleybüsler ve tramvay kamyonu arasında yaygın olan üretim tesislerine doğrudan bağlantı (Katener, üçüncü ray, kanal akımı koleksiyonu)

Çevrimiçi elektrikli araç, elektromanyetik indüksiyon yoluyla yol yüzeyinin altına gömülü elektrik prizlerinden güç toplar

Çevrimiçi elektrikli araç, elektromanyetik indüksiyon yoluyla yol yüzeyinin altına gömülü elektrik prizlerinden güç toplar

Yerleşik bir dizel motor kullanılarak üretilir: dizel-elektrikli lokomotif ve dizel-elektrik çoklu birim (DEMU)

Bir yakıt hücresi kullanılarak gemide üretilir: yakıt hücreli araç

Gemide nükleer enerji kullanılarak üretilir: nükleer denizaltılar ve uçak gemileri

Güneş enerjisi gibi yenilenebilir kaynaklar: güneş aracı

### 🔎 Batarya ve Enerji

Elektrikli araçları şarj etme yöntemleri seviye 1, seviye 2 ve seviye 3 olmak üzere üç seviyeye ayrılır. 1.Evlerde veya iş yerlerinde park halinde bulunan araçları sarj etmek için kullanılabilecek bir yöntem. 5-12 saat arasında değişebilir. 2.kamu alanlarında orta düzeyde şarj için kullanılabilecek yöntem. 1-4 saat arasında sarj olabilir. 3.seviye kısa sürede hızlı şarj etmek için kullanılabilir yöntem. 15 - 30 dakika arasında şarj olur.

**Maddenin ana başlıkları:** Elektrik kaynakları · Batarya ve Enerji · Teknoloji · Çevrecilik ve Eleştiriler · Uygulamalar · İlgili ulaşım araçları · Şarj türleri ve standartları · Konu

**Komşu kavramlar:**

- [Elektrik motoru](https://tr.wikipedia.org/wiki/Elektrik_motoru) — Elektrik motoru, elektrik enerjisini mekanik enerjiye dönüştüren aygıttır.
- [Pil](https://tr.wikipedia.org/wiki/Pil) — Pil, kimyasal enerjinin depolanabilmesi ve elektriksel bir forma dönüştürülebilmesi için kullanılan bir aygıttır.
- [Elektrikli uçak](https://tr.wikipedia.org/wiki/Elektrikli_u%C3%A7ak) — Elektrikli uçak, elektrik enerjisiyle çalışan bir uçaktır.
- [Elektrikli araç aküsü](https://tr.wikipedia.org/wiki/Elektrikli_ara%C3%A7_ak%C3%BCs%C3%BC) — Elektrikli araç aküsü elektrikli araç (EV) veya hibrit elektrikli aracın (HEV) elektrik motorlarına güç sağlayan şarj edilebilir bir bataryadır.
- [Elektrikli araç şarj istasyonu](https://tr.wikipedia.org/wiki/Elektrikli_ara%C3%A7_%C5%9Farj_istasyonu) — Elektrikli araç şarj istasyonu (Elektrikli araç şarj noktası veya EVSE) tüm tam elektrikli (BEV) ve plug-in hibrit (PHEV) araçları şarj etmek için elektrik enerjisini kullanan cihazlardır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Elektrikli_ara%C3%A7) · CC BY-SA 4.0 — Görsel: Model S charging at a Tesla station.jpg: Jakob Härter derivative… · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Model_S_charging_at_a_Tesla_station_cropped.jpg)*

---

## 📝 Çalışma Soruları

1. **Otomotiv mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Otomotiv mühendisliği** maddesinin «Alanları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Otomotiv mühendisliği** ile **Makine mühendisliği** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Otomobil** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Otomobil** maddesinin «Kelimenin kökeni» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Otomobil** ile **Tekerlek** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Çarpışma testi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Çarpışma testi** ile **Test** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Elektrikli araç** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Elektrikli araç** maddesinin «Elektrik kaynakları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Elektrikli araç** ile **Elektrik motoru** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Otomotiv mühendisliği**, **Otomobil**, **Çarpışma testi**, **Elektrikli araç** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Otomotiv Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Otomotiv Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Otomotiv Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Otomotiv Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Otomotiv Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Otomotiv Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Otomotiv Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
