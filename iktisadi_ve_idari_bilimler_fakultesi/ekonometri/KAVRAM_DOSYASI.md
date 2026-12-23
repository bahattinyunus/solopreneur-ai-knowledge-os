[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Ekonometri — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Ekonometri** | Econometrics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 2.116.901 |
| 2 | **Regresyon analizi** | Regression analysis | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 590.774 |
| 3 | **Zaman serisi** | Time series | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 249.356 |
| 4 | **Lineer regresyon** | Linear regression | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 270.904 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Ekonometri"])
    B --> K1["Ekonometri"]
    K1 -.-> K1_1("Matematik")
    K1 -.-> K1_2("Bilgisayar bilimi")
    B --> K2["Regresyon analizi"]
    K2 -.-> K2_1("Regresyon")
    K2 -.-> K2_2("Ziraat mühendisi")
    B --> K3["Zaman serisi"]
    K3 -.-> K3_1("Sinyal işleme")
    K3 -.-> K3_2("Ekonometri")
    B --> K4["Lineer regresyon"]
    K4 -.-> K4_1("İstatistik")
    K4 -.-> K4_2("Bağımlı ve bağımsız değişkenler")
```

---

## 1. Ekonometri

![Ekonometri](../../assets/lessons/econometrics.webp)

Ekonometri, iki veya daha fazla verinin, birbirleri arasındaki ilişkiyi ve bu ilişkiden yola çıkarak, matematik, istatistik ve bilgisayar bilimi aracılığıyla ekonomik ilişkilerin ampirik bir biçimde değerlendirilerek, bu veriler arasındaki ilişkiyi inceleyen bilim dalıdır. Daha açık olmak gerekirse, "sonucu uygun metodlarla ilişkilendirilmiş, teori ve gözlemin eşzamanlı gelişimi tabanlı mevcut ekonomik olgunun nicel çözümlemesidir." Bir ekonomiye giriş ders kitabı ekonometriyi: "dağlarca verinin arasından basit ilişkileri çıkarmak için titizlikle araştırmak" olarak açıklamıştır. "Ekonometri" terimi ilk olarak Polonyalı ekonomist Pawel Ciompa tarafından 1910 yılında kullanılmıştır. Bugünkü kullanım şekline getiren ise Ragnar Frisch'dir. Günümüzde daha güçlü bilgisayar yazılımların varlığıyla ekonometrik analizlerin gücü artmıştır.

Etimolojik olarak "ekonomik ölçüm" anlamına gelmektedir. Matematiksel İktisat, İstatistik ve Ekonomi Teorisi'nin bir birleşiminden oluşur. Ekonomik teorinin, ampirik analizle sınanmasını mümkün kılar. Örneğin, talep eğrisinin Ekonomi Teorisinin öngördüğü gibi aşağı doğru eğimli (negatif eğimli) olup olmadığı ekonometrik yöntemlerle test edilir. Ekonomi Teorisi eğim katsayısının kesin değeri hakkında bir yorumda bulunmazken, Ekonometri ile eğim katsayısının değeri kestirilmeye çalışılır. Talep eğrisi örneğinde bir malın fiyatında meydana gelen bir birimlik artışın, talep miktarında herhangi bir azalmaya yol açıp açmadığı, azalma oluyorsa belli bir aralıkta yaklaşık olarak ne kadar bir azalmayı beraberinde getirdiği ekonometri ile ölçülür.

### 🔎 Ekonometrik modeller

Harcamalar ile gelir arasında doğrusal bir bağlantı olduğu kabul edilirse bu bağlantı için anakitle doğrusal model şöyle tanımlanabilir:

Kişisel harcamalar = Sabit (otonom) harcama + Harcama eğilimi X Gelir + Tesadüfi bir hata değişkeni

ut: Rassal (tesadüfî) bir hata değişkeni

Böyle bir modelin regresyon katsayılarının klasik regresyon analizi en küçük kareler yöntemiyle kestirimi yapılabilir yani

olur. Bu katsayı kestirimleri kullanılması ile her bir gelir miktarı için yaklaşık ne kadar harcama yapılacağı hakkında tahminler elde edilebilir.

Bu iki değişkenli doğrusal modelin sağlıklı tahmin vermesi için bu doğrusal modelin özellikle hata teriminin istenen temel varsayımlara sahip olması gerekir. Aksi takdirde yanıltıcı sonuçlar elde edilebilir.

Yt = βo + β1X1,t + β2X2,t +... + βkXk, t + ut

**Maddenin ana başlıkları:** Ekonometrik modeller

**Komşu kavramlar:**

- [Matematik](https://tr.wikipedia.org/wiki/Matematik) — Matematik (Yunanca μάθημα máthēma, "bilgi, çalışma, öğrenme"); sayılar, felsefe, uzay ve fizik gibi konularla ilgilenir.
- [Bilgisayar bilimi](https://tr.wikipedia.org/wiki/Bilgisayar_bilimi) — Bilgisayar bilimi, bilgisayarların tasarımı ve kullanımı için temel oluşturan teori, deney ve mühendislik çalışmasıdır.
- [Ekonomi](https://tr.wikipedia.org/wiki/Ekonomi) — Ekonomi veya İktisat, üretim, ticaret, dağıtım ve tüketim, ithalat ve ihracattan oluşan insan etkinliğidir.
- [Ampirik](https://tr.wikipedia.org/wiki/Ampirik) — Deneycilik, empirizm veya ampirizm, bilginin duyumlar sayesinde ve deneyimle kazanılabileceğini öne
- [Etimoloji](https://tr.wikipedia.org/wiki/Etimoloji) — Etimoloji veya kökenbilim, sözcüklerin köklerini, hangi dile ait olduklarını, ne zaman ortaya çıktıklarını, ilk olarak hangi kaynakta kayıt altına alındıklarını, ses ve anlam bakımından geçirdikleri dönüşümleri…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ekonometri) · CC BY-SA 4.0 — Görsel: JackintheBox · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Countries_by_GDP_(PPP)_per_capita_in_2019.png)*

---

## 2. Regresyon analizi

![Regresyon analizi](../../assets/lessons/regression_analysis.webp)

Regresyon analizi, iki ya da daha çok nicel değişken arasındaki ilişkiyi ölçmek için kullanılan analiz metodudur. Eğer tek bir değişken kullanılarak analiz yapılıyorsa buna tek değişkenli regresyon, birden çok değişken kullanılıyorsa çok değişkenli regresyon analizi olarak isimlendirilir. Regresyon analizi ile değişkenler arasındaki ilişkinin varlığı, eğer ilişki var ise bunun gücü hakkında bilgi edinilebilir. Regresyon terimi için öz Türkçe olarak bağlanım sözcüğü kullanılması teklif edilmiş ise de Türk ekonometriciler arasında bu kullanım yaygın değildir.

Örneğin, bir ziraat mühendisi buğday verimi ve gübre miktarı arasındaki ilişkiyi, bir mühendis, basınç ve sıcaklık, bir ekonomist gelir düzeyi ve tüketim harcamaları, bir eğitimci öğrencilerin devamsızlık gösterdiği gün sayıları ve başarı dereceleri arasındaki ilişkiyi bilmek isteyebilir. Regresyon, iki (ya da daha çok) değişken arasındaki doğrusal ilişkinin fonksiyonel şeklini, biri bağımlı diğeri bağımsız değişken olarak bir doğru denklemi olarak göstermekle kalmaz, değişkenlerden birinin değeri bilindiğinde diğeri hakkında kestirim yapılmasını sağlar. Genellikle bu iki (veya çok) değişkenlerin hepsinin niceliksel ölçekli olması zorunluluğu vardır.

Regresyonda, değişkenlerden biri bağımlı diğerleri bağımsız değişken olmalıdır. Buradaki mantık eşitliğin solunda yer alan değişkenin sağında yer alan değişkenlerden etkilenmesidir. Sağda yer alan değişkenlerse diğer değişkenlerden etkilenmemektedir. Burada etkilenmemek matematiksel anlamda bu değişkenleri bir doğrusal denkleme koyduğumuzda etki yapması anlamındadır. Çoklu doğrusallık, ardışık bağımlılık sorunları kastedilmemektedir.

### 🔎 Regresyon analizinin tarihi

Regresyon yönteminin ilk şekli en küçük kareler prensibidir ve ilk olarak Adrien Marie Legendre tarafından 1805 yılında ortaya atılmıştır. Hemen takiben 1809 yılında C.F. Gauss aynı yöntemi açıklamıştır. En küçük kareler terimi Legendre tarafından moindres carrés olarak kullanılmış, ancak Gauss aynı yöntemi 1795 yılından beri kullandığını iddia etmiştir. Legendre ve Gauss bu yöntemi astronomik gözlemlerden uydularının güneş etrafındaki yörüngelerini tespit etmek için kullanırken ortaya çıkartmışlardır. 1748 yılında Eüler'in aynı problem üzerinde uğraştığı, fakat başarı sağlayamadığı bilinmektedir. En küçük kareler kuramında sonraki gelişme Gauss'in 1821 yılında yayınladığı bir makalede ortaya çıkartılmış ve bu yayında Gauss sonradan kendi adı verilen Gauss-Markov teoreminin bir şeklini açıklamıştır.

### 🔎 Temeldeki varsayımlar

Doğrusal regresyon yöntemini kullanmak için temelde şu varsayımların bulunduğu kabul edilmektedir:

Çıkarımsal yöntem olduğu için kullanılan iki değişkenli örneklemin ya istatistiksel rastgele örneklem olduğu ya da anakütleyi çok iyi temsil ettiği bilinmektedir.

Bağımlı değişken içinde hata bulunmaktadır. Bu hatanın bir rassal değişken olduğu ve ortalama hatanın sıfır olduğudur. Sistematik hata da bulunması mümkündür ama bu hatanın incelemeye alınması regresyon analizi kapsamı dışındadır.

Bağımsız değişken hatasızdır. Eğer bağımsız değişkende hata bulunduğu varsayılırsa özel bir yöntem şekli olan değişkenler-içinde-hata modeli teknikler kullanılarak model kurulmalıdır.

Hatalar zaman içinde ve kendi aralarında birbirine bağımlı değildir. Buna otokorelasyon veya serisel korelasyon bulunmaması varsayımı adı verilir.

**Maddenin ana başlıkları:** Regresyon analizinin tarihi · Temeldeki varsayımlar · Doğrusal regresyon · Diğer yaklaşımlar

**Komşu kavramlar:**

- [Regresyon](https://tr.wikipedia.org/wiki/Regresyon) — Regresyon, aşağıdaki anlamlara gelebilir:
- [Ziraat mühendisi](https://tr.wikipedia.org/wiki/Ziraat_m%C3%BChendisi) — Ziraat mühendisliği, bitkisel üretim (tarla bitkileri, bahçe bitkileri) ve zootekni (büyükbaş ve küçükbaş hayvan yetiştirme ve ıslahı, kümes hayvanları, arıcılık, yemler ve hayvan besleme, biyometri ve genetik) yanında…
- [Buğday](https://tr.wikipedia.org/wiki/Bu%C4%9Fday) — Buğday (Triticum aestivum), Triticum cinsine bağlı bütün dünyada ıslahı yapılmış tek yıllık otsu bitki türüdür.
- [Basınç](https://tr.wikipedia.org/wiki/Bas%C4%B1n%C3%A7) — Basınç, bir yüzey üzerine etkide bulunan dik kuvvetin, birim alana düşen miktarıdır.
- [Sıcaklık](https://tr.wikipedia.org/wiki/S%C4%B1cakl%C4%B1k) — Sıcaklık ya da suhunet, bir cismin sıcaklığının ya da soğukluğunun bir ölçüsüdür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Regresyon_analizi) · CC BY-SA 4.0 — Görsel: Amatulic at English Wikipedia (same as Anachronist on Wikimedia) · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Normdist_regression.png)*

---

## 3. Zaman serisi

![Zaman serisi](../../assets/lessons/time_series.webp)

Zaman serisi, istatistik, sinyal işleme, ekonometri ve finansal matematikte belli bir sıklıkla toplanmış veri dizisidir ve düzenli zaman aralıklarında, ardışık zaman alanlarında tipik olarak ölçülür. Zaman serisine örnek olarak, İMKB endeksinin günlük kapanış değeri veya Türkiye'deki Kızılırmak nehrinin yıllık akış hacmi (debisi) verilebilir. Zaman serisi analizi, anlamlı istatistikleri ve verinin diğer istatistiklerini almak için birkaç yöntemi vardır. Zaman serisi tahmini önceden bilinen olayları baz alarak gelecek olayları tahmin etmenin kavramsal modelidir. Ekonometride zaman serisi tahminine bir örnek, önceki başarımlarına (performanslarına) bakarak bir hisse senedinin açılış fiyatını öngörmektir.

Zaman serisi analizinin yöntemleri iki sınıfa ayrılabilir: frekans domeni (frekans uzayı) ve zaman domeni yöntemleri. Önceden tayf analizini (spektrum analizi) içerirken son zamanlarda dalgacık analizini de kapsar.

### 🔎 Analiz

Farklı amaçlara uygun olan zaman serisinde kullanılabilen veri analizinin birkaç türü vardır.

Seri bağımlılığı incelemek için otokorelasyon analizi.

Mevsimsellikle ilişkili olması gerekmeyen döngüsel davranışı incelemek için tayf analizi. Örneğin, güneş yerinin 11 yıllık döngüsel değişkenleri. Diğer yaygın kullanılan örnekler: gökyüzü ile ilgili olaylar, hava durumları, sinirsel hareket, mal fiyatları ve ekonomik hareketler.

Bileşenlerdeki farklılık, yönelimi, mevsimselliği, yavaş ve hızlı değişimi, döngüsel düzensizliği ifade eder.

Marjinal dağılımların temel özellikleri.

### 🔎 Modeller

Zaman serisi verisinin modelleri birçok biçimde olabilir ve farklı stokastik işlemleri temsil eder. Bir işlem seviyesinde model değişimleri, elverişli önemin üç genel sınıfları özbağlanımlı modeller (AR), tümleşik (I) modeller ve ortalama hareket (MA) modelleridir. Bu üç model önceki veri noktalarında lineerliğe bağlıdır.

Zaman seri analizinde kullanılan formüllerden biri şudur:

Bu, zaman serisini ifade eden temel formüldür. Burada X doğal sayılar dizinidir. Diğer yaygın kullanılan formül de şudur:

Özbağlanımlı modelin genel ifadesi AR(p) olarak bilinen şudur:

Burada εt terimi rastgelelik kaynağıdır ve beyaz gürültü olarak adlandırılır. Aşağıdaki karakteristikleri gösterdiği varsayılır:

Bu varsayımlar ile işlem, ikinci dereceden fazla zamanla belirtilir ve katsayıdaki şart koşulu, ikinci derece sabiti olur.

**Maddenin ana başlıkları:** Analiz · Modeller

**Komşu kavramlar:**

- [Sinyal işleme](https://tr.wikipedia.org/wiki/Sinyal_i%C5%9Fleme) — Sinyaller ve sistemler kavram ve teorisi diğer birçok mühendislik ve bilim dallarıyla birlikte, elektrik ve elektronik mühendisliğinin hemen her alanında ve Biyomedikal mühendisliğinin tıbbi cihazlar ve biyoelektrik…
- [Ekonometri](https://tr.wikipedia.org/wiki/Ekonometri) — Ekonometri, iki veya daha fazla verinin, birbirleri arasındaki ilişkiyi ve bu ilişkiden yola çıkarak, matematik, istatistik ve bilgisayar bilimi aracılığıyla ekonomik ilişkilerin ampirik bir biçimde değerlendirilerek,…
- [Finansal matematik](https://tr.wikipedia.org/wiki/Finansal_matematik) — Finansal matematik ya da yabancı dillerdeki yaygınlaşmış adıyla matematiksel finans, finans problemlerinin matematiksel modellenmesiyle ilgilenen uygulamalı matematiğin ve finansın ortak bir alt dalıdır.
- [İMKB](https://tr.wikipedia.org/wiki/%C4%B0MKB) — Borsa İstanbul A.Ş. ya da kısaca BİST, Türkiye'de 1985 yılında açılan sermaye piyasasında faaliyet gösteren Türk ve yabancı kaynaklı bankalara, aracı kurumlara saklama ile takas hizmeti verir.
- [Türkiye](https://tr.wikipedia.org/wiki/T%C3%BCrkiye) — Türkiye, resmî adıyla Türkiye Cumhuriyeti, topraklarının büyük bölümü Batı Asya'da Anadolu'da, diğer bir bölümü ise Güneydoğu Avrupa'nın uzantısı Doğu Trakya'da olan kıtalararası bir ülkedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Zaman_serisi) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Random-data-plus-trend-r2.png)*

---

## 4. Lineer regresyon

![Lineer regresyon](../../assets/lessons/linear_regression.webp)

İstatistikte lineer regresyon veya doğrusal regresyon, skaler bir yanıt ile bir veya daha fazla açıklayıcı değişken (bağımlı ve bağımsız değişkenler) arasındaki ilişkiyi modellemek için kullanılan doğrusal bir yaklaşımdır. Bir açıklayıcı değişkenin durumu, basit doğrusal regresyon olarak adlandırılır. Birden fazla süreç için çoklu doğrusal regresyon terimi kullanılır. Bu terim, tek bir skaler değişken yerine birden fazla ilişkili bağımlı değişkenin tahmin edildiği çok değişkenli doğrusal regresyondan farklıdır.

Lineer regresyonda ilişkiler, bilinmeyen model parametreleri verilerden tahmin edilen doğrusal öngörücü işlevler kullanılarak modellenir. Bu tür modellere lineer modeller denir. En yaygın olarak, açıklayıcı değişkenlerin (veya öngörücülerin) değerleri verilen yanıtın koşullu ortalamasının, bu değerlerin benzer bir işlevi olduğu varsayılır. Daha az yaygın olarak ise koşullu medyan veya başka bir nicelik kullanılır. Tüm regresyon analizi biçimleri gibi doğrusal regresyon da, çok değişkenli analizin alanı olan tüm bu değişkenlerin ortak olasılık dağılımı yerine yordayıcıların değerleri verilen yanıtın koşullu olasılık dağılımına odaklanır.

Ayrıca lineer regresyon makine öğrenimi alanında çok sık kullanılan bir araçtır. Matematiksel olarak ifade edilmesi "y = w \* x + b" şeklidedir. Buradaki w değeri bize eğimi verir yani doğrunun ne kadar dik olduğunu gösterir. Aslında bizim ağırlığımız(weight) b değeri ise bizim koordinat düzleminde y eksenini kestiğini gösterir yani bias değerimizdir.

**Komşu kavramlar:**

- [İstatistik](https://tr.wikipedia.org/wiki/%C4%B0statistik) — İstatistik veya sayım bilimi, belirli bir amaç için veri toplama, tablo ve grafiklerle özetleme, sonuçları yorumlama, sonuçların güven derecelerini açıklama, örneklerden elde edilen sonuçları kitle için genelleme,…
- [Bağımlı ve bağımsız değişkenler](https://tr.wikipedia.org/wiki/Ba%C4%9F%C4%B1ml%C4%B1_ve_ba%C4%9F%C4%B1ms%C4%B1z_de%C4%9Fi%C5%9Fkenler) — Bağımlı ve bağımsız değişkenler terimleri bilimin standart kelimeleri içinde matematik ve istatistik bilim alanlarında birbirine benzer fakat fark edilir gibi değişik anlamlarda kullanılır.
- [Parametre](https://tr.wikipedia.org/wiki/Parametre) — Parametre (Eski Yunancadan παρά para: "yanında", "karşın"; ve μέτρον, metron: "ölçmek") belirli bir sistemi tanımlamak veya sınıflandırmak için yardımcı olabilecek herhangi bir özellik (bir etkinlik, proje, nesne,…
- [Veri](https://tr.wikipedia.org/wiki/Veri) — Veri (İng. ve Lat. datum; ç. data), ham (işlenmemiş) gerçek enformasyon parçacığına verilen addır.
- [Medyan](https://tr.wikipedia.org/wiki/Medyan) — Medyan (ya da ortanca) bir anakütle ya da örneklem veri serisini küçükten büyüğe doğru sıraladığımızda, seriyi ortadan ikiye ayıran değere denir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Lineer_regresyon) · CC BY-SA 4.0 — Görsel: Krishnavedala · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Linear_least_squares_example2.svg)*

---

## 📝 Çalışma Soruları

1. **Ekonometri** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Ekonometri** maddesinin «Ekonometrik modeller» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Ekonometri** ile **Matematik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Regresyon analizi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Regresyon analizi** maddesinin «Regresyon analizinin tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Regresyon analizi** ile **Regresyon** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Zaman serisi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Zaman serisi** maddesinin «Analiz» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Zaman serisi** ile **Sinyal işleme** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Lineer regresyon** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Lineer regresyon** ile **İstatistik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Ekonometri**, **Regresyon analizi**, **Zaman serisi**, **Lineer regresyon** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Ekonometri Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Ekonometri: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Ekonometri: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Ekonometri: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Ekonometri: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Ekonometri: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Ekonometri: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
