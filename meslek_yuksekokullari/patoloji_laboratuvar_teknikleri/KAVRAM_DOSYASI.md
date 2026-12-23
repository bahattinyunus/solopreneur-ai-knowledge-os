[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Patoloji Laboratuvar Teknikleri — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Histoloji** | Histology | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 92.595 |
| 2 | **Mikrotom** | Microtome | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 2.568 |
| 3 | **Hematoksilen-Eozin Boyası** | H&E stain | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Patoloji** | Pathology | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 10.939.356 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Patoloji Laboratuvar Teknikleri"])
    B --> K1["Histoloji"]
    K1 -.-> K1_1("Bitki")
    K1 -.-> K1_2("Hayvan")
    B --> K2["Mikrotom"]
    K2 -.-> K2_1("Yunanca")
    K2 -.-> K2_2("Doku")
    B --> K3["Hematoksilen-Eozin Boyası"]
    K3 -.-> K3_1("Patoloji")
    K3 -.-> K3_2("Histolojik")
    B --> K4["Patoloji"]
    K4 -.-> K4_1("Yunanca")
```

---

## 1. Histoloji

![Histoloji](../../assets/lessons/histology.webp)

Histoloji veya doku bilimi, bitki ve hayvan dokularının bileşimini ve yapısını özelleşmiş işlevleriyle bağlantılı olarak inceleyen bilim dalıdır. Doku biliminin temel amacı dokuların hücre ve hücreler arası maddelerden organlara dek tüm yapı aşamalarındaki düzenini saptamaktır. Histoloji, mikroskobik anatomi olarak da tanımlanabilir. Doku alımı cerrahi, biyopsi veya otopsi (veya insan dışı hayvansal dokular için nekropsi) yollarıyla gerçekleştirilir.

Histopatoloji, histolojinin hastalıklı dokular üzerine yoğunlaşmış alt dalını oluşturur ve anatomopatolojinin önemli bir parçasıdır. Bu dal, kanser gibi hastalıkların tanısı için de önem teşkil etmektedir.

Histoloji terimi, "doku bilimi" anlamına gelen Yeni Latince histo- + -logy birleşmesinden türetilmiştir. Bu Latince kelimelerin kökenleri aynı anlama gelen Grekçe ἱστός (histos) ve -λογία (logia) kelimelerine dayanır.

**Komşu kavramlar:**

- [Bitki](https://tr.wikipedia.org/wiki/Bitki) — Bitkiler, ağırlıklı olarak fotosentetik ökaryot canlılardır.
- [Hayvan](https://tr.wikipedia.org/wiki/Hayvan) — Hayvan, canlılar dünyasının ökaryotlar üst âlemindeki hayvanlar âleminde sınıflanan canlıların ortak adıdır.
- [Hücre](https://tr.wikipedia.org/wiki/H%C3%BCcre) — Hücre bir canlının yapısal ve işlevsel özellikler gösterebilen en küçük birimidir.
- [Organ](https://tr.wikipedia.org/wiki/Organ) — Organ, biyolojide belirli bir görevi veya görevler bütününü yapan doku grubudur.
- [Anatomi](https://tr.wikipedia.org/wiki/Anatomi) — Anatomi (Eski Yunanca ἀνατομή (anatomḗ) 'diseksiyon'), organizmaların ve parçalarının yapısının incelenmesi ile ilgili biyoloji dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Histoloji) · CC BY-SA 4.0 — Görsel: Waughd · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Slide_under_a_microscope.jpg)*

---

## 2. Mikrotom

![Mikrotom](../../assets/lessons/microtome.webp)

Mikrotom (Yunanca; mikros (küçük) ve temnein (kesmek)), alınan doku örneklerinin son derece ince bir şekilde kesilerek incelenmesine imkân tanıyan kesme aracı. Mikrotom, mikroskopta incelenecek materyallerin görünür ışık altında (ışık mikroskobu) veya elektron ışınımı altında (elektron mikroskobu) histopatolojik olarak incelenebilmesi için hazırlık aşamasında kullanılan önemli bir araçtır.

İncelenecek dokuların istenilen kalınlıkta kesilebilmesi için mikrotomlarda çelik, cam veya elmas bıçaklar kullanılır. Çelik bıçaklar hayvan veya bitki dokularının ışık mikroskobunda incelenmesi aşamasında, cam bıçaklar ışık mikroskobisi için ince kesitler alma ve elektron mikroskobu için çok ince kesitler alınması için, endüstriyel tip elmas bıçaklar kemik ve diş gibi sert dokuların kesilmesinde ve cevher kalitesindeki elmas bıçaklar elektron mikroskobu için çok ince kesitlerin hazırlanmasında kullanılırlar.

Mikrotomlar incelenecek dokuları bir insan saç telinden daha ince kesebilirler, 0.05 ve 100 µm aralığında kesitler alınabilir.

Mikrotom ilk olarak 1865 yılında İsviçreli anatomist Wilhelm His tarafından keşfedilmiştir.

**Komşu kavramlar:**

- [Yunanca](https://tr.wikipedia.org/wiki/Yunanca) — Yunanca (ελληνικά elliniká veya ελληνική γλώσσα ellinikí glóssa Yunanca, dünyada çoğunluğu Yunanistan'da olmakla beraber Avustralya, Almanya ve Amerika Birleşik Devletleri'nde yaşayan yaklaşık 13 milyon kişinin…
- [Doku](https://tr.wikipedia.org/wiki/Doku) — Doku, bitki, hayvan ve insan organlarını meydana getiren, şekil ve yapı bakımından benzer olup, aynı vazifeyi gören, birbirleriyle sıkı alâkaları olan aynı kökten gelen hücrelerin topluluğu.
- [Mikroskop](https://tr.wikipedia.org/wiki/Mikroskop) — Mikroskop (Yunanca: μικρός mikrós, "küçük"; σκοπεῖν skopeîn, "görüntü"), çıplak gözle görülemeyecek kadar küçük cisimlerin birkaç çeşit mercek yardımıyla büyütülerek görüntüsünün incelenmesini sağlayan bir alettir.
- [Elektron mikroskobu](https://tr.wikipedia.org/wiki/Elektron_mikroskobu) — Elektron mikroskobu, elektron demetlerini görüntüleme sağlamak için kullanan ve ışık mikroskobu ile görüntülenemeyen daha küçük objelerin imgelenmesine imkân veren bir mikroskoptur.
- [Histopatoloji](https://tr.wikipedia.org/wiki/Histopatoloji) — Histopatoloji ya da patolojik histoloji, hastalıklı dokunun histolojik incelenmesinde uzmanlaşan patoloji dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Mikrotom) · CC BY-SA 4.0 — Görsel: Michal Maňas · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Electrical_microtome.jpg)*

---

## 3. Hematoksilen-Eozin Boyası

![Hematoksilen-Eozin Boyası](../../assets/lessons/h_e_stain.webp)

Hematoksilen - Eozin Boyası (Kısaca H&E veya HE), rutin incelemelerde ve patoloji laboratuvarlarında vazgeçilmez bir histolojik boyama tekniğidir. Temel prensibi, mavi-mor renk veren hematoksilen ile, pembemsi kırmızı renk veren eozin'in hücreleri boyamasıdır.

Hematoksilen alkali pH'a sahip bir boya maddesi olup hücre çekirdeğini(nükleik asit) ve kalsiyum çöküntülerini boyar. Eozin ise sitoplazma, protein birikimi, amiloid gibi yapıları boyamaktadır. Hematoksilen'in kendisi doğrudan boyama yapmaz. Hematoksilen, oksijenle tepkimeye girerek yani okside olarak aktif formu olan Hemathein'e dönüşür.

HxE boyamada hücrelerin yanı sıra intranüklear, intrasitoplazmik inklüzyon cisimcikleri, bazı sekretorik granüller, amiloid birikimleri, kalsiyum ve kurşun gibi presipitasyonlar görülebilir.

### 🔎 Boya solüsyonlarının hazırlanması

HxE boyamada standart olarak deparafinizasyon ve dehidrasyon için sırasıyla xylol ve dereceli alkol (absolut, %95, %80, %70), hematoksilen solüsyonu, asit alkol, eozin ve yine dereceli alkol serileri ile çıkış xylol'ü bulunur. Farklı amaçlar için değişik hematoksilen solüsyonları hazırlanabilir.

Hematoksilen solüsyonları, Asit hematoksilenler ve Alüminyum hematoksilenler olarak iki sınıfa ayrılır. Rutinlerde kullanılanlar alüminyum hematoksilenler olup bunların başlıca örnekleri; Ehrlich's haematoxylin, Harris's haematoxylin ve Mayer's haematoxylindir.

Hematoksilen: Haematoxylin, Natural Black 1 veya C.I. 75290 olarak da bilinir. Rutinde en çok Harris'in hematoksileni kullanıldığı için aşağıda bu Hematoksilen solüsyonunun nasıl hazırlanacağı tarif edilmiştir. Kullanılacak kimyasallar:

### 🔎 Protokol

1. Deparafinizasyon: Dokular, 10ar dakika sürelerle Xylol içerisinde bekletilir.

2. Dehidrasyon: Deparafinize edilmiş dokular sırasıyla Absolut alkol, %95'lik alkol, %80'lik alkol ve %70'lik alkolden 10'ar dakika süreyle geçirilir.

3. Hematoksilen aşaması: Dokular hematoksilene alınıp 5-6 dakika boyunca tutulur.

4. İlk yıkama: Hematoksilenden çıkarılan dokular akan su altında yaklaşık olarak 5-10 dakika boyunca yıkanır.

5. Asit alkol aşaması: Yıkanan dokular asit alkole daldırılıp birkaç saniye soluk mavi renk alana kadar tutulur ve ikinci yıkamaya alınır. 5-10 dakika kadar akan suda yıkanır.

6. Eozin aşaması: İkinci yıkamaya tabi tutulan dokular eozine daldırılıp 3-4 dakika boyunca tutulur.

7. Çıkış alkolü aşaması: Dehidrasyonda olduğu gibidir ancak alkollerin sırası terstir. Dokulardaki fazla eozini uzaklaştırmak için sırasıyla %70, %80, %95 ve absolut alkolden geçirilir.

**Maddenin ana başlıkları:** Boya solüsyonlarının hazırlanması · Protokol

**Komşu kavramlar:**

- [Patoloji](https://tr.wikipedia.org/wiki/Patoloji) — Patoloji (Tıbbi Patoloji), hastalık (Yunanca pathos) çalışması ve bilimi (Yunanca logos) kelimelerinin birleşmesi ile oluşmuş hastalıklar bilimi anlamına gelen bir sözcüktür.
- [Histolojik](https://tr.wikipedia.org/wiki/Histolojik) — Histoloji veya doku bilimi, bitki ve hayvan dokularının bileşimini ve yapısını özelleşmiş işlevleriyle bağlantılı olarak inceleyen bilim dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Hematoksilen-Eozin_Boyas%C4%B1) · CC BY-SA 4.0 — Görsel: Mikael Häggström, M.D. Author info - Reusing images- Conflicts of… · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Eosinophilic,_basophilic,_chromophobic_and_amphophilic_staining.png)*

---

## 4. Patoloji

![Patoloji](../../assets/lessons/pathology.webp)

Patoloji (Tıbbi Patoloji), hastalık (Yunanca pathos) çalışması ve bilimi (Yunanca logos) kelimelerinin birleşmesi ile oluşmuş hastalıklar bilimi anlamına gelen bir sözcüktür. Ayrıca belirli bir bozukluğun tipik özellikleriyle birlikte bütününe patoloji denilebilir.

Hekimliğin en zor ve en fazla disipline sahip bölümlerinden biri olan patoloji, klinikler ve paraklinikler arasında bir nevi köprü görevi görür.

Patoloji alanında uzman olan kişilere patolog veya patoloji uzmanı denmektedir.

Amerika'da patoloji anatomik patoloji ve klinik patoloji olarak ayrılmaktadır. Bu sınıflamada anatomik patoloji ülkemizdeki ve Avrupa'daki tıbbi patolojiye karşılık gelmekte iken; klinik patoloji uygulama alanına giren konular tıbbi biyokimya, tıbbi mikrobiyoloji gibi laboratuvar bölümleri tarafından yürütülmektedir.

### 🔎 Patolojinin tarihçesi

Çoğu pozitif düşünce ve bilimsel eylemin başlangıcının ve evriminin belirlenmesinde yazılı kaynakların katkıları aranır. Yazılı kaynaklar Patolojinin başlangıcını eski Mısır uygarlığına götürmektedir. Bu kaynakların en önemlileri papirüs üzerine yazılmış iki adet belgedir: Edwin Smith Papirüsü (İ.Ö.17.) ve Papyrus Ebers (İ.Ö.1550ler). Arkeologların bir bölümü antik sitelerde buldukları iskeletlerde izledikleri patolojileri değerlendirme çabasına girmişler ve bu çabalar “Paleopatoloji” bilim dalının doğmasına yol açmıştır.

Patoloji çok eski bir tıp dalıdır. Ancak bilimsel açıdan bakıldığında modern patolojinin 19. yüzyılda hücreyi temel alan modern patolojinin (hücre patolojisi) Rudolf Virchow (1821–1902) ile başladığı varsayılır. Virchow’un pek konuşulmayan üç ilgi alanı daha vardı; politika, antropololoji ve arkeoloji.

### 🔎 Ana inceleme alanları

Patolojinin başlıca hedefi hastalıkları 4 yönden incelemektir:

(1) Hastalığın nedeni (etyoloji): Hastalıkların nedeninin bulunması çabasıdır. İnsanlarda saptanan hastalıkların ya da normal-dışı davranışların nedenleri her dönemde merak edilmiştir.

Neolitik dönemlerden kimileri günümüze dek ulaşan inanışlara göre hastalıkların nedenleri: günahların cezalandırılması, cinler, kötü kokular, soğuk hava, kötü ruhlar, vb.

Günümüz çağdaş tıp uygulamalarında hastalıkların 2 ana nedenden kaynaklandığı kabul edilir:

(1) Kalıtsal (intrinsik; genetik) nedenler; (2) Edinsel faktörler (canlı etkenler, beslenme bozuklukları, kimyasallar, fiziksel etkenler….)

Bir hastalığın nedeninin belirlenebilmesi, tanısını ve tedavisini önemli bir biçimde kolaylaştırır. Kimi hastalıkların etyolojisinde 2 ya da daha fazla faktörün etkili olduğu saptanabilir.

**Maddenin ana başlıkları:** Patolojinin tarihçesi · Ana inceleme alanları · Kullanılan inceleme yöntemleri · Tıbbî patolojinin alt dalları[8] · Patolojik sıfatı ve kullanımı · Önerilen okumalar

**Komşu kavramlar:**

- [Yunanca](https://tr.wikipedia.org/wiki/Yunanca) — Yunanca (ελληνικά elliniká veya ελληνική γλώσσα ellinikí glóssa Yunanca, dünyada çoğunluğu Yunanistan'da olmakla beraber Avustralya, Almanya ve Amerika Birleşik Devletleri'nde yaşayan yaklaşık 13 milyon kişinin…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Patoloji) · CC BY-SA 4.0 — Görsel: Linda Bartlett (Photographer) · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pathologists_looking_into_microscopes_(1).jpg)*

---

## 📝 Çalışma Soruları

1. **Histoloji** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Histoloji** ile **Bitki** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Mikrotom** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Mikrotom** ile **Yunanca** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
5. **Hematoksilen-Eozin Boyası** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
6. **Hematoksilen-Eozin Boyası** maddesinin «Boya solüsyonlarının hazırlanması» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
7. **Hematoksilen-Eozin Boyası** ile **Patoloji** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **Patoloji** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **Patoloji** maddesinin «Patolojinin tarihçesi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
10. **Patoloji** ile **Yunanca** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Histoloji**, **Mikrotom**, **Hematoksilen-Eozin Boyası**, **Patoloji** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Patoloji Laboratuvar Teknikleri Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Patoloji Laboratuvar Teknikleri: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Patoloji Laboratuvar Teknikleri: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Patoloji Laboratuvar Teknikleri: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Patoloji Laboratuvar Teknikleri: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Patoloji Laboratuvar Teknikleri: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Patoloji Laboratuvar Teknikleri: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
