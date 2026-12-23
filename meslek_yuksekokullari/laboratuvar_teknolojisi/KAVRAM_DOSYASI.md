[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Laboratuvar Teknolojisi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Laboratuvar** | Laboratory | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Santrifüj** | Centrifuge | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 22.529 |
| 3 | **Pipette** | Pipette | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 10.449 |
| 4 | **Spektrofotometri** | Spectrophotometry | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 45.305 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Laboratuvar Teknolojisi"])
    B --> K1["Laboratuvar"]
    K1 -.-> K1_1("Bilim")
    K1 -.-> K1_2("Teknoloji")
    B --> K2["Santrifüj"]
    K2 -.-> K2_1("Motor")
    K2 -.-> K2_2("Laboratuvar")
    B --> K3["Pipette"]
    K3 -.-> K3_1("Chemistry")
    K3 -.-> K3_2("Biology")
    B --> K4["Spektrofotometri"]
```

---

## 1. Laboratuvar

![Laboratuvar](../../assets/lessons/laboratory.webp)

Laboratuvar (halk dilinde lab), bilimsel veya teknolojik araştırmaların, deneylerin ve ölçümlerin kontrollü koşullarda gerçekleştirilmesini sağlayan tesistir. Laboratuvarlarda buluş ve keşifler, analizler, testler, adli araştırmalar, hammadde ve mamul malların kalite kontrolü yapılır. Laboratuvar çalışanına laborant denir. Ayrıca bilim adamları, bilgisayar bilimcileri, mühendisler, teknisyenler, kimyagerler, doktorlar, biyologlar ve diğer uzmanlar da laboratuvarda çalışabilir.

Laboratuvarlar, hastane ve tıbbi merkezler, sanayi ve imalat tesisleri, enstitü ve eğitim kurumları, kamu kurumları ve özgür ortamlarda kurulabilir.

**Maddenin ana başlıkları:** Laboratuvar türleri

**Komşu kavramlar:**

- [Bilim](https://tr.wikipedia.org/wiki/Bilim) — Bilim veya ilim, nedensellik, merak ve amaç besleyen, olguları ve iddiaları deney, gözlem ve düşünce aracılığıyla sistematik bir şekilde inceleyen entelektüel ve uygulamalı disiplinler bütünüdür.
- [Teknoloji](https://tr.wikipedia.org/wiki/Teknoloji) — Teknoloji ya da uygulayım bilimi, (Yunanca: τέχνη, tekno; "zanaat, beceri, el sanatları"; Yunanca: -λογία; -loji) İnsanlığın, içinde bulunduğu koşullarla baş etmedeki yetersizliğini gidermek üzere faydalanabileceği…
- [Araştırma](https://tr.wikipedia.org/wiki/Ara%C5%9Ft%C4%B1rma) — Araştırma, en genel tanımıyla, birtakım olguların ortaya çıkarılması ve bilgi birikiminin arttırılması için yapılan her türlü sistematik çalışmayı içeren çok yönlü incelemedir.
- [Deney](https://tr.wikipedia.org/wiki/Deney) — Bilimsel yönteme göre yapılan bir kuramın testi.
- [Tesis](https://tr.wikipedia.org/wiki/Tesis) — Tesis, bir şeyin yapıldığı veya bir aktivitenin kolaylaştırıldığı yerdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Laboratuvar) · CC BY-SA 4.0 — Görsel: Photograph by Mike Peel (www.mikepeel.net). · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:At_Manchester_2023_2023_006.jpg)*

---

## 2. Santrifüj

![Santrifüj](../../assets/lessons/centrifuge.webp)

Santrifüj, genellikle elektrikli bir motor yardımıyla sabit eksenli, dairesel dönme hareketi gerçekleştiren bir laboratuvar aletidir.

Santrifüj aletinin yüksek devir sayısı, içerisine yerleştirilen karışımların çökelme prensibine göre ayrılmasını sağlar. Ağır parçalar merkezkaç kuvveti yardımıyla tüpün alt kısmında toplanır (dairesel harekette dışarı doğru gider). Aynı mantıkla daha hafif parçalar tüpün üst kısmına doğru hareket eder (dairesel hareketin merkezine doğru yol alır). Süspansiyonlar veya emülsiyonlar bu şekilde kolaylıkla ayrılabilir. Örneğin kan, en üst kısmında serum, orta kısımda yağ, alt kısımda ise pıhtı kalacak şekilde ayrıştırabilir.

### 🔎 Tasarımı ve çeşitleri

Santrifüjde, istenen karışımın asılabileceği, sallanabilen seleler bulunur. Motor çalışmaya başlayınca tüpler yatay konuma yaklaşır.

Bir diğer tasarım şeklinde, tüplerin yerleştirileceği eğimli yataklar bulunur. Tüpler dönme esnasında açılarını korur.

**Maddenin ana başlıkları:** Tasarımı ve çeşitleri · Kullanım alanları

**Komşu kavramlar:**

- [Motor](https://tr.wikipedia.org/wiki/Motor) — Motor, herhangi bir enerji formunu (elektrik, kimyasal enerji, ısı vb.) alarak mekanik enerjiye, yani hareket enerjisine dönüştüren düzenektir.
- [Laboratuvar](https://tr.wikipedia.org/wiki/Laboratuvar) — Laboratuvar (halk dilinde lab), bilimsel veya teknolojik araştırmaların, deneylerin ve ölçümlerin kontrollü koşullarda gerçekleştirilmesini sağlayan tesistir.
- [Merkezkaç kuvveti](https://tr.wikipedia.org/wiki/Merkezka%C3%A7_kuvveti) — Newton mekaniğinde merkezkaç kuvveti, dönen bir referans çerçevesinde bakıldığında tüm nesneler üzerinde etkili gibi görünen bir eylemsizlik kuvvetidir ("hayali" veya "sözde" kuvvet olarak da adlandırılır).

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Santrif%C3%BCj) · CC BY-SA 4.0 — Görsel: Magnus Manske · CC BY 1.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tabletop_centrifuge.jpg)*

---

## 3. Pipette

![Pipette](../../assets/lessons/pipette.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A pipette, or pipet, is a type of laboratory tool commonly used in chemistry and biology to transport a measured volume of liquid, often as a media dispenser. Pipettes come in several designs for various purposes with differing levels of accuracy and precision, from single piece glass pipettes to more complex adjustable or electronic pipettes. Many pipette types work by creating a partial vacuum above the liquid-holding chamber and selectively releasing this vacuum to draw up and dispense liquid. Measurement accuracy varies greatly depending on the instrument.

The first simple pipettes were made of glass, such as Pasteur pipettes. Large pipettes continue to be made of glass; others are made of squeezable plastic for situations where an exact volume is not required.

During or prior to 1877, Joseph Lister (1827 – 1912) invented the first adjustable micropipette, consisting of a "pipette with a syringe" (photograph shown at right).

"...by means of this little syringe with a graduated disc and a piston rod in the form of a screw, graduated 2-100ths of a minim, by which means you can, with perfect precision, unit 1-100th of a minim, or 2-100ths, or any number you choose."

The micropipette was patented in 1957 by Dr Heinrich Schnitger (Marburg, Germany). The founder of the company Eppendorf, Dr. Heinrich Netheler, inherited the rights and started the commercial production of micropipettes in 1961.

The modern adjustable micropipette is a Wisconsin invention developed through interactions among several people, primarily inventor Warren Gilson and Henry Lardy, a professor of biochemistry at the University of Wisconsin–Madison.

### 🔎 History

The first simple pipettes were made of glass, such as Pasteur pipettes. Large pipettes continue to be made of glass; others are made of squeezable plastic for situations where an exact volume is not required.

During or prior to 1877, Joseph Lister (1827 – 1912) invented the first adjustable micropipette, consisting of a "pipette with a syringe" (photograph shown at right).

"...by means of this little syringe with a graduated disc and a piston rod in the form of a screw, graduated 2-100ths of a minim, by which means you can, with perfect precision, unit 1-100th of a minim, or 2-100ths, or any number you choose."

The micropipette was patented in 1957 by Dr Heinrich Schnitger (Marburg, Germany). The founder of the company Eppendorf, Dr. Heinrich Netheler, inherited the rights and started the commercial production of micropipettes in 1961.

### 🔎 Nomenclature

Although specific names exist for each type of pipette, in practice, any type can be referred to as a "pipette". Pipettes that dispense less than 1000 μL are sometimes distinguished as micropipettes.

The terms "pipette" and "pipet" are used interchangeably despite minor historical differences in their usage.

**Maddenin ana başlıkları:** History · Nomenclature · Common pipettes · Specialized pipettes · Calibration · Posture and injuries · Pipette stand · Alternatives

**Komşu kavramlar:**

- [Chemistry](https://en.wikipedia.org/wiki/Chemistry) — Chemistry is the scientific study of the properties and behavior of matter.
- [Biology](https://en.wikipedia.org/wiki/Biology) — Biology is the scientific study of life and living organisms.
- [Media dispenser](https://en.wikipedia.org/wiki/Media_dispenser) — A media dispenser or a culture media dispenser is a device for repeatedly delivering small fixed volumes (typically between 1 ml and 50 ml) of liquid such as a laboratory growth medium like molten agar or caustic or…
- [Accuracy and precision](https://en.wikipedia.org/wiki/Accuracy_and_precision) — Accuracy and precision are measures of observational error; accuracy is how close a given set of measurements is to the true value and precision is how close the measurements are to each other.
- [Vacuum](https://en.wikipedia.org/wiki/Vacuum) — A vacuum (pl.: vacuums or vacua) is space devoid of matter.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Pipette) · CC BY-SA 4.0 — Görsel: User:Squidonius, myself, and User:Beliason (assumed). · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pipette_gallery.jpg)*

---

## 4. Spektrofotometri

![Spektrofotometri](../../assets/lessons/spectrophotometry.webp)

Spektrofotometri, bir malzemenin yansıma veya iletim özelliklerinin dalga boyuna bağlı olarak nicel ölçümüyle ilgilenen bir elektromanyetik spektroskopi dalıdır. Spektrofotometri, farklı dalga boylarında bir ışık demetinin yoğunluğunu ölçebilen spektrofotometreler olarak bilinen fotometreler kullanır. Spektrofotometri en yaygın olarak morötesi, görünür ve kızılötesi radyasyona uygulansa da, modern spektrofotometreler, x-ışını, ultraviyole, görünür, kızılötesi veya mikrodalga dalga boyları dahil olmak üzere elektromanyetik spektrumun geniş alanlarını inceleyebilir.

Spektrofotometri, renkli bileşiklerin ne kadar ışık emdiğine bağlı olarak moleküllerin nicel analizine dayanan bir araçtır. Spektrofotometrelerin önemli özellikleri arasında spektral bant genişliği (test örneğinden geçirebileceği renk aralığı), örnek geçirgenlik yüzdesi, örnek emiliminin logaritmik aralığı ve bazen de yansıma yüzdesi ölçümü yer alır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Spektrofotometri) · CC BY-SA 4.0 — Görsel: Skorpion87 · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Spektrofotometri.jpg)*

---

## 📝 Çalışma Soruları

1. **Laboratuvar** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Laboratuvar** maddesinin «Laboratuvar türleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Laboratuvar** ile **Bilim** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Santrifüj** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Santrifüj** maddesinin «Tasarımı ve çeşitleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Santrifüj** ile **Motor** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Pipette** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Pipette** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Pipette** ile **Chemistry** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Spektrofotometri** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Laboratuvar**, **Santrifüj**, **Pipette**, **Spektrofotometri** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Laboratuvar Teknolojisi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Laboratuvar Teknolojisi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Laboratuvar Teknolojisi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Laboratuvar Teknolojisi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Laboratuvar Teknolojisi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Laboratuvar Teknolojisi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Laboratuvar Teknolojisi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
