[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Biyoistatistik — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Biyoistatistik** | Biostatistics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 44.980 |
| 2 | **Normal dağılım** | Normal distribution | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 15.876 |
| 3 | **Kaplan–Meier estimator** | Kaplan–Meier estimator | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 1.224 |
| 4 | **Klinik çalışma** | Clinical trial | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 991.490 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Biyoistatistik"])
    B --> K1["Biyoistatistik"]
    K1 -.-> K1_1("Varsayım")
    K1 -.-> K1_2("Tıp")
    B --> K2["Normal dağılım"]
    K2 -.-> K2_1("Olasılık")
    K2 -.-> K2_2("Ortalama")
    B --> K3["Kaplan–Meier estimator"]
    K3 -.-> K3_1("Estimator")
    K3 -.-> K3_2("Statistic")
    B --> K4["Klinik çalışma"]
    K4 -.-> K4_1("Tedavi")
    K4 -.-> K4_2("Tıbbi cihaz")
```

---

## 1. Biyoistatistik

![Biyoistatistik](../../assets/lessons/biostatistics.webp)

Biyoistatistik, biyolojik araştırmalarda nedensellik varsayımlarının geçerliliğini, araştırma yöntembilimi ilkeleri çerçevesinde ve istatistik biliminin olanaklarından yararlanarak değerlendirmeyi sağlayan bilim dalı.

Biyolojik bilimlerle ilgili araştırmalarda öngörülen varsayımın geçerliliğinin bilimsel kabulü için "gerçeklemenin (doğruluğu kanıtlama işleminin)" biyoistatistik yaklaşımlar ve değerlendirmelerle yapılmış olması gerekir. Tıp bilimlerinde böylesi bir "kabul" için araştırmanın "hata payının" en fazla %5 (p &lt; 0.05) olması gerekmektedir.

**Komşu kavramlar:**

- [Varsayım](https://tr.wikipedia.org/wiki/Varsay%C4%B1m) — Hipotez ya da varsayım, bilimsel yöntemde olaylar arasında ilişkiler kurmak ve olayları bir nedene bağlamak üzere tasarlanan ve geçerli sayılan bir önermedir.
- [Tıp](https://tr.wikipedia.org/wiki/T%C4%B1p) — Tıp, bir hastaya bakma, teşhis, prognoz, önleme, tedavi, yaralanma veya hastalıklarının palyasyonunu yönetme ve sağlığını geliştirme bilimi ve uygulamasıdır.
- [Hata payı](https://tr.wikipedia.org/wiki/Hata_pay%C4%B1) — Hata marjı ya da hata payı bir anketin sonuçlarındaki rastgele örnekleme hatası miktarını ifade eden bir istatistiktir.
- [İstatistik](https://tr.wikipedia.org/wiki/%C4%B0statistik) — İstatistik veya sayım bilimi, belirli bir amaç için veri toplama, tablo ve grafiklerle özetleme, sonuçları yorumlama, sonuçların güven derecelerini açıklama, örneklerden elde edilen sonuçları kitle için genelleme,…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Biyoistatistik) · CC BY-SA 4.0 — Görsel: Eyoungstrom · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Arlene_substance_use_nomogram_example.png)*

---

## 2. Normal dağılım

![Normal dağılım](../../assets/lessons/normal_distribution.webp)

Normal dağılım, aynı zamanda Gauss dağılımı veya Gauss tipi dağılım olarak isimlendirilen, birçok alanda pratik uygulaması olan, çok önemli bir sürekli olasılık dağılım ailesidir.

Bu dağılım ailesinin her bir üyesi sadece iki parametreyle tam olarak tanımlanabilir: Bunlar konum gösteren ortalama (μ, aritmetik ortalama) ve ölçek gösteren varyans (σ2, "yayılım")dır.

Standart normal dağılım, ortalama değeri 0 ve varyans değeri 1 olan normal dağılım ailesinin tek bir elemanıdır. Carl Friedrich Gauss bu dağılımlar grubu ile, astronomik verileri analiz etmekte iken, ilgilenmiş ve bu dağılım için olasılık yoğunluk fonksiyonunu ilk defa tanımlamıştır. Bu olasılık fonksiyonunun grafiği, bir çana benzediği için çoğu kez çan eğrisi olarak da anılmaktadır.

Doğa ve davranış bilimleri içinde bulunan birçok fenomenin niceliksel modeli yapılmasında normal dağılımın kullanılmasına neden merkezsel limit teoreminin uygulanmasından doğmaktadır. Birçok psikolojik ölçümler ve fiziksel fenomen normal dağılım kullanılarak çok iyi yaklaşık olarak açıklanmaktadır. Bu fenomenlerin altında yatan mekanizmalar çoğu zaman bilinmemekte fakat normal dağılım modelinin açıklamada uygulanmaktadır. Bunun pratik yaklaşımın teorik olarak savunması ise her bir reel gözlemin oluşması için geri planda çok sayıda birbirinden bağımsız etkilerin ayrı ayrı toplam olarak katkıda bulundukları varsayımıdır.

Normal dağılım istatistik biliminin birçok alanında kullanılmaktadır. Örneğin örneklem ortalaması için örnek dağılımı, örneğin kaynağı olan anakütle için dağılımın normal olmadığı gayet açık olsa bile, yaklaşık olarak normal dağılım göstermektedir.

### 🔎 Tarihçe

İstatistik ve olasılığın önemli dağılımlarından biri olan normal dağılım, ilk olarak 1733'te Abraham de Moivre tarafından yayınlanan bir yazıda ilk ortaya çıkartılmıştır ve 1738'de yayınlanan The Doctrine of Chances (Şanslar Doktrini) adlı kitabının ikinci baskısında p değişmemek koşuluyla n değerinin artısıyla binom dağılımının limit şekli yaklaşım olarak gösterilmiştir. De Moivre'in bu sonucu Laplace tarafından 1812'de bastırılan Analytical Theory of Probabilities (Olasılıklar İçin Analitik Teori) geliştirilmiştir ve bu sonuç şimdi de Moivre-Laplace teoremi olarak isimlendirilmektedir.

Laplace normal dağılımı incelemekte olduğu deneylemelerde hataların analizi konusunda uygulamıştır. 1805'te Legendre çok önemli olan en küçük kareler yöntemini ortaya atmıştır.

### 🔎 Karakteristikler

Bir olasılık dağılımını çeşitli şekilde matematiksel ifadelerle karakterize etmek mümkündür. Bunlar arasında göze en iyi hitap edeni olasılık yoğunluk fonksiyonu ile olur. Dağılımın özellikleri ayrıca birikimli dağılım fonksiyonu,momentler, kümülantlar, karakteristik fonksiyon, moment üreten fonksiyon, kümülant üreten fonksiyon ve Maxwell'in teoremi vasıtasıyla da belirtilebilir. Bu kavramların ayrıntıları için olasılık dağılımları maddesine bakınız.

Matematiksel notasyon kullanılması ile, X rassal değeri için ortalama değeri μ ve varyansı σ² ≥ 0, olan bir normal dağılımın bulunduğu şöyle ifade edilir:

Normal dağılım için fazla kullanılmayan bir değişik parametreleme şekli de bulunmaktadır. Bu (bir üssü varyans yani 1/ σ²), değerine eşit olan kesinlik parametresi τ kullanılarak yapılır.

**Maddenin ana başlıkları:** Tarihçe · Karakteristikler · Özellikleri · İlişkili dağılımlar · Betimsel ve çıkarımsal istatistikler

**Komşu kavramlar:**

- [Olasılık](https://tr.wikipedia.org/wiki/Olas%C4%B1l%C4%B1k) — Olasılık ya da ihtimaliyet, bir şeyin olmasının veya olmamasının matematiksel değeri veya olabilirlik yüzdesi, değeridir.
- [Ortalama](https://tr.wikipedia.org/wiki/Ortalama) — Ortalama veya merkezsel konum ölçüleri, istatistik bilim dalında ve veri analizinde kullanılan bir veri dizisinin orta konumunu, tek bir sayı ile ifade eden betimsel istatistik ölçüsüdür.
- [Aritmetik ortalama](https://tr.wikipedia.org/wiki/Aritmetik_ortalama) — Aritmetik ortalama, bir sayı dizisindeki elemanların toplamının eleman sayısına bölünmesi ile elde edilir.
- [Varyans](https://tr.wikipedia.org/wiki/Varyans) — Olasılık kuramı ve istatistik bilim dallarında varyans bir rassal değişken, bir olasılık dağılımı veya örneklem için istatistiksel yayılımın, mümkün bütün değerlerin beklenen değer veya ortalamadan uzaklıklarının…
- [Standart normal dağılım](https://tr.wikipedia.org/wiki/Standart_normal_da%C4%9F%C4%B1l%C4%B1m) — Normal dağılım kullanılarak bazı olasılık değerlerini hesaplamak zor ve zahmetli olabilir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Normal_da%C4%9F%C4%B1l%C4%B1m) · CC BY-SA 4.0 — Görsel: Inductiveload · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Normal_Distribution_PDF.svg)*

---

## 3. Kaplan–Meier estimator

![Kaplan–Meier estimator](../../assets/lessons/kaplanmeier_estimator.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

The Kaplan–Meier estimator, also known as the product limit estimator, is a non-parametric statistic used to estimate the survival function from lifetime data. In medical research, it is often used to measure the fraction of patients living for a certain amount of time after treatment. In other fields, Kaplan–Meier estimators may be used to measure the length of time people remain unemployed after a job loss, the time-to-failure of machine parts, or how long fleshy fruits remain on plants before they are removed by frugivores. The estimator is named after Edward L. Kaplan and Paul Meier, who each submitted similar manuscripts to the Journal of the American Statistical Association. The journal editor, John Tukey, convinced them to combine their work into one paper, which has been cited more than 34,000 times since its publication in 1958.

The estimator of the survival function S(t) (the probability that life is longer than t) is given by:

with ti a time when at least one event happened, di the number of events (e.g., deaths) that happened at time ti, and ni the individuals known to have survived (have not yet had an event or been censored) up to time ti.

### 🔎 Basic concepts

A plot of the Kaplan–Meier estimator is a series of declining horizontal steps which, with a large enough sample size, approaches the true survival function for that population. The value of the survival function between successive distinct sampled observations ("clicks") is assumed to be constant.

An important advantage of the Kaplan–Meier curve is that the method can take into account some types of censored data, particularly right-censoring, which occurs if a patient withdraws from a study, is lost to follow-up, or is alive without event occurrence at last follow-up. On the plot, small vertical tick-marks state individual patients whose survival times have been right-censored. When no truncation or censoring occurs, the Kaplan–Meier curve is the complement of the empirical distribution function.

### 🔎 Problem definition

Let τ≥0 be a random variable as the time that passes between the start of the possible exposure period, t0, and the time that the event of interest takes place, t1. As indicated above, the goal is to estimate the survival function S underlying τ. Recall that this function is defined as

S(t)=Prob⁡(τ>t), where t=0,1,… is the time.

Let τ1,…,τn≥0 be independent, identically distributed random variables, whose common distribution is that of τ: τj is the random time when some event j happened. The data available for estimating S is not (τj)j=1,…,n, but the list of pairs ((τ~j,cj))j=1,…,n where for j∈[n]:={1,2,…,n}, cj≥0 is a fixed, deterministic integer, the censoring time of event j and τ~j=min⁡(τj,cj). In particular, the information available about the timing of event j is whether the event happened before the fixed time cj and if so, then the actual time of the event is also available.

**Maddenin ana başlıkları:** Basic concepts · Problem definition · Derivation of the Kaplan–Meier estimator · Benefits and limitations · Statistical considerations · Software

**Komşu kavramlar:**

- [Estimator](https://en.wikipedia.org/wiki/Estimator) — In statistics, an estimator is a rule for calculating an estimate of a given quantity based on observed data: thus the rule (the estimator), the quantity of interest (the estimand) and its result (the estimate) are…
- [Statistic](https://en.wikipedia.org/wiki/Statistic) — A statistic is any quantity computed from values in a sample which is considered for a statistical purpose.
- [Survival function](https://en.wikipedia.org/wiki/Survival_function) — The survival function is a function that gives the probability that a patient, device, or other object of interest will survive past a certain time.
- [Frugivore](https://en.wikipedia.org/wiki/Frugivore) — A frugivore ( FROO-jih-vor) is an animal that thrives mostly on fruits.
- [Edward L. Kaplan](https://en.wikipedia.org/wiki/Edward_L._Kaplan) — Edward Lynn Kaplan (May 11, 1920 – September 26, 2006) was a mathematician most famous for the Kaplan–Meier estimator, developed together with Paul Meier.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Kaplan%E2%80%93Meier_estimator) · CC BY-SA 4.0 — Görsel: Bpmcneilly · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kaplan-Meier_Plot.svg)*

---

## 4. Klinik çalışma

![Klinik çalışma](../../assets/lessons/clinical_trial.webp)

Klinik çalışmalar veya klinik deneyler, yeni tedaviler (yeni aşılar, ilaçlar, diyet seçenekleri, besin takviyeleri ve tıbbi cihazlar gibi) ve daha fazla çalışma ve karşılaştırma gerektiren bilinen müdahaleler dahil olmak üzere biyomedikal veya davranışsal müdahaleler hakkında belirli soruları yanıtlamak için tasarlanmış insan katılımcılar üzerinde ileriye dönük biyomedikal veya davranışsal araştırma çalışmalarıdır. Klinik çalışmalar dozaj, güvenlik ve etkinlik hakkında veri üretir. Bunlar ancak tedavinin onaylanmasının istendiği ülkede sağlık otoritesi/etik komitesi onayı alındıktan sonra yürütülür. Bu makamlar çalışmanın risk/yarar oranını incelemekten sorumludur; onayları tedavinin 'güvenli' veya etkili olduğu anlamına gelmez, sadece çalışmanın yapılabileceği anlamına gelir.

Ürün türüne ve geliştirme aşamasına bağlı olarak, araştırmacılar başlangıçta gönüllüleri veya hastaları küçük pilot çalışmalara kaydeder ve daha sonra aşamalı olarak daha büyük ölçekli karşılaştırmalı çalışmalar yürütürler. Klinik çalışmalar boyut ve maliyet açısından farklılık gösterebilir ve tek bir ülkede veya birden fazla ülkede tek bir araştırma merkezini veya birden fazla merkezi içerebilir. Klinik çalışma tasarımı, sonuçların bilimsel geçerliliğini ve tekrarlanabilirliğini sağlamayı amaçlar.

Klinik çalışmaların maliyetleri onaylanan ilaç başına milyarlarca dolar arasında değişebilir ve tamamlanması 11-14 yıl sürer. Destekleyici bir kamu kuruluşu veya bir ilaç, biyoteknoloji veya tıbbi cihaz şirketi olabilir. İzleme ve laboratuvar çalışmaları gibi deneme için gerekli bazı işlevler, sözleşmeli araştırma kuruluşu veya merkezi bir laboratuvar gibi dış kaynaklı bir ortak tarafından yönetilebilir.

### 🔎 Genel bakış

Bazı klinik çalışmalar, önceden herhangi bir tıbbi durumu olmayan sağlıklı denekleri kapsar. Diğer klinik çalışmalar, deneysel bir tedaviyi denemek isteyen belirli sağlık sorunları olan kişilerle ilgilidir. Pilot deneyler, takip edecek klinik çalışmanın tasarımı için fikir edinmek amacıyla yürütülür.

Tıbbi tedavileri test etmenin iki amacı vardır: yeterince iyi çalışıp çalışmadıklarını öğrenmek, buna "etkinlik" veya "etkililik" denir; ve yeterince güvenli olup olmadıklarını öğrenmek, buna "güvenlik" denir. Her ikisi de mutlak bir kriter değildir; hem güvenlik hem de etkinlik, tedavinin nasıl kullanılacağı, başka hangi tedavilerin mevcut olduğu ve hastalığın veya durumun ciddiyetine göre değerlendirilir.

### 🔎 Tarihçe

Erken dönem tıbbi deneyler sıklıkla yapılmasına rağmen, müdahalenin etkinliğinin gösterilmesi için doğru bir karşılaştırma sağlayacak bir kontrol grubunun kullanılması genellikle eksikti. Örneğin, çiçek hastalığını önlemek için inokülasyonun (o zamanlar variolasyon olarak adlandırılıyordu) başlatılması için kampanya yürüten Mary Wortley Montagu, ölüm cezasına çarptırılmış yedi mahkûmun hayatları karşılığında variolasyona tabi tutulmasını ayarladı. Hayatta kalmalarına ve çiçek hastalığına yakalanmamalarına rağmen, bu sonucun inokülasyondan mı yoksa başka bir faktörden mi kaynaklandığını değerlendirecek bir kontrol grubu yoktu. Edward Jenner tarafından çiçek aşısı üzerinde yapılan benzer deneyler de kavramsal olarak aynı derecede kusurluydu.

**Maddenin ana başlıkları:** Genel bakış · Tarihçe · Türler · Çalışma tasarımı · Yönetim · Analiz · Etik konular · Güvenlik

**Komşu kavramlar:**

- [Tedavi](https://tr.wikipedia.org/wiki/Tedavi) — Tedavi (Sağaltım). Sağlığı bozulmuş olan bireyi sağlıklı duruma kavuşturma amacıyla yapılan tıbbi işlemler bütünüdür.
- [Tıbbi cihaz](https://tr.wikipedia.org/wiki/T%C4%B1bbi_cihaz) — Tıbbi cihaz, üreticisi tarafından özellikle teşhis veya terapötik amaçlı kullanılmak üzere tasarlanan ve doğru uygulanması için gerekli olan tıbbi yazılım da dahil olmak üzere, tek başına veya kombinasyon halinde…
- [Klinik çalışma tasarımı](https://tr.wikipedia.org/wiki/Klinik_%C3%A7al%C4%B1%C5%9Fma_tasar%C4%B1m%C4%B1) — Klinik çalışma tasarımı, insan üzerinde tıbbi, klinik ve diğer araştırma türlerinde (örneğin epidemiyolojik) gözlemsel çalışmaların yanı sıra deneme ve deneylerin biçimlendirilmesidir.
- [Biyoteknoloji](https://tr.wikipedia.org/wiki/Biyoteknoloji) — Biyoteknoloji; hücre ve doku biyolojisi kültürü, moleküler biyoloji, mikrobiyoloji, genetik, fizyoloji ve biyokimya gibi doğa bilimlerinin yanı sıra makine mühendisliği, elektrik-elektronik mühendisliği ve bilgisayar…
- [İlaç endüstrisi](https://tr.wikipedia.org/wiki/%C4%B0la%C3%A7_end%C3%BCstrisi) — İlaç endüstrisi, hastalıkları iyileştirmek, önlemek veya semptomları hafifletmek amacıyla hastalara uygulanacak ilaç olarak kullanılmak üzere farmasötik ilaçları keşfeden, geliştiren, üreten ve pazarlayan bir tıp…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Klinik_%C3%A7al%C4%B1%C5%9Fma) · CC BY-SA 4.0 — Görsel: NIAID · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Clinical_Trial_Participant_Receives_Injection_(34033294061).jpg)*

---

## 📝 Çalışma Soruları

1. **Biyoistatistik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Biyoistatistik** ile **Varsayım** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Normal dağılım** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Normal dağılım** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Normal dağılım** ile **Olasılık** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Kaplan–Meier estimator** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Kaplan–Meier estimator** maddesinin «Basic concepts» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Kaplan–Meier estimator** ile **Estimator** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Klinik çalışma** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Klinik çalışma** maddesinin «Genel bakış» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Klinik çalışma** ile **Tedavi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Biyoistatistik**, **Normal dağılım**, **Kaplan–Meier estimator**, **Klinik çalışma** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Biyoistatistik Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Biyoistatistik: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Biyoistatistik: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Biyoistatistik: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Biyoistatistik: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Biyoistatistik: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Biyoistatistik: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
