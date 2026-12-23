[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Biyoloji — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Biyoloji** | Biology | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 58.086.057 |
| 2 | **Hücre** | Cell (biology) | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **DNA** | DNA | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 1.161.647 |
| 4 | **Evrim** | Evolution | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Biyoloji"])
    B --> K1["Biyoloji"]
    K1 -.-> K1_1("Bilim")
    K1 -.-> K1_2("Yaşam")
    B --> K2["Hücre"]
    K2 -.-> K2_1("Canlı")
    K2 -.-> K2_2("Latince")
    B --> K3["DNA"]
    K3 -.-> K3_1("Nükleik asit")
    K3 -.-> K3_2("Organizma")
    B --> K4["Evrim"]
    K4 -.-> K4_1("Gen")
    K4 -.-> K4_2("Dünya")
```

---

## 1. Biyoloji

![Biyoloji](../../assets/lessons/biology.webp)

Biyoloji ya da dirim bilimi, yaşamın bilimsel olarak incelenmesidir. Geniş bir kapsama sahip bir doğa bilimidir ancak onu tek ve tutarlı bir alan olarak birbirine bağlayan birkaç birleştirici teması vardır. Örneğin, tüm organizmalar, gelecek nesillere aktarılabilen genlerde kodlanmış kalıtsal bilgileri işleyen hücrelerden oluşur. Bir diğer ana tema ise yaşamın birliğini ve çeşitliliğini açıklayan evrimdir. Enerji işleme, organizmaların hareket etmesine, büyümesine ve çoğalmasına izin verdiği için yaşam için de önemlidir. Son olarak, tüm organizmalar kendi iç ortamlarını düzenleyebilmektedir.

Gözlem, deney, ölçüm ve analiz gibi yöntemlerle bilgi toplayan ve bu bilgileri anlamlandırmak için teori, hipotez ve yasalar geliştiren bilim dalıdır.

Biyologlar, bir hücrenin moleküler biyolojisinden bitki ve hayvanların anatomi ve fizyolojisine ve popülasyonların evrimine kadar yaşamı çoklu organizasyon seviyelerinde inceleyebilirler. Bu nedenle, biyoloji içinde her biri araştırma sorularının doğası ve kullandıkları araçlarla tanımlanan çok sayıda alt disiplin vardır. Diğer bilim insanları gibi biyologlar da gözlem yapmak, sorular sormak, hipotezler üretmek, deneyler yapmak ve çevrelerindeki dünya hakkında sonuçlar çıkarmak için bilimsel yöntemi kullanırlar.

Dünya üzerinde 3,7 milyar yıldan daha uzun bir süre önce ortaya çıkan yaşam son derece çeşitlidir. Biyologlar, arkea ve bakteriler gibi prokaryotik organizmalardan protistler, mantarlar, bitkiler ve hayvanlar gibi ökaryotik organizmalara kadar çeşitli yaşam biçimlerini incelemeye ve sınıflandırmaya çalışmışlardır.

### 🔎 Tarih

Tıbbı da içeren bilimin en eski kökleri MÖ 3000 ila 1200 yıllarında Antik Mısır ve Mezopotamya'ya kadar uzanmaktadır. Onların katkıları antik Yunan doğa felsefesini biçimlendirmiştir. Aristoteles (MÖ 384-322) gibi Antik Yunan filozofları biyolojik bilginin gelişimine büyük katkıda bulunmuşlardır. Biyolojik nedenselliği ve yaşamın çeşitliliğini araştırmıştır. Sonra gelen Theophrastus, bitkilerin bilimsel olarak incelenmesine başlamıştır. Orta Çağ İslam dünyasında biyoloji üzerine yazan bilimle uğraşanlar arasında Cahiz (781-869), botanik üzerine yazan Dîneverî (828-896) ve anatomi ve fizyoloji üzerine yazan Razi (865-925) yer alır. Tıp özellikle Yunan filozof geleneğinde çalışan İslam bilginleri tarafından iyi çalışılmış, doğa tarihi ise büyük ölçüde Aristotelesçi düşünceye dayanmıştır.

### 🔎 Kimyasal temel

Tüm organizmalar kimyasal elementlerden oluşur; oksijen, karbon, hidrojen ve azot tüm organizmaların kütlesinin çoğunu (%96), kalsiyum, fosfor, kükürt, sodyum, klor ve magnezyum ise geri kalanının tümünü oluşturur. Değişik elementler birleşerek yaşam için temel olan su gibi bileşikler oluşturabilir. Biyokimya, canlı organizmalar içindeki ve bunlarla ilgili kimyasal süreçlerin incelenmesidir. Moleküler biyoloji, moleküler sentez, modifikasyon, mekanizmalar ve etkileşimler de olmak üzere hücreler içindeki ve arasındaki biyolojik aktivitenin moleküler temelini anlamaya çalışan biyoloji dalıdır.

Yaşam, yaklaşık 3,8 milyar yıl önce oluşan Dünya'nın ilk okyanusundan ortaya çıktı. O zamandan beri su, her organizmada en çok bulunan molekül olmaya devam etmektedir.

**Maddenin ana başlıkları:** Etimoloji · Tarih · Kimyasal temel · Hücreler · Genetik · Evrim · Çeşitlilik · Ekoloji

**Komşu kavramlar:**

- [Bilim](https://tr.wikipedia.org/wiki/Bilim) — Bilim veya ilim, nedensellik, merak ve amaç besleyen, olguları ve iddiaları deney, gözlem ve düşünce aracılığıyla sistematik bir şekilde inceleyen entelektüel ve uygulamalı disiplinler bütünüdür.
- [Yaşam](https://tr.wikipedia.org/wiki/Ya%C5%9Fam) — Yaşam veya hayat, sinyalizasyon ve kendi kendini idame ettirme süreçleri gibi biyolojik süreçlere sahip olan maddeyi, bu özelliklere sahip olmayan maddeden ayıran bir niteliktir ve büyüme, uyaranlara tepki verme,…
- [Gen](https://tr.wikipedia.org/wiki/Gen) — Gen, bir kalıtım birimidir. Bir DNA'nın belirli bir kısmını oluşturan nükleotid dizisidir.
- [Nesil](https://tr.wikipedia.org/wiki/Nesil) — Nesil ya da kuşak, yaklaşık olarak aynı zamanda doğan ve yaşayan tüm insanları ifade eder.
- [Hücre](https://tr.wikipedia.org/wiki/H%C3%BCcre) — Hücre bir canlının yapısal ve işlevsel özellikler gösterebilen en küçük birimidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Biyoloji) · CC BY-SA 4.0 — Görsel: Alvesgaspar · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Spider_and_fly_July_2008-1.jpg)*

---

## 2. Hücre

![Hücre](../../assets/lessons/cell_biology.webp)

Hücre bir canlının yapısal ve işlevsel özellikler gösterebilen en küçük birimidir. Hücre kelimesi, (İng. Cell); Latince küçük odacık anlamına gelen "cellula" kelimesinden Robert Hooke tarafından türetilmiştir. Hücrenin içerisinde "Solunum, Boşaltım, Beslenme, Sindirim" gibi yaşamsal faaliyetler gerçekleşir.

Robert Hooke, mikroskopla incelemekte olduğu şişe mantar parçasının yan yana dizili bitişik bölümlerden oluştuğunu görmüş. Etrafları çevrili ve içleri boş olan yapılarına uygun olarak bu yapı birimlerine "Hücre" ("Cellula") adını vermiş. Bu ismi 1665 yılında yayınladığı Micrographia adlı kitapta da kullanmıştır.

Daha sonra 1671 yılında Grew ve 1672 yılında Malpighi, bitkilerde de aynı yapı birimlerinin olduğunu bulmuşlardır. 19. yüzyılın ortalarında "Hücre Kuramı" ortaya atılmıştır. Günümüze dek geliştirilen hücre kuramı (hücrelerin yapısını, özelliklerini, oluşumlarını vb. tanımlayan kuram) biyolojiye büyük ilerlemeler sağlamıştır.

Hücreler, Atomların molekülleri, moleküllerin makromolekülleri, makromoleküllerin makromoleküler kompleksleri oluşturmasıyla meydana gelir. Hücreler, çok hücreli organizmalarda (canlılarda) dokuların en küçük yapı taşlarıdır ve yaşamın tüm özelliklerini sergilerler. Genel olarak tüm hücreler temelde aynı yapıya sahiptirler. Fakat bulundukları dokuya ve dolayısıyla fonksiyonlara bağlı olarak bazı özelleşmeler gösterirler. Bitkisel ve hayvansal her organizma, bu temel yapı taşlarından oluşur.

Hücreler, basit bir tanımla zar içerisindeki sitoplazma ve genetik bilgiyi çevreleyen bir çekirdekten meydana gelir ve ancak mikroskop yardımı ile görülebilirler.

### 🔎 Tarihçe

Robert Hooke, mikroskopla incelemekte olduğu şişe mantar parçasının yan yana dizili bitişik bölümlerden oluştuğunu görmüş. Etrafları çevrili ve içleri boş olan yapılarına uygun olarak bu yapı birimlerine "Hücre" ("Cellula") adını vermiş. Bu ismi 1665 yılında yayınladığı Micrographia adlı kitapta da kullanmıştır.

Daha sonra 1671 yılında Grew ve 1672 yılında Malpighi, bitkilerde de aynı yapı birimlerinin olduğunu bulmuşlardır. 19. yüzyılın ortalarında "Hücre Kuramı" ortaya atılmıştır. Günümüze dek geliştirilen hücre kuramı (hücrelerin yapısını, özelliklerini, oluşumlarını vb. tanımlayan kuram) biyolojiye büyük ilerlemeler sağlamıştır.

### 🔎 Yapısı

Hücreler, Atomların molekülleri, moleküllerin makromolekülleri, makromoleküllerin makromoleküler kompleksleri oluşturmasıyla meydana gelir. Hücreler, çok hücreli organizmalarda (canlılarda) dokuların en küçük yapı taşlarıdır ve yaşamın tüm özelliklerini sergilerler. Genel olarak tüm hücreler temelde aynı yapıya sahiptirler. Fakat bulundukları dokuya ve dolayısıyla fonksiyonlara bağlı olarak bazı özelleşmeler gösterirler. Bitkisel ve hayvansal her organizma, bu temel yapı taşlarından oluşur.

Hücreler, basit bir tanımla zar içerisindeki sitoplazma ve genetik bilgiyi çevreleyen bir çekirdekten meydana gelir ve ancak mikroskop yardımı ile görülebilirler.

**Maddenin ana başlıkları:** Tarihçe · Yapısı · Hücre çeşitleri · Hücre zarı (Plazma zarı) · Sitoplazma · Çekirdek · Organeller · Hücrelerdeki farklı ve benzer yapılar

**Komşu kavramlar:**

- [Canlı](https://tr.wikipedia.org/wiki/Canl%C4%B1) — Canlı ya da organizma, biyoloji ve ekolojide, yaşam fonksiyonlarını sürdürebilen, çevresine mümkün olduğunca uyum sağlayarak varlığını devam ettiren, basit yapı moleküllerinden ya da karmaşık organ sistemlerinden…
- [Latince](https://tr.wikipedia.org/wiki/Latince) — Latince (lingua Latina veya Latinum), Hint-Avrupa dillerinin İtalik koluna ait klasik bir dildir.
- [Robert Hooke](https://tr.wikipedia.org/wiki/Robert_Hooke) — Robert Hooke (18 Temmuz 1635 - 3 Mart 1703), teorik ve pratik açıdan yaptığı çalışmalarla bilimsel rönesansta büyük rol oynamış bir İngiliz hezârfen, doğa felsefecisi, mimar, mühendis, filozof ve bilim insanıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/H%C3%BCcre) · CC BY-SA 4.0 — Görsel: Unknown authorUnknown author · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Typical_human_cell.tif)*

---

## 3. DNA

![DNA](../../assets/lessons/dna.webp)

Deoksiribonükleik asit veya kısaca DNA, tüm organizmaların ve bazı virüslerin canlılık işlevleri ve biyolojik gelişmeleri için gerekli olan genetik talimatları taşıyan bir nükleik asittir. DNA'nın başlıca rolü bilgiyi uzun süre saklamasıdır. Protein ve RNA gibi hücrenin diğer bileşenlerinin inşası için gerekli olan bilgileri içermesinden dolayı DNA; bir kalıp, şablon veya reçeteye benzetilir. Bu genetik bilgileri içeren DNA parçaları gen olarak adlandırılır. Bazı DNA dizilerinin yapısal işlevleri vardır (kromozomların şeklini belirlemek gibi), diğerleri ise bu genetik bilginin ne şekilde (hangi hücrelerde, hangi şartlarda) kullanılacağının düzenlenmesine yararlar.

Kimyasal olarak DNA, nükleotit olarak adlandırılan basit birimlerden oluşan iki uzun polimerden oluşur. Bu polimerlerin omurgaları, ester bağları ile birbirine bağlanmış şeker ve fosfat gruplarından meydana gelir. Bu iki iplik birbirine ters yönde uzanır. Her bir şeker grubuna baz olarak adlandırılan dört tip molekülden biri bağlıdır. DNA'nın omurgası boyunca bu bazların oluşturduğu dizi, genetik bilgiyi kodlar. Protein sentezi sırasında bu bilgi, genetik kod aracılığıyla okununca proteinlerin amino asit dizisini belirler. Bu süreç sırasında DNA'daki bilgi, DNA'ya benzer yapıya sahip başka bir nükleik asit olan RNA'ya kopyalanır. Bu işleme transkripsiyon denir.

Hücrelerde DNA, kromozom olarak adlandırılan yapıların içinde yer alır. Hücre bölünmesinden evvel kromozomlar eşlenir, bu sırada DNA ikileşmesi gerçekleşir. Ökaryot canlılar (yani Hayvan, bitki, mantar ve Protistalar) DNA'larını hücre çekirdeği içinde bulundururken prokaryot canlılarda (yani bakteri ve arkelerde) DNA, hücre sitoplazmasında yer alır.

### 🔎 Özellikler

Nükleotit olarak adlandırılan birimlerden oluşan bir polimerdir. DNA zinciri 22 ila 26 Ångström arası (2,2-2,6 nanometre) genişliktedir, bir nükleotit birim 3,3 Å (0.33 nm) uzunluğundadır. Her bir birim çok küçük olmasına rağmen, DNA polimerleri milyonlarca nükleotitten oluşan muazzam moleküllerdir. Örneğin, en büyük insan kromozomu olan 1 numaralı kromozom yaklaşık 220 milyon baz çifti uzunluğundadır.

DNA'nın yarısı dişi bireyden yarısı da erkek bireyden gelir. Canlılarda DNA genelde tek bir molekül değil, birbirine sıkıca sarılı bir çift molekülden oluşur. Genelde çift sarmal olarak görülen DNA'nın günümüzde farklı çeşitleri görülmüştür. Bu iki uzun iplik sarmaşık gibi birbirine sarılarak bir çift sarmal oluşturur. Nükleotit birimler bir şeker, bir fosfat ve bir bazdan oluşurlar.

### 🔎 Kimyasal değişimler

Kromatin adı verilen bir yapı içinde DNA'nın paketlenmesi ile kromozomlar meydana gelir. Bu paketlenme gen ifadesine etki eder. Baz değişimi (modifikasyonu) bu paketlenmeyle ilişkilidir, öyle ki gen ifadesinin az olduğu veya hiç olmadığı yerlerde sitozin bazları yüksek derecede metilasyona uğramıştır. Örneğin, sitozin metilasyonu ile 5-metilsitozin meydana gelir, bu X kromozomu inaktivasyonu için önemlidir. Ortalama metilasyon düzeyi canlıdan canlıya fark eder: solucan Caenorhabditis elegans'da sitozin metilasyonu olmaz, buna karşın omurgalı DNA'sının %1 kadarı 5-metilsitozin içerebilir. 5-metilsitozinin önemli bir baz olmasına rağmen, onun deaminasyonu sonucu bir timin bazı oluşur, bu yüzden metillenmiş sitozinler mutasyona eğilimlidirler.

**Maddenin ana başlıkları:** Özellikler · Kimyasal değişimler · Biyolojik işlevleri · Proteinler ile etkileşim · Genetik Rekombinasyon · DNA metabolizmasının evrimi · Teknolojide kullanım · DNA araştırmasının tarihçesi

**Komşu kavramlar:**

- [Nükleik asit](https://tr.wikipedia.org/wiki/N%C3%BCkleik_asit) — Nükleik asitler, bütün canlı hücrelerde ve virüslerde bulunan, nükleotid birimlerden oluşmuş polimerlerdir.
- [Organizma](https://tr.wikipedia.org/wiki/Organizma) — Canlı ya da organizma, biyoloji ve ekolojide, yaşam fonksiyonlarını sürdürebilen, çevresine mümkün olduğunca uyum sağlayarak varlığını devam ettiren, basit yapı moleküllerinden ya da karmaşık organ sistemlerinden…
- [Virüs](https://tr.wikipedia.org/wiki/Vir%C3%BCs) — Virüs, canlı hücreleri enfekte edebilen ve böylece kendi kendine çoğalabilen mikroskobik büyüklükte ve hastalıklara yol açan biyolojik yaratıkların genel adıdır.
- [Gen](https://tr.wikipedia.org/wiki/Gen) — Gen, bir kalıtım birimidir. Bir DNA'nın belirli bir kısmını oluşturan nükleotid dizisidir.
- [Genetik](https://tr.wikipedia.org/wiki/Genetik) — Genetik ya da kalıtım bilimi, biyolojinin organizmalardaki kalıtım ve genetik varyasyonu inceleyen bir dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/DNA) · CC BY-SA 4.0 — Görsel: Zephyris · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:DNA_Structure%2BKey%2BLabelled.pn_NoBB.png)*

---

## 4. Evrim

![Evrim](../../assets/lessons/evolution.webp)

Evrim, popülasyondaki gen ve özellik dağılımının nesiller içerisinde seçilim baskısıyla değişmesidir. Bazen dünyanın evrimi, evrenin evrimi ya da kimyasal evrim gibi kavramlardan ayırmak amacıyla organik evrim ya da biyolojik evrim olarak da adlandırılır. Evrim, modern biyolojinin temel taşıdır. Bu teoriye göre hayvanlar, bitkiler ve Dünya'daki diğer tüm canlıların kökeni kendilerinden önce yaşamış türlere dayanır ve ayırt edilebilir farklılıklar, başarılı nesillerde meydana gelmiş genetik değişikliklerin bir sonucudur.

Evrim, bir canlı popülasyonunun genetik kompozisyonunun rastgele mutasyonlar yoluyla zamanla değişmesi anlamına gelir. Genlerdeki mutasyonlar, göçler veya çeşitli türler arasında yatay gen aktarımları sonucu türün bireylerinde yeni veya değişmiş özelliklerin (varyasyonların) ortaya çıkması, evrim sürecini yürüten temel etmendir. Evrim, bu yollarla oluşan değişimlerin popülasyon genelinde daha sık veya daha nadir hale gelmesiyle işler.

Dünya'daki canlı türlerinden henüz sadece 2 milyondan biraz fazlası tanımlanabilmiş ve sınıflanabilmiştir. Bazı tahminlere göre henüz tanımlanmamış 10 ila 30 milyon canlı türü vardır. Bir milimetrenin binde birinden kısa bakterilerden, yerden yüksekliği 100 metreyi, kütlesi binlerce tonu bulan sekoya servi ağaçlarına kadar dünyadaki canlı türleri, cüsse, biçim ve yaşayış biçimi açısından çok büyük farklılıklar gösterirler. Sıcak su kaynaklarında kaynama sıcaklığına yakın derecelerde yaşayan bakteriler olduğu gibi, Antarktika'daki buzullarda ya da tuz göllerinde -23 °C'ye varan sıcaklıklarda yaşayan su yosunları ve mantarlar vardır.

### 🔎 Tarihçe

İnsanlık tarihi boyunca değişik kültürler, insanın, diğer canlıların ve evreninin kökenini çeşitli şekillerde açıklamaya çalışmış bu çaba da pek çok farklı yaratılış mitine yol açmıştır. Yahudilik, Hristiyanlık ve İslam'da canlıların ortaya çıkışı bir yaratıcının tüm evreni yoktan (Latince: ex nihilo) var etmesiyle açıklanır.

İlk Hristiyan din adamlarından Nenizili Gregor ve Augustinus, tüm canlıların tanrı tarafından yaratılmadığını, bir kısmının sonradan tanrının yaratıklarından gelişerek oluştuğunu ileri sürmüştür. Bu iddiayı harekete geçiren güdü ise biyolojik değil, dinîdir. Bu din adamları, tüm canlı türlerinin, Tufan esnasında Nuh'un gemisine sığamayacağını, bu nedenle bir kısmının sonradan ortaya çıkmış olması gerektiğini düşünüyorlardı.

Antik Yunan filozofları, kendi yaratılış mitlerini oluşturmuşlardır. Anaksimandros, hayvanların şekil değiştirebildiklerini ileri sürmüştür.

### 🔎 Kalıtım

Canlılarda evrim, bir organizma için ayırt edici olan kalıtımsal fenotipik özelliklerin değişmesiyle oluşur. Örneğin, insanlarda göz rengi, kalıtsal bir özellik olup bir birey, "kahverengi göz özelliğini" ebeveynlerinin birinden miras almış olabilir. Kalıtım yoluyla devralınan özellikler, genler tarafından kontrol edilir ve bir organizmanın genomu içindeki tüm gen dizilerine onun genotipi denir.

Bir organizmanın yapısını ve davranışlarını oluşturan gözlemlenebilir tüm gen dizisine ise onun fenotipi denir. Bu özellikler, organizmanın sahip olduğu genotipin doğal çevre ile etkileşmesi sonucu oluşur. Sonuç olarak, bir canlının sahip olduğu fenotipin birçok yönü kalıtsal olarak devredilmez. Örneğin, bronz cilt, bir kişinin genotipi ile güneş ışığı arasındaki etkileşimi sonucu meydana gelir. Böylece, insanlarda bronz cilt, çocuklara kalıtım yoluyla aktarılmaz.

**Maddenin ana başlıkları:** Tarihçe · Kalıtım · Genetik varyasyonların oluşumu · Evrimi oluşturan süreçler · Evrimin canlılar üzerindeki etki ve sonuçları · Yaşamın evrimsel tarihi · Bilimsel statüsü · Uygulama alanları

**Komşu kavramlar:**

- [Gen](https://tr.wikipedia.org/wiki/Gen) — Gen, bir kalıtım birimidir. Bir DNA'nın belirli bir kısmını oluşturan nükleotid dizisidir.
- [Dünya](https://tr.wikipedia.org/wiki/D%C3%BCnya) — Dünya, Güneş Sistemi'nde Güneş'e en yakın üçüncü gezegen olup şu an için üzerinde yaşam ve sıvı su barındırdığı kesin olarak bilinen tek astronomik cisimdir.
- [Kimyasal evrim](https://tr.wikipedia.org/wiki/Kimyasal_evrim) — Kimyasal evrim iki anlam ve kullanıma sahiptir.
- [Kavram](https://tr.wikipedia.org/wiki/Kavram) — Kavram, nesnelerin ya da olayların ortak özelliklerini kapsayan ve bir ortak ad altında toplayan genel tasarımdır.
- [Biyoloji](https://tr.wikipedia.org/wiki/Biyoloji) — Biyoloji ya da dirim bilimi, yaşamın bilimsel olarak incelenmesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Evrim) · CC BY-SA 4.0 — Görsel: Charles Darwin · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Darwin_Tree_1837.png)*

---

## 📝 Çalışma Soruları

1. **Biyoloji** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Biyoloji** maddesinin «Etimoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Biyoloji** ile **Bilim** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Hücre** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Hücre** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Hücre** ile **Canlı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **DNA** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **DNA** maddesinin «Özellikler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **DNA** ile **Nükleik asit** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Evrim** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Evrim** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Evrim** ile **Gen** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Biyoloji**, **Hücre**, **DNA**, **Evrim** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Biyoloji Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Biyoloji: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Biyoloji: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Biyoloji: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Hesaplamalı Yapısal Biyoloji, De Novo Protein Tasarımı ve Geometrik Derin Öğrenme](04_Arastirma_ve_Bitirme/arastirma_protein_katlanmasi_alphafold_ve_yapisal_biyoloji.md)
- [Lisansüstü ve Akademik Kariyer — Biyoloji: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Biyoloji: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
