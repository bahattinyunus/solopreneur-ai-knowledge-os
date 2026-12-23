[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 İnşaat Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Sivil mühendislik** | Civil engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 1.268.202 |
| 2 | **Asma köprü** | Suspension bridge | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Betonarme** | Reinforced concrete | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 151.306 |
| 4 | **Baraj** | Dam | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["İnşaat Mühendisliği"])
    B --> K1["Sivil mühendislik"]
    K1 -.-> K1_1("Mühendislik")
    K1 -.-> K1_2("Askeri mühendislik")
    B --> K2["Asma köprü"]
    K2 -.-> K2_1("Trafik")
    K2 -.-> K2_2("Kablo")
    B --> K3["Betonarme"]
    K3 -.-> K3_1("Beton")
    K3 -.-> K3_2("Çelik")
    B --> K4["Baraj"]
    K4 -.-> K4_1("Tarım")
    K4 -.-> K4_2("Modern")
```

---

## 1. Sivil mühendislik

![Sivil mühendislik](../../assets/lessons/civil_engineering.webp)

Sivil mühendislik, bir mühendislik dalıdır. Yollar, köprüler, kanallar, barajlar, havaalanları, kanalizasyon sistemleri, boru hatları, binalar, demiryolları, kamu işleri de dahil olmak üzere tasarım, inşaat ve bakım ile ilgilenir. Sivil mühendislik geleneksel olarak bir dizi alt disipline ayrılmıştır. Askeri mühendislik'ten sonra en eski ikinci mühendislik disiplini olarak kabul edilir. Sivil mühendislik, bayındırlık hizmetlerinden federal hükûmet kurumlarına kadar birçok kamu sektöründe yer alabilir.

**Maddenin ana başlıkları:** Sivil mühendislik dalları

**Komşu kavramlar:**

- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.
- [Askeri mühendislik](https://tr.wikipedia.org/wiki/Askeri_m%C3%BChendislik) — İstihkâm veya askerî mühendislik, savaşan birliklerin saldırısını kolaylaştıran, savunma gücünü artıran, yapı işleriyle uğraşan teknik askerî sınıftır.
- [Bayındırlık hizmetleri](https://tr.wikipedia.org/wiki/Bay%C4%B1nd%C4%B1rl%C4%B1k_hizmetleri) — Bayındırlık hizmetleri, devlet tarafından finanse edilen ve inşa edilen, büyük toplumda rekreasyon, istihdam ve sağlık ve güvenlik kullanımları için geniş bir altyapı projeleri kategorisidir.
- [Kamu sektörü](https://tr.wikipedia.org/wiki/Kamu_sekt%C3%B6r%C3%BC) — Kamu sektörü, çeşitli kamu hizmetlerinin sağlanması ile ilgili bir ekonomik sektördür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Sivil_m%C3%BChendislik) · CC BY-SA 4.0 — Görsel: Tennessee Valley Authority · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:TVA_engineers_monitoring_Tellico_Dam_model.jpg)*

---

## 2. Asma köprü

![Asma köprü](../../assets/lessons/suspension_bridge.webp)

Asma köprü, geniş açıklıkların aşılmasında en çok tercih edilen köprü tipi.

Asma köprüler geniş açıklıkların aşılmasını sağlayabilirler; ama ciddi bir sakıncaları vardır. Çok esnektirler ve trafik yükü (özellikle yükün açıklığı bir uçtan dörtte bir uzaklığa etkilediği durumlarda) büyük bir çökmeye yol açabilir. Bu yüzden, kablolara yardımcı olması için bir destek kirişi ya da bir kutu kiriş eklenir. Kablo tellerinin hem ucuz, hem de kiriş yapımında kullanılan çelikten daha dayanıklı olması, uzun açıklıklarda asma köprülerin yeğlenmesine neden olur. Orta uzunluktaki açıklıklardaysa, asma köprü yerine kuleleri ve gövdeyi birleştiren dayanakları bulunan kablo-askılı köprü yapılır..

**Maddenin ana başlıkları:** Başlıca asma köprüler

**Komşu kavramlar:**

- [Trafik](https://tr.wikipedia.org/wiki/Trafik) — Trafik, kara yollarında taşıtların ve yayaların hareketidir.
- [Kablo](https://tr.wikipedia.org/wiki/Kablo) — Kablo, elektrik akımı iletiminde kullanılan üzeri yalıtkan bir madde ile kaplı metalik bir iletken tel.
- [Çelik](https://tr.wikipedia.org/wiki/%C3%87elik) — Çelik, demir elementi ile genellikle %0,02 ila %2,1 oranlarında değişen karbon miktarının bileşiminden meydana gelen bir alaşımdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Asma_k%C3%B6pr%C3%BC) · CC BY-SA 4.0 — Görsel: Glabb · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:1915_%C3%87anakkale_Bridge1.JPG)*

---

## 3. Betonarme

![Betonarme](../../assets/lessons/reinforced_concrete.webp)

Betonarme, betonun çelik (donatı) kullanılarak güçlendirilmesiyle imal edilen yapı malzemesinin ismidir. Türkçeye Fransızcadan geçmiş bir mühendislik terimidir. Kelimenin Fransızca orijinali olan 'béton armé' kelimesi güçlendirilmiş beton anlamındadır.

Yapıda kullanılan betonarme elemanlar (kolon, kiriş, döşeme vb.) birtakım gerilmelere maruz kalırlar. Bunlar genel olarak basınç, çekme, kesme ve burulma etkileridir. Davranış itibarıyla gevrek olan beton, sünek çelik ile güçlendirilerek kompozit bir yapı malzemesi olan betonarme elde edilir. Bu güçlendirme ile açıklıkların daha küçük kesitlerle geçilmesi olanaklı olmuştur. Elemana yerleştirilen çeliğe sonradan veya önceden gerilme verilerek öngerilmeli/ardçekmeli beton elde edilir. Betonarme yapı elemanında bulunan beton ve çelik birlikte bu gerilmelere karşı koyarlar. Bu esnada beton, daha çok basınç gerilmelerini karşılar, çelik ise daha çok çekme gerilmelerini karşılar.

### 🔎 Paspayı

Paspayı (beton örtü tabakası), betonarme elemanlarda donatının dış yüzeyi ile betonun en dış yüzeyi arasında kalan mesafedir. Paspayının temel görevi, demir donatıları dış ortam etkilerinden (nem, yağmur, kimyasallar) koruyarak korozyon oluşumunu engellemek ve yapının yangın dayanımını artırmaktır. Ayrıca beton ile çelik arasındaki aderansın (kenetlenme) sağlanması için de hayati öneme sahiptir. Gerekli minimum paspayı kalınlığı, yapının maruz kalacağı çevresel etki sınıfına göre TS 500 ve benzeri yönetmeliklerde belirtilir.

**Maddenin ana başlıkları:** Tasarım Kuralları · Paspayı

**Komşu kavramlar:**

- [Beton](https://tr.wikipedia.org/wiki/Beton) — Beton, agrega malzemelerinin sıvı hâlde bulunan çimento ile bir araya getirilmesi ve bu çimentonun sertleşerek katılaşmasıyla oluşan kompozit bir yapı malzemesidir.
- [Çelik](https://tr.wikipedia.org/wiki/%C3%87elik) — Çelik, demir elementi ile genellikle %0,02 ila %2,1 oranlarında değişen karbon miktarının bileşiminden meydana gelen bir alaşımdır.
- [Donatı](https://tr.wikipedia.org/wiki/Donat%C4%B1) — Donatı, betonarme elemanı oluşturan iki asli unsurdan biridir.
- [Türkçe](https://tr.wikipedia.org/wiki/T%C3%BCrk%C3%A7e) — Türkçe ya da Türkiye Türkçesi, Güneydoğu Avrupa ve Batı Asya'da konuşulan, Türk dilleri dil ailesine ait sondan eklemeli bir dildir.
- [Fransızca](https://tr.wikipedia.org/wiki/Frans%C4%B1zca) — Fransızca (français [fʁɑ̃sɛ] veya langue française [lɑ̃ɡ fʁɑ̃sɛ:z]), Hint-Avrupa dil ailesinin bir Romen dilidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Betonarme) · CC BY-SA 4.0 — Görsel: Photos: Benutzer:Störfix. Combination: Florian.Arnd · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Talbruecke-Bruenn_2005-08-04.jpg)*

---

## 4. Baraj

![Baraj](../../assets/lessons/dam.webp)

Baraj, eski zamanlardan beri insanlığın su ihtiyacını karşılamak ve tarımsal alanların sulanması amacıyla inşa edilen su yapılarıdır. Günümüzün modern barajları stratejik öneme sahiplerdir. Çünkü;

Enerji üretiminde gelişmekte olan ülkelerde büyük pay sahibidirler.

Ülkenin tarımsal hayatı için büyük önem taşırlar.

Taşkın önleme amacıyla inşa edildiklerinden, yıkılmaları halinde büyük alanlarda su baskınları yaşanmaktadır.

Bir ülkenin enerji üretiminin en doğal ve en ucuz yoludur. Hidroelektrik enerji üreten barajlar, diğer enerji üretim türlerine göre daha çevrecilerdir. Yalnız son zamanlarda büyük barajların inşaları durdurulmuştur. Alansal olarak çok büyük barajlar, bulunduğu bölgenin iklimini değiştirmekte ve ekolojik dengeyi değiştirmektedirler.

Özellikle bol yağış alan yerlerde taşkın önleme amacıyla bağlamalar, barajlar ve göletler inşa edilmektedir.

Tarımsal arazilerin sulanması için büyük önem taşırlar. Barajlardan arazilere açılan kanallarla su taşınır.

### 🔎 Tarihi

Dünyadaki ilk barajın MÖ 4000'li yıllarda Mısır'da Nil Nehri üzerinde yapıldığı değerlendirilmektedir. 12 m yükseklik, 110 m uzunluğa sahip barajdan içme ve sulama suyu temin edilmekteydi. MÖ 2950-2750 arasında Nil Üzerinde Sadd-el Kafara barajı yapılmıştır. MÖ 200 yıllarında Çin'de hâlen kullanılmakta olan Tu-Kiang barajı inşa edilmiştir. Seylan ve Hindistan'da 2000 yıl evvel yapılmış barajlar bulunur. İlk kâgir baraj Urartular'ın Van tepelerinde 2700 yıl önce yaptığı Turna (Keşiş–Rusa) Gölü'dür.

### 🔎 Barajın bölümleri

Baraj gövdesi: Vadiyi kapatarak baraj gölü oluşumunu sağlayan yapıdır. Beton, kaya, toprak

Baraj gölü: Baraj gövdesinin gerisinde suların biriktiği kısımdır. Baraj gölünün boşaltılamayan bölümüne ölü hacim, kullanılabilen bölümüne faydalı hazne hacmi denilir.

Su alma yapısı: Barajdaki suyu almaya yarayan yapıdır.

Dip savak: Zorunlu olduğunda baraj gölünün tamamen boşaltılmasını sağlayan tesis.

Dolu savak: Barajın alamayacağı fazla gelen suların boşaltılmasına yarayan kanallardır. Üstten aşmalı, yandan çevirmeli ve kuyu tipi dolu savaklar uygulanır. Monticello Barajı'nda kuyu tipi dolu savak kullanılmıştır.

Çevirme (Derivasyon) tesisleri: Akarsu yatağı tabanında kuru zeminde çalışmayı sağlamak amaçlı, inşaat süresince akarsuyu yatağından uzaklaştıran açık veya kapalı iletim sistemleridir.

**Maddenin ana başlıkları:** Tarihi · Barajların yapım amacı · Barajın bölümleri[1] · Baraj türleri[1] · Barajlarda elektrik üretimi · Barajların çevresel etkileri

**Komşu kavramlar:**

- [Tarım](https://tr.wikipedia.org/wiki/Tar%C4%B1m) — Tarım veya ziraat, bitkisel ve hayvansal ürünlerin üretilmesi, bunların kalite ve verimlerinin yükseltilmesi, bu ürünlerin uygun koşullarda muhafazası, işlenip değerlendirilmesi ve pazarlanmasını ele alan bilim dalıdır.
- [Modern](https://tr.wikipedia.org/wiki/Modern) — Modern (Fransızca), Çağdaş (Türkçe), genellikle bir şeyin "yeni" ve "güncel olduğunu belirtmek için kullanılır.
- [Strateji](https://tr.wikipedia.org/wiki/Strateji) — Strateji (Fransızca stratégie) ya da izlem, bir ulusun veya uluslar topluluğunun, barış ve savaşta benimsenen politikalara destek vermek amacıyla politik, ekonomik, psikolojik ve askerî güçleri bir arada kullanma…
- [Enerji](https://tr.wikipedia.org/wiki/Enerji) — Fizikte enerji (Antik Yunanca ἐνέργεια (enérgeia) 'aktivite'den gelir), bir cisime veya fiziksel bir sisteme aktarılan, işin performansında ve ısı ve ışık biçiminde tanınabilen niceliksel özelliktir.
- [Taşkın](https://tr.wikipedia.org/wiki/Ta%C5%9Fk%C4%B1n) — Sel, genellikle kuru olan araziyi sular altında bırakan bir su taşkını olayıdır. "Akma halinde olan su" anlamına gelen kelime, gelgitin içeri akışına da uygulanabilmektedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Baraj) · CC BY-SA 4.0 — Görsel: Wiki Commons users Qurren at… · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Takato_Dam.jpg)*

---

## 📝 Çalışma Soruları

1. **Sivil mühendislik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Sivil mühendislik** maddesinin «Sivil mühendislik dalları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Sivil mühendislik** ile **Mühendislik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Asma köprü** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Asma köprü** maddesinin «Başlıca asma köprüler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Asma köprü** ile **Trafik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Betonarme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Betonarme** maddesinin «Tasarım Kuralları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Betonarme** ile **Beton** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Baraj** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Baraj** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Baraj** ile **Tarım** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Sivil mühendislik**, **Asma köprü**, **Betonarme**, **Baraj** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — İnşaat Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — İnşaat Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — İnşaat Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İnşaat Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — İnşaat Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — İnşaat Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — İnşaat Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
