[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Bilişim Sistemleri Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Veri merkezi** | Data center | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 39.809 |
| 2 | **Bilgi sistemi** | Information system | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 1.254.048 |
| 3 | **Sunucu** | Server (computing) | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Bilgisayar ağı** | Computer network | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 3.253.399 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Bilişim Sistemleri Mühendisliği"])
    B --> K1["Veri merkezi"]
    K1 -.-> K1_1("Veri")
    K1 -.-> K1_2("İngilizce")
    B --> K2["Bilgi sistemi"]
    B --> K3["Sunucu"]
    K3 -.-> K3_1("Sunucu")
    K3 -.-> K3_2("İngilizce")
    B --> K4["Bilgisayar ağı"]
    K4 -.-> K4_1("Bilgisayar")
    K4 -.-> K4_2("Ağ")
```

---

## 1. Veri merkezi

![Veri merkezi](../../assets/lessons/data_center.webp)

Veri merkezi (İngilizce: data center), bilgisayar sistemleri ile telekomünikasyon ve veri ambarı sistemleri gibi ek sistemleri barındıran bir tesistir. Sunucu odası veya sistem odası olarak da adlandırılan bu tesisler işletmelere ait sunucu ve veri ambarlarının bulunduğu alanlardır. Veri merkezleri genel olarak iki kategoriye ayrılır:özel veri merkezleri ve İnternet veri merkezleri. Özel veri merkezleri sadece bir kuruluş tarafından kendi hizmetlerinde kullanılır. İnternet veri merkezleri ise üçüncü şahıslara hizmet verir.

Veri merkezlerinde işlenen ve saklanan verinin önem derecesine göre elektrik, mekanik, güvenlik sistemleri değişmektedir. Genel olarak düşünüldüğünde veri merkezleri; yedek güç kaynakları, yedek veri iletişim bağlantıları, merkez içerisinde bulunan sistemlerin soğutulması için kullanılan iklimlendirme sistemleri, yangın söndürme sistemleri ve dış ortamdan gelebilecek tehlikelere karşı verinin güvenlik derecesine göre güvenlik sistemlerini bulundururlar.

### 🔎 Tarihçe

Veri merkezinin geçmişi bilgisayar endüstrisinin ilk çağlarındaki büyük bilgisayar odalarına dayanmaktadır. Veri Merkezleri gibi ilk bilgisayar sistemlerinin işletimi ve bakımı oldukça zordu ve çalışması için özel bir ortam gerekiyordu. İlk bilgisayarlar birçok ekipmanın çok sayıda kablo ile birbirine bağlanması ile oluşmuştu. Çok sayıda ekipmanın birbirine bağlanması çeşitli prosedür ve yöntemleri mecbur kıldı. Örneğin veri merkezlerinde de kullanılan ekipmanların monte edildiği standart raflar, yükseltilmiş zemin, kablo tavaları ilk bilgisayar sistemlerinde de kullanılıyordu. Tek bir ana bilgisayar çok büyük miktarda güce gereksinim duyardı ve aşırı ısınmaması için soğutulması gerekirdi. Güvenlik çok önemliydi çünkü oldukça pahalı olan bu bilgisayarlar askeri amaçlı kullanılmaktaydı.

### 🔎 Veri Merkezi için Gereklilikler

Akredite olmuş profesyonel kuruluşlardan bir tanesi olan Telecommunucations Industry Association18 Ekim 2012 tarihinde Wayback Machine sitesinde arşivlendi. yayınladığı standartlar ile veri merkezi tasarımı için gereklilikleri belirlemiştir.

Veri merkezleri; kritik bilgi işleme kaynaklarının kontrol altında tutulan bir ortamda yönetmeyi sağlar. Günümüzün iş dünyasında süreklilik, yerel veritabanlarını merkezi veritabanında birleştirme ve kaynakların merkezi yönetimi büyük önem taşımaktadır. Bu özellikleri haiz veri merkezleri, günümüz iş dünyası için vazgeçilmez bir ihtiyaçtır.

Telecommunucations Industry Association yayınladığı TIA-942 Telecommunications Infrastructure Standard for Data Centers16 Mayıs 2012 tarihinde Wayback Machine sitesinde arşivlendi., veri merkezlerinin telekomünikasyon altyapısı ve sunucu odaları için minumum gereksinimleri belirlemiştir.

**Maddenin ana başlıkları:** Tarihçe · Veri Merkezi için Gereklilikler · Ağ Bağımsız Veri Merkezleri · Veri Merkezi Kullanılabilirlik Seviyeleri · Tasarımda Değerlendirilmesi Gereken Konular · Enerji Kullanımı · Ağ Altyapısı · Veri Merkezi Altyapı Yönetimi

**Komşu kavramlar:**

- [Veri](https://tr.wikipedia.org/wiki/Veri) — Veri (İng. ve Lat. datum; ç. data), ham (işlenmemiş) gerçek enformasyon parçacığına verilen addır.
- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Telekomünikasyon](https://tr.wikipedia.org/wiki/Telekom%C3%BCnikasyon) — Telekomünikasyon, birden fazla kişinin teknolojiyi kullanarak bilgi alışverişinde bulunmasına denir.
- [Veri ambarı](https://tr.wikipedia.org/wiki/Veri_ambar%C4%B1) — Veri ambarı, ilişkili verilerin sorgulandığı ve analizlerinin yapılabildiği bir depodur.
- [Sunucu odası](https://tr.wikipedia.org/wiki/Sunucu_odas%C4%B1) — Sunucu odası, bilgisayar sunucularının kesintisiz bir şekilde çalışması için ayrılmış ve genellikle klimalı olan bir odadır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Veri_merkezi) · CC BY-SA 4.0 — Görsel: Swilsonmc · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Utah_Data_Center_Panorama_(cropped).jpg)*

---

## 2. Bilgi sistemi

![Bilgi sistemi](../../assets/lessons/information_system.webp)

Bilgi sistemi; bilgiyi toplamak, işlemek, depolamak ve dağıtmak için tasarlanmış biçimsel, sosyoteknik ve örgütsel bir sistemdir.

Türk dilinde bilginin tanımı öğrenme, gözlem ve araştırma yoluyla elde edilen gerçek ve insan zihninin gelişmesi sonucunda ortaya çıkan zihni ürün anlamında kullanılmaktadır. Bir başka tanıma göre bilgi; verilerin karar alma sürecine destek verecek şekilde anlamlı bir biçime getirilmek üzere analiz edilerek işlenmesiyle ulaşılan sonuçlar olarak da tanımlanabilir Bilgi kavramı; Latince “informatio” kökünden gelen, biçim verme eylemi, şekillendirme ve haber verme eylemi olarak tanımlanmaktadır. Çeşitli yazarlara göre bilgi;Biçim verme eylemi, biçimlendirme ve bilgi-haber eylemi olarak adlandırılır.

Bilgi, verilerden elde edilen öznel bakıştır. Buradaki öznellik, genellikle mantıksal sorgulamalar sonucu oluşturulan kalıplara göre karşılaştırılarak oluşturulur.

Bilgi sistemleri, planlama, kontrol, analiz ve karar verme için bilgi toplama, muhafaza ve yayma amacıyla birlikte çalışan ve birbiriyle ilişkili unsurlar grubu olarak tanımlanır.Bir bilgi sisteminin işlevi, planlama kontrol ve karar desteği için veri ve bilgileri toplamak, islemek, kaydetmek, dönüştürmek ve yaymaktır. Bilgi sistemlerinin amacı, güvenilir bilgiyi gereken yer ve zamanda teslim edebilmesidir. Bilgi sistemleri, organizasyonlar tarafından üretilen, dış çevreden sağladıkları bilgiyi yöneten sistemlerdir. Sistem, birbiriyle bağlantılı öğelerin çevreden alınan girdiyi işleyip hedeflenen çıktılara dönüştürme sürecini ifade eder. Bu bakımdan bilgi sistemleri de dışarıdan ve içeriden girdi olarak bilgi ve veri sağlar.

### 🔎 Bilginin tanımı

Türk dilinde bilginin tanımı öğrenme, gözlem ve araştırma yoluyla elde edilen gerçek ve insan zihninin gelişmesi sonucunda ortaya çıkan zihni ürün anlamında kullanılmaktadır. Bir başka tanıma göre bilgi; verilerin karar alma sürecine destek verecek şekilde anlamlı bir biçime getirilmek üzere analiz edilerek işlenmesiyle ulaşılan sonuçlar olarak da tanımlanabilir Bilgi kavramı; Latince “informatio” kökünden gelen, biçim verme eylemi, şekillendirme ve haber verme eylemi olarak tanımlanmaktadır. Çeşitli yazarlara göre bilgi;Biçim verme eylemi, biçimlendirme ve bilgi-haber eylemi olarak adlandırılır.

Bilgi, verilerden elde edilen öznel bakıştır. Buradaki öznellik, genellikle mantıksal sorgulamalar sonucu oluşturulan kalıplara göre karşılaştırılarak oluşturulur.

### 🔎 Bilgi sistemi

Bilgi sistemleri, planlama, kontrol, analiz ve karar verme için bilgi toplama, muhafaza ve yayma amacıyla birlikte çalışan ve birbiriyle ilişkili unsurlar grubu olarak tanımlanır.Bir bilgi sisteminin işlevi, planlama kontrol ve karar desteği için veri ve bilgileri toplamak, islemek, kaydetmek, dönüştürmek ve yaymaktır. Bilgi sistemlerinin amacı, güvenilir bilgiyi gereken yer ve zamanda teslim edebilmesidir. Bilgi sistemleri, organizasyonlar tarafından üretilen, dış çevreden sağladıkları bilgiyi yöneten sistemlerdir. Sistem, birbiriyle bağlantılı öğelerin çevreden alınan girdiyi işleyip hedeflenen çıktılara dönüştürme sürecini ifade eder. Bu bakımdan bilgi sistemleri de dışarıdan ve içeriden girdi olarak bilgi ve veri sağlar. Bilgi sistemleri, bilgi ve veriyi işlem sürecinden geçirerek, anlamlı çıktılara dönüştürürler.

**Maddenin ana başlıkları:** Bilginin tanımı · Bilgi sistemi · Bilgi sistemleri amaçları · Bilgi sistemleri unsurları

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bilgi_sistemi) · CC BY-SA 4.0 — Görsel: Dbmesser · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:IS-Relationships-Chart.jpg)*

---

## 3. Sunucu

![Sunucu](../../assets/lessons/server_computing.webp)

Sunucu (İngilizce: server), bilişim alanında "istemci" denilen diğer program ve cihazlara çeşitli işlevler sunan bilgisayar donanımları veya yazılımlarıdır. Bu mimariye istemci-sunucu modeli denir. Sunucular, istemciler arasında veri veya kaynak paylaşımı, bir istemci için hesaplama yapma gibi çeşitli işlevleri yerine getirebilirler. Bu işlevlere genellikle "servis" veya "hizmet" denir. Tek bir sunucu çok sayıda istemciye hizmet verebilir, tek bir istemci de çok sayıda sunucudan hizmet alabilir. İstemci ve sunucu aynı cihaz üzerinde çalışabileceği gibi, istemci ağ üzerinden farklı bir cihazdaki sunucuya da bağlanabilir. Tipik sunucular arasında veritabanı sunucuları, dosya sunucuları, e-posta sunucuları, yazdırma sunucuları, web sunucuları, oyun sunucuları ve uygulama sunucuları sayılabilir.

### 🔎 İşletim sistemleri

Windows firması tarafından Windows NT ile başlayan sunucu işletim sistemlerine, zamanla Windows 2000 Server, Windows 2003 Server, Windows 2008 Server, Windows 2012 Server ve Windows 2016 Server eklenmiştir. Kullanıcılar Windows işletim sistemine sahip bir sunucudan faydalanmak istediklerinde, Microsoft Windows firmasına lisans ücreti ödemeleri de gerekmektedir. Bu ücretler genellikle sunucu hizmetini sağlayan firma tarafından karşılanarak, son kullanıcının aylık ödeyeceği masrafa dahil edilmektedir. Windows tabanlı sunucular, özellikle ASP gibi Windows işletim sistemine özgü programlama dilleriyle geliştirilen uygulamalar için kullanılmaktadır.

### 🔎 Donanım

Sunucular için donanım gereksinimleri, sunucunun amacına ve yazılımına bağlı olarak büyük ölçüde değişir. Sunucular genellikle onlara bağlanan istemcilerden daha güçlü ve pahalıdır. Sunuculara genellikle bir ağ üzerinden erişildiğinden, birçoğu bilgisayar monitörü veya giriş cihazı, ses donanımı ve USB arabirimleri olmadan gözetimsiz çalışır. Birçok sunucuda grafik kullanıcı arabirimi (GUI) yoktur. Uzaktan yapılandırılır ve yönetilirler. Uzaktan yönetim, Microsoft Yönetim Konsolu (MMC), PowerShell, SSH, Dell DRAC veya HP'nin iLo'su gibi tarayıcı tabanlı bant dışı yönetim sistemleri dahil olmak üzere çeşitli yöntemlerle gerçekleştirilebilir.

Büyük geleneksel tek sunucuların kesintisiz olarak uzun süre çalıştırılması gerekir. Kullanılabilirliğin çok yüksek olması gerekir, bu da donanım güvenilirliğini ve dayanıklılığını son derece önemli hale getirir.

**Maddenin ana başlıkları:** İşletim sistemleri · Donanım · Sunucu kontrol panelleri · Sunucuların enerji tüketimi · Sunucu türleri

**Komşu kavramlar:**

- [Sunucu](https://tr.wikipedia.org/wiki/Sunucu)
- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [İstemci](https://tr.wikipedia.org/wiki/%C4%B0stemci) — İstemci (İngilizce client), Bir ağ üzerinde, sunucu bilgisayarlardan hizmet alan kullanıcı bilgisayarlarıdır.
- [Veritabanı](https://tr.wikipedia.org/wiki/Veritaban%C4%B1) — Veritabanları, yapılandırılmış bilgi veya verilerin depolandığı alanlardır.
- [Bilgisayar ağı](https://tr.wikipedia.org/wiki/Bilgisayar_a%C4%9F%C4%B1) — Bilgisayar ağı, küçük bir alan içerisindeki veya uzak mesafelerdeki bilgisayarların ve/veya iletişim cihazını iletişim hatları aracılığıyla birbirine bağlandığı, dolayısıyla bilgi ve sistem kaynaklarının farklı…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Sunucu_%28bili%C5%9Fim%29) · CC BY-SA 4.0 — Görsel: Gnome-fs-client.svg: David Vignoni Gnome-fs-server.svg: David Vignoni… · LGPL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Client-server-model.svg)*

---

## 4. Bilgisayar ağı

![Bilgisayar ağı](../../assets/lessons/computer_network.webp)

Bilgisayar ağı, küçük bir alan içerisindeki veya uzak mesafelerdeki bilgisayarların ve/veya iletişim cihazını iletişim hatları aracılığıyla birbirine bağlandığı, dolayısıyla bilgi ve sistem kaynaklarının farklı kullanıcılar tarafından paylaşıldığı, bir yerden başka bir yere veri aktarımının mümkün olduğu iletişim sistemidir. En az iki bilgisayarı birbirine bağlayarak bir ağ oluşturulur. 1980'li yıllarla birlikte, Ethernet ve LAN teknolojisinin gelişmesiyle, kişisel bilgisayarlar ve ofisler bilgisayar ağlarına kavuşmuştur. En bilinen ve en büyük bilgisayar ağı, İnternettir.

İlk bilgisayar ağı, İleri Araştırma Projeleri Ajansı'nın Amerikan Savunma Bakanlığı için geliştirdiği İleri Araştırma Projeleri Ajansı Bilgisayar Ağı yani ARPANET (Advanced Research Projects Agency Network)'tir.

### 🔎 Tarihçe

1960'lı yılların sonla. Çoklu erişim, aynı kabloya birden fazla bilgisayarın bağlanabileceğini belirtir. Çarpışmanın tespiti ise hattaki verilerin çarpışmasını engellemek için alınmış bir güvenlik önlemidir. Bu eski ağ tasarımı bugünkü ethernetin temelidir.

1972 yılında XEROX firması deneysel amaçlı ilk ethernet kartını üretti ve 1975 yılında ilk ethernet ürününü piyasaya sürdü. Bu ürünün orijinal versiyonu 2.95 Mbps hızında 1 km kablo ile 100'den fazla bilgisayarı birbirine bağlamak üzere tasarlanmıştı. XEROX ethernet kartı çok başarılı oldu. Intel, Xerox ve Digital 10 Mbps ethernet konusunda yeni bir standart getirdiler. Oluşturulan bu standart bugün kabul gören IEEE 802.3 standardı ile büyük benzerlikler göstermektedir.

Ethernet yerel iletişim ağı altında sistemleri birbirine bağlayan bir tür kablolama ve sinyalleşme biçimidir. Bilgisayar haberleşmesinin temelinde OSI modeli geçerlidir.

### 🔎 Kablosuz Teknoloji

Karasal mikrodalgalar dünya tabanlı alıcı ve vericiler kullanır. Bu ekipmanlar çanak antenlere benzerler.

Karasal mikrodalga hattı düşük gigahertz aralığı kullanır. Mikrodalga antenler genellikle binalar, kuleler, tepeler ve dağ zirveleri üstüne yerleştirilir.

**Maddenin ana başlıkları:** Tarihçe · Kablosuz Teknoloji · Amaçları · Ağ Paketi · Ağ Topolojileri · Bilgisayar Ağı Türleri · Ağ katmanı (OSI Modeli'nde katman 3)

**Komşu kavramlar:**

- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Ağ](https://tr.wikipedia.org/wiki/A%C4%9F) — Ağ, ağ iletişimi ve ağ bağlantılı şu anlamlara gelebilir:
- [LAN](https://tr.wikipedia.org/wiki/LAN) — Yerel alan ağı (İngilizcesi: local area network), ev, okul, laboratuvar, iş binaları gibi sınırlı coğrafi alanda bilgisayarları ve araçları birbirine bağlayan bir bilgisayar ağıdır.
- [Ethernet](https://tr.wikipedia.org/wiki/Ethernet) — Ethernet, kablolu veri ağları için yazılım (protokoller, vb.) ve donanım (kablolar, dağıtıcılar, ağ kartları, vb.) belirleyen, başlangıçta yerel alan ağları (LAN'lar) için tasarlanmış olan ve bu nedenle LAN teknolojisi…
- [İnternet](https://tr.wikipedia.org/wiki/%C4%B0nternet) — İnternet, bilgisayar sistemlerini birbirine bağlayan elektronik iletişim ağıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bilgisayar_a%C4%9F%C4%B1) · CC BY-SA 4.0 — Görsel: The Opte Project · CC BY 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Internet_map_1024.jpg)*

---

## 📝 Çalışma Soruları

1. **Veri merkezi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Veri merkezi** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Veri merkezi** ile **Veri** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Bilgi sistemi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Bilgi sistemi** maddesinin «Bilginin tanımı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Sunucu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Sunucu** maddesinin «İşletim sistemleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Sunucu** ile **Sunucu** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Bilgisayar ağı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Bilgisayar ağı** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Bilgisayar ağı** ile **Bilgisayar** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Veri merkezi**, **Bilgi sistemi**, **Sunucu**, **Bilgisayar ağı** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Bilişim Sistemleri Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Bilişim Sistemleri Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Bilişim Sistemleri Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Bilişim Sistemleri Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Bilişim Sistemleri Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Bilişim Sistemleri Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Bilişim Sistemleri Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
