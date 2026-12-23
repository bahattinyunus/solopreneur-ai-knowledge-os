[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Cisco CCNA / CCNP — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Yönlendirici** | Router (computing) | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Ağ anahtarı** | Network switch | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 2.628 |
| 3 | **OSI modeli** | OSI model | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 3.935 |
| 4 | **Ethernet** | Ethernet | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 34.385 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Cisco CCNA / CCNP"])
    B --> K1["Yönlendirici"]
    K1 -.-> K1_1("İngilizce")
    K1 -.-> K1_2("Bilgisayar ağı")
    B --> K2["Ağ anahtarı"]
    K2 -.-> K2_1("İngilizce")
    B --> K3["OSI modeli"]
    K3 -.-> K3_1("International Organization for Standardization")
    K3 -.-> K3_2("IBM")
    B --> K4["Ethernet"]
    K4 -.-> K4_1("Yazılım")
    K4 -.-> K4_2("Yerel alan ağı")
```

---

## 1. Yönlendirici

![Yönlendirici](../../assets/lessons/router_computing.webp)

Yönlendirici (İngilizce: router), aynı ağ iletişim kurallarını kullanan iki bilgisayar ağı arasında veri çerçevelerinin iletimini sağlayan ağ donanımıdır. Yönlendirme için OSI yedi katman modelinin üçüncüsü olan ağ katmanı kullanılır. Genellikle bu iş için özel üretilmiş donanımlar varsa da birden çok arayüzü olan bilgisayarlar da yazılım desteğiyle yöneltici olarak çalışabilirler.

Bir yöneltici iki veya daha fazla ağ arasındaki kesişme noktasıdır ve parçası olduğu her ağ için bir arayüz taşır. Her iki ağın da parçası olduğu için veri paketlerinin ağlar arasında yollarını bulmaları görevini üstlenir. Yöneltme işlemi bir veri paketinin bir istasyondan diğerine yolunun belirlenmesidir. Yolun seçimi için yöneltici yöneltme iletişim kurallarını (İngilizce: routing protocol) kullanarak diğer yönelticilerle bağlantı kurar ve gelen bilgileri yöneltme tablosuna ekler. Gerektiğinde elle de oluşturulabilen yöneltme tablosu bilinen hedeflere giden yolları içerir. Eğer gelen bir veri paketinin hedefi yöneltme tablosu ile belirlenemiyorsa ve bu durum için standart bir ağ geçidi tanımlanmamışsa, yöneltme işlemi başarısızlıkla sonuçlanmış olur. Aksi takdirde paket hedefe ya da hedefin bağlı olduğu varsayılan yönelticiye gönderilir.

Her ne kadar IP iletişim kuralı günümüzde en çok bilinen yöneltilebilir iletişim kuralıysa da AppleTalk, IPX SNA, XNS ve DECnet gibi başka iletişim kurallarının da yöneltilebilir özelliği olduğunu unutmamak gerekir. Yöneltilebilir iletişim kuralı (İngilizce: routable protocol) ve yöneltme iletişim kuralı (İngilizce: routing protocol) birbirleriyle karıştırılmaması gereken farklı kavramlardır.

### 🔎 Çalışma Şekli

Bir yöneltici iki veya daha fazla ağ arasındaki kesişme noktasıdır ve parçası olduğu her ağ için bir arayüz taşır. Her iki ağın da parçası olduğu için veri paketlerinin ağlar arasında yollarını bulmaları görevini üstlenir. Yöneltme işlemi bir veri paketinin bir istasyondan diğerine yolunun belirlenmesidir. Yolun seçimi için yöneltici yöneltme iletişim kurallarını (İngilizce: routing protocol) kullanarak diğer yönelticilerle bağlantı kurar ve gelen bilgileri yöneltme tablosuna ekler. Gerektiğinde elle de oluşturulabilen yöneltme tablosu bilinen hedeflere giden yolları içerir. Eğer gelen bir veri paketinin hedefi yöneltme tablosu ile belirlenemiyorsa ve bu durum için standart bir ağ geçidi tanımlanmamışsa, yöneltme işlemi başarısızlıkla sonuçlanmış olur. Aksi takdirde paket hedefe ya da hedefin bağlı olduğu varsayılan yönelticiye gönderilir.

### 🔎 Farklılıkları

Yönelticiler ortamdan bağımsız ama ağ iletişim kurallarına bağımlı çalışırlar. Köprü ya da dağıtıcıda durum tam tersidir. Mesela üzerinde bir modem, bir WLAN arayüzü ve bir ethernet kartı olan bir yöneltici bu farklı ortamlarda çalışan ağların bir parçası olabilir. Ama işlevini gerçekleştirebilmesi için ortamların aynı ağ iletişim kurallarını (Ör.: IP) kullanıyor olmaları gerekir. Bu durum yönelticinin birden fazla iletişim kuralını tanımasına engel değildir.

Her ne kadar günlük yaşamda ve bazı işletim sistemlerinde ağ geçidi ve yöneltici aynı anlamda kullanılıyorsa da, ağ geçidi OSI yedi katman modelinin dördüncü ve yukarısındaki katmanlarında uygulama bulur. Ağ geçidi farklı ağ iletişim kuralı (TCP/IP ve SNA gibi) kullanan iki ağı birbirine bağlamakta kullanılabilir.

Yönlendiriciler işletimler içinde, işletimle internet arasında ve internet servis sağlayıcıları arasında bağlantı sağlar.

**Maddenin ana başlıkları:** Çalışma Şekli · Farklılıkları

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Bilgisayar ağı](https://tr.wikipedia.org/wiki/Bilgisayar_a%C4%9F%C4%B1) — Bilgisayar ağı, küçük bir alan içerisindeki veya uzak mesafelerdeki bilgisayarların ve/veya iletişim cihazını iletişim hatları aracılığıyla birbirine bağlandığı, dolayısıyla bilgi ve sistem kaynaklarının farklı…
- [Ağ donanımı](https://tr.wikipedia.org/wiki/A%C4%9F_donan%C4%B1m%C4%B1) — Ağ donanımı, bir bilgisayar ağındaki aygıtlar arasında iletişim ve etkileşim için gerekli olan elektronik aygıtlardır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Y%C3%B6nlendirici) · CC BY-SA 4.0 — Görsel: The original uploader was Redfox hq at Romanian Wikipedia. · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ASR9006.jpg)*

---

## 2. Ağ anahtarı

![Ağ anahtarı](../../assets/lessons/network_switch.webp)

Dağıtıcı (İngilizce: switch), bilgisayarların ve diğer ağ öğelerinin birbirlerine bağlanmasına olanak veren ağ donanımlarından biridir. OSI yedi katman modelinin 2. katmanında ve yeni dağıtıcılar IP routing yapabildiği için 3. katmanda da çalışır.

Dağıtıcının her bir kapısı diğerlerinden bağımsız veri alış-verişinde bulunabilir. Bir veri paketi (veri çerçevesi) kapılardan birine ulaştığında dağıtıcı gönderenin MAC adresini ve gönderilen kapıyı adres tablosuna kaydeder. MAC adres tablosundaki mevcut kayıtlar incelenerek hedef MAC adresinin bağlı olduğu kapıyı tespit etmeye çalışır. Eğer herhangi bir kayıt bulunamazsa, veri paketi gelen kapı hariç bütün kapılara gönderilir. Eğer MAC adresi biliniyorsa, bu durumda veri paketi sadece hedef kapıya gönderilir. Eğer gönderenin ve alıcının MAC adresleri aynıysa paket silinir.

Çalışma şekli itibarıyla ağ köprüsü ve ağ göbeğine (İngilizce: hub) benzerliğinden dolayı saydam köprü, çok kapılı köprü ya da akıllı hub olarak da adlandırıldığı olur. Saydamlığı dağıtıcının kullanıcı için fark edilemez olmasından, yani gelen paketlerin dağıtıcıdan geçtiğinin anlaşılamamasından kaynaklanmaktadır. Bu da dağıtıcıların yönetimini zorlaştıran durumlardan biridir. Bu zorluğu özellikle ağ yöneticileri için ortadan kaldırmak için belli bir kapıdan geçen veri trafiğini dışardaki bir hedefe yansıtan kapı ikizleme (İngilizce: port mirroring) yöntemi geliştirilmiştir. SMON iletişim kuralları RFC 2613 ile tanımlanmış ve standardlaşmıştır.

Dağıtıcı yıldız topolojisine sahip yerel ağlar oluşturmanın yanında, paket anahtarlamalı farklı ağları birbirine bağlamakta da kullanılabilirler.

### 🔎 Çalışma Şekli

Dağıtıcının her bir kapısı diğerlerinden bağımsız veri alış-verişinde bulunabilir. Bir veri paketi (veri çerçevesi) kapılardan birine ulaştığında dağıtıcı gönderenin MAC adresini ve gönderilen kapıyı adres tablosuna kaydeder. MAC adres tablosundaki mevcut kayıtlar incelenerek hedef MAC adresinin bağlı olduğu kapıyı tespit etmeye çalışır. Eğer herhangi bir kayıt bulunamazsa, veri paketi gelen kapı hariç bütün kapılara gönderilir. Eğer MAC adresi biliniyorsa, bu durumda veri paketi sadece hedef kapıya gönderilir. Eğer gönderenin ve alıcının MAC adresleri aynıysa paket silinir.

Çalışma şekli itibarıyla ağ köprüsü ve ağ göbeğine (İngilizce: hub) benzerliğinden dolayı saydam köprü, çok kapılı köprü ya da akıllı hub olarak da adlandırıldığı olur. Saydamlığı dağıtıcının kullanıcı için fark edilemez olmasından, yani gelen paketlerin dağıtıcıdan geçtiğinin anlaşılamamasından kaynaklanmaktadır.

### 🔎 Kullanımı

Dağıtıcı yıldız topolojisine sahip yerel ağlar oluşturmanın yanında, paket anahtarlamalı farklı ağları birbirine bağlamakta da kullanılabilirler. Yıldız topolojisine sahip çok sayıda ağın birbirine bağlandığı topolojiye ağaç topolojisi denir. İki dağıtıcı arasındaki bağlantıyı sağlamak için genelde üstbağ kapısı (İngilizce: uplink port) kullanılır. Switchlerin konfigürasyonu için CLI(command line interface) arayüzü veya http arayüzü kullanılabilir. CLI arayüzü http arayüzüne göre daha profesyonelce ve daha fazla opsiyonu içinde barındırır.

Kullanım alanlarına bakıldığında ise, switchler VLAN(virtual Local Area Network) uygulamaları yapılabilir, ayrıca SPB(shortest path bridging), STP(Spanning tree protocol)protokolünü de içinde barındırır.

Bir dağıtıcının kullanabileceği dört çeşit iletme yöntemi vardır:

**Maddenin ana başlıkları:** Çalışma Şekli · Kullanımı · Ayrıca Gözat

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/A%C4%9F_anahtar%C4%B1) · CC BY-SA 4.0 — Görsel: Simon A. Eugster · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Netgear_Gigabit_Switch_5-port.jpg)*

---

## 3. OSI modeli

![OSI modeli](../../assets/lessons/osi_model.webp)

Open Systems Interconnection (OSI) modeli ISO (International Organization for Standardization) tarafından geliştirilmiştir. Bu modelle, ağ farkındalığına sahip cihazlarda çalışan uygulamaların birbirleriyle nasıl iletişim kuracakları tanımlanır.

İlk OSI standartları 1970'lerin sonlarında ve 1980'lerin başlarında ISO'nun TC 97 (Technical Committee 97), Enformasyon İşlemesi tarafından ortaya çıkartılmıştır. ISO, son OSI standardını 1984'te çıkartmıştır. Bu model kısa sürede kabul görerek yaygınlaşmış ve ağ işlemleri için bir kılavuz olmuştur.

OSI modeli öncesinde, işletmelerce kullanılan ticari ağların çoğunluğu belirli bir işletme tarafından belirli standartlara oturtulmamış teknolojiyle oluşturulmaktaydı. Örneğin IBM'in SNA ile DEC'in DECnet'i gibi. Bu ağların özellikleri, çoğunlukla yalnızca o üreticinin donanımının kullanılmasına izin verecek (ya da en azından başka ürünlerin bağlanmasını zorlaştıracak) biçimde tanımlanmıştı. Onlardan ayrı olarak OSI, çeşitli üreticilerin ürünlerinin bağlanabileceği bir ağ için, bir sektör etkinliği olarak ortaya çıkmıştır.

OSI Modeli herhangi bir donanım ya da bilgisayar ağı tipine göre değişiklik göstermemektedir. OSI'nin amacı ağ mimarilerinin ve protokollerinin bir ağ ürünü bileşeni gibi kullanılmasını sağlamaktır.

ISO standartlarının ağ üzerindeki iletişimi sağlarken karmaşık bir yol izlediği bir gerçektir. ISO standardı yedi katmana (alt göreve) ayrılmıştır. OSI modeli olarak bilinen bu yedi katman sağ tarafta gösterilmiştir.

Daha fazla kaynak erişimi için aşağıdan yukarıya doğru İngilizce karşılıkları: Physical Layer, Data Link Layer, Network Layer, Transport Layer, Session Layer, Presentation Layer, Application Layer

### 🔎 OSI Katmanlarının Açıklaması

X.200 önerisi 1 numaraları katman en alt katman olacak şekilde 1'den 7'ye numalandırılmış yedi adet katmandan oluşur.

Fiziksel katmanın başlıca özellikleri şunlardır:

Fiziksel Katman, ağ arabirimi denetleyicisi, Ethernet hub'ı veya ağ anahtarı gibi bir aygıt ile fiziksel iletim ortamı arasında yapılandırılmamış ham verilerin iletilmesinden ve alınmasından sorumludur. Dijital bitleri elektrik, radyo veya optik sinyallere dönüştürür. Katman özellikleri, voltaj seviyeleri, voltaj değişikliklerinin zamanlaması, fiziksel veri hızları, maksimum iletim mesafeleri, modülasyon şeması, kanal erişim yöntemi ve fiziksel konektörler gibi özellikleri tanımlar. Bu, kablosuz cihazlar için pimlerin düzenini, voltajları, hat empedansı, kablo özelliklerini, sinyal zamanlamasını ve frekansını içerir.

### 🔎 TCP/IP ile OSI arasındaki Farklar

TCP/IP haberleşme görevini karmaşık bir iş olarak niteleyerek daha basit alt görevlere böler. Her bir alt görev diğer alt görevler için belirli servisler sunar ve diğer alt görevin servislerini kullanır. OSI modeli de aynı kavramı kullanır, ancak OSI modelinde her bir katmandaki protokollerin özellikleri ve birbiri ile ilişkileri kesin bir dille tanımlanmıştır. Bu özellik OSI modeli ile çalışmayı daha verimli kılar.

OSI modelinde katmanların görevlerinin kesin bir şekilde belirlenmiş olması yeni bir protokol geliştirmeyi kimi zaman güçleştirebilir.

TCP/IP ise böyle bir kısıtlama getirmediğinden, gerektiğinde yeni bir protokol mevcut katmanlar arasına rahatlıkla yerleştirilebilir.

OSI modelinde gerekmeyen bir katmanın kullanılmaması gibi esnek bir yapıya izin verilmemektedir. TCP/IP ise katı kurallarla tanımlı olmadığından gereksinim duyulmayan katmanların kullanılmamasına izin verir.

**Maddenin ana başlıkları:** OSI Katmanlarının Açıklaması · TCP/IP ile OSI arasındaki Farklar

**Komşu kavramlar:**

- [International Organization for Standardization](https://tr.wikipedia.org/wiki/International_Organization_for_Standardization) — Uluslararası Standardizasyon Örgütü (İngilizce: International Organization for Standardization; ISO), Uluslararası Elektroteknik Komisyonu'nun çalışma sahasına giren elektrik ve elektronik mühendisliği konuları…
- [IBM](https://tr.wikipedia.org/wiki/IBM) — IBM (International Business Machines; Uluslararası İş Makineleri), merkezi Armonk, New York, ABD'de olan, dünyanın en büyük bilişim teknolojisi şirketlerinden biridir.
- [Bilgisayar ağı](https://tr.wikipedia.org/wiki/Bilgisayar_a%C4%9F%C4%B1) — Bilgisayar ağı, küçük bir alan içerisindeki veya uzak mesafelerdeki bilgisayarların ve/veya iletişim cihazını iletişim hatları aracılığıyla birbirine bağlandığı, dolayısıyla bilgi ve sistem kaynaklarının farklı…
- [Protokol](https://tr.wikipedia.org/wiki/Protokol) — Protokol bir olayı, gerçeği veya anlaşmayı kaydeden bir belge.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/OSI_modeli) · CC BY-SA 4.0 — Görsel: Runtux · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:OSI-model-Communication.svg)*

---

## 4. Ethernet

![Ethernet](../../assets/lessons/ethernet.webp)

Ethernet, kablolu veri ağları için yazılım (protokoller, vb.) ve donanım (kablolar, dağıtıcılar, ağ kartları, vb.) belirleyen, başlangıçta yerel alan ağları (LAN'lar) için tasarlanmış olan ve bu nedenle LAN teknolojisi olarak da adlandırılan bir teknolojidir. Bir yerel alan ağına (LAN) bağlı cihazlar (bilgisayarlar, yazıcılar, vb.) arasında veriyorum şeklinde veri alışverişini mümkün kılar.

Kavram,"ether" kelimesinden türetilmiştir. OSI ağ modelinin fiziksel katmanı için veri bağlantısı katmanı/ ortam erişim kontrolü (İngilizce: Media access control) üzerinden kablosuz ağ (İngilizce: Wireless local areal network) yoluyla bir dizi kablolama ve sinyalleşme düzeni ve ortak bir adresleme şekli tanımlar.

Ethernet IEEE 802.3 olarak standartlaştırılmıştır. Uç sistemleri ağa bağlamakta kullanılan bükülü tel çifti ve düzenek kurulumunda kullanılan fiberoptik kablolama yöntemlerinin birleşimi kullanılan en yaygın kablolu yerel ağ teknolojisidir. Token Ring, FDDI ve ARCNET gibi diğer muadil ağ teknolojilerinin yerini büyük ölçüde alarak 1980'li yıllardan itibaren kullanılmaktadır.

### 🔎 Tarihçe

Ethernet ilk olarak 1973-1975 yılları arasında Xerox PARC tarafından geliştirildi. 1975 yılında Xerox Robert Metcalfe, David Boggs, Chuck Thacker ve Butler Lampson adına bir patent başvurusunda bulundu (ABD patent 4.063.220: Multipoint data communication system (with collision detection)). 1976'da, sistemin PARC'da kullanıma girmesinin ardından Metcalfe ve Boggs taslak bir metin yayımladılar.

Bu metinde tanımlanan deneysel Ethernet 3 Mbit/s hızındaydı ve 8-bit kaynak ve hedef adresi alanlarını içermekteydi, yani ilk Ethernet adresleri bugün kullanılan MAC adresleri değildi.

Metcalfe 1979 yılında Xerox'tan ayrılarak kişisel bilgisayarların ve yerel alan ağlarının kullanımını yaygınlaştırmak amacıyla 3Com'un kurucu ortağı oldu. DEC, Intel ve Xerox 'u etherneti "Digital/Intel/Xerox" 'tan gelen DIX standardı olarak teşvik etmek için birlikte çalışmaya ikna etti.

### 🔎 Standartlaştırma

Teknik kabiliyetlerine rağmen Ethernet'in başarısı hızlı standartlaştırılmasına bağlıydı. Bunun için Uluslararası Elektrik ve Elektronik Mühendisleri Enstitüsü (İngilizce: Institute of Electrical and Electronics Engineers (IEEE)), Avrupa Bilgisayar Üreticileri Birliği(İngilizce: European Computer Manufacturers Association (ECMA)), Uluslararası Elektroteknik Komisyonu (İngilizce: International Electrotechnical Commission (IEC)) ve Uluslararası Standartlaştırma Kurumu (İngilizce: International Organization for Standardization (ISO)) içinde koordineli çalışmalar yürütülmesi gerekliydi.

Şubat 1980'de IEEE Yerel Ağların (LAN) standartlaştırılması için IEEE 802 adında bir proje başlattı.

DEC'ten Gary Robinson, Intel'den Phil Arst ve Xerox'tan Bob Printis "Blue Book" olarak bilinen LAN spesifikasyonu olmaya aday ilk CSMA/CD spesifikasyonunu yayınladı.

**Maddenin ana başlıkları:** Tarihçe · Standartlaştırma · Genel tanım · Birden fazla istemciyi destekleme · Autonegotiation ve çift yönlülük uygunsuzluğu · Donanım Katmanı · Ethernet çerçevesi tipleri ve  EtherType alanı · Ethernet türleri

**Komşu kavramlar:**

- [Yazılım](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m) — Yazılım, değişik ve çeşitli görevler yapma amaçlı tasarlanmış elektronik aygıtların birbirleriyle haberleşebilmesini ve uyumunu sağlayarak görevlerini ya da kullanılabilirliklerini geliştirmeye yarayan makine…
- [Yerel alan ağı](https://tr.wikipedia.org/wiki/Yerel_alan_a%C4%9F%C4%B1) — Yerel alan ağı (İngilizcesi: local area network), ev, okul, laboratuvar, iş binaları gibi sınırlı coğrafi alanda bilgisayarları ve araçları birbirine bağlayan bir bilgisayar ağıdır.
- [Fiziksel katman](https://tr.wikipedia.org/wiki/Fiziksel_katman) — Fiziki katman, donanım katmanı veya 1. katman, verinin kablo üzerinde alacağı fiziksel yapıyı tanımlar.
- [Veri bağlantısı katmanı](https://tr.wikipedia.org/wiki/Veri_ba%C4%9Flant%C4%B1s%C4%B1_katman%C4%B1) — Veri bağlantısı katmanı veya 2. katman: (İngilizce: Data Link Layer) OSI modelinde donanım katmanına erişmek ve kullanmak ile ilgili kuralları belirler.
- [Ortam erişim kontrolü](https://tr.wikipedia.org/wiki/Ortam_eri%C5%9Fim_kontrol%C3%BC) — Ortam erişim kontrolü (İngilizce: Media access control, MAC), bilgisayar ağlarıyla ilgili bir terimdir ve hangi ağ öğesinin hangi zaman aralığında ağ ortamına (Örn.: kabloya) veri aktarabileceğini belirleyen bir alt…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ethernet) · CC BY-SA 4.0 — Görsel: Wikideas1 · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ethernet_connector.webp)*

---

## 📝 Çalışma Soruları

1. **Yönlendirici** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Yönlendirici** maddesinin «Çalışma Şekli» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Yönlendirici** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Ağ anahtarı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Ağ anahtarı** maddesinin «Çalışma Şekli» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Ağ anahtarı** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **OSI modeli** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **OSI modeli** maddesinin «OSI Katmanlarının Açıklaması» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **OSI modeli** ile **International Organization for Standardization** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Ethernet** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Ethernet** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Ethernet** ile **Yazılım** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Yönlendirici**, **Ağ anahtarı**, **OSI modeli**, **Ethernet** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Cisco CCNA / CCNP Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Cisco CCNA / CCNP: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Cisco CCNA / CCNP: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Cisco CCNA / CCNP: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Cisco CCNA / CCNP: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Cisco CCNA / CCNP: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Cisco CCNA / CCNP: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
