[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 İmalat Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **İmalat mühendisliği** | Manufacturing engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 737.644 |
| 2 | **Sayısal kontrol** | Computer numerical control | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Torna tezgâhı** | Lathe | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Kaynak** | Welding | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 911.718 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["İmalat Mühendisliği"])
    B --> K1["İmalat mühendisliği"]
    K1 -.-> K1_1("Mühendislik")
    K1 -.-> K1_2("Avrupa")
    B --> K2["Sayısal kontrol"]
    K2 -.-> K2_1("İngilizce")
    K2 -.-> K2_2("Matkap")
    B --> K3["Torna tezgâhı"]
    K3 -.-> K3_1("Metal")
    B --> K4["Kaynak"]
    K4 -.-> K4_1("Kaynak")
    K4 -.-> K4_2("Metal")
```

---

## 1. İmalat mühendisliği

![İmalat mühendisliği](../../assets/lessons/manufacturing_engineering.webp)

İmalat mühendisliği veya diğer adıyla üretim mühendisliği temel olarak, soyut halde bulunan tasarımı en nitelikli, en hızlı ve en düşük maliyetle somut hale getirme becerisini kazandırmayı amaçlayan mühendislik dalıdır. Üretim Mühendisliği,

“Manufacturing Engineering” (A.B.D) veya “Production Engineering” (Avrupa) isimleri ile dünyada yıllardır var olan bir meslektir. Türkiye'de ise ilk defa İstanbul Teknik Üniversitesi Makina Fakültesi bünyesinde açılmıştır.

**Komşu kavramlar:**

- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.
- [Avrupa](https://tr.wikipedia.org/wiki/Avrupa) — Avrupa, kuzeyde Arktik Okyanusu, batıda Atlantik Okyanusu, güneyde Akdeniz ve doğuda Asya ile çevrili bir kıtadır.
- [Meslek](https://tr.wikipedia.org/wiki/Meslek) — Meslek, insan yaşamını sürdürebilmek için yaptığı ve genellikle yoğun bir eğitim, çalışmayı gerektiren sürecin sonunda kişilerin kazandığı unvanın adıdır.
- [İstanbul Teknik Üniversitesi](https://tr.wikipedia.org/wiki/%C4%B0stanbul_Teknik_%C3%9Cniversitesi) — İstanbul Teknik Üniversitesi (İTÜ) (İngilizce: İstanbul Technical University), kökleri 1773 yılına dayanan ve İstanbul'da yer alan bir devlet üniversitesidir.
- [İstanbul Teknik Üniversitesi Makina Fakültesi](https://tr.wikipedia.org/wiki/%C4%B0stanbul_Teknik_%C3%9Cniversitesi_Makina_Fak%C3%BCltesi) — İTÜ Makina Fakültesi bugünkü adını 1944 yılında almıştır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C4%B0malat_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: Howard R. Hollem · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:B-24_bomber_at_Willow_Run.jpg)*

---

## 2. Sayısal kontrol

![Sayısal kontrol](../../assets/lessons/numerical_control.webp)

Sayısal kontrol (İngilizce: numerical control, NC) veya tam ismi ile bilgisayarlı sayısal kontrol (İngilizce: computer numerical control, CNC), işleme takımlarının (matkaplar, delme takımları, torna tezgâhları gibi) ve 3B yazıcıların bir bilgisayar aracılığıyla otomatik olarak kontrol edilerek şekil verilecek iş parçasının üzerinde operasyonda bulunan talaşlı ve talaşsız imalat işlemidir. Bir CNC makinesi, kodlar ile programlanmış talimatı takip ederek manuel bir operatöre ihtiyaç duymadan, spesifikasyonları karşılamak için belli bir malzeme bazındaki iş parçasını (metal, plastik, ahşap, seramik veya kompozit gibi) istenilen şekle gelene kadar işler.

Bir CNC makinesi, programlanmış talimatlarına göre bir bilgisayar tarafından kontrol edilen, birden çok motora sahip ve hassas manevra kabiliyetine sahip bir platformdur. Programlanmış talimatlar, G-kodu ve M-kodu gibi makine kontrol kodlarının sıralı bir programı biçiminde, bir CNC makinesine yazılıp gönderilir ve ardından işlem başlatılır. Talimatlar, bir kişi tarafından veya çoğunlukla bilgisayar destekli üretim (CAM) yazılımı ile yazılabilir. Yine G-kodlarını kullanan 3B yazıcılar söz konusu iken, talimatlar oluşturulmadan önce yazdırılacak obje "dilimlenir".

CNC'nin, manuel olarak (el çarkları veya kollar gibi cihazları kullanarak) veya önceden üretilmiş model kılavuzları (kamlar) tarafından mekanik olarak kontrol edilmesi bilgisayarlı olmayan diğer makinelere göre büyük bir gelişmedir. Modern CNC sistemlerinde, mekanik bir objenin tasarımı ve üretimi son derece otomatiktir.

Ayarlama, ölçü, kontrolü, manuel hareket, v.b. gibi zaman harcayan işlemler olmadığından çok seridir.

### 🔎 Geçmiş

İlk NC makineleri fikri, II. Dünya Savaşı'nın sonlarına doğru Pasifik Cephesi'ndeki Birleşik Devletler Hava Kuvvetleri'ne bağlı savaş uçaklarının parçalarını hızlı imal etmek amacıyla, dönemin ABD Hükûmetinin yazılı emri ile ortaya çıkmış; Hükûmetin görevlendirdiği Parsons Corporation ve Massachusetts Teknoloji Enstitüsü kurumlarının bilimcileri ve mühendislerinin ortak AR-GE çalışması başlatması sonucu ilk NC makineleri üretilmiştir. Savaşın bitişi ile ihtiyaç duyulmayan NC makineleri, artık seri üretim için bir ümit olarak görüldü ve 1952'de ilk, fabrika için kullanılacak olan NC makinesi Cincinnati-Hydrotel üretilerek alanındaki ilk başarıya imza attı.

NC'nin doğuşu genellikle Traverse City, Michigan'deki Parsons Corp.'ta çalışan John T. Parsons ve Frank L. Stulen'e atfedilir.

### 🔎 Temel kullanımı

Sistem, minimum iki eksen (X ve Y) ve sabit veya hareketli iş milinden oluşmaktadır.

Hareketli değişen platformun konumu, son derece hassas hareketler sağlamak için doğrudan tahrikli step veya servo motorları veya daha eski tasarımlarda kullanılan bir dizi kademeli vites aracılığıyla sağlanır. Açık döngü kontrolü, kuvvetler yeterince küçük tutulduğu ve hızlar çok büyük olmadığı sürece çalışır. Ticari metal işleme makinelerinde talep edilen doğruluğu, hızı ve tekrarlanabilirliği sağlamak için kapalı döngü kontrolleri standartdır. Bir değişiklik genellikle operatörün güvenli çalışma ortamı ve çalışma alanından yeterince uzakta olmasını sağlamak için ek güvenlik kilitleri getirilerek, tüm mekanizma (bir güvenlik önlemi olarak) büyük bir kutu içine alındı. Günümüzde üretilen yeni CNC sistemlerinin birçoğu %100 elektronik olarak kontrol edilmektedir.

**Maddenin ana başlıkları:** Geçmiş · CNC makinelerinin örnekleri · Temel kullanımı

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Matkap](https://tr.wikipedia.org/wiki/Matkap) — Matkap veya delgi, temel olarak delik delme, ek olarak havşa açma işlemleri için kullanılan, iki kesme kenarına sahip bir kesici takım türüdür.
- [Kod](https://tr.wikipedia.org/wiki/Kod) — Haber ve bilgiler gönderilirken iletişimde kolaylık sağlamak amacıyla bazen, mesajda kullanılan harf, sözcük ya da sözcük grupları belirli bir kurala göre başka simgelerle değiştirilir.
- [Metal](https://tr.wikipedia.org/wiki/Metal) — Metal (Latince: metallum, Yunanca: μέταλλον metallon), yüksek elektrik ve ısı iletkenliğine, kendine özgü parlaklığa ve kolay şekillendirilebilme özelliğine sahip; katyon oluşturma eğilimi yüksek olan ve oksijenle…
- [Plastik](https://tr.wikipedia.org/wiki/Plastik) — Plastik; karbon (C), hidrojen (H), oksijen (O), azot (N) ve diğer organik ya da inorganik elementlerin oluşturduğu monomer adı verilen; basit yapıdaki moleküllü gruplardaki bağın koparılarak polimer adı verilen uzun ve…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Say%C4%B1sal_kontrol) · CC BY-SA 4.0 — Görsel: Elma Verhouden · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CNC_machine.jpg)*

---

## 3. Torna tezgâhı

![Torna tezgâhı](../../assets/lessons/lathe.webp)

Torna, (en. lathe) kendi ekseni etrafında dönmekte olan metal bir iş parçası üzerinden doğrusal hareket eden bir kesici takım yardımıyla talaş kaldırma işlemine tornalama, bu işin yapıldığı tezgâha ise torna tezgâhı veya kısaca torna denir.

Torna tezgahları ağaç tornalama, metal işleme, metal sıvama, termal püskürtme, parça ıslahı ve cam işlemede kullanılır.

Torna tezgahının en iyi bilinen tasarımı çanak çömlek yapımında çömlek çamurunu şekillendirmek için kullanılan çömlekçi çarkı’dır.

En uygun şekilde donatılmış tornalar aynı zamanda katı malzemeleri döndürerek düz silindirik yüzeylerin yapımında ve vida dişleri açmada veya helis yüzeyler yapımında da kullanılır.

Çıtalarla inanılmaz karmaşıklıkta üç boyutlu katılar yapılabilir.

İş parçası genellikle bir veya iki punta tarafından tutulur ve bunlardan en az biri farklı iş parçası uzunluklarına uyum sağlamak için genelde yatay hareket ettirilir. İş parçası torna aynası veya pens kullanılarak veya kelepçelerle veya dog clutch’ı kullanılıp sabitlenerek de dönme ekseni etrafında döndürülebilir.

Torna, Sanayi Devrimi için çok önemlidir. Takım tezgâhlarının annesi olarak kabul edilir.

Ağaç işleme tornası en eski torna çeşididir. Diğer tüm çeşitler bu basit torna tezgahlarından türetilmiştir. Malzeme ile operatör arasında ayarlanabilir bir yatay metal ray (alet dayanağı) genellikle elde tutulan şekillendirme aletlerinin konumlandırılmasını sağlar. Şekillendirmeden sonra metal şekillendirme aletleriyle yapılan yüzeyi düzleştirmek için hala dönmekte olan nesneye zımpara kağıdını bastırma ve kaydırma da uygulanır.

### 🔎 Kullanımı

Torna tezgahları ağaç tornalama, metal işleme, metal sıvama, termal püskürtme, parça ıslahı ve cam işlemede kullanılır.

Torna tezgahının en iyi bilinen tasarımı çanak çömlek yapımında çömlek çamurunu şekillendirmek için kullanılan çömlekçi çarkı’dır.

En uygun şekilde donatılmış tornalar aynı zamanda katı malzemeleri döndürerek düz silindirik yüzeylerin yapımında ve vida dişleri açmada veya helis yüzeyler yapımında da kullanılır.

Çıtalarla inanılmaz karmaşıklıkta üç boyutlu katılar yapılabilir.

İş parçası genellikle bir veya iki punta tarafından tutulur ve bunlardan en az biri farklı iş parçası uzunluklarına uyum sağlamak için genelde yatay hareket ettirilir. İş parçası torna aynası veya pens kullanılarak veya kelepçelerle veya dog clutch’ı kullanılıp sabitlenerek de dönme ekseni etrafında döndürülebilir.

### 🔎 Başlıca kategoriler

Ağaç işleme tornası en eski torna çeşididir. Diğer tüm çeşitler bu basit torna tezgahlarından türetilmiştir. Malzeme ile operatör arasında ayarlanabilir bir yatay metal ray (alet dayanağı) genellikle elde tutulan şekillendirme aletlerinin konumlandırılmasını sağlar. Şekillendirmeden sonra metal şekillendirme aletleriyle yapılan yüzeyi düzleştirmek için hala dönmekte olan nesneye zımpara kağıdını bastırma ve kaydırma da uygulanır. Operatörlerin ellerinin dönen ahşapla arasına girmesi güvensiz olabileceğinden alet desteği genellikle zımparalama sırasında çıkarılır.

Kase ve tabak gibi cisimler yapmak için ağaç işleme tornası kullanılır. Kase veya plakanın torna tezgahının bir tarafından altta tutulması gerekir. Genellikle mile tutturulan metal bir alın plakasına tutturulur.

**Maddenin ana başlıkları:** Kullanımı · Tarih · Başlıca kategoriler

**Komşu kavramlar:**

- [Metal](https://tr.wikipedia.org/wiki/Metal) — Metal (Latince: metallum, Yunanca: μέταλλον metallon), yüksek elektrik ve ısı iletkenliğine, kendine özgü parlaklığa ve kolay şekillendirilebilme özelliğine sahip; katyon oluşturma eğilimi yüksek olan ve oksijenle…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Torna_tezg%C3%A2h%C4%B1) · CC BY-SA 4.0 — Görsel: Glenn McKechnie · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:HwacheonCentreLathe_460x1000.jpg)*

---

## 4. Kaynak

![Kaynak](../../assets/lessons/welding.webp)

Kaynak, malzemeleri, genellikle metalleri veya termoplastikleri, esas olarak parçaları birbirine eritmek ve soğumalarını sağlamak için yüksek sıcaklık kullanarak birleştiren bir üretim sürecidir ve füzyona neden olur. Yaygın alternatif yöntemler arasında, ısı olmadan bağlanan malzemeleri eritmek için kimyasallar kullanan çözücü kaynak (termoplastikler) ve basınç, soğuk kaynak ve difüzyon bağlama gibi erimeden bağlanan katı hal kaynak işlemleri vardır.

Metal kaynağı, ana metali eritmeyen ve bunun yerine bağlarını sağlamlaştırmak için dolgu metalinin akmasını gerektiren lehimleme ve havyalama gibi alçak sıcaklıktaki bağlama tekniklerinden farklıdır.

Kaynakta temel metali eritmenin yanı sıra, genellikle birleşme noktasına, temel malzemeden daha sağlam olabilen birleşme noktası oluşturmak için soğuyan bir erimiş malzeme havuzu (kaynak havuzu) oluşturmak üzere bir dolgu malzemesi eklenir. Kaynak ayrıca, dolgu metallerini veya erimiş metalleri kirlenmekten veya oksitlenmekten korumak için kalkan biçimi gerektirir.

Kaynak için gaz alevi (kimyasal), elektrik arkı (elektrik), lazer, elektron ışını, sürtünme ve ultrason gibi birçok farklı enerji kaynağı kullanılabilir. Genellikle sanayi işlemi olsa da kaynak, açık havada, su altında ve uzayda olmak üzere birçok farklı ortamda gerçekleştirilebilir. Kaynak tehlikeli bir iştir ve yanıklardan, elektrik çarpmasından, görme hasarından, zehirli gazların ve dumanların solunmasından ve yoğun ultraviyole radyasyona maruz kalmaktan kaçınmak için önlemler alınması gerekir.

### 🔎 Kaynak yöntemleri

Bu yöntemde kaynak yapmak için, kaynak elektrodu (dolgu metali) ve ana malzeme arasında bir güç kaynağı kullanılarak elektrik arkı yaratılır. Bu yöntemde doğru (DC) veya alternatif (AC) akım çeşitlerinin her ikisi de kullanılabilir. Bu yöntemde kaynak yapılan bölge bazı durumlarda, koruma gazı olarak da bilinen bir gaz ile korunarak elektrik ark kaynağı yapılır.

Kaynak yerinin bir gaz atmosferiyle korunması sonucu yapılan ark kaynağına gazaltı ya da koruyucu gaz kaynağı adı verilir. Başlıca türleri MIG-MAG ve WIG (TIG) gazaltı ark kaynak teknikleridir. Bu kaynak türünde koruyucu gaz olarak Argon ve Helyum gibi soy gazlar kullanan MIG (İngilizce; Metal Inert Gas) kaynak tekniği ile koruyucu gaz olarak aktif bir gaz olan karbondioksit kullanan MAG (İngilizce; Metal Active Gas) teknikleri en yoğun olarak kullanılır.

### 🔎 Geometri

Kaynak yapılacak parçalar, çeşitli şekillerde kaynak işlemi için geometrik olarak hazırlanabilir. Beş temel kaynak ekleme tipi vardır; alın ekleme, bindirmeli ekleme, köşe ekleme, kaynak ağzı ile ekleme ve T-ekleme. Parçanın şekline göre farklı varyasyonlar da vardır; örneğin çift-V ekleme gibi. Tek-U ve çift-U şeklinde kaynak ağzı açılarak yapılan eklemeler de sıklıkla kullanılır ve V tipi kaynak ağızlarına benzerdir. Bindirmeli eklemeler genelde parça kalınlığına bağlı olarak kullanılır, bazı ince parçalarda bindirmeli ekleme yapmak zorunlu hâle gelebilir.

Kaynak işleminin tam olarak gerçekleşmesi için, sıklıkla özel ekleme yöntemleri de kullanılmaktadır. Örneğin, direnç kaynağı, lazer ışın kaynağı ve elektron ışın kaynağında en iyi performansı bindirmeli ekleme verir.

**Maddenin ana başlıkları:** Kaynak yöntemleri · Geometri · Kalite

**Komşu kavramlar:**

- [Kaynak](https://tr.wikipedia.org/wiki/Kaynak) — Kaynak (imalat); metal veya plastik mühendislik malzemelerinin kalıcı olarak birleştirilmesi için uygulanan imalat yöntemi.
- [Metal](https://tr.wikipedia.org/wiki/Metal) — Metal (Latince: metallum, Yunanca: μέταλλον metallon), yüksek elektrik ve ısı iletkenliğine, kendine özgü parlaklığa ve kolay şekillendirilebilme özelliğine sahip; katyon oluşturma eğilimi yüksek olan ve oksijenle…
- [Termoplastik](https://tr.wikipedia.org/wiki/Termoplastik) — Termoplastik veya ısıyla yumuşayan plastik belirli sıcaklıkta bükülebilir veya kalıplanabilir hale gelen ve soğuduktan sonra katılaşan bir plastik polimer malzemedir.
- [Plastik](https://tr.wikipedia.org/wiki/Plastik) — Plastik; karbon (C), hidrojen (H), oksijen (O), azot (N) ve diğer organik ya da inorganik elementlerin oluşturduğu monomer adı verilen; basit yapıdaki moleküllü gruplardaki bağın koparılarak polimer adı verilen uzun ve…
- [Basınç](https://tr.wikipedia.org/wiki/Bas%C4%B1n%C3%A7) — Basınç, bir yüzey üzerine etkide bulunan dik kuvvetin, birim alana düşen miktarıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kaynak_%28imalat%29) · CC BY-SA 4.0 — Görsel: Weldscientist · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:G502_Overhead.jpg)*

---

## 📝 Çalışma Soruları

1. **İmalat mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **İmalat mühendisliği** ile **Mühendislik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Sayısal kontrol** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Sayısal kontrol** maddesinin «Geçmiş» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Sayısal kontrol** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Torna tezgâhı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Torna tezgâhı** maddesinin «Kullanımı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Torna tezgâhı** ile **Metal** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Kaynak** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Kaynak** maddesinin «Kaynak yöntemleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Kaynak** ile **Kaynak** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **İmalat mühendisliği**, **Sayısal kontrol**, **Torna tezgâhı**, **Kaynak** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — İmalat Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — İmalat Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — İmalat Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İmalat Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — İmalat Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — İmalat Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — İmalat Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
