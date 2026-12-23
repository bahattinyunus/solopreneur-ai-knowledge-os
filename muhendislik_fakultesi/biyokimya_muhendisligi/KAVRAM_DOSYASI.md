[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Biyokimya Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Bioreactor** | Bioreactor | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 74.238 |
| 2 | **Enzim** | Enzyme | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 3.061.663 |
| 3 | **Fermantasyon** | Fermentation | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 564.414 |
| 4 | **Kromatografi** | Chromatography | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 5.095.032 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Biyokimya Mühendisliği"])
    B --> K1["Bioreactor"]
    K1 -.-> K1_1("Organism")
    K1 -.-> K1_2("Stainless steel")
    B --> K2["Enzim"]
    K2 -.-> K2_1("Kataliz")
    K2 -.-> K2_2("Kimyasal tepkime")
    B --> K3["Fermantasyon"]
    K3 -.-> K3_1("Oksijen")
    K3 -.-> K3_2("Glikoliz")
    B --> K4["Kromatografi"]
    K4 -.-> K4_1("Pigment")
    K4 -.-> K4_2("Kimyasal bağlar")
```

---

## 1. Bioreactor

![Bioreactor](../../assets/lessons/bioreactor.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A bioreactor is any manufactured device or system that supports a biologically active environment. In one case, a bioreactor is a vessel in which a chemical process is carried out which involves organisms or biochemically active substances derived from such organisms. This process can either be aerobic or anaerobic. These bioreactors are commonly cylindrical, ranging in size from litres to cubic metres, and are often made of stainless steel.

It may also refer to a device or system designed to grow cells or tissues in the context of cell culture. These devices are being developed for use in tissue engineering or biochemical/bioprocess engineering.

On the basis of mode of operation, a bioreactor may be classified as batch, fed batch or continuous (e.g. a continuous stirred-tank reactor model). An example of a continuous bioreactor is the chemostat.

Organisms or biochemically active substances growing in bioreactors may be submerged in liquid medium or may be anchored to the surface of a solid medium. Submerged cultures may be suspended or immobilized. Suspension bioreactors may support a wider variety of organisms, since special attachment surfaces are not needed, and can operate at a much larger scale than immobilized cultures. However, in a continuously operated process the organisms will be removed from the reactor with the effluent. Immobilization is a general term describing a wide variety of methods for cell or particle attachment or entrapment. It can be applied to basically all types of

### 🔎 Design

Bioreactor design is a relatively complex engineering task, which is studied in the discipline of biochemical/bioprocess engineering. Under optimum conditions, the microorganisms or cells are able to perform their desired function with limited production of impurities. The environmental conditions inside the bioreactor, such as temperature, nutrient concentrations, pH, and dissolved gases (especially oxygen for aerobic fermentations) affect the growth and productivity of the organisms. The temperature of the fermentation medium is maintained by a cooling jacket, coils, or both. Particularly exothermic fermentations may require the use of external heat exchangers. Nutrients may be continuously added to the fermenter, as in a fed-batch system, or may be charged into the reactor at the beginning of fermentation.

### 🔎 Types

A photobioreactor (PBR) is a bioreactor which incorporates some type of light source (that may be natural sunlight or artificial illumination). Virtually any translucent container could be called a PBR, however the term is more commonly used to define a closed system, as opposed to an open storage tank or pond.

Photobioreactors are used to grow small phototrophic organisms such as cyanobacteria, algae, or moss plants. These organisms use light through photosynthesis as their energy source and do not require sugars or lipids as energy

source. Consequently, risk of contamination with other organisms like bacteria or fungi is lower in photobioreactors when compared to bioreactors for heterotroph organisms.

**Maddenin ana başlıkları:** Design · Types · Modelling

**Komşu kavramlar:**

- [Organism](https://en.wikipedia.org/wiki/Organism) — An organism is any living thing that functions as an individual.
- [Stainless steel](https://en.wikipedia.org/wiki/Stainless_steel) — Stainless steel is an iron-based alloy that contains chromium, making it resistant to rust and corrosion.
- [Cell culture](https://en.wikipedia.org/wiki/Cell_culture) — Cell culture or tissue culture is the process by which cells are grown under controlled conditions, generally outside of their natural environment.
- [Tissue engineering](https://en.wikipedia.org/wiki/Tissue_engineering) — Tissue engineering is a biomedical engineering discipline that uses a combination of cells, engineering, materials methods, and suitable biochemical and physicochemical factors to restore, maintain, improve, or replace…
- [Bioprocess engineering](https://en.wikipedia.org/wiki/Bioprocess_engineering) — Biochemical engineering, also known as bioprocess engineering, is a field of study with roots stemming from chemical engineering and biological engineering.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Bioreactor) · CC BY-SA 4.0 — Görsel: GYassineMrabetTalk✉ · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bioreactor_principle.svg)*

---

## 2. Enzim

![Enzim](../../assets/lessons/enzyme.webp)

Enzimler, kataliz yapan (yani kimyasal tepkimelerin hızını artıran) biyomoleküllerdir. Neredeyse tüm enzimler protein yapılıdır. Enzim tepkimelerinde, bu sürece giren moleküllere substrat denir ve enzim bunları farklı moleküllere, ürünlere dönüştürür. Bir canlı hücredeki tepkimelerin neredeyse tamamı yeterince hızlı olabilmek için enzimlere gerek duyar. Enzimler substratları için son derece seçici oldukları için ve pek çok olası tepkimeden sadece birkaçını hızlandırdıklarından dolayı, bir hücredeki enzimlerin kümesi o hücrede hangi metabolik yolakların bulunduğunu belirler.

Her katalizör gibi enzimler de bir tepkimenin aktivasyon enerjisini (Ea veya ΔG‡) azaltarak çalışır ve böylece tepkime hızını çarpıcı şekilde artırır. Çoğu enzim tepkimesi, ona karşılık gelen ve katalizlenmeyen tepkimeden milyonlarca kere daha hızlıdır. Diğer katalizörler gibi enzimler de katalizledikleri tepkime sonucunda tükenmez ve bu tepkimelerin dengesini değiştirmez. Ancak diğer çoğu katalizörden farklı olarak enzimler çok daha özgüldür (spesifiktir). Enzimlerin 4000'den fazla biyokimyasal tepkimeyi katalizlediği bilinmektedir.

Enzimlerin büyük çoğunluğu protein olmakla beraber, ribozim adlı bazı RNA molekülleri de tepkimeleri katalizler, bunun en iyi bilinen örneği ribozomu oluşturan bazı RNA'lardır.

Enzimlerin etkinliği başka moleküller tarafından etkilenebilir. İnhibitörler enzim aktivitesini azaltan moleküllerdir, aktivatörler ise enzim aktivitesi artıran moleküllerdir. Etkinlik ayrıca sıcaklık, kimyasal ortam (örneğin pH) ve substrat konsantrasyonu tarafından etkilenir. Bazı enzimler endüstriyel amaçla kullanılırlar, örneğin antibiyotik sentezinde.

### 🔎 Etimoloji ve tarih

1700'lerin sonlarında mide salgıları tarafından etin sindirildiği, tükürük ve bazı bitki özütlerinin nişastayı şekerlere dönüştürdüğü biliniyordu. Ancak, bunun hangi mekanizmayla olduğu bilinmiyordu.

19. yüzyılda, Louis Pasteur, maya tarafından şekerin alkole dönüşmesini (fermantasyonu) araştırırken, fermantasyonun maya hücrelerinde bulunan bir canlı güç tarafından meydana geldiği sonucuna vardı. "Ferment" diye adlandırdığı bu etmenler sadece canlılarda işlev gördüğü düşünülüyordu. Pasteur, "alkol fermantasyonu yaşam ve maya hücrelerinin organizasyonu ile bağıntılıdır, hücrelerin ölüm ve çürümesiyle değil" diye yazmıştır.

1878'de Alman fizyolog Wilhelm Kühne (1837-1900) ilk defa wikt:enzim terimini kullandı; sözcük Yunanca ἔνζυμον'den ("maya içinde") türetilmişti, söz konusu süreci betimlemek için.

### 🔎 Adlandırma ve terminoloji

Bir enzimin adı çoklukla substratı veya katalizlediği reaksiyonun adından türetilir, sözcüğün sonuna -az eki getirilerek. Bunun örnekleri laktaz, alkol dehidrojenaz ve DNA polimerazdır. Bu adlandırma yöntemi ile, aynı tepkimeyi katalizleyen farklı enzimler aynı temel ada sahip olabilir, bunlara izoenzim denir. İzoenzimlerin amino asit dizileri birbirinden farklı olur ve optimal pH'leri, kinetik özellikleri ve immünolojik özellikleri ile ayırt edilebilirler. Ayrıca, yapay şartlar altında bir enzimin katalizlediği tepkime, fizyolojik şartlarda katalizlediğiyle aynı olmayabilir. Bu yüzden bazen aynı enzimin iki farklı adla tanımlandığı olur. Örneğin, endüstride glukozu fruktoz tatlandırıcısına dönüştürmek için kullanılan glukoz izomeraz, hücre ortamında (in vivo) ksiloz izomeraz olarak adlandırılır.

**Maddenin ana başlıkları:** Etimoloji ve tarih · Adlandırma ve terminoloji · Yapılar ve mekanizmalar · Kofaktörler ve koenzimler · Termodinamik · Kinetik · İnhibisyon · Biyolojik işlev

**Komşu kavramlar:**

- [Kataliz](https://tr.wikipedia.org/wiki/Kataliz) — Katalizör (Yunanca: κατάλυσις; "çözülme"), bir kimyasal tepkimenin aktivasyon enerjisini düşürerek tepkime hızını artıran ve tepkime sonrasında kimyasal yapısında bir değişiklik meydana gelmeyen maddelerdir.
- [Kimyasal tepkime](https://tr.wikipedia.org/wiki/Kimyasal_tepkime) — Kimyasal tepkime ya da kimyasal reaksiyon, iki veya daha fazla maddenin birbiri ile etkileşmesi sonucu kendi özelliklerini kaybederek yeni özellikte maddeler oluşturmasıdır.
- [Biyomolekül](https://tr.wikipedia.org/wiki/Biyomolek%C3%BCl) — Biyomolekül, canlılarda yer alan moleküllere verilen isimdir.
- [Protein](https://tr.wikipedia.org/wiki/Protein) — Proteinler, bir veya daha fazla uzun amino asit artık zincirini içeren büyük biyomoleküller ve makromolekül'lerdir.
- [Substrat](https://tr.wikipedia.org/wiki/Substrat) — Substrat, biyokimyada enzimlerin tepkimelerinde işlenen maddelere verilen addır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Enzim) · CC BY-SA 4.0 — Görsel: Thomas Shafee · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Glucosidase_enzyme.png)*

---

## 3. Fermantasyon

![Fermantasyon](../../assets/lessons/fermentation.webp)

Fermantasyon, hücre içinde oksijen yokluğunda meydana gelen metabolik bir faaliyet olarak ‘NAD+'yi yeniden oluşturmak için glikozun glikoliz yoluyla kısmi oksidasyonunu takip eden metabolik adımlar’ şeklinde tanımlanmaktadır. Fermantasyon anaerobik şartlarda, yani oksidatif fosforilasyon olamadığı durumlarda, glikoliz yoluyla ATP üretimini sağlayan önemli bir biyokimyasal süreçtir. Biyokimyanın fermantasyonla ilgilenen dalı zimolojidir.

Fermantasyonda glukoz (veya başka bir bileşik) hidrojenlerini teker teker kaybederek enerji

üretimini sağlar. Oksijen olmadığı için bu parçalanma sonucunda ortaya çıkan basit organik bileşikler hücrenin kullanabileceği nihai elektron alıcısı ve hidrojen alıcıları olurlar.

Fermantasyonun son adımı (pirüvatın fermantasyon ürünlerine dönüşmesi) enerji üretmese dahi, bu süreç anaerobik bir hücre için önemlidir çünkü glikozun pirüvata dönüşmesi sırasında harcanan nikotinamit adenin dinükleotit'in (NAD+) yenilenmesini sağlar; glikolizin devamı için bu gereklidir. Örneğin alkol fermantasyonunda pirüvattan oluşan asetaldehit, NADH + H+ tarafından etanola dönüşür, bu da hücreden dışarı atılır.

Mikroorganizmalarda, fermantasyon, organik besinlerin anaerobik olarak bozunmasıyla adenosin trifosfat üretmenin birincil yoludur. İnsanlar, Neolitik çağdan beri yiyecek ve içecek üretmek için fermantasyonu kullandılar. Fermantasyon, turşu yapımı, yoğurt yapımı gibi süreçlerle gıdaları muhafaza etmek ve ayrıca şarap ve bira gibi alkollü içecekler üretmek için kullanılır. Fermantasyon, insanlar da dahil olmak üzere tüm hayvanların mide-bağırsak sistemlerinde de gerçekleşir.

### 🔎 Fermantasyonun Biyokimyası

Fermantasyon reaksiyonları, ilgili yakıt molekülüne ve son ürüne göre değişir. Aşağıdaki kimyasal denklemde şeker glikozdur.

C6H12O6 → 2C2H5OH + 2CO2 + 2 ATP (Elde edilen enerji: 118 kJ mol−1)

Denklem sözlü olarak aşağıdaki gibi yazılabilir:

Şeker (glikoz, fruktoz veya sükroz) → Alkol (etanol) + Karbon Dioksit + Enerji (ATP)

En katı anlamıyla fermantasyon, glikoz gibi bir besin molekülünün net oksidasyon olmadan anaerobik metabolik parçalanmasıdır. Fermantasyon, bir moleküldeki tüm mevcut enerjiyi serbest bırakmaz; sadece glikolizin (glikoz başına iki ATP veren bir süreç) indirgenmiş koenzimleri yenileyerek devam etmesine izin verir.

Fermantasyon ürünleri kimyasal enerji içerir, (yani tamamen oksitlenmezler), ancak oksijen (veya diğer daha yüksek oranda oksitlenmiş elektron alıcıları) kullanılmadan daha fazla metabolize edilemeyecekleri için atık ürünler olarak kabul edilirler.

### 🔎 Türleri

Glikoz fermantasyonu sırasında pirüvat çeşitli bileşiklere dönüşür:

Alkol Fermantasyonu: Bilinen başka bir fermantasyon işlemi, etanol üreten alkol fermantasyonudur. Birinci reaksiyonda piruvat dekarboksilaz enzimi piruvattan bir karboksil grubu çıkarır, iki karbonlu asetaldehit molekülü üretirken CO2 gazı açığa çıkar. Alkol dehidrojenaz enzimi tarafından katalize edilen ikinci reaksiyon, NADH'den asetaldehite bir elektronu transfer eder, etanol ve NAD+ üretir. Saccharomyces cerevisiae tarafından piruvat'ın etanol fermantasyonu alkollü içeceklerin yapımında kullanılır ve CO2 salımı nedeniyle ekmeklik ürünlerin kabarmasını sağlar. Gıda endüstrisinin dışında, bitki ürünlerinin etanol fermantasyonu biyoyakıt üretimi için de önemlidir.

Laktik Asit Fermentasyonu:Laktik asit bakterileri, sağlıklı gıdaların korunmasında ve üretilmesinde önemli bir rol oynar.

**Maddenin ana başlıkları:** Fermantasyonun Biyokimyası · Türleri · Fermantasyon Teknolojisinde Kullanılan Mikroorganizmalar · Fermantasyon Teknolojisinin Çalışma Alanları · Endüstriyel Fermantasyon Yöntemleri · Tarihçe

**Komşu kavramlar:**

- [Oksijen](https://tr.wikipedia.org/wiki/Oksijen) — Oksijen atom numarası 8 olan ve O harfi ile simgelenen kimyasal elementtir.
- [Glikoliz](https://tr.wikipedia.org/wiki/Glikoliz) — Glikoliz, glikozun enzimlerle pirüvik asite (pirüvat) kadar yıkılması olayıdır.
- [Oksidatif fosforilasyon](https://tr.wikipedia.org/wiki/Oksidatif_fosforilasyon) — Oksidatif fosforilasyon, canlılarda enerji kaynağı olarak kullanılan ATP sentezinde kullanılan yollardan biridir.
- [Zimoloji](https://tr.wikipedia.org/wiki/Zimoloji) — Zimoloji veya zimürji, fermantasyon fermantasyon ile ilgili uygulamalı bilim alanı.
- [Glukoz](https://tr.wikipedia.org/wiki/Glukoz) — Basit bir şeker (monosakkarit) olan glukoz (veya glükoz) yaşam için en önemli karbonhidratlardan biridir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Fermantasyon) · CC BY-SA 4.0 — Görsel: Tjhackmann · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Phylogenetic_tree_of_bacteria_and_archaea,_highlighting_those_that_carry_out_fermentation.png)*

---

## 4. Kromatografi

![Kromatografi](../../assets/lessons/chromatography.webp)

Kromatografi, bir karışımın bileşenlerini, bunlara seçimsel ilgi gösteren iki ya da daha çok evreden sistemler arasında farklı göçlerine bakarak tanımak, gerektiğinde niceliklerini belirlemek amacıyla yapılan ve ayırma işlemine dayanan analitik yöntemdir.

Kromatografi terimi başlangıçta, örneğin bitkisel pigmentlerde olduğu gibi cisimleri renklerine göre ayırma oluşmuş işleminden kaynaklandı, ama zamanla uygulama alanı oldukça genişledi. Kromatografi günümüzde son derece duyarlı ve etkin bir ayırma yöntemi olarak kabul edilmektedir.

Duruma göre iki temel mekanizma uygulanır;

Bileşikler ya iki sıvı evre arasında paylaşılır (bu durumda dağılım ya da paylaşım kromatografisinden söz edilir)

Hareket halindeki bileşikler durağan katı bir evre yüzeyine bağlanır (bağlar yüzeysel ve fiziksel bir nitelik taşıdığında yüzde tutma kromatografisinden[tersinir bağ, bileşiğin bütünlüğünün korunması], buna karşılık hareketli ve yüzde tutulan bileşikler arasında gerçek kimyasal bağlar oluştuğunda iyon değişimi kromatografisinden söz edilir).

Kimyasal ve fiziksel özellikleri birbirine çok yakın olan bileşiklerden oluşan karışımları damıtma ve ayrımsal kristallendirme ile birbirinden ayırmak zor olabilir. Bu tür maddeler için çeşitli kromatografi yöntemleri kullanılarak başarılı ayrımlar yapılabilir.

Kromatografi, bir karışımın gözenekli bir ortamda, hareketli bir çözücü etkisiyle, karışım bileşenlerinin farklı harkeketleri sonucu birbirinden ayrılması olgusuna dayanır. Hareket eden faza hareketli faz, bahsedilen gözenekli ortama ise adsorban veya sabit faz denir.

### 🔎 Kromatografi türleri

Adsorpsiyon Kromatografisi (Moleküllerin katı bir yüzeye yapışması, tek molekül tabakasından oluşan bir yüzey tabakasının oluşması)

Sıvı - Katı: Kolon ve İnce Tabaka Kromatografisi

Sıvı - Sıvı: Kolon ve Kâğıt Kromatografisi

Gaz - Sıvı: Kolon ve Gaz Kromatografisi (GLC)

Jel Filtrasyon (Moleküler eleme) Kromatografisi

**Maddenin ana başlıkları:** Kromatografi türleri

**Komşu kavramlar:**

- [Pigment](https://tr.wikipedia.org/wiki/Pigment) — Pigment ya da boyar madde, suda tamamen veya hemen hemen çözünmeyen renkli bir malzemedir.
- [Kimyasal bağlar](https://tr.wikipedia.org/wiki/Kimyasal_ba%C4%9Flar) — Kimyasal bağ, atomların veya iyonların molekülleri, kristalleri ve diğer yapıları oluşturmak üzere birleşmesidir.
- [Damıtma](https://tr.wikipedia.org/wiki/Dam%C4%B1tma) — Damıtma ya da destilasyon, iki veya daha fazla bileşen içeren bir karışımın ısıtılıp, buhar ve sıvı faz oluşturmak suretiyle daha uçucu bileşence zengin karışımların elde edilmesini sağlayan ayırma işlemidir.
- [Ayrımsal kristallendirme](https://tr.wikipedia.org/wiki/Ayr%C4%B1msal_kristallendirme) — Ayrımsal kristallendirme, karışımdaki iki bileşen de suda çözündüğünden, bileşenlerin farklı çözünürlüklere sahip olmalarından yararlanılarak uygulanan ayırma tekniğidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kromatografi) · CC BY-SA 4.0 — Görsel: The original uploader was Natrij at English Wikipedia. · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:TLC_black_ink.jpg)*

---

## 📝 Çalışma Soruları

1. **Bioreactor** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Bioreactor** maddesinin «Design» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Bioreactor** ile **Organism** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Enzim** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Enzim** maddesinin «Etimoloji ve tarih» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Enzim** ile **Kataliz** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Fermantasyon** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Fermantasyon** maddesinin «Fermantasyonun Biyokimyası» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Fermantasyon** ile **Oksijen** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Kromatografi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Kromatografi** maddesinin «Kromatografi türleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Kromatografi** ile **Pigment** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Bioreactor**, **Enzim**, **Fermantasyon**, **Kromatografi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Biyokimya Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Biyokimya Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Biyokimya Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Biyokimya Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Biyokimya Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Biyokimya Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Biyokimya Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
