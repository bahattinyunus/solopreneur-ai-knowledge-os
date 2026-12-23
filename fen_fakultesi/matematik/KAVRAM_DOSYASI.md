[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Matematik — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Matematik** | Mathematics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 37.753.713 |
| 2 | **Mandelbrot kümesi** | Mandelbrot set | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 3.932 |
| 3 | **Pisagor teoremi** | Pythagorean theorem | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 8.773 |
| 4 | **Öklid'in Elementleri** | Euclid's Elements | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Matematik"])
    B --> K1["Matematik"]
    K1 -.-> K1_1("Yunanca")
    K1 -.-> K1_2("Sayı")
    B --> K2["Mandelbrot kümesi"]
    K2 -.-> K2_1("Benoit Mandelbrot")
    K2 -.-> K2_2("Polinom")
    B --> K3["Pisagor teoremi"]
    K3 -.-> K3_1("Pisagor")
    K3 -.-> K3_2("Teorem")
    B --> K4["Öklid'in Elementleri"]
    K4 -.-> K4_1("Öklid")
    K4 -.-> K4_2("Yunanca")
```

---

## 1. Matematik

![Matematik](../../assets/lessons/mathematics.webp)

Matematik (Yunanca μάθημα máthēma, "bilgi, çalışma, öğrenme"); sayılar, felsefe, uzay ve fizik gibi konularla ilgilenir. Matematikçiler ve filozoflar arasında matematiğin kesin kapsamı ve tanımı konusunda görüş ayrılığı vardır.

Matematikçiler örüntüleri araştırır ve bunları yeni konjektürler formüle etmekte kullanırlar. Bu konjektürlerin doğruluğunu veya yanlışlığını matematiksel ispat yoluyla çözmeye çalışırlar. Matematiksel yapılar gerçek fenomenleri iyi modelize ettiklerinde matematiksel düşünce doğa hakkında tahmin yürütmemizi ve onun iç yüzünü anlamamızı sağlayabilir. Matematik soyutlama ve mantığı kullanarak ve sistemli çalışmayla fiziksel objelerin şekillerini ve hareketlerini saymayı, hesaplamayı ve ölçmeyi mümkün kılar ve böylece gelişir. Pratik matematik yazılı kayıtlardan beri insan etkinliği olagelmiştir. Matematiksel problemlerinin çözümü için gerekli araştırma yüzyıllarca süren bir çaba gerektirebilmektedir.

İlk titiz kayıtlara Yunan matematiğinde rastlanır. (Özellikle Öklid'in Elementler kitabında) Giuseppe Peano (1858-1932), David Hilbert (1862-1943) ve diğerlerinin geç 19 yüzyılda belitsel sistemler üzerine kurdukları çalışmalarından beri matematiksel araştırmada doğruyu kurmanın geleneği değişti. (Artık uygun olarak seçilen aksiyom ve tanımlardan titiz bir şekilde tümdengelim yapılmaktadır.) Matematik Rönesans'a kadar görece yavaş gelişti. Sonra matematikteki yenilikler diğer yeni bilimsel keșiflerle etkileșerek matematiksel keșiflerde günümüzde hâlâ devam eden hızlı bir artış sağladı.

### 🔎 Kökeni

Matematik kelimesi, köken olarak Antik Yunanca'daki μάθημα (máthema) kelimesinden türetilmiştir. Bu kelime, "öğrenme", "bilme", "bilgi" veya "öğretim" anlamlarına gelir. Yunanca μαθηματικός (mathematikós) kelimesi ise "öğrenmeye yatkın" veya "öğrenmekten hoşlanan" anlamında kullanılmıştır. Matematik terimi, Latincede mathematica, Fransızcada ise mathématique formunda yer almış ve Türkçeye Fransızca üzerinden geçmiştir.

Osmanlı döneminde, matematik terimi yerine genellikle Arapça kökenli riyaziye kelimesi kullanılmıştır. Riyaziye, hesaplama ve matematik anlamlarına gelir. Modern Türkçede matematik, öğrenme, bilim ve bilgiyle ilişkilendirilen bu tarihsel kökenlerin bir devamı olarak kullanılmaktadır.

### 🔎 Matematik eğitimi

Matematik, hem bilimsel alanlarda hem de günlük yaşamda sıkça karşılaşılan bir disiplindir. Temelleri mantığa dayanan bu alan, bireylere zihinsel gelişim sağlarken rasyonel düşünme becerisi kazandırır. Matematik eğitimi, bireylere sistemli, mantıklı ve tutarlı bir düşünce yapısı kazandırmanın yanı sıra özgür ve ön yargısız bir düşünce ortamı yaratır.

Matematik dersleri, ilköğretimden yükseköğretime kadar tüm eğitim seviyelerinde yer alır. İlköğretim düzeyinde matematik, temel kavramların anlaşılması ve ortaöğretime hazırlık amacı taşırken; ortaöğretim düzeyinde ise yükseköğretim ve ileri düzey akademik çalışmalara temel oluşturur. Bu süreç, bireylerin problem çözme, analitik düşünme ve düzenli çalışma becerilerini geliştirmelerine olanak tanır.

**Maddenin ana başlıkları:** Kökeni · Matematik eğitimi · Matematiğin alanları · Matematiğin konuları · Matematik yazılımları

**Komşu kavramlar:**

- [Yunanca](https://tr.wikipedia.org/wiki/Yunanca) — Yunanca (ελληνικά elliniká veya ελληνική γλώσσα ellinikí glóssa Yunanca, dünyada çoğunluğu Yunanistan'da olmakla beraber Avustralya, Almanya ve Amerika Birleşik Devletleri'nde yaşayan yaklaşık 13 milyon kişinin…
- [Sayı](https://tr.wikipedia.org/wiki/Say%C4%B1) — Sayı, sayma, ölçme ve etiketleme için kullanılan bir matematiksel nesnedir.
- [Felsefe](https://tr.wikipedia.org/wiki/Felsefe) — Felsefe veya düşünbilim; varlık, bilgi, değerler, gerçek, doğruluk, zihin ve dil gibi konularla ilgili soyut, genel ve temel problemlere ilişkin yapılan sistematik çalışmalardır.
- [Fizik](https://tr.wikipedia.org/wiki/Fizik) — Fizik; maddeyi, maddenin uzayzaman içinde hareketini, enerji ve kuvvetleri inceleyen doğa bilimi.
- [Matematikçi](https://tr.wikipedia.org/wiki/Matematik%C3%A7i) — Bir matematikçi, genellikle matematik problemlerini çözmek için çalışmalarında kapsamlı bir matematik bilgisini kullanan kişidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Matematik) · CC BY-SA 4.0 — Görsel: Attributed to Meliacin Master · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Woman_teaching_geometry.jpg)*

---

## 2. Mandelbrot kümesi

![Mandelbrot kümesi](../../assets/lessons/mandelbrot_set.webp)

Mandelbrot kümesi, Benoit Mandelbrot'un ikinci derece kompleks değişkenli polinomların dinamiklerini açıklamak için geliştirdiği ve incelediği kümedir. Mandelbrot kümesi, karmaşık düzlemin bir fraktal altkümesidir.

Yazı boyunca fc:ℂ→ℂ ile f(z)=z2+c polinomunu göstereceğiz. z=0 sayısının fc altındaki değeri fc(0)=c dir. Benzer şekilde z=c sayısının fc altındaki değeri fc(c)=c2+c dir. fc fonksiyonunun bir önceki aşamada elde edilen sayıya, yani c2+c ye uygulanması yeni bir sayı, yani (c2+c)2+c yi, üretecektir. Bu işlemi yapmaya devam edersek,

karmaşık sayı dizisini elde ederiz. Bu dizinin limit değerinin sonlu bir sayı olup olmaması c değerine bağlıdır. Bunun nedeni fc tipindeki ikinci derece polinomların yinelemeli uygulamalarının yarıçapı 2 den büyük her karmaşık çemberi sonsuza götürmesindendir.

Dizinin, sonlu bir sayıya yakınsadığı c değerlerinin kümesine Mandelbrot Kümesi denir. Başka bir ifadeyle, Mandelbrot kümesi öyle bir kümedir ki c sayısı bu kümeden seçildiğinde yukarıdaki dizi sonlu bir sayıya yakınsar.

Mandelbrot kümesi tıkızdır. Yarıçapı 2 olan dairenin kapalı altkümesidir.

Mandelbrot kümesinin gerçel sayı kümesi ile kesişimi [-2,0.25] dir.

Mandelbrot kümesinin alanı yaklaşık olarak 1.50659177 ± 0.00000008.

Mandelbrot kümesinin lokal bağlantılı olup olmadığı bilinmemektedir.

Mandelbrot kümesinin topolojik sınırının Hausdorff boyutu 2 dir. Lebesgue ölçümü bilinmemektedir.

Mandelbrot kümesi, ikinci derece polinomlarının dinamikleri için bir parametre uzayıdır. Başka bir ifadeyle, keyfi seçilmiş ikinci derece her p polinomu için, Mandelbrot kümesinde öyle bir c sayısı bulmak mümkündür ki, fc ile p nin asimptotik dinamikleri topolojik olarak aynıdır.

### 🔎 Tanım

Yazı boyunca fc:ℂ→ℂ ile f(z)=z2+c polinomunu göstereceğiz. z=0 sayısının fc altındaki değeri fc(0)=c dir. Benzer şekilde z=c sayısının fc altındaki değeri fc(c)=c2+c dir. fc fonksiyonunun bir önceki aşamada elde edilen sayıya, yani c2+c ye uygulanması yeni bir sayı, yani (c2+c)2+c yi, üretecektir. Bu işlemi yapmaya devam edersek,

karmaşık sayı dizisini elde ederiz. Bu dizinin limit değerinin sonlu bir sayı olup olmaması c değerine bağlıdır. Bunun nedeni fc tipindeki ikinci derece polinomların yinelemeli uygulamalarının yarıçapı 2 den büyük her karmaşık çemberi sonsuza götürmesindendir.

Dizinin, sonlu bir sayıya yakınsadığı c değerlerinin kümesine Mandelbrot Kümesi denir. Başka bir ifadeyle, Mandelbrot kümesi öyle bir kümedir ki c sayısı bu kümeden seçildiğinde yukarıdaki dizi sonlu bir sayıya yakınsar.

### 🔎 Temel özellikler

Mandelbrot kümesi tıkızdır. Yarıçapı 2 olan dairenin kapalı altkümesidir.

Mandelbrot kümesinin gerçel sayı kümesi ile kesişimi [-2,0.25] dir.

Mandelbrot kümesinin alanı yaklaşık olarak 1.50659177 ± 0.00000008.

Mandelbrot kümesinin lokal bağlantılı olup olmadığı bilinmemektedir.

Mandelbrot kümesinin topolojik sınırının Hausdorff boyutu 2 dir. Lebesgue ölçümü bilinmemektedir.

Mandelbrot kümesi, ikinci derece polinomlarının dinamikleri için bir parametre uzayıdır. Başka bir ifadeyle, keyfi seçilmiş ikinci derece her p polinomu için, Mandelbrot kümesinde öyle bir c sayısı bulmak mümkündür ki, fc ile p nin asimptotik dinamikleri topolojik olarak aynıdır.

Mandelbrot kümesi bir fraktaldır fakat tamamen kendine benzer değildir. Misiurewicz noktalarında lokal olarak kendine benzerdir.

**Maddenin ana başlıkları:** Tanım · Temel özellikler · Sanat ve Mandelbrot Seti

**Komşu kavramlar:**

- [Benoit Mandelbrot](https://tr.wikipedia.org/wiki/Benoit_Mandelbrot) — Benoit B. Mandelbrot (20 Kasım 1924, Varşova - 14 Ekim 2010, Cambridge, Massachusetts), Polonya doğumlu Fransız ve Amerikalı bilim insanı ve matematikçi.
- [Polinom](https://tr.wikipedia.org/wiki/Polinom) — Matematikte, bir polinom belirli sayıda bağımsız değişken ve sabit sayıdan oluşan bir ifadedir.
- [Fraktal](https://tr.wikipedia.org/wiki/Fraktal) — Fraktal; matematikte, çoğunlukla kendine benzeme veya oransal kırılma özelliği gösteren karmaşık geometrik şekillerin ortak adıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Mandelbrot_k%C3%BCmesi) · CC BY-SA 4.0 — Görsel: Created by Wolfgang Beyer with the program Ultra Fractal 3. · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mandel_zoom_00_mandelbrot_set.jpg)*

---

## 3. Pisagor teoremi

![Pisagor teoremi](../../assets/lessons/pythagorean_theorem.webp)

Pisagor teoremi (Yunanca: Πυθαγόρειο θεώρημα) veya Pisagor bağıntısı, Öklid geometrisinde üçgenin kenarları arasındaki temel ilişkiyi kuran ilk teoremlerden biridir. Teoreme gerçek hayattan örnek olarak telli çalgılar gösterilebilir; 'telin uzunluğu arttıkça titreşim artar' prensibine dayanır. Pisagor'un denklemi olarak da isimlendirilen bu teorem, a, b ve c kenarlarının arasındaki ilişkiyi şu şekilde açıklar:

burada c hipotenüsün uzunluğunu, a ve b üçgenin diğer iki tarafının uzunluklarını temsil eder. Tarihî anlamda çok tartışılan teorem, adını eski Yunan filozof ve matematikçi Pythagoras'dan ‪(Πυθαγόρας, MÖ 570 – MÖ 495) almıştır.

Bu teorem, birçok matematiksel teoremin ispatlanmasını sağlamıştır. Binlerce yıl öncesine dayanan geometrik ispatlar ve cebirsel ispatlar da dahil olmak üzere bu, çok çeşitlidir. Bu teorem, yüksek boyutlu uzaylardan, Öklid olmayan uzaylara, doğru üçgen olmayan nesnelere ve aslında hiç üçgen olmayan nesnelere, n boyutlu katılara çeşitli şekillerle entegre edilip genelleştirilebilir. Pisagor teoremi, matematiksel soyutlamanın, mistik ya da entelektüel gücün sembolü olarak matematiğin ilgisini çekmiştir; edebiyat, sinema, müzikal, şarkı ve çizgi filmlerde de popüler olmuştur.

### 🔎 Yeniden düzenleme ispatı

Şekilde gösterilen iki büyük karenin her biri dört özdeş üçgen içerir ve iki büyük kare arasındaki tek fark, üçgenlerin farklı şekilde konumlandırılmasıdır. Bu nedenle, iki büyük karenin her birinin içindeki beyaz boşluk eşit alana sahip olmalıdır. Beyaz boşluğun alanını eşitlemek Pisagor teoremini verir, Q.E.D.

Heath, Öklid'in Elementler'i'ndeki Önerme I.47 üzerine yaptığı yorumda bu kanıtı verir ve Bretschneider ve Hankel'in, Pisagor'un bu ispatı biliyor olabileceğine dair önerilerinden bahseder.

### 🔎 Teoremin diğer biçimleri

Eğer c hipotenüs uzunluğunu, a ve b diğer iki tarafın uzunluğunu gösteriyorsa Pisagor teoremi, cebirsel olarak şöyle ifade edilir:

Hem a hem de b'nin uzunlukları biliniyorsa, c şu şekilde hesaplanır:

Hipotenüs c'nin ve en az bir tarafın (a veya b) uzunluğu biliniyorsa, diğer tarafın uzunluğu şu şekilde hesaplanır:

Pisagor denklemi, dik üçgenin kenarlarını basit bir şekilde ilişkilendirir. Böylece herhangi bir iki tarafın uzunluğu biliniyorsa üçüncü tarafın uzunluğu bulunabilir. Teoremin başka bir sonucu, herhangi bir dik üçgende hipotenüsün diğer taraflardan herhangi birinden daha büyük, ancak toplamlarından daha az olmasıdır.

Bu teoremin genelleştirilmesi, diğer iki tarafın uzunlukları ve aralarındaki açı göz önüne alındığında, herhangi bir üçgenin herhangi bir tarafının uzunluğunun hesaplanmasını sağlayan kosinüs yasasıdır.

**Maddenin ana başlıkları:** Yeniden düzenleme ispatı · Teoremin diğer biçimleri · Teoremin diğer ispatları · Sayısal örnekler

**Komşu kavramlar:**

- [Pisagor](https://tr.wikipedia.org/wiki/Pisagor) — Sisamlı Pisagor (Pythagóras ho Sámios; MÖ 570 – MÖ 495), Antik İyonya'nın en ünlü düşünürlerinden birisidir.
- [Teorem](https://tr.wikipedia.org/wiki/Teorem) — Teorem, matematik ve mantıkta kanıtlanmış yani ispat edilmiş sav, önerme; kanıtsav. yükseklik
- [Yunanca](https://tr.wikipedia.org/wiki/Yunanca) — Yunanca (ελληνικά elliniká veya ελληνική γλώσσα ellinikí glóssa Yunanca, dünyada çoğunluğu Yunanistan'da olmakla beraber Avustralya, Almanya ve Amerika Birleşik Devletleri'nde yaşayan yaklaşık 13 milyon kişinin…
- [Öklid](https://tr.wikipedia.org/wiki/%C3%96klid) — Öklid (Grekçe: Εὐκλείδης Eukleídēs; MÖ 330 - 275 yılları arasında yaşamış, İskenderiyeli bir matematikçidir.
- [Öklid geometrisi](https://tr.wikipedia.org/wiki/%C3%96klid_geometrisi) — Öklid geometrisi, İskenderiyeli Yunan matematikçi Öklid’e atfedilen matematiksel bir sistemdir ve onun Elementler adlı geometri üzerine ders kitabında tarif edilmektedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Pisagor_teoremi) · CC BY-SA 4.0 — Görsel: en:User:Wapcaplet · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pythagorean.svg)*

---

## 4. Öklid'in Elementleri

![Öklid'in Elementleri](../../assets/lessons/euclid_s_elements.webp)

Öklid'in Elementleri (bazen: Elementler, Yunanca: Stoicheia) İskenderiyeli Antik Yunan Öklid'e (MÖ. 325–MÖ. 265) atfedilmiş 13 geometri kitabı bütünüdür. Öklid'in Elementler'i, tanımlar, aksiyomlar, önermeler ve bu önermelerin ispatlarından oluşur. Konuları iki ve üç boyutlu şekillerde öklidyen geometri, sayı teorisini, perspektif, konik kesitler, küresel geometri ve kuadrik yüzeyleri içerir. En eski geniş çaplı matematiksel tez olan Elementler hala ders kitabı olarak kullanılmaktadır. Kitapta kullanılan aksiyomatik yöntem birçok filozof ve matematikçiyi etkilemiştir.

Elementler, her kitabında belitler ve tanımlar seti ile başlar. Sonra bu belitlerden çıkardığı önermeleri sadece cetvel ve pergel kullanarak adımlarını göstererek ispat eder. Çarpma ve sayılar bile geometrik bir biçimde kullanılmış ve ispat edilmiştir. Her önermede kullanılan şekillerin çizilişi önceki önermelerin birinde gösterilmiştir.

19.yüzyıla kadar "geometri" olarak sadece öklidyen geometri biliniyordu ve mümkün olan tek geometri olarak kabul ediliyordu. 19. yüzyılda ise beşinci belit olan "paralel doğrular hiçbir zaman kesişmez" kabulünün yapılmadığı, hiperbolik ve eliptik açılardan oluşan Öklit Dışı Geometri keşfedilmiştir.

### 🔎 İçerik

1. kitap, 5 belit ve 5 genel geçer bilgiyi içerir. Pisagor teoremi, alanların ve açıların eşitliği, paralellik, üçgenin iç açılar toplamı ve birçok geometrik şeklin çizilmesini içerir.

2. kitap, "geometrik cebir" olarak da isimlendirilebilen dörtgenlerin eşliğini içerir ve altın oranın ve düz çizgilerden oluşan herhangi bir şekille eşit alana sahip bir karenin nasıl çizilebileceğini göstererek biter.

3. kitap, çemberlerle ilgilenir: merkez bulma, açılar, teğetler, bir noktanın kuvveti. Ayrıca Thales teoremini de içerir.

4. kitap, iç çember ve 4,5,6 ve 15 kenarlı düzgün çokgen çizimini gösterir.

5. kitap, uzunluklarla ilgilidir, yüksek ihtimal Eudoxus tarafından ortaya atılan oranlar teoremlerini ispatlar.

7. kitap, sayı teorisiyle ilgilidir: bölünebilirlik, asal sayılar, EBOB, EKOK.

### 🔎 Versiyonlar

1557: Jean Magnien ve Pierre de Montdoré, gözden geçiren Stephanus Gracilis (Yunancadan Latinceye)

1564-1566: Pierre Forcadel de Béziers (Fransızca)

1594: Typografia Medicea (Nasir al-Din al-Tusi'nin Arapça çevirisinden)

1604: Jean Errard de Bar-le-Duc (Fransızca)

1661: John Leeke ve Geo. Serle (İngilizce)

1672: Claude François Milliet Dechales (Fransızca)

1694: Ant. Ernst Burkh v. Pirckenstein (Almanca)

1720: Jagannatha Samrat (Nasir al-Din al-Tusi'nin Arapça çevirisinden Sanskritçe)

1731: Guido Grandi (İtalyanca için özet)

1738: Ivan Satarov (Fransızcadan Rusçaya)

1745: Ernest Gottlieb Ziegenbalg (Danimarkaca)

1780: Baruch Ben-Yaakov Mshkelab (İbranice)

1781: 1788: James Williamson (İngilizce)

1789: Pr. Suvoroff nad Yos. Nikitin (Yunancadan Rusça)

1807: Józef Czech (Yunanca, Latince ve İngilizce basımlara dayalı Lehçe)

**Maddenin ana başlıkları:** İçerik · Basımlar · Versiyonlar

**Komşu kavramlar:**

- [Öklid](https://tr.wikipedia.org/wiki/%C3%96klid) — Öklid (Grekçe: Εὐκλείδης Eukleídēs; MÖ 330 - 275 yılları arasında yaşamış, İskenderiyeli bir matematikçidir.
- [Yunanca](https://tr.wikipedia.org/wiki/Yunanca) — Yunanca (ελληνικά elliniká veya ελληνική γλώσσα ellinikí glóssa Yunanca, dünyada çoğunluğu Yunanistan'da olmakla beraber Avustralya, Almanya ve Amerika Birleşik Devletleri'nde yaşayan yaklaşık 13 milyon kişinin…
- [İskenderiye](https://tr.wikipedia.org/wiki/%C4%B0skenderiye) — İskenderiye veya Aleksandria (Arapça: الإسكندرية, al-ʾIskandarīyah; Mısır Arapçası: اسكندرية, Eskendereyya; Yunanca: Αλεξάνδρεια, Alexándria; Kıptîce: ⲣⲁⲕⲟϯ, Rakodī), Mısır'ın önemli bir şehridir.
- [Aksiyom](https://tr.wikipedia.org/wiki/Aksiyom) — Aksiyom veya belit, diğer önermelerin temeli ve ön dayanağı niteliğindeki önermelerdir.
- [Önerme](https://tr.wikipedia.org/wiki/%C3%96nerme) — Mantıkta, doğrulanabilir ya da yanlışlanabilir olmak zorunda olan ifadelere önerme denir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C3%96klid%27in_Elementleri) · CC BY-SA 4.0 — Görsel: University of Pennsylvania Museum of Archaeology and Anthropology · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:P.Penn._Museum_inv._E02748_Euclid%27s_Elements_2.5.jpg)*

---

## 📝 Çalışma Soruları

1. **Matematik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Matematik** maddesinin «Kökeni» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Matematik** ile **Yunanca** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Mandelbrot kümesi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Mandelbrot kümesi** maddesinin «Tanım» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Mandelbrot kümesi** ile **Benoit Mandelbrot** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Pisagor teoremi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Pisagor teoremi** maddesinin «Yeniden düzenleme ispatı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Pisagor teoremi** ile **Pisagor** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Öklid'in Elementleri** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Öklid'in Elementleri** maddesinin «İçerik» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Öklid'in Elementleri** ile **Öklid** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Matematik**, **Mandelbrot kümesi**, **Pisagor teoremi**, **Öklid'in Elementleri** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Matematiksel Terminoloji, Mantık Dili ve Akademik Hazırlık](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Matematiksel Aksiyomatik Temeller: ZFC, Peano ve Analize Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Çekirdek Matematik Kuramları: Analiz, Soyut Cebir ve Topoloji](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İleri Matematik Uzmanlıkları ve Araştırma Projesi Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Kategori Teorisi, Homotopi Tip Teorisi (HoTT) ve Lean 4 ile Biçimsel İspat Mimarisi](04_Arastirma_ve_Bitirme/arastirma_kategori_teorisi_ve_formal_ispat_sistemleri.md)
- [Lisansüstü ve Akademik Kariyer — Lisansüstü Matematik Literatürü ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Matematikte Endüstriyel Standartlar, Kantitatif Sertifikasyon ve Kariyer](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
