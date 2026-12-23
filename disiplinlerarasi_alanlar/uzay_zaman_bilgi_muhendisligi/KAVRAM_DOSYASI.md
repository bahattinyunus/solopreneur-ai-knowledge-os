[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Uzay Zaman Bilgi Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **GPS** | Global Positioning System | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 362.951 |
| 2 | **Coğrafi bilgi sistemi** | Geographic information system | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 241.932 |
| 3 | **Küresel uydu seyrüsefer sistemi** | Satellite navigation | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 24.311 |
| 4 | **Uzaktan algılama** | Remote sensing | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 11.255.780 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Uzay Zaman Bilgi Mühendisliği"])
    B --> K1["GPS"]
    K1 -.-> K1_1("ABD Savunma Bakanlığı")
    K1 -.-> K1_2("Beyaz Saray")
    B --> K2["Coğrafi bilgi sistemi"]
    K2 -.-> K2_1("Coğrafi")
    K2 -.-> K2_2("Bilgi Sistemi")
    B --> K3["Küresel uydu seyrüsefer sistemi"]
    K3 -.-> K3_1("İng.")
    K3 -.-> K3_2("Enlem")
    B --> K4["Uzaktan algılama"]
    K4 -.-> K4_1("Enerji")
    K4 -.-> K4_2("Göz")
```

---

## 1. GPS

![GPS](../../assets/lessons/global_positioning_system.webp)

Global Positioning System (kısaca GPS veya Türkçe karşılığıyla Küresel Konumlama Sistemi), ABD hükümetine ait ve ABD Uzay Kuvvetleri tarafından yönetilen uydu tabanlı radyonavigasyon sistemidir. Dünya'daki ve Dünya yakınındaki GPS alıcılarına, en az dört GPS uydusunu görebilmeleri şartıyla coğrafi konum ve saat bilgisi sağlayan küresel uydu navigasyon sistemlerinden biridir. Uydular bir tür radyo sinyali yayarlar ve yeryüzündeki GPS alıcıları bu sinyalleri alıp yorumlayarak konum belirlenmesini gerçekleştirir.

GPS projesi, öncelindeki navigasyon sistemlerinin kısıtlı işlevselliklerini aşabilmek amacıyla 1960'lardan gelen bir dizi gizli mühendislik çalışması da dahil olmak üzere ilk denemelerde ortaya çıkan birkaç görüşün de bütünleştirilmesi ile, 1973 yılında geliştirilmişti. GPS, ABD Savunma Bakanlığı (DoD) tarafından esas olarak 24 uydu ile çalışacak şekilde tasarlanıp yapılmış ve devreye alınmıştı. 1994 yılında tam olarak işler hale gelmiştir. Sistem, Bradford Parkinson, Roger L. Easton ve Ivan A. Getting'in icatları ile güçlendirildi.

GPS sistemi, var olan sistem üzerinde teknoloji ilerlemeleriyle ve yeni taleplerle artık yenileştirilme ve Yeni Nesil Operasyonel Kontrol Sistemi (OCX) destekli, gelişmiş GPS III uydularının hayata geçirilmesi çabalarına yol açmıştır. Beyaz Saray ve Başkan Yardımcısı Al Gore 1998 yılında duyurular ile bu değişimi başlattı. 2000 yılından beri, GPS III yenileştirilmeleriyle ilgili kararlarda ABD Kongresi yetkilidir.

### 🔎 Tarihi

GPS sistemi ilk askeri gereksinimler için tasarlanmıştı. Tasarımı kısmen 1940'lı yılların başlarında geliştirilen, II. Dünya Savaşı sırasında kullanılan ve daha sonra da uzun süre kullanılmış o dönem için bir çözüm olan LORAN (LORAN - Long Range Navigation) ve Decca Gezgini gibi benzer yer tabanlı radyo-seyir sistemlerine dayanmaktadır. GPS'in ilk kullanımı İkinci Dünya Savaşı'nın hemen sonrasına dayanır. Sistem, sinyal alıcıları ile yön bulmakta, askeri planlarda ve konum hesaplamalarında ve güdümlü roketlerin kontrolünde kullanılmak üzere tasarlanmıştı. GPS sistemi, ancak 1980'lerde sivil kullanıma açılmıştır.

1956 yılında, Alman-Amerikan fizikçi Friedwardt Winterberg yapay uydular içinde yörüngeye yerleştirilen hassas atom saatleri kullanılarak genel görelilik denemesi (güçlü bir yerçekimi alanındaki yavaşlayan süre için) önerdi.

### 🔎 Temel GPS kavramı

Bir GPS alıcısı Dünyanın yükseklerinden GPS uyduları tarafından gönderilen hassas zamanlama sinyalleri ile konumunu hesaplar. Her uydu sürekli GPS sinyali iletileri iletir ve:

mesaj iletimi sırasında uydu konumu bildirilir.

Alıcı her mesajın geçiş süresini belirlemek için aldığı iletileri kullanır ve ışık hızını kullanarak her uyduya olan mesafeyi hesaplar. Bu uzaklıkları ve uydusunun konumlarını her bir kürede tanımlar. Bu uzaklıklar ve uydusunun konumları konumlama denklemleri kullanılarak alıcının konumunu hesaplamak için kullanılır. Bu konum sonra belki hareketli bir harita ekranında veya enlem ve boylam ile gösterilir; yükseklik verisi ya da yükseklik bilgisi jeoidin (örneğin EGM96) yukarıdaki yüksekliğine göre dâhil edilebilir.

**Maddenin ana başlıkları:** Tarihi · Temel GPS kavramı · Yapısı · Uygulama alanları · İletişim

**Komşu kavramlar:**

- [ABD Savunma Bakanlığı](https://tr.wikipedia.org/wiki/ABD_Savunma_Bakanl%C4%B1%C4%9F%C4%B1) — Savunma Bakanlığı (İngilizce: Department of Defense, USDOD, DOD, DoD) ya da ikincil adıyla Savaş Bakanlığı, Amerika Birleşik Devletleri Silahlı Kuvvetlerinden sorumlu olan Amerika Birleşik Devletleri hükûmetinin bir…
- [Beyaz Saray](https://tr.wikipedia.org/wiki/Beyaz_Saray) — Beyaz Saray (İngilizce: The White House), Amerika Birleşik Devletleri başkanının resmî konutu ve çalışma yeridir.
- [Al Gore](https://tr.wikipedia.org/wiki/Al_Gore) — Albert Arnold Gore Jr. (Albert A. Gore, Jr. veya kısaca Al Gore) (d. 31 Mart 1948, Washington, DC), Amerikalı siyaset adamı, iş insanı, belgesel film yapımcısı ve Nobel Barış Ödülü sahibi.
- [Avrupa Birliği](https://tr.wikipedia.org/wiki/Avrupa_Birli%C4%9Fi) — Avrupa Birliği (AB), yirmi yedi üye ülkeden oluşan ve toprakları büyük ölçüde Avrupa kıtasında bulunan siyasi ve ekonomik bir örgütlenmedir.
- [Küresel uydu seyrüsefer sistemi](https://tr.wikipedia.org/wiki/K%C3%BCresel_uydu_seyr%C3%BCsefer_sistemi) — Küresel Konum Belirleme Sistemi (KKBS, İng.: Global Navigation Satellite Systems - GNSS), uydu konum belirleme sistemleri için kullanılan bir terimdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/GPS) · CC BY-SA 4.0 — Görsel: U.S. Air Force · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:GPS_Block_IIIA.jpg)*

---

## 2. Coğrafi bilgi sistemi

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

## 3. Küresel uydu seyrüsefer sistemi

![Küresel uydu seyrüsefer sistemi](../../assets/lessons/satellite_navigation.webp)

Küresel Konum Belirleme Sistemi (KKBS, İng.: Global Navigation Satellite Systems - GNSS), uydu konum belirleme sistemleri için kullanılan bir terimdir. Küresel konum belirleme sistemleri aracılığıyla uzaydan yollanan dalgalarla yeryüzünde sabit bir biçimde duran elektronik alıcılar bulundukları noktanın ve yakın çevresinin enlem, boylam ve yüksekliğini ve bulunduğu noktada yerel saatin kaç olduğunu tam olarak hesaplayabilir. Bilimsel çalışma ve deneylerde bu veriler büyük kolaylıklar sağlamaktadır.

Uydularla konum belirleme sistemleri ile bulunduğumuz yerin ya da yeryüzündeki herhangi bir yerin koordinatlarını gerçek zamanlı ve çok hassas olarak belirlemek günümüzde olanaklı hale gelmiştir.

Uydularla konum belirleme sistemleri denince akla Amerika Birleşik Devletleri'nin GPS, Avrupa Birliğinin GALILEO ve Rusların GLONASS uyduları gelmektedir. Bütün gelişmiş ülkeler artık yaşamın hemen her alanında bu uydu ölçülerini kullanmaktadırlar.

Türkiye'de ulusal ölçekte sabit KKBS istasyonlar Milli Savunma Bakanlığı Harita Genel Müdürlüğü ve Çevre ve Şehircilik Bakanlığı Tapu ve Kadastro Genel Müdürlüğü müşterek mülkiyetinde işletilmekte olup 2020 yılı itibari ile 158 istasyondan oluşan bu ağ Türkiye Ulusal Sabit GNSS İstasyonları Ağı-Aktif (TUSAGA-Aktif) olarak adlandırılmıştır. Ayrıca tüm İstanbul'u kapsayan, İSKİ Genel Müdürlüğü Harita Şube Müdürlüğü tarafından, GNSS teknolojilerini gerçek zamanlı, etkin ve verimli kullanıma imkân veren 8 istasyonlu KKBS ağının kurulumu Kasım 2008 tarihinde tamamlanmıştır.

Küresel konum belirleme sistemlerinin askeri, sivil ve bilimsel amaçlı kullanım alanları;

**Maddenin ana başlıkları:** Küresel uydu navigasyon sistemleri

**Komşu kavramlar:**

- [İng.](https://tr.wikipedia.org/wiki/%C4%B0ng.) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Enlem](https://tr.wikipedia.org/wiki/Enlem) — Enlem, Ekvator'un kuzeyindeki veya güneyindeki herhangi bir noktanın Ekvator'a olan açısal mesafesi.
- [Boylam](https://tr.wikipedia.org/wiki/Boylam) — Boylam, başlangıç meridyeninin doğusundaki veya batısındaki herhangi bir noktanın açısal mesafesi.
- [Yerel saat](https://tr.wikipedia.org/wiki/Yerel_saat) — Yerel saat ya da askerî terminolojiyle mahalli vasati zaman, herhangi bir meridyen üzerindeki gözlemcinin gözlediği güneş zamanı.
- [Harita Genel Müdürlüğü](https://tr.wikipedia.org/wiki/Harita_Genel_M%C3%BCd%C3%BCrl%C3%BC%C4%9F%C3%BC) — Harita Genel Müdürlüğü, Millî Savunma Bakanlığı'na bağlı kuruluş olarak asli görevi yurt savunması için gerekli tüm harita ve planların yapılması olan askeri bir birim iken, 2/7/2018 tarihli 703 sayılı KHK'nin 73 üncü…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/K%C3%BCresel_uydu_seyr%C3%BCsefer_sistemi) · CC BY-SA 4.0 — Görsel: U.S. Air Force · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:GPS_Block_IIIA.jpg)*

---

## 4. Uzaktan algılama

![Uzaktan algılama](../../assets/lessons/remote_sensing.webp)

Uzaktan algılama, yeryüzünün ve yer kaynaklarının incelenmesinde onlarla fiziksel bağlantı kurmadan kaydetme ve inceleme tekniğidir.

Yer ile herhangi bir temas olmaksızın yerin çeşitli özelliklerinin tespiti işidir. Uzaktan algılama kısa bir tanım yapılacak olursa, fiziksel temas olmadan cisimler hakkında bilgi almaktır. Bu iş için temel şey enerjidir. Enerji olmadan algılama yapmak imkânsızdır. Nasıl ki doğadaki tüm olaylar bir enerji vasıtasıyla gerçekleşiyorsa uzaktan algılamada bu şekilde enerji vasıtasıyla gerçekleşir.

Uzaktan algılamanın anlaşılabilmesi için kendi beş duyumuzun algı özellikleri kısaca olsa da bilmekte yarar vardır. Gözlerimiz görüş alanına düşen tüm cisimleri alır ve değerlendirip tanımlaması için beyne gönderir, beyinde bunları değerlendirip algının tamamlanmasını sağlar. Aynı şekilde kulak da etraftan yayılan ses dalgalarını toplayarak anlamlandırması için beyne gönderi ve beyinde tanımlama işlevini böylece tamamlayarak duyma dediğimiz olayın gerçekleşmesini sağlar. Tüm bu olayların gerçekleşmesi içinde ATP enerjisi kullanılır. Uzaktan algılama için kullanılan enerji kaynağı da ya güneştir ya da yapay bir güç kaynağıdır.

Uzaktan algılamanın gerçekleşebilmesi için 7 şartın yerine gelmesi gerekmektedir.

### 🔎 Özellikleri

Doğal çevrenin önemli bir bölümünün dinamik nitelikte olması bunların bir kez belirlenmesi ile yetinilmeyip sık sık takip edilmelerini gerektirmektedir. Bunun için de, modern havacılık ve uzay teknolojisinden yararlanılır. Uzaktan algılama adı verilen yöntemle havadan ve uzaydan elde edilen görüntüler yorumlanabilir.

Hava fotoğrafları, fotogrametrik yöntemle harita yapımında kullanılmakla birlikte, çeşitli mühendislik çalışmaları ve özellikle fotointerpretasyon (foto-yorumlama) yöntemi ile doğal kaynakların bulunmasında da kullanılmakta ve böylece, Uzaktan Algılama yönteminin en önemli verilerinden birini oluşturmaktadır.

### 🔎 Algılama

Uzaktan algılamanın temelini oluşturan esas olay algılamadır. Algılayıcıların tipine göre sınıflandırılır. Uydular algılama tekniğinde kullandıkları enerji kaynaklarına göre Aktif algılama ve Pasif algılama olmak üzere ikiye ayrılırlar.

Pasif algılamada Güneş gibi başka bir kaynaktan gelen ışınların cisimlere çarptıktan sonra uyduya ulaşarak elde edilen algılama yöntemidir. Bu yöntemde gece ve gündüz olması başarımı direkt etkileyeceği gibi meteorolojik etmenlerde etkilidir. Bu tip algılama yapan algılayıcılar güneşin gönderdiği ışınlar vasıtasıyla yansıyan cisim ışınlarını ölçerler. Bu tip algılayıcıların önemli 2 özelliği vardır. İlk olarak yalnızca güneş varlığında algılama yaparlar, hava bulutlu ise algılama yapamazlar. İkinci önemli özelliği de bedava enerji kullanmaları ve bu sayede enerji tasarrufu sağlamaktadırlar.

**Maddenin ana başlıkları:** Özellikleri · Algılama · Algılayıcılar · Tarihçe · Kullanım alanları

**Komşu kavramlar:**

- [Enerji](https://tr.wikipedia.org/wiki/Enerji) — Fizikte enerji (Antik Yunanca ἐνέργεια (enérgeia) 'aktivite'den gelir), bir cisime veya fiziksel bir sisteme aktarılan, işin performansında ve ısı ve ışık biçiminde tanınabilen niceliksel özelliktir.
- [Göz](https://tr.wikipedia.org/wiki/G%C3%B6z) — Göz, göz çukurunda bulunan, iri bir bilye büyüklüğünde, görmeyi sağlayan küremsi bir organdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Uzaktan_alg%C4%B1lama) · CC BY-SA 4.0 — Görsel: NASA/JPL · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Death-valley-sar.jpg)*

---

## 📝 Çalışma Soruları

1. **GPS** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **GPS** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **GPS** ile **ABD Savunma Bakanlığı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Coğrafi bilgi sistemi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Coğrafi bilgi sistemi** maddesinin «Kullanım alanları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Coğrafi bilgi sistemi** ile **Coğrafi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Küresel uydu seyrüsefer sistemi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Küresel uydu seyrüsefer sistemi** maddesinin «Küresel uydu navigasyon sistemleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Küresel uydu seyrüsefer sistemi** ile **İng.** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Uzaktan algılama** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Uzaktan algılama** maddesinin «Özellikleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Uzaktan algılama** ile **Enerji** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **GPS**, **Coğrafi bilgi sistemi**, **Küresel uydu seyrüsefer sistemi**, **Uzaktan algılama** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Uzay Zaman Bilgi Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Uzay Zaman Bilgi Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Uzay Zaman Bilgi Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Uzay Zaman Bilgi Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Uzay Zaman Bilgi Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Uzay Zaman Bilgi Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Uzay Zaman Bilgi Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
