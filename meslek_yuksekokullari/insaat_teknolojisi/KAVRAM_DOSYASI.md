[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 İnşaat Teknolojisi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **İnşaat** | Construction | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **İskele** | Scaffolding | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Vinç** | Crane (machine) | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Kalıp** | Formwork | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 8.864 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["İnşaat Teknolojisi"])
    B --> K1["İnşaat"]
    K1 -.-> K1_1("Bina")
    K1 -.-> K1_2("Altyapı")
    B --> K2["İskele"]
    K2 -.-> K2_1("Boya")
    K2 -.-> K2_2("Çelik")
    B --> K3["Vinç"]
    K3 -.-> K3_1("Halat")
    K3 -.-> K3_2("Malzeme")
    B --> K4["Kalıp"]
    K4 -.-> K4_1("Beton")
    K4 -.-> K4_2("İnşaat")
```

---

## 1. İnşaat

![İnşaat](../../assets/lessons/construction.webp)

İnşaat ya da yapım, bina, altyapı, endüstriyel sanayi yapıları gibi insan ihtiyaçlarına karşılık gelen, üretime dayalı her çeşit yapının amacına uygun inşa edilme sürecidir. İnşaat tipik olarak bilinen bir müşteri için yerinde gerçekleşirken, imalattan imalata farklı olarak, belirlenmiş bir alıcı olmadan benzer ürünlerin seri üretimini de gerektirir.

İnşaat planlama, tasarım ve finansman ile başlar; proje inşa edilinceye ve yapı kullanıma hazır oluncaya kadar devam eder.

Büyük ölçekli inşaatlar birden fazla bölüm arasında iş birliği gerektirir. Bir mimar veya inşaat mühendisi işi yönetir. Bir tasarım mühendisi veya proje yöneticisi onu denetler. Bir projenin başarılı bir şekilde yürütülmesi için etkili bir planlama şarttır. Söz konusu altyapıyı tasarlama ve yürütmeyle uğraşanlar, imar gereksinimlerini, işin çevresel etkilerini, başarılı çizelgeleme, bütçeleme, şantiye güvenliği, yapı malzemelerinin ulaşılabilirliği ve nakliyesi, lojistik ve inşaatın halka verdiği rahatsızlıklara kadar tüm detayları düşünmelidirler. İnşaat, belli bir bölgedeki bina, altyapı, havaalanı, baraj gibi geniş anlamda yapı veya yapı çevresinin oluşturulma aşamasıdır. İnşaat aslında pek çok işin aynı anda yürütüldüğü bir süreçtir. Normalde iş, tasarım mühendisi, proje mimarı, inşaat mühendisi, mimar, peyzaj mimarı ve iç mimar tarafından denetlenir ve bütün işler proje yöneticisi tarafından yönetilir.

İnşaat, Arapça (ﺍﻧﺸﺎﺁﺕ) "inşâ" fiili ile Arapça çoğul eki "-ât"tan türetilmiştir. Duvarlar ya da sütunlar üstüne oturtulmuş bir çatısı bulunan, insanların, hayvanların ve malların barınması ya da başka gereksinmeleri karşılaması amacıyla yapı ve yapım işlerini tabir eden bir terimdir.

### 🔎 İnşaat Süreci

İnşaat planlama, tasarım ve finansman ile başlar; proje inşa edilinceye ve yapı kullanıma hazır oluncaya kadar devam eder.

Büyük ölçekli inşaatlar birden fazla bölüm arasında iş birliği gerektirir. Bir mimar veya inşaat mühendisi işi yönetir. Bir tasarım mühendisi veya proje yöneticisi onu denetler. Bir projenin başarılı bir şekilde yürütülmesi için etkili bir planlama şarttır. Söz konusu altyapıyı tasarlama ve yürütmeyle uğraşanlar, imar gereksinimlerini, işin çevresel etkilerini, başarılı çizelgeleme, bütçeleme, şantiye güvenliği, yapı malzemelerinin ulaşılabilirliği ve nakliyesi, lojistik ve inşaatın halka verdiği rahatsızlıklara kadar tüm detayları düşünmelidirler. İnşaat, belli bir bölgedeki bina, altyapı, havaalanı, baraj gibi geniş anlamda yapı veya yapı çevresinin oluşturulma aşamasıdır. İnşaat aslında pek çok işin aynı anda yürütüldüğü bir süreçtir.

### 🔎 Etimoloji

İnşaat, Arapça (ﺍﻧﺸﺎﺁﺕ) "inşâ" fiili ile Arapça çoğul eki "-ât"tan türetilmiştir. Duvarlar ya da sütunlar üstüne oturtulmuş bir çatısı bulunan, insanların, hayvanların ve malların barınması ya da başka gereksinmeleri karşılaması amacıyla yapı ve yapım işlerini tabir eden bir terimdir.

**Maddenin ana başlıkları:** İnşaat Süreci · Etimoloji · Tarihçe · Güvenlik · Yapı çeşitleri · Bina İnşaatı · Konut İnşaatı

**Komşu kavramlar:**

- [Bina](https://tr.wikipedia.org/wiki/Bina) — Bina; içinde barınmak veya başka amaçlarla kullanmak üzere dayanıklı malzemelerden inşa edilen, kapalı ve genellikle çok bölmeli yapı.
- [Altyapı](https://tr.wikipedia.org/wiki/Altyap%C4%B1) — Altyapı; bir yapı, kent ve ülke için gerekli olan yol, su, elektrik, gaz, kanalizasyon, peyzaj, çevre ve ulaşım gibi donanımların tümü.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C4%B0n%C5%9Faat) · CC BY-SA 4.0 — Görsel: Whiteghost.ink · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Construction_site_in_Cologne,_Germany_(2017).jpg)*

---

## 2. İskele

![İskele](../../assets/lessons/scaffolding.webp)

İskele ya da yapı iskelesi, binaların ve yapıların cephelerine kaba inşaat işleri bittikten sonra ince işlerde boya ve yalıtım işlerinde kullanılmak üzere kurulur. Genellikle çelik, kimi yerlerde ahşap ve Uzak Doğu'da bambunun bol bulunduğu yerlerde hafifliğinden ve sağlamlığından dolayı bambudan yapılır. Kullanım alanlarına göre boya iskelesi, flanşlı iskele, asma iskele, cephe iskelesi gibi isimler almaktadır.

**Komşu kavramlar:**

- [Boya](https://tr.wikipedia.org/wiki/Boya) — Boya, herhangi bir nesneye renk vermek amacıyla yalıtım ve koruma sağlamak için uygulanan bir kaplamadır.
- [Çelik](https://tr.wikipedia.org/wiki/%C3%87elik) — Çelik, demir elementi ile genellikle %0,02 ila %2,1 oranlarında değişen karbon miktarının bileşiminden meydana gelen bir alaşımdır.
- [Ahşap](https://tr.wikipedia.org/wiki/Ah%C5%9Fap) — Ahşap, ağaçtan elde edilen doğal ve organik bir malzemedir.
- [Uzak Doğu](https://tr.wikipedia.org/wiki/Uzak_Do%C4%9Fu) — Uzak Doğu, Avrupa merkezli yaklaşımda Asya'nın doğusu ve güneydoğusundaki ülkeler.
- [Bambu](https://tr.wikipedia.org/wiki/Bambu) — Bambu (Bambusoideae), buğdaygiller (Poaceae) familyasına ait ve 1.200 adede yakın sayıda, kimi farklı görünen bitki türlerinden oluşan alt familyanın üyesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C4%B0skele_%28in%C5%9Faat%29) · CC BY-SA 4.0 — Görsel: Felalo · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Andamio_de_tres_cuerpos_de_Aneur.jpg)*

---

## 3. Vinç

![Vinç](../../assets/lessons/crane_machine.webp)

Vinç, genellikle bir halat, tel halat veya zincirlerle donatılmış, malzemeleri hem kaldırmak hem indirmek hem de yatay olarak hareket ettirmek için kullanılabilen bir makine türüdür. Ağır nesneleri kaldırmak ve başka yerlere taşımak için kullanılır. Vinçler, bir veya daha fazla basit makine kullanarak mekanik avantaj yaratır ve böylece insanların normal kapasitesinin ötesinde yükleri taşır. Vinçler, nakliye için yüklerin yüklenmesi ve boşaltılması, inşaat için malzemelerin hareketi ve ağır ekipmanların montajı için sanayide yaygın olarak kullanılır.

Vinçlerin kullanımı binlerce yıl öncesine kadar uzanmaktadır. Tarihte bilinen en eski vincin Şaduf olduğu düşünülmektedir. Şaduf ismi verilen su aracı Antik Mezopotamya uygarlıklarında icat edildi. Daha sonra Antik Mısır kalıntılarında da Şaduf sistemine rastlandı.

İnşaat amaçlı kullanılan ilk vinçlerin Antik Yunan uygarlığında kullanıldığı düşünülmektedir. İnsanlar ya da hayvanlar (eşek) tarafından çekilen makaraların bina inşaatlarında dikey amaçlı yük nakliyesi için kullanıldığına dair kalıntılara rastlanmıştır.

Daha sonraki dönemlerde Roma İmparatorluğunda Treadwheel/Treadmill yani insanların/hayvanların dikey eksende içinde koşması ya da yatay eksende bir mili döndürmesi ile makaranın hareket etmesini sağlayan mekanik bir sistemle daha ağır yüklerin kaldırılmasını mümkün kılan vinç kalıntılarına ulaşılmıştır.

Yüksek Orta Çağ döneminde ise yük gemilerinin yüklenmesi/boşaltılmasında taş kuleler vasıtasıyla kullanılan liman vinçlerinin varlığı bilinmektedir. Bulundukları taş kuleler liman vinçlerine ekstra dayanıklılık sağlamıştır.

### 🔎 Vinçlerin tarihi

Vinçlerin kullanımı binlerce yıl öncesine kadar uzanmaktadır. Tarihte bilinen en eski vincin Şaduf olduğu düşünülmektedir. Şaduf ismi verilen su aracı Antik Mezopotamya uygarlıklarında icat edildi. Daha sonra Antik Mısır kalıntılarında da Şaduf sistemine rastlandı.

İnşaat amaçlı kullanılan ilk vinçlerin Antik Yunan uygarlığında kullanıldığı düşünülmektedir. İnsanlar ya da hayvanlar (eşek) tarafından çekilen makaraların bina inşaatlarında dikey amaçlı yük nakliyesi için kullanıldığına dair kalıntılara rastlanmıştır.

Daha sonraki dönemlerde Roma İmparatorluğunda Treadwheel/Treadmill yani insanların/hayvanların dikey eksende içinde koşması ya da yatay eksende bir mili döndürmesi ile makaranın hareket etmesini sağlayan mekanik bir sistemle daha ağır yüklerin kaldırılmasını mümkün kılan vinç kalıntılarına ulaşılmıştır.

### 🔎 Türler

Dört mobil vinç türü vardır: kamyona monteli, engebeli arazi, paletli ve yüzer.

En temel kamyon takılı vinç biçimi, ticari kamyon şasisine yerleştirilmiş arkaya takılı, döner teleskopik bomlu vinçli "bomlu kamyon" veya " yükleyicili kamyon" ‘dur.

Tekerlekli şasiye takılmış ve bir bölgeden diğerine kolayca taşınabilen vinçlerdir. Çeşitli yükleri kaldırmak ve taşımak için kullanılırlar. Ayrıca sepet eklenmiş ve personeli yüksekteki çalışma sahalarına güvenli bir şekilde ulaştıran mobil vinçler de vardır.

Daha büyük, daha ağır hizmet, amaca yönelik olarak üretilmiş "kamyona monteli" vinçler iki parça halinde inşa edilir: genellikle "alt" olarak adlandırılan taşıyıcı ve "üst" olarak adlandırılan bomu içeren kaldırma bileşeni. Bunlar, üst kısmın bir yandan diğer yana sallanmasına izin verecek şekilde bir döner tabla aracılığıyla birbirine bağlanmıştır.

**Maddenin ana başlıkları:** Vinçlerin tarihi · Türler

**Komşu kavramlar:**

- [Halat](https://tr.wikipedia.org/wiki/Halat) — Halat, doğal ya da yapay elyafın ya da tellerin bükülmesi ya da şerit biçiminde örülmesi yoluyla elde edilen uzun, esnek ve sağlam ip. Tellerden hazırlanan halat türlerinde çoğunlukla kablo ya da tel halat denir.
- [Malzeme](https://tr.wikipedia.org/wiki/Malzeme) — Malzeme, kullanılabilir cisimler yapmak amacı ile doğal veya yapay olarak kullanılan her türlü maddelere "malzeme" denir.
- [Makine](https://tr.wikipedia.org/wiki/Makine) — Makine, bir iş yapmak için kuvvet uygulamak ve hareketi kontrol etmek için güç kullanan fiziksel bir sistemdir.
- [İnşaat](https://tr.wikipedia.org/wiki/%C4%B0n%C5%9Faat) — İnşaat ya da yapım, bina, altyapı, endüstriyel sanayi yapıları gibi insan ihtiyaçlarına karşılık gelen, üretime dayalı her çeşit yapının amacına uygun inşa edilme sürecidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Vin%C3%A7) · CC BY-SA 4.0 — Görsel: Wilfredo R. Rodriguez H. edited by Gregory David Harington · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Crane_machine_slewing_platform.svg)*

---

## 4. Kalıp

![Kalıp](../../assets/lessons/formwork.webp)

Kalıp, beton ya da benzeri inşaat malzemelerinin, belirli bir şekli alması amacıyla döküldüğü sistemlerdir.

Kör kalıp, her türlü yapıda 300 cm’e kadar betonarme yükseltilmiş döşemeler oluşturulmasını ve böylece hafif, hızlı, kolay ve ekonomik bir şekilde dolgu yapılmasını sağlayan betona şekil veren plastik kalıplara denir. Togg fabrika inşa süreciyle birlikte, yeni inşaat teknolojisi olarak kör kalıp sisteminin bilinirliği artmıştır.

Gemlik Kampüsü arazi şartları anlamında deniz seviyesinde olması nedeniyle, temel üzerinde su basman dolgusu yapılması ve üretim hattının yükseltilmesi gerekiyordu. Bu anlamda 250 cm'ye varan yüksekliklerde kör kalıp sistemi kullanılarak döşeme yükseltildi. Bu sayede olası su baskınları engellenmiş oldu. Togg fabrikasında çeşitli alanlarda yaklaşık 120.000 metre kare kullanıldı.

### 🔎 Türleri

Kör kalıp, her türlü yapıda 300 cm’e kadar betonarme yükseltilmiş döşemeler oluşturulmasını ve böylece hafif, hızlı, kolay ve ekonomik bir şekilde dolgu yapılmasını sağlayan betona şekil veren plastik kalıplara denir. Togg fabrika inşa süreciyle birlikte, yeni inşaat teknolojisi olarak kör kalıp sisteminin bilinirliği artmıştır.

Gemlik Kampüsü arazi şartları anlamında deniz seviyesinde olması nedeniyle, temel üzerinde su basman dolgusu yapılması ve üretim hattının yükseltilmesi gerekiyordu. Bu anlamda 250 cm'ye varan yüksekliklerde kör kalıp sistemi kullanılarak döşeme yükseltildi. Bu sayede olası su baskınları engellenmiş oldu. Togg fabrikasında çeşitli alanlarda yaklaşık 120.000 metre kare kullanıldı.

**Maddenin ana başlıkları:** Türleri

**Komşu kavramlar:**

- [Beton](https://tr.wikipedia.org/wiki/Beton) — Beton, agrega malzemelerinin sıvı hâlde bulunan çimento ile bir araya getirilmesi ve bu çimentonun sertleşerek katılaşmasıyla oluşan kompozit bir yapı malzemesidir.
- [İnşaat](https://tr.wikipedia.org/wiki/%C4%B0n%C5%9Faat) — İnşaat ya da yapım, bina, altyapı, endüstriyel sanayi yapıları gibi insan ihtiyaçlarına karşılık gelen, üretime dayalı her çeşit yapının amacına uygun inşa edilme sürecidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kal%C4%B1p_%28in%C5%9Faat%29) · CC BY-SA 4.0 — Görsel: Alexander.t482 · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:%D0%9E%D0%BF%D0%B0%D0%BB%D1%83%D0%B1%D0%BA%D0%B0.JPG)*

---

## 📝 Çalışma Soruları

1. **İnşaat** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **İnşaat** maddesinin «İnşaat Süreci» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **İnşaat** ile **Bina** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **İskele** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **İskele** ile **Boya** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Vinç** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Vinç** maddesinin «Vinçlerin tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Vinç** ile **Halat** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Kalıp** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Kalıp** maddesinin «Türleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Kalıp** ile **Beton** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **İnşaat**, **İskele**, **Vinç**, **Kalıp** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — İnşaat Teknolojisi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — İnşaat Teknolojisi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — İnşaat Teknolojisi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İnşaat Teknolojisi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — İnşaat Teknolojisi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — İnşaat Teknolojisi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — İnşaat Teknolojisi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
