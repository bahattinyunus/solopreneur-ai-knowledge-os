[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Fizik Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Fizik mühendisliği** | Engineering physics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 748.181 |
| 2 | **Lazer** | Laser | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 1.586.195 |
| 3 | **Parçacık hızlandırıcı** | Particle accelerator | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 77.816 |
| 4 | **Süperiletkenlik** | Superconductivity | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 411.188 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Fizik Mühendisliği"])
    B --> K1["Fizik mühendisliği"]
    K1 -.-> K1_1("Fizik")
    K1 -.-> K1_2("Doğa")
    B --> K2["Lazer"]
    K2 -.-> K2_1("İngilizce")
    K2 -.-> K2_2("Optik")
    B --> K3["Parçacık hızlandırıcı"]
    K3 -.-> K3_1("Yüklü parçacık")
    K3 -.-> K3_2("Elektromanyetik alan")
    B --> K4["Süperiletkenlik"]
    K4 -.-> K4_1("Heike Kamerlingh Onnes")
    K4 -.-> K4_2("Ferromanyetizma")
```

---

## 1. Fizik mühendisliği

![Fizik mühendisliği](../../assets/lessons/engineering_physics.webp)

Fizik mühendisliğinin konusu, doğadaki maddelerin yapısını ve aralarındaki etkileşimi inceleyen fizik bilimi bulgularının uygulama alanına dönüştürülmesi ile ilgilidir.

Burada etkileşimi söz konusu olan iki temel unsur; 1 - Materyal ortam (malzeme) 2 - Enerji'dir. Malzeme atomik ve moleküler gaz, sıvı ya da katı çeşitliliği sergilerken, enerjinin ise hız, ışık, atomik, nükleer, elektrik, termal formları vardır.Bu iki temel unsur arasındaki etkileşim için olası 3 durum şöyle olmak durumundadır;

Madde-madde etkileşimi (Elektron-elektron çarpışması, kamyon-kamyon çarpışması, gezegen-gezegen çarpışması,...): Çoğunlukla konvansiyonel mühendislik içinde kalmakla beraber kuantum mekaniği içinde de çok ve önemli uygulamalarda yer alır.

Madde-enerji etkileşimi (Madde-ışık, madde-X Işını, madde-lazer,...): Örnekleri spektroskopi, kristalografi, medikal görüntüleme sistemleri ve optiğin birçok uygulaması olarak verilebilirdir.

Enerji-enerji etkileşimi (Işık-ışık): Örnekleri girişim ölçer (interferometre) ve holografi olarak verilebilirdir.

Fizik mühendisliği her şeye bu sistematik mekanizma ile bakar. Malzemenin nükleeraltı dünyasına kadar detaylı bilgisini ve enerjinin kuantum mertebesinde detaylı bilgisini fizikten aldıktan sonra bunlar üzerindeki kontrolünü kurabilir duruma gelir ve mühendisliğe uygulamak üzere makinelerini yapar. Fizik mühendisliği için enerji ile karşı karşıya bırakılacak olan malzemenin ne olduğunun çok fazla anlamı yoktur, malzeme canlı sistemlere (et, kemik gibi) ait olabileceği gibi demir ya da PVC de olabilirdir. Çünkü yukarıda vurgulanan sistematik mekanizma içinde malzemenin bu türlü farklılıkları parametre olamamaktadır.

**Maddenin ana başlıkları:** Eğitim · Anabilim dalları · Çalışma alanları

**Komşu kavramlar:**

- [Fizik](https://tr.wikipedia.org/wiki/Fizik) — Fizik; maddeyi, maddenin uzayzaman içinde hareketini, enerji ve kuvvetleri inceleyen doğa bilimi.
- [Doğa](https://tr.wikipedia.org/wiki/Do%C4%9Fa) — Doğa (Türkçe doğ- fiilinden türetilmiştir, "Tabiat"), i&lt;nsan yapımı dışında kalan, sürekli değişen ve dönüşen tüm fiziki evren veya onun kendiliğinden işleyişi.
- [Atom](https://tr.wikipedia.org/wiki/Atom) — Atom veya ögecik, bilinen evrendeki tüm maddenin kimyasal ve fiziksel niteliklerini taşıyan en küçük yapı taşıdır.
- [Nükleer](https://tr.wikipedia.org/wiki/N%C3%BCkleer) — Nükleer enerji, atomun çekirdeğinden elde edilen bir enerji türüdür.
- [Kuantum](https://tr.wikipedia.org/wiki/Kuantum) — Kuantum veya nicem, bir etkileşime dahil olan herhangi bir fiziksel varlığın (fiziksel özellik) minimum miktarıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Fizik_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: Jpbowen · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Departments_of_Engineering_Science_and_Physics,_University_of_Oxford_-_DSC02773.jpg)*

---

## 2. Lazer

![Lazer](../../assets/lessons/laser.webp)

Lazer (İngilizce: Laser) ışığın uyarılmış radyasyon ile yükseltilmesini sağlayan bir optik düzenektir. İsmini "Light Amplification by Stimulated Emission of Radiation" kelimelerinin baş harflerinden alır ve bu, "ışığın uyarılmış ışıma ile yükseltilmesi" anlamına gelir. İlk lazer, 1960 yılında Theodore Maiman tarafından Charles Townes ve Arthur L. Schawlow'un teorileri baz alınarak üretilmiştir. Lazerin ışıktan daha düşük mikrodalgafrekanslarında çalışan versiyonu olan "maser" (Microwave Amplification by Stimulated Emission of Radiation) ise Townes tarafından 1953 yılında bulunmuştur.

Lazerler, fotonları uyumlu bir hüzme şeklinde oluşturur. Lazeri diğer ışık kaynaklarından ayıran ana özellik lazer ışınının "uyumlu" (coherent) olmasıdır: bu ışık hüzmesinin çok ufak bir bölgeye odaklanabilmesini ve tek renk ışık üretilebilmesini sağlar. Lazerler aynı zamanda femtosaniye darbeler ("ultra kısa darbe") üretebilmektedir.

Lazerin ana çalışma prensibini oluşturan uyarılmış ışıma konsepti ilk olarak 1917 yılında Albert Einstein tarafından öne sürülmüştür. 1960 yılında Theodore Maiman yakut kristalinden lazer ışımasını elde etmiş ve lazerinin varlığını kanıtlamıştır. Günümüzde lazer ışını endüstriyel süreçlerde, mühendislik alanında, tıpta, bilimsel araştırmalarda, meteorolojide, fiber optik iletişim, holografide ve savunma donanımlarında kullanılmaktadır.

**Maddenin ana başlıkları:** Terminoloji · Çalışma prensibi · Tarihi · Lazer ışınının yönü · Kullanım alanları · Lazer türleri

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Optik](https://tr.wikipedia.org/wiki/Optik) — Optik, ışık hareketlerini, özelliklerini, ışığın diğer maddelerle etkileşimini inceleyen; fiziğin ışığın ölçümünü ve sınıflandırması ile uğraşan bir alt dalı.
- [Theodore Maiman](https://tr.wikipedia.org/wiki/Theodore_Maiman) — Theodore Harold Maiman (11 Temmuz 1927 - 5 Mayıs 2007), Amerikalı fizikçi.
- [Charles Townes](https://tr.wikipedia.org/wiki/Charles_Townes) — Charles Hard Townes (d. 28 Temmuz 1915 - ö. 27 Ocak 2015), Amerikan Nobel Ödüllü fizikçi ve eğitimci.
- [Arthur L. Schawlow](https://tr.wikipedia.org/wiki/Arthur_L._Schawlow) — Arthur Leonard Schawlow (5 Mayıs 1921 - 28 Nisan 1999 ) Amerikalı fizikçi.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Lazer) · CC BY-SA 4.0 — Görsel: ESO/A. Ghizzi Panizza (www.albertoghizzipanizza.com) · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Guiding_the_Milky_Way_(potw2222a).jpg)*

---

## 3. Parçacık hızlandırıcı

![Parçacık hızlandırıcı](../../assets/lessons/particle_accelerator.webp)

Parçacık hızlandırıcı, yüklü parçacıkları yüksek hızlara çıkarmak ve demet halinde bir arada tutmak için elektromanyetik alanları kullanan araçların genel adıdır. Büyük hızlandırıcılar parçacık fiziğinde çarpıştırıcılar olarak bilinirler (örn. CERN'deki LHC, Brookhaven Ulusal Laboratuvarı’ndaki RHIC ve Fermilab’daki Tevatron). Diğer tip parçacık hızlandırıcılar, kanser hastalıklarında parçacık tedavisi, yoğun madde fiziği çalışmalarında senkrotron ışık kaynağı olmaları gibi birçok farklı uygulamalarda kullanılır. Şu an dünya çapında faaliyette olan 30.000'den fazla hızlandırıcı bulunmaktadır.

İki temel hızlandırıcı tipi bulunmaktadır. Elektrostatik hızlandırıcılar ve zamanla değişen alan hızlandırıcılar. Elektrostatik hızlandırıcılar parçacıkları hızlandırmak için statik elektrik alanlarından yararlanırlar. Bu tipe küçük çapta bir örnek olarak basit bir tüplü televizyondaki katot ışın tüpü verilebilir. Örnekler Cockcroft-Walton jeneratörü ve Van de Graaff jeneratörü ile de çoğaltılabilir. Bu hızlandırıcılarda, parçacıkların kazanacağı kinetik enerji elektriksel göçme ile sınırlıdır. Diğer bir taraftan, zamanla değişen alan hızlandırıcılar ise parçacıkları hızlandırmak ve bu göçme probleminin üstesinden gelmek için radyofrekans elektromanyetik alanları kullanırlar. İlk kez 1920 yılında geliştirilen bu tip, günümüz hızlandırıcıların tarzını ve büyük ölçekli tesislerin temelini oluşturmaktadır.

İlk işlevsel doğrusal parçacık hızlandırıcı, betatron ve siklotronu ortaya atıp geliştiren Rolf Wideroe, Gustav Ising, Leo Szilard, Donald Kerst ve Ernest Lawrence bu alanın öncüleri kabul edilirler.

**Maddenin ana başlıkları:** Kullanım alanları · Elektrostatik Parçacık Hızlandırıcıları · Salınımlı Alan Parçacık Hızlandırıcıları · Doğrusal Parçacık Hızlandırıcılar

**Komşu kavramlar:**

- [Yüklü parçacık](https://tr.wikipedia.org/wiki/Y%C3%BCkl%C3%BC_par%C3%A7ac%C4%B1k) — Pozitif ve negatif elektrik yük miktarının dengede olmadığı parçacıklara denir.
- [Elektromanyetik alan](https://tr.wikipedia.org/wiki/Elektromanyetik_alan) — Elektromanyetik alan, Elektrik alanı'ndan ve Manyetik alan'dan meydana gelir.
- [Parçacık fiziği](https://tr.wikipedia.org/wiki/Par%C3%A7ac%C4%B1k_fizi%C4%9Fi) — Parçacık fiziği (yüksek enerji fiziği olarak da bilinir), maddeyi ve ışınımı oluşturan parçacıkların doğasını araştıran bir fizik dalıdır.
- [Çarpıştırıcı](https://tr.wikipedia.org/wiki/%C3%87arp%C4%B1%C5%9Ft%C4%B1r%C4%B1c%C4%B1) — Çarpıştırıcı, yönlendirilmiş parçacık ışınlarını içeren bir tür parçacık hızlandırıcıdır.
- [CERN](https://tr.wikipedia.org/wiki/CERN) — Avrupa Nükleer Araştırma Merkezi veya Fransızca adı olan Conseil Européen pour la Recherche Nucléaire'in kısaltmasıyla CERN, İsviçre ve Fransa sınırında yer alan, dünyanın en büyük parçacık fiziği laboratuvarını…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Par%C3%A7ac%C4%B1k_h%C4%B1zland%C4%B1r%C4%B1c%C4%B1) · CC BY-SA 4.0 — Görsel: Fermilab, Reidar Hahn · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fermilab.jpg)*

---

## 4. Süperiletkenlik

![Süperiletkenlik](../../assets/lessons/superconductivity.webp)

Süperiletkenlik, süperiletken adı verilen maddelerin karakteristik bir kritik sıcaklığın (Tc) altında derecelere soğutulmasıyla ortaya çıkan, maddenin elektriksel direncinin sıfır olması ve manyetik değişim alanlarının ortadan kalkması şeklinde görülen bir fenomendir. 8 Nisan 1911 tarihinde Hollandalı fizikçi Heike Kamerlingh Onnes tarafından keşfedilmiştir. Ferromanyetizma ve atomik spektrumlar gibi, süperiletkenlik kuantum mekaniğine girer. Karakteristik özelliklerini Meissner efektinden alır; süperiletken, süperiletkenlik durumuna geçerken bütün manyetik alan çizgilerini içeriden dışarıya atar. Meissner efektinin görülmesi de süperiletkenliğin klasik fizik tarafından mükemmel iletkenlik olarak tasvir edilmesini olanaksız hale getirir.

Sıcaklığı düşürülen metal bir iletken sıcaklık düşüşüyle orantılı olarak elektriksel direncini kaybetmeye başlar. Bakır ve gümüş gibi sıradan iletkenlerde bu özellik saf olmama ve başka bozukluklar sebebiyle sınırlıdır, mutlak sıfıra yakınken bile bir miktar direnç gösterirler. Süperiletkenlerde ise, maddenin sıcaklığı kritik sıcaklığının altına indiğinde direnci sıfır olur. Süperiletken telden yapılmış bir halkadan geçen elektrik akımı, güç kaynağına ihtiyaç duymadan sürekli akıma devam edebilir.

1986'da bazı cuprate (anyon bakır kompleksleri taşıyan bileşikler) ve perovskite (kalsiyum titanyum oksit bileşiğiyle aynı kristal yapıya sahip herhangi bir bileşik) seramiklerinin 90 Kelvin'den (-183 oC) yukarıda bir kritik sıcaklığa sahip olduğu keşfedildi. Teorik olarak, bilinen süperiletkenler (BCS teorisiyle bulunabilen süperiletkenler) için bu kadar yüksek bir değişim ısısı imkânsız olduğu için bunlara yüksek ısı süperiletkenleri denildi.

**Maddenin ana başlıkları:** Sınıflandırma · Süperiletkenlerin Genel Özellikleri · Süperiletkenliğin Tarihi · Yüksek Isılı Süperiletkenler · Kullanım Alanları · Süperiletkenlikte Nobel Ödülleri · Daha fazla bilgi · Cooper çifti

**Komşu kavramlar:**

- [Heike Kamerlingh Onnes](https://tr.wikipedia.org/wiki/Heike_Kamerlingh_Onnes) — Heike Kamerlingh Onnes (Felemenkçe telaffuz: [ɦɛi̯.kə ˈkaː.mər.lɪŋ ˈɔ.nəs]; d. 21 Eylül 1853, Groningen - ö. 21 Şubat 1926, Leiden), Nobel ödüllü Hollandalı fizikçidir.
- [Ferromanyetizma](https://tr.wikipedia.org/wiki/Ferromanyetizma) — Ferromanyetik maddeler, bağıl manyetik geçirgenlikleri 1'den çok büyük olan maddelerdir.
- [Kuantum mekaniği](https://tr.wikipedia.org/wiki/Kuantum_mekani%C4%9Fi) — Kuantum mekaniği veya kuantum fiziği, atom altı parçacıkları inceleyen temel bir fizik dalıdır.
- [Metal](https://tr.wikipedia.org/wiki/Metal) — Metal (Latince: metallum, Yunanca: μέταλλον metallon), yüksek elektrik ve ısı iletkenliğine, kendine özgü parlaklığa ve kolay şekillendirilebilme özelliğine sahip; katyon oluşturma eğilimi yüksek olan ve oksijenle…
- [BCS teorisi](https://tr.wikipedia.org/wiki/BCS_teorisi) — BCS Teorisi 1911'de süperiletkenliğin bulunmasından beri süperiletkenliğin ilk mikroskopik teorisidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/S%C3%BCperiletkenlik) · CC BY-SA 4.0 — Görsel: Henry Mühlpfordt · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Stickstoff_gek%C3%BChlter_Supraleiter_schwebt_%C3%BCber_Dauermagneten_2009-06-21.jpg)*

---

## 📝 Çalışma Soruları

1. **Fizik mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Fizik mühendisliği** maddesinin «Eğitim» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Fizik mühendisliği** ile **Fizik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Lazer** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Lazer** maddesinin «Terminoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Lazer** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Parçacık hızlandırıcı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Parçacık hızlandırıcı** maddesinin «Kullanım alanları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Parçacık hızlandırıcı** ile **Yüklü parçacık** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Süperiletkenlik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Süperiletkenlik** maddesinin «Sınıflandırma» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Süperiletkenlik** ile **Heike Kamerlingh Onnes** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Fizik mühendisliği**, **Lazer**, **Parçacık hızlandırıcı**, **Süperiletkenlik** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Fizik Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Fizik Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Fizik Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Fizik Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Fizik Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Fizik Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Fizik Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
