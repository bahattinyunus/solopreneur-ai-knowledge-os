[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Zihin Mimarisi — Kavram Dosyası

> Bu dosya bölümün 3 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Loci Metodu** | Method of loci | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Hipokampus** | Hippocampus | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 235.015 |
| 3 | **Bilişsel bilim** | Cognitive science | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 919.917 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Zihin Mimarisi"])
    B --> K1["Loci Metodu"]
    K1 -.-> K1_1("Latince")
    K1 -.-> K1_2("Belâgat")
    B --> K2["Hipokampus"]
    K2 -.-> K2_1("Temporal lob")
    K2 -.-> K2_2("Hafıza")
    B --> K3["Bilişsel bilim"]
    K3 -.-> K3_1("Biliş")
    K3 -.-> K3_2("Zihin")
```

---

## 1. Loci Metodu

![Loci Metodu](../../assets/lessons/method_of_loci.webp)

Loci Yöntemi (Latince locusun yani yerin çoğulu), hafıza sarayı veya zihin sarayı tekniği diye de geçer, Kadim Roma ve Yunan belâgat anlaşmalarında benimsenmiş bir nimonik cihazdır (anonim Rhetorica ad Herennium, Cicero'nun De Oratore ve Quintilian'ın Institutio Oratoriasında). Basitçe, bilgi organize etmek ve hatırlamak için görselleştirmeyi kullanan bir hafıza geliştirme metodu. Birçok hafıza müsabakası şampiyonları suratları, rakamları ve kelimeler listelerini hatırlamak için bu tekniği kullandıklarını iddia ederler. Bu şampiyonların başarıları beyin yapısı veya zeka ile fazla alakası yok, beyinlerinin uzamsal öğrenme ile alakası olan bölgelerini kullanma teknikleri ile alakası vardır.

**Komşu kavramlar:**

- [Latince](https://tr.wikipedia.org/wiki/Latince) — Latince (lingua Latina veya Latinum), Hint-Avrupa dillerinin İtalik koluna ait klasik bir dildir.
- [Belâgat](https://tr.wikipedia.org/wiki/Bel%C3%A2gat) — Retorik ya da eski ismiyle Belagat, etkileyici ve ikna edici konuşma sanatıdır.
- [Nimonik](https://tr.wikipedia.org/wiki/Nimonik) — Nimonik (İngilizce: mnemonic, okunurken "m" düşer, Türkçe: Belleç) hafızaya yardımcı bir öğrenme tekniğidir.
- [Cicero](https://tr.wikipedia.org/wiki/Cicero) — Marcus Tullius Cicero (Türkçe telaffuz: [ˈtʃi.tʃe.ɾo]; Latince telaffuz: [ˈmaːrkʊs ˈtʊlli.ʊs ˈkɪkɛroː]; MÖ 3 Ocak 106 - MÖ 7 Aralık 43), Romalı bir devlet adamı, avukat, bilgin, filozof, hatip, yazar ve Akademik…
- [Quintilian](https://tr.wikipedia.org/wiki/Quintilian) — Marcus Fabius Quintilianus (Calahorra, y. 30 - yaklaşıky.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Loci_Metodu) · CC BY-SA 4.0 — Görsel: Cesare Maccari · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cicero_Denounces_Catiline_in_the_Roman_Senate_by_Cesare_Maccari.png)*

---

## 2. Hipokampus

![Hipokampus](../../assets/lessons/hippocampus.webp)

Hipokampus, beynin medial temporal lobunda yer alan, hafıza ve yön bulmada önemli rolü olan bölge. Bir gri cevher tabakası olup, lateral ventrikülün alt boynuz tabanı boyunca uzanır. Filogenetik olarak en eski beyin kısımlarındandır.

Hipokampus, hareketlerin davranış biçimine dönüşmesinde önemli role sahip bulunan limbik sistemde rol alır. Ayrıca hafıza ve özellikle de kısa süreli hafıza üzerinde rolü vardır. Uzaysal yön bulmada da etkilidir. Beynin hafıza ve yön bulma ile ilgili bu bölgesine şekil olarak deniz atına benzediği için Yunanca denizatı anlamına gelen hippocampus (Yunanca: ιππος, hippos = at, καμπος, kampos = deniz) adı verilmiştir.

Alzheimer hastalığında hipokampus beyinde ilk etkilenen yerlerden biri olur. Bu nedenle hafıza bozuklukları ve dezorientasyon erken belirtilerdir. Oksijen yetmezliği, medial temporal lob epilepsisi ve ensefalit de hipokampus hasarına yol açabilir.

Deney hayvanlarında hipokampusun uzay hafızası ve yön bulmadaki rolüyle ilgili çok sayıda çalışma yapılmıştır. Hayvanlar yaşam çevrelerindeki bildik yerlerden geçerken hipokampus nöronlarının aktif hale geçerek aksiyon potansiyelleri oluşturdukları gözlenmiştir.

Hipokampusta değişik nöron tipleri çok düzgün biçimde yerleştiğinden bu organ sıklıkla nörofizyoloji çalışmalarında bir model olarak kullanılmıştır. Uzun süreli potansiyasyon olarak bilinen nöroplastisite ilk olarak bu yapıda saptanmış ve incelenmiştir. Bu olgunun hafıza oluşumundaki temel sinirsel mekanizma olduğuna inanılmaktadır.

### 🔎 Fonksiyon

Tarihsel olarak, bir süre hipokampusun koku alma ile ilgili bir merkez olduğu düşünüldü. Buna neden olan, olfaktör bulbustan direkt sinir lifleri aldığına dair sonradan yanlışlığı gösterilen inanıştı. İlerleyen yıllarda hipokampusla ilgili yayınlarda, inhibisyon, hafıza ve uzay kavramları ön plana çıktı. Davranış inhibisyonu teorisi günümüzde gözden düşmüştür. Tedavi amacıyla hipokampusu çıkarılan bir hastada ciddi anterograd ve kısmi retrograd amnezi gelişmesi hafıza işlevini ön plana çıkarmıştır. Bu hasta ameliyat sonrasında yeni hafıza oluşturamaz hale gelmişti, ameliyattan hemen önceki döneme ait hiçbir şeyi hatırlayamıyordu, ancak yıllar öncesine ait hatıralar etkilenmemişti. Bu olgu tıp dünyasında olağanüstü bir ilgi uyandırdı ve H.M. isimli hasta tarihte en geniş ölçüde araştırılan kişi haline geldi.

**Maddenin ana başlıkları:** Fonksiyon

**Komşu kavramlar:**

- [Temporal lob](https://tr.wikipedia.org/wiki/Temporal_lob) — Temporal lob, memelilerin beynindeki serebral korteksin dört ana lobundan biridir.
- [Hafıza](https://tr.wikipedia.org/wiki/Haf%C4%B1za) — Bellek ya da hafıza, yaşananları, öğrenilen konuları, bunların geçmişle ilişkisini bilinçli olarak zihinde saklama gücüdür.
- [Filogenetik](https://tr.wikipedia.org/wiki/Filogenetik) — Filogenetik, biyolojide çeşitli organizma grupları (örneğin türler veya topluluklar) arasındaki evrimsel ilişkinin araştırmasıdır.
- [Beyin](https://tr.wikipedia.org/wiki/Beyin) — Beyin (Eski Türkçede meñi, Orta Türkçede mengi ya da meyin), sinir sisteminin merkezi olarak hizmet eden bir organıdır.
- [Limbik sistem](https://tr.wikipedia.org/wiki/Limbik_sistem) — Limbik sistem, talamusun her iki yanında, serebrum'un sağ altında bulunan beyin yapılarının tümü.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Hipokampus) · CC BY-SA 4.0 — Görsel: Henry Vandyke Carter · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gray739-emphasizing-hippocampus.png)*

---

## 3. Bilişsel bilim

![Bilişsel bilim](../../assets/lessons/cognitive_science.webp)

Bilişsel bilim, zihin ve zekânın işleyişini ele alan, zeki sistemlerin dinamiklerini ve yapılarını araştıran disiplinler arası bir yaklaşımdır. Çok geniş bir alanı kapsamasından ötürü bilişsel bilim alanında çalışan araştırmacıların bilişsel psikoloji, dil bilimi, sinir bilimi, yapay zekâ, antropoloji ve felsefe gibi alanlarda temel bilgilere sahip olması beklenir.

Bilişin (geniş anlamda) doğasını, görevlerini ve işlevlerini inceler. Bilişsel bilimciler, sinir sisteminin bilgiyi (information) nasıl temsil ettikleri (represent), işledikleri (process) ve dönüştürdükleri (transform) üzerinde durarak zekayı ve davranışı araştırır. Bilişsel bilimcilerin ilgilendikleri zihinsel fakülteler (mental faculties) dil, algı, hafıza, dikkat, akıl yürütme ve duyguyu içerir. Bu fakülteleri anlamak için bilişsel bilimciler dilbilim, psikoloji, yapay zeka, felsefe, nörobilim ve antropoloji gibi alanlardan yararlanır. Bilişsel bilimin tipik bir analizi öğrenmeden karar vermeye ve mantığa; nöral ağlardan modüler beyin organizasyonuna kadar, pek çok organizasyon seviyesini kapsar. Bilişsel bilimin en temel mefhumlarından biri "düşünme, en iyi şekilde, zihindeki temsili yapılar (representational structures) ve onlar üzerinde gerçekleşen işlemsel (computational) süreçler açısından anlaşılabilir.”dir.

Bilişsel bilim insanlarda, hayvanlarda ve makinelerdeki bilişin disiplinlerarası çalışılmasıdır. Psikoloji, bilgisayar bilimi, nörobilim, antropoloji, dilbilim ve felsefenin geleneksel disiplinlerini bir araya getirir. Bilişsel bilimin amacı, zihnin ve öğrenmenin daha iyi anlaşılmasının zeki araçlar geliştirmemize yol açacağı umuduyla zekanın temel prensiplerini anlamaktır.

### 🔎 İlkeler

Bilişsel bilimin temel ilkelerinden biri “zihnin/beynin tam olarak kavranması tek bir seviyenin çalışılması ile mümkün olamaz”dır. Bir telefon numarasını ezberlemek ve daha sonra onu hatırlamak bir misal olabilir. Zihinsel bir süreci anlamak için kullanılabilecek yaklaşımlardan biri doğrudan veya natüralistik gözlem ile davranışı incelemek olabilir. Örneğin, birisine bir telefon numarası sunulur ve bir süre sonra bu kişiden sunulan telefon numarasını hatırlaması istenilebilir; daha sonrasında cevabının doğruluğu ölçülebilir. Bilişsel beceriyi ölçmek için kullanılabilecek bir diğer yaklaşım ise kişinin telefon numarasını hatırlamaya çalışıyorken ateşlenen nöronlarını incelemek olabilir. Bu iki deneyden hiçbiri, kendi başlarına, bir telefon numarasını hatırlama sürecinin nasıl gerçekleştiğini tam olarak açıklayamaz.

### 🔎 Kapsamı

Bilişsel bilim bilişe dair geniş bir yelpazedeki konuları kapsıyor. Fakat, bilişsel bilimin, zihnin doğası ve süreçleriyle ilgili olabilecek her şeyle eşit düzeyde ilgilenmediğini ayrımsamak gerekir. Filozoflar arasında, klasik kognitivistler (classical cognitivists) sosyal ve kültürel faktörleri, duyguyu, bilinci, hayvan bilişini, karşılaştırmalı ve evrimsel psikoloji çalışmalarını nispeten önemsiz görürler. Ancak davranışçılığın yavaş yavaş popülerliğini yitirmesiyle beraber, duygulanım (affect) ve duygular (emotions) gibi içsel durumları da, farkındalık ve örtük dikkat (covert attention) gibi konular kadar çalışmak mümkün olmuştur. Örneğin, durumsal ve bedenleşmiş biliş (situated and embodied cognition) teorileri çevrenin etkilerini ve bedenin bilişteki rolünü de dikkate alır.

**Maddenin ana başlıkları:** İlkeler · Kapsamı · Araştırma Metotları · Tarihi · Bazı Önemli Araştırmacılar

**Komşu kavramlar:**

- [Biliş](https://tr.wikipedia.org/wiki/Bili%C5%9F) — Bilişsellik (ya da biliş veya kognisyon) aralarında dikkat, bellek, dil kullanma ve anlama, öğrenme, değerlendirme, sorun çözme ve karar verme gibi zihinsel yetileri oluşturan bir kümeyi tanımlamada kullanılan bilimsel…
- [Zihin](https://tr.wikipedia.org/wiki/Zihin) — Zihin ya da bilinç; düşüncenin, algılamanın, belleğin, duygunun, isteğin ve düşlemenin belirli bileşimlerinde ortaya çıkan bilinç ve zekânın kolektif görünümlerini kapsar.
- [Zekâ](https://tr.wikipedia.org/wiki/Zek%C3%A2) — Zekâ ya da psikolojide anlak, zihnin öğrenme, öğrenilenden yararlanabilme, yeni durumlara uyabilme ve yeni çözüm yolları bulabilme yeteneğidir.
- [Bilişsel psikoloji](https://tr.wikipedia.org/wiki/Bili%C5%9Fsel_psikoloji) — Bilişsel psikoloji, düşünme, hissetme, öğrenme, anımsama, karar verme, dil, problem çözme ve yargılama gibi zihinsel süreçlerin en geniş anlamda incelenmesidir.
- [Psikoloji](https://tr.wikipedia.org/wiki/Psikoloji) — Psikoloji veya ruh bilimi, davranışları ve zihinsel süreçleri inceleyen bilimdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bili%C5%9Fsel_bilim) · CC BY-SA 4.0 — Görsel: Hexagonwithdiagonals.svg: Charles Lowe Human.svg: created by NASA… · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cognitive_Science_Hexagon.svg)*

---

## 📝 Çalışma Soruları

1. **Loci Metodu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Loci Metodu** ile **Latince** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Hipokampus** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Hipokampus** maddesinin «Fonksiyon» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Hipokampus** ile **Temporal lob** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Bilişsel bilim** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Bilişsel bilim** maddesinin «İlkeler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Bilişsel bilim** ile **Biliş** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Loci Metodu**, **Hipokampus**, **Bilişsel bilim** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Zihin Mimarisi Terminolojisi, Bilişsel Ergonomi ve Akademik Hazırlık](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Zihin Mimarisi Temel Aksiyomları: Bilişsel Yük, Çift Sistem ve Bayesci İnanç Güncellemesi](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Çekirdek Kuram ve Uygulama: Zettelkasten Topolojisi, Feynman Sentezi ve FSRS Bellek Mühendisliği](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İleri Uzmanlık ve Proje Tasarımı: Yapay Zeka Destekli İkinci Beyin ve Graph-RAG PKM Mimarisi](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Polimatik Bilişsel Mimari, İkinci Beyin (PKM) ve Yüksek Kaldıraçlı Zihin Sistemleri](04_Arastirma_ve_Bitirme/arastirma_polimatik_bilissel_mimari_ve_ikinci_beyin.md)
- [Lisansüstü ve Akademik Kariyer — Lisansüstü Literatür, Seminal Makaleler ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Endüstriyel Standartlar, Kurumsal Bilgi Yönetimi ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
