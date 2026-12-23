[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 CompTIA A+ & Security+ — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Kişisel bilgisayar** | Personal computer | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 15.514 |
| 2 | **Bilgisayar donanımı** | Computer hardware | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 737.123 |
| 3 | **RAM** | Random-access memory | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Bilgisayar güvenliği** | Computer security | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 4.931.144 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["CompTIA A+ & Security+"])
    B --> K1["Kişisel bilgisayar"]
    K1 -.-> K1_1("Bilgisayar")
    K1 -.-> K1_2("İngilizce")
    B --> K2["Bilgisayar donanımı"]
    K2 -.-> K2_1("Bilgisayar")
    K2 -.-> K2_2("Anakart")
    B --> K3["RAM"]
    K3 -.-> K3_1("JEDEC")
    K3 -.-> K3_2("Transistör")
    B --> K4["Bilgisayar güvenliği"]
    K4 -.-> K4_1("Kimlik doğrulama")
    K4 -.-> K4_2("Güvenlik duvarı")
```

---

## 1. Kişisel bilgisayar

![Kişisel bilgisayar](../../assets/lessons/personal_computer.webp)

Kişisel bilgisayar veya PC (İngilizce: personal computer), şahsi kullanıma yönelik özel olarak tasarlanmış, herhangi bir uzman veya operatörün yardımı olmadan kişilerin kendi başlarına kullanabileceği bilgisayar türüdür. Masaüstü bilgisayarlar, dizüstü (laptop) bilgisayarlar ve tablet bilgisayarlar, PC'lere örnek olarak verilebilir. Kişisel bilgisayarlar evde, büroda veya mobil olarak (hareket hâlindeyken) kullanılabilir.

Kişisel bilgisayarlardaki yazılım uygulamaları; metin işlemeyi, tablolama programını, veritabanlarını, web tarayıcılarını, e-posta istemcilerini, oyunları, sayısız kişisel performans ve özel amaçlı yazılım uygulamarını kapsar. Modern kişisel bilgisayarlarda çoğunlukla internet bağlantısı bulunmakta ve internete (WWW) erişilebilmektedir.

Kişisel bilgisayarlarda en yaygın olarak kullanılan mikroişlemciler x64-uyumlu CPU'lardır. Önceki yıllarda x86-uyumlu CPU'lar yaygın olarak kullanılmıştır ve yakın gelecekte x64 CPU'lar, x86 CPU'ların yerini tamamen alacaktır. Çünkü x86-uyumlu işlemciler yeni programların ihtiyaç duyduğu gücü sağlamakta yetersiz kalmakta, yeni nesil işlemciler ise hem daha ucuza mal edilebilmekte hem de performansı daha iyi sağlamaktadır.

### 🔎 Tarihçe

Tarihteki ilk kişisel bilgisayar olarak genellikle 1975 yılında piyasaya sürülen Altair 8800 kabul edilir. Günümüzdeki kişisel bilgisayar ekosistemi ise büyük ölçüde bu temel üzerinden gelişerek farklı platformlara ayrılmıştır.

Donanım ve yazılım dünyasında genel tablo şu şekildedir:

IBM Uyumlu Bilgisayarlar (PC): Tarihsel olarak IBM mimarisini temel alan bu makineler günümüzde geniş bir donanım yelpazesine sahiptir. Bu sistemler varsayılan olarak Windows ile gelirken, kullanıcı tercihine bağlı olarak GNU/Linux dağıtımlarıyla da sorunsuz bir şekilde kullanılabilmektedir.

Macintosh: Apple'ın kendi donanım ve yazılım entegrasyonuyla ürettiği, günümüzde macOS işletim sistemini kullanan cihazlardır.

**Maddenin ana başlıkları:** Tarihçe

**Komşu kavramlar:**

- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Masaüstü bilgisayar](https://tr.wikipedia.org/wiki/Masa%C3%BCst%C3%BC_bilgisayar) — Masaüstü bilgisayar (İngilizce: Desktop computer), sabit bir konsol veya masa üzerine uygun yapıda tasarlanan kişisel bilgisayar türüdür.
- [Laptop](https://tr.wikipedia.org/wiki/Laptop) — Dizüstü bilgisayar ya da laptop, taşınabilir türden, genellikle ekran ve klavye olmak üzere iki parçadan oluşan kişisel bilgisayarlardır.
- [Tablet bilgisayar](https://tr.wikipedia.org/wiki/Tablet_bilgisayar) — Tablet bilgisayar veya sadece tablet, tek bir ünitede ekran devresi ve batarya bulunan bir mobil bilgisayardır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ki%C5%9Fisel_bilgisayar) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:IBM_PC_5150.jpg)*

---

## 2. Bilgisayar donanımı

![Bilgisayar donanımı](../../assets/lessons/computer_hardware.webp)

Bilgisayar donanımı, bir bilgisayar sistemini oluşturan, elle tutulabilen fiziksel parçaların tümüne verilen addır. Anakart, merkezî işlem birimi (CPU), bellek, depolama aygıtları, grafik kartı, güç kaynağı, giriş ile çıkış aygıtları ve bunları içine alan kasa başlıca donanım bileşenleridir. Donanım, elle tutulamayan yazılımın karşıtıdır: yazılım, donanıma ne yapacağını söyleyen buyruklardan ve programlardan oluşur; kullanılabilir bir bilişim sistemi ikisinin birlikteliğinden doğar.

Yazılım donanımla buyruk kümesi mimarisi adı verilen bir söz dağarcığı üzerinden konuşur; bilgisayar mimarlarının çoğu yeni bir buyruk kümesi tasarlamaz, var olan bir buyruk kümesini dönemin tümleşik devre teknolojisiyle gerçekleştirir. Onlarca yıl boyunca donanımın gelişimini, bir yongaya sığan transistör sayısının düzenli artışı sürükledi. Bu artış yavaşlayıp transistör başına harcanan güç eskisi gibi düşmez olunca tasarımcılar önce çok çekirdekli işlemcilere, ardından belirli bir iş alanına özelleşmiş hızlandırıcılara yöneldi. Donanım, kişisel bilgisayarlardan akıllı telefonlara, veri merkezlerini dolduran sunuculardan süper bilgisayarlara ve başka aygıtların içine yerleştirilmiş gömülü sistemlere kadar çok farklı ölçekte karşımıza çıkar. Güç tüketimi ve ısının uzaklaştırılması, güvenilirlik ile güvenlik ve ömrünü dolduran aygıtların yarattığı elektronik atık, donanım tasarımını ve kullanımını belirleyen başlıca konular arasındadır.

### 🔎 Tarihçe

Bilgisayar donanımının kökleri mekanik hesap aygıtlarına dayanır. Blaise Pascal 1640'larda vergi toplayıcısı olan babası için toplama yapabilen bir makine geliştirdi ve bu makineden yaklaşık elli tane yaptı. Charles Babbage 1821'de çok terimli fonksiyonların değerlerini hesaplayıp çizelge olarak basacak bir fark makinesi tasarlamaya başladı. 1834'te tasarladığı analitik makine ise delikli kartlarla programlanan, sayıların tutulduğu bir bellek bölümü ile aritmetik işlemlerin yapıldığı ayrı bir işlem bölümü içeren genel amaçlı bir makineydi. Ada Lovelace 1843'te Luigi Menabrea'nın bu makine üzerine yazdığı makaleyi İngilizceye çevirip kendi uzun notlarını ekledi; notların sonunda makinenin Bernoulli sayılarını adım adım nasıl hesaplayacağını gösterdi.

### 🔎 Donanım ve yazılım

Bir bilişim sistemi, fiziksel donanım ile onun üzerinde çalışan yazılımdan oluşur. Donanım hesaplama ve veri saklama yeteneğini sağlayan fiziksel temeldir; yazılım ise donanıma ne yapacağını söyleyen, kolayca değiştirilebilen buyruk dizileridir. Bir donanımın hangi buyrukları anladığını tanımlayan buyruk kümesi mimarisi, donanım ile yazılım arasındaki arayüzdür; IBM, 1964'te tanıttığı System/360 ailesinde aynı buyruk kümesini veriyolu genişliği sekiz kata, başarımı elli kata varan ölçüde farklı modellerde sunabilmek için buyrukları belleğe yazılmış küçük programlarla yorumlayan mikroprogramlamaya dayandı. Çağdaş karmaşık buyruk kümeli işlemciler de sahada onarılabilen mikrokod düzenekleri taşır.

Donanımla yazılım arasındaki köprüyü birkaç katman kurar. Platformun donanım yazılımı, işletim sistemi yüklenmeden önce çalışır ve işletim sisteminin önyüklenmesi için gereken ortamı hazırlar.

**Maddenin ana başlıkları:** Tarihçe · Donanım ve yazılım · Mimari düzeyler · Temel bileşenler · Hızlandırıcılar · Bilgisayar türleri · Güç, enerji ve ölçekleme sınırları · Güvenilirlik ve donanım güvenliği

**Komşu kavramlar:**

- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Anakart](https://tr.wikipedia.org/wiki/Anakart) — Anakart (İngilizce: mainboard, motherboard, baseboard, system board veya planar board), çağdaş bir bilgisayar gibi karmaşık bir elektronik sistemin birincil ve en merkezî baskılı devre kartıdır.
- [Merkezî işlem birimi](https://tr.wikipedia.org/wiki/Merkez%C3%AE_i%C5%9Flem_birimi) — Merkezî işlem birimi (Türkçe kısaltması MİB, İngilizce: central processing unit ya da kısaca CPU), dijital bilgisayarların veri işleyen ve yazılım komutlarını gerçekleştiren bölümüdür.
- [Yazılım](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m) — Yazılım, değişik ve çeşitli görevler yapma amaçlı tasarlanmış elektronik aygıtların birbirleriyle haberleşebilmesini ve uyumunu sağlayarak görevlerini ya da kullanılabilirliklerini geliştirmeye yarayan makine…
- [RAM](https://tr.wikipedia.org/wiki/RAM) — Rastgele erişimli bellek (İngilizce: random-access memory, RAM), adres konumlarından herhangi birine istenen sırayla ve her konum için benzer bir erişim süresiyle ulaşılabilen bellektir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bilgisayar_donan%C4%B1m%C4%B1) · CC BY-SA 4.0 — Görsel: Retro-Computing Society of Rhode Island · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:PDP-11-M7270.jpg)*

---

## 3. RAM

![RAM](../../assets/lessons/random_access_memory.webp)

Rastgele erişimli bellek (İngilizce: random-access memory, RAM), adres konumlarından herhangi birine istenen sırayla ve her konum için benzer bir erişim süresiyle ulaşılabilen bellektir. JEDEC'in tanımına göre RAM'de bütün verilere, verinin bellekteki yerinden bağımsız olarak, esasen aynı sürede erişilir; terim gündelik kullanımda ise sınırsız sayıda yeniden yazılabilen, okuma ve yazma süreleri birbirine yakın bir okuma-yazma belleğini anlatır. Bu özellik RAM'i, veriye yalnızca belirli bir noktadan ya da belirli bir sırayla ulaşılabilen eski bellek ortamlarından ayırır. Örneğin ilk bilgisayarlarda kullanılan gecikme hattı belleklerinde bitler sürekli dolaşan bir akış oluşturuyor ve yalnızca tek bir noktada erişilebiliyordu.

Çağdaş bilgisayarlarda iki RAM türü yan yana kullanılır. Ana bellek, her biti tek bir transistör ve tek bir sığaçta saklayan devingen RAM (DRAM) yongalarından kurulur; işlemcinin önbellekleri ise her biti altı transistörlü bir devrede tutan, daha hızlı ama birim bit başına çok daha pahalı durağan RAM (SRAM) ile yapılır. İki tür de kalıcı değildir, başka bir deyişle güç kesildiğinde içeriklerini kaybeder. Bunun yanında, bilgiyi manyetik, ferroelektrik ya da direnç değişimine dayalı yollarla saklayan ve güç kesildiğinde de koruyan kalıcı RAM türleri geliştirilmiştir.

Bilgisayarların ilk yıllarında ana bellek olarak gecikme hatları, katot ışınlı tüpler ve dönen manyetik tamburlar kullanıldı. 1953'te Massachusetts Teknoloji Enstitüsü'nün (MIT) Whirlwind bilgisayarıyla başlayan manyetik çekirdek bellek dönemi 1970'lere dek sürdü.

### 🔎 Tarihçe

İkinci Dünya Savaşı'ndaki radar çalışmaları, beklenmedik bir yan ürün olarak bilgisayar belleğinde kullanılan gecikme hatlarını doğurdu. Gecikme hattı belleği (İngilizce: delay-line memory) veri bitlerini ses dalgalarına çevirir, onları bir ortamın içinden geçirir ve öbür uçta yeniden elektrik sinyaline dönüştürür; bitler bilgisayar onları değiştirene dek bu döngüde dolaşır. Cıva doldurulmuş tüplerin iki ucunda bitleri üreten ve alan dönüştürücüler vardı. Manyetostriktif gecikme hatlarında ise bir elektromıknatıs uzun bir teli bir yöne ya da öbür yöne burarak birleri ve sıfırları temsil ediyordu. Maurice Wilkes'in tasarladığı ve programı bellekte saklayan ilk bilgisayarlardan biri olan EDSAC, cıvalı gecikme hattı belleği kullanıyordu. UNIVAC I'in gecikme hattı belleğindeki her cıva tüpü doldurulduğunda 360 kilograma yakın ağırlıktaydı.

### 🔎 Bellek hücresi ve dizi yapısı

Durağan RAM hücresinin çekirdeği, birbirine çapraz bağlı iki evirici oluşturan dört transistördür. Bu devrenin 0'ı ve 1'i temsil eden iki kararlı durumu vardır ve besleme gerilimi sürdükçe durum korunur. Hücreye erişmek için sözcük hattı (İngilizce: word line) etkinleştirilir; bu durumda hücrenin durumu, birbirinin tümleyeni olan iki bit hattında (İngilizce: bit line) hemen okunabilir hâle gelir. Hücreye yazarken önce bit hatları istenen değerlere getirilir, sonra sözcük hattı etkinleştirilir; dışarıdaki sürücüler hücrenin dört transistöründen güçlü olduğundan eski durumun üzerine yazılır. Böylece bir hücre altı transistör gerektirir, durumunu korumak için sürekli güç ister, okunduğu anda veriyi verir ve yenileme çevrimine gereksinim duymaz. Dört transistörlü türleri de yapılmıştır, ancak bunların başka sakıncaları vardır.

**Maddenin ana başlıkları:** Tarihçe · Bellek hücresi ve dizi yapısı · RAM türleri · Bellek hiyerarşisindeki yeri · Bellek modülleri · Güvenilirlik · Bellek duvarı · Güvenlik

**Komşu kavramlar:**

- [JEDEC](https://tr.wikipedia.org/wiki/JEDEC) — JEDEC ya da tam adıyla JEDEC Yarı İletken Standartları Birliği (İngilizce: JEDEC Solid State Technology Association), mikroelektronik sanayisi için açık standartlar geliştiren ve merkezi Arlington'da olan bağımsız bir…
- [Transistör](https://tr.wikipedia.org/wiki/Transist%C3%B6r) — Transistör veya geçirgeç girişine uygulanan sinyali yükselterek gerilim ve akım kazancı sağlayan, gerektiğinde anahtarlama elemanı olarak kullanılan yarı iletken bir elektronik devre elemanıdır.
- [Massachusetts Teknoloji Enstitüsü](https://tr.wikipedia.org/wiki/Massachusetts_Teknoloji_Enstit%C3%BCs%C3%BC) — Massachusetts Teknoloji Enstitüsü (İngilizce: Massachusetts Institute of Technology, MIT, [ˈɛm ˈaɪ ˈtiː]), Cambridge, Massachusetts'te bulunan özel bir araştırma üniversitesi.
- [Manyetik çekirdek bellek](https://tr.wikipedia.org/wiki/Manyetik_%C3%A7ekirdek_bellek) — Manyetik çekirdek bellek (Magnetic Core Memory) iyi derecede Ferromanyetik maddelerin ortamdaki manyetik alan kuvvet çizgilerinin yönelimine uygun olarak mıknatıslanmaları ve bu mıknatıslanmalarını koruyabilmelerinden…
- [Anakart](https://tr.wikipedia.org/wiki/Anakart) — Anakart (İngilizce: mainboard, motherboard, baseboard, system board veya planar board), çağdaş bir bilgisayar gibi karmaşık bir elektronik sistemin birincil ve en merkezî baskılı devre kartıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/RAM) · CC BY-SA 4.0 — Görsel: An-d · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Swissbit_2GB_PC2-5300U-555.jpg)*

---

## 4. Bilgisayar güvenliği

![Bilgisayar güvenliği](../../assets/lessons/computer_security.webp)

Bilgisayar güvenliği, bilgisayar sistemlerinin ve bu sistemlerde işlenen bilgilerin yetkisiz erişim, kullanım, değiştirme, ifşa, kesinti ve yok edilmeye karşı korunmasıyla ilgili önlem ve süreçleri kapsar. Bu çalışmaların temel amaçları arasında bilgilerin gizliliğinin ve bütünlüğünün korunması ile sistem ve hizmetlerin yetkili kullanıcılar için kullanılabilir durumda tutulması yer alır.

Bilgi sistemlerinin güvenliğinde üç temel hedef gizlilik, bütünlük ve kullanılabilirliktir:

açıklanmasının yetkili kişilerle sınırlandırılmasıdır.

Bütünlük: Bilginin yetkisiz veya uygunsuz

biçimde değiştirilmesine ve yok edilmesine karşı korunmasıdır.

Kullanılabilirlik: Yetkili kullanıcıların

bilgiye ve sistemlere zamanında ve güvenilir biçimde erişebilmesidir.

Bunun sağlanması için duruma uygun güvenlik politikasının belirlenmesi ve uygulanması gereklidir.

Yazılım güncellemeleri ve güvenlik açıklarının yönetimi.

Güvenlik olaylarına müdahale ve kurtarma.

Kullanıcı eğitimi ve kurumsal politikalar.

NIST'in dijital kimlik doğrulama rehberi, kullanıcıların parolalarını yalnızca belirli bir süre geçtiği için değiştirmeye zorlanmamasını; parolanın ele geçirildiğine ilişkin kanıt bulunması durumunda ise değiştirilmesini öngörür.

Bilgisayar teknolojilerinde yer alan bilgisayar güvenliğinin amacı ise: "Kişi ve kurumların bu teknolojilerini kullanırken karşılaşabilecekleri tehdit ve tehlikelerin incelemelerinin yapılarak gerekli önlemlerin önceden alınmasıdır". Bilgi ve bilgisayar güvenliği daha genel anlamda, güvenlik konularını detaylı olarak ele alan "güvenlik mühendisliği"nin bir alt alanı olarak görülmektedir.

### 🔎 Temel ilkeler

Bilgi sistemlerinin güvenliğinde üç temel hedef gizlilik, bütünlük ve kullanılabilirliktir:

açıklanmasının yetkili kişilerle sınırlandırılmasıdır.

Bütünlük: Bilginin yetkisiz veya uygunsuz

biçimde değiştirilmesine ve yok edilmesine karşı korunmasıdır.

Kullanılabilirlik: Yetkili kullanıcıların

bilgiye ve sistemlere zamanında ve güvenilir biçimde erişebilmesidir.

Bunun sağlanması için duruma uygun güvenlik politikasının belirlenmesi ve uygulanması gereklidir.

Yazılım güncellemeleri ve güvenlik açıklarının yönetimi.

Güvenlik olaylarına müdahale ve kurtarma.

Kullanıcı eğitimi ve kurumsal politikalar.

NIST'in dijital kimlik doğrulama rehberi, kullanıcıların parolalarını yalnızca belirli bir süre geçtiği için değiştirmeye zorlanmamasını; parolanın ele geçirildiğine ilişkin kanıt bulunması durumunda ise değiştirilmesini öngörür.

### 🔎 Bilgisayar güvenlik mimarisi

Bilgisayar güvenlik mimarisi, bilgisayar sistemlerinin ve ağların güvenliğini sağlamak için tasarlanmış bir yapı veya planlama sürecini ifade eder. Temel olarak, bilgisayar güvenliği mimarisi, bilgisayar sistemlerinin ve ağların korunması için kullanılan önlemleri ve bu önlemlerin nasıl uygulanacağını belirleyen bir disiplindir.

Bir bilgisayar güvenlik mimarisi genellikle aşağıdaki unsurları içerir:

Güvenlik Politikaları ve Standartlar: Bir organizasyonun veya sistemlerin güvenlik gereksinimlerini tanımlayan ve belirleyen politika ve standartların oluşturulması.

Güvenlik Mekanizmaları ve Kontrolleri: Bilgisayar sistemlerinde ve ağlarda kullanılan güvenlik önlemleri, teknik mekanizmalar ve kontroller. Örneğin, kimlik doğrulama, yetkilendirme, şifreleme, güvenlik duvarları, virüs taraması gibi.

**Maddenin ana başlıkları:** Temel ilkeler · Bilgisayar güvenlik mimarisi · Risk yönetimi

**Komşu kavramlar:**

- [Kimlik doğrulama](https://tr.wikipedia.org/wiki/Kimlik_do%C4%9Frulama) — Kimlik doğrulama (Yunanca: αὐθεντικός authentikos, "gerçek, hakiki", αὐθέντης authentes, "yazar"), bir varlığın (kurum, kişi ya da sistem) doğruladığı bir veri parçasının doğruluğunun teyit edilmesidir.
- [Güvenlik duvarı](https://tr.wikipedia.org/wiki/G%C3%BCvenlik_duvar%C4%B1) — Güvenlik duvarı veya ateş duvarı, (İngilizce: Firewall), güvenlik duvarı yazılımı, bir kural kümesi temelinde ağa gelen giden paket trafiğini kontrol eden donanım tabanlı ağ güvenliği sistemidir.
- [Siber savaş](https://tr.wikipedia.org/wiki/Siber_sava%C5%9F) — Siber savaş, bir devletin, başka bir devletin bilgisayar sistemlerine veya ağlarına hasar vermek ya da kesinti yaratmak üzere gerçekleştirilen sızma faaliyetleridir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bilgisayar_g%C3%BCvenli%C4%9Fi) · CC BY-SA 4.0 — Görsel: Golftheman · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Operating_system_placement.svg)*

---

## 📝 Çalışma Soruları

1. **Kişisel bilgisayar** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Kişisel bilgisayar** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Kişisel bilgisayar** ile **Bilgisayar** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Bilgisayar donanımı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Bilgisayar donanımı** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Bilgisayar donanımı** ile **Bilgisayar** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **RAM** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **RAM** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **RAM** ile **JEDEC** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Bilgisayar güvenliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Bilgisayar güvenliği** maddesinin «Temel ilkeler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Bilgisayar güvenliği** ile **Kimlik doğrulama** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Kişisel bilgisayar**, **Bilgisayar donanımı**, **RAM**, **Bilgisayar güvenliği** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — CompTIA A+ & Security+ Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — CompTIA A+ & Security+: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — CompTIA A+ & Security+: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — CompTIA A+ & Security+: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — CompTIA A+ & Security+: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — CompTIA A+ & Security+: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — CompTIA A+ & Security+: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
