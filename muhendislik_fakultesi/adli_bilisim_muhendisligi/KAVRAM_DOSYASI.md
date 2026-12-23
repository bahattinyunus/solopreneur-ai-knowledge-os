[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Adli Bilişim Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Adli bilişim** | Digital forensics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 30.066 |
| 2 | **Sabit disk sürücüsü** | Hard disk drive | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Forensic disk controller** | Forensic disk controller | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Hex editörü** | Hex editor | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Adli Bilişim Mühendisliği"])
    B --> K1["Adli bilişim"]
    K1 -.-> K1_1("Bilişim")
    K1 -.-> K1_2("Elektromanyetik")
    B --> K2["Sabit disk sürücüsü"]
    K2 -.-> K2_1("Veri")
    K2 -.-> K2_2("Veri depolanması")
    B --> K3["Forensic disk controller"]
    K3 -.-> K3_1("Hard disk controller")
    K3 -.-> K3_2("Dongle")
    B --> K4["Hex editörü"]
    K4 -.-> K4_1("Bilgisayar dosyası")
    K4 -.-> K4_2("Bilgisayar programı")
```

---

## 1. Adli bilişim

![Adli bilişim](../../assets/lessons/digital_forensics.webp)

Adli bilişim, elektromanyetik ve elektrooptik ortamlarda muhafaza edilen veya bu ortamlarca iletilen ses, görüntü, veri, bilgi veya bunların birleşiminden oluşan her türlü bilişim nesnesinin, mahkemede sayısal delil niteliği taşıyacak şekilde tanımlanması, elde edilmesi, saklanması, incelenmesi ve mahkemeye sunulması çalışmaları bütünüdür.

Maddi gerçeğe uygun bir delil elde edilebilmesi için, olay yerinden toplanan materyallerin incelemesini yapacak her türlü cihaz ve konusunda uzman personelin bulunduğu bir laboratuvar ortamına gerek duyulmaktadır. Her türlü ihtimale karşı; inceleme yazılımları, birçok dönüştürücü cihaz ve tamir bakım setleri gibi araç gereçlerin her an hazır tutulması gerekmektedir. İnceleme için laboratuvarlardaki en önemli gereksinimlerden birisi de adli bilişim için özel olarak kullanıma sunulmak üzere tasarlanmış programlardır.

İşletim sisteminin kendi tuttuğu kayıtlar da incelenir. Windows'un Prefetcher bileşeninin.pf uzantılı dosyaları, bir programın bilgisayarda çalıştırıldığını gösterebilir.

Bu yöntem, birden çok sabit diskte kayıtlı veriyi ilişkilendirmek amacıyla kullanılmaktadır. Kullanım alanının sosyal ağları da kapsayacak biçimde genişletilmesine ilişkin çalışmalar sürmektedir.

Mobil cihaz analizi, bir mobil cihazdan dijital delil veya verilerin geri kazanılmasına ilişkin adli bilişimin bir alt koludur. Bir mobil cihazın dahili bir iletişim sistemine (örn., GSM) ve genellikle tescilli depolama mekanizmalarına sahip olması Bilgisayar Adli analizinden ayırır. Soruşturmalar genellikle silinen verilerin derinlemesine kurtarılmasından ziyade çağrı verileri ve iletişim (SMS / E-posta) gibi basit verilere odaklanır.

### 🔎 Delil incelemesi

Maddi gerçeğe uygun bir delil elde edilebilmesi için, olay yerinden toplanan materyallerin incelemesini yapacak her türlü cihaz ve konusunda uzman personelin bulunduğu bir laboratuvar ortamına gerek duyulmaktadır. Her türlü ihtimale karşı; inceleme yazılımları, birçok dönüştürücü cihaz ve tamir bakım setleri gibi araç gereçlerin her an hazır tutulması gerekmektedir. İnceleme için laboratuvarlardaki en önemli gereksinimlerden birisi de adli bilişim için özel olarak kullanıma sunulmak üzere tasarlanmış programlardır.

İşletim sisteminin kendi tuttuğu kayıtlar da incelenir. Windows'un Prefetcher bileşeninin.pf uzantılı dosyaları, bir programın bilgisayarda çalıştırıldığını gösterebilir.

Bu yöntem, birden çok sabit diskte kayıtlı veriyi ilişkilendirmek amacıyla kullanılmaktadır. Kullanım alanının sosyal ağları da kapsayacak biçimde genişletilmesine ilişkin çalışmalar sürmektedir.

**Maddenin ana başlıkları:** Delil incelemesi

**Komşu kavramlar:**

- [Bilişim](https://tr.wikipedia.org/wiki/Bili%C5%9Fim) — Bilişim, bilişim bilimi ya da bilgisayar bilimi, bilgi ve hesaplamanın kuramsal temellerini ve bunların bilgisayar sistemlerinde uygulanabilmeleri sağlayan pratik teknikleri araştıran bir yapısal bilim dalıdır.
- [Elektromanyetik](https://tr.wikipedia.org/wiki/Elektromanyetik) — Elektromanyetizma, elektrikle yüklü parçacıklar arasındaki etkileşime neden olan fiziksel kuvvet'tir.
- [Ses](https://tr.wikipedia.org/wiki/Ses) — Ses, canlıların işitme organları tarafından algılanabilen periyodik basınç değişimleridir.
- [Görüntü](https://tr.wikipedia.org/wiki/G%C3%B6r%C3%BCnt%C3%BC) — Görüntü veya imge, bir şeyin görsel temsilidir.
- [Veri](https://tr.wikipedia.org/wiki/Veri) — Veri (İng. ve Lat. datum; ç. data), ham (işlenmemiş) gerçek enformasyon parçacığına verilen addır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Adli_bili%C5%9Fim) · CC BY-SA 4.0 — Görsel: Privateinvestigatorgreensboro · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Deleted_data_recovery.jpg)*

---

## 2. Sabit disk sürücüsü

![Sabit disk sürücüsü](../../assets/lessons/hard_disk_drive.webp)

Sabit disk sürücüsü ya da hard disk kısaca HDD veri depolanması amacı ile kullanılan manyetik kayıt ortamı. Sabit disklerin en yoğun kullanım yeri bilgisayarlardır. Ses, görüntü, yazılımlar, veritabanları gibi büyük miktarlarda bilgi, gerektiğinde kullanılmak üzere sabit disklerde saklanır. Günümüzde sabit diskler veri aktarımında son derece hızlanmış olsalar da elektromekanik yapıda olduklarından, benzer şekilde kullanılan veri depolama ortamı SSD'lere göre yavaştırlar. Bilgisayarlarda yardımcı ve kalıcı bellek olarak kullanılırlar. Bir bilgisayar yazılımı işletilmeye başladığında, yazılımın çalışması için gerekli olan bilgiler sabit diskten okunarak çok daha hızlı olan RAM belleğe aktarılır. Gereksinim duyulan kısım RAM'a sığmayacak kadar büyükse, bilgisayar sabit diskin bir bölümünü RAM bellek gibi kullanır.

Bilgisayar sabit diskleri genellikle bilgisayarların içinde sabitlenmiş durumda bulunurlar, bilgisayarlara USB ile dışarıdan bağlanabilen taşınabilir olanları da vardır.

Sabit diskler dünya çapında resmî olarak inç birimiyle ölçülür (1 inç = 25,4 mm). Sabit diskler yaygın olarak 1,8 inç (46 mm), 2,5 inç (64 mm), 3,5 inç (89 mm) ve 5,25 inç (133 mm) boyutlarında mevcuttur.

### 🔎 Yapı

Sabit disklerde veri yazımı; metal, cam veya plastikten yapılmış, yüzeyi demir oksit ya da başka manyetik özellikteki malzeme ile kaplı diskler üzerine yapılır. Bu kayıt ortamlarında veriler mıknatıslanma yolu ile kaydedildiğinden istenerek silinene kadar sabit kalırlar, elektrik kesintileri gibi durumlarda bilgisayar bellek yongalarındaki gibi kaybolmazlar, bu nedenle "sabit" olarak adlandırılmışlardır. Bir sabit diskte çoğunlukla metal olan bir veya birden fazla sayıda kayıt diski bulunur. Metal diskler 3600, 4200, 5400, 5900, 7200, 10000, 15000 RPM (devir/dakika) gibi hızlarla dönerken disk yüzeyleri üzerinde gezinen kafa veya kafalar okuma-yazma işlemlerini yaparlar.

### 🔎 Tarihçe

Sabit disklerden önce yerlerine kullanılan veri depolama birimleri manyetik şeritler ve "manyetik davul" olarak adlandırılan birimlerdi. 1950 yılında yapılmış olan ilk ticari örnek ERA 110 manyetik davul, 1 megabit (1 bit=1/8 bayt) veri saklayabilmekte ve bir sözcüğü 5000 saniyede okuyabilmekteydi.

1956 - IBM firması 50 adet 61 cm çapında diskten oluşan 5 MB'lık 305 RAMAC'ı üretti.

1973 - IBM 3340 Winchester markalı 30 MB'lık ünlü sabit diski üretti, bazı ülkelerde sabit disk hala bu şekilde adlandırılmaktadır.

1980 - Seagate firması günümüzdeki 5,25 inç (133 mm)'lik CD sürücülerinin iki katı yükseklikteki 5 MB'lık ST 506 modelini üretti.

1983 - IBM'in ürettiği PC/XT bilgisayarları ile birlikte sabit disk birçok kişisel bilgisayar için temel donanım haline geldi.

1985 - Günümüzdeki 5,25 inç (133 mm)'lik CD sürücülerinin büyüklüğünde (1,6 inç (41 mm) yükseklikte) sabit diskler üretildi.

**Maddenin ana başlıkları:** Yapı · Tarihçe · Özellikler · Aktarma Süresi ve Aktarma Hızı (seek time) · Dosya Atama Tablosu · Gelişmeler · Sorunlar

**Komşu kavramlar:**

- [Veri](https://tr.wikipedia.org/wiki/Veri) — Veri (İng. ve Lat. datum; ç. data), ham (işlenmemiş) gerçek enformasyon parçacığına verilen addır.
- [Veri depolanması](https://tr.wikipedia.org/wiki/Veri_depolanmas%C4%B1) — Veri kayıt ortamı, verilerin üzerine kaydedilip saklandığı ortamların genel adı.
- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Yazılım](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m) — Yazılım, değişik ve çeşitli görevler yapma amaçlı tasarlanmış elektronik aygıtların birbirleriyle haberleşebilmesini ve uyumunu sağlayarak görevlerini ya da kullanılabilirliklerini geliştirmeye yarayan makine…
- [Veri aktarımı](https://tr.wikipedia.org/wiki/Veri_aktar%C4%B1m%C4%B1) — Veri aktarımı ve veri iletimi, verilerin noktadan noktaya veya noktadan çok noktaya haberleşme kanalı üzerinden aktarılmasıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Sabit_disk_s%C3%BCr%C3%BCc%C3%BCs%C3%BC) · CC BY-SA 4.0 — Görsel: User5515 · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ST3320620AS.jpg)*

---

## 3. Forensic disk controller

![Forensic disk controller](../../assets/lessons/write_blocker.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A forensic disk controller or hardware write-block device is a specialized type of computer hard disk controller made for the purpose of gaining read-only access to computer hard drives without the risk of damaging the drive's contents. The device is named forensic because its most common application is for use in investigations where a computer hard drive may contain evidence. Such a controller historically has been made in the form of a dongle that fits between a computer and an IDE or SCSI hard drive, but with the advent of USB and SATA, forensic disk controllers supporting these newer technologies have become widespread. Steve Bress and Mark Menz invented hard drive write blocking (US Patent 6,813,682).

A device which is installed between a storage media under investigation and an investigator's computer is called a "bridge kit". The bridge kit has one connector for the storage media and another connector the investigator's computer. It allows the investigator to read, but not alter the device under investigation.

The United States National Institute of Justice operates a Computer Forensics Tool Testing (CFTT) program which formally identifies the following top-level tool requirements:

A hardware write block (HWB) device shall not transmit a command to a protected storage device that modifies the data on the storage device.

An HWB device shall return the data requested by a read operation.

An HWB device shall return without modification any access-significant information requested from the drive.

Any error condition reported by the storage device to the HWB device shall be reported to the host.

### 🔎 Description

Forensic disk controllers intercept write commands from the host operating system, preventing them from reaching the drive. Whenever the host bus architecture supports it the controller reports that the drive is read-only. The disk controller can either deny all writes to the disk and report them as failures, or use on-board memory to cache the writes for the duration of the session.

A disk controller that caches writes in memory presents the appearance to the operating system that the drive is writable, and uses the memory to ensure that the operating system sees changes to the individual disk sectors it attempted to overwrite. It does this by retrieving sectors from the disk if the operating system hasn't attempted to change them, and retrieving the changed version from memory for sectors that have been changed.

### 🔎 Uses

Forensic disk controllers are most commonly associated with the process of creating a disk image, or acquisition, during forensic analysis. Their use is to prevent inadvertent modification of evidence.

Using hardware to protect the hard drive from writes is very important for several reasons. First, many operating systems, including Windows, may write to any hard disk that is connected to the system. At the very least, Windows will update the access time for any file accessed, and may write things to the disk unexpectedly - such as creating hidden folders for the recycle bin or saved hardware configuration. Virus infections or malware on the system used for analysis may attempt to infect the disk being inspected. Additionally, the NTFS file system may attempt to commit or rollback unfinished transactions, and/or change flags on the volume to mark it as "in use".

**Maddenin ana başlıkları:** Description · Uses

**Komşu kavramlar:**

- [Hard disk controller](https://en.wikipedia.org/wiki/Hard_disk_controller) — A disk controller is a controller circuit that enables a CPU to communicate with a hard disk, floppy disk or other kind of disk drive.
- [Dongle](https://en.wikipedia.org/wiki/Dongle) — A dongle is a small piece of computer hardware that connects to a port on another device to provide it with additional functionality, or enable a pass-through to such a device that adds functionality.
- [SCSI](https://en.wikipedia.org/wiki/SCSI) — Small Computer System Interface (SCSI, SKUZ-ee) is a set of standards for physically connecting and transferring data between computers and peripheral devices, best known for its use with storage devices such as hard…
- [National Institute of Justice](https://en.wikipedia.org/wiki/National_Institute_of_Justice) — The National Institute of Justice (NIJ) is an affiliated institute of the Office of Justice Programs at the United States Department of Justice.
- [Forensics](https://en.wikipedia.org/wiki/Forensics) — Forensic science, often known as criminalistics, is the application of science principles and methods to validate decision-making related to rules or law, generally criminal and civil law.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Forensic_disk_controller) · CC BY-SA 4.0 — Görsel: ErrantX · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Portable_forensic_tableau.JPG)*

---

## 4. Hex editörü

![Hex editörü](../../assets/lessons/hex_editor.webp)

Bir hex düzenleyici [hex editör] (veya ikili dosya düzenleyici veya bayt düzenleyici), bir bilgisayar dosyası oluşturan temel ikili verilerinin değiştirilmesine izin veren bir bilgisayar programıdır. 'Hex' adı, ikili verileri temsil etmek için standart bir sayısal format olan 'hexadecimal'dan gelir. Tipik bir bilgisayar dosyası, içeriği dosyayı oluşturmak için birleştirilen depolama ortamında birden fazla alan kaplar. Floppy veya sabit disklerin fiziksel bölümlerindeki disk sektörü verilerini ayrıştırmak ve düzenlemek için tasarlanmış hex düzenleyiciler, bazen sektör düzenleyicileri veya disk düzenleyicileri olarak da adlandırılır.

### 🔎 Ayrıntılar

Bir hex düzenleyici ile kullanıcı, diğer üst düzey uygulama yazılımının dosya biçimi ile ilişkilendirebileceği aynı içeriğin yorumlanmasının aksine, bir dosyanın ham ve tam içeriğini görebilir veya düzenleyebilir. Örneğin, görüntü düzenleme yazılımının aynı dosyayı yorumlama ve gösterme şeklinin aksine, bu ham görüntü verileri olabilir.

Hex düzenleyiciler, düzeltmeleri yapmak için özel bir program yazmanın faydalı olmayabileceği sistem veya uygulama programı sorunları nedeniyle veri bozulmasını düzeltmek için kullanılabilir. Hatalı verilerin düzeltilmesini engelleyebilecek uygulama düzenleme kontrollerini atlamak için kullanışlıdırlar. Yeniden derlemeye alternatif olarak birkaç talimatı değiştirmek veya eklemek için yürütülebilir programları "yamamak (patchlemek)" için kullanılmışlardır.

### 🔎 Erken tarihçesi

Bilgisayarların icadından ve farklı kullanımlarından bu yana, çeşitli dosya formatları oluşturulmuştur. Bazı özel durumlarda, verilere bir dizi ham rakam olarak erişebilmek uygun olmuştur. SUPERZAP (AMASPZAP) adlı bir program IBM OS/360 sistemleri için ham disk kayıtlarını düzenleyebilen ve çalıştırılabilir dosyaların biçimini de anlayabilen bir programdı. hexadecimal rakam çiftleri (her çift bir baytı temsil edebilir) mevcut standarttır, çünkü günümüzde kullanılan makinelerin ve dosya formatlarının büyük çoğunluğu verileri 8 bitlik bayt birimleri veya grupları halinde işler. Onaltılı (Heksadesimal) ve ayrıca sekizli (oktal) yaygındır çünkü bu rakamlar bir bayttaki hangi bitlerin ayarlandığını görmeyi sağlar.

**Maddenin ana başlıkları:** Ayrıntılar · Erken tarihçesi · Şablon sistemleri · Betik sistemleri · Eklenti sistemleri

**Komşu kavramlar:**

- [Bilgisayar dosyası](https://tr.wikipedia.org/wiki/Bilgisayar_dosyas%C4%B1) — Bilgisayar dosyası, sanal ortamdaki verilerin disk üzerinde saklanması için oluşturulan belirli büyüklükteki veri yapısıdır.
- [Bilgisayar programı](https://tr.wikipedia.org/wiki/Bilgisayar_program%C4%B1) — Bilgisayar programı, bilgisayara belirli bir işlemi ya da işlemleri gerçekleştirebilmesi için verilen komut ya da komutlar bütünüdür.
- [Hexadecimal](https://tr.wikipedia.org/wiki/Hexadecimal) — Heksadesimal (İngilizce kısaltmasıyla hex), matematik ve bilişim alanlarında kullanılan 16 tabanlı sayı sistemidir.
- [Sabit disk](https://tr.wikipedia.org/wiki/Sabit_disk) — Sabit disk sürücüsü ya da hard disk kısaca HDD veri depolanması amacı ile kullanılan manyetik kayıt ortamı.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Hex_edit%C3%B6r%C3%BC) · CC BY-SA 4.0 — Görsel: Authors of the Bless Hex Editor Screenshot by Watchduck · GPL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:PNG-Gradient_hex.png)*

---

## 📝 Çalışma Soruları

1. **Adli bilişim** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Adli bilişim** maddesinin «Delil incelemesi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Adli bilişim** ile **Bilişim** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Sabit disk sürücüsü** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Sabit disk sürücüsü** maddesinin «Yapı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Sabit disk sürücüsü** ile **Veri** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Forensic disk controller** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Forensic disk controller** maddesinin «Description» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Forensic disk controller** ile **Hard disk controller** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Hex editörü** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Hex editörü** maddesinin «Ayrıntılar» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Hex editörü** ile **Bilgisayar dosyası** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Adli bilişim**, **Sabit disk sürücüsü**, **Forensic disk controller**, **Hex editörü** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Adli Bilişim Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Adli Bilişim Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Adli Bilişim Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Adli Bilişim Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Adli Bilişim Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Adli Bilişim Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Adli Bilişim Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
