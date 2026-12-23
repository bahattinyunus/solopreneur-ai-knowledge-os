[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Harita Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Yerölçüm** | Surveying | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Takeometre** | Total station | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 5.709 |
| 3 | **Jeodezi** | Geodesy | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 1.521.847 |
| 4 | **Fotogrametri** | Photogrammetry | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 78.479 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Harita Mühendisliği"])
    B --> K1["Yerölçüm"]
    K1 -.-> K1_1("Yeryüzü")
    K1 -.-> K1_2("Matematik")
    B --> K2["Takeometre"]
    K2 -.-> K2_1("Fransızca")
    K2 -.-> K2_2("Saniye")
    B --> K3["Jeodezi"]
    K3 -.-> K3_1("Yerküre")
    K3 -.-> K3_2("Haritacılık")
    B --> K4["Fotogrametri"]
    K4 -.-> K4_1("19. yüzyıl")
    K4 -.-> K4_2("Uzaktan algılama")
```

---

## 1. Yerölçüm

![Yerölçüm](../../assets/lessons/surveying.webp)

Yerölçüm, yeryüzünün büyüklüğü, biçimi, yerçekim alanları ve üzerindeki değişmez noktaları konu alan bilim dalıdır.

Uygulamada en yaygın kullanımı, yeryüzü üzerinde varsayilan noktalar ağı ve yükseklikler aracılığı ile nesnelerin yerlerinin saptanmasıdır. Yerölçüm bu ve öteki uygulamalarında, matematik, gökbilim ve fizik ilkelerini çağdaş teknolojinin olanakları ile birleştirir.

**Komşu kavramlar:** [Yeryüzü](https://tr.wikipedia.org/wiki/Yery%C3%BCz%C3%BC) · [Matematik](https://tr.wikipedia.org/wiki/Matematik) · [Gökbilim](https://tr.wikipedia.org/wiki/G%C3%B6kbilim) · [Fizik](https://tr.wikipedia.org/wiki/Fizik)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Yer%C3%B6l%C3%A7%C3%BCm) · CC BY-SA 4.0 — Görsel: Bureau of Land Management Derivative Work by TBP25 (Cropped) · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:-BLMcareers_(21678771368)_crop.jpg)*

---

## 2. Takeometre

![Takeometre](../../assets/lessons/total_station.webp)

Takeometre (Fransızca: tachéomètre), bir arazinin yüzölçümünü bulup planını yapmaya yarayan, saniye hassasiyetinde, yatay veya dikey açı ölçümleri yapan ve mesafe ölçer sistemi sayesinde xyz koordinat ölçümü yapabilen ölçü aleti. Grekçe ταχύς (takhús) kelimesi "hızlı, çabuk" anlamında olup bu aletin ismi hızlı ölçüm yapmasından gelmektedir. Yapım ve çalışma açısından iki grupta toplanabilir. Bunlardan birincisi, bir elektro-optik uzaklık ölçer ve bir optik mekanik

teodolit ve bir hesaplayıcının uygun biçimde bir araya getirilmesinden oluşan “yarı elektronik takeometre”lerdir. İkincisi ise mikrobilgisayarın denetiminde, bir elektro-optik uzaklık ölçer ve elektronik teodolitten oluşan sistemdir. Bunlar ise “elektronik takeometre” olarak adlandırılır.

**Komşu kavramlar:** [Fransızca](https://tr.wikipedia.org/wiki/Frans%C4%B1zca) · [Saniye](https://tr.wikipedia.org/wiki/Saniye) · [Ölçü aleti](https://tr.wikipedia.org/wiki/%C3%96l%C3%A7%C3%BC_aleti) · [Grekçe](https://tr.wikipedia.org/wiki/Grek%C3%A7e) · [Teodolit](https://tr.wikipedia.org/wiki/Teodolit)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Takeometre) · CC BY-SA 4.0 — Görsel: Harri Blomberg · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:GPS-m%C3%A4tning_p%C3%A5_j%C3%A4rn%C3%A5ldersboplats_i_Ytterby_sn,_Bohusl%C3%A4n,_den_28_april_2006._Bild_1.JPG)*

---

## 3. Jeodezi

![Jeodezi](../../assets/lessons/geodesy.webp)

Jeodezi ya da yerölçüm, yerkürenin modellenmesiyle, yerkürede ve dış alanında dört boyutlu kesin koordinat sistemlerini tanımlayan, referans ağlarını oluşturan, mekansal bilgileri bu ağ ve sistemlerle ilişkilendiren ve zamana bağlı değişimini izleyen ve genel anlamda yerkürenin şeklini tespit ve yeryüzünü ölçme işlemlerini konu edinen bilim dalı.

Haritacılık ve topografyanın da ilkelerini içerir. Bölgelere göre değişen yerçekimi ve ayrıca dünyanın dönüşü, kutupların durumu, gel-git gibi zamana bağlı olarak farklılık gösteren olaylar, jeodezinin inceleme konularıdır.

Yerküre, kendi ekseni etrafında dönen tüm gök cisimleri gibi, dönüşünün yol açtığı merkezkaç kuvvetinin etkisi ile basıklaşarak ideal bir küreden çok az sapan görünüm kazanmıştır. "Geoit" olarak tanımlanan bu şeklin ortalama çapı 12.742 km. dir. Kutuplar arası uzaklık ile ekvator çapı arasında, yaklaşık binde üç oranında bir basıklığa işaret eden, 43 kilometrelik bir fark bulunur.

Uluslararası standart olarak benimsenen Jeodezik Referans Sistemi 1980, (Geodetic Reference System 1980, (GRS 80)) elipsoidi, Yer'in biçimine en uygun referans geometrik şekil olarak kabul edilir. Bu, yarı büyük ekseni 6.378.137 metre, basıklığı 1/298,25722 olan bir elipsoittir. Yeryüzü ya da onun bir parçası ideal olarak bu elipsoide göre ölçülür.

Ancak, gerek tarihsel alışkanlık, gerekse uygulamadaki kolaylık nedeniyle yeryüzünün topoğrafik yüksekliklerinin deniz seviyesine göre belirlenmesi, uygulamada jeoit adı verilen ve ideal bir elipsoitten farklı bir geometrik şekil tanımlamayı gerekli kılmıştır.

**Komşu kavramlar:** [Yerküre](https://tr.wikipedia.org/wiki/Yerk%C3%BCre) · [Haritacılık](https://tr.wikipedia.org/wiki/Haritac%C4%B1l%C4%B1k) · [Topografya](https://tr.wikipedia.org/wiki/Topografya) · [Yerçekimi](https://tr.wikipedia.org/wiki/Yer%C3%A7ekimi) · [Gel-git](https://tr.wikipedia.org/wiki/Gel-git)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Jeodezi) · CC BY-SA 4.0 — Görsel: Brian Shaw/NOAA National Geodetic Survey · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:GPS_antenna_and_receiver_Mount_Blue_Sky_Colorado_23_August_2023.png)*

---

## 4. Fotogrametri

![Fotogrametri](../../assets/lessons/photogrammetry.webp)

Fotogrametri, fotoğrafik görüntüleri ve elektromanyetik radyant görüntü ve diğer fenomenlerin desenlerini kaydetme, ölçme ve yorumlama sürecinde fiziksel nesneler ve çevre hakkında güvenilir bilgi edinme bilim ve teknolojisidir.

Fotogrametri 19. yüzyılın ortalarında, neredeyse aynı zamanda fotoğrafın kendisiyle ortaya çıktı. Topografik haritalar oluşturmak için fotoğrafların kullanılması ilk kez Fransız sörveyör Dominique F. Arago tarafından yaklaşık 1840 yılında önerildi.

Fotogrametri terimi, 1867 tarihli "Die Photometrographie" adlı makalesini yayınlayan Prusyalı mimar Albrecht Meydenbauer tarafından üretildi.

Fotogrametrinin birçok çeşidi vardır. Örnek olarak, iki boyutlu verilerden (yani görüntüler) üç boyutlu ölçümlerin çıkarılmasıdır; örneğin, fotoğrafik görüntü düzlemine paralel bir düzlemde yatan iki nokta arasındaki mesafe, eğer görüntünün ölçeği biliniyorsa, görüntü üzerindeki mesafeleri ölçülerek belirlenebilir. Başka doğru renk aralıkları ve albedo, speküler yansıma, metallicity veya ortam oklüzyon fiziksel tabanlı render amacıyla malzemelerin fotoğraflardan gibi miktarları temsil eden değerlerin ekstraksiyonudur.

Yakın mesafeli fotogrametri, geleneksel hava (veya orbital) fotogrametrisinden daha kısa bir mesafeden fotoğraf koleksiyonunu ifade eder. Bir fotoğrafa fotogrametrik analiz uygulanabilir veya ölçümleri ve görüntü analizlerini artan doğrulukla art arda tahmin etmek amacıyla hesaplama modellerine besleyerek karmaşık 2D ve 3D hareket alanlarını tespit etmek, ölçmek ve kaydetmek için yüksek hızlı fotoğraf ve uzaktan algılama kullanabilir, gerçek, 3B göreli hareketler.

**Komşu kavramlar:** [19. yüzyıl](https://tr.wikipedia.org/wiki/19._y%C3%BCzy%C4%B1l) · [Uzaktan algılama](https://tr.wikipedia.org/wiki/Uzaktan_alg%C4%B1lama) · [Bilgisayar simülasyonu](https://tr.wikipedia.org/wiki/Bilgisayar_sim%C3%BClasyonu) · [Fotoğrafçılık](https://tr.wikipedia.org/wiki/Foto%C4%9Fraf%C3%A7%C4%B1l%C4%B1k) · [Optik](https://tr.wikipedia.org/wiki/Optik)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Fotogrametri) · CC BY-SA 4.0 — Görsel: Don Ramey Logan · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Three_Arch_Bay_Photo_Taken_by_pilot_Don_Ramey_Logan.jpg)*

---

## 📝 Çalışma Soruları

1. **Yerölçüm** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Yerölçüm** ile **Yeryüzü** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Takeometre** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Takeometre** ile **Fransızca** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
5. **Jeodezi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
6. **Jeodezi** ile **Yerküre** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Fotogrametri** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Fotogrametri** ile **19. yüzyıl** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Yerölçüm**, **Takeometre**, **Jeodezi**, **Fotogrametri** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Harita Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Harita Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Harita Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Harita Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Harita Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Harita Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Harita Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
