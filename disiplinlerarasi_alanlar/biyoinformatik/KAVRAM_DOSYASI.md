[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Biyoinformatik — Kavram Dosyası

> Bu dosya bölümün 3 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Biyoenformatik** | Bioinformatics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 1.268.921 |
| 2 | **DNA dizileme** | DNA sequencing | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 3.777.197 |
| 3 | **Filogenetik ağacı** | Phylogenetic tree | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 332.924 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Biyoinformatik"])
    B --> K1["Biyoenformatik"]
    K1 -.-> K1_1("Biyoloji")
    K1 -.-> K1_2("Moleküler biyoloji")
    B --> K2["DNA dizileme"]
    K2 -.-> K2_1("DNA")
    K2 -.-> K2_2("Adenin")
    B --> K3["Filogenetik ağacı"]
    K3 -.-> K3_1("Filogenetik")
    K3 -.-> K3_2("Genetik")
```

---

## 1. Biyoenformatik

![Biyoenformatik](../../assets/lessons/bioinformatics.webp)

Biyobilişim veya Biyoenformatik, biyolojinin çeşitli dalları, ancak özellikle moleküler biyoloji ile bilgisayar teknolojisini ve bununla ilişkili veri işleme aygıtlarını bünyesinde barındıran disiplinlerarası bir bilim alanıdır. Bir diğer tanımla, karmaşık biyolojik verilerin derlenmesi ve analiz edilmesi bilimidir. Modern yaşam bilimlerinde üretilen büyük ölçekli verilerin artmasıyla birlikte biyoenformatik, genomik, proteomik, transkriptomik ve sistem biyolojisi araştırmalarının temel bileşeni hâline gelmiştir. Biyoenformatik dünya genelinde bağımsız bir lisans, yüksek lisans ve doktora programı olarak okutulmaktadır. Türkiye'de biyoenformatik lisans düzeyinde verilen eğitim kapsamında, Kadir Has Üniversitesinde program 2013'te açılmış ve 2025'e kadar mezun vermeyi sürdürmüştür. Ayrıca birçok üniversitede de biyoenformatik yüksek lisans programları bulunmakta olup, moleküler biyoloji, genetik ve bilgisayar bilimi temelli dersleri içermektedir.

### 🔎 Tarihçe

1960'larda başlayan bilgisayar uygulamalarının biyolojide kullanılması girişimi, her iki alandaki teknolojik gelişime paralel olarak hızla ilerlemiş ve böylelikle ortaya çıkan Biyobilişim dalı bugün en popüler akademik ve endüstriyel sektörlerin başına geçmiştir. Biyoenformatik kavramı 1970'lerin sonunda moleküler dizilerin bilgisayarlarla karşılaştırılmaya başlanmasıyla doğmuştur. Paulien Hogeweg ve Ben Hesper, terimi ilk kez 1970'lerde biyolojik sistemlerin enformasyon süreçlerini tanımlamak için kullanmıştır. 1980'lerde DNA dizileme teknolojilerinin gelişmesi, 1990'larda ise İnsan Genomu Projesi'nin başlaması biyoenformatiğe olan ihtiyacı hızla artırmıştır. Bilgisayarların moleküler biyolojide kullanımı üç boyutlu moleküler yapıların grafik temsili, moleküler dizilimler ve üç boyutlu moleküler yapı veritabanları oluşturulması ile başlamıştır.

### 🔎 Amaçlar

Biyoenformatiğin temel amaçları şunlardır:

Biyolojik verilerin standartlaştırılması ve depolanması

Genom, protein, RNA ve metabolik ağlar gibi sistemlerin analiz edilmesi

Moleküler diziler arasındaki ilişkilerin belirlenmesi

Gen ve protein fonksiyonlarının tahmin edilmesi

Büyük ölçekli omics verilerinin yorumlanması

**Maddenin ana başlıkları:** Tarihçe · Amaçlar · Uygulama alanları · Kullanılan araçlar ve veritabanları · Çalışma alanları

**Komşu kavramlar:**

- [Biyoloji](https://tr.wikipedia.org/wiki/Biyoloji) — Biyoloji ya da dirim bilimi, yaşamın bilimsel olarak incelenmesidir.
- [Moleküler biyoloji](https://tr.wikipedia.org/wiki/Molek%C3%BCler_biyoloji) — Moleküler biyoloji, canlılardaki olayları moleküler seviyede inceleyen biyoloji dalıdır.
- [Kadir Has Üniversitesi](https://tr.wikipedia.org/wiki/Kadir_Has_%C3%9Cniversitesi) — Kadir Has Üniversitesi (KHAS), İstanbul'un Fatih ilçesinde, Haliç kıyısında yer alan bir vakıf üniversitesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Biyoenformatik) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Genome_viewer_screenshot_small.png)*

---

## 2. DNA dizileme

![DNA dizileme](../../assets/lessons/dna_sequencing.webp)

DNA dizilemesi, bir DNA molekülündeki nükleotit bazlarının (adenin, guanin, sitozin ve timin) sırasının belirlenmesidir.

DNA dizilerinin bilinmesi temel biyoloji, biyoteknoloji, adli bilim, viroloji ve tıbbi tanı koyma gibi pek çok sahada vazgeçilmez hâle gelmiştir. DNA dizilemesi biyolojik araştırma ve keşifleri çok hızlandırmıştır. Sağlıklı ve mutasyona uğramış DNA dizilerinin karşılaştırılması, hasta tedavisine rehberlik edebilir, çeşitli kanserler dahil olmak üzere farklı hastalıkları teşhis edebilir, antikor repertuarını karakterize etmek için kullanılabilir. Modern DNA dizileme teknolojilerin mümkün kıldığı hızlı DNA dizileme sayesinde İnsan Genom Projesi'nde insan genomunun dizilenebilmiştir. Benzer projelerle pek çok hayvan, bitki ve mikrop genomunun tam dizisi üretilebilmiştir.

İlk DNA dizileri 1970'lerin başlarında üniversite araştırmacıları tarafından iki-boyutlu kromatografiye dayanan zahmetli yöntemlerle elde edilmiştir. DNA dizileyici, DNA dizileme sürecini otomatikleştirmek için kullanılan bilimsel bir araçtır. Bu aracı kullanılarak, floresan-tabanlı dizileme yöntemlerinin geliştirilmesinin ardından, DNA dizilemesi daha kolay ve çok daha hızlı hale gelmiştir.

### 🔎 Uygulamalar

Moleküler biyolojide dizileme, genomu ve kodladığı proteinleri incelemek için kullanılır. Araştırmacıların dizilemeyi kullanarak elde ettikleri bilgiler, genlerdeki ve kodlamayan DNA'daki değişiklikleri tanımlamalarına ve potansiyel ilaç hedeflerini belirlemelerine olanak tanır.

Belirli bir ortamda bulunan organizmaları bilmek ekoloji, epidemiyoloji ve mikrobiyoloji araştırmaları için gereklidir. Bu nedenle metagenomik alanı, örneğin bir su kütlesi, atık su veya diğer kaynaklardan sürüntü numunelerinde bulunan organizmaların tanımlanmasını içerir.

1984'te Alec Jeffreys, ailelerdeki genetik hastalıkları incelerken, DNA'nın tekrarlayan modellerinin ve değişken sayıda ardışık tekrarların (VNTR'ler) her insanda mevcut olduğunu fark etti.

Çoğu virüs, ışık mikroskobuyla görülemeyecek kadar küçüktür, bu nedenle dizeleme, virüsü tanımlamak ve incelemek için virolojinin anlaşılmasına yardımcı olur.

### 🔎 Tarih

1869 yılında, deoksiribonükleik asit (DNA) Friedrich Miescher tarafından keşfedildi ve izole edilmiştir. Yaşamın genetik planını DNA'nın değil proteinlerin tuttuğu düşünülmüştür. Buna bağlı olarak daha sonra saflaştırılmış DNA'nın bir bakteri türünü diğerine dönüştürebileceğini, Oswald Avery, Colin MacLeod ve Maclyn McCarty'nin deneyleri sonucunda bu düşünceler değişmişti. İlk kez DNA'nın hücrelerin özelliklerini dönüştürebildiği gösterilmiştir.

1953 yılında James Watson ve Francis Crick, Rosalind Franklin tarafından incelenen kristalize X-ışını yapılarına dayanan çift sarmallı DNA modelini önerdiler. Modele göre DNA, birbirinin etrafına dolanmış, zıt yönlerde uzanan ve hidrojen bağları ile birbirine bağlanmış iki nükleotit zincirinden oluşur. Adenin (A), sitozin (C), guanin (G) ve timin (T) olmak üzere her iplikçik dört tamamlayıcı nükleotitten oluşur.

**Maddenin ana başlıkları:** Uygulamalar · Tarih · Maxam - Gilbert dizilemesi · Zincir sonlandırma yöntemleri · Amplifikasyon ve klonal seleksiyon · Yüksek hacimli dizileme · Gelecek yöntemler · DNA dizilemesinde önemli aşamalar

**Komşu kavramlar:**

- [DNA](https://tr.wikipedia.org/wiki/DNA) — Deoksiribonükleik asit veya kısaca DNA, tüm organizmaların ve bazı virüslerin canlılık işlevleri ve biyolojik gelişmeleri için gerekli olan genetik talimatları taşıyan bir nükleik asittir.
- [Adenin](https://tr.wikipedia.org/wiki/Adenin) — Adenin, toplam iki tane olan pürin bazlarından biri olan moleküldür.
- [Guanin](https://tr.wikipedia.org/wiki/Guanin) — Guanin (IUPAC ID: 2-amino-1H-purin-6(9H)-one) DNA ve RNA nükleik asitlerinde bulunan bir moleküldür.
- [Sitozin](https://tr.wikipedia.org/wiki/Sitozin) — Sitozin (C) (2-oksi-4-aminopirimidin ya da 4-amino-2(1H)-pirimidinon) guanin, adenin ve timin (RNA'da urasil) ile beraber DNA ve RNA'daki temel azotlu bazlardan biri olan moleküldür.
- [Timin](https://tr.wikipedia.org/wiki/Timin) — Timin (C5H6N2O2, 5-metilurasil), DNA'daki nükleik asitlerin bazlarından biri olan moleküldür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/DNA_dizileme) · CC BY-SA 4.0 — Görsel: Original: Darekk2, SVG: Palosirkka · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hybridogenesis_in_water_frogs_gametes.svg)*

---

## 3. Filogenetik ağacı

![Filogenetik ağacı](../../assets/lessons/phylogenetic_tree.webp)

Bir filogenetik ağaç veya evrim ağacı, farklı biyolojik türler veya ortak bir atası olan diğer varlıkların arasındaki evrimsel ilişkileri gösteren bir grafik ağaçtır. Bir filogenetik ağaçta, iki dalın ayrıldığı her bir düğüm noktası altsoyların ortak atasını temsil etmektedir. Bazı ağaçların dal uzunlukları alt türlerin birbirinden evrimsel olarak ayrışma zamanı ile ilişkilidir. Her düğüm bir takson, yani bir taksonomi birimidir. İç düğümler geçmişte var olmuş taksonlara ait olup doğrudan gözlemlenemeyeceği için hipotetik taksonlar olarak adlandırılır.

**Komşu kavramlar:**

- [Filogenetik](https://tr.wikipedia.org/wiki/Filogenetik) — Filogenetik, biyolojide çeşitli organizma grupları (örneğin türler veya topluluklar) arasındaki evrimsel ilişkinin araştırmasıdır.
- [Genetik](https://tr.wikipedia.org/wiki/Genetik) — Genetik ya da kalıtım bilimi, biyolojinin organizmalardaki kalıtım ve genetik varyasyonu inceleyen bir dalıdır.
- [Evrim](https://tr.wikipedia.org/wiki/Evrim) — Evrim, popülasyondaki gen ve özellik dağılımının nesiller içerisinde seçilim baskısıyla değişmesidir.
- [Biyoloji](https://tr.wikipedia.org/wiki/Biyoloji) — Biyoloji ya da dirim bilimi, yaşamın bilimsel olarak incelenmesidir.
- [Tür](https://tr.wikipedia.org/wiki/T%C3%BCr) — Tür, ortak özellikler taşıyan ve çiftleştiğinde verimli döller verebilen, aynı veya yakın gen havuzunda bulunan biyolojik gruptur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Filogenetik_a%C4%9Fac%C4%B1) · CC BY-SA 4.0 — Görsel: Charles Darwin · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Darwin_tree.png)*

---

## 📝 Çalışma Soruları

1. **Biyoenformatik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Biyoenformatik** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Biyoenformatik** ile **Biyoloji** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **DNA dizileme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **DNA dizileme** maddesinin «Uygulamalar» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **DNA dizileme** ile **DNA** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Filogenetik ağacı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Filogenetik ağacı** ile **Filogenetik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Biyoenformatik**, **DNA dizileme**, **Filogenetik ağacı** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Biyoinformatik Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Biyoinformatik: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Biyoinformatik: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Biyoinformatik: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Sentetik Genomik, Minimal Hücre Tasarımı ve Genetik Devre Mühendisliği](04_Arastirma_ve_Bitirme/arastirma_sentetik_genomik_ve_metabolik_muhendislik.md)
- [Lisansüstü ve Akademik Kariyer — Biyoinformatik: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Biyoinformatik: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
