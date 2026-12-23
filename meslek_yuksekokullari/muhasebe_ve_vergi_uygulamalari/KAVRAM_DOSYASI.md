[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Muhasebe ve Vergi Uygulamaları — Kavram Dosyası

> Bu dosya bölümün 3 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Kayıt tutma** | Bookkeeping | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 8.674 |
| 2 | **Fatura** | Invoice | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 5.708 |
| 3 | **Hesap makinesi** | Calculator | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 21.984 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Muhasebe ve Vergi Uygulamaları"])
    B --> K1["Kayıt tutma"]
    K1 -.-> K1_1("Muhasebe")
    K1 -.-> K1_2("Defter")
    B --> K2["Fatura"]
    K2 -.-> K2_1("Satıcı")
    K2 -.-> K2_2("Alıcı")
    B --> K3["Hesap makinesi"]
```

---

## 1. Kayıt tutma

![Kayıt tutma](../../assets/lessons/bookkeeping.webp)

Kayıt tutma finansal işlemlerin kaydıdır ve işletmede muhasebe sürecinin bir parçasıdır. İşlemler, satın alma, satış, makbuz ve bireysel bir kişi veya kuruluş / kurum tarafından yapılan ödemeleri içerir. Tek girişli ve çift girişli defter tutma sistemleri dahil olmak üzere çeşitli standart kayıt tutma yöntemleri vardır. Bunlar "gerçek" kayıt tutma olarak görünse de, finansal işlemlerin kaydedilmesi için herhangi bir işlem, kayıt tutma işlemidir.

Kayıt tutma, bir işletmenin günlük finansal işlemlerini kaydeden bir muhasebecinin eseridir. Genellikle günlük defterleri (satışların, alımların, makbuzların ve ödemelerin kayıtlarını içeren) tutarlar ve nakit veya kredili her bir finansal işlemi doğru günlük defterine, yani küçük kasa defterine, tedarikçi defteri, müşteri defterine gelirler. Bundan sonra bir muhasebeci, muhasebeci tarafından kaydedilen bilgilerden finansal raporlar oluşturabilir.

Kayıt tutma, temel olarak finansal muhasebenin kayıt tutma yönlerini ifade eder ve tüm işlemler ve bir işletmenin diğer etkinlikleri için kaynak belgeler hazırlamayı içerir.

Muhasebeci kitapları deneme dengesi aşamasına getirir: bir muhasebeci, genel muhasebeci tarafından hazırlanan deneme dengesi ve defterlerini kullanarak gelir tablosu ve bilançoyu hazırlayabilir.

**Komşu kavramlar:**

- [Muhasebe](https://tr.wikipedia.org/wiki/Muhasebe) — Muhasebe, bir işletmenin varlıkları ve kaynakları üzerindeki mali nitelikteki bilgileri kayıt, sınıflandırma, özetleme, analiz etme ve yorumlama gibi fonksiyonlar ile takip eden bilimsel bir sistemdir.
- [Defter](https://tr.wikipedia.org/wiki/Defter) — Defter, üzerinde yazı veya çizim yapılması amacıyla boş kâğıtların birleştirilmesiyle meydana getirilen bir nesnedir.
- [Muhasebeci](https://tr.wikipedia.org/wiki/Muhasebeci) — Bir muhasebeci, yöneticilerin, yatırımcıların, vergi otoritelerinin ve diğerlerinin kaynak tahsisi konusunda karar vermelerine yardımcı olan finansal bilgilerin güvenliğinin ölçülmesi, açıklanması veya temin edilmesi…
- [Gelir](https://tr.wikipedia.org/wiki/Gelir) — Gelir, kişinin dönem başındaki servetinin dönem sonundaki servetine eşit olması koşuluyla, o dönem içinde tüketebileceği mal ve hizmet miktarı toplamıdır.
- [Gelir tablosu](https://tr.wikipedia.org/wiki/Gelir_tablosu) — Gelir tablosu, işletmenin belirli bir dönemde elde ettiği tüm gelirler ile bu gelirlerin elde edilmesi için katlandığı giderleri ve bunların sonucunda oluşan kâr veya zararı gösteren bir mâlî tablodur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kay%C4%B1t_tutma) · CC BY-SA 4.0 — Görsel: Narziss Renner · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fuggerkontor.jpg)*

---

## 2. Fatura

![Fatura](../../assets/lessons/invoice.webp)

Fatura, satıcı firma tarafından alıcı firma adına tanzim edilen, mal veya hizmetin satıldığını gösteren bir belgedir.

Genel olarak fatura içeriği aşağıdaki hususları içerir:

Satıcı ve alıcı firmanın ticari ismi/unvanı, adresi, kaşesi, imzası ve fatura miktarının, örneğin katma değer vergisi için, vergi kayıt numarası,

Faturanın numarası (genellikle bu numaranın satıcı tarafından belirlenememesi için numaralı baskı fatura koçanları ya da uygun bilgisayar programı kullanılması, muhasebe kaydının numara sırasıyla yapılması, iptal ve düzeltmelerin eskisini işaretleyip yeni fatura ya da kredi faturası düzenleyerek yapılması şart koşulur.)

Ödemenin ne kadarının ne çeşit vergi olduğu (vergi miktarının vergiyi alan ülke para birimi ile belirtilmesi de genellikle şart koşulur.)

### 🔎 Fatura yerine geçen belgeler

a)Yazar kasa (Makineli Kasa) Kayıt Fişleri

Yazar kasa Fişi: Kullanan işletmelerin yaptıkları satışlar için vermek zorunda oldukları fişlerdir. Faturaya göre daha hızlı düzenlendiği için tercih edilir. Üzerinde el yazısı ile imza bulunmaz (istisnalar hariç)

Fatura ve Yazar kasa fişi karşılaştırması

Toptancılar Fatura kullanır, Yazar kasa fişi kullanamazlar. Çünkü az sayıda ama büyük miktarlarda ürün satarlar. Hız değil, güvenilirlik önemlidir

Perakendeciler Yazar kasa fişi kullanırlar. Ancak aşağıdaki durumlarda Fatura keserler:

(Aynı işlem için hem fatura hem fiş istenemez ve düzenlenemez. Yalnızca biri verilir.)

Müşteri tarafından istenmesi halinde, değeri kaç lira olursa olsun, malı satan veya işi yapanın fatura vermesi zorunludur. Örneğin işletmesi için ürün alanlar işletmenin muhasebe kayıtlarında gider gösterip vergiden düşebilmek için mutlaka fatura almalıdır. (İstisnalar olabilir.

### 🔎 Fatura benzeri (karıştırılan) belgeler

Makbuz: Bir nesne ya da bir miktar paranın teslim alındığına dair verilen imzalı belgelerdir. Kapsamı faturadan daha geniştir. Alışveriş ve ticari işlem dışında da mal veya para alınmış olabilir. Yani ticari olmayan türleri bulunabilir. Örneğin: Bağış Makbuzu, Aidat Makbuzu. Ancak ticari türleri de bulunabilir: Müstahsil Makbuzu, Serbest Meslek Makbuzu,

Dekont: Özellikle bankalarda parasal hareketleri göstermek için düzenlenir.

Pos Cihazı SLIP'i Pos Cihazı ile Yapılan İşlemlerde Verilen Satış Belgesi Fatura Yerine Geçmez.

Ayrıca Özel muayenehane ve özel hastanelerce düzenlenen reçeteler de tıpkı fatura gibi vergilendirmeye kaynak teşkil eder.

**Maddenin ana başlıkları:** Tarihçe · Fatura yerine geçen belgeler · Fatura benzeri (karıştırılan) belgeler · Türkiye'de fatura

**Komşu kavramlar:**

- [Satıcı](https://tr.wikipedia.org/wiki/Sat%C4%B1c%C4%B1) — Satış, belirli bir zaman diliminde satılan mal veya hizmet sayısı ile ilgili faaliyetlerdir.
- [Alıcı](https://tr.wikipedia.org/wiki/Al%C4%B1c%C4%B1) — Alıcı bir soyadıdır ve şu anlamlara gelebilir:
- [Katma değer vergisi](https://tr.wikipedia.org/wiki/Katma_de%C4%9Fer_vergisi) — Katma değer vergisi veya kısaca KDV, yapılan mal ve hizmet teslimlerinde, mal ve hizmeti teslim edenin ödediği ancak teslim alana yüklenen bir harcama vergisidir. %1'den %20'ye kadar değişmektedir.
- [Bilgisayar programı](https://tr.wikipedia.org/wiki/Bilgisayar_program%C4%B1) — Bilgisayar programı, bilgisayara belirli bir işlemi ya da işlemleri gerçekleştirebilmesi için verilen komut ya da komutlar bütünüdür.
- [Muhasebe](https://tr.wikipedia.org/wiki/Muhasebe) — Muhasebe, bir işletmenin varlıkları ve kaynakları üzerindeki mali nitelikteki bilgileri kayıt, sınıflandırma, özetleme, analiz etme ve yorumlama gibi fonksiyonlar ile takip eden bilimsel bir sistemdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Fatura) · CC BY-SA 4.0 — Görsel: G. Courveille 1925 · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:G._Courveille_Facture_de_1925.jpg)*

---

## 3. Hesap makinesi

![Hesap makinesi](../../assets/lessons/calculator.webp)

Hesap makinesi, ilk zamanlar dört işlemi yapabilen, daha sonraları geliştirilerek her türlü sayısal işlemi yapar duruma getirilen elektronik ve mekanik bir araçtır.

Erken çağlarda hesap yapmak için abaküs ve benzeri sayma tahtaları kullanılırdı. En eski sayma tahtalarının ahşabın dayanıksızlığı sebebiyle günümüze ulaşmadığı düşünülmektedir.

1623 yılında Wilhelm Schickard ilk mekanik hesap makinesini Almanya'daki Heidelberg Üniversitesinde geliştirdi. Schickard'ın geliştirmiş olduğu araç çarpma ve 6 haneli toplama işlemlerini yapabiliyordu.

Yaklaşık yirmi yıl kadar sonra, 1642 yılında Fransız filozof Blaise Pascal dört işlemi yapabilen bir Pascaline hesap makinesini tasarladı. Gottfried Wilhelm Leibniz 1671 yılında kare kökünü alabilen dört işlemi yapabilen mekanik bir aygıt tasarladı. Ancak bu aygıtlar, çok yaygın olarak kullanılmamıştır. Bunlardan yaklaşık bir asır kadar sonra Charles Xavier Thomas'ın bulduğu dört işlemi ve karekök alma işlemini yapabilen Aritmometre, 1970'lere kadar kullanılmış olan mekanik hesap makinelerinin atası olmuştur.

Daha sonra üretilen bu hesap makineleri, ara sonuçları toplayan, eski sonuçların saklanıp gerektiğinde kullanılabilmesini sağlayan, trigonometrik, istatistiksel ve ileri matematik işlevleri içeren ve programlanabilir özellikleri ile daha çok bilgisayarlara benzeyen çok karmaşık elektronik cihazlar haline gelmiştir.

Şeritli hesap makinesi, genelde muhasebe alanında kullanılan, denetimi sağlamak için kağıda baskı yapabilen hesap makinesine denir.

Cep hesap makinesi, dört ana işlemle beraber en az aritmetik işlevleri gerçekleştirebilen en basit ve küçük boyutlu hesap makinesidir.

### 🔎 Tarihçe

Erken çağlarda hesap yapmak için abaküs ve benzeri sayma tahtaları kullanılırdı. En eski sayma tahtalarının ahşabın dayanıksızlığı sebebiyle günümüze ulaşmadığı düşünülmektedir.

1623 yılında Wilhelm Schickard ilk mekanik hesap makinesini Almanya'daki Heidelberg Üniversitesinde geliştirdi. Schickard'ın geliştirmiş olduğu araç çarpma ve 6 haneli toplama işlemlerini yapabiliyordu.

Yaklaşık yirmi yıl kadar sonra, 1642 yılında Fransız filozof Blaise Pascal dört işlemi yapabilen bir Pascaline hesap makinesini tasarladı. Gottfried Wilhelm Leibniz 1671 yılında kare kökünü alabilen dört işlemi yapabilen mekanik bir aygıt tasarladı. Ancak bu aygıtlar, çok yaygın olarak kullanılmamıştır. Bunlardan yaklaşık bir asır kadar sonra Charles Xavier Thomas'ın bulduğu dört işlemi ve karekök alma işlemini yapabilen Aritmometre, 1970'lere kadar kullanılmış olan mekanik hesap makinelerinin atası olmuştur.

### 🔎 Türleri

Şeritli hesap makinesi, genelde muhasebe alanında kullanılan, denetimi sağlamak için kağıda baskı yapabilen hesap makinesine denir.

Cep hesap makinesi, dört ana işlemle beraber en az aritmetik işlevleri gerçekleştirebilen en basit ve küçük boyutlu hesap makinesidir.

Programlanabilir hesap makinesi, karışık hesapların kısa yol tuşları kullanarak işlemlerin hızla yapılabildiği hesap makinesine denir. (Bilimsel hesap makinesi olarak da bilinir.)

Standard işlem: İşlem sırasına göre rakam ve matematik işaretlerinin makineye aktarımı (' 2 + 2 = ': sonuç 4 )

RPN işlem: Önce rakamların sonra matematik işlemin makineye aktarımı (' 2 ent 2 + ': sonuç 4 )

**Maddenin ana başlıkları:** Tarihçe · Türleri

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Hesap_makinesi) · CC BY-SA 4.0 — Görsel: Mc681 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Casio_calculator_JS-20WK_in_201901_002.jpg)*

---

## 📝 Çalışma Soruları

1. **Kayıt tutma** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Kayıt tutma** ile **Muhasebe** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Fatura** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Fatura** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Fatura** ile **Satıcı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Hesap makinesi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Hesap makinesi** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Kayıt tutma**, **Fatura**, **Hesap makinesi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Muhasebe ve Vergi Uygulamaları Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Muhasebe ve Vergi Uygulamaları: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Muhasebe ve Vergi Uygulamaları: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Muhasebe ve Vergi Uygulamaları: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Muhasebe ve Vergi Uygulamaları: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Muhasebe ve Vergi Uygulamaları: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Muhasebe ve Vergi Uygulamaları: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
