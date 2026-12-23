[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Su Sektörü Ekonomisi ve Yönetimi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Su kaynağı** | Water resources | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 258.835 |
| 2 | **Desalinasyon** | Desalination | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 54.142 |
| 3 | **Su arıtma** | Water treatment | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 103.523 |
| 4 | **Su kemeri** | Aqueduct (water supply) | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Su Sektörü Ekonomisi ve Yönetimi"])
    B --> K1["Su kaynağı"]
    K1 -.-> K1_1("Su")
    K1 -.-> K1_2("Sulama")
    B --> K2["Desalinasyon"]
    K2 -.-> K2_1("Deniz")
    K2 -.-> K2_2("Orta Doğu")
    B --> K3["Su arıtma"]
    K3 -.-> K3_1("Su")
    K3 -.-> K3_2("Su kalitesi")
    B --> K4["Su kemeri"]
    K4 -.-> K4_1("Kanal")
    K4 -.-> K4_2("Mühendislik")
```

---

## 1. Su kaynağı

![Su kaynağı](../../assets/lessons/water_resource_management.webp)

Su kaynağı, örneğin içme suyu veya sulama suyu kaynağı olarak insanlar için yararlı olabilecek doğal su kaynaklarıdır. Yeryüzündeki suyun %97'si tuzlu su ve sadece %3'ü tatlı sudur; tatlı suların da üçte ikisinden biraz fazlası buzullarda ve kutuplardaki buz tabakalarında donmuş hâldedir. Kalan donmamış hâldeki tatlı su, esas olarak yer altı suyudur ve yalnızca küçük bir kısmı yer üstünde veya havada bulunur. Doğal tatlı su kaynakları arasında yüzey suyu, yer altı nehirleri, yeraltı suyu ve donmuş su bulunur. Yapay tatlı su kaynaklarına örnek olarak arıtılmış atık su (atık su yeniden kullanımı) ve tuzdan arındırılmış deniz suyu verilebilir. Su kaynakları, insanlar tarafından tarımsal, endüstriyel, evsel, rekreasyonel ve çevresel faaliyetler için kullanılır.

Su kaynakları, su kıtlığı, su kirliliği, su çatışması ve iklim değişikliği gibi nedenlerle tehdit altındadır. Tatlı su yenilenebilir bir kaynaktır, ancak dünyanın yer altı suyu arzı sürekli olarak azalmaktadır. Yer altı sularının tükenmesi en belirgin şekilde Asya, Güney Amerika ve Kuzey Amerika'da meydana gelmektedir ancak doğal yenilenmenin bu kullanımı ne kadar dengelediği ve ekosistemlerin tehdit altında olup olmadığı henüz belirsizdir. Su kaynaklarını su kullanıcılarına tahsis etme sistemine (böyle bir sistemin mevcut olduğu yerlerde) su hakları adı verilir.

**Komşu kavramlar:**

- [Su](https://tr.wikipedia.org/wiki/Su) — Su, Dünya üzerinde bol miktarda bulunan ve tüm canlıların yaşaması için vazgeçilmez olan, kokusuz ve tatsız bir kimyasal bileşiktir.
- [Sulama](https://tr.wikipedia.org/wiki/Sulama) — Sulama, mahsullerin, peyzaj bitkilerinin ve çimenlerin büyümesine yardımcı olmak için toprağa kontrollü olarak su verilmesidir.
- [Tatlı su](https://tr.wikipedia.org/wiki/Tatl%C4%B1_su) — Tatlı su, içerisinde düşük derişimlerde çözünmüş tuzlar ve diğer toplam çözünmüş katı maddeler bulunan, doğal olarak oluşan herhangi bir sıvı veya donmuş sudur.
- [Buz](https://tr.wikipedia.org/wiki/Buz) — Buz, suyun donmuş haline verilen addır. Oda koşullarında 0 °C ve altında bulunur.
- [Buzul](https://tr.wikipedia.org/wiki/Buzul) — Buzul, dağ zirvelerinde yaz kış erimeyen ve yer çekiminin etkisiyle yer değiştiren büyük kar ve buz kütlesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Su_kayna%C4%9F%C4%B1) · CC BY-SA 4.0 — Görsel: Spotter2 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sluis_van_Ooigem_-_2020-1.jpg)*

---

## 2. Desalinasyon

![Desalinasyon](../../assets/lessons/desalination.webp)

Desalinasyon, tuzlu sudaki mineral bileşenleri uzaklaştıran bir işlemdir. Daha genel olarak, tuzdan arındırma, tarım için bir sorun olan toprağın tuzdan arındırılmasında olduğu gibi, hedef bir maddeden tuzların ve minerallerin uzaklaştırılması anlamına gelir. Tuzlu su (özellikle deniz suyu), insan tüketimine veya sulamaya uygun su üretmek için tuzdan arındırılır. Tuzdan arındırma işleminin yan ürünü tuzlu sudur. Tuzdan arındırma birçok açık deniz gemisinde ve denizaltıda kullanılır. Tuzdan arındırma konusundaki modern ilginin çoğu, insan kullanımı için uygun maliyetli tatlı su sağlanmasına odaklanmıştır. Geri dönüştürülmüş atık su ile birlikte, yağıştan bağımsız birkaç su kaynağından biridir.

Deniz sularının desalinasyonu özellikle su sıkıntısı çekilen Orta Doğu'da yaygın olarak kullanılmaktadır. Dünyanın en büyük desalinasyon tesisi Ashkelon/İsrail'de bulunmaktadır.

**Komşu kavramlar:**

- [Deniz](https://tr.wikipedia.org/wiki/Deniz) — Deniz, bir okyanus ile bağı olan ve büyük bir alanı kaplayan ve genellikle tuzlu olan su kütlesi.
- [Orta Doğu](https://tr.wikipedia.org/wiki/Orta_Do%C4%9Fu) — Orta Doğu, Afrika-Avrasya'da genellikle Batı Asya'yı (Güney Kafkasya hariç), tüm Mısır'ı (çoğunlukla Kuzey Afrika'da) ve Türkiye'yi (kısmen Balkanlar'da) kapsayan kıtalararası bir bölgedir.
- [İsrail](https://tr.wikipedia.org/wiki/%C4%B0srail) — İsrail (İbranice: יִשְׂרָאֵל‎‎; Arapça: إِسْرَائِيل), resmî adıyla İsrail Devleti (İbranice: מְדִינַת יִשְׂרָאֵל‎, İsrail toprakları, hominidlerin Afrika dışındaki ilk göç noktalarından biriydi.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Desalinasyon) · CC BY-SA 4.0 — Görsel: James Grellier · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Reverse_osmosis_desalination_plant.JPG)*

---

## 3. Su arıtma

![Su arıtma](../../assets/lessons/water_treatment.webp)

Su arıtması, belirli bir son kullanım için daha kabul edilebilir hale getirmek için su kalitesini artıran herhangi bir işlemdir. Son kullanım içme suyu, endüstriyel su temini, sulama, nehir akışı bakımı, su rekreasyonu veya güvenli bir şekilde çevreye iade edilmesi dahil olmak üzere diğer birçok kullanım olabilir. Su arıtımı kirletici maddeleri ve istenmeyen bileşenleri uzaklaştırır veya konsantrasyonlarını azaltarak suyun istenen son kullanım için uygun olmasını sağlar. Suyun evsel veya endüstriyel amaçlarla kullanıldıktan sonra ıslah edilmesi olan atık su arıtma veya atık su arıtımı da vardır.

İçme suyu üretimi için arıtma, herhangi bir olumsuz sağlık etkisi için kısa veya uzun vadeli bir risk olmadan insan tüketimi için yeterince saf su üretmek üzere kirletici maddelerin ham sudan çıkarılmasını içerir. İçme suyu arıtımı işlemi sırasında uzaklaştırılan maddeler arasında asılı katı maddeler, bakteri, yosun, virüs, mantarlar, demir ve manganez gibi mineraller bulunur. Kirleticilerin uzaklaştırılmasında yer alan işlemler, çökeltme ve filtrasyon gibi fiziksel işlemleri, dezenfeksiyon ve pıhtılaşma gibi kimyasal işlemleri ve yavaş kum filtrasyonu gibi biyolojik işlemleri içerir. Su kalitesini sağlamak için alınan önlemler, sadece suyun arıtılması ile değil, arıtmadan sonra taşınması ve dağılmasıyla da ilgilidir. Bu nedenle, dağıtım sırasında bakteriyolojik kontaminasyonu öldürmek için dezenfektanları arıtılmış suda tutmak yaygın bir uygulamadır. Dünya Sağlık Örgütü (WHO) kılavuzları, daha iyi yerel standartların uygulanmadığı durumlarda uygulanması amaçlanan genel bir standartlar bütünüdür. Avrupa, ABD ve diğer birçok gelişmiş ülkede daha sıkı standartlar uygulanır.

**Komşu kavramlar:**

- [Su](https://tr.wikipedia.org/wiki/Su) — Su, Dünya üzerinde bol miktarda bulunan ve tüm canlıların yaşaması için vazgeçilmez olan, kokusuz ve tatsız bir kimyasal bileşiktir.
- [Su kalitesi](https://tr.wikipedia.org/wiki/Su_kalitesi) — Su kalitesi, suyun kimyasal, fiziksel, biyolojik ve radyolojik özelliklerini ifade eder.
- [Sulama](https://tr.wikipedia.org/wiki/Sulama) — Sulama, mahsullerin, peyzaj bitkilerinin ve çimenlerin büyümesine yardımcı olmak için toprağa kontrollü olarak su verilmesidir.
- [Nehir](https://tr.wikipedia.org/wiki/Nehir) — Nehir ya da ırmak, genellikle denizlere, göllere ya da bir başka büyük akarsuya dökülen akarsulara verilen genel isimdir.
- [Atık su arıtma](https://tr.wikipedia.org/wiki/At%C4%B1k_su_ar%C4%B1tma) — Atık su arıtma, gün geçtikçe hızlı bir şekilde kirlenmekte olan temel yaşam kaynağı olan suyun evsel veya endüstriyel amaçlarla kullanıldıktan sonra arıtılması işidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Su_ar%C4%B1tma) · CC BY-SA 4.0 — Görsel: AgnosticPreachersKid · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dalecarlia_Water_Treatment_Plant.jpg)*

---

## 4. Su kemeri

![Su kemeri](../../assets/lessons/aqueduct_water_supply.webp)

Su kemeri, üzerinde su yolu bulunan kemerli köprüdür. Başka bir tanımla; su kemerleri su taşımak amacıyla insanlarca inşa edilen kanallardır. Modern mühendislik ve mimarlıkta ise; suyu kaynağından istenilen noktaya götürmekte kullanılan, boru, ark, kanal, tünel ve bunları destekleyen her türlü yapıdan oluşan bir sistemdir.

**Komşu kavramlar:**

- [Kanal](https://tr.wikipedia.org/wiki/Kanal) — Kanal veya Ark, insan eliyle yapılmış, sulama ya da ulaşım amacı ile kullanılan su yoludur.
- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.
- [Mimarlık](https://tr.wikipedia.org/wiki/Mimarl%C4%B1k) — Mimarlık, mimari veya arkitektür, binaları ve diğer fiziki yapıları tasarlama ve kurma sanatı ve bilimidir.
- [Boru](https://tr.wikipedia.org/wiki/Boru) — Boru, genelde tesisat yapımında kullanılan, içi boş silindir şeklinde bir malzemedir.
- [Ark](https://tr.wikipedia.org/wiki/Ark) — Kanal veya Ark, insan eliyle yapılmış, sulama ya da ulaşım amacı ile kullanılan su yoludur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Su_kemeri) · CC BY-SA 4.0 — Görsel: Benh LIEU SONG (Flickr) · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pont_du_Gard_BLS.jpg)*

---

## 📝 Çalışma Soruları

1. **Su kaynağı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Su kaynağı** ile **Su** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Desalinasyon** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Desalinasyon** ile **Deniz** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
5. **Su arıtma** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
6. **Su arıtma** ile **Su** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Su kemeri** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Su kemeri** ile **Kanal** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Su kaynağı**, **Desalinasyon**, **Su arıtma**, **Su kemeri** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Su Sektörü Ekonomisi ve Yönetimi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Su Sektörü Ekonomisi ve Yönetimi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Su Sektörü Ekonomisi ve Yönetimi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Su Sektörü Ekonomisi ve Yönetimi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Su Sektörü Ekonomisi ve Yönetimi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Su Sektörü Ekonomisi ve Yönetimi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Su Sektörü Ekonomisi ve Yönetimi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
