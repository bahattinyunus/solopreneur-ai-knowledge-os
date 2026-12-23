[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Tekstil Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Tekstil** | Textile | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 116.381 |
| 2 | **Dokuma tezgâhı** | Loom | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Eğirme** | Spinning (textiles) | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Tekstil üretimi** | Textile manufacturing | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Tekstil Mühendisliği"])
    B --> K1["Tekstil"]
    K1 -.-> K1_1("Lif")
    K1 -.-> K1_2("Kumaş")
    B --> K2["Dokuma tezgâhı"]
    K2 -.-> K2_1("Dokumacılık")
    K2 -.-> K2_2("Alet")
    B --> K3["Eğirme"]
    K3 -.-> K3_1("Yarn")
    K3 -.-> K3_2("Fiber")
    B --> K4["Tekstil üretimi"]
    K4 -.-> K4_1("Lif")
    K4 -.-> K4_2("Giysi")
```

---

## 1. Tekstil

![Tekstil](../../assets/lessons/textile.webp)

Tekstil veya dokumacılık, hayvansal, bitkisel veya kimyasal lifli kullanım ürünleridir. Giyilebilen her şey ve bazı dekorasyon ürünlerini de içine alan üretim sektörüdür.

Dokumacılık; kullanılıcak malzemenin elde edilmesinden (pamuk, keten, jut, sisal vb tarladan, ipek, yün veya kıl ise hayvandan, sentetik ise üretimden) kullanıma hazır hale gelene kadar (kumaş, dikili mamul ya da ev tekstili) geçirdiği sürecin tamamına verilen addır.

Fransızca textile "dokuma, kumaş" sözcüğünden alıntıdır. Fransızca sözcük Latince textilis "dokuma" sözcüğünden alıntıdır. Bu sözcük Latince texere, text- "dokumak, örmek" fiilinden türetilmiştir Aslında batı dillerinden gelen tekstil kelimesi, sadece "kumaş" demek iken, Türkçede bu terim çok daha geniş anlamlara kavuşmuştur.

Dokumacılık sektörü 2 ana başlığa ayrılmaktadır.

### 🔎 Ev dokumacılığı

Ev içinde kullanılan dokumacılık ürünlerinin üretimiyle ilgilenen bölümüdür. Bu ürünler perde, çarşaf, nevresim, her çeşit örtüler ve havlu gibi ürünlerden oluşmaktadır.

Geçmiş yıllarda otel, motel ve pansiyonlar dokumacılık gereksinimlerini yerel terzilerden ve tekstil firmalarından karşılamakta idiler. 1970'li yıllardan sonra yapılan turizm yatırımlarının ardından hızla gelişen turizm sektörünün dokumacılık gereksinimlerini karşılamak için dokumacılık firmaları otel kullanımına uygun şekilde eniyileştirilmiş ürünler sunmaya başladılar. Artan istek aşamasında tamamen veya kısmen otellere yönelik dokumacılık çözümleri ve ürünleri sunan firmalar kurulmuştur.

Oteller, gerekli temizliği sağlamak için ağır ve günlük yıkama koşullarına dayanıklı dokumacılık malzemeleri kullanmalıdırlar.

**Maddenin ana başlıkları:** Hazır giyim · Ev dokumacılığı

**Komşu kavramlar:**

- [Lif](https://tr.wikipedia.org/wiki/Lif) — Lif, bitkilerden, hayvanlardan veya sentetik malzemelerden elde edilebilen, ince, uzun ve esnek yapılı ipliksi maddelerdir.
- [Kumaş](https://tr.wikipedia.org/wiki/Kuma%C5%9F) — Kumaş, ipliklerin, çeşitli yöntemlerle bir araya getirilerek oluşturduğu kaplayıcı yüzeylerdir.
- [Türkçe](https://tr.wikipedia.org/wiki/T%C3%BCrk%C3%A7e) — Türkçe ya da Türkiye Türkçesi, Güneydoğu Avrupa ve Batı Asya'da konuşulan, Türk dilleri dil ailesine ait sondan eklemeli bir dildir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Tekstil) · CC BY-SA 4.0 — Görsel: John Hritz from Ann Arbor, MI, USA · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Warp_in_Progress.jpg)*

---

## 2. Dokuma tezgâhı

![Dokuma tezgâhı](../../assets/lessons/loom.webp)

Dokuma tezgâhı, dokumacılıkta kullanılan bir alettir. Dokuma tezgâhlarının temel amacı, atkı ve çözgü ipliklerinin dikey açı yapacak şekilde, birbirinin altından üstünden geçirilmesini kolaylaştırmaktır. Tezgâhların şekli ve mekaniği farklı olabilmekle birlikte temel işlevleri aynıdır.

**Komşu kavramlar:**

- [Dokumacılık](https://tr.wikipedia.org/wiki/Dokumac%C4%B1l%C4%B1k) — Tekstil veya dokumacılık, hayvansal, bitkisel veya kimyasal lifli kullanım ürünleridir.
- [Alet](https://tr.wikipedia.org/wiki/Alet) — Alet, belirli bir işi yapmak için özel olarak üretilmiş, iş sürecinde kullanılan ancak tüketilmeyen nesnedir.
- [Tekstil](https://tr.wikipedia.org/wiki/Tekstil) — Tekstil veya dokumacılık, hayvansal, bitkisel veya kimyasal lifli kullanım ürünleridir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Dokuma_tezg%C3%A2h%C4%B1) · CC BY-SA 4.0 — Görsel: G-Lignum · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Loom_2,_Lesbos_(Skala_Sykamias).jpg)*

---

## 3. Eğirme

![Eğirme](../../assets/lessons/spinning_textiles.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Spinning is a twisting technique to form yarn from fibers. The fiber intended is drawn out, twisted, and wound onto a bobbin. The fibers that are commonly spun into yarn are cotton, viscose, animal fibers such as wool, and synthetic polyester. Originally done by hand using a spindle whorl, starting in the 500s AD the spinning wheel became the predominant spinning tool across Asia and Europe. The spinning jenny and spinning mule, invented in the late 1700s, made mechanical spinning far more efficient than spinning by hand, and especially made cotton manufacturing one of the most important industries of the Industrial Revolution.

### 🔎 Process

The yarn issuing from the drafting rollers passes through a thread-guide, round a traveller that is free to rotate around a ring, and then onto a tube or bobbin, which is carried on to a spindle, the axis of which passes through a center of the ring.

The spindle is driven (usually at an angular velocity that is either constant or changes only slowly), and the traveller is dragged around a ring by the loop of yarn passing round it.

If the drafting rollers were stationary, the angular velocity of the traveller would be the same as that of the spindle, and each revolution of the spindle would cause one turn of a twist to be inserted in the loop of yarn between the roller nip and the traveller.

### 🔎 Types of fibre

Artificial fibres are made by extruding a polymer through a spinneret into a medium where it hardens. Wet spinning (rayon) uses a coagulating medium. In dry spinning (acetate and triacetate), the polymer is contained in a solvent that evaporates in the heated exit chamber. In melt spinning (nylons and polyesters) the extruded polymer is cooled in gas or air and sets. All these fibres will be of great length, often kilometers long.

Natural fibres can be divided into three categories: animals (sheep, goat, rabbit, silkworm), minerals (asbestos, gold, silver), or plants (cotton, flax, sisal). These vegetable fibres can come from the seed (cotton), the stem (known as bast fibres: they include flax, hemp, and jute) or the leaf (sisal). Many processes are needed before a clean even staple is obtained.

**Maddenin ana başlıkları:** Process · Types of fibre · Methods · History and economics

**Komşu kavramlar:**

- [Yarn](https://en.wikipedia.org/wiki/Yarn) — Yarn is a long continuous length of interlocked fibres, used in sewing, crocheting, knitting, weaving, embroidery, ropemaking, and the production of textiles.
- [Fiber](https://en.wikipedia.org/wiki/Fiber) — Fiber (spelled fibre in British English; from Latin: fibra) is a natural or artificial substance that is significantly longer than it is wide.
- [Bobbin](https://en.wikipedia.org/wiki/Bobbin) — A bobbin or spool is a spindle or cylinder, with or without flanges, on which yarn, thread, wire, tape or film is wound.
- [Cotton](https://en.wikipedia.org/wiki/Cotton) — Cotton is a soft, fluffy staple fiber that grows in a boll, or protective case, around the seeds of the cotton plants of the genus Gossypium in the mallow family Malvaceae.
- [Viscose](https://en.wikipedia.org/wiki/Viscose) — Rayon, also called viscose, is a semi-synthetic fiber made from natural sources of regenerated cellulose, such as wood and related agricultural products.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Spinning_%28textiles%29) · CC BY-SA 4.0 — Görsel: George Walker · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Spinning_and_carding_wool_-_The_costume_of_Yorkshire_(1814),_plate_XXIX,_opposite_69_-_BL.jpg)*

---

## 4. Tekstil üretimi

![Tekstil üretimi](../../assets/lessons/textile_manufacturing.webp)

Tekstil üretimi; lifin önce ipliğe, daha sonra giysiye dönüştürülmesine dayanan bir endüstri dalıdır.

Aynı işlemi yapan ipliklerin bir araya toplanması anlamına gelmektedir. Sadece çözgü ipliklerine uygulanır. Amacı, çözgü ipliklerinin aşağıda kalmasının sağlanmasıdır. İplik koptuğunda makineye taharlama haber verir.

**Maddenin ana başlıkları:** Teknikler

**Komşu kavramlar:**

- [Lif](https://tr.wikipedia.org/wiki/Lif) — Lif, bitkilerden, hayvanlardan veya sentetik malzemelerden elde edilebilen, ince, uzun ve esnek yapılı ipliksi maddelerdir.
- [Giysi](https://tr.wikipedia.org/wiki/Giysi) — Giyim, vücudun bir kısmını veya tamamını kapsayan her türlü kıyafet ve aksesuar.
- [Endüstri](https://tr.wikipedia.org/wiki/End%C3%BCstri) — Sanayi, endüstri veya işleyim; devamlı veya belli zamanlarda, makine ve benzeri araçlar kullanarak bir madde veya gücün niteliğini veya biçimini değiştirerek toplu üretimde bulunan faaliyet dalı ve ekonominin ana…
- [İplik](https://tr.wikipedia.org/wiki/%C4%B0plik) — İplik, dokuma maddelerinin (pamuk, keten, yün, ipek, naylon vb.) uzun ince lifleri her birinden bükülmüş ve çekilmiş durumu olup, tekstil, dikiş, kroşe, örgü, dokuma, nakış ve halat üretimi için uygun hale getirilmesi…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Tekstil_%C3%BCretimi) · CC BY-SA 4.0 — Görsel: Museokeskus Vapriikki · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Finlaysonin_kutojia_vuonna_1951._Kuva_Veikko_Kanninen,_Vapriikin_kuva-arkisto._(16248493129).jpg)*

---

## 📝 Çalışma Soruları

1. **Tekstil** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Tekstil** maddesinin «Hazır giyim» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Tekstil** ile **Lif** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Dokuma tezgâhı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Dokuma tezgâhı** ile **Dokumacılık** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Eğirme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Eğirme** maddesinin «Process» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Eğirme** ile **Yarn** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Tekstil üretimi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Tekstil üretimi** maddesinin «Teknikler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Tekstil üretimi** ile **Lif** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Tekstil**, **Dokuma tezgâhı**, **Eğirme**, **Tekstil üretimi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Tekstil Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Tekstil Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Tekstil Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Tekstil Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Tekstil Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Tekstil Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Tekstil Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
