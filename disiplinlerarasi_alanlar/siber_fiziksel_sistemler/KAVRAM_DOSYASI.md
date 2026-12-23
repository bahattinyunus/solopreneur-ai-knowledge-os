[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Siber-Fiziksel Sistemler — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Siber fiziksel sistem** | Cyber-physical system | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 33.745 |
| 2 | **Nesnelerin interneti** | Internet of things | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Fourth Industrial Revolution** | Fourth Industrial Revolution | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Dijital ikiz** | Digital twin | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Siber-Fiziksel Sistemler"])
    B --> K1["Siber fiziksel sistem"]
    K1 -.-> K1_1("Sistem")
    K1 -.-> K1_2("Mekanizma")
    B --> K2["Nesnelerin interneti"]
    K2 -.-> K2_1("İngilizce")
    K2 -.-> K2_2("İnternet")
    B --> K3["Fourth Industrial Revolution"]
    K3 -.-> K3_1("Neologism")
    K3 -.-> K3_2("Technological advancement")
    B --> K4["Dijital ikiz"]
    K4 -.-> K4_1("Nesnelerin interneti")
```

---

## 1. Siber fiziksel sistem

![Siber fiziksel sistem](../../assets/lessons/cyber_physical_system.webp)

Siber-fiziksel sistemler (SFS), fiziksel bir mekanizmanın bilgisayar tabanlı algoritmalar tarafından kontrol edildiği veya izlendiği sistemlerdir. Siber-fiziksel sistemlerde, fiziksel ve yazılım bileşenleri derinlemesine iç içe geçmiştir, farklı mekansal ve zamansal ölçeklerde çalışabilir, çoklu ve farklı davranışsal modaliteler sergileyebilir ve bağlamla değişen şekillerde birbirleriyle etkileşime girebilir. SFS örnekleri arasında akıllı şebeke, otonom otomobil sistemleri, tıbbi izleme, endüstriyel kontrol sistemleri, robotik sistemler ve otomatik pilot aviyonik projeleri sayılabilir.

SFS, disiplinlerarası yaklaşımları, sibernetik, mekatronik, tasarım ve süreç bilimini birleştirme teorisini içerir. Sürecin genel gidişatı genellikle gömülü sistemler olarak adlandırılır. Gömülü sistemlerde, daha çok hesaplama öğelerine yönelim varken, fiziksel öğeler ve hesaplama öğeleri arasındaki bağlantıya daha az eğilim vardır. SFS aynı temel mimariyi paylaşan Nesnelerin İnterneti'ne (IoT) benzer; yine de SFS, fiziksel ve hesaplama unsurları arasında daha yüksek bir kombinasyon ve koordinasyon sunar.

Siber-fiziksel sistemlerin öncü alanları; havacılık, otomotiv, kimyasal süreçler, sivil altyapı, enerji, sağlık, üretim, ulaşım, eğlence ve tüketici aletleri gibi çeşitli alanlardır.

### 🔎 Genel bakış

Daha geleneksel gömülü sistemlerin aksine, tam teşekküllü bir SFS tipik olarak bağımsız cihazlar yerine fiziksel giriş ve çıkışla etkileşen öğeler ağı olarak tasarlanmıştır. Bu kavram, hesaplama zekasına uygun bir yaklaşım sergiler. Dolayısıyla robotik ve sensör ağları arasındaki akıllı mekanizmalara yakından bağlıdır. Bilim ve mühendislikte devam eden ilerlemeler, akıllı mekanizmalarla hesaplama ve fiziksel öğeler arasındaki bağlantıyı geliştirerek siber-fiziksel sistemlerin uyumluluğunu, özerkliğini, verimliliğini, işlevselliğini, güvenilirliğini, güvenliğini ve kullanılabilirliğini artırır. Bu, siber-fiziksel sistemlerin potansiyelini çeşitli yönlerde genişletmektedir: müdahale (örn. Çarpışmadan kaçınma ); hassasiyet (örneğin, robotik cerrahi ve nano seviye imalat); tehlikeli veya erişilemeyen ortamlarda çalışma (ör.

### 🔎 Mobil Siber-Fiziksel Sistemler

Mobil siber-fiziksel sistemler, adından da anlaşılacağı üzere hareket edebilme yeteneğine sahiptir ve siber-fiziksel sistemlerin önemli bir alt kategorisidir. Mobil fiziksel sistemlere örnek olarak insanlar veya hayvanlar tarafından taşınan mobil robotik ve elektronikler verilebilir. Akıllı telefonların popülaritesindeki artış, mobil siber-fiziksel sistemler alanına olan ilgiyi artırmıştır. Akıllı telefon platformları, en ideal mobil siber-fiziksel sistemlerin başında gelmektedir. Bunun nedenini aşağıdaki gibi sıralayabiliriz:

İşleme yeteneği, yerel depolama gibi önemli hesaplama kaynakları

Dokunmatik ekranlar, kameralar, GPS çipleri, hoparlörler, mikrofon, ışık sensörleri, yakınlık sensörleri gibi çoklu duyusal giriş / çıkış cihazları

Cihazları İnternet'e veya diğer cihazlara bağlamak için WiFi, 4G, EDGE, Bluetooth gibi çoklu iletişim mekanizmaları

**Maddenin ana başlıkları:** Genel bakış · Mobil Siber-Fiziksel Sistemler · Örnekler · Tasarım · Konunun Önemi · Daha Fazla Bilgi

**Komşu kavramlar:**

- [Sistem](https://tr.wikipedia.org/wiki/Sistem) — Dizge ya da sistem, birbiriyle etkileşen veya ilişkili olan, bir bütün oluşturan cisim veya varlıkların bileşkesidir.
- [Mekanizma](https://tr.wikipedia.org/wiki/Mekanizma) — Mühendislikte mekanizma, girdi kuvvetlerini ve hareketi istenen çıktı kuvveti ve hareket grubuna dönüştüren cihazdır.
- [Robotik](https://tr.wikipedia.org/wiki/Robotik) — Robotik, robotların tasarımı, yapımı, işletimi ve kullanımına ilişkin disiplinler arası bir çalışma ve uygulamadır.
- [Otomatik pilot](https://tr.wikipedia.org/wiki/Otomatik_pilot) — Otomatik pilot (ya da otopilot; İngilizce autopilot), bir hava aracı, deniz aracı veya uzay aracının yolunu bir insan operatör tarafından sürekli manuel kontrol gerektirmeden kontrol etmek için kullanılan bir sistemdir.
- [Sibernetik](https://tr.wikipedia.org/wiki/Sibernetik) — Sibernetik (Yunanca kybernétes: "dümenci") veya güdüm bilimi; canlı ve cansız tüm karmaşık sistemlerin denetlenmesi ve yönetilmesini inceleyen bilim dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Siber_fiziksel_sistem) · CC BY-SA 4.0 — Görsel: The British Library · No restrictions · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:11_of_%27Notes_on_the_Geography_of_North_America,_physical_and_political_..._With_coloured_physical_map%27_(11102170686).jpg)*

---

## 2. Nesnelerin interneti

![Nesnelerin interneti](../../assets/lessons/internet_of_things.webp)

Nesnelerin interneti (İngilizce: internet of things, IoT), fiziksel nesnelerin birbirleriyle veya daha büyük sistemlerle bağlantılı olduğu iletişim ağıdır. İnternet üzerinden diğer cihazlara ve sistemlere bağlanmak ve veri alışverişi yapmak amacıyla sensörler, yazılımlar ve diğer teknolojilerle gömülüdür. Nesnelerin tekil anahtar ile işaretlenerek internet altyapısı üzerinden birlikte çalışabilmesi ve bu sayede küçük parçaların toplamından daha büyük değerler oluşturulması öngörülmüştür. Askeri sistem için "askerî nesnelerin interneti" yaratılmıştır.

Birden çok teknolojinin, gerçek zamanlı analitiğin, makine öğreniminin, emtia sensörlerinin ve gömülü sistemlerin yakınsaması nedeniyle işler gelişti. Geleneksel gömülü sistemler, kablosuz sensör ağı, yapay zekâ, ortam zekası, kontrol sistemleri, otomasyon (ev otomasyonu ve bina otomasyonu dahil) ve diğer alanlar, nesnelerin internetini etkinleştirmeye katkıda bulunur.

Amerikan Federal Ticaret Komisyonu nesnelerin internetini "günlük kullanımımızda olan nesnelerin internete bağlanıp veri gönderip alması kabiliyeti" olarak tanımlamıştır.

Nesnelerin interneti açısından, nesne kavramı oldukça geniş bir anlama sahiptir. Her türlü izleme cihazları, sensörler, biochipler veya erişim düzenekleri nesne olarak nitelendirilmektedir. Bir cihazın "akıllı" sayılabilmesi ve nesne olarak nitelendirilebilmesi için gerekli şartlar: Tekil bir isme sahip olması (unique id), bağlanılabilir olması ve bir sensörü olmasıdır. Bu sayede, akıllı nesne dünyanın herhangi bir yerinden erişilebilir ve kontrol edilebilir hale gelmektedir.

### 🔎 Uygulama alanları

Akıllı şehir uygulamaları; trafik, park yeri, ışıklandırma, atık yönetimi gibi konularda yerel yönetimlerin ve şehir sakinlerinin zamanı ve diğer kaynakları daha verimli kullanmalarını, işbirliği içerisinde çalışmalarını sağlayan sistemlerdir.

Trafik sistemlerinde; anlık veya geleceğe dönük tahmini trafik yoğunluğu bilgilerinin oluşturulması ve dağıtılmasına yönelik uygulamalar bulunmaktadır.

Araç park uygulamaları, gideceğiniz bölgedeki mevcut park yerlerini, park yerlerine ait doluluk oranlarını ve park yeri ücretini size sağlayabilmektedirler.

Atık yönetimi uygulamaları, çöp konteynerlerinin doluluk oranlarının takip edilmesi ile çöp araçları ile yapılan toplama faaliyetlerinin optimizasyonu, konteyner noktalarının değiştirilmesi ve konteyner büyüklüklerinin değiştirilmesi konularında bilgi verebilmektedirler.

### 🔎 Önemli kavramlar ve alt başlıklar

Nesnelerin interneti projelerinde çıktının, şirketin iş katmanına bir kabiliyet veya katma değer eklemesi beklenmektedir. Fiziksel ortamlardan akarak gelen yüksek miktardaki sensör verilerinin (data), analizler ardından iş katmanına bilgi (information) olarak iletilmesi amacıyla gerekli olan analiz mimarisinin ve çözümlerinin bulunduğu analiz sistemleri geliştirilmektedir.

Nesnelerin interneti projelerinde hangi sensörlerden nasıl veri toplanacağı, hangi geçit (gateway) üzerinden merkezi sunuculara veri iletileceği, veri iletişim protokolleri, karar mekanizmalarının planlanması faaliyetleri bu başlık altında gerçekleştirilmektedir.

Sensörlerin enerji ihtiyaçlarının ve iletişim donanımı gereksinimlerinin en düşük düzeyde tutulması amacıyla, güvenli iletişim prensipleri de göz önünde tutularak özel veri iletişim mekanizmaları/protokolleri geliştirilmektedir.

**Maddenin ana başlıkları:** Uygulama alanları · Önemli kavramlar ve alt başlıklar · Nesnelerin interneti şirketleri

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [İnternet](https://tr.wikipedia.org/wiki/%C4%B0nternet) — İnternet, bilgisayar sistemlerini birbirine bağlayan elektronik iletişim ağıdır.
- [Sensör](https://tr.wikipedia.org/wiki/Sens%C3%B6r) — Sensör,, fiziksel bir olayı tespit etmek amacıyla bir çıkış sinyali üreten cihazdır.
- [Gömülü sistem](https://tr.wikipedia.org/wiki/G%C3%B6m%C3%BCl%C3%BC_sistem) — Gömülü sistem, bilgisayarın kendisini kontrol eden cihaz tarafından içerildiği özel amaçlı bir sistemdir.
- [Yapay zekâ](https://tr.wikipedia.org/wiki/Yapay_zek%C3%A2) — Yapay zekâ (İngilizce: Artificial intelligence, AI); hesaplama sistemlerinin öğrenme, akıl, problem çözme, algılama ve karar verme gibi tipik olarak insan zekâsıyla ilişkilendirilen görevleri yerine getirme yeteneğidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Nesnelerin_interneti) · CC BY-SA 4.0 — Görsel: Leenaborbarua · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Internet_of_Things_using_NEST.png)*

---

## 3. Fourth Industrial Revolution

![Fourth Industrial Revolution](../../assets/lessons/industry_4_0.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

The Fourth Industrial Revolution, also known as 4IR, Industry 4.0 or the Intelligence Age, is a neologism describing rapid technological advancement in the 21st century. It follows the Third Industrial Revolution (the "Information Age"). The term was popularized in 2016 by Klaus Schwab, the World Economic Forum founder and former executive chairman, who asserts that these developments represent a significant shift in industrial capitalism.

A part of this phase of industrial change is the joining of technologies like artificial intelligence, gene editing, to advanced robotics that blur the lines between the physical, digital, and biological worlds.

Throughout this, fundamental shifts are taking place in how the global production and supply network operates through ongoing automation of traditional manufacturing and industrial practices, using modern smart technology, large-scale machine-to-machine communication (M2M), and the Internet of things (IoT). This integration results in increasing automation, improving communication and self-monitoring, and the use of smart machines that can analyse and diagnose issues without the need for human intervention.

It also represents a social, political, and economic shift from the digital age of the late 1990s and early 2000s to an era of embedded connectivity distinguished by the ubiquity of technology in society that changes the ways humans experience and know the world around them. It posits that we have created and are entering an augmented social reality compared to just the natural senses and industrial ability of humans alone.

### 🔎 History

The phrase Fourth Industrial Revolution was first introduced by a team of scientists developing a high-tech strategy for the German government. Klaus Schwab, former executive chairman of the World Economic Forum (WEF), introduced the phrase to a wider audience in a 2015 article published by Foreign Affairs. "Mastering the Fourth Industrial Revolution" was the 2016 theme of the World Economic Forum Annual Meeting, in Davos-Klosters, Switzerland.

On 10 October 2016, the Forum announced the opening of its Centre for the Fourth Industrial Revolution in San Francisco. This was also subject and title of Schwab's 2016 book. Schwab includes in this fourth era technologies that combine hardware, software, and biology (cyber-physical systems), and emphasizes advances in communication and connectivity.

### 🔎 Characteristics

In essence, the Fourth Industrial Revolution is the trend towards automation and data exchange in manufacturing technologies and processes which include cyber-physical systems (CPS), internet of things (IoT), cloud computing, cognitive computing, and artificial intelligence.

Machines improve human efficiency in performing repetitive functions, and the combination of machine learning and computing power allows machines to carry out increasingly complex tasks.

**Maddenin ana başlıkları:** History · Characteristics · Trends · Challenges · Country applications · Industry applications · Future

**Komşu kavramlar:**

- [Neologism](https://en.wikipedia.org/wiki/Neologism) — In linguistics, a neologism (,; also known as a coinage) is any newly formed word, term, or phrase that has gained popular or institutional recognition and is becoming accepted into mainstream language.
- [Technological advancement](https://en.wikipedia.org/wiki/Technological_advancement) — Technological change or technological development is the overall process of invention, innovation and diffusion of technology or processes.
- [Third Industrial Revolution](https://en.wikipedia.org/wiki/Third_Industrial_Revolution) — The Information Age is a historical period that began in the mid-20th century.
- [Klaus Schwab](https://en.wikipedia.org/wiki/Klaus_Schwab) — Klaus Martin Schwab (German: [klaʊs ˈmaʁtiːn ʃvaːp]; born 30 March 1938) is a German mechanical engineer, economist, and founder of the World Economic Forum (WEF). He was the WEF's chairman from January 1971 until his…
- [World Economic Forum](https://en.wikipedia.org/wiki/World_Economic_Forum) — The World Economic Forum (WEF) is an international advocacy non-governmental organization and think tank, based in Cologny, Canton of Geneva, Switzerland.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Fourth_Industrial_Revolution) · CC BY-SA 4.0 — Görsel: ChristophRoser. Please credit "Christoph Roser at AllAboutLean.com". · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Industry_4.0.png)*

---

## 4. Dijital ikiz

![Dijital ikiz](../../assets/lessons/digital_twin.webp)

Dijital ikiz, gerçek dünya nesnelerinin, süreçlerinin veya sistemlerinin sanal bir simülasyonunu temsil eden bir dijital modeldir. İkizler, fiziksel nesnenin özelliklerini, performansını ve davranışını taklit ederek, gerçek zamanlı olarak analiz, tahmin ve optimizasyon sağlar. Bu teknoloji, özellikle endüstriyel İnternet ve Nesnelerin İnterneti (IoT) alanlarında yaygın olarak kullanılmaktadır.

Dijital İkiz kavramı, 2000'li yılların başında Dr. Michael Grieves tarafından ortaya atılmıştır. İlk olarak NASA tarafından uzay araçlarının bakımı ve onarımı için kullanılmıştır. Günümüzde ise, dijital ikizler enerji, otomotiv, sağlık, imalat ve ulaştırma gibi birçok sektörde kullanılmaktadır.

Dijital İkiz teknolojisi, çeşitli alanlarda kullanılabilir:

Ürün Tasarımı ve Geliştirme: Dijital İkizler, ürünlerin tasarım aşamasında, performans ve dayanıklılık testlerinin gerçekleştirilmesine olanak tanır.

Üretim: Üretim süreçlerini optimize etmek ve bakım ihtiyaçlarını önceden tahmin etmek için kullanılır.

İşletme ve Bakım: Dijital İkizler, tesislerin ve ekipmanların işletme ve bakım süreçlerini optimize ederek, enerji verimliliğini artırır ve bakım maliyetlerini azaltır.

Eğitim ve Simülasyon: Dijital İkizler, eğitim amacıyla kullanılarak, gerçek sistemler üzerinde çalışan personel için riskleri azaltır ve eğitimin kalitesini artırır.

Dijital İkiz teknolojisi, Nesnelerin İnterneti (IoT) cihazları, sensörler ve ağlarla entegre edilerek, sürekli veri akışı sağlar. Yapay zeka (AI) ve makine öğrenimi (ML) algoritmaları kullanarak, bu veriler analiz edilir ve gerçek zamanlı olarak fiziksel nesnenin durumu hakkında bilgi sağlar.

### 🔎 Tarihçe

Dijital İkiz kavramı, 2000'li yılların başında Dr. Michael Grieves tarafından ortaya atılmıştır. İlk olarak NASA tarafından uzay araçlarının bakımı ve onarımı için kullanılmıştır. Günümüzde ise, dijital ikizler enerji, otomotiv, sağlık, imalat ve ulaştırma gibi birçok sektörde kullanılmaktadır.

### 🔎 Uygulamalar

Dijital İkiz teknolojisi, çeşitli alanlarda kullanılabilir:

Ürün Tasarımı ve Geliştirme: Dijital İkizler, ürünlerin tasarım aşamasında, performans ve dayanıklılık testlerinin gerçekleştirilmesine olanak tanır.

Üretim: Üretim süreçlerini optimize etmek ve bakım ihtiyaçlarını önceden tahmin etmek için kullanılır.

İşletme ve Bakım: Dijital İkizler, tesislerin ve ekipmanların işletme ve bakım süreçlerini optimize ederek, enerji verimliliğini artırır ve bakım maliyetlerini azaltır.

Eğitim ve Simülasyon: Dijital İkizler, eğitim amacıyla kullanılarak, gerçek sistemler üzerinde çalışan personel için riskleri azaltır ve eğitimin kalitesini artırır.

Dijital İkiz teknolojisi, Nesnelerin İnterneti (IoT) cihazları, sensörler ve ağlarla entegre edilerek, sürekli veri akışı sağlar.

**Maddenin ana başlıkları:** Tarihçe · Uygulamalar · İlgili Teknolojiler ve Kavramlar · Örnek Dijital İkiz Projeleri

**Komşu kavramlar:**

- [Nesnelerin interneti](https://tr.wikipedia.org/wiki/Nesnelerin_interneti) — Nesnelerin interneti (İngilizce: internet of things, IoT), fiziksel nesnelerin birbirleriyle veya daha büyük sistemlerle bağlantılı olduğu iletişim ağıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Dijital_ikiz) · CC BY-SA 4.0 — Görsel: SumitAwinash · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Oil_rig_Jan_23.jpg)*

---

## 📝 Çalışma Soruları

1. **Siber fiziksel sistem** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Siber fiziksel sistem** maddesinin «Genel bakış» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Siber fiziksel sistem** ile **Sistem** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Nesnelerin interneti** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Nesnelerin interneti** maddesinin «Uygulama alanları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Nesnelerin interneti** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Fourth Industrial Revolution** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Fourth Industrial Revolution** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Fourth Industrial Revolution** ile **Neologism** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Dijital ikiz** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Dijital ikiz** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Dijital ikiz** ile **Nesnelerin interneti** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Siber fiziksel sistem**, **Nesnelerin interneti**, **Fourth Industrial Revolution**, **Dijital ikiz** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Siber-Fiziksel Sistemler Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Siber-Fiziksel Sistemler: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Siber-Fiziksel Sistemler: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Siber-Fiziksel Sistemler: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Siber-Fiziksel Sistemler: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Siber-Fiziksel Sistemler: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Siber-Fiziksel Sistemler: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
