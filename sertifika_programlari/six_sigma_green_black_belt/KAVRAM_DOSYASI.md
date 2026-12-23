[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Six Sigma (Green / Black Belt) — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Altı sigma** | Six Sigma | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 26.070 |
| 2 | **Kontrol diyagramı** | Control chart | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 23.554 |
| 3 | **Balık kılçığı diyagramı** | Ishikawa diagram | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 2.601 |
| 4 | **Pareto diyagramı** | Pareto chart | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 2.920 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Six Sigma Green / Black Belt"])
    B --> K1["Altı sigma"]
    K1 -.-> K1_1("İstatistik")
    B --> K2["Kontrol diyagramı"]
    B --> K3["Balık kılçığı diyagramı"]
    K3 -.-> K3_1("Kalite")
    K3 -.-> K3_2("Yedi kalite aracı")
    B --> K4["Pareto diyagramı"]
    K4 -.-> K4_1("Vilfredo Pareto")
    K4 -.-> K4_2("Kalite kontrol")
```

---

## 1. Altı sigma

![Altı sigma](../../assets/lessons/six_sigma.webp)

Altı Sigma, operasyonlarda mükemmelliğin sağlanması amacıyla işletmelerde süreçlerin tanımlanması, ölçülmesi, analiz edilmesi, iyileştirilmesi ve kontrolü için kolay ve etkili istatistik araçlarının kullanıldığı bir yönetim stratejisi.

Altı sigma ile süreçlerin arzulanan kalitede olup olmadığı ve kalitenin sayısal değeri görülebilir. Bu yaklaşım, süreç performansını geliştirerek bir milyonda 3,4 birim hata oranına ulaşmayı amaçlar.

Altı sigma yaklaşımı, aşağıdaki üç konuya odaklanır:

Altı sigma yaklaşımı, tüm sektör ve bölümlerin süreçlerinde, çalışan sayısı veya ciro farketmeksizin kullanılabilir. Yukarıdaki konulara göre altı sigma, aşağıdaki üç farklı durum üzerinde çalışma yapmak isteyen firmaların tercih edeceği bir yönetim sistemidir:

Firmanın çalışma süreçlerinde farklılığa neden olacak değişim ihtiyacı

Uzun ve kısa dönemli fırsatları hedefleyerek stratejik iyileştirme

Her türlü kaybı engelleyip problem çözme

Temel olarak 6 Sigma, karar verme süreçlerinde deneyim yanında, doğru verinin doğru analizi ile oluşabilecek risklerin yönetimini, yönetsel ve istatistiksel araçlar ile yöneten kendini kanıtlamış bir metodolojidir. Sürekli bir başarı yaratması, herkes için bir performans hedefi sağlaması, iyileştirme, bilgi alışverişi ve öğrenmeyi arttırması yöntemin yararlarındandır. Altı Sigma'yı uygulayan şirketler milyonlarca hatta milyarlarca dolar tasarruf sağlamı, üretkenlik, verimlilik, etkinlik, kalite ve müşteri tatmininde dramatik artışlar yaşamışlardır. Ayrıca Altı Sigma yalnız büyük şirketlerde değil küçük ve orta büyüklükteki işletmelerde de büyük başarılar sağlamaktadır. Ve her türlü işletmeye uygulanabilir.

### 🔎 Altı Sigmanın Tarihsel Gelişimi

Altı sigmanın gelişimi, 1970'lerde bir Japon şirketi olan Matsushita'ya, Amerikan şirketi olan Motorola 7 Aralık 2011 tarihinde Wayback Machine sitesinde arşivlendi.'nın Quasar adlı televizyon şirketini, çok fazla hata oranının getirdiği verimsizlikten dolayı satması ve bunun üzerine Matsushita'nın fabrikanın çalışmasında hızlı ve etkili değişikliklere gidip buradaki hata oranını %150'den %3'e düşürmesiyle başlamıştır. Japonların bu başarısının nedenlerini inceleyen Motorola uzmanları, ürün kalitesinden daha çok ürünün süreç kalitesiyle ilgili olduğunu anladıktan sonra 1980'lerin başında Motorola yönetim kurulu başkanı olan Robert Galvin'in liderliğiyle Motorola'da performansta gelişme için mücadeleye başlamıştır. Galvin'in amacı temelleri yeni atılan sistemi kullanarak çağrı cihazları ve telefonların kalitesini artırmaktı.

### 🔎 Altı Sigmanın İstatistiksel Anlamı

Sigma, küçük bir Yunan harfi olup istatistikte standart sapmayı tanımlar. Bir istatistik dağılımında, verilerin ortalamadan ne kadar değişkenlik gösterdiğini belirtir. Yani sigma, süreç değişkenliğinin bir ölçüsü olarak da kullanılabilir.

Sigma seviyesiyle ürün başına hata, kalitesizlik maliyeti, çevrim zamanı ve verimlilik gibi özellikler arasında sıkı bir ilişki bulunmaktadır ve sigma düzeyinin artması hata olasılığının düşmesi demektir. Bir milyon fırsattaki hata sayısı (DPMO), bir altı sigma metriğidir, bu metrikle bir milyon çıktıdaki hatalı ürün adedi hesaplanır ve altı sigmanın amacı olan DPMO'nun 3,4'ten düşük olması amacı için çalışmalar yapılır. Hatalı ürün sayısının belirlenmesi yerine altı sigma çalışmalarında böyle bir oranın kullanılması, değerleri standartlaştırarak karmaşık ya da basit her türlü ürünün kusurluluk değerinin karşılaştırılmasında pratiklik sağlamaktadır.

**Maddenin ana başlıkları:** Altı Sigmanın Tarihsel Gelişimi · Altı Sigmanın İstatistiksel Anlamı · Altı Sigma Personeli · Altı Sigma İlkeleri · Yöntemleri · Yalın Altı Sigma · Altı Sigma Projelerinin Başarısı · Altı Sigma Başarı Örnekleri

**Komşu kavramlar:**

- [İstatistik](https://tr.wikipedia.org/wiki/%C4%B0statistik) — İstatistik veya sayım bilimi, belirli bir amaç için veri toplama, tablo ve grafiklerle özetleme, sonuçları yorumlama, sonuçların güven derecelerini açıklama, örneklerden elde edilen sonuçları kitle için genelleme,…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Alt%C4%B1_sigma) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Six_sigma-2.svg)*

---

## 2. Kontrol diyagramı

![Kontrol diyagramı](../../assets/lessons/control_chart.webp)

Kontrol diyagramı, bir kalite izleme diyagramıdır. Doğada, toplumda ve insan etkisi ile meydana gelen tüm olaylarda değişkenlik bilinen bir olgudur. Bu nedenle üretim sürecinde çeşitli nedenlerin etkisi sonucu değişkenliğin ortaya çıkması, doğal ve kaçınılmaz kabul edilmektedir. Aslında kalite kontrol faaliyetlerinin temel amacı, üretim sürecinin ekonomik olması koşulu ile kontrol altında tutulmasıdır. Buradaki ekonomiklik ile ifade edilmek istenen husus, kontrolün gerçekleştirilmesi için harcanan çabalarla elde edilen yararlar arasında bir dengenin sağlanmasıdır.

Bu aşamada kontrol için kullanılan diyagramların tanımına gelirsek; proses kontrolünün istatistik yöntemlerle ekonomik ve güvenilir biçimde gerçekleştirilebilmesinde kullanılan başlıca araç kontrol diygramlarıdır. Armand V. Feigenbaum, kontrol diyagramını; mamulun, mamulü oluşturan parçaların veya diğer bileşenlerin kalite spesifikasyonlarını geçmiş deneyimlere dayanarak saptanan limitlere göre kronolojik olarak karşılaştırmaya yarayan grafik araç olarak tanımlamaktadır.

### 🔎 Türleri

Belirli bir boyut için mühendislik toleransı, imalat prosesinin, doğal dağılımını aştığı takdirde farklı bir X- diyagramı kullanılarak prosesin kusurlu yüzdesinin kontrol altında kalmasına çalışılmaktadır. Bu durumda kontrol diyagramının limitleri proses ortalamasının standart düzeyi yerine mamülün spesifikasyon limitlerine dayalı olmaktadır. Örnek ortalaması bu limitler içinde kaldığı sürece, proses kabul edilebilir varsayılacaktır. Proses ortalamasının sabit kaldığı varsayımı ortadan kalkacak ve bu değişmeler, istenmeyen düzeyde kusurlu parça yüzdesi imaline yol açan bir proses ortaya çıkmadıkça, proses ortalamasının spesifikasyon limitleri içinde değişmeler göstermesine izin verilecektir. Bu türden X diyagramları “kabul kontrol diyagramları” olarak isimlendirilmektedir.

### 🔎 Nasıl çizilir?

Kullanılacak kalite karakteristiği belirlenir. Bunun için en çok hata meydana getire özelliğe öncelik verilir ve nihai mamülün kalitesini etkileyen proses değişkenleri ve koşulları tanımlanır.

En uygun kontrol diyagramı türü çizilir.

Kullanılacak orta çizgi ve kontrol limitlerinin hesaplanmasındaki kriterler saptanır.

Kontrol diyagramında kullanılacak veri kümeleri seçilir ve kronolojik olarak kontrol diyagramına yerleştirilir.

Veri toplamasında kullanılacak sistem oluşturulur. Kontrol diyagramı sadece günlük amaçlar için kullanılacaksa basit ve kullanışlı olmalıdır.

Sonuçların yorumlanmasında uygulanacak kurallar belirlenir ve kontrol limitleri hesaplanır.

**Maddenin ana başlıkları:** Türleri · Kontrol diyagramı çeşitleri · Nasıl çizilir? · Uygulama alanları

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kontrol_diyagram%C4%B1) · CC BY-SA 4.0 — Görsel: DanielPenfield · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Xbar_chart_for_a_paired_xbar_and_R_chart.svg)*

---

## 3. Balık kılçığı diyagramı

![Balık kılçığı diyagramı](../../assets/lessons/ishikawa_diagram.webp)

Balık kılçığı diyagramı veya Ishikawa diyagramı, bir tür kalite diyagramı. Yedi kalite aracından biridir. İlk defa 1943 yılında Kaoru Ishikawa tarafından kullanılmıştır.

İlk zamanlarda Japonya'da büyük kullanım alanlarına yayılmıştır. Sonuçları ortaya çıkaran sebepleri ortaya koymak, görselleştirmek ve üzerinde çalışmak için oluşturulur. Balık kılçığı diyagramının genel uygulama alanı ürün tasarımı ve kalite hatalarının engellenmesidir. Problemi yaratan tüm sebepler bazı değişiklik kaynakları yüzünden oluşur. Sebepler genellikle bu kaynakları tespit edebilmek için ana kategorilere ayrılmıştır. Ve bu kategoriler çoğunlukla aşağıdakileri içerir.

Yöntemler/Metotlar: Sürecin nasıl çalıştırıldığı ve politikalar, prosedürler, kurallar, düzenlemeler, kanunlar gibi belirli gerekleri

Makineler: Ekipman, bilgisayar, alet vb. türden işin yapılmasını sağlayan cihazlar

Malzemeler: Hammaddeler, parçalar, kalemler, kâğıtlar vb. türden son ürünü üretmekte kullanılanları

Ölçümler: Kaliteyi değerlendirmek için kullanılan ve süreç tarafından yaratılan verileri

Çevre: Sürecin çalıştığı yer, zaman, sıcaklık ve kültür gibi koşulları

### 🔎 Uygulanışı

Öncelikle sebepleri araştırılacak ilgili kalite unsuru grafiğin en sağına yazılır. Daha sonra ana ve alt sebepler grafiğe eklenerek diyagram tamamlanır. Bu sebepler araştırılırken olabildiğince çok ve uzman kişinin görüşü alınmalıdır. Gerçekliği yakalamak için bu beyin fırtınasının yapılması kaçınılmazdır.

Çoğunlukla Pareto analizi ile birlikte kullanılır. Bu suretle, önce ilgili durum için önemli karakteristikler belirlenir. Sonra bu karakteristik üzerinde çalışılarak sebepler araştırılır.

### 🔎 Hazırlanmasında dikkat edilecek hususlar

Diyagram hazırlanırken dikkat edilmesi gereken hususlar şu şekilde listelenebilir:

Sebepler araştırılırken değişik kesimlerin görüşleri alınmalıdır.

Herkesin görüşlerini rahatlıkla, çekinmeden söyleyebileceği ortam oluşturulmalıdır.

Sebepler yazılırken tarafsız davranmalı, fakat çözülebilir olmalarına özen gösterilmelidir.

Diyagramın değişen şartlara göre güncel tutulması sağlanmalıdır.

**Maddenin ana başlıkları:** Uygulanışı · Hazırlanmasında dikkat edilecek hususlar

**Komşu kavramlar:**

- [Kalite](https://tr.wikipedia.org/wiki/Kalite) — Kalite, insanlık tarihi boyunca hakkında ciddi olarak düşünülmüş, farklı fikirler ortaya konulmuş ve tarihin gelecek seyri boyunca da yoğun ilgisine devam edecek olan bir kavramdır.
- [Yedi kalite aracı](https://tr.wikipedia.org/wiki/Yedi_kalite_arac%C4%B1) — Yedi kalite aracı, toplam kalite yönetiminde sorun çözme tekniğine temel oluşturan yedi temel araç.
- [Kaoru Ishikawa](https://tr.wikipedia.org/wiki/Kaoru_Ishikawa) — Kaoru Ishikawa, Japonya'da toplam kalite yönetimine katkıda bulunan liderlerin başında gelmektedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bal%C4%B1k_k%C4%B1l%C3%A7%C4%B1%C4%9F%C4%B1_diyagram%C4%B1) · CC BY-SA 4.0 — Görsel: DanielPenfield · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cause_and_effect_diagram_for_defect_XXX.svg)*

---

## 4. Pareto diyagramı

![Pareto diyagramı](../../assets/lessons/pareto_chart.webp)

Pareto diyagramı, bir tür kalite diyagramıdır.

İtalyan ekonomist Vilfredo Pareto 1897 yılında gelir dağılımının eşit olmadığını göstermek amacıyla bir formül geliştirmiştir. Ardından 1907 yılında Pareto'nun teorisine benzer bir teoriyi Amerikan iktisatçı M.C. Lorenz grafik olarak kullanmıştır. Bu iki iktisatçının kullandığı bu oran 20/80 olarak açıklanmıştır. Bu açıklamayla gelirin %80'lik kısmının toplumdaki %20 lik bir gruba ait olduğu hipotezi ortaya atılmıştır. Dr J.M. Juran ortaya atılan bu hipotezi kalite kontrol alanında uygulamıştır. Daha sonraki zamanlarda sadece kalite kontrolde değil hayatın diğer alanlarında da kullanılabilecek olan bu ilkeye Juran, pareto ilkesi adını vermiştir.

Pareto diyagramları bir problemi oluşturan sebeplerin ne olduklarını ve önem derecelerini belirlemek için kullanılır. Kalite kontrolde, artan hatalı üretimin veya müşteri şikayetlerinin arkasındaki sebeplerin önem derecelerine göre sıralanmasında kullanılabilir.Diyagram genellikle pareto İlkesini doğrular niteliktedir.

Soldaki dikey eksen genellikle frekansı temsil eder. Fakat maliyet gibi başka bir birimi de temsil ettiği durumlar olabilir. Sağdaki dikey eksen ise kümülatif yüzde oranını gösterir. Sebepler azalan değerlerine göre sıralandığından, kümülatif fonksiyon da azalarak artacaktır.

Pareto diyagramı 7 temel kalite kontrol aracından birisidir.

**Maddenin ana başlıkları:** Nasıl oluşturulur? · Faydaları

**Komşu kavramlar:**

- [Vilfredo Pareto](https://tr.wikipedia.org/wiki/Vilfredo_Pareto) — Vilfredo Frederico Damaso Pareto (15 Temmuz 1848, Paris – 19 Ağustos 1923, Cenova), İtalyan iktisatçı ve sosyolog.
- [Kalite kontrol](https://tr.wikipedia.org/wiki/Kalite_kontrol) — Kalite kontrolü (İngilizce: quality control), Latince contra kelimesinden gelir, İngilizce karşılığı control olup sürekli standartları karşılamak için yapılan süreç idaresi anlamında kullanılır.
- [Pareto İlkesi](https://tr.wikipedia.org/wiki/Pareto_%C4%B0lkesi) — Pareto ilkesi (80-20 kuralı, önemli azın yasası ve etken seyrekliliği ilkesi olarak da bilinir), çoğu olay için, etkilerin kabaca %80'inin etkenlerin %20'sinden kaynaklandığını belirtir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Pareto_diyagram%C4%B1) · CC BY-SA 4.0 — Görsel: DanielPenfield · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pareto_chart_of_titanium_investment_casting_defects.svg)*

---

## 📝 Çalışma Soruları

1. **Altı sigma** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Altı sigma** maddesinin «Altı Sigmanın Tarihsel Gelişimi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Altı sigma** ile **İstatistik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Kontrol diyagramı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Kontrol diyagramı** maddesinin «Türleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Balık kılçığı diyagramı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Balık kılçığı diyagramı** maddesinin «Uygulanışı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Balık kılçığı diyagramı** ile **Kalite** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Pareto diyagramı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Pareto diyagramı** maddesinin «Nasıl oluşturulur?» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Pareto diyagramı** ile **Vilfredo Pareto** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Altı sigma**, **Kontrol diyagramı**, **Balık kılçığı diyagramı**, **Pareto diyagramı** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Six Sigma (Green / Black Belt) Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Six Sigma (Green / Black Belt): Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Six Sigma (Green / Black Belt): Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Six Sigma (Green / Black Belt): İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Six Sigma (Green / Black Belt): Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Six Sigma (Green / Black Belt): Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Six Sigma (Green / Black Belt): Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
