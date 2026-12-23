[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Mühendislik Ortak Dersleri — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Mühendislik** | Engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 47.432.217 |
| 2 | **Kalkülüs** | Calculus | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Teknik resim** | Technical drawing | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 5.332 |
| 4 | **Sürgülü hesap cetveli** | Slide rule | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 2.215 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Mühendislik Ortak Dersleri"])
    B --> K1["Mühendislik"]
    K1 -.-> K1_1("Bilim")
    K1 -.-> K1_2("Matematik")
    B --> K2["Kalkülüs"]
    K2 -.-> K2_1("Sonsuz küçük")
    K2 -.-> K2_2("Geometri")
    B --> K3["Teknik resim"]
    K3 -.-> K3_1("Mühendis")
    K3 -.-> K3_2("Mimar")
    B --> K4["Sürgülü hesap cetveli"]
    K4 -.-> K4_1("Bilimsel hesap makinesi")
    K4 -.-> K4_2("Logaritma")
```

---

## 1. Mühendislik

![Mühendislik](../../assets/lessons/engineering.webp)

Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır. Mühendislik disiplini, her biri uygulamalı matematik, uygulamalı bilim ve uygulama türlerinin belirli alanlarına özel vurgu yapan, geniş bir yelpazede uzmanlaşmış mühendislik alanları’nı kapsar.

Modern anlamda mühendis, bilim insanlarının ürettiği teorik bilgiyi teknisyen ve ustaların uygulayabileceği pratik bilgiye dönüştüren kişidir. Demir yolları inşaat mühendisi Arthur Mellen Wellington'a göre mühendislik, "Beceriksiz birinin iki dolara kötü yaptığı bir şeyi bir dolara iyi yapma sanatıdır.".

**Maddenin ana başlıkları:** Tanım · Etimoloji · Mühendislik felsefesi · Mühendislik dalları · Disiplinlerarası mühendislik · Diğer mühendislik dalları

**Komşu kavramlar:**

- [Bilim](https://tr.wikipedia.org/wiki/Bilim) — Bilim veya ilim, nedensellik, merak ve amaç besleyen, olguları ve iddiaları deney, gözlem ve düşünce aracılığıyla sistematik bir şekilde inceleyen entelektüel ve uygulamalı disiplinler bütünüdür.
- [Matematik](https://tr.wikipedia.org/wiki/Matematik) — Matematik (Yunanca μάθημα máthēma, "bilgi, çalışma, öğrenme"); sayılar, felsefe, uzay ve fizik gibi konularla ilgilenir.
- [Antropoloji](https://tr.wikipedia.org/wiki/Antropoloji) — Antropoloji ya da insan bilimi, geçmiş ve günümüz topluluklarında yaşayan insanların çeşitli yönlerini inceleyen bilim dalı.
- [Arkeoloji](https://tr.wikipedia.org/wiki/Arkeoloji) — Arkeoloji, geçmişteki insan topluluklarının maddi kültür kalıntılarını (eser, alet, yapı, anıt, bitki ve hayvan kalıntıları, insan iskeleti vb.) bilimsel yöntemlerle ortaya çıkararak; tarih, sosyoloji, coğrafya,…
- [Astronomi](https://tr.wikipedia.org/wiki/Astronomi) — Astronomi veya gök bilimi, gök cisimlerini ve evrende meydana gelen fiziksel olguları inceleyen bir doğa bilimidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/M%C3%BChendislik) · CC BY-SA 4.0 — Görsel: Nicolás Pérez · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Maquina_vapor_Watt_ETSIIM.jpg)*

---

## 2. Kalkülüs

![Kalkülüs](../../assets/lessons/calculus.webp)

Başlangıçta sonsuz küçük hesap veya "sonsuz küçüklerin hesabı" olarak adlandırılan kalkülüs, geometrinin şekillerle çalışması ve cebrin aritmetik işlemlerin genellemelerinin incelenmesi gibi, kalkülüs sürekli değişimin matematiksel çalışmasıdır.

Kalkülüsün diferansiyel kalkülüs ve integral olmak üzere iki ana dalı vardır. Diferansiyel kalkülüs anlık değişim oranları ve eğrilerin eğimleriyle ilgiliyken, integral miktarların ve eğrilerin altındaki veya arasındaki alanların toplamıyla ilgilidir. Bu iki dal birbiriyle kalkülüsün temel teoremi ile ilişkilidir ve sonsuz dizilerin yakınsaması ve iyi tanımlanmış limite kadar sonsuz serilerin temel kavramlarını kullanır.

Matematik eğitiminde "hesap", temel olarak fonksiyonlar ve limitlerin incelenmesine ayrılmış temel matematiksel analiz derslerini ifade eder.

Kalkülüs, aslında "küçük çakıl taşı" anlamına gelen Latince bir kelimedir. Bu tür çakıl taşları, antik Roma'da kullanılan ulaşım araçlarının kat ettiği mesafeyi saymak (veya ölçmek) için kullanılırdı, kelimenin anlamı gelişti ve bugün genellikle bir hesaplama yöntemi anlamındadır. Bu nedenle, önermeler hesabı, Ricci kalkülüsü, değişimlerin kalkülüsü, lambda kalkülüsü ve proses kalkülüsü gibi belirli hesaplama yöntemlerini ve ilgili teorileri adlandırmada kullanılır.

Özellikle mühendislik alanında, tüm modellemelerin temelini ve fiziksel olaylarını matematiksel yani somut bir ortama çevirmek için kullanılır. İçerisinde fonksiyon, limit, türev, integral ve diziler gibi konuları içerir. Kalkülüsün temeli cebir, trigonometri ve analitik geometri konularının üzerine inşa edilmiştir.

**Maddenin ana başlıkları:** Geçmiş · Prensipler · Uygulamalar

**Komşu kavramlar:**

- [Sonsuz küçük](https://tr.wikipedia.org/wiki/Sonsuz_k%C3%BC%C3%A7%C3%BCk) — Sonsuz küçük (İngilizce: infinitesimal), matematikte sezgisel olarak mutlak değeri her pozitif reel sayıdan daha küçük olan ancak sıfırdan farklı bir niceliği ifade eden bir kavramdır.
- [Geometri](https://tr.wikipedia.org/wiki/Geometri) — Geometri (eski adı Hendese), matematiğin uzamsal ilişkiler ile ilgilenen alt dalıdır.
- [Aritmetik](https://tr.wikipedia.org/wiki/Aritmetik) — Aritmetik; matematiğin sayılar arasındaki ilişkiler ile sayıların problem çözmede kullanımı ile ilgilenen dalı.
- [Matematik](https://tr.wikipedia.org/wiki/Matematik) — Matematik (Yunanca μάθημα máthēma, "bilgi, çalışma, öğrenme"); sayılar, felsefe, uzay ve fizik gibi konularla ilgilenir.
- [Diferansiyel kalkülüs](https://tr.wikipedia.org/wiki/Diferansiyel_kalk%C3%BCl%C3%BCs) — Matematikte diferansiyel kalkülüs, fonksiyonların girdileri değiştikçe nasıl değiştiklerini konu alan bir kalkülüs alanıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kalk%C3%BCl%C3%BCs) · CC BY-SA 4.0 — Görsel: Leonid 2 · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Riemann_sqrt.svg)*

---

## 3. Teknik resim

![Teknik resim](../../assets/lessons/technical_drawing.webp)

Teknik resim, bir şeyin nasıl çalıştığını veya üretildiğini anlamak üzere yapılan çizim. Mühendisler ve mimarlar arasındaki iletişimi en kolay ve en doğru şekilde sağlaması açısından büyük öneme sahip teknik bir alfabedir. Temelde doğrular ve eğrilerin çeşitli şekillerde bir araya gelmesiyle oluşan teknik resim, yapılması istenen konstrüksiyon ve tasarımın kâğıt üzerinde tanımlanması sanatıdır.

Teknik resim, tasarımdan üretime, pazarlamadan kullanıma kadar bir ürünün başından geçen her aşamada ilgili kişilere yol gösterir. Teknik resim, ürünün malzemesini, nasıl imal edileceğini, boyutlarını, toleranslarını, yüzey kalitesini, sertlik değerlerini, ısıl işlemini vb. tüm imalat yöntemlerini daha sonrasında ürünün montajını, taşınmasını ve hatta kullanımını belirli kurallar ve standartlar çerçevesinde anlatır.

Daha önceleri çeşitli takımların (cıvata, somun ve sembol şablonları, aydınger kağıdı, iletki (minkale), gönyeler, kurşun kalemler, silgiler, resim kâğıtları, çini mürekkebi, resim masası, resim tahtası, cetvel, daire şablonu, pistole'ler (yay cetvelleri), yazı şablonları, rapido takımı, T cetveli (85 veya 100 cm), pergel takımı vs.) yardımıyla el ile çizilen teknik resimler, gelişen teknolojiye ayak uydurmuş ve günümüzde büyük bir oranda bilgisayarlarda CAD (Computer-Aided Design) programları yardımıyla çizilmektedir.

**Maddenin ana başlıkları:** CAD (Bilgisayarlı Tasarım) · CAM (Bilgisayarlı Üretim) · Teknik resimde kullanılan araçlar · Görüntüler

**Komşu kavramlar:**

- [Mühendis](https://tr.wikipedia.org/wiki/M%C3%BChendis) — Mühendisler, mühendisliğin uygulayıcıları olarak, işlevsel hedefleri ve gereksinimleri yerine getirmek için makineler, karmaşık sistemler, yapılar, aletler ve malzemeler icat eden, tasarlayan, analiz eden, inşa eden ve…
- [Mimar](https://tr.wikipedia.org/wiki/Mimar) — Mimar veya arkitekt, yapıları mimari ilkeler (sağlamlık, işlevsellik, estetik) doğrultusunda dizayn eden, bunu yaparken kullanıcı isteklerini göz önünde bulunduran ve genellikle yapım sürecini de kontrol eden,…
- [Tasarım](https://tr.wikipedia.org/wiki/Tasar%C4%B1m) — Tasarım, bir nesne, süreç veya sistem için kavram veya öneridir.
- [Cıvata](https://tr.wikipedia.org/wiki/C%C4%B1vata) — Cıvata, birbirine bağlanmak istenen parçaların üzerine delik açılıp ucuna somun takılarak sıkıştırılan bir bağlantı elemanıdır.
- [Aydınger kağıdı](https://tr.wikipedia.org/wiki/Ayd%C4%B1nger_ka%C4%9F%C4%B1d%C4%B1) — Aydınger kağıdı; kaygan yüzeyli, yarı saydam, genel olarak çizim yaparken ve yapılan çizimleri kopyalarken kullanılan özel bir kâğıt çeşididir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Teknik_resim) · CC BY-SA 4.0 — Görsel: Wedrey · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:AcotacionTecnico.svg)*

---

## 4. Sürgülü hesap cetveli

![Sürgülü hesap cetveli](../../assets/lessons/slide_rule.webp)

Sürgülü hesap cetveli, bilimsel hesap makinesinin yaygınlaşması ile 1976'da üretimi sonlanan, logaritma temeline dayanarak üretilmiş bir çeşit elle hesap yapma aracıdır.log⁡(x×y)=log⁡(x)+log⁡(y) log⁡(x/y)=log⁡(x)−log⁡(y)Bu iki temel logaritma formülünden hareketle icat edilmiştir. John Napier'in logaritma kavramını bulduğu (1614) kabul edilir. Çok geniş sayı aralığını çok küçük ölçekte gösterebilmeye yarayan logaritma cetvellerini Napier uzun yıllarını harcayarak yazmıştır. Edmund Günter, 1620 yılında logaritmik değerleri bir cetvele yerleştirmiş, pergel yardımı ile iki sayının uzunluklarını ölçüp, birbirine ekleyerek veya çıkararak logaritmayı çarpmada ve bölmede kullanmıştır. Aynı işi sürgülü hesap cetveli ile yapmayı İskoç keşiş ve matematikçi William Ougtred düşünmüştür. İki logaritma cetvelini üst üste koyup birbiri üzerinde kaydırarak, skala toplaması ve çıkarması yolu ile hesap yapılabilen sürgülü hesap cetvelini, 1632 senesinde icat etmiştir. Teknolojiye yenik düşene dek büyük sayıların çarpma ve bölme hesaplarında, virgülden sonra 2,3 basamak anlamlı ve doğru sonuç verebilecek biçimde kullanılmıştır.

Zamanla cetveller üzerine yeni skalalar eklenmiş ve çok fonksiyonlu cetveller ortaya çıkmıştır. Faber Castell'in 2/83 Novo Duplex ürünü (1974) en gelişmiş modellerdendir, üzerinde 140 çeşit hesap yapılabilmektedir.

**Komşu kavramlar:**

- [Bilimsel hesap makinesi](https://tr.wikipedia.org/wiki/Bilimsel_hesap_makinesi) — Bilimsel hesap makinesi bir tür elektronik hesap makinesidir.
- [Logaritma](https://tr.wikipedia.org/wiki/Logaritma) — Matematikte logaritma, üstel fonksiyonların tersi olan bir matematiksel fonksiyondur.
- [John Napier](https://tr.wikipedia.org/wiki/John_Napier) — John Napier veya latince Neper, (d. 1 Şubat 1550, Merchiston-Edinburgh - ö. 4 Nisan 1617, Merchiston Castle), Merchiston Baronu ve İskoçyalı bir matematikçi olan Napier, logaritmanın bulucusu olarak bilinir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/S%C3%BCrg%C3%BCl%C3%BC_hesap_cetveli) · CC BY-SA 4.0 — Görsel: ArnoldReinhold · CC BY 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sliderule.PickettN902T.agr.jpg)*

---

## 📝 Çalışma Soruları

1. **Mühendislik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Mühendislik** maddesinin «Tanım» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Mühendislik** ile **Bilim** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Kalkülüs** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Kalkülüs** maddesinin «Geçmiş» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Kalkülüs** ile **Sonsuz küçük** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Teknik resim** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Teknik resim** maddesinin «CAD (Bilgisayarlı Tasarım)» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Teknik resim** ile **Mühendis** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Sürgülü hesap cetveli** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Sürgülü hesap cetveli** ile **Bilimsel hesap makinesi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Mühendislik**, **Kalkülüs**, **Teknik resim**, **Sürgülü hesap cetveli** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Mühendislik Ortak Dersleri Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Mühendislik Ortak Dersleri: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Mühendislik Ortak Dersleri: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Mühendislik Ortak Dersleri: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Mühendislik Ortak Dersleri: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Mühendislik Ortak Dersleri: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Mühendislik Ortak Dersleri: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
