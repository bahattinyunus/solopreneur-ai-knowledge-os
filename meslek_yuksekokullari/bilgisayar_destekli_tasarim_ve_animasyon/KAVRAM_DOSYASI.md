[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Bilgisayar Destekli Tasarım ve Animasyon — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Bilgisayar destekli tasarım** | Computer-aided design | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Üç boyutlu modelleme** | 3D modeling | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Bilgisayar animasyonu** | Computer animation | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 26.762 |
| 4 | **Blender** | Blender (software) | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Bilgisayar Destekli Tasarım ve Animasyon"])
    B --> K1["Bilgisayar destekli tasarım"]
    K1 -.-> K1_1("Tasarım")
    K1 -.-> K1_2("İngilizce")
    B --> K2["Üç boyutlu modelleme"]
    K2 -.-> K2_1("Üç boyutlu baskı")
    K2 -.-> K2_2("Heykel")
    B --> K3["Bilgisayar animasyonu"]
    K3 -.-> K3_1("Bilgisayar")
    K3 -.-> K3_2("Animasyon")
    B --> K4["Blender"]
    K4 -.-> K4_1("Açık kaynak")
    K4 -.-> K4_2("Üç boyutlu modelleme")
```

---

## 1. Bilgisayar destekli tasarım

![Bilgisayar destekli tasarım](../../assets/lessons/computer_aided_design.webp)

Bilgisayar destekli grafik-tasarım (İngilizce: Computer-aided design, CAD), bir tasarımın oluşturulmasına, değiştirilmesine, analizine veya optimizasyonuna yardımcı olmak için kullanılan bir yazılım programı. CAD yazılımı, tasarımcının üretkenliğini ve tasarım kalitesini artırmak, dokümantasyon yoluyla iletişimi geliştirmek ve üretim için bir veritabanı oluşturmak için kullanılır. Üç boyutlu ve iki boyutlu tasarımlar için farklı programlar kullanılabilir. Siemens PLM NX, SOLIDWORKS, Autodesk Maya, AutoCAD, CATIA bu programlardan bazılarıdır.

Tasarımcılar uzun bir süre bilgisayarları, hesaplamaları için kullandılar. İlk gelişmeler, uçak ve otomotiv sanayisinde 3 boyutlu yüzey inşaat ve NC programlama alanında 1960 yılların sonunda yapılmıştır ve bu uzun bir süre halka yayınlanmadı. Robert Issac Newton tarafından Pawtucket, Rhode Island'da eğriler üzerinde yapılmış bazı matematiksel tanımlar 1940'lı yılların başlarında geliştirilmiştir.

CAD yazılımı mühendislere ve mimarlara bütünleşik bir sistemde grafiksel kullanıcı arabirimi (GUI) bilgisayarla projeleri tasarlama, inceleme ve yönetme imkânı sağlar. Çoğu uygulamalar sınır temsili (B-Rep) ile ve NURBS geometrisi katı modellemeyi destekler ve çeşitli biçimlerde aynısının basılmasını sağlar. geometrik modelleme çekirdeği CAD uygulamalarına, katı modelleme ve yüzey modelleme özelliklerini sağlayan yazılım bileşenidir.

Pazar istatistiklerine göre Autodesk, Dassault Systems, Siemens PLM Software ve PTC ticari yazılımları günümüzde CAD endüstrisinde baskındır. Kullanım istatistiklerine göre gruplannmış başlıca CAD uygulamaları listesi aşağıdadır.

### 🔎 Geçmiş

Tasarımcılar uzun bir süre bilgisayarları, hesaplamaları için kullandılar. İlk gelişmeler, uçak ve otomotiv sanayisinde 3 boyutlu yüzey inşaat ve NC programlama alanında 1960 yılların sonunda yapılmıştır ve bu uzun bir süre halka yayınlanmadı. Robert Issac Newton tarafından Pawtucket, Rhode Island'da eğriler üzerinde yapılmış bazı matematiksel tanımlar 1940'lı yılların başlarında geliştirilmiştir.

### 🔎 Yazılım

CAD yazılımı mühendislere ve mimarlara bütünleşik bir sistemde grafiksel kullanıcı arabirimi (GUI) bilgisayarla projeleri tasarlama, inceleme ve yönetme imkânı sağlar. Çoğu uygulamalar sınır temsili (B-Rep) ile ve NURBS geometrisi katı modellemeyi destekler ve çeşitli biçimlerde aynısının basılmasını sağlar. geometrik modelleme çekirdeği CAD uygulamalarına, katı modelleme ve yüzey modelleme özelliklerini sağlayan yazılım bileşenidir.

Pazar istatistiklerine göre Autodesk, Dassault Systems, Siemens PLM Software ve PTC ticari yazılımları günümüzde CAD endüstrisinde baskındır. Kullanım istatistiklerine göre gruplannmış başlıca CAD uygulamaları listesi aşağıdadır.

**Maddenin ana başlıkları:** Geçmiş · Yazılım

**Komşu kavramlar:**

- [Tasarım](https://tr.wikipedia.org/wiki/Tasar%C4%B1m) — Tasarım, bir nesne, süreç veya sistem için kavram veya öneridir.
- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Yazılım](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m) — Yazılım, değişik ve çeşitli görevler yapma amaçlı tasarlanmış elektronik aygıtların birbirleriyle haberleşebilmesini ve uyumunu sağlayarak görevlerini ya da kullanılabilirliklerini geliştirmeye yarayan makine…
- [Dokümantasyon](https://tr.wikipedia.org/wiki/Dok%C3%BCmantasyon) — Belgeleme veya dokümantasyon, ses bandı veya CD'ler gibi dijital ya da analog medyaların olduğu kağıt üzerinde saklanan biçimidir.
- [Veritabanı](https://tr.wikipedia.org/wiki/Veritaban%C4%B1) — Veritabanları, yapılandırılmış bilgi veya verilerin depolandığı alanlardır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bilgisayar_destekli_tasar%C4%B1m) · CC BY-SA 4.0 — Görsel: Thorsten Hartmann · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Schneckengetriebe.png)*

---

## 2. Üç boyutlu modelleme

![Üç boyutlu modelleme](../../assets/lessons/3d_modeling.webp)

Üç boyutlu modelleme, bir nesnenin herhangi bir yüzeyinin özel bir yazılım aracılığıyla üç boyutlu matematiksel temsili oluşturma sürecidir. Sürecin sonunda el edilen ürün üç boyutlu model, bu işi yapan kişi ise üç boyut sanatçısı olarak adlandırılmaktadır. Üç boyutlu işleme adı verilen süreçle iki boyutlu bir görüntü üç boyutlu olarak görüntülenebilir. Model, üç boyutlu baskı cihazları kullanılarak fiziksel olarak da oluşturulabilir.

Modeller otomatik veya el yordamıyla oluşturulabilir. Üç boyutlu bilgisayar grafikleri için geometrik modelleme işlemi heykel gibi plastik sanatlara benzer süreçlerden geçer.

Üç boyutlu model üretmek için özel üç boyutlu modelleme yazılımları bulunmaktadır. Bu yazılımlar modelleme uygulaması veya modelleme yazılımı (3D Motoru)olarak anılırlar.

**Komşu kavramlar:**

- [Üç boyutlu baskı](https://tr.wikipedia.org/wiki/%C3%9C%C3%A7_boyutlu_bask%C4%B1) — Üç boyutlu baskı; sanal ortamda tasarlanmış bir nesnenin polimer, kompozit veya reçine gibi malzemeler kullanılarak, ısıl ya da kimyasal yöntemlerle katı bir forma dönüştürülmesi sürecidir.
- [Heykel](https://tr.wikipedia.org/wiki/Heykel) — Heykel, yontu veya skülptür, sanatsal bakış açısıyla meydana getirilmiş üç boyutlu formlara denir.
- [Plastik sanatlar](https://tr.wikipedia.org/wiki/Plastik_sanatlar) — Plastik sanatlar, kalıplanabilen veya şekil verilebilen (plastik niteliğe sahip) boya, kil, alçı taşı gibi malzemelerin uygulanmasıyla oluşturulan resim, heykel, çizim, vb. sanat dallarının tümüne verilen genel addır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C3%9C%C3%A7_boyutlu_modelleme) · CC BY-SA 4.0 — Görsel: Drummyfish · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hand-painted_house_3D_model_stages.png)*

---

## 3. Bilgisayar animasyonu

![Bilgisayar animasyonu](../../assets/lessons/computer_animation.webp)

Bilgisayar animasyonu, animasyonlu görüntüler üretmek için kullanılan işlemdir. Bilgisayar üretimli imgeleme (CGI) daha genel bir terim olarak hem statik hem de dinamik görüntüleri kapsarken, bilgisayar animasyonu yalnızca hareketli görüntüleri ifade eder. 2 boyutlu bilgisayar grafikleri hâlen üslup, düşük bant genişliği ve daha hızlı gerçek zamanlı uygulamalarda kullanılmakla birlikte, modern bilgisayar animasyonu genellikle 3 boyutlu bilgisayar grafikleri kullanır. Bazen animasyonun hedefi bilgisayarın kendisidir, ancak bazen de filmdir.

Bilgisayar animasyonu, günümüzde 3 boyutlu animasyon modellerinde tanımını bulur.Ve geleneksel animasyonda kullanılan "stop motion" tekniklerinin ve 2 boyutlu çizimlerdeki çerçeve-çerçeve animasyonunun dijital dünyadaki ardılıdır. Bilgisayar tarafından üretilen animasyonlar, diğer fiziksel tabanlı süreçlerden daha kolay kontrol edilebilir, efekt çekimleri için minyatürler oluşturulabilir veya kalabalık sahneler için ekstra fenomenleri dahil edebilir. Çünkü herhangi bir teknolojiyi kullanarak gerçekte mümkün olmayacak görüntülerin oluşturulmasına izin verir. Ayrıca, tek bir grafik sanatçısının aktörlere, pahalı set parçalarına veya sahne kullanmasına gerek kalmaksızın bu tür içerik üretmesine izin verebilir. Hareket yanılsaması oluşturmak için, bilgisayar monitöründe bir görüntü görüntülenir ve art arda buna benzer ama zamanla biraz ilerlemiş (genellikle 24 veya 30 çerçeve/ saniye hızında) yeni bir görüntü ile değiştirilir. Bu teknik, hareket yanılsamasının televizyonda ve hareketli görüntülerde kullanılmasıyla aynı tekniktir.

**Komşu kavramlar:**

- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Animasyon](https://tr.wikipedia.org/wiki/Animasyon) — Animasyon, birden çok resmin arka arkaya hızlı bir şekilde gösterilmesiyle elde edilen hareketli görüntüdür.
- [Bilgisayar üretimli imgeleme](https://tr.wikipedia.org/wiki/Bilgisayar_%C3%BCretimli_imgeleme) — Bilgisayar üretimli imgeleme, kısaca CGI (İngilizce: Computer-generated imagery), görsel oluşturmayı sağlayan bir bilgisayar grafikleri uygulaması.
- [2 boyutlu bilgisayar grafikleri](https://tr.wikipedia.org/wiki/2_boyutlu_bilgisayar_grafikleri) — 2 boyutlu bilgisayar grafikleri (2D), çoğunlukla iki boyutlu modellerden (2D geometrik modeller, metin ve dijital görüntüler gibi) ve bunlara özgü tekniklerle bilgisayar tabanlı dijital görüntüler neslidir.
- [Bilgisayar grafikleri](https://tr.wikipedia.org/wiki/Bilgisayar_grafikleri) — Bilgisayar grafikleri, bilgisayarların ve özel bir grafik donanımı ve yazılımının yardımıyla bir bilgisayar tarafından görüntü verisinin temsilini kullanarak oluşturulmuş grafiklerdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bilgisayar_animasyonu) · CC BY-SA 4.0 — Görsel: SnoopLoops · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Rendering_Side-by-side.jpg)*

---

## 4. Blender

![Blender](../../assets/lessons/blender_software.webp)

Blender, özgür ve açık kaynak kodlu bir üç boyutlu modelleme ve canlandırma uygulamasıdır. Blender ile animasyon, görsel efekt, üç boyutlu model, Sanal gerçeklik modelleri üretiminde kullanılır. Blender programı ile 3D modelleme, UV haritalandırma, dokulandırma(texturing), dijital çizim, fotoğraf düzenleme, kemiklendirme(Rigging), sıvı ve gaz simüle etme, Parçacık simüle etme, Yumuşak madde simüle etme, 3D çizim, animasyon yapma ve düzenleme, dijital kopya işleme(render), video düzenleme yapılabilmektedir.

Blender tasarısı, 1998'de Hollanda'da kurulan Neo Geo adlı canlandırma stüdyosunun, kendi kadrosuyla yazılım geliştirerek kendi üretim araçlarına sahip olmayı hedeflemesiyle başlamıştır. Blender, bu dönemde özel mülk ve ücretli bir yazılımdır.

Yazılımın haklarını elinde tutan NaN, 2002 yılında batar. Yazılımın haklarını elinde tutan NaN, Blender'ın haklarını belli bir tutar karşılığında aça bileceğini açıklayınca, o yıl kurulan Blender Vakfı, o güne dek yazılmış olan kodların kamuya açılması için bir bağış kampanyası başlatır. Özgür yazılım dünyasında ses getiren kampanyada toplanan 100.000 avro karşılığında Blender'ın tüm kodlarını GNU Genel Kamu Lisansı ile özgürleştirerek kamuya açar.

Özgürleştirildikten sonra, sahip olduğu Python API'si ve içinde gömülü çalışan oyun motoru ile Blender, birçok yazılım geliştiricisinin ilgisini çeker ve geliştirilmesi oldukça hızlanır. Blender günümüzde Blender Vakfı'nın bağışçıları ve sponsorları tarafından finanse edilmekte ve Blender Enstitüsü'nde iki yarı zamanlı, iki tam zamanlı çalışan topluluklar tarafından geliştirilmektedir. Blender, bilinen ve yaygın olarak kullanılan 3 boyutlu modelleme/tasarım yazılımlarından biridir.

### 🔎 Tarih

Blender tasarısı, 1998'de Hollanda'da kurulan Neo Geo adlı canlandırma stüdyosunun, kendi kadrosuyla yazılım geliştirerek kendi üretim araçlarına sahip olmayı hedeflemesiyle başlamıştır. Blender, bu dönemde özel mülk ve ücretli bir yazılımdır.

Yazılımın haklarını elinde tutan NaN, 2002 yılında batar. Yazılımın haklarını elinde tutan NaN, Blender'ın haklarını belli bir tutar karşılığında aça bileceğini açıklayınca, o yıl kurulan Blender Vakfı, o güne dek yazılmış olan kodların kamuya açılması için bir bağış kampanyası başlatır. Özgür yazılım dünyasında ses getiren kampanyada toplanan 100.000 avro karşılığında Blender'ın tüm kodlarını GNU Genel Kamu Lisansı ile özgürleştirerek kamuya açar.

Özgürleştirildikten sonra, sahip olduğu Python API'si ve içinde gömülü çalışan oyun motoru ile Blender, birçok yazılım geliştiricisinin ilgisini çeker ve geliştirilmesi oldukça hızlanır.

**Maddenin ana başlıkları:** Tarih

**Komşu kavramlar:**

- [Açık kaynak](https://tr.wikipedia.org/wiki/A%C3%A7%C4%B1k_kaynak) — Açık kaynak, kaynak kodun; kopyalanması, değiştirilebilmesi ve yeniden dağıtım için serbestçe kullanıma sunulmasıdır.
- [Üç boyutlu modelleme](https://tr.wikipedia.org/wiki/%C3%9C%C3%A7_boyutlu_modelleme) — Üç boyutlu modelleme, bir nesnenin herhangi bir yüzeyinin özel bir yazılım aracılığıyla üç boyutlu matematiksel temsili oluşturma sürecidir.
- [Modelleme](https://tr.wikipedia.org/wiki/Modelleme) — Modelleme, gerçeğe benzer görüntüler yapmaktır.
- [C](https://tr.wikipedia.org/wiki/C) — C, c, ISO temel Latin alfabesi ve Türk alfabesinin üçüncü harfidir.
- [Canlandırma](https://tr.wikipedia.org/wiki/Canland%C4%B1rma) — Animasyon, birden çok resmin arka arkaya hızlı bir şekilde gösterilmesiyle elde edilen hareketli görüntüdür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Blender_%28yaz%C4%B1l%C4%B1m%29) · CC BY-SA 4.0 — Görsel: EnDeeDoubleYou (Screenshot)Blender Foundation (Blender software) · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Blender_4.5.1_startup_screen.png)*

---

## 📝 Çalışma Soruları

1. **Bilgisayar destekli tasarım** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Bilgisayar destekli tasarım** maddesinin «Geçmiş» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Bilgisayar destekli tasarım** ile **Tasarım** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Üç boyutlu modelleme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Üç boyutlu modelleme** ile **Üç boyutlu baskı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Bilgisayar animasyonu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Bilgisayar animasyonu** ile **Bilgisayar** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **Blender** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **Blender** maddesinin «Tarih» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
10. **Blender** ile **Açık kaynak** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Bilgisayar destekli tasarım**, **Üç boyutlu modelleme**, **Bilgisayar animasyonu**, **Blender** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Bilgisayar Destekli Tasarım ve Animasyon Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Bilgisayar Destekli Tasarım ve Animasyon: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Bilgisayar Destekli Tasarım ve Animasyon: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Bilgisayar Destekli Tasarım ve Animasyon: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Bilgisayar Destekli Tasarım ve Animasyon: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Bilgisayar Destekli Tasarım ve Animasyon: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Bilgisayar Destekli Tasarım ve Animasyon: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
