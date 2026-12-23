[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Matematik Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Uygulamalı matematik** | Applied mathematics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 2.233.712 |
| 2 | **Fourier dönüşümü** | Fourier transform | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 234.453 |
| 3 | **Sonlu elemanlar yöntemi** | Finite element method | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 1.306.103 |
| 4 | **Sayısal analiz** | Numerical analysis | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 227.038 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Matematik Mühendisliği"])
    B --> K1["Uygulamalı matematik"]
    K1 -.-> K1_1("Matematik")
    K1 -.-> K1_2("Fizik")
    B --> K2["Fourier dönüşümü"]
    K2 -.-> K2_1("Fizik")
    K2 -.-> K2_2("Mühendislik")
    B --> K3["Sonlu elemanlar yöntemi"]
    K3 -.-> K3_1("Mühendislik")
    K3 -.-> K3_2("Matematiksel model")
    B --> K4["Sayısal analiz"]
    K4 -.-> K4_1("Matematiksel analiz")
    K4 -.-> K4_2("Algoritma")
```

---

## 1. Uygulamalı matematik

![Uygulamalı matematik](../../assets/lessons/applied_mathematics.webp)

Uygulamalı matematik, fizik, mühendislik, tıp, biyoloji, finans, işletme, bilgisayar bilimi ve endüstri gibi farklı alanlar tarafından matematiksel yöntemlerin uygulanmasıdır. Bu nedenle, uygulamalı matematik, matematiksel bilimler ve özel bir alanda birikmiş ve uzmanlaşılmış bilginin bir birleşimidir. Uygulamalı matematik terim olarak ayrıca matematikçilerin matematiksel modeller formüle ederek ve inceleyerek pratik problemler üzerinde çalıştıkları mesleki uzmanlığı da tanımlar.

Geçmişte, uygulamalarda ve günlük hayatta elde edinilen bilgilerden matematiksel teorilerin geliştirilmesine yönelik bir süreç olurdur. Sonrasında, bu teoriler soyut kavramların kendi başlarına incelendiği soyut ya da pür matematikte çalışma konusu haline gelirdi. Uygulamalı matematikteki çalışmalar bu nedenle soyut matematikteki araştırmalarla yakından bağlantılıdır.

**Komşu kavramlar:**

- [Matematik](https://tr.wikipedia.org/wiki/Matematik) — Matematik (Yunanca μάθημα máthēma, "bilgi, çalışma, öğrenme"); sayılar, felsefe, uzay ve fizik gibi konularla ilgilenir.
- [Fizik](https://tr.wikipedia.org/wiki/Fizik) — Fizik; maddeyi, maddenin uzayzaman içinde hareketini, enerji ve kuvvetleri inceleyen doğa bilimi.
- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.
- [Tıp](https://tr.wikipedia.org/wiki/T%C4%B1p) — Tıp, bir hastaya bakma, teşhis, prognoz, önleme, tedavi, yaralanma veya hastalıklarının palyasyonunu yönetme ve sağlığını geliştirme bilimi ve uygulamasıdır.
- [Biyoloji](https://tr.wikipedia.org/wiki/Biyoloji) — Biyoloji ya da dirim bilimi, yaşamın bilimsel olarak incelenmesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Uygulamal%C4%B1_matematik) · CC BY-SA 4.0 — Görsel: Paddingtonstationlocationmap.svg: OpenStreetMap contributors (up by… · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vehicle_Routing_Problem_Example.svg)*

---

## 2. Fourier dönüşümü

![Fourier dönüşümü](../../assets/lessons/fourier_transform.webp)

Fourier dönüşümü, fizik, mühendislik ve matematikte, bir fonksiyonu, içerdiği frekansların belirtildiği bir biçime dönüştüren bir integral dönüşümüdür. Dönüşümün çıktısı, frekansa bağlı karmaşık değerli bir fonksiyondur. "Fourier dönüşümü" terimi, hem bu karmaşık değerli fonksiyon için hem de buna karşılık gelen matematiksel operasyon için kullanılmaktadır. Bu ayrımın netleştirilmesi gerektiğinde, Fourier dönüşümü bazen orijinal fonksiyonun frekans uzayında temsili olarak adlandırılır. Fourier dönüşümü, bir müzik akorunun sesini, onu oluşturan tonlara ayrıştırmaya benzer.

Fourier dönüşümü, sürekli ve ayrık olarak ikiye ayrılabilir. İki dönüşüm de bir nesneyi ortogonal iki uzay arasında eşler. Sürekli nesneler için dönüşüm:

şeklinde verilir. Yukarıdaki dönüşümde görüleceği üzere x uzayındaki bir nesne k uzayında tanımlanmıştır. Bu dönüşüm diferansiyel denklemlerin çözümünde çok büyük rahatlık sağlar zira bu dönüşüm sayesinde x uzayındaki diferansiyel denklemler k uzayında lineer denklemler olarak ifade edilirler. K uzayında bu denklemin çözümü bulunduktan sonra ters dönüşümle x uzayındaki karşılığı elde edilir ki bu diferansiyel denklemin çözümüdür. Birinci dönüşümdeki ifade ikinci dönüşümde yerine oturtularak,

f(x)=12π∫−∞∞(12π∫−∞∞f(x′)e−ikx′dx′)eikxdk,

ifadesine ulaşılır. Parantez içindeki ifadenin 2πδ(x−x′) olduğu görülebilir. Anlaşıldığı üzere f(x)↦F(k) eşlemesine Fourier Dönüşümü, F(k)↦f(x) eşlemesine de Ters Fourier Dönüşümü denir ve bu eşlemeler (mapping) yapılırken baş harfleri büyük yazılarak gösterilir (FD ve TFD).

### 🔎 Giriş

Aşağıdaki görüntülerde Fourier dönüşümünün veren bir görsel ilüstrasyon sağlama ölçümü olan bir frekans bir özel fonksiyon içinde mevcuttur. Fonksiyon f(t) = cos(6πt) e−πt2 3 hertz'te salınım göstermektedir (eğer t ölçüsü saniyeler ise) ve 0 a doğru hızla gitme eğilimdedir. (bu denklem içinde saniye faktörü bir zarf fonksiyonu ve bir kısa vuruş içinde sürekli sinüzoidal şekillerdir. Bunun genel formu bir Gauss fonksiyonudur). Bu fonksiyon özel seçilmiş idi var olan bir gerçek Fourier dönüşümü için kolayca çizilebilir. İlk görüntü bu grafı içerir. f̂(3) hesaplamak için sırayla e−2πi(3t)f(t) integrali olmalıdır. İkinci görüntü bu fonksiyonun gerçel ve sanal kısımlarını gösterir. İntegrand'ın gerçel kısmı hemen hemen her zaman pozitif, çünkü eğer f(t) negatif ise, e−2πi(3t)'nin gerçek kısmı da negatiftir.

### 🔎 Önemli Fourier dönüşümlerinin tabloları

Aşağıdaki tablolar, bir kapalı bir şekilde Fourier dönüşümleri kaydedebilir.f(x), g(x) ve h(x) fonksiyonlar için burada f̂ ile Fourier dönüşümü, sırasıyla ĝ ve ĥ ile ifade edilir. Sadece en yaygın üç kural dahildir. Bu, bu giriş 105 Fourier Fourier dönüşümü ile ve ters olarak düşünülebilir bir fonksiyonun ve orijinal fonksiyonunun dönüşümü arasında bir ilişki veren fark için yararlı olabilir.

Bu tabloda Fourier dönüşümleri bulunabilir Erdélyi 1954 veya Kammler 2000, appendix.

bu tablo içinde Fourier dönüşümleri Campbell & Foster 1948 içinde bulunabilir, Erdélyi 1954 veya Kammler 2000 in eki.

Fourier dönüşümleri bu tablo (Erdélyi 1954) içinde bulunabilir veya Kammler 2000 in eki.

400 için: Değişkenler ξx, ξy, ωx, ωy, νx ve νy gerçek sayılardır.

401 için: Her iki fonksiyon birim hacmine sahip olmayabilen Gauss vardır.

**Maddenin ana başlıkları:** Giriş · Önemli Fourier dönüşümlerinin tabloları

**Komşu kavramlar:**

- [Fizik](https://tr.wikipedia.org/wiki/Fizik) — Fizik; maddeyi, maddenin uzayzaman içinde hareketini, enerji ve kuvvetleri inceleyen doğa bilimi.
- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.
- [Matematik](https://tr.wikipedia.org/wiki/Matematik) — Matematik (Yunanca μάθημα máthēma, "bilgi, çalışma, öğrenme"); sayılar, felsefe, uzay ve fizik gibi konularla ilgilenir.
- [Frekans](https://tr.wikipedia.org/wiki/Frekans) — Frekans, sıklık veya titreşim sayısı bir olayın birim zaman (genel olarak 1 saniye) içinde hangi sıklıkla, kaç defa tekrarlandığının ölçümüdür, matematiksel ifadeyle çarpmaya göre tersi ise "periyot" olarak adlandırılır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Fourier_d%C3%B6n%C3%BC%C5%9F%C3%BCm%C3%BC) · CC BY-SA 4.0 — Görsel: Em3rgent0rdr · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CQT-piano-chord.png)*

---

## 3. Sonlu elemanlar yöntemi

![Sonlu elemanlar yöntemi](../../assets/lessons/finite_element_method.webp)

Sonlu elemanlar yöntemi ya da sonlu elemanlar metodu (FEM), mühendislik ve matematiksel modellerde sıklıkla kullanılan bir sayısal analiz yöntemidir. FEM, özellikle yapı statiği, ısı aktarımı, akışkanlar mekaniği, kütle aktarımı ve elektrik potansiyeli problemlerinde kullanılır; yöntem, özellikle iki veya üç boyutlu kısmi diferansiyel denklemleri ve sınır değer problemlerinin çözümünde uygulanır.

FEM, esasta geniş bir sistemi sonlu eleman adı verilen daha küçük bileşenlere ayırır: bu, denklemin çözüldüğü uzayın ayrıklaştırılarak küçük bölgelere bölünmesi ile gerçekleştirilir. Sınır değer probleminin bu formülasyonu sonucu bir cebirsel denklem sistemi elde edilir. bu sistem daha sonra Rayleigh–Ritz veya Galerkin metodu gibi değişkenli metotlar ile çözülür. Bu metodlarda sonuçlar temel fonksiyonlar (basis function) cinsinden elde edilir: diğer bir deyişle bu fonksiyonlar kullanılarak asıl çözümün interpolasyonu yapılır.

Bir sistemin sonlu elemanlar yöntemi ile incelenmesi sonlu elemanlar analizi (FEA) olarak bilinmektedir. Yöntem ilk kez 1940'lı yıllarda öne sürülmüş ve 1950'li yıllarda uçak tasarımlarında kullanılmaya başlanmıştır.

**Maddenin ana başlıkları:** Temel kitaplar

**Komşu kavramlar:**

- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.
- [Matematiksel model](https://tr.wikipedia.org/wiki/Matematiksel_model) — Matematiksel model, günlük hayatta düzen örgüsüne sahip herhangi bir sistemin matematiksel kavramlar, dil ve kurallar kullanılarak ifade edilmesidir.
- [Sayısal analiz](https://tr.wikipedia.org/wiki/Say%C4%B1sal_analiz) — Sayısal analiz, diğer adıyla numerik analiz veya sayısal çözümleme, matematiksel analiz problemlerinin yaklaşık çözümlerinde kullanılan algoritmaları inceler.
- [Yapı statiği](https://tr.wikipedia.org/wiki/Yap%C4%B1_stati%C4%9Fi) — Yapı statiğinin amacı sistemleri belirli bir güvenlikte, yeterli bir rijitlikte ve en ekonomik olarak boyutlandırmaktır.
- [Akışkanlar mekaniği](https://tr.wikipedia.org/wiki/Ak%C4%B1%C5%9Fkanlar_mekani%C4%9Fi) — Akışkanlar mekaniği, akışkanların (sıvılar, gazlar ve plazmalar) davranışlarını ve onlara etkiyen kuvvetleri inceleyen fizik dalı.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Sonlu_elemanlar_y%C3%B6ntemi) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:FAE_visualization.jpg)*

---

## 4. Sayısal analiz

![Sayısal analiz](../../assets/lessons/numerical_analysis.webp)

Sayısal analiz, diğer adıyla numerik analiz veya sayısal çözümleme, matematiksel analiz problemlerinin yaklaşık çözümlerinde kullanılan algoritmaları inceler. Bu nedenle birçok mühendislik dalı ve doğa bilimlerinde önem arz eden sayısal analiz, bilimsel hesaplama bilimi olarak da kabul edilebilir. Bilgisayarın işlem kapasitesinin artması ile gündelik hayatta ortaya çıkan birçok sistemin matematiksel modellenmesi mümkün olmuş ve sayısal analiz algoritmaları burada ön plana çıkmıştır. 21. yüzyıldan itibaren bilimsel hesaplama yöntemleri mühendislik ve doğa bilimleri ile sınırlı kalmamış ve sosyal bilimler ile işletme gibi alanları da etkilemiştir. Sayısal analizin alt başlıklarına adi diferansiyel denklemlerin yaklaşık çözümleri ve özellikle veri biliminde önem taşıyan sayısal lineer cebir ile optimizasyon örnek gösterilebilir.

Modern bilgisayarların icadından önce sayısal yöntemler kağıt üstünde uygulanıyordu. Her ne kadar 20. yüzyıl itibari ile ilgili hesaplamalar bilgisayarlar aracılığı ile yapılsa da, bu yazılımları oluşturan matematiksel algoritmaların temeli eski formüllere dayanmaktadır.

### 🔎 Temeller

Direkt yöntemler sonucu tek bir adımda verirken, yinelemeli yöntemler sonuca birden fazla adım veya iterasyonda ulaşır. Özellikle doğrusal olmayan problemlerin hesaplanmasında yinelemeli yöntemlerin kullanılması gerekebilir; buna karşın, matris faktörizasyonu ve lineer programlama gibi direkt sayısal yöntemler de mevcuttur.

Basit bir problemin direkt olarak cebir ve sayısal yineleme yöntemi ile çözümü şu şekilde karşılaştırılabilir:

Yineleme yöntemi olarak ikiye bölme metodu kullanılabilir; bu yöntemde fonksiyonun işaret değiştirdiği nokta tespit edilmeye çalışılır. Denklemi buna uygun olarak f(x) = 3x3 − 24 şeklinde yeniden yazabilir ve başlangıç değerleri olarak a = 0, b = 3, f(a) = −24 ve f(b) = 57 verebiliriz.

Tabloya göre sonuç 1.875 ile 2.0625 arasındadır. Algoritma bu aralık 0.2'den daha az bir hata ile herhangi bir sonucu verebilir.

### 🔎 Alt dalları

Fonksiyonların bir nokta için kesin hesabının etkili ya da mümkün olmadığı durumlarda Horner yöntemi gibi sayısal yöntemler kullanılabilir. Kök bulma algoritmaları için ise ikiye bölme metodu, Newton metodu, kiriş yöntemi ve Müller metodu örnek verilebilir.

Özellikle doğrusal denklem sistemlerinin matris çözümlerinde sayısal yöntemler sıklıkla kullanılır; bunlardan bazılarına Gauss eleme yöntemi ve LU ile QR ayrışımları örnek gösterilebilir. Büyük boyutlu sistemlerde ise Jacobi metodu, Gauss-Seidel yöntemi veya konjuge gradyan metodu gibi yinelemeli çözümlemeler kullanılır. Doğrusal olmayan sistemler doğrusala yakınsabilir ve bu sistemler için Newton'un doğrusal olmayan sistem yöntemi kullanılabilir.

Optimizasyon, bir fonksiyonun bazı sınırlamalar altındaki maksimum ya da minimum koşullarını sağlayan değerinin tespiti ile ilgilenir.

**Maddenin ana başlıkları:** Temeller · Alt dalları

**Komşu kavramlar:**

- [Matematiksel analiz](https://tr.wikipedia.org/wiki/Matematiksel_analiz) — Analiz matematiğin önemli ana dallarından biridir.
- [Algoritma](https://tr.wikipedia.org/wiki/Algoritma) — Algoritma, belli bir problemi çözmek veya belirli bir amaca ulaşmak için tasarlanan yol.
- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.
- [Doğa bilimleri](https://tr.wikipedia.org/wiki/Do%C4%9Fa_bilimleri) — Doğa bilimleri veya tabii ilimler, gözlem ve deneylerden elde edilen ampirik kanıtlara dayalı olarak doğal olayların tanımlanması, anlaşılması ve tahmin edilmesiyle ilgilenen bilim dallarından biridir.
- [Matematiksel model](https://tr.wikipedia.org/wiki/Matematiksel_model) — Matematiksel model, günlük hayatta düzen örgüsüne sahip herhangi bir sistemin matematiksel kavramlar, dil ve kurallar kullanılarak ifade edilmesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Say%C4%B1sal_analiz) · CC BY-SA 4.0 — Görsel: Gothmogg · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gauss-shape-parameter.jpg)*

---

## 📝 Çalışma Soruları

1. **Uygulamalı matematik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Uygulamalı matematik** ile **Matematik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Fourier dönüşümü** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Fourier dönüşümü** maddesinin «Giriş» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Fourier dönüşümü** ile **Fizik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Sonlu elemanlar yöntemi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Sonlu elemanlar yöntemi** maddesinin «Temel kitaplar» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Sonlu elemanlar yöntemi** ile **Mühendislik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Sayısal analiz** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Sayısal analiz** maddesinin «Temeller» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Sayısal analiz** ile **Matematiksel analiz** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Uygulamalı matematik**, **Fourier dönüşümü**, **Sonlu elemanlar yöntemi**, **Sayısal analiz** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Matematik Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Matematik Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Matematik Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Matematik Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Matematik Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Matematik Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Matematik Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
