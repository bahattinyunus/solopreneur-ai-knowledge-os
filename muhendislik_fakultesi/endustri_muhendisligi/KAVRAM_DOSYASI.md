[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Endüstri Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Endüstri mühendisliği** | Industrial engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 208.680 |
| 2 | **Montaj hattı** | Assembly line | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 15.871 |
| 3 | **Kanban** | Kanban | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 4.915 |
| 4 | **Gantt çizelgesi** | Gantt chart | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 2.884 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Endüstri Mühendisliği"])
    B --> K1["Endüstri mühendisliği"]
    K1 -.-> K1_1("İngilizce")
    K1 -.-> K1_2("Enerji")
    B --> K2["Montaj hattı"]
    K2 -.-> K2_1("Mühendislik")
    K2 -.-> K2_2("Türkçe")
    B --> K3["Kanban"]
    K3 -.-> K3_1("Tam Zamanında")
    K3 -.-> K3_2("Tam zamanında")
    B --> K4["Gantt çizelgesi"]
    K4 -.-> K4_1("Çizelge")
    K4 -.-> K4_2("Henry Gantt")
```

---

## 1. Endüstri mühendisliği

![Endüstri mühendisliği](../../assets/lessons/industrial_engineering.webp)

Endüstri mühendisliği ya da sanayi mühendisliği (İngilizce: Industrial engineering), insan, malzeme ve makineden oluşan bütünleşik sistemlerin kuruluş ve devamlılığının yönetimi ile ilgilenen mühendislik dalıdır. Endüstri mühendisleri, diğer mühendislik dallarının birçoğunun derslerini de alıp, üzerine işletme, yönetim, üretim, ekonomi ve endüstri mühendisliğine özel derslerle birlikte diğer mühendislik alanlarının yöneticilik yetkisine sahip mühendislik dalı.

Çalışmalarında matematik, fen bilimleri ve sosyal bilimlerdeki özel bilgi ve becerileri mühendislik analiz ve tasarım ilke yöntemleriyle birleştirerek, bu sistemlerden elde edilecek sonuçları belirleyip, kestirerek değerlendiren ve disiplinlerüstü bir yaklaşım sergileyen endüstri mühendisleri, zaman, para, malzeme, enerji gibi kaynakların verimli kullanımına ve mühendislik hizmetlerinin kalitesini artırmaya yönelik çalışmalarda bulunur.

Endüstri mühendisliği diğer mühendislik dallarından farklı bir yapıya ve düşünce sistemine sahiptir. En önemli fark endüstri mühendisliğinin parçayı değil bütünü göz önüne alarak çalışması, sistemin bütünüyle ilgilenmesidir. İkinci önemli fark ise her türlü uygulamada insan faktörünü dikkate almasıdır. Bu sebeplerden dolayı temel doğa bilimleriyle olan ilişkisinin yanında sosyal bilimlerle de iç içedir.

### 🔎 Tarihçe

Endüstri mühendisliği ile ilgili kavramların ortaya çıkması ve yaygın olarak kullanılmaya başlanması 19. yy.'ın başlarına kadar gitmektedir. Kapitalist ekonominin öncüsü olarak bilinen Adam Smith, Ulusların Zenginliği adlı eserinde işbölümünün öneminden ve faydalarından bahsetmiştir. Adam Smith'e göre her bir işçinin birçok değil de, sadece özel bir hareket üzerinde yoğunlaşması, üretimdeki verimliliğin artmasında çok büyük öneme sahiptir. 1832'de Charles Babbage da "Makina İktisadı ve İmalatçılar Üzerine" adlı kitabında işbölümü, organizasyon çizelgesi ve işçi ilişkileri gibi konuları incelemiştir. Bu çalışmalar endüstri mühendisliğinin temel almış olduğu birtakım kavramlara değinmiş olmasına rağmen, endüstri mühendisliği asıl Frederick Winslow Taylor'ın yapmış olduğu çalışmalar sayesinde belli bir yere gelmiş ve asıl şeklini almıştır.

### 🔎 Dersler

Temel mühendislik eğitimleri yanında, yöneylem araştırması, üretim sistemleri, üretim planlama, stokastik modelleme, tedarik zinciri yönetimi, modelleme ve optimizasyon yöntemleri, yönetim ve organizasyon, kalite yönetimi, benzetim, iş ve zaman etüdü, iş güvenliği,insan kaynakları yönetimi, proje yönetimi, girişimcilik ve fizibilite etüdü, yönetim bilişim sistemleri, üniversitelerdeki endüstri mühendisliği bölümlerinin başlıca derslerindendir.

**Maddenin ana başlıkları:** Tarihçe · Dersler · Endüstri mühendisliği ilgi alanları

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Enerji](https://tr.wikipedia.org/wiki/Enerji) — Fizikte enerji (Antik Yunanca ἐνέργεια (enérgeia) 'aktivite'den gelir), bir cisime veya fiziksel bir sisteme aktarılan, işin performansında ve ısı ve ışık biçiminde tanınabilen niceliksel özelliktir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/End%C3%BCstri_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: vicwag · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Industrial_Engineer_Working.jpg)*

---

## 2. Montaj hattı

![Montaj hattı](../../assets/lessons/assembly_line.webp)

Montaj hattı, fiziksel ürün üreten işletmelerde, parçaların birleştirilerek nihai ürüne dönüştürüldüğü, genellikle hareketli bir bant veya konveyör sistem ile birbirine bağlı iş istasyonları ve bunun için gerekli ekipmanlardan oluşan sisteme verilen isimdir.

Sanayinin 1900'lü yıllarda gelişmesi sonucu, takım tezgahlarıyla üretim elemanlarında ilerleme olmuştur. Mekanik üretim usülleri gelişerek “kitle üretimi (mass production)'nin” başlangıcını oluşturmuştur.

İngiltere'de başlayan sanayi devrimi ile birlikte, Henry Ford'un arkadaşları ile birlikte uygulamaya koyduğu ilk montaj hattı, milyonlarca satan ünlü T modelinin üretiminin yapıldığı hattır.

Montaj hatti dengeleme ise gerçeklestirilmesi gereken görevlerin, teknolojiden kaynakli belirli öncelik iliskilerine ve kapasite gibi diğer kisitlara uyularak, kayip zamani en azlayacak ve hattin verimliligini en çoklayacak şekilde, is istasyonlarına atanmasi surecidir.

Montaj hatti dengeleme problemi, sanayide oldukça çok rastlanan ve akademi tarafından da oldukça ilgi gören klasik bir Endustri Muhendisligi problemidir.

Montaj hattı ve imalat hattı terimleri işlev ve yapı bakımından benzerlik gösterdikleri için günümüzde ikisi için de montaj hattı ifadesi kullanılmaktadır.

**Komşu kavramlar:**

- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.
- [Türkçe](https://tr.wikipedia.org/wiki/T%C3%BCrk%C3%A7e) — Türkçe ya da Türkiye Türkçesi, Güneydoğu Avrupa ve Batı Asya'da konuşulan, Türk dilleri dil ailesine ait sondan eklemeli bir dildir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Montaj_hatt%C4%B1) · CC BY-SA 4.0 — Görsel: DearEdward from New York, NY, USA · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:A321_final_assembly_(9351765668).jpg)*

---

## 3. Kanban

![Kanban](../../assets/lessons/kanban.webp)

Kanban, tam zamanında Üretim ortamında malzeme hareketlerinin kontrolü amacıyla kullanılan bir çizelgeleme yaklaşımıdır. Toyota'nın üretim verimliliğini artırmak amacıyla Taiichi Ohno tarafından geliştirilmiştir. Yöntem 1953'ten bu yana kullanılmaktadır. Kısaltılmış teslim süreleri ile JIT'de (Tam Zamanında) sabit bir hedef, tepki vermesi zaman alabilecek resmi, yapılandırılmış bir sisteme güvenmek zorunda kalmadan yeniden sipariş noktası sinyalini oluşturmak için bir sisteme ihtiyaç vardır. Bunun yerine JIT konseptinin geliştiricileri, Japoncadan kabaca "kart" veya "bilet" anlamına gelen "Kanban" adlı basit bir kart sistemi kullanmışlardır. Sistem çok basit çalışmaktadır. Kanban sinyali (çoğunlukla sadece bir karton parçası), bağlı olduğu malzemeyi tanımlamaktadır. Kanban hakkındaki bilgiler genellikle şunları içerecektir:

Konteyner boyutu (malzeme bir kapta saklanıyorsa)

Görseldeki şema grupları, genellikle iki kartlı Kanban sistemi olarak adlandırılan şeyin kullanımını göstermektedir. İki kart türü, bir üretim kartı (kart üzerinde belirtilen parça numarası ne olursa olsun, belirtilen miktarda üretime izin veren) ve bir geri çekme kartıdır (tanımlanan malzemenin hareketine izin veren). İşlemin başlangıcında, tüm kartlar dolu kaplara "bağlı" olduğundan hareket yoktur. Yalnızca bir kart takılı olmadığında etkinliğe izin verilir. Bu şekilde kart sayısı, herhangi bir yerde bulunma yetkisi olan envanteri açıkça sınırlayacaktır.

Bir noktada, bir sonraki süreç, iş merkezi 2 tarafından üretilen parçaların bir kısmına ("Bitmiş Üretim" stoklarında) ihtiyaç duymaktadır. Malzemenin bir kabını alarak iş merkezini 2 üretim kartını merkezle birlikte bırakmaktadır.

### 🔎 Kanban kuralları

Bir Kanban sisteminde resmi bir çizelge olmamasına rağmen, oldukça önemli bir kurallar dizisi olmaktadır. Önerilen bu kurallar şunlardır:

Parçaları olan her konteynerde sadece bir tane Kanban olacaktır.

Kısmi konteyner depolanmayacaktır. Her konteyner doldurulacak, boşaltılacak veya doldurulma veya boşaltılma sürecinde olacaktır. Bu kural envanter muhasebesini kolaylaştırmaktadır. Yalnızca parça içeren kapları saymanız ve ardından kap miktarıyla çarpmanız gerekmemektedir.

Kanban kartı takılı olmayan izinsiz üretim ve hareket yapılmayacaktır.

Ayrıca, Şekil 5'te gösterildiği gibi kartların yalnızca iş merkezleri içinde ve arasında dolaşması önemlidir.

Sistemde önerilen kart sayısını belirlemek için kullanılabilecek nispeten basit bir formül vardır. Formül:

T = kapsayıcıyı değiştirmek için teslim süresi

### 🔎 Kanban kart alternatifleri

Kanban sistemlerinin birçok tesiste geliştirilip başarılı bir şekilde uygulanmasından bu yana birçok alternatif tasarlanmış ve uygulanmıştır. Alternatif yöntemlerden bazıları şunlardır:

Tek kartlı sistemler. Tek kart, hareket sinyali olarak boş kap ile üretim kartıdır.

Kapların renk kodlaması - her renk bir öğeyi belirtir.

Depolanan miktarı sınırlayan ve daha fazlasına ne zaman ihtiyaç duyulduğunu görsel olarak gösteren belirlenmiş depolama alanları.

Sinyal üreteci olarak hizmet veren, genellikle konteyner üzerinde barkod bulunan bilgisayar sistemleri.

**Maddenin ana başlıkları:** Kanban kuralları · Kanban kart sayısı

**Komşu kavramlar:**

- [Tam Zamanında](https://tr.wikipedia.org/wiki/Tam_Zaman%C4%B1nda) — Tam Zamanında (İngilizce: just-in-time veya kısaca: JIT), üretimi ve verimliliği artırmak için geliştirilen envanter stratejisidir.
- [Tam zamanında](https://tr.wikipedia.org/wiki/Tam_zaman%C4%B1nda) — Tam Zamanında (İngilizce: just-in-time veya kısaca: JIT), üretimi ve verimliliği artırmak için geliştirilen envanter stratejisidir.
- [Malzeme](https://tr.wikipedia.org/wiki/Malzeme) — Malzeme, kullanılabilir cisimler yapmak amacı ile doğal veya yapay olarak kullanılan her türlü maddelere "malzeme" denir.
- [Çizelgeleme](https://tr.wikipedia.org/wiki/%C3%87izelgeleme) — Çizelgeleme (İng. İngilizce: schedule), eldeki işlerin bir grup kaynağa atanmasıdır.
- [Toyota](https://tr.wikipedia.org/wiki/Toyota) — Toyota Motor Corporation, değişen alanlarda üretim yapan ve büyük bir model yelpazesine sahip olan, 2016 verilerine göre dünyanın en büyük otomotiv şirketidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kanban) · CC BY-SA 4.0 — Görsel: Kanbanprinciples.jpg: Jean-Baptiste Waldner derivative work: Jbarta · CC BY-SA 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kanban_principles.svg)*

---

## 4. Gantt çizelgesi

![Gantt çizelgesi](../../assets/lessons/gantt_chart.webp)

Gantt çizelgesi, Henry Gantt tarafından tasarlanan, iş yönetiminde planlılığı sağlamaya yönelik grafik tasarımıdır. Gantt çizelgeleri, yükleme ve planlamada yararlı olan görsel yardımcılardır. Grafikler, iş merkezleri ve işgücü gibi kaynakların kullanımını göstermektedir. Yüklemede kullanıldığında, Gantt çizelgeleri çeşitli bölümlerin, makinelerin veya tesislerin yükleme ve boşta kalma sürelerini göstermektedir. Yöneticinin hangi ayarlamaların uygun olduğunu bilmesi için sistemdeki ilgili iş yüklerini görüntülemekle yükümlüdür. Örneğin, bir iş merkezi aşırı yüklendiğinde, iş gücünü artırmak için düşük yüklü bir merkezden çalışanlar geçici olarak transfer edilebilmektedir. Veya bekleyen işler farklı iş merkezlerinde işlenebilirse, yüksek yüklü merkezlerdeki bazı işler düşük yüklü merkezlere aktarılabilmektedir. Çok yönlü ekipman da merkezler arasında transfer edilebilmektedir. Gantt yük çizelgesinin önemli bir sınırlaması vardır: beklenmedik arızalar veya bir işin yeniden işlenmesini gerektiren insan hataları gibi üretim değişkenliğini hesaba katmaz. Sonuç olarak, yeni işleri ve revize edilmiş zaman tahminlerini hesaba katmak için çizelge de düzenli olarak güncellenmelidir. Devam eden işleri izlemek için bir Gantt zaman çizelgesi grafiği kullanılmaktadır. Ayrıca proje zamanlaması için de kullanılmaktadır. Hangi işlerin programa uygun olduğunu ve hangilerinin programın ilerisinde veya gerisinde olduğunu göstermektedir. Uygulamada, grafiğin birçok versiyonu bulunmaktadır.

### 🔎 İşlevleri ve yapısı

Gantt birçok farklı çizelge oluşturmuştur. O çizelgelerini öyle tasarladı ki ustabaşları veya diğer idareciler çabukça; üretimin program dahilinde, programın ilerisinde veya programın arkasında olup olmadığı bilebilir duruma gelmiştir. Bugün modern tasarım yazılımları bile bu önemli işlevi içermektedir.

Gantt (1903) dengeyi iki şekilde açıklar:

"insanın kaydı", her işçinin ne yapması gerektiğini ve yapılan verileri göstermektedir.

"günlük çalışma dengesi", yapılan çalışmanın miktarını ve yapılması gereken ortalamayı göstermektedir.

Gantt, tamamlanması birçok günü gerektirecek olan emirlerden örneklem uzay oluşturmaktadır. Günlük dengeyi, her gün boyunca sıralamaktadır. Her parça veya her çalışma için sütunlar oluşturmaktadır. Her sütunun üstünde ihtiyaç duyulup duyulmadığı tespit edilmektedir.

### 🔎 Proje çizelgesi

Proje çizelgeleme, tüm proje faaliyetlerine zaman ayırmayı ve sıralamayı içermektedir. Bu aşamada yöneticiler, her bir faaliyetin ne kadar süreceğine karar vermektedir. Ayrıca üretimin her aşamasında ihtiyaç duyulan kaynakları hesaplamaktadır. Yöneticiler aynı zamanda beceri türüne (örneğin yönetim, mühendislik veya beton dökme) ve malzeme ihtiyaçlarına göre personel ihtiyaçları için ayrı programlar çizebilmektedir. Popüler bir proje çizelgeleme yaklaşımı Gantt çizelgesidir. Gantt çizelgeleri, yöneticilere (1) faaliyetlerin planlandığından, (2) performans sırasının belgelendiğinden, (3) faaliyet süresi tahminlerinin kaydedildiğinden ve (4) genel proje süresinin geliştirildiğinden emin olmalarına yardımcı olan düşük maliyetli araçlardır. Şekil 3.4'ün gösterdiği gibi, Gantt çizelgelerinin anlaşılması kolaydır.

**Maddenin ana başlıkları:** İşlevleri ve yapısı · Proje çizelgesi · Avantajlar ve sınırlamalar

**Komşu kavramlar:**

- [Çizelge](https://tr.wikipedia.org/wiki/%C3%87izelge) — Çizelge, birbirine bağlanan düz çizgi parçalarının veri noktaları serisinin bilgisini gösteren bir tür çizimdir.
- [Henry Gantt](https://tr.wikipedia.org/wiki/Henry_Gantt) — Henry Laurence Gantt (Türkçe söyleyiş: Hânri Lôvrens Gent), (1861 - 23 Kasım 1919), Amerikan makine mühendisi ve yönetim danışmanı.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Gantt_%C3%A7izelgesi) · CC BY-SA 4.0 — Görsel: GanttChartAnatomy.png: Original uploader was Garrybooker at… · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:GanttChartAnatomy.svg)*

---

## 📝 Çalışma Soruları

1. **Endüstri mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Endüstri mühendisliği** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Endüstri mühendisliği** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Montaj hattı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Montaj hattı** ile **Mühendislik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Kanban** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Kanban** maddesinin «Kanban kuralları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Kanban** ile **Tam Zamanında** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Gantt çizelgesi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Gantt çizelgesi** maddesinin «İşlevleri ve yapısı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Gantt çizelgesi** ile **Çizelge** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Endüstri mühendisliği**, **Montaj hattı**, **Kanban**, **Gantt çizelgesi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Endüstri Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Endüstri Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Endüstri Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Endüstri Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Stokastik Programlama, Sağlam Optimizasyon ve Küresel Tedarik Zinciri Dayanıklılığı](04_Arastirma_ve_Bitirme/arastirma_stokastik_optimizasyon_ve_tedarik_zinciri_dayanikliligi.md)
- [Lisansüstü ve Akademik Kariyer — Endüstri Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Endüstri Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
