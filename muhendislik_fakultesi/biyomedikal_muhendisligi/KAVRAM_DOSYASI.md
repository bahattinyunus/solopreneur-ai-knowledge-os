[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Biyomedikal Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Biyomedikal mühendisliği** | Biomedical engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 933.825 |
| 2 | **Manyetik rezonans görüntüleme** | Magnetic resonance imaging | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 803.242 |
| 3 | **Protez** | Prosthesis | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 129.202 |
| 4 | **Kalp pili** | Pacemaker | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Biyomedikal Mühendisliği"])
    B --> K1["Biyomedikal mühendisliği"]
    K1 -.-> K1_1("Biyoloji")
    K1 -.-> K1_2("Tıp")
    B --> K2["Manyetik rezonans görüntüleme"]
    K2 -.-> K2_1("İngilizce")
    K2 -.-> K2_2("Nükleer manyetik rezonans")
    B --> K3["Protez"]
    K3 -.-> K3_1("Vücut")
    K3 -.-> K3_2("Uzuv")
    B --> K4["Kalp pili"]
    K4 -.-> K4_1("Kalp")
    K4 -.-> K4_2("Elektrik")
```

---

## 1. Biyomedikal mühendisliği

![Biyomedikal mühendisliği](../../assets/lessons/biomedical_engineering.webp)

Biyomedikal mühendisliği, geleneksel mühendisliğin analitik deneyimlerinden yararlanarak, biyoloji ve tıpta karşılaşılan problemlerin çözümü için çalışan ve teşhis, izleme ve tedavi dahil olmak üzere sağlık bakımı konusunda genel anlamda ilerlemeler sağlamayı hedefleyen, mühendisliğin tasarım ve problem çözme becerilerini tıbbi biyolojik bilimlerle birleştirerek mühendislik ve tıp arasındaki boşluğu kapatmayı hedefleyen bir mühendislik dalıdır. Öğrencilerin bu mühendislik dalını seçmelerindeki etkenler; insanlara hizmet etme hazzı, canlı sistemlerle yapılan çalışmalarda görev alma ve en ileri teknolojileri tıbbi bakımın kompleks alanlarında uygulayabilme heyecanı olarak özetlenebilir.

Biyomedikal mühendisi, doktor, hemşire, terapist, tekniker ve teknisyen gibi tıbbın diğer profesyonelleriyle bir arada çalışır. Biyomedikal mühendislerinin çalışma konuları, cihazların ve yazılımların tasarımından, pek çok teknik kaynaklardan bilgileri derleyip yeni prosedürler geliştirmeye ve klinik problemleri çözme amacıyla araştırmalar yapmaya kadar geniş bir alana yay teşhis ve tedavi amacıyla kullanılan mekanik ve elektronik cihaz ve sistemlerin tasarım, üretim, geliştirme, teknik işletme ve bakım-onarım faaliyetleri de yer alır. Bilgisayarlı tomografi, manyetik rezonans, nükleer tıp ve ultrasonik görüntüleme sistemleri, pet görüntüleme, renkli ultrasonik fiber endeskoplar, çeşitli tipte lazer cihazları, defibrilatör, EKG, EEG ve EMG bu alanda kullanılan örnek cihazlardandır.

**Komşu kavramlar:**

- [Biyoloji](https://tr.wikipedia.org/wiki/Biyoloji) — Biyoloji ya da dirim bilimi, yaşamın bilimsel olarak incelenmesidir.
- [Tıp](https://tr.wikipedia.org/wiki/T%C4%B1p) — Tıp, bir hastaya bakma, teşhis, prognoz, önleme, tedavi, yaralanma veya hastalıklarının palyasyonunu yönetme ve sağlığını geliştirme bilimi ve uygulamasıdır.
- [Tedavi](https://tr.wikipedia.org/wiki/Tedavi) — Tedavi (Sağaltım). Sağlığı bozulmuş olan bireyi sağlıklı duruma kavuşturma amacıyla yapılan tıbbi işlemler bütünüdür.
- [Hemşire](https://tr.wikipedia.org/wiki/Hem%C5%9Fire) — Hemşirelik; birey, aile ve toplumun sağlığını koruma ve geliştirmeye odaklanan, ideal sağlık düzeyine ve yaşam kalitesine ulaştırmayı hedefleyen bir sağlık profesyonelidir.
- [Teknisyen](https://tr.wikipedia.org/wiki/Teknisyen) — Teknisyen, ilgili okullardan mezun olup teknisyen unvanını alan kişidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Biyomedikal_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: Дмитрий Кошелев · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:%D0%9E%D0%BF%D0%B5%D1%80%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%BD%D0%B0%D1%8F._%D0%A4%D0%A6%D0%9D_(%D0%A2%D1%8E%D0%BC%D0%B5%D0%BD%D1%8C)_01.JPG)*

---

## 2. Manyetik rezonans görüntüleme

![Manyetik rezonans görüntüleme](../../assets/lessons/magnetic_resonance_imaging.webp)

Manyetik rezonans görüntüleme (İngilizce: Magnetic resonance imaging, MRI), nükleer manyetik rezonans görüntüleme veya manyetik rezonans tomografi, canlıların iç yapısını görüntüleme amacıyla daha çok tıpta kullanılan bir yöntemdir. Yüksek düzeyde manyetizmayla canlı doku, yansıtma yöntemiyle görüntülenir. Farklı özelliklerinden dolayı hastalıkların tespitinde bilgisayarlı tomografiden de destek alınabilir.

MRI, X ışınlarını veya iyonlaştırıcı radyasyonun kullanımını içermez; bu, onu bilgisayarlı tomografi (CT) ve pozitron emisyon tomografisi (PET) taramalarından ayırır. MRI, NMR spektroskopisi gibi diğer NMR uygulamalarında görüntüleme için de kullanılabilen nükleer manyetik rezonansın (NMR) tıbbi bir uygulamasıdır.

MRI başlangıçta NMRI (nükleer manyetik rezonans görüntüleme) olarak adlandırıldı, ancak olumsuz ilişkileri önlemek için "nükleer" terimi kaldırıldı. Belirli atom çekirdekleri, harici bir manyetik alana yerleştirildiğinde radyo frekansı (RF) enerjisini emebilir; sonuçta ortaya çıkan dönüş polarizasyonu, bir radyo frekansı bobininde bir RF sinyalini indükleyebilir ve böylece tespit edilebilir.

Klinik ve araştırma MRI'larında hidrojen atomları çoğunlukla incelenen nesneye yakın antenler tarafından tespit edilen makroskobik bir polarizasyon oluşturmak için kullanılır. Hidrojen atomları insanlarda ve diğer biyolojik organizmalarda, özellikle su ve yağda doğal olarak bol miktarda bulunur. Bu nedenle çoğu MRI taraması esasen vücuttaki su ve yağın yerini haritalandırır. Radyo dalgalarının darbeleri nükleer dönüş enerjisi geçişini harekete geçirir ve manyetik alan gradyanları boşluktaki kutuplaşmayı yerelleştirir.

### 🔎 Mekanizma

Çoğu tıbbi uygulamada, dokularda bulunan ve yalnızca bir protondan oluşan hidrojen çekirdekleri, bu çekirdeklerin belirli bir bölgedeki yoğunluğuna göre vücudun bir görüntüsünü oluşturmak üzere işlenen bir sinyal oluşturur. Protonların bağlı oldukları diğer atomlardan gelen alanlardan etkilendiği göz önüne alındığında, belirli bileşiklerdeki tepkileri hidrojenden ayırmak mümkündür. Bir çalışma gerçekleştirmek için kişi, görüntülenecek alanın çevresinde güçlü bir manyetik alan oluşturan MRI tarayıcısının içine yerleştirilir. İlk olarak, salınımlı bir manyetik alandan gelen enerji hastaya uygun rezonans frekansında geçici olarak uygulanır. X ve Y gradyan bobinleriyle tarama yapmak, hastanın seçilen bölgesinin enerjinin emilmesi için gereken manyetik alanı tam olarak deneyimlemesine neden olur. Atomlar bir RF darbesi ile uyarılır ve ortaya çıkan sinyal, bir alıcı bobin tarafından ölçülür.

### 🔎 Teşhis

MRI'ın tıbbi teşhiste geniş uygulama alanı vardır ve dünya çapında 25.000'den fazla tarayıcının kullanıldığı tahmin edilmektedir. MR birçok uzmanlık dalında tanı ve tedaviyi etkiler, ancak bazı durumlarda sağlık sonuçlarının iyileşmesi üzerindeki etkisi tartışmalıdır.

MRI, rektal ve prostat kanserinin ameliyat öncesi evrelemesinde tercih edilen araştırmadır ve diğer tümörlerin tanısında, evrelemesinde ve takibinde ve ayrıca biyobankacılıkta numune alınacak doku alanlarının belirlenmesinde rol oynar.

MRI, beyinsapı ve beyincik içeren posterior kranyal fossanın daha iyi görüntülenmesini sağladığı için nörolojik kanserler için BT'ye göre tercih edilen araştırma aracıdır.

Sağlam bir beynin (ölüm sonrası) en yüksek uzaysal çözünürlüğüne ilişkin rekor, Massachusetts Genel Hastanesi'nden 100 mikrondur. Veriler 30 Ekim 2019'da NATURE'da yayınlandı.

**Maddenin ana başlıkları:** Mekanizma · Manyetik rezonans görüntülemeler · Teşhis · Kontrast maddeleri

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Nükleer manyetik rezonans](https://tr.wikipedia.org/wiki/N%C3%BCkleer_manyetik_rezonans) — Nükleer manyetik rezonans (NMR) atom çekirdeklerinin manyetik özelliklerine bağlı bir fiziksel olgudur.
- [Tıp](https://tr.wikipedia.org/wiki/T%C4%B1p) — Tıp, bir hastaya bakma, teşhis, prognoz, önleme, tedavi, yaralanma veya hastalıklarının palyasyonunu yönetme ve sağlığını geliştirme bilimi ve uygulamasıdır.
- [Manyetizma](https://tr.wikipedia.org/wiki/Manyetizma) — Manyetizma, manyetik alanların aracılık ettiği fiziksel olguların genel adıdır.
- [Bilgisayarlı tomografi](https://tr.wikipedia.org/wiki/Bilgisayarl%C4%B1_tomografi) — Bilgisayarlı tomografi (BT, İngilizce: computed tomography (CT)), 1963 yılında Allan McLeod Cormack ve Godfrey Hounsfield tarafından teorize edilmiş ve radyolojide yeni bir çığır açmış kesitsel görüntüleme yöntemidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Manyetik_rezonans_g%C3%B6r%C3%BCnt%C3%BCleme) · CC BY-SA 4.0 — Görsel: Tomáš Vendiš · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Petmr.jpg)*

---

## 3. Protez

![Protez](../../assets/lessons/prosthesis.webp)

Protez, eksik olan vücut uzuvlarını taklit edecek şekilde yapılmış aygıtların genel adıdır. Son zamanlarda nöroprostetikler de yaygındır.

Yaralanmalar, tümör cerrahileri, kangren, iltihap ve benzeri organ hasarları sonucu vücudun geri kalanının sağlığını korumak amacıyla hasar gören organ çıkartılır. Bu organın fonksiyonunu ve şeklini taklit eden protezler bu organdan geriye kalan vücut boşluğuna yardımcı materyaller kullanılarak takılır.

Protezler, yerine uygulandıkları bölgeye göre adlandırılırlar. Çene-yüz protezleri, diş protezleri, protez kol, el, bacak protezleri, kulak protezleri, saç protezleri, göz protezleri gibi.

Çoğu protez, organın fonksiyonunu ve görünümünü tam olarak taklit edemez ancak bir dereceye kadar yardımcı olabilir. Ancak yine de protez yapımı ile hastanın psikolojisi bir nebze düzelir.

Protezler kauçuk, vinil, akrilik, porselen, titanyum, altın, karbon ve benzeri çeşitli maddelerden yapılır.

Protezler, eksik vücut bölümünün normal fonksiyonlarını geri kazandırmayı amaçlar. Ampute rehabilitasyonu öncelikle fiziksel tıp ve rehabilitasyon uzmanları, protez uzmanları, hemşireler, fizyoterapistler ve uğraşı terapistlerinden oluşan disiplinler arası bir ekibin parçası olarak bir fizik tedavi uzmanı tarafından koordine edilir. Protezler, elle veya bilgisayar destekli grafik-tasarım (CAD) ile oluşturulabilir. Bu, bilgisayar tarafından oluşturulan 2 boyutlu ve 3 boyutlu grafiklerin yanı sıra analiz ve optimizasyon araçlarıyla içerik oluşturucuların tasarımı tasarlamasına ve analiz etmesine yardımcı olur.

Protezleri vücuda tutturmak için şu yollar izlenebilir:

### 🔎 Tarih

Protezler, MÖ 3000 dolaylarında eski Mısır ve İran'dan gelmektedir. İlk protezler ahşap ve metalden yapıldı.

20. yüzyılda İkinci Dünya Savaşı'ndan sonra, Kaliforniya Üniversitesi (Berkeley)'de James Foort ve C.W. Radcliff'in de dâhil olduğu bir ekip, diz üstü ampütasyonlar için bir jig uydurma sistemi geliştirerek dörtgen soketin geliştirilmesine yardımcı oldu. İlk mikroişlemci kontrollü protez dizler 1990'ların başında piyasaya çıktı. 2005 yılında DARPA Devrim Yaratan Protez programını başlattı.

**Maddenin ana başlıkları:** Tarih · Protez türleri

**Komşu kavramlar:**

- [Vücut](https://tr.wikipedia.org/wiki/V%C3%BCcut) — İnsan vücudu bir insanın tüm yapısıdır. Birlikte dokular ve ardından organları ve sonra organ sistemlerini oluşturan birçok farklı hücre türünden oluşur.
- [Uzuv](https://tr.wikipedia.org/wiki/Uzuv) — Organ, biyolojide belirli bir görevi veya görevler bütününü yapan doku grubudur.
- [El](https://tr.wikipedia.org/wiki/El) — El, şempanze, maki ve insan gibi primatlarda birden fazla parmağı barındıran, kolun bilekten parmak uçlarına kadar olan bölümünü tanımlar.
- [Tümör](https://tr.wikipedia.org/wiki/T%C3%BCm%C3%B6r) — Tümör (ur; neoplasm; tumor) tanımı önceleri vücuttaki herhangi bir şişlik ya da kitle için kullanılırdı (yangıda, ödem ve şişlik nedeniyle oluşan doku büyümesi için bile “tumor” nitelemesi yapılmıştı). Sonraları…
- [Kangren](https://tr.wikipedia.org/wiki/Kangren) — Kangren veya gangren, dokuların kendilerini besleyen atardamarların herhangi bir sebeple, tamamen yetersiz hale gelmesi sonucunda hayatiyetini kaybetmesi durumu.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Protez) · CC BY-SA 4.0 — Görsel: The U.S. Army · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Flickr_-_The_U.S._Army_-_U.S._Army_World_Class_Athlete_Program_Paralympic.jpg)*

---

## 4. Kalp pili

![Kalp pili](../../assets/lessons/artificial_cardiac_pacemaker.webp)

Kalp pili, kalbin yeterli elektriksel uyarıyı oluşturamaması ve/veya tüm kalp dokusuna yeterli şekilde ulaştıramaması durumunda yeterli elektriksel uyarıyı oluşturmak için kullanılan cihazlara verilen isimdir. Kalp pilinin amacı yeterli kalp atış hızını sağlamaktır. Modern kalp pilleri dışarıdan programlanabilir aletlerdir ve kardiyologlara optimum pacing modunu ayarlayabilme olanağı sağlar.

Kalp kendi ürettiği elektriksel uyarılarla çalışan bir organdır. Normal bir kalpte elektriksel uyarılar sağ atriumda (sağ kulakçık) bulunan Sinoatriyal nod adı verilen bir bölgeden başlatılarak ileti sistemi aracılığı ile tüm kalp kası hücrelerine iletilmekte ve kalbin belirli hız sınırları içerisinde ritmik kasılması sağlanmaktadır.

Kalpteki bu elektriksel uyarıların üretiminde ve/veya iletiminde meydana gelecek herhangi bir bozulma normal kalp kasılmalarını engelleyerek hastalıklara - aritmilere neden olmaktadır.

Meydana gelen hastalıklar sonucu kalp vücudun ihtiyacı olan kanı yeterli miktarda pompalayamaz ve bayılma, baş dönmesi, yorguluk, sersemlik hali, çarpıntı gibi şikayetler oluşur.

Kalbin yeterli elektriksel uyarıyı oluşturamaması ve/veya tüm kalp dokusuna yeterli şekilde ulaştıramaması durumunda yeterli elektriksel uyarıyı oluşturmak için kullanılan cihazlara "Kalp pili" denilmektedir. Kalp Pilleri geçici ve kalıcı piller olarak ikiye ayrılmaktadırlar. "Geçici kalp pilleri" acil şartlarda kullanılmak için dizayn edilmişken "Kalıcı kalp pilleri" sürekli kullanım için tasarlanmışlardır.

Kalp Pilleri elektriksel uyarı üretici bir jeneratör ve üretilen bu elektriksel uyarıyı kalp dokusuna iletilmesini sağlayan elektrot telden oluşmaktadırlar.

### 🔎 Mekanizması ve kullanımı

Kalp kendi ürettiği elektriksel uyarılarla çalışan bir organdır. Normal bir kalpte elektriksel uyarılar sağ atriumda (sağ kulakçık) bulunan Sinoatriyal nod adı verilen bir bölgeden başlatılarak ileti sistemi aracılığı ile tüm kalp kası hücrelerine iletilmekte ve kalbin belirli hız sınırları içerisinde ritmik kasılması sağlanmaktadır.

Kalpteki bu elektriksel uyarıların üretiminde ve/veya iletiminde meydana gelecek herhangi bir bozulma normal kalp kasılmalarını engelleyerek hastalıklara - aritmilere neden olmaktadır.

Meydana gelen hastalıklar sonucu kalp vücudun ihtiyacı olan kanı yeterli miktarda pompalayamaz ve bayılma, baş dönmesi, yorguluk, sersemlik hali, çarpıntı gibi şikayetler oluşur.

### 🔎 Türkiye'de kalıcı kalp pili implantasyonu

Türk Kardiyoloji Derneği Pacemaker, Aritmi ve Elektrofizyoloji Çalışma Grubu'nun 40 hastaneden topladığı verilere göre Türkiye'de implante edilen kalıcı kalp pili sayısı 2000 yılında 1.329 (35 merkez), 2001 yılında 1.568 (39 merkez) ve 2002 yılında 890 (26 merkez) olarak saptanmıştır. Aynı çalışmaya göre implantasyon öncesinde hastalarda en sık görülen semptomlar senkop (bayılma) ve baş dönmesi olup, ilk implantasyon oranı yıllara göre sırasıyla %85,8, %83,7 ve %81,2 olarak bulunmuştur. Avrupa Kardiyoloji Derneği'nin (ESC) Kardiyoloji Atlası verilerine göre 2024 yılında Türkiye'de milyon kişi başına 159,1 kalıcı kalp pili implantasyonu gerçekleştirilmiş olup, bu oran Avrupa ortalamasının (803,5) belirgin şekilde altındadır.

**Maddenin ana başlıkları:** Mekanizması ve kullanımı · Türkiye'de kalıcı kalp pili implantasyonu

**Komşu kavramlar:**

- [Kalp](https://tr.wikipedia.org/wiki/Kalp) — Kalp ya da yürek, pek çok hayvanda bulunan kaslı bir organdır.
- [Elektrik](https://tr.wikipedia.org/wiki/Elektrik) — Elektrik, elektrik yüküne sahip maddenin varlığı ve hareketiyle ilişkili fiziksel olaylar bütünüdür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kalp_pili) · CC BY-SA 4.0 — Görsel: Steven Fruitsmaak · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:St_Jude_Medical_pacemaker_with_ruler.jpg)*

---

## 📝 Çalışma Soruları

1. **Biyomedikal mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Biyomedikal mühendisliği** ile **Biyoloji** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Manyetik rezonans görüntüleme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Manyetik rezonans görüntüleme** maddesinin «Mekanizma» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Manyetik rezonans görüntüleme** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Protez** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Protez** maddesinin «Tarih» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Protez** ile **Vücut** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Kalp pili** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Kalp pili** maddesinin «Mekanizması ve kullanımı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Kalp pili** ile **Kalp** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Biyomedikal mühendisliği**, **Manyetik rezonans görüntüleme**, **Protez**, **Kalp pili** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Biyomedikal Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Biyomedikal Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Biyomedikal Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Biyomedikal Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Organ-on-a-Chip Teknolojileri, Mikroakışkan Doku Mühendisliği ve Biyo-Uyumlu Nöral İmplantlar](04_Arastirma_ve_Bitirme/arastirma_organ_on_a_chip_ve_biyo_hibrit_implantlar.md)
- [Lisansüstü ve Akademik Kariyer — Biyomedikal Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Biyomedikal Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
