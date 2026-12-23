[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 İstatistik — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **İstatistik** | Statistics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 10.601.628 |
| 2 | **Normal dağılım** | Normal distribution | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 15.876 |
| 3 | **Serpilme diyagramı** | Scatter plot | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 5.540 |
| 4 | **Histogram** | Histogram | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 90.733 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["İstatistik"])
    B --> K1["İstatistik"]
    K1 -.-> K1_1("Bilim")
    K1 -.-> K1_2("Deney")
    B --> K2["Normal dağılım"]
    K2 -.-> K2_1("Olasılık")
    K2 -.-> K2_2("Ortalama")
    B --> K3["Serpilme diyagramı"]
    B --> K4["Histogram"]
```

---

## 1. İstatistik

![İstatistik](../../assets/lessons/statistics.webp)

İstatistik veya sayım bilimi, belirli bir amaç için veri toplama, tablo ve grafiklerle özetleme, sonuçları yorumlama, sonuçların güven derecelerini açıklama, örneklerden elde edilen sonuçları kitle için genelleme, özellikler arasındaki ilişkiyi araştırma, çeşitli konularda geleceğe ilişkin tahmin yapma, deney düzenleme ve gözlem ilkelerini kapsayan bir bilimdir.

Belirli bir amaç için verilerin toplanması, sınıflandırılması, çözümlenmesi ve sonuçlarının yorumlanması esasına dayanır. Bu çerçevede yapılan işlemlerin tümüne sayımlama denir.

İstatistik doğa bilimlerinden sosyal bilimlere kadar geniş bir alanda uygulanabilmektedir. Aynı zamanda iş dünyası ve hükûmetle ilişkili tüm alanlarda karar almak amacıyla kullanılır. İstatistik yukarıdaki anlamıyla tekildir. Sözcüğün çoğul anlamı, "sistemli bir şekilde toplanan sayısal bilgiler"dir. Örnek olarak nüfus istatistikleri, çevre istatistikleri, spor istatistikleri, millî eğitim istatistikleri verilebilir.

İstatistiği öğrenmedeki amaç, bir araştırmada, elde edilen verilerin hangi istatistiksel yöntemler kullanılarak yorumlanacağını bilmektir.

İstatistiksel yöntemler, toplanmış verilerin özetlenmesi veya açıklanması amacıyla kullanılır. Bu tür bir yaklaşım betimsel istatistik adını alır. Buna ek olarak verilerdeki örtüşmelerin (kalıplar veya örüntüler), gözlemlerdeki rassallığı ve belirsizliği göze alacak şekilde, üzerinde çalışılan anakütle veya süreç hakkında sonuç çıkarma amacıyla modellenmesi, çıkarımsal istatistik adını alır. Hem betimsel istatistik hem de tahminsel istatistik, uygulamalı istatistiğin parçaları olarak sayılabilir.

### 🔎 İstatistiğin tarihçesi

İstatistik kelimesi Modern Latincedeki statisticum collegium (devlet konseyi) ve İtalyancadaki statista (devlet adamı, politikacı) kelimelerinden türemiştir. Kelime ilk olarak Almancada Gottfried Achenwall tarafından devlete ait verilerin sunulduğu Statistik (1749) adlı eserde devlet bilimi anlamında kullanılmıştır. Bu tanımı içeren İngilizce terim ise o dönemde political arithmetic (siyasi aritmetik) olarak geçmekteydi. İstatistik kelimesi veri toplama ve sınıflandırma anlamını ise yaklaşık olarak 19. yüzyılın başlarında kazandı. Terim İngilizceye Sir John Sinclair tarafından aktarıldı.

Statistik adlı eserin temel amacı hükûmet tarafından ve yönetimsel organlar tarafından kullanılacak veriler sunmaktı. Eyaletler ve yerel bölgeler hakkında bilgi toplama işi ulusal ve uluslararası istatistik kurumları tarafından sürdürülmektedir.

### 🔎 Kavramsal Bakış

İstatistiğin bilimsel, endüstriyel veya toplumsal bir probleme uygulanmasında önce üzerinde çalışılan süreç veya anakütle ele alınır. Bu anakütle bir ülkedeki insanların nüfusu, kayadaki kristal miktarı veya belirli bir fabrikanın belirli bir dönemde ürettiği mallar olabilir. Bunun yerine farklı zamanlarda gözlenen bir süreç de olabilir; bu şekilde toplanan veri zaman serisi adını alır.

Pratik nedenlerden ötürü, bütün bir anakütle hakkında veri toplamak yerine genelde anakütleden seçilen bir altküme (örnek veya örneklem) üzerinde çalışılır. Örnek hakkındaki veri deney veya gözlem yoluyla elde edilir. Bundan sonra veri istatistiksel analize tâbi tutulur. Bunun iki amacı vardır: açıklama (betimleme) ve sonuç çıkartma.

**Maddenin ana başlıkları:** İstatistiğin tarihçesi · Kavramsal Bakış · İstatistiksel yöntemler · İstatiksel değerlendirme

**Komşu kavramlar:**

- [Bilim](https://tr.wikipedia.org/wiki/Bilim) — Bilim veya ilim, nedensellik, merak ve amaç besleyen, olguları ve iddiaları deney, gözlem ve düşünce aracılığıyla sistematik bir şekilde inceleyen entelektüel ve uygulamalı disiplinler bütünüdür.
- [Deney](https://tr.wikipedia.org/wiki/Deney) — Bilimsel yönteme göre yapılan bir kuramın testi.
- [Doğa bilimleri](https://tr.wikipedia.org/wiki/Do%C4%9Fa_bilimleri) — Doğa bilimleri veya tabii ilimler, gözlem ve deneylerden elde edilen ampirik kanıtlara dayalı olarak doğal olayların tanımlanması, anlaşılması ve tahmin edilmesiyle ilgilenen bilim dallarından biridir.
- [Sosyal bilimler](https://tr.wikipedia.org/wiki/Sosyal_bilimler) — Sosyal bilimler, toplumsal bilimler veya toplum bilimleri; insanın muhatabı olan her şey ile ilişkisini araştıran, olayları incelerken merkeze insanı ve insanların oluşturduğu toplumu koyan akademik disiplinler…
- [Betimsel istatistik](https://tr.wikipedia.org/wiki/Betimsel_istatistik) — Betimsel istatistik veya betimsel sayımlama istatistik bilim alanında üç temel kısmından biridir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C4%B0statistik) · CC BY-SA 4.0 — Görsel: Д.Ильин: vectorization · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Standard_Normal_Distribution-en.svg)*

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

## 3. Serpilme diyagramı

![Serpilme diyagramı](../../assets/lessons/scatter_plot.webp)

Serpilme diyagramı, bir tür kalite diyagramı.

Serpilme diyagramı, iki farklı değişkenin arasındaki ilişkiyi belirlemek için kullanılır. Aralarındaki ilişkinin sebebi görülemese de, ilgili iki değişkenin arasında direkt olarak bir ilişki bulunup bulunmadığı ve bu ilişkinin ne derece güçlü olduğu görülebilir. Aralarında ilişki bulunan iki değişkenin değerleri diyagramda bir çizgi boyunca uzanacaktır. Karşılık gelen değerler bu çizgiye yaklaştıkça aralarındaki ilişkinin güçlendiği anlaşılır.

Serpilme diyagramı aynı zamanda 7 temel kalite kontrol aracından birisidir.

Serpilme diyagramının kalite açısından önemi şu şekilde belirtilebilir:

"Neden ve etki diyagramı+Serpilme diyagramı=Kalite problemlerinin çözümü".

Buradan anlaşıldığı üzere kaliteyle alakalı bir problem yaşadığımız zaman neden ve etki diyagramı oluşturulur. Bu problemimize hangi kaynakların sebep olduğu detaylı bir şekilde görmemize yardımcı olur. Buna ek olarak bu kaynakların birbirlerini etkileme derecelerini yani birbirleri ile bağlantılarını görmek için serpilme diyagramı çizilir. Böylece kalite probleminin kaynaklarının detaylı bir şekilde tespiti ve analizi yapılmış olur.

### 🔎 Kullanıldığı Zamanlar

İki değişken arasındaki ilişkiyi incelemek için,

Her değişkenin değeri için diğer değişkenin karşılık gelen değerinin bulunduğu durumlarda,

Problemlerin temel sebeplerini araştırmak için,

Balık kılçığı diyagramını kullanırken, bulunan sebeple sonucun gerçekten ilgili olup olmadığı, bu ilginin ne yönde ve ne derecede etkili olduğunun öğrenilmesinde,

İki farklı sonucun aynı sebepten kaynaklanıp kaynaklanmadığının görülmesinde kullanılabilir.

### 🔎 Yorumlanması

Yukarıda gerçekleştirilen adımlardan sonra, ortaya çıkan durum ile ilgili genellikle 6 farklı yorum vardır:

Güçlü pozitif ilişki: İki değişkenin değerleri de aynı anda artar ve noktalar çizginin yakınında kümelenmiştir.

Zayıf pozitif ilişki: İki değişkenin değerleri de aynı anda artar fakat noktalar dağınık haldedir.

Güçlü negatif ilişki: Bir değişkenin değeri artarken diğeri azalır ve noktalar çizginin yakınında kümelenmiştir.

Zayıf negatif ilişki: Bir değişkenin değeri artarken diğeri azalır fakat noktalar dağınık haldedir.

Karmaşık ilişki: Değişkenler arası bir ilişki olduğu görülmekte ama ilişkinin yönü tam olarak tespit edilememektedir.

İlişki yok: İki değişkenin birbiriyle arasında bir ilişki yoktur.

**Maddenin ana başlıkları:** Kullanıldığı Zamanlar · Nasıl Oluşturulur? · Yorumlanması

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Serpilme_diyagram%C4%B1) · CC BY-SA 4.0 — Görsel: DanielPenfield · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Scatter_diagram_for_quality_characteristic_XXX.svg)*

---

## 4. Histogram

![Histogram](../../assets/lessons/histogram.webp)

Histogram, gruplandırılmış bir veri dağılımının sütun grafiğiyle gösterimidir. Diğer bir ifadeyle, tekrarlı sayılardan oluşan verilerin, uygulanan işlemlerden sonra önce tabloya, tablodan yararlanarak grafiğe aktarılması, yani veri gruplarının grafiğinin dikdörtgen sütunlar halinde gösterilmesidir.

İlk olarak Karl Pearson tarafından geliştirilmiştir. Sütunlar belirlenen aralıkların sınıfını belirler. Sütunların yükseklikleri her aralığa kaç değer düştüğünü belirtir. Bölmeler eşit boyutta ve bitişik olmalıdır. Sütunların çok ve dar olması histogramın güvenilirliğini artırır. Eğer sütunların sayısı az ve geniş ise elde edilecek bilgiler ile yanlış varsayımlar yapılması daha olağandır.

Görüntü üzerinde oluşturulan histogramlar ise her piksel seviyesinin görüntüdeki miktarını yani frekansını gösterir. Görüntü koyu tonlarda ise veya açık tonlarda ise bu görüntülerin bilgisi histogram okunarak elde edilebilir.

Görüntüler için çıkarılan histogramlarda görüntüyü iyileştirmek için histogram eşitleme kullanılır. Histogramda bulunan frekans ile yapılan doğrusal olmayan bir eşitleme işlemidir. Görüntü yüksek değerli bir frekansa sahipse piksel seviyesi geniş bir piksel alanına yayılır. Görüntü düşük bir frekansa sahipse dar bir piksel alanına yayılarak histogram oluşturulur. Görüntünün histogramı bulunarak; kümülatif histogram bulunur. Değerler normalize edilip eski değerler ile birlikte elde edilen değerler birbirine karşılık düşürülür. Yeni histogram grafiği elde edilir.

Matematiksel anlamda, histogram, ayrık kategorilerin her birine düşen verilerin sayısını veren bir fonksiyondur. Histogram grafiği, histogramı temsil etmenin sadece bir yoludur. Bu fonksiyonun tanımı aşağıdaki gibidir:

### 🔎 Açıklama

İlk olarak Karl Pearson tarafından geliştirilmiştir. Sütunlar belirlenen aralıkların sınıfını belirler. Sütunların yükseklikleri her aralığa kaç değer düştüğünü belirtir. Bölmeler eşit boyutta ve bitişik olmalıdır. Sütunların çok ve dar olması histogramın güvenilirliğini artırır. Eğer sütunların sayısı az ve geniş ise elde edilecek bilgiler ile yanlış varsayımlar yapılması daha olağandır.

Görüntü üzerinde oluşturulan histogramlar ise her piksel seviyesinin görüntüdeki miktarını yani frekansını gösterir. Görüntü koyu tonlarda ise veya açık tonlarda ise bu görüntülerin bilgisi histogram okunarak elde edilebilir.

### 🔎 Histogram Eşitleme

Görüntüler için çıkarılan histogramlarda görüntüyü iyileştirmek için histogram eşitleme kullanılır. Histogramda bulunan frekans ile yapılan doğrusal olmayan bir eşitleme işlemidir. Görüntü yüksek değerli bir frekansa sahipse piksel seviyesi geniş bir piksel alanına yayılır. Görüntü düşük bir frekansa sahipse dar bir piksel alanına yayılarak histogram oluşturulur. Görüntünün histogramı bulunarak; kümülatif histogram bulunur. Değerler normalize edilip eski değerler ile birlikte elde edilen değerler birbirine karşılık düşürülür. Yeni histogram grafiği elde edilir.

**Maddenin ana başlıkları:** Açıklama · Histogram Eşitleme · Matematiksel Tanım

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Histogram) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · CC BY 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Black_cherry_tree_histogram.svg)*

---

## 📝 Çalışma Soruları

1. **İstatistik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **İstatistik** maddesinin «İstatistiğin tarihçesi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **İstatistik** ile **Bilim** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Normal dağılım** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Normal dağılım** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Normal dağılım** ile **Olasılık** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Serpilme diyagramı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Serpilme diyagramı** maddesinin «Kullanıldığı Zamanlar» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Histogram** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Histogram** maddesinin «Açıklama» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **İstatistik**, **Normal dağılım**, **Serpilme diyagramı**, **Histogram** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — İstatistik Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — İstatistik: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — İstatistik: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İstatistik: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — İstatistik: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — İstatistik: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — İstatistik: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
