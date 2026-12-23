[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 İlköğretim Matematik Öğretmenliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Matematik eğitimi** | Mathematics education | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 5.649.858 |
| 2 | **Abaküs** | Abacus | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Geometri** | Geometry | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 8.380.483 |
| 4 | **Kesir** | Fraction | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["İlköğretim Matematik Öğretmenliği"])
    B --> K1["Matematik eğitimi"]
    K1 -.-> K1_1("Matematik")
    K1 -.-> K1_2("Yükseköğretim")
    B --> K2["Abaküs"]
    K2 -.-> K2_1("Aritmetik")
    K2 -.-> K2_2("Matematik")
    B --> K3["Geometri"]
    K3 -.-> K3_1("Hendese")
    K3 -.-> K3_2("Herodot")
    B --> K4["Kesir"]
    K4 -.-> K4_1("Yüzde")
```

---

## 1. Matematik eğitimi

![Matematik eğitimi](../../assets/lessons/mathematics_education.webp)

Matematik, bilimde olduğu kadar günlük hayatımızda karşılaştığımız sorunların çözümünde kullandığımız önemli bir araçtır. Bundan dolayı matematikle ilgili davranışlar ilköğretimden yükseköğretim programına kadar her alanda yer alır. İlköğretimde ortaöğretime hazırlık olarak, ortaöğretimde yükseköğretime hazırlık olarak matematik öğretimi yapılır. Matematik öğretiminin temel amacı; kişiye günlük hayatın gerektirdiği matematik bilgi ve becerileri kazandırmak, problem çözmeyi öğretmektir. Matematik insan tarafından yaratılan zihinsel bir sistemdir. Bu matematiği soyut hale getirir. Görece, zor öğrenilmesinin sebebi budur. Öğretim sırasında somut araçlar kullanılarak kolaylaştırılabilir.

Matematiğin yapısında tanımlı veya tanımsız elemanlar ve önermeler vardır. Örneğin üçgen tanımlı bir eleman, nokta ise tanımsız bir elemandır. Tanımsız elemanlar öğretilirken tanımlanmaya çalışınılmaz, ne işe yaradıkları açıklanabilir. Önermelerin ise ifade ettiği hükümler doğru ya da yanlış olabilir. Matematik doğru hükümler veren önermelerle uğraşır.

Matematiğin soyutluluğu, elemanları, önermeleri öğretimin başından beri sezdirilerek matematik davranışları geliştirilebilir.

**Maddenin ana başlıkları:** İlköğretim matematik konuları · Ortaöğretim matematik konuları

**Komşu kavramlar:**

- [Matematik](https://tr.wikipedia.org/wiki/Matematik) — Matematik (Yunanca μάθημα máthēma, "bilgi, çalışma, öğrenme"); sayılar, felsefe, uzay ve fizik gibi konularla ilgilenir.
- [Yükseköğretim](https://tr.wikipedia.org/wiki/Y%C3%BCksek%C3%B6%C4%9Fretim) — Yükseköğretim, yüksekokullar ve üniversitelerde yapılan öğretim.
- [İlköğretim](https://tr.wikipedia.org/wiki/%C4%B0lk%C3%B6%C4%9Fretim) — İlköğretim, eğitimin ilk aşamasıdır. Okul öncesi eğitimin ardından gerçekleştirilir.
- [Ortaöğretim](https://tr.wikipedia.org/wiki/Orta%C3%B6%C4%9Fretim) — Orta öğretim, ulusal eğitim sisteminde belirlediği müfredata ve süreçlere göre 14-18 yaşları arasındaki öğrencilerin genel, mesleki ve teknik alanlarda eğitimlerini sürdürebilmesini sağlayan kurum.
- [Önerme](https://tr.wikipedia.org/wiki/%C3%96nerme) — Mantıkta, doğrulanabilir ya da yanlışlanabilir olmak zorunda olan ifadelere önerme denir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Matematik_e%C4%9Fitimi) · CC BY-SA 4.0 — Görsel: Dr. Klaus Retzlaff at German WikipediaOriginal text: Autor des… · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Konkretismus_(DSC04014).jpg)*

---

## 2. Abaküs

![Abaküs](../../assets/lessons/abacus.webp)

Abaküs, sayı boncuğu, çörkü veya eski adıyla mihsap, basit toplama ve çarpma işlemleri için kullanılan, aritmetik hesaplamaları yapmaya yardımcı bir alet. Boncukların sayılması şeklinde çalışır. İlköğretim sınıflarında matematik dersine yardımcı olması amacıyla da kullanılır.

MÖ 2400 yıllarında Çin'de geliştirilen abaküs, denizaşırı ticaret yapan tüccarlar sayesinde Girit ve Miken bölgelerinden Avrupa ve Amerika'ya yayılmıştır. Abaküs, hareketli parçalara sahip olduğu bilinen ilk hesap makinesidir. Arap sayılarının ve sıfır kavramının abaküs yardımıyla geliştirilmesi tarih öncelerine gitmekle beraber, halen dünyanın değişik bölgelerinde günlük ticarette ve özellikle okul öncesi çağdaki çocukların matematiksel zekasını geliştirmek amacıyla kullanılmaktadır.

Çağdaş hesap makinelerinin ve bilgisayarların atası sayılan hesap aygıtı olan Abaküs'te amaç 4 ana matematiksel işlem olan toplama, çıkarma, çarpma ve bölme yapmaktır. Babilliler'in buluşu olan abaküs, yüzyıllar boyunca ticarette büyük önem taşımıştır. Abaküsün temeli Girit ve Miken'e dayanmakta ve ilk abaküs örneklerinin hemen hepsinde Girit ve Miken süsleme sanatından örnekler de bulunmaktadır.

Her boncuk ya da metal topçuğun değeri, büyüklüğüne değil konumuna bağlıdır; belirli bir çizgi üstündeki taşın ya da belirli bir tel üstündeki incinin (boncuğun, topçuğun, vb.) değeri 1, iki tanesi birlikte olunca 2 olur. Bundan bir sonraki tel 10, üçüncü sıradaki tel 100 olarak değerlendirilir. Böylece ikisi 1 değerinde ve biri 10 değerinde üç dizi taş 12'yi, 100 değerindeki bir dördüncü topçuk eklenince de 112'yi gösterir.

**Maddenin ana başlıkları:** Tarihi · Düzen değiştirici etkenler · Etimoloji

**Komşu kavramlar:**

- [Aritmetik](https://tr.wikipedia.org/wiki/Aritmetik) — Aritmetik; matematiğin sayılar arasındaki ilişkiler ile sayıların problem çözmede kullanımı ile ilgilenen dalı.
- [Matematik](https://tr.wikipedia.org/wiki/Matematik) — Matematik (Yunanca μάθημα máthēma, "bilgi, çalışma, öğrenme"); sayılar, felsefe, uzay ve fizik gibi konularla ilgilenir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Abak%C3%BCs) · CC BY-SA 4.0 — Görsel: Pearson Scott Foresman · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Abacus_(PSF).png)*

---

## 3. Geometri

![Geometri](../../assets/lessons/geometry.webp)

Geometri (eski adı Hendese), matematiğin uzamsal ilişkiler ile ilgilenen alt dalıdır. Geometri sözcüğü, Eski Yunanca γεωμετρῐ́ᾱ (geōmetríā) sözcüğünden köken almaktadır. (γεω- = “yeryüzü, dünya”, -μετρίᾱ = “ölçüm”)

Geometri, arazi ölçümü sözcüklerinden türetilmiştir. Herodot (M.Ö. 450), geometrinin başlangıç yerinin Mısır olduğunu kabul eder. Ona göre geometri kavramı Mısır kö­kenlidir. Sözcüğün kullanımı da Eflatun, Aristo ve Thales'e kadar gider. Yalnız Öklid, geometri sözcüğü yerine Elements sözcüğünü yeğlemiştir. Elements sözcüğünün Yunanca karşılığı stoicheia sözcüğüdür.

Bir kümenin üzerine konan ve kümenin ögelerini birbirleriyle ilişkilendiren bir uygun yapı, geometri yapılmasını olanaklı kılar. Bir düzlemin üzerine doğal olarak konacak ve sezgisel uzaklık duygusunu gözetecek "lise geometrisi"nin adı Öklid geometrisidir. Bu geometrinin tarihsel olarak ilginç ve önemli bir özelliği paralellik aksiyomudur. Bu aksiyomu sağlamayan ama geri kalan tüm aksiyomları sağlayan geometrilere Öklid dışı geometriler denir. Bunlara örnek olarak Hiperbolik geometri ya da küresel geometri verilebilir. Ayrıca ölçeksiz bir cetvel, üçgen ve pergelden başka bir şey kullanmadan çalışılan ölçü dışı geometri de vardır.

Günümüzde kullanılan doğru, yay, ışın, açı ortay, kenarortay gibi birçok temel geometri teriminin Türkçesi Mustafa Kemal Atatürk'ün Geometri adlı eserinde yazılan eserde önerdiği terimlerden yararlanılarak kullanılmaya başlanmıştır.

**Maddenin ana başlıkları:** Tarihçe · Kullanım alanları

**Komşu kavramlar:**

- [Hendese](https://tr.wikipedia.org/wiki/Hendese) — Geometri (eski adı Hendese), matematiğin uzamsal ilişkiler ile ilgilenen alt dalıdır.
- [Herodot](https://tr.wikipedia.org/wiki/Herodot) — Herodotos veya Herodot (Grekçe: Ἡρόδοτος, romanizasyon: Hēródotos; MÖ 484– 425), MÖ 5. yüzyılda Pers kontrolü altındaki, Halikarnas (günümüzde Bodrum, Türkiye) adlı Yunan şehrinden bir Yunan tarihçi ve coğrafyacı.
- [M.Ö. 450](https://tr.wikipedia.org/wiki/M.%C3%96._450)
- [Aristo](https://tr.wikipedia.org/wiki/Aristo) — Aristoteles (Grekçe: Ἀριστοτέλης, Aristotélēs, y. MÖ 384 – y. MÖ 322) veya kısaca Aristo, Antik Yunanistan'da klasik dönem aralığında yaşamını sürdürmüş olan Yunan filozof, polimat ve bilgedir.
- [Thales](https://tr.wikipedia.org/wiki/Thales) — Thales (Grekçe: Θαλῆς, Thalēs; MÖ 624/623–548/545), İyonya'nın Milet şehrinde doğmuş bir antik Yunan matematikçi, astronom ve Sokrates öncesi filozoftur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Geometri) · CC BY-SA 4.0 — Görsel: Anonymous painter,15th century · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Westerner_and_Arab_practicing_geometry_15th_century_manuscript.jpg)*

---

## 4. Kesir

![Kesir](../../assets/lessons/fraction.webp)

Kesir, bir birimin bölündüğü parçalardan birinin veya birkaçının bütüne oranını ifade eden sayı. Kesir kavramı, ondalık sayılardan ve yüzdelerden ayırmak amacıyla sıklıkla sadece "bayağı kesirleri" tanımlamak için kullanılır.

İlk kesirler tam sayıların çarpmaya göre tersleriydi: iki parçanın biri, üç parçanın biri, dört parçanın biri şeklinde devam eden tarihi simgeler. Matematik ilerledikçe kesirlerin daha ileri bir türü olan bayağı kesirler ortaya çıktı.

Bu kesir türü bir pay ve paydadan oluşmaktadır: 1/2, 7/8 gibi. Pay birbirine eşit parça sayısını, payda ise bu parçalardan kaç tanesinin bütünü oluşturduğunu belirtir. Örneğin payın 3 paydanın ise 4 olduğu 3/4 kesrinde 3 rakamı kaç eşit parça olduğunu 4 ise bu parçalardan bütüne oluşturmak için kaç tane gerektiğini söyler.

Genellikle bir bölü çizgisi pay ve paydayı birbirinden ayırır. Çizgi 3/4 örneğindeki gibi yamuk ise eğik çizgi olarak adlandırılır. Eğer çizgi yatay ise kesir çizgisi olarak adlandırılır: 34

Bilgisayar görüntü ve tipografisinde bayağı kesirler tek bir karakter olarak gösterilir: ½

Bir kesir bir rasyonel sayının bir tam sayı (pay)'nın sıfır olmayan başka bir tam sayıya (payda) bölünmesi şeklinde yazılan sayılardır 16.

Bayağı bir kesir payın mutlak değeri paydanınkinden küçük olduğu durumda basit kesir olarak adlandırılır bu durum birim kesrin mutlak değeri 1 den küçük ise geçerlidir.

Payı paydasına eşit veya payı paydasından büyük olan kesirler bileşik kesir olarak adlandırılır. Mesela 103.

**Maddenin ana başlıkları:** Bayağı kesirler · Kesir Türleri · Ondalık sayılar · Kesirlerle işlemler · Yüzdeler

**Komşu kavramlar:**

- [Yüzde](https://tr.wikipedia.org/wiki/Y%C3%BCzde) — Matematikte yüzdelik veya mühendislikte yüzde (Latince per centum, "yüz başına" anlamına gelir), 100'ün kesri olarak ifade edilen bir sayı veya orandır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kesir) · CC BY-SA 4.0 — Görsel: R. S. Shaw · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cake_quarters.svg)*

---

## 📝 Çalışma Soruları

1. **Matematik eğitimi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Matematik eğitimi** maddesinin «İlköğretim matematik konuları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Matematik eğitimi** ile **Matematik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Abaküs** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Abaküs** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Abaküs** ile **Aritmetik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Geometri** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Geometri** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Geometri** ile **Hendese** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Kesir** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Kesir** maddesinin «Bayağı kesirler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Kesir** ile **Yüzde** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Matematik eğitimi**, **Abaküs**, **Geometri**, **Kesir** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — İlköğretim Matematik Öğretmenliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — İlköğretim Matematik Öğretmenliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — İlköğretim Matematik Öğretmenliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İlköğretim Matematik Öğretmenliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — İlköğretim Matematik Öğretmenliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — İlköğretim Matematik Öğretmenliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — İlköğretim Matematik Öğretmenliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
