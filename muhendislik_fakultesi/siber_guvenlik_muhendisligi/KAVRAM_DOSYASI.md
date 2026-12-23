[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Siber Güvenlik Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Bilgisayar güvenliği** | Computer security | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 4.931.144 |
| 2 | **Güvenlik duvarı** | Firewall (computing) | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Enigma makinesi** | Enigma machine | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Açık anahtarlı şifreleme** | Public-key cryptography | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 100.345 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Siber Güvenlik Mühendisliği"])
    B --> K1["Bilgisayar güvenliği"]
    K1 -.-> K1_1("Kimlik doğrulama")
    K1 -.-> K1_2("Güvenlik duvarı")
    B --> K2["Güvenlik duvarı"]
    K2 -.-> K2_1("İngilizce")
    K2 -.-> K2_2("Ağ güvenliği")
    B --> K3["Enigma makinesi"]
    K3 -.-> K3_1("Enigma")
    K3 -.-> K3_2("II. Dünya Savaşı")
    B --> K4["Açık anahtarlı şifreleme"]
    K4 -.-> K4_1("Şifre")
    K4 -.-> K4_2("Şifreleme")
```

---

## 1. Bilgisayar güvenliği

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

## 2. Güvenlik duvarı

![Güvenlik duvarı](../../assets/lessons/firewall_computing.webp)

Güvenlik duvarı veya ateş duvarı, (İngilizce: Firewall), güvenlik duvarı yazılımı, bir kural kümesi temelinde ağa gelen giden paket trafiğini kontrol eden donanım tabanlı ağ güvenliği sistemidir. Birçok farklı filtreleme özelliği ile bilgisayar ve ağın gelen ve giden paketler olmak üzere İnternet trafiğini kontrol altında tutar. IP filtreleme, port filtreleme, Web filtreleme, içerik filtreleme bunlardan birkaçıdır.

Birçok kişisel bilgisayar işletim sistemleri, internetten gelen tehditlerine karşı korumak için yazılım tabanlı güvenlik duvarları içerir. Ağlar arasında veri aktaran birçok yönlendirici güvenlik duvarı bileşenleri içerir ve, birçok güvenlik duvarı temel yönlendirme işlevlerini gerçekleştirebilir.

İnternet küresel kullanım ve bağlantı açısından oldukça yeni bir teknoloji iken, bugün güvenlik duvarı teknolojisinin ilk örneği olarak kabul edilen güvenlik duvarı yazılımı 1988'de Digital Equipment Corporation tarafından piyasaya sunulmuştur. Paket filtrelemeli güvenlik duvarı olan bu ilk güvenlik duvarı teknolojisi, bugün birinci nesil adıyla da anılır. Günümüzde daha yaygın olarak yeni nesil olarak adlandırılan güvenlik duvarları ise üçüncü nesile dahildir.

### 🔎 Güvenlik duvarının türleri

Paket filtrelemeli güvenlik duvarları (İngilizce: Packet Filters Firewall)

Durumlu denetim güvenlik duvarları (İngilizce: Stateful Inspection Firewall)

Uygulama katmanı güvenlik duvarları (İngilizce: Application Layer Firewall)

Devre düzeyli geçit yolu (İngilizce: Circuit Level Firewall)

Paket filtreleri, internet üzerindeki bilgisayarlar arasında transfer edilen paket başlıklarını inceleyerek hareket eder. Bir paket güvenlik duvarından geçtiği sırada eğer başlık bilgisi, güvenlik duvarı üzerinde daha önceden tanımlanmış olan, "güvenlik duvarı paket filtresi" ile eşleşirse, ya paket atılır ya da reddedilerek kaynağa hata mesajları gönderilir.

Bu tür paket filtreleme, paketin mevcut ağ akışının bir parçası olup olmadığına bakmaz.

Paket filtrelemeli güvenlik duvarı OSI Modeli'nin ilk 3 katmanında çalışır. Paket başlığındaki bilgilerin hepsini baz alarak filtreleme işlemi gerçekleştirilebilir.

**Maddenin ana başlıkları:** Güvenlik duvarının türleri

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Ağ güvenliği](https://tr.wikipedia.org/wiki/A%C4%9F_g%C3%BCvenli%C4%9Fi) — Ağ güvenliği, bilgisayar ağının ve ağdan erişilebilen kaynakların yetkisiz erişimini, kötüye kullanımını, değiştirilmesini veya reddedilmesini önlemek, tespit etmek ve izlemek için benimsenen politika, süreç ve…
- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [İnternet](https://tr.wikipedia.org/wiki/%C4%B0nternet) — İnternet, bilgisayar sistemlerini birbirine bağlayan elektronik iletişim ağıdır.
- [Web](https://tr.wikipedia.org/wiki/Web) — World Wide Web (Dünya Çapında Ağ; kısaca WWW veya Web), internet üzerinde yayınlanan birbirleriyle bağlantılı hiper-metin dokümanlarından oluşan bir bilgi sistemidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/G%C3%BCvenlik_duvar%C4%B1) · CC BY-SA 4.0 — Görsel: Bruno Pedrozo · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Firewall.png)*

---

## 3. Enigma makinesi

![Enigma makinesi](../../assets/lessons/enigma_machine.webp)

Enigma; II. Dünya Savaşı sırasında Nazi Almanyası tarafından gizli mesajların şifrelenmesi ve tekrar çözülmesi amacı ile kullanılan bir şifre makinesidir. Daha açık bir ifade ile Rotor makineleri ailesi ile ilişkili bir Elektro-Mekanik aygıttı ve birçok değişik türü vardı.

Enigma makinesi, ticari olarak 1920 li yılların başında kullanılmaya başlandı. Birçok ülkede Ordu ve Devlet kurumları için özel modeller üretildi. Bunların en ünlüleri II. Dünya Savaşı öncesinde ve savaş sırasında Nazi Almanyası'nda kullanılan modellerdi. Alman ordu modeli olan Wehrmacht Enigma, en çok konuşulan modeldi.

Bu makine kötü bir üne sahip oldu çünkü Müttefik şifreciler (Polonya şifre bürosu, Birleşik Krallık - Bletchley Park vb.) tarafından geniş mesajları çözümlendi. Şifre çözücülerin Müttefiklerin savaşı kazanmalarına büyük yardımları olmuştu. Bazı tarihçiler, Alman Enigma kod sisteminin deşifre olması sayesinde Avrupa'da savaşın iki yıl daha önce bittiğini ileri sürmektedirler.

Enigma şifresinin bazı zayıf yanları olmakla birlikte, aslında diğer faktörler olan operatör hataları, prosedür açıkları ve nadir olarak ele geçen kod kitapları sayesinde çözümlenebildi.

II. Dünya Savaşında Bletchley Park - Birleşik Krallık'ta üslenen Amerikalı ve İngiliz şifre çözücüler, o zamanın en yetenekli ve en değerli bilim insanı, matematikçi ve mühendis lerinden oluşmaktaydı.Bunlardan bazıları, daha sonra Bilgisayar biliminin kurucularından sayılacak Alan Mathison Turing ve dünyanın ilk dijital ve programlanabilir bilgisayarı olan Colossus'u yapan Thomas Harold Flowers'dır. Birçok Colossus bilgisayarı, II.

### 🔎 İkinci Dünya Savaşı'nda Kullanımı ve Deşifre Süreci

Enigma'nın güvenliği, sadece rotorların dönmesine değil, aynı zamanda karmaşık bir kombinasyon ağına dayanıyordu. Bir mühendislik harikası olan bu cihazda üç temel katman bulunmaktaydı:

\*\*Rotor Sistemi:\*\* Genellikle üç veya dört adet hareketli rotordan oluşan bu sistem, her tuşa basıldığında elektrik devresini değiştirerek her harf için farklı bir yol oluştururdu.

\*\*Fiş Panosu (Steckerbrett):\*\* Cihazın ön kısmında bulunan bu pano, harf çiftlerini birbirine bağlayarak olasılık sayısını devasa bir seviyeye çıkarırdı. Sadece bu pano sayesinde elde edilen teorik kombinasyon sayısı 1.5×1014 üzerindeydi.

\*\*Yansıtıcı (Reflector):\*\* Elektrik sinyalini geri gönderen bu parça, şifreleme ve deşifre işleminin aynı ayarlar ile yapılmasını sağlıyordu. Ancak bu durum, bir harfin asla kendisiyle şifrelenememesi gibi kritik bir mantıksal zayıflığa yol açmıştır.

### 🔎 Çalışma sistemi

Diğer Rotor makineleri gibi Enigma da Elektro-Mekanik bir sistemdir. Temel olarak, rotor mekanizması sayesinde olasılık üreten bir mekanizmadır. Daktilo klavyesine benzer her bir klavye tuşuna basıldığında, rotorlar döner. Belirgin olarak tüm Enigma sistemlerinde öncelikle en sağdaki rotor döner, daha sonra ona komşu olan rotorlar bir veya daha fazla adım atabilir. Rotorun dişli mekanizması her algoritma programlanmadan önce sökülür ve farklı bir konumda takılırdı. Ayrıca her mesaj çekiminden önce operatör tarafından alt bölümdeki elektrik soketlerini farklı şekilde dizerek şifrenin çözümünü daha da zorlaştırırdı. Mekanik sisteme bağlı elektrik sistemi, operatöre gösterge bölümünde hangi harfin basıldığını ışıklı olarak gösterirdi.

**Maddenin ana başlıkları:** İkinci Dünya Savaşı'nda Kullanımı ve Deşifre Süreci · Çalışma sistemi · Diğer Enigma makineleri

**Komşu kavramlar:**

- [Enigma](https://tr.wikipedia.org/wiki/Enigma) — Enigma (film, 2001), Robert Harris'in romanından uyarlanan sinema filmi
- [II. Dünya Savaşı](https://tr.wikipedia.org/wiki/II._D%C3%BCnya_Sava%C5%9F%C4%B1) — II. Dünya Savaşı, 1939'dan 1945'e kadar süren küresel savaştır.
- [Nazi Almanyası](https://tr.wikipedia.org/wiki/Nazi_Almanyas%C4%B1) — Nazi Almanyası, 1933 ile 1945 yılları arasında Adolf Hitler ve Nasyonal Sosyalist Alman İşçi Partisi'nin iktidarı altında totaliter bir diktatörlüğe dönüşen Alman devletiydi.
- [Şifre](https://tr.wikipedia.org/wiki/%C5%9Eifre) — Kriptografide, bir şifre (İngilizce: cipher veya cypher) şifreleme veya şifre çözme—bir prosedür olarak izlenebilen bir dizi iyi tanımlanmış adım gerçekleştirmek için bir algoritmadır.
- [Makine](https://tr.wikipedia.org/wiki/Makine) — Makine, bir iş yapmak için kuvvet uygulamak ve hareketi kontrol etmek için güç kullanan fiziksel bir sistemdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Enigma_makinesi) · CC BY-SA 4.0 — Görsel: Alessandro Nassiri · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Enigma_(crittografia)_-_Museo_scienza_e_tecnologia_Milano.jpg)*

---

## 4. Açık anahtarlı şifreleme

![Açık anahtarlı şifreleme](../../assets/lessons/public_key_cryptography.webp)

Açık anahtarlı şifreleme, şifre ve deşifre işlemleri için farklı anahtarların kullanıldığı bir şifreleme sistemidir. Haberleşen taraflardan her birinde birer çift anahtar bulunur. Bu anahtar çiftlerini oluşturan anahtarlardan biri gizli anahtar diğeri açık (gizli olmayan) anahtardır. Bu anahtarlardan bir tanesiyle şifreleme yapılırken diğeriyle de şifre çözme işlemi gerçekleştirilir. Bu iki anahtar çifti matematiksel olarak birbirleriyle bağlantılıdır.

Gizli anahtarın sadece bir sahibi vardır. Gizli anahtara sahip olan taraf gizli anahtar aracılığıyla, kendi açık anahtarıyla şifrelenmiş bilgilerin şifresini çözebilir, kendisine ait sayısal imzaları oluşturabilir ya da kendi kimliğini ispat edebilir (authentication).

Açık anahtar herkesin erişimine açıktır. Anahtarlar birbirlerinden farklı olsalar da, matematiksel olarak birbirleriyle ilişkilidirler. Açık anahtarla, bilgiler sadece gizli anahtarın sahibi tarafından çözülebilecek şekilde şifrelenebilir ya da gizli anahtar sahibinin dijital imzasının ve dolayısıyla kimliğinin doğruluğu kontrol edilebilir.

Açık anahtarlı şifrelemenin uygulanmasında asimetrik anahtar algoritmaları kullanıldığı için asimetrik şifreleme olarak da adlandırılır. Simetrik şifreleme algoritmalarının aksine, asimetrik şifreleme algoritmalarında güvenli bir "ilk anahtar değişimi" ihtiyacı bulunmamaktadır. Bu algoritmaların çalışma şekli anahtarların oluşturulmasını, açık anahtarla şifreleme ve gizli anahtarla deşifreleme yapılmasını kolayca gerçekleştirirken yalnızca açık anahtarı bilerek gizli anahtarın bulunmasını zor kılar. Bu zorluğu anahtarlar arasındaki matematiksel ilişki (öne çıkanları örnekleri çarpanlara ayırma ve ayrık logaritma) sağlar.

### 🔎 Yapısı

Eğer bir anahtar mesajı şifrelemede kullanılmış ise, o takdirde şifreyi çözmek için sadece o çiftin diğer anahtarı kullanılabilir. Her ne kadar, açık ve gizli anahtar çiftleri matematiksel olarak birbirlerine bağlı olsalar da, bir anahtardan diğerinin elde edilmesi pratikte mümkün değildir. Bir başka deyişle, bir kişi açık anahtarı bilse de, gizli anahtar kopyalanmaktan ya da değiştirilmekten korunmuş durumdadır. Bu sebeple açık anahtarınızı rahatça herkesin kullanımına sunabilirsiniz, ancak gizli anahtarınızın gizli kalması çok önemlidir. Açık anahtar, gizli anahtar ile imzalanmış mesajın doğrulanmasında veya sadece gizli anahtarın şifresini çözebileceği şekilde mesajı şifrelemede kullanılır. Eğer birisi size şifreli mesaj yollamak istiyorsa, sizin açık anahtarınızı kullanarak şifreler ve siz, anahtar çiftinin gizli anahtara sahip olan tek kişisi olarak mesajı deşifre edersiniz.

### 🔎 Uygulama alanları

Güvenli bir iletişim kanalına sahip olmayan iki tarafın kullanacakları bir anahtarı güvenli olarak belirlenmesi (Diffie-Hellman, ElGamal) ya da var olan bir simetrik anahtarın güvenli olarak değiş tokuş edilmesi

Sayısal imzalar (RSA, DSA, Merkle) aracılığıyla kimlik doğrulama (authentication) ve bilgi bütünlüğünün korunması (integrity)

Bilginin şifrelenmesi (örneğin bankacılık sistemlerinde)

**Maddenin ana başlıkları:** Yapısı · Uygulama alanları · Avantajları · Dezavantajları · Örnekler

**Komşu kavramlar:**

- [Şifre](https://tr.wikipedia.org/wiki/%C5%9Eifre) — Kriptografide, bir şifre (İngilizce: cipher veya cypher) şifreleme veya şifre çözme—bir prosedür olarak izlenebilen bir dizi iyi tanımlanmış adım gerçekleştirmek için bir algoritmadır.
- [Şifreleme](https://tr.wikipedia.org/wiki/%C5%9Eifreleme) — Şifreleme, kriptografide bilgiyi kodlama işlemidir.
- [Deşifre](https://tr.wikipedia.org/wiki/De%C5%9Fifre) — Deşifre, kriptoloji biliminde şifre işleminin geriye alınarak asıl veriye tekrar ulaşılması işlemi.
- [Dijital imza](https://tr.wikipedia.org/wiki/Dijital_imza) — Dijital imza dijital mesajların veya belgelerin gerçekliğini doğrulamak için imza ve matematiksel bir şemadır.
- [Çarpanlara ayırma](https://tr.wikipedia.org/wiki/%C3%87arpanlara_ay%C4%B1rma) — Çarpanlara ayırma, bir polinomun, tam sayının ya da matrisin kendisini oluşturan bileşenlerin çarpımı şeklinde yazılmasıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/A%C3%A7%C4%B1k_anahtarl%C4%B1_%C5%9Fifreleme) · CC BY-SA 4.0 — Görsel: Chggr · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Public_Key_Cryptography_-_Confodentiality.png)*

---

## 📝 Çalışma Soruları

1. **Bilgisayar güvenliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Bilgisayar güvenliği** maddesinin «Temel ilkeler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Bilgisayar güvenliği** ile **Kimlik doğrulama** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Güvenlik duvarı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Güvenlik duvarı** maddesinin «Güvenlik duvarının türleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Güvenlik duvarı** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Enigma makinesi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Enigma makinesi** maddesinin «İkinci Dünya Savaşı'nda Kullanımı ve Deşifre Süreci» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Enigma makinesi** ile **Enigma** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Açık anahtarlı şifreleme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Açık anahtarlı şifreleme** maddesinin «Yapısı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Açık anahtarlı şifreleme** ile **Şifre** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Bilgisayar güvenliği**, **Güvenlik duvarı**, **Enigma makinesi**, **Açık anahtarlı şifreleme** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Siber Güvenlik Mühendisliği Terminolojisi ve Akademik Hazırlık](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Siber Güvenliğin Temel Aksiyomları, Sayılar Kuramı ve Kriptografi İlkeleri](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Ağ Güvenliği, Sistem Savunması ve Uygulamalı Kriptografi](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İleri Siber Güvenlik Uzmanlığı, Sıfır Güven ve Savunma Mimarisi Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Post-Kuantum Kriptografi (PQC), Sıfır Güven Mimarisi (Zero Trust) ve Çekirdek Güvenliği (eBPF)](04_Arastirma_ve_Bitirme/arastirma_post_kuantum_kriptografi_ve_sifir_guven.md)
- [Lisansüstü ve Akademik Kariyer — Lisansüstü Siber Güvenlik Literatürü ve Bilimsel Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Siber Güvenlikte Endüstriyel Standartlar ve Küresel Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
