[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Akıllı Görsel İşitsel Mühendislik — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Bilgisayarlı görü** | Computer vision | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 4.160.792 |
| 2 | **Mikrofon** | Microphone | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 49.730 |
| 3 | **Spektrogram** | Spectrogram | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 27.494 |
| 4 | **Dijital fotoğraf makinesi** | Digital camera | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 12.565 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Akıllı Görsel İşitsel Mühendislik"])
    B --> K1["Bilgisayarlı görü"]
    K1 -.-> K1_1("Bilgisayar")
    K1 -.-> K1_2("Dijital görüntü")
    B --> K2["Mikrofon"]
    K2 -.-> K2_1("Ses")
    K2 -.-> K2_2("Elektrik")
    B --> K3["Spektrogram"]
    K3 -.-> K3_1("Ses")
    K3 -.-> K3_2("Ses sinyali")
    B --> K4["Dijital fotoğraf makinesi"]
    K4 -.-> K4_1("Fotoğraf")
    K4 -.-> K4_2("Ses")
```

---

## 1. Bilgisayarlı görü

![Bilgisayarlı görü](../../assets/lessons/computer_vision.webp)

Bilgisayarlı görü, bilgisayarların dijital görüntülerden veya videolardan nasıl bir anlam çıkarabileceğiyle ilgilenen disiplinler arası bilimsel bir alandır. Mühendislik yöntemleriyle, insan görsel sisteminin yapabileceği görevleri anlamaya ve otomatikleştirmeye çalışmaktadır.

Bilgisayarlı görü görevleri, sayısal veya sembolik bilgi üretmek için dijital görüntüleri elde etme, işleme, analiz etme ve anlamayı içermektedir. Aynı zamanda gerçek dünyadan yüksek boyutlu verilerin çıkarılmasına yönelik yöntemleri içermektedir. Buna göre anlamak, görsel imgelerin (retinanın girdisi) düşünce süreçlerin anlamlandıran ve uygun eylemi ortaya çıkarabilen dünya tanımlarına dönüşümü anlamına gelmektedir.

Bilgisayarlı görünün bilimsel disiplini, görüntülerden bilgi çıkaran yapay sistemlerin arkasındaki teori ile ilgilidir. Görüntü verileri; video parçaları, birden çok kameradan gelen görüntüler, bir 3B tarayıcıdan çok boyutlu veriler veya tıbbi tarama cihazından gelen görüntüler gibi birçok biçimde olabilmektedir. Bilgisayarlı görü vizyonunun teknolojik disiplini, teorilerini ve modellerini bilgisayarla görme sistemlerinin yapımına uygulamayı amaçlamaktadır.

Bilgisayarlı görünün alt alanları nesne algılama, olay algılama, video izleme, nesne tanıma, 3D poz tahmini, öğrenme, indeksleme, hareket tahmini, otomatik görsel oluşturma, 3D sahne modelleme ve görüntü onarımı gibi alanlardır.

### 🔎 Tanım

Bilgisayarlı görü, bilgisayarların dijital görüntülerden veya videolardan nasıl bir anlam kazanabileceğiyle ilgilenen disiplinler arası bilimsel bir alandır. Mühendislik yöntemleriyle, insan görsel sisteminin yapabileceği görevleri anlamaya ve otomatikleştirmeye çalışmaktadır. "Bilgisayarlı görü, tek bir görüntüden veya bir dizi görüntüden yararlı bilgilerin otomatik olarak çıkarılması, analizi ve anlaşılmasıyla ilgilidir. Otomatik görsel anlayışa ulaşmak için teorik ve algoritmadan türetilen bir temelin geliştirilmesini içermektedir". Bilimsel bir disiplin olarak bilgisayarlı görü, görüntülerden bilgi çıkaran yapay sistemlerin arkasındaki teori ile ilgilenir. Görüntü verileri, video parçaları, birden çok kameradan gelen görüntüler veya bir tıbbi tarayıcıdan gelen çok boyutlu veriler gibi birçok biçimde olabilmektedir.

### 🔎 Tarihçe

1960'ların sonlarında, yapay zekaya öncülük eden üniversitelerden bilgisayarlı görü ile ilgili çalışmalar başlatıldı. Robotlara akıllı davranışlar kazandırmak için bir basamak olan insan görsel sistemini taklit ettirmek amaçlanıyordu. 1966'da bunun, bir bilgisayara bir kamera bağlatılarak ve "gördüklerini tarif etmesini" sağlatılarak bir ufak bir proje ile başarılabileceğine inanılıyordu.

Bilgisayarlı görüyü o dönemde yaygın olan dijital görüntü işleme alanından ayıran şey, tarama yapılan alanı tam olarak anlamak amacıyla görüntülerden üç boyutlu yapı çıkarma arzusuydu.

Son zamanlarda yapılan çalışmalar, makine öğrenimi teknikleri ve karmaşık optimizasyon çerçeveleri ile birlikte kullanılan özellik tabanlı yöntemlerin yeniden canlandığını gördü. Derin Öğrenme tekniklerinin ilerlemesi, bilgisayarlı görü alanına daha fazla yenilik getirdi.

**Maddenin ana başlıkları:** Tanım · Tarihçe · İlgili alanlar · Uygulama alanları · Özgün görevleri · Sistem yöntemleri · Kullanılan araçlar · Donanım

**Komşu kavramlar:**

- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Dijital görüntü](https://tr.wikipedia.org/wiki/Dijital_g%C3%B6r%C3%BCnt%C3%BC) — Dijital görüntü, piksel olarak da bilinen resim öğelerinden oluşan, her biri yoğunluğu için sonlu, ayrık miktarlarda sayısal gösterime veya gri alanı ile sırasıyla x-ekseni ve y-ekseni üzerinde belirtilen uzamsal…
- [Video](https://tr.wikipedia.org/wiki/Video) — Video sinyal (VF) veya Türkçesiyle Görüntü sinyali herhangi bir görüntünün iletilmek veya saklanmak için elektromanyetik enerjiye çevrilmiş halidir.
- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.
- [Veri](https://tr.wikipedia.org/wiki/Veri) — Veri (İng. ve Lat. datum; ç. data), ham (işlenmemiş) gerçek enformasyon parçacığına verilen addır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bilgisayarl%C4%B1_g%C3%B6r%C3%BC) · CC BY-SA 4.0 — Görsel: NASA on The Commons · No restrictions · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mars_Science_Laboratory,_2011-Present.jpg)*

---

## 2. Mikrofon

![Mikrofon](../../assets/lessons/microphone.webp)

Mikrofon, ses dalgalarını elektriksel titreşimlere çeviren, elektroakustik bir cihazdır. Mikrofon ses dalgalarına göre sinyal gerilimi verdiğinden hoparlörü tamamlayan bir unsurdur. Bir ses dalgasındaki titreşimlerin elektriksel benzeri olan sinyali üretmeye yarayan birçok fiziksel prensip vardır. Bunlar, bağlantı direncinin değişimi, piezo elektrik, elektromanyetik ve manyetostriksiyon (mıknatıslandığı zaman bir cismin boyunda meydana gelen değişiklik) prensiplerini içine alır. Bütün bu prensipler ve diğerleri yıllarca denenmiş, ancak sonunda piezo-elektrik, elektromanyetik, elektrostatik ve kapasitif prensipleri uygulamaya konmuştur.

Bütün mikrofonlar ses dalgalarına tepki gösteren çeşitli şekillerde yapılmış diyafram ya da benzeri bir elemana sahiptir. Mikrofona gelen ses dalgaları diyaframa çarpar ve ses basıncındaki değişikliklere göre diyafram içe veya dışa doğru hareket ederek mekanik titreşim yapar. Bu titreşimler sonucunda mikrofonun çıkış uçlarında bir gerilim meydana gelir. Çıkış uçlarında meydana gelen gerilim, hareket eden parçanın ya hızı ya da titreşimlerinin genliği ile orantılıdır.

### 🔎 Karakteristikleri

Mikrofon seçiminde dikkat edilecek faktörler, mikrofonun kullanıldığı yere ve amaca göre yedi kısma ayrılır. Bu faktörler;

Equivalent Noise Rating (Mikrofonun kendi dip gürültü oranı)

Direction İngilizce yön demektir. Directionality mikrofonun hangi yön veya yönlerden gelen seslere duyarlı olduğunu gösterir. Buna ses alma ya da duyma şekli anlamına gelen pick-up pattern denir.

Pick-up pattern in grafiğine ise polar pattern denir.

Mikrofonlarda üç farklı pickup pattern bulunur

**Maddenin ana başlıkları:** Tipler · Karakteristikleri · Etimoloji

**Komşu kavramlar:**

- [Ses](https://tr.wikipedia.org/wiki/Ses) — Ses, canlıların işitme organları tarafından algılanabilen periyodik basınç değişimleridir.
- [Elektrik](https://tr.wikipedia.org/wiki/Elektrik) — Elektrik, elektrik yüküne sahip maddenin varlığı ve hareketiyle ilişkili fiziksel olaylar bütünüdür.
- [Hoparlör](https://tr.wikipedia.org/wiki/Hoparl%C3%B6r) — Hoparlör, elektrik akımı değişimlerini ses titreşimlerine çeviren alettir.
- [Elektromanyetik](https://tr.wikipedia.org/wiki/Elektromanyetik) — Elektromanyetizma, elektrikle yüklü parçacıklar arasındaki etkileşime neden olan fiziksel kuvvet'tir.
- [Elektrostatik](https://tr.wikipedia.org/wiki/Elektrostatik) — Elektrostatik, duran veya çok yavaş hareket eden elektrik yüklerini inceleyen bir bilim dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Mikrofon) · CC BY-SA 4.0 — Görsel: Holger.Ellgaard · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Shure_mikrofon_55S.jpg)*

---

## 3. Spektrogram

![Spektrogram](../../assets/lessons/spectrogram.webp)

Spektrogram, zamana göre değiştiği için bir sinyalin frekans spektrumunun görsel bir gösterimidir. Bir ses sinyaline uygulandığında, spektrogram'lara bazen sonograflar, ses baskıları veya ses birimleri denir. Veriler bir 3D çizimde temsil edildiğinde şelaleler olarak adlandırılabilir.

Spektrogram'lar müzik, dilbilim, sonar, radar, konuşma işleme, sismoloji ve diğerleri alanlarında yaygın olarak kullanılmaktadır. Ses spektrogram'ları, konuşulan kelimeleri fonetik olarak tanımlamak ve hayvanların çeşitli çağrılarını analiz etmek için kullanılabilir.

Spektrogram, bir optik spektrometre, bant geçiş filtreleri bankası, Fourier dönüşümü veya dalgacık dönüşümü (bu durumda ölçekogramı veya ölçekleme olarak da bilinir) tarafından oluşturulabilir.

Spektrogram genellikle bir ısı haritası (Heat map), yani, renk veya parlaklığı değiştirerek gösterilen yoğunluğa sahip bir görüntü olarak tasvir edilir.

**Komşu kavramlar:**

- [Ses](https://tr.wikipedia.org/wiki/Ses) — Ses, canlıların işitme organları tarafından algılanabilen periyodik basınç değişimleridir.
- [Ses sinyali](https://tr.wikipedia.org/wiki/Ses_sinyali) — Ses sinyali herhangi bir sesin iletilmek veya saklanmak için elektromanyetik enerjiye çevrilmiş halidir.
- [Müzik](https://tr.wikipedia.org/wiki/M%C3%BCzik) — Müzik, insanın doğaya eklediği uyumlu seslerdir.
- [Dilbilim](https://tr.wikipedia.org/wiki/Dilbilim) — Dilbilim, dil bilimi, lengüistik ya da lisaniyat; dilleri dilbilgisi, sözdizim (sentaks), ses bilgisi (fonetik), sesbilim (fonoloji), biçimbilim (morfoloji) ve edimbilim (pragmatik) gibi çeşitli yönlerden yapısal,…
- [Sonar](https://tr.wikipedia.org/wiki/Sonar) — Sonar (Sound Navigation and Ranging), ses dalgalarını kullanarak cismin boyut, uzaklık ve diğer verileri görmemize yarayan alet.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Spektrogram) · CC BY-SA 4.0 — Görsel: Aquegg · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Spectrogram-19thC.png)*

---

## 4. Dijital fotoğraf makinesi

![Dijital fotoğraf makinesi](../../assets/lessons/digital_camera.webp)

Dijital fotoğraf makinesi, fotoğrafları elektronik olarak çeken ve saklayan elektronik bir cihazdır. Geleneksel fotoğraf makinelerinde olduğu gibi fotoğraf filmleri kullanılmaz. Bunun yerine ışık film görevi gören ve adına sensör denen yeşil, kırmızı ve mavi renge duyarlı hücrelerden oluşan sandviç tipinde sıkıştırılmış bir katmandan geçer ve bu katmandan alınan değerlerle fotoğraf dijital olarak saklanabilir. Günümüzün dijital fotoğraf makineleri tipik olarak çok fonksiyonludur ve fotoğraf çekiminin yanı sıra ses ve/veya görüntü kaydetme özelliklerine de sahiptir.

Dijital fotoğraf makineleri görüntüleri, piksel denilen küçük kareciklere sığdırır. Piksel boyutu ne kadar büyük olursa fotoğrafımız da o kadar büyük olur. İnsanlar piksel arttıkça görüntü kalitesinin arttığını zannetmektedir ancak işin aslı öyle değildir. Piksel sadece fotoğrafın boyutuyla ilgilidir. Görüntünün netliği ve derinliği kesinlikle fotoğraf makinesinin üzerinde bulunan diğer ayarlardan daha çok etkilenir. En büyük faktör lens'tir. Lensler günümüz fotoğraf makinelerinde genelde CCD olarak kullanılır, daha ucuz ve kalitesiz olan makineler CMOS kullanır ancak bu pozisyon bazen değişebilir. Sensör'leri araştırırsanız bazı çok iyi SLR fotoğraf makinelerinin de CMOS sensör kullandığını görebilirsiniz.

Dijital Fotoğraf makineleri günümüzde dört kategoriye ayrılır. Ultra Compact, Compact, DSLR Like, DSLR.

Ultra Compact: Bu amatör makinelerin en önemli özelliği şaşırtıcı derecede ince ve hafif olmalarıdır. Gömlek cebinde bile taşınabilir. Fotoğraf çekim kalitesi ise Compact makinelerle hemen hemen aynıdır. Objektifi değiştirilemez, manuel ayarlama(M, A/S) imkânı çok kısıtlıdır. (Örnek:Sony DSC-T serisi)

**Komşu kavramlar:**

- [Fotoğraf](https://tr.wikipedia.org/wiki/Foto%C4%9Fraf) — Fotoğraf (Eski Yunanca Yunanca: φῶς (fos), Yunanca: φωτός (fotos)), “ışık (gök cisimlerinin)“, “aydınlık“ ve Yunanca: γράφειν (grafein), “çizmek“, “kazımak“, “resim yapmak“, "yazmak" kelimeleri birleştirilerek…
- [Ses](https://tr.wikipedia.org/wiki/Ses) — Ses, canlıların işitme organları tarafından algılanabilen periyodik basınç değişimleridir.
- [Görüntü](https://tr.wikipedia.org/wiki/G%C3%B6r%C3%BCnt%C3%BC) — Görüntü veya imge, bir şeyin görsel temsilidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Dijital_foto%C4%9Fraf_makinesi) · CC BY-SA 4.0 — Görsel: Fir0002 (composite version by Matt57) · GFDL 1.2 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Canon_PowerShot_A95_-_front_and_back.jpg)*

---

## 📝 Çalışma Soruları

1. **Bilgisayarlı görü** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Bilgisayarlı görü** maddesinin «Tanım» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Bilgisayarlı görü** ile **Bilgisayar** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Mikrofon** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Mikrofon** maddesinin «Tipler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Mikrofon** ile **Ses** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Spektrogram** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Spektrogram** ile **Ses** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Dijital fotoğraf makinesi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Dijital fotoğraf makinesi** ile **Fotoğraf** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Bilgisayarlı görü**, **Mikrofon**, **Spektrogram**, **Dijital fotoğraf makinesi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Akıllı Görsel İşitsel Mühendislik Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Akıllı Görsel İşitsel Mühendislik: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Akıllı Görsel İşitsel Mühendislik: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Akıllı Görsel İşitsel Mühendislik: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Akıllı Görsel İşitsel Mühendislik: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Akıllı Görsel İşitsel Mühendislik: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Akıllı Görsel İşitsel Mühendislik: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
