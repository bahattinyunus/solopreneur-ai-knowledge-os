[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Rejeneratif Tıp — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Rejeneratif tıp** | Regenerative medicine | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 61.974 |
| 2 | **Kök hücre** | Stem cell | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 651.361 |
| 3 | **Doku mühendisliği** | Tissue engineering | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 124.684 |
| 4 | **Organoid** | Organoid | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 26.674 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Rejeneratif Tıp"])
    B --> K1["Rejeneratif tıp"]
    K1 -.-> K1_1("Organ")
    K1 -.-> K1_2("Organ nakli")
    B --> K2["Kök hücre"]
    K2 -.-> K2_1("Mitoz bölünme")
    K2 -.-> K2_2("Çok hücreli canlılar")
    B --> K3["Doku mühendisliği"]
    K3 -.-> K3_1("Hücre")
    K3 -.-> K3_2("Mühendislik")
    B --> K4["Organoid"]
    K4 -.-> K4_1("In vitro")
    K4 -.-> K4_2("Stem cell")
```

---

## 1. Rejeneratif tıp

![Rejeneratif tıp](../../assets/lessons/regenerative_medicine.webp)

Rejeneratif tıp, "normal işlevi eski haline getirmek veya kurmak için insan veya hayvan hücrelerini, dokularını veya organlarını değiştirme, mühendislik veya yenileme süreci" ile ilgilenir. Bu alan, vücudun kendi onarım mekanizmalarını uyararak, daha önce onarılamayan dokuları veya organları işlevsel olarak iyileştirmek için hasarlı doku ve organların mühendisliğini vadeder. Rejeneratif tıp aynı zamanda laboratuvarda doku ve organların büyütülmesi ve vücudun kendini iyileştiremediği durumlarda implante edilmesi olasılığını da içerir. Rejenere bir organ için hücre kaynağı hastanın kendi doku veya hücrelerinden elde edildiğinde, immünolojik uyumsuzluk yoluyla organ nakli reddi zorluğu ortadan kalkar. Bu yaklaşım, bağış için uygun olan organların kıtlığı sorununu hafifletebilir.

Rejeneratif tıp alanındaki bazı biyomedikal yaklaşımlar, kök hücrelerin kullanımını içerebilir. Örnek olarak, yönlendirilmiş farklılaşma (hücre terapileri) yoluyla elde edilen kök hücrelerin veya progenitör hücrelerin enjeksiyonunu; tek başına ya da aşılanmış hücreler tarafından salgı yoluyla uygulanan aktif moleküller tarafından rejenerasyonun uyarılması (immünomodülasyon tedavisi); ve in vitro büyütülmüş organ ve dokuların transplantasyonu (doku mühendisliği) söylenebilir.

### 🔎 Tarihçe

Antik Yunanlar, MÖ 700'lerde vücudun bazı bölümlerinin yenilenip yenilenmeyeceğini öne sürdüler. 19. yüzyılın sonlarında icat edilen deri aşılama, yapı ve işlevi eski haline getirmek için vücut dokusunu yeniden oluşturmaya yönelik en eski büyük girişim olarak düşünülebilir. 20. yüzyılda vücut parçalarının naklindeki ilerlemeler, vücut parçalarının yenilenebileceği ve yeni hücreler üretebileceği teorisini daha da ileri götürdü. Bu ilerlemeler doku mühendisliğine yol açtı ve bu alandan rejeneratif tıp çalışmaları genişledi. Bu, günümüzde yaygın olarak yürütülen kök hücre araştırmalarına yol açan hücresel terapi ile başladı.

İlk hücre terapileri yaşlanma sürecini yavaşlatmayı amaçlıyordu. Bu, 1930'larda Papa Pius XII, Charlie Chaplin ve Suudi Arabistan Kralı İbn Suud gibi ünlü tarihi şahsiyetleri tedavi ettiği bilinen İsviçreli bir doktor olan Paul Niehans ile başladı.

### 🔎 Araştırma

Rejeneratif tıp araştırmalarına yönelik yaygın ilgi, Amerika Birleşik Devletleri ve dünyadaki kurumları rejeneratif tıpta uzmanlaşmış bölümler ve araştırma enstitüleri kurmaya sevk etmiştir: Columbia Üniversitesi Rehabilitasyon ve Rejeneratif Tıp Departmanı, Kök Hücre Biyolojisi Enstitüsü ve Stanford Üniversitesi'nde Rejeneratif Tıp, Northwestern Üniversitesi'nde Rejeneratif ve Nanotıp Merkezi, Wake Forest Rejeneratif Tıp Enstitüsü ve Oxford Üniversitesi'nde İngiliz Kalp Vakfı Rejeneratif Tıp Merkezleri. Çin'de, rejeneratif tıbba adanmış enstitüler, diğerlerinin yanı sıra Çin Bilimler Akademisi, Tsinghua Üniversitesi ve Hong Kong Çin Üniversitesi tarafından yönetilmektedir.

Rejeneratif tıp, diş hekimleri tarafından, doğal yapı ve işlev elde etmek için hasarlı dişlerin onarılmasının ve restore edilmesinin yollarını bulmak için incelenmiştir.

**Maddenin ana başlıkları:** Tarihçe · Araştırma

**Komşu kavramlar:**

- [Organ](https://tr.wikipedia.org/wiki/Organ) — Organ, biyolojide belirli bir görevi veya görevler bütününü yapan doku grubudur.
- [Organ nakli](https://tr.wikipedia.org/wiki/Organ_nakli) — Organ nakli ya da organ transplantasyonu organ donörü tarafından verilen sağlam organ parçası ya da tamamının alıcının hasarlı veya çalışmayan organı yerine koymak amacıyla bir vücuttan diğerine nakledilmesidir.
- [Kök hücre](https://tr.wikipedia.org/wiki/K%C3%B6k_h%C3%BCcre) — Kök hücre, mitoz bölünmeyle özelleşmiş hücre tiplerine farklılaşabilen ve daha fazla kök hücre üretmek için kendini yenileme yeteneğine sahip olan, bütün çok hücreli canlıların doku ve organlarını oluşturan ana hücre…
- [In vitro](https://tr.wikipedia.org/wiki/In_vitro) — In vitro, sıklıkla biyoloji ve tıp alanlarında kullanılan ve "laboratuvar ortamında ya da yapay koşullarda" manası taşıyan bir terimdir.
- [Doku mühendisliği](https://tr.wikipedia.org/wiki/Doku_m%C3%BChendisli%C4%9Fi) — Doku mühendisliği, hücreler, mühendislik, malzeme yöntemlerinin bir bileşimini ve farklı tipteki biyolojik dokuları onarmak, sürdürmek, iyileştirmek veya değiştirmek için uygun biyokimyasal ve fizikokimyasal…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Rejeneratif_t%C4%B1p) · CC BY-SA 4.0 — Görsel: Ryddragyn at English Wikipedia · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Humanstemcell.JPG)*

---

## 2. Kök hücre

![Kök hücre](../../assets/lessons/stem_cell.webp)

Kök hücre, mitoz bölünmeyle özelleşmiş hücre tiplerine farklılaşabilen ve daha fazla kök hücre üretmek için kendini yenileme yeteneğine sahip olan, bütün çok hücreli canlıların doku ve organlarını oluşturan ana hücre türleridir.

Memelilerde kök hücrelerin iki yaygın tipi bulunur; blastokist evresinin iç tabakasından elde edilebilen embriyonik kök hücreler ve çeşitli dokularda bulunan yetişkin kök hücreleri.

Yetişkinlerdeki kök ve öncül (progenitör) hücreler vücudun onarımında görev alıp, erişkin dokuları yenileyebilme yetisine sahiplerdir. Gelişen bir embriyoda, kök hücreler özelleşmiş hücrelerin tümüne-ektoderm, mezoderm, endoderm-farklılaşabilirler (bkz. pluripotent hücreler denir) ve ayrıca kan, deri, sindirim organları gibi organların da yenilenmesini sürekli kılarlar.

İnsanlarda günümüzde bilinen otolog erişkin kök hücre kaynakları şu şekildedir;

Kemik iliği kök hücreleri Kemikten (tipik olarak femur veya iliak krestden) mekanik bir işlemle ayrımları yapılabilir.

Yağ (adipoz) doku; liposakşın ile alınması ve saflaştırmaları gerekir.

Kan, donörden alıcıya kan bağışına benzer şekilde kanın içinden geçtiği ve kök hücrelerin süzüldüğü "ferez" aracılığıyla saflaştırmayla yapılarak elde edilir.

Kök hücreler ayrıca doğumdan hemen sonra umbilikal kord kanından da elde edilebilir. Bütün kök hücre tiplerinde kendinden (otolog) elde en az riski taşır ve bankalarda saklanılarak sonrası için kullanılabilirler. Ancak son çalışmalar kanser tedavilerinde otolog kök hücre kullanımının riskli olabilceğini de göstermektedir.

Günümüzde yüksek oranda değişkenlik gösterebilen kök hücreler, kemik iliği nakilleri gibi tıbbi tedavilerde yaygın olarak kullanılmaktadır.

### 🔎 Özellikleri

Bir hücrenin kök hücre olabilmesi için şu iki özelliği bulundurması gerekir:

Kendini-yenileme: farklılaşmamış safhasını sürdürerek, çok sayıda hücre bölünmesi yapabilme.

Yetkinlik: özelleşmiş hücre tiplerine farklılaşabilme yetisi. Bu kuralcı açı; multipotent ya da unipotent öncül hücreler de bazen kök hücreyi tanımlasa da, kök hücrelerin herhangi bir olgun hücre tipine değişme yeteneği veren multipotent ya da unipotent özellikte olmalarını gerekmektedir. Bundan bağımsız olarak; kök hücre işlevinin bir geri-besleme mekanizmasıyla düzenlendiği de söylenmektedir.

Bir kök hücre populasyonun var olmasını sağlayan 2 mekanizma vardır:

Asimetrik hücre bölünmesi (zorunlu asimetrik replikasyon): bir kök hücre, kendiyle özdeş olan bir ana hücreye bölünür, diğer yavru hücre ise farklılaşır.

### 🔎 Embriyonik

Embriyonik kök hücre (EKH) hatları, embriyonun blaskokist ya da morulanın daha erken evrelerinde en iç hücre kümesinden köken alan epiblastlardan elde edilen kültürlerdir.

Blastokist, 50-150 hücreden meydana gelen ve insan embriyosunun yaklaşık 4-5 günlük ilk evrelerindendir. EKH'ler, pluripotenttir ve üç ilkel tabakanın (ektoderm, mezoderm ve endoderm) tümüne de farklılaşabilir. Başka bir deyişle pluripotent hücreler; özgül bir hücre tipi için verilen yeterli ve gereken uyarı verildiğinde, 200'den fazla insan hücresinin tümünü oluşturabilir.

Pluripotent hücreler, embriyo-dışı membranlar ya da plasentanın oluşumuna katılmazlar. Endoderm, bütün akciğerleri ve sindirim biyotasını oluştururken, ektoderm sinir sistemi ve deriyi; mezoderm ise, kaslar, kemik, kan yani endoderm ve ektoderm arasındaki her şeyi birleştiren kısmı oluşturan katmanlardır.

**Maddenin ana başlıkları:** Özellikleri · Embriyonik · Fetal · Yetişkin · Amniyotik · Uyarılmış pluripotent · Hücre hattı · Tedavide kullanım

**Komşu kavramlar:**

- [Mitoz bölünme](https://tr.wikipedia.org/wiki/Mitoz_b%C3%B6l%C3%BCnme) — Mitoz ya da mitoz bölünme, ana hücrenin sitoplazmasının eşlendikten sonra bölünerek ana hücreyle aynı genetik yapıya sahip iki yeni hücrenin oluştuğu bölünme çeşidine denir.
- [Çok hücreli canlılar](https://tr.wikipedia.org/wiki/%C3%87ok_h%C3%BCcreli_canl%C4%B1lar) — Çok hücreli canlı, tek hücreli bir canlının aksine birden fazla hücreden oluşan bir canlıdır.
- [Memeliler](https://tr.wikipedia.org/wiki/Memeliler) — Memeliler (Latince: Mammalia), hayvanlar aleminin insanların da dâhil olduğu, dişilerinde bulunan meme bezleri ve hem dişi hem erkek bireylerinde bulunan ter bezleri, kıl, işitmede kullanılan üç orta kulak kemiği ve…
- [Blastokist](https://tr.wikipedia.org/wiki/Blastokist) — Blastokist (Yunanca βλαστός (blastos) « tomurcuk » anlamına gelir, κύστις (kistis) ise « idrar kesesini » ifade eder), canlı gelişiminde blastosöl aşamasındaki hücre kitlesine verilen ad. Bu evrede hücreler daha hızlı…
- [Embriyo](https://tr.wikipedia.org/wiki/Embriyo) — Embriyo, (İngilizce: Embryo Eski Yunanca: ἔμβρυον (oku. embrüon tohum) çok hücreli diploid ökaryotlarda gelişimin ilk basamaklarından biri.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/K%C3%B6k_h%C3%BCcre) · CC BY-SA 4.0 — Görsel: Robert M. Hunt · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:MSC_high_magnification.jpg)*

---

## 3. Doku mühendisliği

![Doku mühendisliği](../../assets/lessons/tissue_engineering.webp)

Doku mühendisliği, hücreler, mühendislik, malzeme yöntemlerinin bir bileşimini ve farklı tipteki biyolojik dokuları onarmak, sürdürmek, iyileştirmek veya değiştirmek için uygun biyokimyasal ve fizikokimyasal faktörlerlerle birlikte kullanan bir biyomedikal mühendisliği dalıdır.

Doku mühendisliği genellikle tıbbi bir amaç için yeni canlı doku oluşumunda doku iskeleleri üzerine yerleştirilen hücrelerin kullanımını içerir ancak hücre ve doku iskeletlerini içeren uygulamalarla sınırlı değildir. Bir zamanlar biyomalzemelerin alt alanı olarak sınıflandırılırken, kapsamı ve önemi büyüdüğü için kendi başına bir alan olarak kabul edilebilir.

Doku mühendisliğinin tanımı, geniş uygulama yelpazesini kapsamakla birlikte pratikte doku bölümlerini veya tamamını onaran veya değiştiren uygulamalarla yakından ilişkilidir (yani kemik, kıkırdak, kan damarları, mesane, cilt, kas vb). Çoğu zaman ilgili dokular düzgün çalışması için belirli mekanik ve yapısal özelliklere gerek duyar.

Terim aynı zamanda yapay olarak oluşturulmuş bir destek sistemi (örneğin yapay pankreas veya biyo yapay karaciğer) içinde hücreleri kullanarak belirli biyokimyasal işlevleri gerçekleştirme çabalarına da uygulanmıştır.

Rejeneratif tıp terimi özellikle yaşlanma, hastalık ya da yaralanma gibi sebeplerle kaybedilen dokuların yenilenmesine odaklanır ve genellikle doku mühendisliği ile eşanlamlı olarak kullanılır ancak rejeneratif tıp ile ilgilenenler, hasar görmüş dokuların kendini yenilemesi için doku üretmek için kök hücreleri veya progenitör hücreleri kullanmaya daha çok önem verir. Bu yöntemle, vücudun kendini doğal yollarla iyileştirmesi teşvik edilir.

**Maddenin ana başlıkları:** Tarihçe

**Komşu kavramlar:**

- [Hücre](https://tr.wikipedia.org/wiki/H%C3%BCcre) — Hücre bir canlının yapısal ve işlevsel özellikler gösterebilen en küçük birimidir.
- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.
- [Biyoloji](https://tr.wikipedia.org/wiki/Biyoloji) — Biyoloji ya da dirim bilimi, yaşamın bilimsel olarak incelenmesidir.
- [Biyokimya](https://tr.wikipedia.org/wiki/Biyokimya) — Biyokimya, insan, bitki, hayvan ve mikroorganizma biçimindeki bütün canlıların yapısında yer alan kimyasal maddeleri ve canlının yaşamı boyunca sürüp giden kimyasal süreçleri inceleyen bilim dalıdır.
- [Biyomedikal mühendisliği](https://tr.wikipedia.org/wiki/Biyomedikal_m%C3%BChendisli%C4%9Fi) — Biyomedikal mühendisliği, geleneksel mühendisliğin analitik deneyimlerinden yararlanarak, biyoloji ve tıpta karşılaşılan problemlerin çözümü için çalışan ve teşhis, izleme ve tedavi dahil olmak üzere sağlık bakımı…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Doku_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: Annaisasp · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tissue_Engineering.png)*

---

## 4. Organoid

![Organoid](../../assets/lessons/organoid.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

An organoid is a miniaturised and simplified version of an organ produced in vitro in three dimensions that mimics the key functional, structural, and biological complexity of that organ. It is derived from one or a few stem cells from a tissue, embryonic stem cells, or induced pluripotent stem cells, which can self-organize in three-dimensional culture owing to their self-renewal and differentiation capacities. The technique for growing organoids has rapidly improved since the early 2010s, and The Scientist named it one of the biggest scientific advancements of 2013. Scientists and engineers use organoids to study development and disease in the laboratory, for drug discovery and development in industry, personalized medicine and diagnostics, gene and cell therapies, tissue engineering, and regenerative medicine.

### 🔎 History

Attempts to create organs in vitro started in 1907 with one of the first dissociation-reaggregation experiments where Henry Van Peters Wilson demonstrated that mechanically dissociated sponge cells can reaggregate and self-organize to generate a whole organism. In the subsequent decades, multiple labs were able to generate different types of organs in vitro through the dissociation and reaggregation of organ tissues obtained from amphibians and embryonic chicks. The formation of first tissue-like colonies in vitro was observed for the first time by co-culturing keratinocytes and 3T3 fibroblasts. The phenomena of mechanically dissociated cells aggregating and reorganizing to reform the tissue they were obtained from subsequently led to the development of the differential adhesion hypothesis by Malcolm Steinberg in 1964.

### 🔎 Properties

Lancaster and Knoblich define an organoid as a collection of organ-specific cell types that develops from stem cells or organ progenitors, self-organizes through cell sorting and spatially restricted lineage commitment in a manner similar to in vivo, and exhibits the following properties:

It has multiple organ-specific cell types;

It is capable of recapitulating some specific function of the organ (e.g. contraction, neural activity, endocrine secretion, filtration, excretion);

Its cells are grouped together and spatially organized, similar to an organ.

**Maddenin ana başlıkları:** History · Properties · Process · Types · Basic research · Models of disease · Personalized medicine · Organoid transplants

**Komşu kavramlar:**

- [In vitro](https://en.wikipedia.org/wiki/In_vitro) — In vitro (meaning in glass, or in the glass) studies are performed with cells or biological molecules outside their normal biological context.
- [Stem cell](https://en.wikipedia.org/wiki/Stem_cell) — In multicellular organisms, stem cells are undifferentiated or partially differentiated cells that can change into various types of cells and proliferate indefinitely to produce more of the same stem cell.
- [Stem cells](https://en.wikipedia.org/wiki/Stem_cells) — In multicellular organisms, stem cells are undifferentiated or partially differentiated cells that can change into various types of cells and proliferate indefinitely to produce more of the same stem cell.
- [Embryonic stem cell](https://en.wikipedia.org/wiki/Embryonic_stem_cell) — Embryonic stem cells (ESCs) are pluripotent stem cells derived from the inner cell mass of a blastocyst, an early-stage pre-implantation embryo.
- [Induced pluripotent stem cell](https://en.wikipedia.org/wiki/Induced_pluripotent_stem_cell) — Induced pluripotent stem cells (also known as iPS cells or iPSCs) are a type of pluripotent stem cell that can be generated directly from a somatic cell.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Organoid) · CC BY-SA 4.0 — Görsel: explorebiology · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:XBio_illustration_%E2%80%93_Organoid.png)*

---

## 📝 Çalışma Soruları

1. **Rejeneratif tıp** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Rejeneratif tıp** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Rejeneratif tıp** ile **Organ** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Kök hücre** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Kök hücre** maddesinin «Özellikleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Kök hücre** ile **Mitoz bölünme** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Doku mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Doku mühendisliği** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Doku mühendisliği** ile **Hücre** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Organoid** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Organoid** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Organoid** ile **In vitro** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Rejeneratif tıp**, **Kök hücre**, **Doku mühendisliği**, **Organoid** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Rejeneratif Tıp Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Rejeneratif Tıp: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Rejeneratif Tıp: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Rejeneratif Tıp: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Rejeneratif Tıp: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Rejeneratif Tıp: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Rejeneratif Tıp: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
