[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Kimya Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Kimya mühendisliği** | Chemical engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 4.144.785 |
| 2 | **Petrol rafinerisi** | Oil refinery | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 23.600 |
| 3 | **Damıtma** | Distillation | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 87.820 |
| 4 | **Kimyasal reaktör** | Chemical reactor | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 8.849 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Kimya Mühendisliği"])
    B --> K1["Kimya mühendisliği"]
    K1 -.-> K1_1("Kimya")
    K1 -.-> K1_2("Matematik")
    B --> K2["Petrol rafinerisi"]
    K2 -.-> K2_1("Petrol endüstrisi")
    K2 -.-> K2_2("Nafta")
    B --> K3["Damıtma"]
    K3 -.-> K3_1("Karışım")
    K3 -.-> K3_2("Buhar")
    B --> K4["Kimyasal reaktör"]
    K4 -.-> K4_1("Kimyasal reaksiyon")
    K4 -.-> K4_2("Kimya mühendisliği")
```

---

## 1. Kimya mühendisliği

![Kimya mühendisliği](../../assets/lessons/chemical_engineering.webp)

Kimya mühendisliği, kimya, matematik, fizik, biyoloji, mikrobiyoloji, biyokimya,ve ekonomi bilimlerini, ham maddelerin ya da kimyasalların daha kullanışlı ve değerli biçimlere dönüştürüldüğü proseslere uygulayan mühendislik dalıdır. Kimya mühendislerinin çalışma alanı nanoteknolojinin ve nanomalzemelerin laboratuvarda kullanımından, kimyasalları, ham maddeleri, canlı hücreleri, mikroorganizmaları ve enerjiyi kullanışlı ürünlere dönüştüren büyük ölçekli endüstriyel işlemlere kadar değişebilir.

Kimya mühendisleri, güvenlik ve tehlike değerlendirmeleri, işletme talimatları, yapım tanımlamaları, proses tasarımı ve analizi, ünite operasyonları, modelleme, kontrol mühendisliği, kimyasal reaksiyon mühendisliği, nükleer mühendislik ve biyomühendislik gibi tesis tasarım ve işletmesinin birçok alanında yer almaktadır.

Kimya mühendisleri genellikle "kimya mühendisliği" veya "proses mühendisliği" alanında diploma sahibidir. Kimya mühendisleri uzmanlık sertifikaları alabilir ve profesyonel kuruluşların akredite edilmiş üyeleri olabilirler. Bu kurumlar arasında Kimya Mühendisleri Enstitüsü (IChemE), Amerikan Kimya Mühendisleri Enstitüsü (AIChE) gibi birçok kurum bulunmaktadır. Kimya mühendisliği diploması, diğer tüm mühendislik disiplinleriyle çeşitli kapsamlarda doğrudan bağlantılıdır.

### 🔎 Kelime kökeni

1996 tarihli bir British Journal for the History of Science makalesi, 1839 yılında sülfürik asitin üretimi ile alakalı olarak kimya mühendisliği teriminden bahsetmesi dolayısıyla James F. Donnelly'ye atıfta bulunur. Ancak yine aynı makalede, kimya mühendisliği teriminin ilk olarak bir İngiliz danışman olan George E. Davis tarafından bulunduğu bahsedilmektedir. Davis aynı zamanda bir Kimya Mühendisliği Derneği kurmaya çalışmıştı ancak bunun yerine derneğin ismi Kimya Endüstrisi Derneği olmuştu, kendisi de derneğin ilk sekreteriydi. The History of Science in United States: An Encyclopedia, kimya mühendisliği teriminin ilk kullanımını 1890'lara tarihler. Kimya endüstrisinde mekanik ekipmanların kullanımı olarak tanımlanan "kimya mühendisliği", 1850'den sonra İngiltere'de yaygın olarak kullanılan kelimelerden biri haline geldi.

### 🔎 Tarihçe

Kimya mühendisliği, günümüzde bu disiplinin temel bir kavramı olan ünite operasyonlarının gelişmesiyle ortaya çıkmıştır. Yazarların çoğu, Davis'in ünite operasyonları kavramını esasen kendisi geliştirmemiş olsa da, icat ettiğini kabul eder. Davis, kimya mühendisliği konusunda en eskilerden biri olarak kabul edilen Manchester Teknik Okulu'nda (daha sonra Manchester Üniversitesi'nin bir parçası haline gelecekti) 1887'de ünite operasyonları üzerine bir dizi ders verdi. Davis'in derslerinden üç yıl önceyse, Henry Edward Armstrong, City and Guilds of London Institute'te kimya mühendisliği alanında lisans dersi verdi. Armstrong'un kursu başarısız olmuştu, çünkü mezunları işverenlerin ilgisini çeker nitelikte değildi. Zamanın işverenleri, kimyagerleri ve makine mühendislerini işe almayı tercih ediyorlardı.

**Maddenin ana başlıkları:** Kelime kökeni · Tarihçe · Kavramlar · Uygulamalar ve pratik · Kuruluşlar

**Komşu kavramlar:**

- [Kimya](https://tr.wikipedia.org/wiki/Kimya) — Kimya, maddelerin yapısını, özelliklerini, birleşimlerini, etkileşimlerini, tepkimelerini araştıran ve uygulayan bilim dalıdır.
- [Matematik](https://tr.wikipedia.org/wiki/Matematik) — Matematik (Yunanca μάθημα máthēma, "bilgi, çalışma, öğrenme"); sayılar, felsefe, uzay ve fizik gibi konularla ilgilenir.
- [Fizik](https://tr.wikipedia.org/wiki/Fizik) — Fizik; maddeyi, maddenin uzayzaman içinde hareketini, enerji ve kuvvetleri inceleyen doğa bilimi.
- [Biyoloji](https://tr.wikipedia.org/wiki/Biyoloji) — Biyoloji ya da dirim bilimi, yaşamın bilimsel olarak incelenmesidir.
- [Mikrobiyoloji](https://tr.wikipedia.org/wiki/Mikrobiyoloji) — Mikrobiyoloji, mikroorganizmaları inceleyen bilim dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kimya_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: User:Luigi Chiesa · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Colonne_distillazione.jpg)*

---

## 2. Petrol rafinerisi

![Petrol rafinerisi](../../assets/lessons/oil_refinery.webp)

Petrol rafinerisi (kısaca rafineri olarak da adlandırılır), petrol endüstrisi'nde ham petrolün arıtılarak ve çeşitli işlemlerden geçirilerek nafta, benzin, dizel yakıtı, sıvılaştırılmış petrol gazı, asfalt, kerosen, bitüm, gudron, mazut, petrol koku ve fuel oil gibi kullanışlı ürünlere dönüştürüldüğü bir endüstriyel işlem tesisidir.

Etilen ve propilen gibi petrokimyasal ham maddeler de, nafta gibi ham petrol türevleri kullanılmasına gerek kalmadan ham petrolün parçalanması yoluyla direkt olarak üretilebilir. Ham petrol genellikle bir petrol üretim tesisinde çıkarılır ve işlenir. Gelen ham petrolün ve sıvı ürünlerin depolanması için petrol rafinerilerinin yakınında genellikle birer petrol deposu bulunur.

**Maddenin ana başlıkları:** Rafinerilerde kullanılan birim işlemler

**Komşu kavramlar:**

- [Petrol endüstrisi](https://tr.wikipedia.org/wiki/Petrol_end%C3%BCstrisi) — Petrol endüstrisi, petrol sanayi veya petrol ve doğal gaz endüstrisi, küresel olarak petrol ve petrol ürünlerinin aranması, çıkarılması, rafine edilmesi, taşınması ve pazarlanması süreçlerini kapsayan terimdir.
- [Nafta](https://tr.wikipedia.org/wiki/Nafta) — Nafta, yanıcı bir sıvı hidrokarbon karışımıdır.
- [Benzin](https://tr.wikipedia.org/wiki/Benzin) — Benzin, petrolden imal edilen bir tür yakıttır.
- [Sıvılaştırılmış petrol gazı](https://tr.wikipedia.org/wiki/S%C4%B1v%C4%B1la%C5%9Ft%C4%B1r%C4%B1lm%C4%B1%C5%9F_petrol_gaz%C4%B1) — Sıvılaştırılmış petrol gazı veya kısaca LPG (İngilizce: liquefied petroleum gas), ham petrolün rafinerilerde damıtılması esnasında veya petrol yataklarının üzerinde bulunan doğalgazın ayrıştırılması ile elde edilen ve…
- [Asfalt](https://tr.wikipedia.org/wiki/Asfalt) — Asfalt, dayanımlı akmaz halden katı hale kadar değişkenlik gösteren siyah, kahverengi ve gri tonlara sahip organik bir maddedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Petrol_rafinerisi) · CC BY-SA 4.0 — Görsel: Hans Peters for Anefo · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gulf_raffinaderij,_Rozenburg,_Bestanddeelnr_924-8259.jpg)*

---

## 3. Damıtma

![Damıtma](../../assets/lessons/distillation.webp)

Damıtma ya da destilasyon, iki veya daha fazla bileşen içeren bir karışımın ısıtılıp, buhar ve sıvı faz oluşturmak suretiyle daha uçucu bileşence zengin karışımların elde edilmesini sağlayan ayırma işlemidir. Ayırma işlemi sırasında, buhar faz daha uçucu olan A bileşeni tarafından zenginleşirken, sıvı faz ise kaynama sıcaklığı daha yüksek olan B bileşenince zenginleşir. Fakat yüzde 100 A içeren bir buhar faz elde edilemez.

Diğer bir tanımlama ile; tüm bileşenlerinin uçucu olmak zorunda olduğu, yüksek oranlarda ayırmaya izin veren bir çeşit ayırma işlemidir. İki veya daha fazla bileşenli sıvı karışımlarının ısıtılıp buhar ve sıvı faz oluşturulması suretiyle, daha uçucu bileşence zengin karışımların elde edilmesine denir.

Damıtmanın gerçekleştirilebilmesi için temel şart, denge durumuna erişmiş buhar-sıvı sisteminde, buhar fazın sıvı fazdan farklı bileşime sahip olmasıdır. Buhar ve sıvı faz bileşimleri aynı olursa, damıtmada yeterli bir ayırma gerçekleşmez.

Damıtma, özellikle organik bileşiklerin saflaştırılması ve ayrılmasında en çok kullanılan yöntemlerden biridir. Kaynama noktasında bulunan bir sıvıya daha fazla ısı verilirse sıvının sıcaklığı artmaz, verilen ısı sıvının buhar haline dönüşmesini sağlar. Sıcaklık, sıvının tamamen buhar halinde uzaklaşmasına kadar sabit kalır. Bu yöntemle buhar basınçları farklı olan sıvılar birbirinden ayrılabilir.

### 🔎 Türleri

Normal damıtma: Kaynama sıcaklığına yakın sıcaklıklarda bozunmayan maddelere uygulanır.

Fraksiyonlu damıtma: Kaynama noktaları birbirine yakın maddelerin ayrılmasında kullanılır.

Su buharı damıtması: Suda çözünmeyen ve miktarı az olan maddeleri uçucu olmayan karışımlardan ayırmak için özellikle madde 100 °C'nin üzerinde kaynıyorsa ve kaynama noktasına yakın sıcaklıklarda bozunuyorsa su buharı destilasyonu kullanılır. Kaynama sıcaklıklarının altında bozunabilen maddeler için de kullanılır.

Kuru damıtma: Katı maddelerin ısı etkisiyle parçalanıp damıtılabilir maddeler vermesi ve bunların damıtılması esasına dayanır. En büyük sakıncası katı maddelerin ısıyı iyi iletmemesi ve parçalanma sonucu istenmeyen ürünlerin de oluşmasıdır. Çalışma şekli normal damıtma olduğu gibidir. Ayırma ve saflaştırmadan çok sentez tekniği (örneğin keton sentezi) olarak önem taşır.

**Maddenin ana başlıkları:** Türleri

**Komşu kavramlar:**

- [Karışım](https://tr.wikipedia.org/wiki/Kar%C4%B1%C5%9F%C4%B1m) — Kimyada karışım; fiziksel yollarla ayrılabilen, iki veya daha fazla maddenin birleşimi ile oluşan malzemedir.
- [Buhar](https://tr.wikipedia.org/wiki/Buhar) — Buhar, bir maddenin, kritik noktasından düşük bir sıcaklıktaki gaz fazıdır.
- [Sıvı](https://tr.wikipedia.org/wiki/S%C4%B1v%C4%B1) — Sıvı, maddenin ana hâllerinden biridir. Sıvılar, belli bir şekli olmayan maddelerdir; içine konuldukları kabın şeklini alır, akışkandırlar.
- [Kaynama](https://tr.wikipedia.org/wiki/Kaynama) — Kaynama, sıvının buhar basıncının dış basınca eşit olduğunda, sıvının her yerinden gaz kabarcıklarının çıkması.
- [Organik bileşik](https://tr.wikipedia.org/wiki/Organik_bile%C5%9Fik) — Organik bileşikler, molekülleri karbon içeren kalabalık kimyasal bileşikler sınıfındandır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Dam%C4%B1tma) · CC BY-SA 4.0 — Görsel: Original PNG by User:Quantockgoblin, SVG adaptation by User:Slashme · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Simple_distillation_apparatus.svg)*

---

## 4. Kimyasal reaktör

![Kimyasal reaktör](../../assets/lessons/chemical_reactor.webp)

Kimyasal reaktörler bir kimyasal reaksiyonun gerçekleştirildiği proses ekipmanlarıdır. Kimya mühendisliğinde proses tasarımı ve analizinde sık kullanılan klasik bir ünite prosesidir. Bir kimyasal reaktörün tasarımı, kimya mühendisliğinin birden fazla unsurunun kullanılmasını gerektirir. Reaktörler proseste ham maddelerin ürünlere dönüştüğü oldukça temel bir ekipman olduğundan proses tasarımı açısından büyük önem arz eder. Kimya mühendisleri bir reaksiyonun net bugünkü değerini en üst düzeye çıkarmak için reaktörler tasarlar. Tasarımcılar satın alma ve işletme maliyetini en düşük seviyelerde tutarken bir yandan da üretilen ürün miktarını en yüksek seviyede tutmak için reaksiyonun ürünler yönünde mümkün olan en yüksek verimle devamlılığını sağlarlar. Enerji girişi, enerji çıkışı, ham madde maliyetleri, işçilik vb. işletme giderlerine örnek olarak verilebilir. Isıtma, soğutma, basıncı artırmak için pompalama, sürtünmeden kaynaklı basınç düşüşü ve çöktürme gibi durumlar da enerji değişimlerine birer örnektir.

Kimyasal reaktörlerin tasarımı ve reaksiyon kinetiğinin incelenmesi, üretim süreçleri için önemli bir konudur. Kimyasal reaksiyon mühendisliği, kimyasal reaktörlerin tasarımı ve özellikle de kimyasal kinetiğin endüstriyel sistemlere uygulanmasıyla ilgilenen bir kimya mühendisliği dalıdır.

### 🔎 Genel bakış

En sık kullanılan temel kimyasal reaktör çeşitleri tank ve boru (laminer akışlı ve piston akışlı reaktörler) tipi reaktörlerdir.

İki çeşit de hem sürekli hem de kesikli reaktör olarak kullanılabilir ve bir veya birden fazla katı madde içerebilir (reaktanlar, katalizörler veya diğer inert maddeler). Ancak reaktanlar ve ürünler büyük çoğunlukla sıvı veya gaz hâldeki akışkanlardır. Sürekli proseslerde reaktörler genellikle yatışkın hâlde çalıştırılırken, kesikli proseslerde geçiş hâlinde çalıştırılmalıdırlar. Bir reaktör ilk kez çalıştırılacağı veya kapatılacağı zaman geçiş halindedir ve ana proses değişkenleri zamanla değişir.

Çeşitli kimyasal reaktörlerin en önemli proses değişkenlerinin tahmin edilebilmesi için kullanılan üç idealleştirilmiş temel model vardır:

Sürekli karıştırmalı tank reaktör modeli (CSTR),

### 🔎 Başlıca reaktör çeşitleri

Reaktörler birçok değişkene göre sınıflandırılabilirler. Reaktörlerin sınıflandırılmasında net ayrımlar bulunmadığından birkaç duruma göre çeşitlere ayrılabilirler.

Kimyasal reaktörler çalışma prensiplerine göre sınıflandırıldığında üç ana gruba ayrılırlar. Bunlar kesikli, yarı kesikli ve sürekli reaktörlerdir.

Kesikli reaktörler en temel reaktör çeşididir. Kesikli reaktörler genelde küçük ölçekli üretim faaliyetlerinde ve geliştirilmekte olan yeni proseslerin test edilmesinde kullanılmaktadır. Aynı zamanda pahalı ürünlerin üretiminde ve sürekli operasyona çevrilmesi zor olan proseslerde de kullanılırlar. Pigment, boyar madde, polimer üretimi; süt sanayisi, içecek endüstrisi ve ilaç endüstrisi kesikli reaktörün kullanıldığı alanlardan bazılarıdır.

Kesikli reaktörler yatışkın olmayan hâlde çalışırlar. Reaksiyonun gerçekleştiği süre boyunca reaktöre herhangi bir ürün giriş çıkışı yoktur.

**Maddenin ana başlıkları:** Genel bakış · Başlıca reaktör çeşitleri

**Komşu kavramlar:**

- [Kimyasal reaksiyon](https://tr.wikipedia.org/wiki/Kimyasal_reaksiyon) — Kimyasal tepkime ya da kimyasal reaksiyon, iki veya daha fazla maddenin birbiri ile etkileşmesi sonucu kendi özelliklerini kaybederek yeni özellikte maddeler oluşturmasıdır.
- [Kimya mühendisliği](https://tr.wikipedia.org/wiki/Kimya_m%C3%BChendisli%C4%9Fi) — Kimya mühendisliği, kimya, matematik, fizik, biyoloji, mikrobiyoloji, biyokimya,ve ekonomi bilimlerini, ham maddelerin ya da kimyasalların daha kullanışlı ve değerli biçimlere dönüştürüldüğü proseslere uygulayan…
- [Proses tasarımı](https://tr.wikipedia.org/wiki/Proses_tasar%C4%B1m%C4%B1) — Kimya mühendisliğinde maddelerin istenilen fiziksel ve kimyasal dönüşümü için ünitelerin seçimi ve sıralanmasına proses tasarımı (veya süreç tasarımı) adı verilir.
- [Ünite prosesi](https://tr.wikipedia.org/wiki/%C3%9Cnite_prosesi) — Bir ''ünite prosesi'' (veya birim süreci), bir üretim sisteminde tanımlanabilen ve diğerlerinden ayrılabilen bir veya birden fazla gruplandırılmış işleme verilen addır.
- [Net bugünkü değer](https://tr.wikipedia.org/wiki/Net_bug%C3%BCnk%C3%BC_de%C4%9Fer) — Net bugünkü değer yatırımları karşılaştırırken ya da bir yatırımın değerini anlamaya çalışırken kullanılan bir yöntemdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kimyasal_reakt%C3%B6r) · CC BY-SA 4.0 — Görsel: Agriculturalengineer96 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Jpg250210929-1120373.png)*

---

## 📝 Çalışma Soruları

1. **Kimya mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Kimya mühendisliği** maddesinin «Kelime kökeni» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Kimya mühendisliği** ile **Kimya** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Petrol rafinerisi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Petrol rafinerisi** maddesinin «Rafinerilerde kullanılan birim işlemler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Petrol rafinerisi** ile **Petrol endüstrisi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Damıtma** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Damıtma** maddesinin «Türleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Damıtma** ile **Karışım** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Kimyasal reaktör** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Kimyasal reaktör** maddesinin «Genel bakış» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Kimyasal reaktör** ile **Kimyasal reaksiyon** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Kimya mühendisliği**, **Petrol rafinerisi**, **Damıtma**, **Kimyasal reaktör** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Kimya Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Kimya Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Kimya Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Kimya Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Kimya Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Kimya Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Kimya Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
