[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Tıbbi Görüntüleme Teknikleri — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Tıbbi görüntüleme** | Medical imaging | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 275.407 |
| 2 | **X ışını** | X-ray | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 114.159 |
| 3 | **Bilgisayarlı tomografi** | CT scan | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Ultrasonografi** | Medical ultrasound | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Tıbbi Görüntüleme Teknikleri"])
    B --> K1["Tıbbi görüntüleme"]
    K1 -.-> K1_1("Görüntü")
    K1 -.-> K1_2("Organ")
    B --> K2["X ışını"]
    K2 -.-> K2_1("Röntgen")
    K2 -.-> K2_2("Dalgaboyu")
    B --> K3["Bilgisayarlı tomografi"]
    K3 -.-> K3_1("Bilgisayar")
    K3 -.-> K3_2("Tomografi")
    B --> K4["Ultrasonografi"]
    K4 -.-> K4_1("Ultrason")
    K4 -.-> K4_2("Tıbbi görüntüleme")
```

---

## 1. Tıbbi görüntüleme

![Tıbbi görüntüleme](../../assets/lessons/medical_imaging.webp)

Tıbbi görüntüleme, tıbbi analiz ve müdahale için vücudun iç kısımlarının görsel temsillerini oluşturmak veya bazı organ veya dokuların işlevinin (fizyoloji) görsel tasvirlerini yaratmak için kullanılan teknikler ve işlemlerdir. Tıbbi görüntüleme, cilt ve kemiklerin görüntülenmesine engel olduğu iç yapıları ortaya çıkarmanın yanı sıra, hastalıkları teşhis, muayene ve tedavi etmeyi amaçlar.

Tıbbi görüntüleme aynı zamanda anormallikleri tespit etmeyi mümkün kılan normal anatomi ve fizyoloji veritabanını da oluşturur. Vücuttan çıkartılmış organ ve dokuların incelenmesi tıbbi nedenlerle gerçekleştirilse de, bu tür işlemler genellikle tıbbi görüntüleme yerine patolojinin bir parçası olarak kabul edilir.

Tıbbi görüntüleme yöntemleri arasında, radyolojiye bağlı X-ışını radyografisi, manyetik rezonans görüntüleme, nörogörüntüleme, elektroensefalografi, manyetoensefalografi, ultrasonografi veya ultrason, endoskopi, elastografi, termografi, tıbbi fotoğrafçılık, tıbbi illüstrasyon, moleküler görüntüleme, tıbbi optik görüntüleme gibi görüntüleme teknolojilerinin yanı sıra, nükleer tıpla ilişkili pozitron emisyon tomografisi (PET) ve tek foton emisyon bilgisayarlı tomografi (SPECT) gibi teknikler de kullanır.

Esas olarak ölçüm ve görüntü üretmek için tasarlanmamış, elektroensefalografi (EEG) manyetoensefalografi (MEG) ve elektrokardiyografi (ECG) gibi teknikler de bazen tıbbi görüntüleme biçimleri olarak sayılabilir.

2010 itibarıyla, 5 milyar tıbbi görüntüleme içeren işlem dünya çapında gerçekleştirilmiştir. 2006 yılında tıbbi görüntüleme sonucu radyasyona maruz kalma, Amerika Birleşik Devletleri'ndeki toplam iyonlaştırıcı radyasyona maruz kalmanın yaklaşık %50'sini oluşturmuştur.

### 🔎 Hamilelikte Görüntüleme

Gebelik komplikasyonları, önceden var olan bir hastalık veya gebelikte edinilmiş bir hastalık ya da rutin doğum öncesi bakım nedeniyle gebelikte tıbbi görüntüleme gerekebilir.

MRI kontrast maddeleri olmadan yapılan manyetik rezonans görüntüleme (MRG) ve obstetrik ultrasonografi, anne veya fetüs için herhangi bir risk oluşturmaz ve hamile kadınlar için tercih edilen görüntüleme teknikleridir.

Projeksiyonel radyografi, BT taraması ve nükleer tıp görüntüleme, bir dereceye kadar iyonlaştırıcı radyasyona maruz kalmaya neden olur, ancak birkaç istisna dışında, fetal zararla ilişkili olandan çok daha düşük emilen dozlara sahiptir.

Daha yüksek dozlarda, etkiler düşük, doğum kusurları ve zihinsel engelliliği içerebilir.

### 🔎 Riskler ve güvenlik sorunları

Tıbbi görüntüleme, iyonlaştırıcı radyasyona, iyotlu kontrasta, manyetik alanlara ve diğer tehlikelere maruz kalma yoluyla hasta ve sağlık hizmeti sağlayıcısına zarar verebilir.

Kurşun, saçılan X ışınlarına karşı radyografik kalkanlamada kullanılan başlıca malzemedir. Manyetik rezonans görüntülemede, görüntü kalitesinin dışarıdan bozulmasını önlemek için manyetik korumanın yanı sıra MRI RF koruması da vardır.

**Maddenin ana başlıkları:** Hamilelikte Görüntüleme · Riskler ve güvenlik sorunları · Tıbbi görüntüleme yöntemleri · Okuma listesi

**Komşu kavramlar:**

- [Görüntü](https://tr.wikipedia.org/wiki/G%C3%B6r%C3%BCnt%C3%BC) — Görüntü veya imge, bir şeyin görsel temsilidir.
- [Organ](https://tr.wikipedia.org/wiki/Organ) — Organ, biyolojide belirli bir görevi veya görevler bütününü yapan doku grubudur.
- [Doku](https://tr.wikipedia.org/wiki/Doku) — Doku, bitki, hayvan ve insan organlarını meydana getiren, şekil ve yapı bakımından benzer olup, aynı vazifeyi gören, birbirleriyle sıkı alâkaları olan aynı kökten gelen hücrelerin topluluğu.
- [Fizyoloji](https://tr.wikipedia.org/wiki/Fizyoloji) — Fizyoloji (işlevbilim), canlıların mekanik, fiziksel ve biyokimyasal fonksiyonlarını ve sistemlerinin işleyişini inceleyen bilim dalıdır.
- [Hastalık](https://tr.wikipedia.org/wiki/Hastal%C4%B1k) — Hastalık, bir organizmanın tamamının veya bir kısmının yapısını veya işlevini olumsuz yönde etkileyen ve hemen herhangi bir dış yaralanmaya bağlı olmayan belirli bir anormal durumdur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/T%C4%B1bbi_g%C3%B6r%C3%BCnt%C3%BCleme) · CC BY-SA 4.0 — Görsel: Ptrump16 · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CT_Scan_General_Illustration.jpg)*

---

## 2. X ışını

![X ışını](../../assets/lessons/x_ray.webp)

X ışınları veya Röntgen ışınları, 0,125 ile 125 keV enerji aralığında veya buna karşılık, dalgaboyu 10 ile 0,01 nm aralığında olan elektromanyetik dalgalar veya foton demetidir. 30 ile 30.000 PHz (1015 hertz) aralığındaki titreşim sayısı aralığına eşdeğerdir. X ışınları özellikle tıpta tanısal amaçlarla kullanılmaktadırlar. İyonlaştırıcı radyasyon sınıfına dahil olduklarından zararlı olabilirler. X ışınları 1895'te Wilhelm Conrad Röntgen tarafından Crookes tüpü (Hittorf veya Lenard tüpleri ile de) ile yaptığı deneyler sonucunda keşfedilmiştir. Klasik fizik sınırları içinde, X-ışınları aynı görünür ışık gibi bir elektromanyetik dalga olup, görünür ışıktan farkı düşük dalga boyu, dolayısıyla yüksek frekansları ve enerjileridir. Morötesi'nin ötesidir. X Işınlarının ötesi ise Gama ışınları'dır.

Röntgen ışınları ışığa benzeyen fakat gözle görülmeyen, oldukça delici özellikli bir salınımdır. X ışını tabirini (Almanca: X Strahlung, günümüzde Röntgenstrahlung) ilk olarak bu ışınları keşfeden fakat özelliklerini tam bulamayan Wilhelm Conrad Röntgen, “bilinmeyen” anlamında kullanmıştır. Röntgen ışınlarının elektromanyetik radyasyon spektrumunun bir kısmı olduğu, bugün artık bilinmektedir. Bu ışınların dalga boyu 10−9 ile 10−11 cm arasındadır. Dalga boyu gözle görülen ışığınkinden kısadır.

X ışınları elektromanyetik dalga kimliğinde oldukları ve kutuplanma özelliği taşıdığı ilk olarak Charles Glover Barkla (1906) tarafından kanıtlanmıştır. X-ışınları demeti; karbon, alüminyum ve kükürt bloklarından oluşan bir saçıcı ortama gönderilmektedir.

### 🔎 Tarihçe

8 Kasım 1895'te Alman fizik profesörü Wilhelm Röntgen, Lenard tüpleri ve Crookes tüplerini denerken röntgen ışınlarına tökezledi ve bunları incelemeye başladı. İlk raporunu "Yeni bir ışın türünde: Bir ön iletişim" başlığı altında yazdı ve 28 Aralık 1895'te Würzburg Fiziksel-Tıp Derneği dergisine sundu. Bu, röntgen filmleri üzerine yazılmış ilk makaleydi. Röntgen, radyasyondan bilinmeyen bir radyasyon türü olduğunu belirtmek için "X" olarak bahsetmiştir. İsim sıkışmış olsa da (Röntgen'in büyük itirazları üzerine) birçok meslektaşı onlara Röntgen ışınları demeyi önerdi. Almanca, Macarca, Danca, Lehçe, Bulgarca, İsveççe, Fince, Estonca, Rusça, Japonca, Felemenkçe, Gürcüce, İbranice ve Norveççe de dahil olmak üzere birçok dilde hâlâ bu ışıklardan Röntgen olarak bahsedilmektedir. Röntgen, keşfi için kendisinin ilk Nobel Fizik Ödülü'nü aldı.

### 🔎 Özellikleri

X-ışını fotonları atomları iyonize edebilecek ve molekuler bağları kırabilecek enerjiye sahiptir. Bu da X-ışınlarını, canlı dokuya zararlı olan iyonlaştırıcı radyasyon sınıfına sokar. Kısa sürelerde maruz kalınan yüksek dozda X-ışını, radyasyon hastalığına sebep olurken, düşük dozlarda uzun süreler maruz kalınan X-ışınları kanser riskini arttırır. Fakat tıbbi X-ışını görüntülemesinde, faydalar potansiyel zararlara üstün gelir. Ayrıca kullanılan dozlar dikkatlice kontrol edilir.

X-ışınlarını genel olarak yumuşak, gevrek ve sert X-ışınları olarak üç sınıfa ayırmak mümkündür. Yumuşak X-ışınları yaklaşık 100 ile 2000 eV arasında enerjilere sahipken, gevrek X-ışınları 2-8 keV ve sert X-ışınları 8 keV ve yukarısında enerjilere sahiptir (gevrek (ing. tender) X-ışınları terimi bazı kaynaklarda kullanılırken bazı kaynaklarda kullanılmaz.

**Maddenin ana başlıkları:** Tarihçe · Özellikleri · X-ışınlarının Madde ile Etkileşimi · X-ışınlarının Oluşumu ve Üretimi · Kullanım Alanları

**Komşu kavramlar:**

- [Röntgen](https://tr.wikipedia.org/wiki/R%C3%B6ntgen) — Radyografi: X-ışını kullanılan radyolojik görüntüleme yöntemi
- [Dalgaboyu](https://tr.wikipedia.org/wiki/Dalgaboyu) — Dalga boyu, bir dalga örüntüsünün tekrarlanan birimleri arasındaki mesafedir.
- [Nm](https://tr.wikipedia.org/wiki/Nm) — Numara Metrik (Nm) Tekstil ölçü Uzunluk Sistemi
- [Elektromanyetik dalga](https://tr.wikipedia.org/wiki/Elektromanyetik_dalga) — Elektromanyetik radyasyon, elektromanyetik ışınım, elektromanyetik dalga ya da elektromıknatıssal ışın (genellikle EM radyasyon veya EMR olarak kısaltılır) bir vakum veya maddede kendi kendine yayılan dalgalar formunu…
- [Foton](https://tr.wikipedia.org/wiki/Foton) — Foton, (Grekçe: φῶς, φωτός (phôs, phōtós) 'ışık') Modern Fizikte ışık, radyo dalgaları gibi elektromanyetik radyasyonu içeren Elektromanyetik Alan kuantumu yani ışığın temel birimidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/X_%C4%B1%C5%9F%C4%B1n%C4%B1) · CC BY-SA 4.0 — Görsel: NickSpiker · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Color_X-ray_photogram.jpg)*

---

## 3. Bilgisayarlı tomografi

![Bilgisayarlı tomografi](../../assets/lessons/ct_scan.webp)

Bilgisayarlı tomografi (BT, İngilizce: computed tomography (CT)), 1963 yılında Allan McLeod Cormack ve Godfrey Hounsfield tarafından teorize edilmiş ve radyolojide yeni bir çığır açmış kesitsel görüntüleme yöntemidir. Temeli Röntgen aygıtına dayanmaktadır. Bir cismin değişik açılardan çok sayıda iki boyutlu X ışını görüntüleri alınarak o cismin iç yapısının üç boyutlu görüntüsü elde edilmeye çalışılır.

İlk bilgisayarlı tomografi cihazlarında, tek bir kesit oluşturabilmek için gerekli verileri toplamak, beş dakika gibi uzun bir süre gerektirmekteydi. Bu olay bilgisayarlı tomografinin kullanılmasını engellemiş ve geciktirmiştir. Bilgisayarlı tomografi uygulaması yalnızca beyin incelemesinden ibaret kalmış, sürenin uzunluğu dolayısı ile solunum, intestinal peristaltizm gibi sınırlamalar, bilgisayarlı tomografinin toraks, batın gibi uygulama alanlarında da kullanılmasını geciktirmiştir. Bilgisayarlı tomografi aygıtları, geliştirilme ve rutinde kullanılma aşamalarında bir sıra evrim geçirmiş ve bu dezavantajlarından arındırılmıştır.

Allan McLeod Cormack ve Godfrey Hounsfield, X-ışını temelli BT üzerine yaptıkları çalışmalar nedeniyle 1979 yılı Nobel Fizyoloji veya Tıp Ödülü'nü paylaşmışlardır.

**Komşu kavramlar:**

- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Tomografi](https://tr.wikipedia.org/wiki/Tomografi) — Tomografi, radyolojik teşhis yöntemidir. 1915 yılında Fransız hekim ve fizikçi André Bocage tarafından icat edilmiştir.
- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Allan McLeod Cormack](https://tr.wikipedia.org/wiki/Allan_McLeod_Cormack) — Allan MacLeod Cormack (23 Şubat 1924 - 7 Mayıs 1998), Güney Afrika Cumhuriyeti doğumlu Amerikalı fizikçi.
- [Godfrey Hounsfield](https://tr.wikipedia.org/wiki/Godfrey_Hounsfield) — Sir Godfrey Newbold Hounsfield, CBE, FRS, (28 Ağustos 1919 – 12 Ağustos 2004), İngiliz elektrik mühendisi.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bilgisayarl%C4%B1_tomografi) · CC BY-SA 4.0 — Görsel: Tomáš Vendiš · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Modern%C3%AD_v%C3%BDpo%C4%8Detn%C3%AD_tomografie_s_p%C5%99%C3%ADmo_digit%C3%A1ln%C3%AD_detekc%C3%AD_rentgenov%C3%A9ho_z%C3%A1%C5%99en%C3%AD.jpg)*

---

## 4. Ultrasonografi

![Ultrasonografi](../../assets/lessons/medical_ultrasound.webp)

Ultrasonografi veya ekografi, ultrason kullanımına dayanan tıbbi görüntüleme ve tıbbi prosedür yöntemidir. Perfloropentan ve kükürt hekzaflorür gibi kontrast maddeler kullanılır.

Birçok hastalığın ön teşhisinde kullanılır, ancak daha çok karın organları gibi ses dalgalarının kolayca geçebileceği konumdaki organların tetkikinde etkili bir inceleme yöntemi olarak kullanılır. Ultrason, insan kulağının işitemeyeceği kadar yüksek frekanslı ses dalgalarını kullanarak iç organları görüntüleyen bir tanı yöntemidir. Bu inceleme yönteminde X ışını yoktur ve radyasyon ortaya çıkmaz. Bu nedenle gebelerde ve bebeklerde rahatlıkla kullanılabilir.

Cihazdan gönderilen ses dalgaları, hasta vücudundan yansıdıktan sonra gene aynı cihaz tarafından algılanır. Yansıma farklılıkları organdan organa değişir. Bu nedenle farklı yalakların olduğu yapılar, farklı görüntüler verir. Normal yapılar içindeki bir tümör ya da kist, ses demetlerini farklı yansıttığı için farklı yapıda gözlenir ve tanı konulur. Görüntü oluşturulması sırasında "prob" hasta vücudunda gezdirilirken, altında kalan bölümün kesit görüntüleri, hareketli organlar gibi ekranda kayar. Bu esnada radyolog tanı koyar. Elde edilen görüntülerin tanıda çok fazla bir katkısı yoktur. Ultrason (US) işlemi, ihtisasları süresinde US eğitimini alan radyologlar tarafından yapılır.

Uçaklarda metal yaşlanmasını tespit için de aynı teknik kullanılır.

**Maddenin ana başlıkları:** Ultrasonografi yöntemleri

**Komşu kavramlar:**

- [Ultrason](https://tr.wikipedia.org/wiki/Ultrason) — Ultrason, 20 kilohertz'den daha yüksek frekanslara sahip sestir.
- [Tıbbi görüntüleme](https://tr.wikipedia.org/wiki/T%C4%B1bbi_g%C3%B6r%C3%BCnt%C3%BCleme) — Tıbbi görüntüleme, tıbbi analiz ve müdahale için vücudun iç kısımlarının görsel temsillerini oluşturmak veya bazı organ veya dokuların işlevinin (fizyoloji) görsel tasvirlerini yaratmak için kullanılan teknikler ve…
- [Tıbbi prosedür](https://tr.wikipedia.org/wiki/T%C4%B1bbi_prosed%C3%BCr) — Tıbbi prosedür, sağlık hizmetlerinin sunumunda bir sonuca ulaşmayı amaçlayan eylem planıdır.
- [Kükürt hekzaflorür](https://tr.wikipedia.org/wiki/K%C3%BCk%C3%BCrt_hekzaflor%C3%BCr) — Kükürt hekzaflorür (SF6), inorganik, renksiz, kokusuz ve yanmaz bir sera gazıdır.
- [Kontrast madde](https://tr.wikipedia.org/wiki/Kontrast_madde) — Kontrast madde, tıbbi görüntülemede vücuttaki yapıların veya sıvıların kontrastını artırmak için kullanılan maddedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ultrasonografi) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sonographer_doing_pediatric_echocardiography.JPG)*

---

## 📝 Çalışma Soruları

1. **Tıbbi görüntüleme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Tıbbi görüntüleme** maddesinin «Hamilelikte Görüntüleme» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Tıbbi görüntüleme** ile **Görüntü** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **X ışını** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **X ışını** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **X ışını** ile **Röntgen** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Bilgisayarlı tomografi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Bilgisayarlı tomografi** ile **Bilgisayar** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Ultrasonografi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Ultrasonografi** maddesinin «Ultrasonografi yöntemleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Ultrasonografi** ile **Ultrason** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Tıbbi görüntüleme**, **X ışını**, **Bilgisayarlı tomografi**, **Ultrasonografi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Tıbbi Görüntüleme Teknikleri Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Tıbbi Görüntüleme Teknikleri: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Tıbbi Görüntüleme Teknikleri: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Tıbbi Görüntüleme Teknikleri: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Tıbbi Görüntüleme Teknikleri: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Tıbbi Görüntüleme Teknikleri: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Tıbbi Görüntüleme Teknikleri: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
