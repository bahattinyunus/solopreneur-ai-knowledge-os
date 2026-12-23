[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Basım ve Yayın Teknolojileri — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Matbaacılık** | Printing | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Ofset baskı** | Offset printing | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 2.663 |
| 3 | **Baskı makinesi** | Printing press | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 2.914 |
| 4 | **Movable type** | Movable type | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Basım ve Yayın Teknolojileri"])
    B --> K1["Matbaacılık"]
    K1 -.-> K1_1("Kâğıt")
    K1 -.-> K1_2("Baskı makinesi")
    B --> K2["Ofset baskı"]
    K2 -.-> K2_1("Baskı")
    K2 -.-> K2_2("Mürekkep")
    B --> K3["Baskı makinesi"]
    K3 -.-> K3_1("Matbaacılık")
    K3 -.-> K3_2("Ofset baskı")
    B --> K4["Movable type"]
    K4 -.-> K4_1("Movable Type")
    K4 -.-> K4_2("Technology")
```

---

## 1. Matbaacılık

![Matbaacılık](../../assets/lessons/printing.webp)

Matbaacılık ya da basımcılık, metin ve görüntülerin genellikle kâğıt gibi yüzeyler üzerine basılarak çoğaltılma işidir.

Çinliler, MÖ 13. yüzyıldan beri belgeleri damgalamak için mühürler kullanıyorlardı. Çin mühürlerinin erken tipi Shang Hanedanlığı'nın sonlarında (MÖ 1600 - 1100) ortaya çıktığından beri, mühürlerin belirli unsurları ve mühürlü çerçeve tamamen gelişmiştir ve mühürlerin evrimi ve kullanımı hiç durmamıştır. Bu nedenle Çin'de matbaanın erken dönem keşfi sürpriz olmamıştır. Matbaanın ilk kez kullanılması Uzak Doğu’da başlamıştır. İlk matbaa, ağaç oyma tekniği kullanarak, MS 593'te Çin'de kurulmuş, ilk basılı gazete de MS 700'de Pekin'de çıkmıştır. Dokuzuncu yüzyılda, Çin'de ilk basılı kitap, şu an İngiliz Kütüphanesi’de bulunan 11 Mayıs 868 tarihli Diamond Sutra’dır.

8. yüzyılda Japonya’da baskı yapıldığı, İmparatoriçe Shotoko'nun Budizm’in kutsal metinlerini Sanskrit dilinde Çin alfabesiyle bastırdığı bilinmektedir. Bilinen en eski eksiksiz basma kitap olan Tianemmen ruloları Çin'de 868'de basılmıştır. İlk kez tek tek harfler dökerek baskı yapmayı da 1040 yıllarında Bi Sheng adında Çinli bir demircinin dökme harfler kullanarak denediği bilinmektedir.

Kore’de, 1377'de Goryeo Hanedanlığı döneminde basılmış ve hareketli metal tipiyle basılmış dünyanın en eski mevcut kitabı Jikji (Korece telaffuz: [tɕiktɕ͈i])’dir. Jikji "Büyük Budist Rahiplerin Zen Öğretileri Antolojisi" olarak çevrilebilecek bir Kore Budist belgesinin kısaltılmış başlığıdır. Jikji, Johannes Gutenberg'in bastığı ilk kitap "42 Satırlı Kutsal Kitap ya da diğer ismiyle Mazarin Kutsal Kitabı"ndan 78 yıl önce, Heungdeok Tapınağı'nda yayımlamıştır.

### 🔎 Tarihi

Çinliler, MÖ 13. yüzyıldan beri belgeleri damgalamak için mühürler kullanıyorlardı. Çin mühürlerinin erken tipi Shang Hanedanlığı'nın sonlarında (MÖ 1600 - 1100) ortaya çıktığından beri, mühürlerin belirli unsurları ve mühürlü çerçeve tamamen gelişmiştir ve mühürlerin evrimi ve kullanımı hiç durmamıştır. Bu nedenle Çin'de matbaanın erken dönem keşfi sürpriz olmamıştır. Matbaanın ilk kez kullanılması Uzak Doğu’da başlamıştır. İlk matbaa, ağaç oyma tekniği kullanarak, MS 593'te Çin'de kurulmuş, ilk basılı gazete de MS 700'de Pekin'de çıkmıştır. Dokuzuncu yüzyılda, Çin'de ilk basılı kitap, şu an İngiliz Kütüphanesi’de bulunan 11 Mayıs 868 tarihli Diamond Sutra’dır.

8. yüzyılda Japonya’da baskı yapıldığı, İmparatoriçe Shotoko'nun Budizm’in kutsal metinlerini Sanskrit dilinde Çin alfabesiyle bastırdığı bilinmektedir.

### 🔎 Teknikler

Formaları birleştirmek için kitabın sırtına tutkal sürülerek formaları dikilmeden bağlanan cilt şekli dört kenardan kesilerek ve sırtlarından plastik tutkalla formalar birbirine yapıştırılır. Tülbent ya da tel kullanarak cildin sırt yüzeyi daha dayanıklı hale getirilebilir. Türkiye'de Amerikan Cilt türü olarak tanımlanan kitaplar gündelik hayatta sürekli kullanmadığımız karton kapakla ciltlenmiş olan kitaplardır. Makinede harmanı çekilerek, özel tırtıllı bıçaklarla formaların sırt kısmı tıraşlanır. Kapağın takılıp preslenmesi için sırt kısmına tutkal sürülür. Daha hızlı üretmek ve daha ucuz olması için kullanılır, ancak kuşe kağıtların ciltlenmesi için uygun değildir.

Baskı işlemi yapılırken, boya parçalarından ya da kağıdın tozundan oluşan ve bu yüzden imaj bozukluğuna sebep olan küçük noktadır.

**Maddenin ana başlıkları:** Tarihi · Baskı türleri · Teknikler · Modern matbaacılıkta iş akışı

**Komşu kavramlar:**

- [Kâğıt](https://tr.wikipedia.org/wiki/K%C3%A2%C4%9F%C4%B1t) — Kâğıt, çoğunlukla yazma işlemlerinde kullanılan, üzerine baskı ya da çizim yapılabilen veya ambalaj amacıyla kullanılan ince malzemedir.
- [Baskı makinesi](https://tr.wikipedia.org/wiki/Bask%C4%B1_makinesi) — Baskı makinası kâğıt ya da kumaş gibi bir yüzey üzerine, boya taşıyan bir başka yüzey ile mekanik baskı uygulayarak görüntüyü aktaran, matbaacılığın temel aracıdır.
- [Ofset baskı](https://tr.wikipedia.org/wiki/Ofset_bask%C4%B1) — Ofset baskı, dolaylı bir düz baskı işlemi olup kitap, gazete, reklam ve ambalaj baskısında en yaygın kullanılan baskı tekniğidir.
- [Üç boyutlu baskı](https://tr.wikipedia.org/wiki/%C3%9C%C3%A7_boyutlu_bask%C4%B1) — Üç boyutlu baskı; sanal ortamda tasarlanmış bir nesnenin polimer, kompozit veya reçine gibi malzemeler kullanılarak, ısıl ya da kimyasal yöntemlerle katı bir forma dönüştürülmesi sürecidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Matbaac%C4%B1l%C4%B1k) · CC BY-SA 4.0 — Görsel: Esquivalience · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Collage_of_printing.png)*

---

## 2. Ofset baskı

![Ofset baskı](../../assets/lessons/offset_printing.webp)

Ofset baskı, dolaylı bir düz baskı işlemi olup kitap, gazete, reklam ve ambalaj baskısında en yaygın kullanılan baskı tekniğidir. Endirekt baskı işlemlerinde baskı kalıbı ve baskı altı malzemesi birbiriyle temas etmez. Mürekkep önce bir blanket silindirine, ardından da baskı altı malzemesine aktarılır. Bu sayede baskı kalıbı korunur ve kağıt, karton, plastik (filmler), cam ve seramik, metal levhalar ve susuz ofset baskı sayesinde DVD'ler gibi çok çeşitli baskı altı malzemelerine baskı yapılabilir.

Ofset baskı, 1904 yılında Amerikalı Ira W. Rubel tarafından icat edildi.

İmaj kalıp üzerine fotogrofik yöntemlerle aktarılır. Baskı yapılacak ve yapılmayacak alanlar arasındaki fark kimyasal yolla elde edilir ve klişe yüzeyinde yükseklik farkı meydana getirilmez. Tabaka ofset baskı makinelerinin her bir ünitesinde kalıp silindiri, blanket, basınç silindiri, mürekkep ve su tatbik sistemleri bulunur.

Ofset ismi Türkçeye İngilizcedeki "OFF-SET" kelimesinden geçmiştir. Sırasıyla mürekkebin dolaylı yolla kauçuk vasıtasıyla kağıda geçmesi demektir.

Her türlü belli gramaja kadar kâğıt nevi materyal üzerine baskı sonucu alması mümkündür.

Ofset sistemi aslında taş baskı sistemine benzer, ancak kalıp üzerindeki yükseklik farklarından yararlanmaz. Kalıp yüzeyi düzdür. (Yüzey üzerinde çok küçük bir emülsiyon tabakası kalınlığı farkı vardır ancak bu kalınlık görüntü oluşturmada etkin değildir) Kalıp yüzeyinde emülsiyon olan yani basılacak alanlar ve emülsiyon olamayan basılmayacak alanlar vardır. İş olan yani basılacak alanlar emilsüyon tabakasıyla kaplıdır. İş olmayan alanlarda ise emülsiyon tabakası yoktur.

### 🔎 Uygulanması

İmaj kalıp üzerine fotogrofik yöntemlerle aktarılır. Baskı yapılacak ve yapılmayacak alanlar arasındaki fark kimyasal yolla elde edilir ve klişe yüzeyinde yükseklik farkı meydana getirilmez. Tabaka ofset baskı makinelerinin her bir ünitesinde kalıp silindiri, blanket, basınç silindiri, mürekkep ve su tatbik sistemleri bulunur.

Ofset ismi Türkçeye İngilizcedeki "OFF-SET" kelimesinden geçmiştir. Sırasıyla mürekkebin dolaylı yolla kauçuk vasıtasıyla kağıda geçmesi demektir.

Her türlü belli gramaja kadar kâğıt nevi materyal üzerine baskı sonucu alması mümkündür.

Ofset sistemi aslında taş baskı sistemine benzer, ancak kalıp üzerindeki yükseklik farklarından yararlanmaz. Kalıp yüzeyi düzdür.

Günümüzde artık kalıp aşamasında ara eleman olan film ve aydınger kalkmış ve dolaysız olan bilgisayardan kalıba pozlandırma Computer to plate (CTP) tekniği kullanılmaktadır.

**Maddenin ana başlıkları:** Uygulanması

**Komşu kavramlar:**

- [Baskı](https://tr.wikipedia.org/wiki/Bask%C4%B1) — Baskı, en genel anlamda, bireylerin kişisel özgürlüklerini engelleyen, onları kendi iradeleri ve istekleri hilafına düşünmeye ve davranmaya itmeyi hedefleyen bir fiil ve suç unsurudur.
- [Mürekkep](https://tr.wikipedia.org/wiki/M%C3%BCrekkep) — Mürekkep çeşitli renklendirici ya da boyalar kullanılarak üretilmiş akışkan bir maddedir.
- [Taş baskı](https://tr.wikipedia.org/wiki/Ta%C5%9F_bask%C4%B1) — Taş baskı ya da litografi/litografya, kireç taşı üzerine yağlı mürekkeple çizilmiş şekil ve yazıların basım sanatı.
- [Baskı makinesi](https://tr.wikipedia.org/wiki/Bask%C4%B1_makinesi) — Baskı makinası kâğıt ya da kumaş gibi bir yüzey üzerine, boya taşıyan bir başka yüzey ile mekanik baskı uygulayarak görüntüyü aktaran, matbaacılığın temel aracıdır.
- [Matbaacılık](https://tr.wikipedia.org/wiki/Matbaac%C4%B1l%C4%B1k) — Matbaacılık ya da basımcılık, metin ve görüntülerin genellikle kâğıt gibi yüzeyler üzerine basılarak çoğaltılma işidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ofset_bask%C4%B1) · CC BY-SA 4.0 — Görsel: Sven Teschke · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:DE-Zeitungsrollenoffsetdruck_by_Steschke.jpg)*

---

## 3. Baskı makinesi

![Baskı makinesi](../../assets/lessons/printing_press.webp)

Baskı makinası kâğıt ya da kumaş gibi bir yüzey üzerine, boya taşıyan bir başka yüzey ile mekanik baskı uygulayarak görüntüyü aktaran, matbaacılığın temel aracıdır.

**Komşu kavramlar:**

- [Matbaacılık](https://tr.wikipedia.org/wiki/Matbaac%C4%B1l%C4%B1k) — Matbaacılık ya da basımcılık, metin ve görüntülerin genellikle kâğıt gibi yüzeyler üzerine basılarak çoğaltılma işidir.
- [Ofset baskı](https://tr.wikipedia.org/wiki/Ofset_bask%C4%B1) — Ofset baskı, dolaylı bir düz baskı işlemi olup kitap, gazete, reklam ve ambalaj baskısında en yaygın kullanılan baskı tekniğidir.
- [Üç boyutlu baskı](https://tr.wikipedia.org/wiki/%C3%9C%C3%A7_boyutlu_bask%C4%B1) — Üç boyutlu baskı; sanal ortamda tasarlanmış bir nesnenin polimer, kompozit veya reçine gibi malzemeler kullanılarak, ısıl ya da kimyasal yöntemlerle katı bir forma dönüştürülmesi sürecidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bask%C4%B1_makinesi) · CC BY-SA 4.0 — Görsel: International Printing Museum · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gutenberg_press.png)*

---

## 4. Movable type

![Movable type](../../assets/lessons/movable_type.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Movable type (US English; moveable type in British English) is the system and technology of printing and typography that uses movable components to reproduce the elements of a document (usually individual alphanumeric characters or punctuation marks) usually on the medium of paper.

The world's first movable type printing technology for paper books was made of porcelain materials and was invented around 1040 AD in China during the Northern Song dynasty by the inventor Bi Sheng (990–1051). The earliest printed paper money with movable metal type to print the identifying code of the money was made in 1161 during the Song dynasty. In 1193, a book in the Song dynasty documented how to use the copper movable type. The oldest extant book printed with movable metal type, Jikji, was printed in Korea in 1377 during the Goryeo dynasty.

The spread of both movable-type systems was, to some degree, limited to primarily East Asia. The creation of the printing press in Europe may have been influenced by various sporadic reports of movable type technology brought back to Europe by returning business people and missionaries to China, or it may have been an independent invention. Some of these medieval European accounts are still preserved in the library archives of the Vatican and Oxford University among many others.

Around 1450, German goldsmith Johannes Gutenberg invented the metal movable-type printing press, along with innovations in casting the type based on a matrix and hand mould. The small number of alphabetic characters needed for European languages was an important factor.

### 🔎 Overview

The world's first movable type printing technology for paper books was made of porcelain materials and was invented around 1040 AD in China during the Northern Song dynasty by the inventor Bi Sheng (990–1051). The earliest printed paper money with movable metal type to print the identifying code of the money was made in 1161 during the Song dynasty. In 1193, a book in the Song dynasty documented how to use the copper movable type. The oldest extant book printed with movable metal type, Jikji, was printed in Korea in 1377 during the Goryeo dynasty.

The spread of both movable-type systems was, to some degree, limited to primarily East Asia. The creation of the printing press in Europe may have been influenced by various sporadic reports of movable type technology brought back to Europe by returning business people and missionaries to China, or it may have been an independent invention.

### 🔎 Precursors to movable type

The technique of imprinting multiple copies of symbols or glyphs with a master type punch made of hard metal first developed around 3000 BC in ancient Sumer. These metal punch types can be seen as precursors of the letter punches adapted in later millennia to printing with movable metal type. Cylinder seals were used in Mesopotamia to create an impression on a surface by rolling the seal on wet clay.

Seals and stamps may have been precursors to movable type. The uneven spacing of the impressions on brick stamps found in the Mesopotamian cities of Uruk and Larsa, dating from the 2nd millennium BC, has been conjectured by some archaeologists as evidence that the stamps were made using movable type. The enigmatic Minoan Phaistos Disc of c.

**Maddenin ana başlıkları:** Overview · Precursors to movable type · History · Type-founding · Typesetting · Metal type combined with other methods

**Komşu kavramlar:**

- [Movable Type](https://en.wikipedia.org/wiki/Movable_Type) — Movable Type is a weblog publishing system developed by the company Six Apart.
- [Technology](https://en.wikipedia.org/wiki/Technology) — Technology is the application of conceptual knowledge to achieve practical goals, especially in a reproducible way.
- [Printing](https://en.wikipedia.org/wiki/Printing) — Printing is a process for mass reproducing text and images using a master form or template.
- [Typography](https://en.wikipedia.org/wiki/Typography) — Typography is the art and technique of arranging type to make written language legible and readable when displayed.
- [Alphanumeric characters](https://en.wikipedia.org/wiki/Alphanumeric_characters) — Alphanumeric characters or alphanumerics are characters belonging to the English alphabet or Arabic numerals.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Movable_type) · CC BY-SA 4.0 — Görsel: Willi Heidelbach · CC BY 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Metal_movable_type.jpg)*

---

## 📝 Çalışma Soruları

1. **Matbaacılık** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Matbaacılık** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Matbaacılık** ile **Kâğıt** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Ofset baskı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Ofset baskı** maddesinin «Uygulanması» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Ofset baskı** ile **Baskı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Baskı makinesi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Baskı makinesi** ile **Matbaacılık** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Movable type** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Movable type** maddesinin «Overview» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Movable type** ile **Movable Type** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Matbaacılık**, **Ofset baskı**, **Baskı makinesi**, **Movable type** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Basım ve Yayın Teknolojileri Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Basım ve Yayın Teknolojileri: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Basım ve Yayın Teknolojileri: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Basım ve Yayın Teknolojileri: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Basım ve Yayın Teknolojileri: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Basım ve Yayın Teknolojileri: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Basım ve Yayın Teknolojileri: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
