[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Yapay Zeka ve Veri Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Yapay sinir ağları** | Neural network (machine learning) | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Makine öğrenimi** | Machine learning | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 4.682.739 |
| 3 | **Grafik işlem birimi** | Graphics processing unit | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 11.934 |
| 4 | **Derin öğrenme** | Deep learning | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 680.712 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Yapay Zeka ve Veri Mühendisliği"])
    B --> K1["Yapay sinir ağları"]
    K1 -.-> K1_1("Bilgi işlem")
    K1 -.-> K1_2("Biyoloji")
    B --> K2["Makine öğrenimi"]
    K2 -.-> K2_1("Veri")
    K2 -.-> K2_2("Algoritma")
    B --> K3["Grafik işlem birimi"]
    K3 -.-> K3_1("Grafik")
    K3 -.-> K3_2("GPU")
    B --> K4["Derin öğrenme"]
    K4 -.-> K4_1("Yapay sinir ağları")
    K4 -.-> K4_2("Algoritma")
```

---

## 1. Yapay sinir ağları

![Yapay sinir ağları](../../assets/lessons/artificial_neural_network.webp)

Yapay sinir ağları (YSA), insan beyninin bilgi işleme tekniğinden esinlenerek geliştirilmiş bir sinir ağı ve bilgi işlem teknolojisidir. YSA ile basit biyolojik sinir sisteminin çalışma şekli taklit edilir. Yani biyolojik sinir hücrelerinin ve bu hücrelerin birbirleri ile arasında kurduğu sinaptik bağın dijital olarak modellenmesidir. Nöronlar çeşitli şekillerde birbirlerine bağlanarak ağlar oluştururlar. Bu ağlar öğrenme, hafızaya alma ve veriler arasındaki ilişkiyi ortaya çıkarma kapasitesine sahiptirler. Diğer bir ifadeyle, YSA'lar, normalde bir insanın düşünme ve gözlemlemeye yönelik doğal yeteneklerini gerektiren problemlere çözüm üretmektedir. Bir insanın, düşünme ve gözlemleme yeteneklerini gerektiren problemlere yönelik çözümler üretebilmesinin temel sebebi ise insan beyninin ve dolayısıyla insanın sahip olduğu yaşayarak veya deneyerek öğrenme yeteneğidir.

Biyolojik sistemlerde öğrenme, nöronlar arasındaki sinaptik bağlantıların ayarlanması ile olur. Yani, insanlar doğumlarından itibaren bir yaşayarak öğrenme süreci içerisine girerler. Bu süreç içinde beyin sürekli bir gelişme göstermektedir. Yaşayıp tecrübe ettikçe sinaptik bağlantılar ayarlanır ve hatta yeni bağlantılar oluşur. Bu sayede öğrenme gerçekleşir. Bu durum YSA için de geçerlidir. Öğrenme, eğitme yoluyla örnekler kullanarak olur; başka bir deyişle, gerçekleşme girdi/çıktı verilerinin işlenmesiyle, yani eğitme algoritmasının bu verileri kullanarak bağlantı ağırlıklarını bir yakınsama sağlanana kadar, tekrar tekrar ayarlamasıyla olur.

### 🔎 Nörobilgisayar

Nörobilgisayar, genellikle çok hız gerektiren ve büyük boyuttaki problemlerin çözülmesi için tamamen yapay sinir ağı teknolojisine dayanarak geliştirilmiş bilgisayar türüdür.

Siemens tarafından geliştirilmiş synapse 1 nörobilgisayarı, bir ana bilgisayara ethernet kartı ile bağlanıp çalışabilen bir bilgisayardır. 8 Tane MA-16 sistolik dizi yongası kullanmaktadır. Bu bilgisayarın performansı 25 mhz ile saniyede 3.2 milyar çarpım (16 bit\*16 bit) ve toplama işlemi yapabilecek bir güce sahiptir.

**Maddenin ana başlıkları:** Nörobilgisayar

**Komşu kavramlar:**

- [Bilgi işlem](https://tr.wikipedia.org/wiki/Bilgi_i%C5%9Flem) — Bilgi işlem, bir kurumun verilerini ve bilgisini saklayan, işleyen ve ayrıştıran bölümüne denir.
- [Biyoloji](https://tr.wikipedia.org/wiki/Biyoloji) — Biyoloji ya da dirim bilimi, yaşamın bilimsel olarak incelenmesidir.
- [Beyin](https://tr.wikipedia.org/wiki/Beyin) — Beyin (Eski Türkçede meñi, Orta Türkçede mengi ya da meyin), sinir sisteminin merkezi olarak hizmet eden bir organıdır.
- [Ajan tabanlı modelleme](https://tr.wikipedia.org/wiki/Ajan_tabanl%C4%B1_modelleme) — Bir ajan tabanlı modelleme (Agent-based model, ABM), sistem üzerindeki etkilerini bir bütün olarak değerlendirmek amacıyla özerk temsilcilerin (kuruluşlar veya gruplar gibi bireysel veya toplu varlıklar) eylemlerini ve…
- [Bilgisayar ağı](https://tr.wikipedia.org/wiki/Bilgisayar_a%C4%9F%C4%B1) — Bilgisayar ağı, küçük bir alan içerisindeki veya uzak mesafelerdeki bilgisayarların ve/veya iletişim cihazını iletişim hatları aracılığıyla birbirine bağlandığı, dolayısıyla bilgi ve sistem kaynaklarının farklı…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Yapay_sinir_a%C4%9Flar%C4%B1) · CC BY-SA 4.0 — Görsel: Glosser.ca · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Colored_neural_network.svg)*

---

## 2. Makine öğrenimi

![Makine öğrenimi](../../assets/lessons/machine_learning.webp)

Makine öğrenimi (ML), veriden öğrenebilen ve görünmeyen verilere genelleştirebilen ve dolayısıyla açık talimatlar olmadan görevleri yerine getirebilen istatistiksel algoritmaların geliştirilmesi ve incelenmesiyle ilgilenen, yapay zekâda akademik bir disiplindir. Makine öğrenimi, bilgisayarların deneyimlerinden öğrenerek karmaşık görevleri otomatikleştirmeyi sağlayan bir yapay zeka alanıdır. Bu, veri analizi yaparak örüntüler tespit etme ve tahminlerde bulunma yeteneğine dayanır. Son zamanlarda yapay sinir ağları, performans açısından önceki birçok yaklaşımı geride bırakmayı başardı.

Makine öğrenimi yaklaşımları, doğal dil işleme, bilgisayar görüşü, konuşma tanıma, e-posta filtreleme, tarım ve tıp dahil olmak üzere birçok alana uygulanmıştır. Bu teknikler, genellikle tahmine dayalı analitik olarak tanımlanan iş sorunlarına yönelik uygulamalarda önemli bir rol oynamaktadır. ML, iş sorunlarına yönelik uygulamasında tahmine dayalı analitik denir. Makine öğreniminin tümü istatistiksel temelli olmasa da, hesaplamalı istatistiksel yöntemlerinin önemli bir kaynağıdır.

ML'nin matematiksel temelleri matematiksel optimizasyon (matematiksel programlama) yöntemleriyle sağlanır. Veri madenciliği, gözetimsiz öğrenme yoluyla keşifsel veri analizine (EDA) odaklanan ilgili (paralel) bir bilim dalıdır.

Teorik bir bakış açısından bakıldığında, muhtemelen yüksek olasılıklı doğru (PAC) öğrenme, makine öğrenimini tanımlamak için bir çerçeve sağlar.

Makine öğrenimi araştırmalarının odaklandığı konu bilgisayarlara karmaşık örüntüleri algılama ve veriye dayalı akılcı kararlar verebilme becerisi kazandırmaktır.

### 🔎 Özet

Makine öğrenimi, bilgisayarların, açıkça programlanmadan karmaşık görevleri otomatikleştirmeyi öğrenmelerini sağlar. Belirli görevleri yerine getirmeleri için sağlanan verilerdeki örüntüleri ve ilişkileri keşfederek bu örüntüleri yeni durumlara uygulama yeteneği kazandırır. Bilgisayarlara atanan basit görevler için, makineye eldeki sorunu çözmek için gereken tüm adımları nasıl uygulayacağını bildiren algoritmalar programlamak mümkündür; bilgisayar tarafında öğrenmeye gerek yoktur. Daha gelişmiş görevlerde insan için gerekli algoritmaları elle yapmak zor olabilir. Uygulamada, insan programcıların gerekli her adımı belirlemesinden ziyade, makinenin kendi algoritmasını geliştirmesine yardımcı olmak daha etkili olabilir.

Makine öğrenimi disiplini, bilgisayarlara tam olarak tatmin edici bir algoritmanın bulunmadığı görevleri gerçekleştirmeyi öğretmek için çeşitli yaklaşımlar kullanır.

### 🔎 Tarihçe

Makine öğrenimi terimi 1959'da bilgisayar oyunları ve yapay zeka alanında öncü ve IBM çalışanı olan Amerikalı Arthur Samuel tarafından icat edildi. 1960'larda makine öğrenimi araştırmasının temsili bir kitabı, Nilsson'un Öğrenme Makineleri hakkındaki kitabıydı ve çoğunlukla örüntü sınıflandırması için makine öğrenimi ile ilgiliydi. Model tanıma ile ilgili ilgi, 1973'te Duda ve Hart tarafından tanımlandığı gibi 1970'lerde de devam etti.

1981'de, bir sinir ağı 'nın bilgisayar terminalinden 40 karakteri (26 harf, 10 rakam ve 4 özel sembol) tanımayı öğrenmesi için öğretme stratejilerinin kullanımına ilişkin bir rapor verildi.

**Maddenin ana başlıkları:** Özet · Tarihçe · Diğer alanlarla ilişkiler · Teori · Uygulamalar · İnsan etkileşimi · Öğrenme yaklaşımları

**Komşu kavramlar:**

- [Veri](https://tr.wikipedia.org/wiki/Veri) — Veri (İng. ve Lat. datum; ç. data), ham (işlenmemiş) gerçek enformasyon parçacığına verilen addır.
- [Algoritma](https://tr.wikipedia.org/wiki/Algoritma) — Algoritma, belli bir problemi çözmek veya belirli bir amaca ulaşmak için tasarlanan yol.
- [Yapay zekâ](https://tr.wikipedia.org/wiki/Yapay_zek%C3%A2) — Yapay zekâ (İngilizce: Artificial intelligence, AI); hesaplama sistemlerinin öğrenme, akıl, problem çözme, algılama ve karar verme gibi tipik olarak insan zekâsıyla ilişkilendirilen görevleri yerine getirme yeteneğidir.
- [Yapay sinir ağları](https://tr.wikipedia.org/wiki/Yapay_sinir_a%C4%9Flar%C4%B1) — Yapay sinir ağları (YSA), insan beyninin bilgi işleme tekniğinden esinlenerek geliştirilmiş bir sinir ağı ve bilgi işlem teknolojisidir.
- [Doğal dil işleme](https://tr.wikipedia.org/wiki/Do%C4%9Fal_dil_i%C5%9Fleme) — Doğal Dil İşleme, yaygın olarak NLP (Natural Language Processing) olarak bilinen yapay zekâ ve dilbilim alt kategorisidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Makine_%C3%B6%C4%9Frenimi) · CC BY-SA 4.0 — Görsel: Original: Alisneaky Vector: Zirguezi · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kernel_Machine.svg)*

---

## 3. Grafik işlem birimi

![Grafik işlem birimi](../../assets/lessons/graphics_processing_unit.webp)

Grafik işlemci birimi ya da kısaca GPU (İngilizce'de Graphics Processing Unit kelimelerin kısaltılmışı), kişisel bilgisayar, iş istasyonları veya oyun konsollarında grafik yaratımı için kullanılan aygıttır. Çağdaş GPU'lar bilgisayar grafiklerini işleme ve göstermekte son derece verimlidir ve yüksek paralel yapıları kompleks algoritmalar için CPU'dan daha etkin kılar. GPU ekran kartının hemen üstünde olabileceği gibi anakarta entegrede halde de olabilir. Yeni masaüstü bilgisayarların ve laptopların %90'ından fazlasında özel GPU'lardan çok daha güçsüz olan entegre GPU'lar kullanılmaktadır.

Sayısal görüntü işleme ve bilgisayar grafiklerini hızlandırmak için tasarlanmış olup, ayrı bir grafik kartında bir bileşen olarak veya anakartlara, cep telefonlarına, kişisel bilgisayarlara, iş istasyonlarına ve oyun konsollarına gömülü olarak mevcuttur. Daha sonra, paralel yapıları nedeniyle utanç verici derecede paralel problemleri içeren grafik dışı hesaplamalar için kullanışlı oldukları keşfedilmiştir. GPU'ların çok sayıda hesaplamayı hızla gerçekleştirebilme yeteneği, veri yoğun ve hesaplama gerektiren görevlerin üstesinden gelmede üstün oldukları yapay zeka (YZ) da dahil olmak üzere çeşitli alanlarda benimsenmelerine yol açmıştır. Diğer grafik dışı kullanımlar arasında sinir ağlarının eğitimi ve kripto para madenciliği yer almaktadır.

### 🔎 Grafik hızlandırıcılar

GPU kayan nokta ve benzeri işlemleri hesaplamak için ekran kartına eklenmiş bir tip CPU'dur.

Grafik Hızlandırıcı grafik yaratımında kullanılan özel matematiksel işlemleri içeren yongalar barındırır.

GPU, CPU'dan direkt ekrana çizimden daha hızlı çalışacak temel işlemler uygular.

### 🔎 Özel grafik kartları

GPU'ların en kuvvetli tipi olup, genellikle anakart üstündeki PCI Express (PCIe) ya da Accelerated Graphics Port (AGP) gibi genişleme slotlarına takılır ve bu sayede kolayca değiştirilebilir veya üst bir sürüme yükseltilebilir. Çok az grafik kartı şu anda Peripheral Component Interconnect (PCI) slotlarını kullanmaktadır. Bunun nedeni bant genişliklerinin çok sınırlı olmasıdır. Bu nedenle sadece PCIe ya da AGP slotu bulunmadığında tercih edilir.

Nvidia'nın SLI ya da AMD'nin CrossFire teknolojisi birden fazla grafik kartının aynı anda kullanılıp işlem gücünün arttırılmasına olanak sağlamaktadır.

**Maddenin ana başlıkları:** Grafik hızlandırıcılar · Özel grafik kartları

**Komşu kavramlar:**

- [Grafik](https://tr.wikipedia.org/wiki/Grafik) — Grafik veya çizge, görüntünün bir yüzey üzerinde temsil edilmesidir.
- [GPU](https://tr.wikipedia.org/wiki/GPU) — Grafik işlemci birimi ya da kısaca GPU (İngilizce'de Graphics Processing Unit kelimelerin kısaltılmışı), kişisel bilgisayar, iş istasyonları veya oyun konsollarında grafik yaratımı için kullanılan aygıttır.
- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Kişisel bilgisayar](https://tr.wikipedia.org/wiki/Ki%C5%9Fisel_bilgisayar) — Kişisel bilgisayar veya PC (İngilizce: personal computer), şahsi kullanıma yönelik özel olarak tasarlanmış, herhangi bir uzman veya operatörün yardımı olmadan kişilerin kendi başlarına kullanabileceği bilgisayar türüdür.
- [Bilgisayar grafikleri](https://tr.wikipedia.org/wiki/Bilgisayar_grafikleri) — Bilgisayar grafikleri, bilgisayarların ve özel bir grafik donanımı ve yazılımının yardımıyla bir bilgisayar tarafından görüntü verisinin temsilini kullanarak oluşturulmuş grafiklerdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Grafik_i%C5%9Flem_birimi) · CC BY-SA 4.0 — Görsel: ScotXW · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Generic_block_diagram_of_a_GPU.svg)*

---

## 4. Derin öğrenme

![Derin öğrenme](../../assets/lessons/deep_learning.webp)

Derin öğrenme (aynı zamanda derin yapılandırılmış öğrenme, hiyerarşik öğrenme ya da derin makine öğrenmesi) bir veya daha fazla gizli katman içeren yapay sinir ağları ve benzeri makine öğrenme algoritmalarını kapsayan çalışma alanıdır.

Yani en az bir adet yapay sinir ağının (YSA) kullanıldığı ve birçok algoritma ile, bilgisayarın eldeki verilerden yeni veriler elde etmesidir.

Derin öğrenme gözetimli, yarı gözetimli veya gözetimsiz olarak gerçekleştirilebilir. Derin yapay sinir ağları pekiştirmeli öğrenme yaklaşımıyla da başarılı sonuçlar vermiştir.

Yapay sinir ağları, biyolojik sistemlerdeki bilgi işleme ve dağıtılmış iletişim düğümlerinden esinlenilmiştir.

Yapay sinir ağlarının biyolojik beyinlerden çeşitli farklılıkları vardır. Özellikle, sinir ağları statik ve sembolik olma eğilimindeyken, çoğu canlı organizmanın biyolojik beyni dinamik(plastik) ve analogtur.

### 🔎 Tarihçe

Derin öğrenme kavramı, 1940'lardan beri geliştirilen sinir ağlarına dayanmaktadır. 1980'ler ve 1990'lar boyunca, araştırmacılar geri yayılım (backpropagation) ve destek vektör makineleri gibi daha gelişmiş tekniklerle sinir ağları üzerinde çalıştılar. 2000'lerde, büyük miktarda etiketli verinin ve daha güçlü donanımların kullanılabilir hale gelmesiyle, derin öğrenme alanında büyük ilerlemeler kaydedildi. Bu dönemde, yapay sinir ağları ve derin öğrenme, tanıma ve sınıflandırma görevlerinde insan seviyesinde performans sergilemeye başladı.

### 🔎 Derin Öğrenme Modelleri ve Teknikleri

Derin öğrenme modelleri, farklı yapı ve işlevlere sahip çeşitli sinir ağlarından oluşur. Başlıca derin öğrenme modelleri şunlardır:

Derin öğrenme algoritmaları, büyük veri kümesi üzerinde eğitilerek başarılı tahminler yapabilirler. Bu süreçte sıkça kullanılan teknikler şunlardır:

Dropout ve düzenlileştirme (Regularization)

**Maddenin ana başlıkları:** Tarihçe · Derin Öğrenme Modelleri ve Teknikleri · Uygulama Alanları

**Komşu kavramlar:**

- [Yapay sinir ağları](https://tr.wikipedia.org/wiki/Yapay_sinir_a%C4%9Flar%C4%B1) — Yapay sinir ağları (YSA), insan beyninin bilgi işleme tekniğinden esinlenerek geliştirilmiş bir sinir ağı ve bilgi işlem teknolojisidir.
- [Algoritma](https://tr.wikipedia.org/wiki/Algoritma) — Algoritma, belli bir problemi çözmek veya belirli bir amaca ulaşmak için tasarlanan yol.
- [YSA](https://tr.wikipedia.org/wiki/YSA) — Yapay sinir ağları (YSA), insan beyninin bilgi işleme tekniğinden esinlenerek geliştirilmiş bir sinir ağı ve bilgi işlem teknolojisidir.
- [Pekiştirmeli öğrenme](https://tr.wikipedia.org/wiki/Peki%C5%9Ftirmeli_%C3%B6%C4%9Frenme) — Pekiştirmeli öğrenme, davranışçılıktan esinlenen, öznelerin bir ortamda en yüksek ödül miktarına ulaşabilmesi için hangi eylemleri yapması gerektiğiyle ilgilenen bir makine öğrenmesi yaklaşımıdır.
- [Bilgisayarlı görü](https://tr.wikipedia.org/wiki/Bilgisayarl%C4%B1_g%C3%B6r%C3%BC) — Bilgisayarlı görü, bilgisayarların dijital görüntülerden veya videolardan nasıl bir anlam çıkarabileceğiyle ilgilenen disiplinler arası bilimsel bir alandır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Derin_%C3%B6%C4%9Frenme) · CC BY-SA 4.0 — Görsel: Sven Behnke · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Deep_Learning.jpg)*

---

## 📝 Çalışma Soruları

1. **Yapay sinir ağları** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Yapay sinir ağları** maddesinin «Nörobilgisayar» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Yapay sinir ağları** ile **Bilgi işlem** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Makine öğrenimi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Makine öğrenimi** maddesinin «Özet» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Makine öğrenimi** ile **Veri** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Grafik işlem birimi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Grafik işlem birimi** maddesinin «Grafik hızlandırıcılar» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Grafik işlem birimi** ile **Grafik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Derin öğrenme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Derin öğrenme** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Derin öğrenme** ile **Yapay sinir ağları** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Yapay sinir ağları**, **Makine öğrenimi**, **Grafik işlem birimi**, **Derin öğrenme** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Yapay Zeka ve Veri Mühendisliği Terminolojisi ve Akademik Hazırlık](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Yapay Zeka ve Veri Mühendisliğinin Matematiksel Aksiyomları ve İlk İlkeleri](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Çekirdek Makine Öğrenmesi, Derin Öğrenme ve Veri Mühendisliği](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İleri Uzmanlık Alanları, MLOps ve Uçtan Uca Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Modern Büyük Dil Modelleri (LLM), Akıl Yürütme Mimarileri ve Otonom Ajan Sistemleri](04_Arastirma_ve_Bitirme/arastirma_modern_llm_mimarileri_ve_akil_yurutme.md)
- [Lisansüstü ve Akademik Kariyer — Lisansüstü Yapay Zeka Literatürü ve Bilimsel Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Yapay Zeka ve Veri Mühendisliğinde Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
