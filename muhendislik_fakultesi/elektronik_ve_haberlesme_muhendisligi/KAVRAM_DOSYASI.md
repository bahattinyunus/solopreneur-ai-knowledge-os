[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Elektronik ve Haberleşme Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Telekomünikasyon mühendisliği** | Telecommunications engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 1.165 |
| 2 | **Anten** | Antenna (radio) | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 451.677 |
| 3 | **Optik fiber** | Optical fiber | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 319.904 |
| 4 | **Haberleşme uydusu** | Communications satellite | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 58.493 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Elektronik ve Haberleşme Mühendisliği"])
    B --> K1["Telekomünikasyon mühendisliği"]
    K1 -.-> K1_1("Haberleşme")
    K1 -.-> K1_2("Üretim")
    B --> K2["Anten"]
    K2 -.-> K2_1("Elektronik")
    K2 -.-> K2_2("Elektromanyetik dalga")
    B --> K3["Optik fiber"]
    K3 -.-> K3_1("Optik")
    K3 -.-> K3_2("Plastik")
    B --> K4["Haberleşme uydusu"]
    K4 -.-> K4_1("Suni uydu")
```

---

## 1. Telekomünikasyon mühendisliği

![Telekomünikasyon mühendisliği](../../assets/lessons/telecommunications_engineering.webp)

Telekomünikasyon ya da haberleşme mühendisliği, her türlü haberleşme sisteminin tasarım, üretim ve geliştirilmesi üzerine çalışan mühendislik dalıdır.

Temelde telekomünikasyon, işaret işleme ve elektromanyetik uygulamalarıyla ilgili bir mühendislik disiplinidir. GSM, 3G, LTE gibi haberleşme teknolojileriyle ilgilenen haberleşme mühendisleri telekomünikasyon sektöründe çalışmalarına devam etmektedirler. İşaret işleme ise daha çok matematikle ilgili bir konu olup, elektriksel işaretlerin yorumlanıp belirli algoritmalarla işlevsel hale getirilmesiyle ilgili bir alt disiplindir. Elektromanyetik alanı ise antenler ve tıp elektroniğiyle ilgili daha çok matematik ve fizikle ilgili bir bilim alanıdır.

**Komşu kavramlar:**

- [Haberleşme](https://tr.wikipedia.org/wiki/Haberle%C5%9Fme) — İletişim, iletilmek istenen bilginin hem gönderici hem de alıcı tarafından anlaşıldığı ortamda, bilginin bir göndericiden bir alıcıya aktarılma sürecidir.
- [Üretim](https://tr.wikipedia.org/wiki/%C3%9Cretim) — Üretim; insan ihtiyaçlarını karşılamak için mal ve hizmetlerin miktarını ya da faydalarını artırmaya yönelik çabalar olarak tanımlanabilir.
- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.
- [GSM](https://tr.wikipedia.org/wiki/GSM) — Global System for Mobile Communications veya kısaca GSM (Türkçe: Mobil İletişim İçin Küresel Sistem), bir cep telefonu iletişim protokolüdür.
- [3G](https://tr.wikipedia.org/wiki/3G) — Uluslararası Telekomünikasyon Birliği-2000 (International Mobile Telecommunications-2000) (IMT-2000) ya da daha bilinen adıyla 3G (orijinal açılımı 3rd Generation), 3N ya da 3. Nesil, Uluslararası Telekomünikasyon…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Telekom%C3%BCnikasyon_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: Ministry of Information Photo Division Photographer · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_Telephone_Service_Carries_On,_London,_January_1942_D6437.jpg)*

---

## 2. Anten

![Anten](../../assets/lessons/antenna_radio.webp)

Elektronikte antenler, boşluktaki elektromanyetik dalgaları toplayarak bu dalgaların iletim hatları içerisinde yayılmasını sağlayan ("alıcı anten") veya iletim hatlarından gelen sinyalleri boşluğa dalga olarak yayan ("verici anten") cihazlardır. Antenlerde enerjinin iletimi ve alınması anteni oluşturan metal iletkenlerin uygulanan elektrik akımı ile yüklenmesi ile gerçekleşir. Alıcı antene eşlenen güç sinyalin arttırılması için bir amplifikatöre iletilebilir. Antenler radyo, telsiz ve benzeri kablosuz iletişim cihazlarının temel elemanlarındandır.

Antenler, radyo dalgalarını belirli bir yöne ("yüksek kazançlı anten") veya tüm yönlere eşit bir şekilde ("tümyönlü anten") yaymak için tasarlanabilir. Antenlerde istenilen bir ışıma desenini veya hüzmeleri elde etmek için parabolik yansıtıcı, boynuz veya parazitik eleman gibi ek parçalar kullanılabilir. Anten dizileri de aynı zamanda farklı ışıma desenleri elde etmek için kullanılabilir.

Tarihte antenler ilk kez 1888 yılında Alman fizikçi Heinrich Hertz tarafından üretilmiş ve Hertz'in deneyleri James Clerk Maxwell'in öngördüğü elektromanyetik dalgaların varlığını kanıtlamıştır. 1895 yılı itibari ile Guglielmo Marconi uzun mesafeli radyotelgraf haberleşme için anten tasarımlarına başlamış ve bu çalışması kendisine Nobel Ödülü kazandırmıştır.

### 🔎 Antenlerin özellikleri

Elektromanyetik teoriye göre elektromanyetik dalgaların yayılımı için yüklerin ivme kazanması gerekmektedir. İletim hatlarında yayınım hatta eşlenmiş dalganın bir kesitten sızması ile gerçekleşebilir. Karşılıklılık ilkesine göre bir anten, alıcı ve verici olarak aynı özelliklere sahiptir ve iki biçimde de kullanılabilir. Birçok anten tipi rezonans prensibine göre tasarlanır ("rezonant anten"); buna örnek olarak yarı dalga dipol anteni örnek verilebilir. Bu antenlerde rezonans sonucu iletkende bir duran dalga oluşur ve kısa bir frekans aralığında ışıma gerçekleşir.

Antene maksimum gücün gitmesi ve yansımanın önlenmesi için için anten sisteminin empedansının iletici veya alıcının empedansının karmaşık eşleniği olması gerekir; bunu sağlamak için empedans eşleme veya balun kullanılabilir. Smith abağı empedans eşlemede sıklıkla kullanılır.

### 🔎 Anten tipleri

İzotropik anten: İzotropik anten, tüm yönlere eşit güçte ışıma yapan varsayımsal bir anten tipidir. İzotropik anten modeli matematiksel hesaplamalarda ve anten performansının (kazanç) incelenmesinde referans olarak kullanılır; bir antenin tam anlamda izotropik ışıma yapması fiziksel olarak mümkün değildir.

Dipol anten: Dipol anten, en basit ve yaygın anten tiplerindendir. En yaygın konfigürasyonu iki tane eş metal iletkenden oluşur; bu iletkenler ortadaki bir besleme noktası ile sisteme bağlanır. Yarı-dalga dipol anteni yaygın bir tasarımdır; bu tasarımda antenin yaklaşık boyu ışıma rezonans dalga boyunun yarısı kadardır. Basit dipol antenlerin ışıma deseni ideal elektrik dipollere (Hertz dipolü) yakınsar.

**Maddenin ana başlıkları:** Antenlerin özellikleri · Anten tipleri

**Komşu kavramlar:**

- [Elektronik](https://tr.wikipedia.org/wiki/Elektronik) — Elektronik, elektronları ve diğer elektrik yüklü parçacıkları yönlendiren cihazları tasarlamak, oluşturmak ve çalıştırmak için fizik prensiplerini inceleyen ve uygulayan bir bilim ve mühendislik disiplinidir.
- [Elektromanyetik dalga](https://tr.wikipedia.org/wiki/Elektromanyetik_dalga) — Elektromanyetik radyasyon, elektromanyetik ışınım, elektromanyetik dalga ya da elektromıknatıssal ışın (genellikle EM radyasyon veya EMR olarak kısaltılır) bir vakum veya maddede kendi kendine yayılan dalgalar formunu…
- [Elektrik akımı](https://tr.wikipedia.org/wiki/Elektrik_ak%C4%B1m%C4%B1) — Elektrik akımı, elektriksel akım veya cereyan, en kısa tanımıyla elektriksel yük taşıyan parçacıkların hareketidir.
- [Amplifikatör](https://tr.wikipedia.org/wiki/Amplifikat%C3%B6r) — Amplifikatör veya yükselteç, elektronik sinyalleri artırmak için kullanılan elektronik cihazlardır.
- [Radyo](https://tr.wikipedia.org/wiki/Radyo) — Radyo, elektromanyetik radyo dalgalarındaki ses modülasyonunu önce elektronik ortama sonra da sese çeviren elektronik alet.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Anten_%28elektronik%29) · CC BY-SA 4.0 — Görsel: Adityamadhav83 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:A_television_antenna_in_Kakinada.JPG)*

---

## 3. Optik fiber

![Optik fiber](../../assets/lessons/optical_fiber.webp)

Fiberoptik ya da optik fiber, kendi boyunca içinden ışığın yönlendirebildiği plastik veya cam fiberlerden oluşmuş bir optik liftir. Optik fiberler diğer iletişim malzemelerine oranla uzun mesafelerdeki veri iletişiminin daha hızlı ve yüksek değerlerde yapılabilmesine olanak verdikleri için fiberoptik haberleşme sistemlerinde çok sıklıkla kullanılmaktadırlar. Metal kablolar yerine fiber kabloların kullanılmasının nedeni, daha az kayba neden olmaları ve elektromanyetik etkileşimden etkilenmemeleridir. Optik fiberler aynı zamanda birçok sensör (alıcı) ve benzeri uygulamaların yapımında oldukça sık olarak kullanılmaktadırlar.

Işık, iç yansımalar aracılığıyla Optik fiberin merkezinde tutulmaktadır. Bu sayede fiber bir dalga kılavuzu gibi hareket etmektedir. Çoklu yayınma hatlarını ya da çapraz modları destekleyen fiberlere çok modlu fiberler (İngilizce, multimode fibers- MMF) denilir. Sadece tek bir modu destekleyen fiberlere ise tek modlu fiberler (İngilizce, singlemode fibers - SMF) denilmektedir. Çok modlu fiberler genellikle geniş çaplı bir merkeze sahiptir ve daha çok gücün iletilmesinin gerekli olduğu kısa mesafeli iletişim hatlarında kullanılırlar. Tek modlu fiberler ise 200 metrenin üzerindeki iletişim hatlarında kullanılmaktadırlar.

Fiberoptik kabloları birbirine eklemek elektrik tellerini ya da kablolarını eklemekten çok daha karmaşık bir işlemdir. Fiberlerin birleştirilecek uçları dikkatlice ayrılmalı ve mekanik olarak ya da elektrik arkı ile eritilerek birleştirilmelidir. Ayrıca daha sonra ayrılabilecek şekilde tasarlanmış özel konnektörler de mevcuttur.

### 🔎 Tarihi

Işığın haberleşmede kullanılması çok eskiye dayanmaktadır. İlk çağlarda itibaren kullanılmaya başlanmıştır. Kızılderililerin dumanla haberleşmesi bir optik haberleşme yöntemidir.

İlk adı ışık kablo olarak 1842'de kullanılmıştır. Bunun nedeni ışığın yansımalar yaparak bir kablo içerisinden akmasıdır.Bu popüler tanım

1884 yılında Colladonun hazırladığı bir makalede geçmektedir.18.yy sonlarına gelindiğinde Avrupa'da, semafor denilen işaret kollarından yararlanılan, optik telgraf sistemleri kullanılmaya başlanmıştır.

Modern anlamıyla ışığın iletiminden yararlanarak haberleşme sağlama çalışmaları eskiye dayanmaktadır. Graham Bell, gün ışığını taşıyıcı sinyal olarak kullanıp telefon sinyallerini yaklaşık 200 metrelik bir uzklığa göndermeyi başardı. Ancak bu buluş teknolojik yetersizlik ve hava koşullarının olumsuz etkisinden dolayı yaygınlaşamadı.

### 🔎 Plastik fiberler

Fiberler günlük hayatta plastikten de üretilebilir. Plastik kaplamalı fiberler ve silika özlü fiberler buna örnek olabilir. Fiber özü basitçe katı bir kaplama sağlamak için yüksek sıcaklıkta ısıtarak polimer banyosu içinden çekilir. Çok düşük enerjinin taşındığı, büyük öz yarıçaplı basamak indisli fiber üretimini bu işlem kolaylıkla ayarlar. Fazla maliyeti olmayan uygulamalarda bu tarz fiberler orta mesafe, orta bant genişliği iletişim sistemlerinde kullanılabilir. Fiberler plastikten de yapılabilir. Plastikten yapılan bu fiberler çok yüksek kayıplardan etkilenmektedir. Bunun sebebi büyükçe bir Rayleigh katkısıdır.

Camdan daha esnek bir yapıya sahip olan plastikler bu özelliklerinden dolayı daha büyük yarıçaplı plastik fiber üretimine katkı sağlamaktadır.

Telekomünikasyon alanında kullanılan fiberoptik kablolar veri taşıma altyapılarında kullanılan bir veri kablosu çeşididir.

**Maddenin ana başlıkları:** Tarihi · Plastik fiberler · Elektrik güç transferi · Preform · Türleri

**Komşu kavramlar:**

- [Optik](https://tr.wikipedia.org/wiki/Optik) — Optik, ışık hareketlerini, özelliklerini, ışığın diğer maddelerle etkileşimini inceleyen; fiziğin ışığın ölçümünü ve sınıflandırması ile uğraşan bir alt dalı.
- [Plastik](https://tr.wikipedia.org/wiki/Plastik) — Plastik; karbon (C), hidrojen (H), oksijen (O), azot (N) ve diğer organik ya da inorganik elementlerin oluşturduğu monomer adı verilen; basit yapıdaki moleküllü gruplardaki bağın koparılarak polimer adı verilen uzun ve…
- [Cam](https://tr.wikipedia.org/wiki/Cam) — Cam ya da sırça, saydam veya yarı saydam, sert, kırılgan olan ve sıvıların muhafazasına imkân veren, inorganik amorf yapıda katı bir malzemedir.
- [Lif](https://tr.wikipedia.org/wiki/Lif) — Lif, bitkilerden, hayvanlardan veya sentetik malzemelerden elde edilebilen, ince, uzun ve esnek yapılı ipliksi maddelerdir.
- [Kablo](https://tr.wikipedia.org/wiki/Kablo) — Kablo, elektrik akımı iletiminde kullanılan üzeri yalıtkan bir madde ile kaplı metalik bir iletken tel.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Optik_fiber) · CC BY-SA 4.0 — Görsel: Hustvedt · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fiber_optic_illuminated.jpg)*

---

## 4. Haberleşme uydusu

![Haberleşme uydusu](../../assets/lessons/communications_satellite.webp)

Haberleşme uyduları iletişim amacıyla uzayda konuşlu olan suni uydulardır. Günümüzde haberleşme uyduları Yersabit Yörünge, Molniya Yörünge ve Alçak Kutupsal Yörüngelerde konumludurlar.

Haberleşme uyduları, sabit iletişim hizmetleri için denizaltı fiberoptik iletişim ağlarını tamamlayıcı bir teknolojiyi sağlar. Karasal iletişim ağının ulaşamadığı coğrafi bölgeler ve hareketli deniz ve hava araçlarıyla iletişim amacıyla da kullanılmaktadırlar.

Üzerinde radyo vericisi olan Sputnik 1 uydusu 1957 yılında SSCB tarafından fırlatılmıştır. Sputnik 1 uydusu uzaya gönderilen ilk uydu olmuştur. Üzerinde manyetik band kaydedici cihaz olan ve sesin iletilmesini sağlayan Project SCORE uydusu, ABD tarafından 1958 yılında uzaya gönderilmiştir.

Yersabit yörüngede konuşlu uydular yerden bakan gözlemciye göre sabit pozisyonda bulunurlar. Yersabit yörüngede bulunan uydular dünya çevresinde dünya ile eşzamanlı olarak hareket ederler.

Bu sayede uyduya yöneltilmiş uydu yer terminali antenleri herhangi bir tarama mekanizmasına ihtiyaç duymaksızın uydular ile verimli ve ucuz bir şekilde haberleşebilir. ve her kullanıcı bundan faydalanabilir.

Türksat 1A (1994)(Yörüngesine oturamadan uyduyu taşıyan Ariane 4 Roketinin beklenmeyen arızası nedeniyle Atlantik Okyanusu'nun güneydoğusuna düştü)

Ömrünü Tamamlamış Türksat Haberleşme Uyduları

Türksat 1B (1994) (Türksat 1A nın Talihsiz kazası sırasında tasarlanan 2.uydu)

### 🔎 Tarihçe

Üzerinde radyo vericisi olan Sputnik 1 uydusu 1957 yılında SSCB tarafından fırlatılmıştır. Sputnik 1 uydusu uzaya gönderilen ilk uydu olmuştur. Üzerinde manyetik band kaydedici cihaz olan ve sesin iletilmesini sağlayan Project SCORE uydusu, ABD tarafından 1958 yılında uzaya gönderilmiştir.

Yersabit yörüngede konuşlu uydular yerden bakan gözlemciye göre sabit pozisyonda bulunurlar. Yersabit yörüngede bulunan uydular dünya çevresinde dünya ile eşzamanlı olarak hareket ederler.

Bu sayede uyduya yöneltilmiş uydu yer terminali antenleri herhangi bir tarama mekanizmasına ihtiyaç duymaksızın uydular ile verimli ve ucuz bir şekilde haberleşebilir. ve her kullanıcı bundan faydalanabilir.

### 🔎 Türkiye Tarafından Fırlatılan Haberleşme Uyduları

Türksat 1A (1994)(Yörüngesine oturamadan uyduyu taşıyan Ariane 4 Roketinin beklenmeyen arızası nedeniyle Atlantik Okyanusu'nun güneydoğusuna düştü)

Ömrünü Tamamlamış Türksat Haberleşme Uyduları

Türksat 1B (1994) (Türksat 1A nın Talihsiz kazası sırasında tasarlanan 2.uydu)

Türksat 4A uydusu 14-15 Şubat 2014'te Türksat ve Mitsubishi Electric ortaklığıyla üretilerek uzaya gönderilmiştir. Baykonur Uzay Üssünden Proton M roketiyle gönderilen ve 50E boylamında test aşaması başlayan uydu, test aşamasının ardından Türksat uydularının asıl yörüngesi olan 42E'ye yerleştirilmiştir. TÜRKSAT-4A uydusu ile uydu filosunda C Bant ilk defa kullanılmakta ve bu frekans bandında Afrika kapsaması bulunmaktadır. Bu sayede Türksat uyduları Türkiye, Avrupa, Orta Doğu, Kuzey Afrika, Orta Asya ve Çin'den sonra Afrika kıtasının da tamamını kapsamaktadır.

**Maddenin ana başlıkları:** Tarihçe · Türkiye Tarafından Fırlatılan Haberleşme Uyduları · Türkiye Tarafından Fırlatılan Haberleşme Uyduları-Kaynakça

**Komşu kavramlar:**

- [Suni uydu](https://tr.wikipedia.org/wiki/Suni_uydu) — Yapay uydular, insanoğlunun geliştirip Dünya'nın veya başka gezegenlerin yörüngesine yerleştirdiği uydulardır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Haberle%C5%9Fme_uydusu) · CC BY-SA 4.0 — Görsel: Flickr user ideonexus · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Iridium_satellite.jpg)*

---

## 📝 Çalışma Soruları

1. **Telekomünikasyon mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Telekomünikasyon mühendisliği** ile **Haberleşme** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Anten** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Anten** maddesinin «Antenlerin özellikleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Anten** ile **Elektronik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Optik fiber** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Optik fiber** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Optik fiber** ile **Optik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Haberleşme uydusu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Haberleşme uydusu** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Haberleşme uydusu** ile **Suni uydu** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Telekomünikasyon mühendisliği**, **Anten**, **Optik fiber**, **Haberleşme uydusu** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Elektronik ve Haberleşme Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Elektronik ve Haberleşme Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Elektronik ve Haberleşme Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Elektronik ve Haberleşme Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Elektronik ve Haberleşme Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Elektronik ve Haberleşme Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Elektronik ve Haberleşme Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
