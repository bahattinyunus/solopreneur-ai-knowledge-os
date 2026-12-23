[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Finans Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Finans mühendisliği** | Financial engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 4.507 |
| 2 | **Black-Scholes modeli** | Black–Scholes model | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 8.936 |
| 3 | **Menkul kıymetler borsası** | Stock exchange | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 185.535 |
| 4 | **Monte Carlo yöntemi** | Monte Carlo method | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 411.883 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Finans Mühendisliği"])
    B --> K1["Finans mühendisliği"]
    K1 -.-> K1_1("Finans")
    K1 -.-> K1_2("Mühendislik")
    B --> K2["Black-Scholes modeli"]
    K2 -.-> K2_1("Finansal matematik")
    K2 -.-> K2_2("Fischer Black")
    B --> K3["Menkul kıymetler borsası"]
    K3 -.-> K3_1("Menkul kıymet")
    K3 -.-> K3_2("Borsa")
    B --> K4["Monte Carlo yöntemi"]
    K4 -.-> K4_1("Benzetim")
    K4 -.-> K4_2("Algoritma")
```

---

## 1. Finans mühendisliği

![Finans mühendisliği](../../assets/lessons/financial_engineering.webp)

Finans mühendisliği veya mali mühendislik, finansal teori, mühendislik yöntemleri, matematik araçları ve programlama pratiğini içeren çok disiplinli bir alandır. Finans pratiğinde, özellikle finansal matematik ve hesaplamalı finanstan teknik yöntemlerin uygulanması olarak da tanımlanmıştır.

Finans mühendisliği, bir bankanın müşteri odaklı türevler işinde kilit bir rol oynar - Tezgâh üstü piyasa ve "egzotik ürünler" sunar ve nicel modellemeyi, nicel programlamayı ve risk yönetimini kapsayan çeşitli yapılandırılmış ürünleri uygular.

Bugün daha az yaygın olan "finansal mühendislik" teriminin daha eski bir kullanımı, şirket bilançolarının agresif bir şekilde yeniden yapılandırılmasıdır. Finansal matematik, matematiğin finansa uygulanmasıdır. Hesaplamalı finans, bilgisayar bilimlerinde de bir alandır ve finansal modellemede ortaya çıkan veriler ve algoritmalarla ilgilenir.

**Komşu kavramlar:**

- [Finans](https://tr.wikipedia.org/wiki/Finans) — Finans, para, döviz ve sermaye varlıklarının incelenmesi ve disiplinidir.
- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.
- [Matematik](https://tr.wikipedia.org/wiki/Matematik) — Matematik (Yunanca μάθημα máthēma, "bilgi, çalışma, öğrenme"); sayılar, felsefe, uzay ve fizik gibi konularla ilgilenir.
- [Programlama](https://tr.wikipedia.org/wiki/Programlama) — Programlama ya da diğer adı ile yazılımlama (İngilizce: programming), bilgisayarın donanıma nasıl davranacağını anlatan, bilgisayara yön veren komutlar, kelimeler, aritmetik işlemlerdir.
- [Finansal matematik](https://tr.wikipedia.org/wiki/Finansal_matematik) — Finansal matematik ya da yabancı dillerdeki yaygınlaşmış adıyla matematiksel finans, finans problemlerinin matematiksel modellenmesiyle ilgilenen uygulamalı matematiğin ve finansın ortak bir alt dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Finans_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: Amazingloong · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Shenzhen_School_of_Financial_Engineering,_Nankai_University.jpg)*

---

## 2. Black-Scholes modeli

![Black-Scholes modeli](../../assets/lessons/blackscholes_model.webp)

Black-Scholes modeli, finansal matematikte bir opsiyon fiyatlama modelidir. İsmini, bu modeli 1973 yılında yayınlayan Fischer Black ve Myron Scholes'tan almıştır. Bu opsiyon modelinin sonucunda, halen opsiyon fiyatlamada piyasa katılımcılarınca yoğun olarak kullanılmakta olan Black-Scholes formülü elde edilmiştir.

Black-Scholes modeli, aslında rassal hareketler izleyen sıvı moleküllerini ortaya koyan Brown hareketinin hisse fiyatlarına ve finansal hareketlere uyarlanması sonucu ortaya çıkmıştır. Daha önce bu uyarlamanın öncüsü sayılabilecek varsayımı Louis Bachelier 1900'de "Théorie de la spéculation" başlığıyla yazdığı doktora tezinde yapmıştır. Yine, benzer uyarlamalar Paul Samuelson, Sheen Kassouf, Edward O. Thorp and Case Sprenkle tarafından da yapılmıştır. Ancak, Black ve Scholes'un zamandaşlarının önüne geçtiği nokta opsiyon fiyatlarına ihtiyaç duyan opsiyon piyasa katılımcılarına piyasada gözlemlenen veri ve değişkenlerle pratik bir şekilde hesaplanabilen analitik bir formül ortaya koymalarıdır.

Robert Merton'un modelde çözülemeyen bir bölümü çözmesinden sonra, model, Black-Scholes-Merton modeli olarak anılmaya da başlamıştır. Bu çalışmaları sayesinde, Merton ve Scholes, 1997de Ekonomi alanında Nobel Ödülü almışlardır.

### 🔎 Varsayımlar

Black-Scholes modeli ve bunun sonucunda elde edilen Black-Scholes formülü şu varsayımlara dayanmaktadır:

Söz konusu dayanak varlığın (Black-Scholes özelinde hisse senedinin) fiyatının hareketleri (St) geometrik Brown hareketini izlemektedir. Yani, sabit bir sapma (μ) ve volatilite (σ) olmak üzere;

Söz konusu hissede açığa satış (short sell) yapılması mümkündür.

Bütün yatırım araçları kesirli bir şekilde alınıp satılabilmelidir; örneğin, bir dayanak varlığın yüzde birini almak mümkün olmalıdır.

Hisse temettü dağıtmamalıdır; bu kural sadece basit Black-Scholes modeli için geçerlidir.

### 🔎 Black-Scholes formülü

Black-Scholes formülü 1973 yılında Fischer Black ve Myron Scholes tarafından yazılan makalede ilk defa bahsedilen ve Black-Scholes modeline bağlı olarak elde edilmiş bir opsiyon fiyatlama formülüdür. Avrupa tipi ödenişleri olan alım ve satım opsiyonlarının fiyatlanmasında piyasa katılımcılarınca yoğun olarak kullanılmaktadır.

Black–Scholes modelinin varsayımları altında, Avrupa tipi alım opsiyonu (European call option) için,

hissenin şu andaki fiyatı S, (yani opsiyonun verdiği hak ile T zaman sonra, hisseyi K fiyatından alma imkânımız var),

olmak üzere, opsiyonun bugünkü fiyatı C(S,T) şu şekilde verilir.

Bu formülde N standart normal dağılımın kümülatif dağılım fonksiyonudur.

Bir satım opsiyonunun fiyatı P(S,T), yukarıda verilen C(S,T) formülü ve alım-satım paritesi (put-call parity) kullanılarak hesaplanabilir ve aşağıdaki şekilde düzenlenebilir:

**Maddenin ana başlıkları:** Varsayımlar · Black-Scholes formülü · Risk hassasiyetleri (Yunanlar)

**Komşu kavramlar:**

- [Finansal matematik](https://tr.wikipedia.org/wiki/Finansal_matematik) — Finansal matematik ya da yabancı dillerdeki yaygınlaşmış adıyla matematiksel finans, finans problemlerinin matematiksel modellenmesiyle ilgilenen uygulamalı matematiğin ve finansın ortak bir alt dalıdır.
- [Fischer Black](https://tr.wikipedia.org/wiki/Fischer_Black) — Fischer Sheffey Black, (d. 11 Ocak 1938 - ö. 30 Ağustos 1995), Amerikalı ekonomist.
- [Myron Scholes](https://tr.wikipedia.org/wiki/Myron_Scholes) — Myron Samuel Scholes (d. 1 Temmuz 1941), Amerikalı-Kanadalı ekonomisttir.
- [Black-Scholes formülü](https://tr.wikipedia.org/wiki/Black-Scholes_form%C3%BCl%C3%BC) — Black-Scholes modeli, finansal matematikte bir opsiyon fiyatlama modelidir.
- [Brown hareketi](https://tr.wikipedia.org/wiki/Brown_hareketi) — Brown hareketi (botanikçi Robert Brown'ın onuruna) iki kavrama işaret eder:

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Black-Scholes_modeli) · CC BY-SA 4.0 — Görsel: Roberto Croce · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Stockpricesimulation.jpg)*

---

## 3. Menkul kıymetler borsası

![Menkul kıymetler borsası](../../assets/lessons/stock_exchange.webp)

Menkul kıymetler borsası, hisse senedi komisyoncuları ve tüccarların hisse senedi, tahvil ve diğer menkul kıymetleri satın alıp satabildiği borsalardır.

Bir menkul kıymetin belirli bir borsada alınıp satılabilmesi için menkul kıymetin orada listelenmiş olması gerekir. Genellikle en azından kayıt tutmak için merkezi bir konumu vardır ancak modern pazarlar elektronik iletişim ağlarını kullandığından ticaret giderek daha az fiziksel yere bağlıdır. Elektronik iletişim ağları pazarlara hız ve az işlem maliyeti sağlar. Borsada ticaret, borsaya üye olan komisyoncularla (ing:brokerler) sınırlıdır. Son yıllarda elektronik iletişim ağları, alternatif ticaret sistemlerleri ve "karanlık havuz'lar gibi çeşitli diğer ticaret mekanları ticari faaliyetlerin çoğunu geleneksel borsalardan uzaklaştırdı.

Yatırımcılara ilk halka arzlarda hisse senedi ve tahvil, birincil piyasada ve müteakip alım satım ise ikincil piyasada yapılır. Borsa genellikle hisse senedi piyasasının en önemli bileşenidir. Hisse senedi piyasalarında arz ve talep, tüm serbest piyasalarda olduğu gibi hisse senetlerinin fiyatını etkileyen çeşitli faktörlerce yönlendirilir.

Genellikle borsanın kendisi aracılığıyla hisse senedi ihraç etme zorunluluğu yoktur ve hisse senetleri daha sonra bir borsada işlem görmemelidir. Bu tür ticaret, "değişim dışı" veya tezgah üstü olabilir. Türevler ve tahviller'in alışılagelmiş yöntemi budur. Borsalar giderek artan şekilde küresel menkul kıymetler piyasasının parçası oldu. Borsalar ayrıca, hisselerin elden çıkarılması için etkin bir araç sağlamada hissedarlara likidite sağlamada ekonomik bir amaca da hizmet eder.

### 🔎 Tarihçe

Borsaya dayalı ekonomiler M.Ö. Fenike'nin geniş ticaret ağıyla başladı. Borç verme Orta Çağ'ın sonlarında İtalya'da başladı.

1300'lerde Venedikli borç verenler bugün bir komisyoncunun yaptığı gibi, satılık çeşitli konular hakkında bilgi içeren listeler taşır ve müşterilerle buluşurlardı. Venedik'in Gerçek Tüccarları, tefeciler arasında borç değiş tokuş ilkesini getirdi; yüksek riskli, yüksek faizli bir krediyi boşaltmak isteyen bir borç veren, başka bir borç verenden farklı bir borçla takas edebilir. Bu borç verenler aynı zamanda devlet tahvillerini de satın aldılar. İşlerinin doğal gelişimi devam ederken borç verenler 1900'lerin sonlarında ilk bireysel yatırımcılara borç ihraçları satmaya başladılar.

Venedikliler bu alanda liderdi ve diğer hükûmetlerden menkul kıymetler alıp satmaya başlayan ilk kişilerdi ancak henüz Hindistan ile özel ticarete başlamadılar.

### 🔎 Roller

Borsaların ekonomide birçok rolü vardır. Bunlar aşağıdakileri içerir:

Bankacılık sistemi tarafından bireye veya firmaya kredi veya borç şeklinde sağlanan borçlanma kapasitesinin yanı sıra borsa şirketler'e yatırım yapan halka hisse satarak büyümek için sermaye artırma imkanı sağlar.

Sermaye yoğun şirketler, özellikle yüksek teknoloji şirketleri, tipik olarak ilk aşamalarında büyük miktarlı sermaye artırmaya ihtiyaç duyar. Bu nedenle borsaların sağladığı halka açık piyasa, birçok sermaye yoğun girişimi için önemli finansman kaynaklarından biri olmuştur. 1990'larda ve 2000'lerin başında, yüksek teknoloji borsasına kote şirketler dünyanın belli başlı borsalarında patlama ve düşüş yaşadı. O zamandan beri, yüksek teknoloji girişimcisinin şirketini halka açması, şirket zaten satış ve kazanç elde etmiyorsa veya şirket klinik deneyler, pazar araştırma, patent tescilleri vb.

**Maddenin ana başlıkları:** Tarihçe · Roller

**Komşu kavramlar:**

- [Menkul kıymet](https://tr.wikipedia.org/wiki/Menkul_k%C4%B1ymet) — Varlığa dayalı menkul kıymet ya da kısa adıyla menkul kıymet, değiş tokuş edilebilir, devredebilir finansal değer taşıyan enstrümanlara verilen genel ad.
- [Borsa](https://tr.wikipedia.org/wiki/Borsa) — Borsa, alınıp satılabilir menkul kıymetler, stok, hisse senedi, emtialar, döviz, istikraz, vadeli kontratlar ve opsiyon sözleşmelerinin halka açık satıldığı veya satın alındığı organize bir piyasadır.
- [Hisse senedi](https://tr.wikipedia.org/wiki/Hisse_senedi) — Finans piyasalarında hisse, bir şirketin sermaye stoku içindeki özkaynak sahipliği birimidir ve yatırım fonu, limited ortaklık ve gayrimenkul yatırım ortaklığı birimlerine atıfta bulunabilir.
- [Tahvil](https://tr.wikipedia.org/wiki/Tahvil) — Tahvil, anonim şirketlerin kaynak bulmak amacıyla, ticaret ya da sermaye piyasası kanunlarına göre, itibarî kıymetleri eşit ve ibareleri aynı olmak üzere çıkardıkları, vadesi bir yıldan uzun borç senedidir.
- [Maliye](https://tr.wikipedia.org/wiki/Maliye) — Maliye, kamu maliyesi veya kamu ekonomisi, devletin mali faaliyetlerini inceleyen ve bu faaliyetlerin neden ve sonuçlarını araştıran bilim dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Menkul_k%C4%B1ymetler_borsas%C4%B1) · CC BY-SA 4.0 — Görsel: TomasEE · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:New_York_Stock_Exchange_-_panoramio_(2).jpg)*

---

## 4. Monte Carlo yöntemi

![Monte Carlo yöntemi](../../assets/lessons/monte_carlo_method.webp)

Monte Carlo benzetimi; çok sayıda tekrarlanan rastgele örneklemelerle, bir takım nümerik sonuçlar elde etmeye yarayan ve bilimin birçok alanında yaygın olarak kullanılan bir sayısal hesaplama algoritmaları sınıfıdır. Stokastik olayların yer aldığı fiziksel süreçlerin sonuçlarının tahmin edilmesinde çok kullanışlıdır. Ayrıca, rastgele seçimlerin işe yaradığı ve prensipte deterministik olan bir takım problemlerin çözümünde de kullanılmaktadır. Monte-Carlo yöntemi, Nicholas Constantine Metropolis (1915-1999) tarafından bulunmuştur ve Atom bombasının geliştirildiği Los Alamos Ulusal Laboratuvarında, bombanın patlamasından sonra dağılan nötronlara karşı kalkan modellemek için Stanislaw Ulam tarafından günümüze taşınmıştır.

Deney girdileri belirli olmayan, kesin olmayan bir şekilde gelmesi bekleniyorsa ve dağılım bir fonksiyonla hesaplanabilecekse kullanılır. Monte Carlo, rastgele sayıları baz alarak tahmini sistemleri modeller. Hücre Similasyonu, Borsa Modelleri, Dağılım Fonksiyonları, sayısal analiz, Doğal olayların simülasyonu, Atom ve molekül fiziği, nükleer fizik ve yüksek enerji fiziği modellerini test eden simülasyonlar, Deneylerde kullanılan aletlerin simülasyonu (Örneğin bir madde içerisinde x ışınlarının dağılımı).

Yukarıdaki modellerde tahminler yapabilmek için; Rastgele sayı üretilir, bunun için programlama bilgisi gerekmektedir.

Programlama: Temel düzeyde Monte Carlo programları öğrenildikten sonra, Monte Carlo üreteçlerini oluşturabilmek gerekmektedir. Teorik eğitimin yanında örneğin C, C++ gibi bilimsel çalışmalarda sıklıkla kullanılan programları iyi derecede bilmek gerekmektedir.

**Komşu kavramlar:**

- [Benzetim](https://tr.wikipedia.org/wiki/Benzetim) — Simülasyon veya benzetim, teknik olmayan anlamda bir şeyin benzeri veya sahtesi anlamında kullanılır.
- [Algoritma](https://tr.wikipedia.org/wiki/Algoritma) — Algoritma, belli bir problemi çözmek veya belirli bir amaca ulaşmak için tasarlanan yol.
- [Stokastik](https://tr.wikipedia.org/wiki/Stokastik) — Stokastik, değişken, rastlantısal anlamına gelen sıfat.
- [Sistem](https://tr.wikipedia.org/wiki/Sistem) — Dizge ya da sistem, birbiriyle etkileşen veya ilişkili olan, bir bütün oluşturan cisim veya varlıkların bileşkesidir.
- [Sayısal analiz](https://tr.wikipedia.org/wiki/Say%C4%B1sal_analiz) — Sayısal analiz, diğer adıyla numerik analiz veya sayısal çözümleme, matematiksel analiz problemlerinin yaklaşık çözümlerinde kullanılan algoritmaları inceler.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Monte_Carlo_y%C3%B6ntemi) · CC BY-SA 4.0 — Görsel: Zureks · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Monte-Carlo_method_(errors).png)*

---

## 📝 Çalışma Soruları

1. **Finans mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Finans mühendisliği** ile **Finans** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Black-Scholes modeli** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Black-Scholes modeli** maddesinin «Varsayımlar» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Black-Scholes modeli** ile **Finansal matematik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Menkul kıymetler borsası** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Menkul kıymetler borsası** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Menkul kıymetler borsası** ile **Menkul kıymet** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Monte Carlo yöntemi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Monte Carlo yöntemi** ile **Benzetim** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Finans mühendisliği**, **Black-Scholes modeli**, **Menkul kıymetler borsası**, **Monte Carlo yöntemi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Finans Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Finans Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Finans Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Finans Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Stokastik Kalkülüs, Heston Volatilite Modelleri ve Yüksek Frekanslı Piyasa Mikroyapısı](04_Arastirma_ve_Bitirme/arastirma_stokastik_kalkulus_ve_algoritmik_piyasa_mikroyapisi.md)
- [Lisansüstü ve Akademik Kariyer — Finans Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Finans Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
