[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Çay Bilimi ve Teknolojisi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Çay** | Tea | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Çay** | Camellia sinensis | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 15.562 |
| 3 | **Tea processing** | Tea processing | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Çay** | Tea | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Çay Bilimi ve Teknolojisi"])
    B --> K1["Çay"]
    K1 -.-> K1_1("Çay")
    K1 -.-> K1_2("Yaprak")
    B --> K2["Çay"]
    K2 -.-> K2_1("Çay")
    K2 -.-> K2_2("Camellia")
    B --> K3["Tea processing"]
    K3 -.-> K3_1("Tea")
    K3 -.-> K3_2("Camellia sinensis")
    B --> K4["Çay"]
    K4 -.-> K4_1("Çay")
    K4 -.-> K4_2("Yaprak")
```

---

## 1. Çay

![Çay](../../assets/lessons/tea.webp)

Çay, çeşitli bitkilerin yapraklarının, çiçeklerinin, köklerinin, gövdelerinin, kabuklarının, tohumlarının kaynatılmasıyla veya haşlanmasıyla elde edilen bir içecek türüdür. Çay, çalının yapraklarının fermantasyonu, ısıtılması, kurutulması ve bazen diğer meyve veya bitkilerle karıştırılması sonucu hazırlanır.

Çay kelimesinin dünya dillerinin pek çoğundaki kökeni, dünyaya yayıldığı Çin'de yer alan dillere dayanır. Mandarin lehçesindeki ç'a, Min lehçesindeki (Amoy) t'e ve Kantonca çàh, 茶 karakterinin farklı telaffuzları olup çayın dünyaya yayılmış farklı söyleniş şekillerinin kökenini oluştururlar. Kantoncaya dayalı çàh formu ilk defa 1559'de Portekizli tüccarlar tarafından chà olarak benimsenmiş ve bu telaffuz tüccarlarca Hindistan'a yayılmıştır. Portekizceye ya dolaysız yoldan Kantoncadan ya da Kantonca kelimenin Malaycaya alıntılanması ve bu dilden Portekizceye geçmesi yoluyla girdiği düşünülmektedir. İngilizce gibi bazı Avrupa dillerinde kelimenin Portekizceden alıntı chaa, cha, tcha, chia ve cia gibi arkaik muadilleri bulunmaktadır.

Çin'in kuzey bölgelerinde konuşulan Mandarincede yer alan ç'a telaffuzu, Orta Asya'ya ve İran'a İpek Yolu vasıtasıyla yayılmış, bu bölgede Farsça bir ek olan -yi takısı kazanmıştır. Farsçaya girmiş kelime, ilerleyen dönemlerde Rusçaya ('чай'; çay), Arapçaya ('شاي'; şay) ve Hindustaniye (چائے, चाय; çay) alıntılanmıştır. Türkçede kelime ilk kez 17. yüzyılda tespit edilmiş olup doğrudan Portekizlilerden veya Farsçadan alıntılanmış olabileceği öne sürülmüştür.

### 🔎 Etimoloji

Çay kelimesinin dünya dillerinin pek çoğundaki kökeni, dünyaya yayıldığı Çin'de yer alan dillere dayanır. Mandarin lehçesindeki ç'a, Min lehçesindeki (Amoy) t'e ve Kantonca çàh, 茶 karakterinin farklı telaffuzları olup çayın dünyaya yayılmış farklı söyleniş şekillerinin kökenini oluştururlar. Kantoncaya dayalı çàh formu ilk defa 1559'de Portekizli tüccarlar tarafından chà olarak benimsenmiş ve bu telaffuz tüccarlarca Hindistan'a yayılmıştır. Portekizceye ya dolaysız yoldan Kantoncadan ya da Kantonca kelimenin Malaycaya alıntılanması ve bu dilden Portekizceye geçmesi yoluyla girdiği düşünülmektedir. İngilizce gibi bazı Avrupa dillerinde kelimenin Portekizceden alıntı chaa, cha, tcha, chia ve cia gibi arkaik muadilleri bulunmaktadır.

### 🔎 Tarihçe

Bir anlatıya göre, çayın ilk yudumlanışı çok eskilere, MÖ 2737 yılına, Çin'in antik dönemlerine kadar uzanır. Efsaneye göre Çin'in ilk imparatorlarından Shen Yung, çay bitkisinin tesadüfen sıcak suya düşmesine şahit olur. İmparator, işte bu keşifle birlikte çayın büyüsüne kapılır ve yine efsaneye göre yedi yıl boyunca o bölgede kalarak sürekli çay içer.

Çayın Avrupa'da ilk söz edilişi ise yüzlerce yıl önce, 1559 yılında gerçekleşir. 1606 yılı ise çayın Avrupa'yla tanıştığı yıl olarak tarihe geçer. 1635 yılından sonra, Hollanda ve Fransa Avrupa'da çay tüketimine öncülük eden ülkeler olurlar. İlk demlik örneklerinin Çin'den Avrupa'ya ulaşması ise 1650'li yıllarda gerçekleşir.

Çayı Amerika'ya ulaştıran ise Peter Stuyvesant'tır. Bugün New York olarak anılan New Amsterdam'a yerleşen Hollandalı koloniler, Amerika’nın ilk çay tiryakileri olarak tarihe geçerler.

**Maddenin ana başlıkları:** Etimoloji · Tarihçe · Üretim · Sınıflandırma · Tıbbi etkileri ve besin değeri

**Komşu kavramlar:**

- [Çay](https://tr.wikipedia.org/wiki/%C3%87ay) — Çay, genellikle sıcak içilen bitkisel içeceklerin çoğuna genel olarak verilen ad.
- [Yaprak](https://tr.wikipedia.org/wiki/Yaprak) — Yaprak, bitkilerde fotosentez, transpirasyon ve solunumun gerçekleştiği temel organlardır.
- [Çiçek](https://tr.wikipedia.org/wiki/%C3%87i%C3%A7ek) — Çiçek bitkilerde üremeyi sağlayan organları taşıyan yapı.
- [Kök](https://tr.wikipedia.org/wiki/K%C3%B6k) — Kök, kara hayatına uymuş olan gelişmiş bitkilerde, genel olarak toprak içerisine doğru büyüyen ama nadiren toprak üstünde de bulunan bir organdır.
- [Gövde](https://tr.wikipedia.org/wiki/G%C3%B6vde) — Gövde kelimesi ile şunlardan biri kastedilmiş olabilir:

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C3%87ay_%28i%C3%A7ecek%29) · CC BY-SA 4.0 — Görsel: Difference engine · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Longjing_tea_steeping_in_gaiwan.jpg)*

---

## 2. Çay

![Çay](../../assets/lessons/camellia_sinensis.webp)

Çay (Camellia sinensis), çaygiller (Theaceae) familyasından nemli iklimlerde yetişen, yaprak ve tomurcukları içecek maddesi üretmekte kullanılan bir tarım bitkisi. Yeşil çay, siyah çay, fermente çay, beyaz çay, sarı çay, bitki çayı ve oolong farklı oksidasyon seviyelerinden geçirilerek üretilir. Diğer yandan Kukicha çayı (sürgün çayı) yapraklardan ziyade sürgün ve gövdeden elde edilir. Çay bitkisinin bilimsel ismi Camellia sinensis'tir.

Anavatanı Güney ve Güneydoğu Asya olmasına karşın dünya üzerinde tropik ve subtropikal bölgelerde de yetiştirilmektedir. Tarım amaçlı yetiştirilenler 2 m'nin altında küçük ağaç görünümünde her dem yeşil bitkilerdir. Serbest bırakıldığında 9 m boyunda bir ağaç formunu kazanır. Kuvvetli ana köke sahiptir.

Çay bitkisinin botanik özellikleri, yetiştirilme koşulları ve ekonomik etkileri çeşitli akademik ve resmi kaynaklarda yer almaktadır. Türün fenolojik ve taksonomik tanımı Flora of China standartlarına dayanmaktadır. Türkiye'deki yetiştiricilik alanları ile Doğu Karadeniz Bölgesi'nin mikroklima ve toprak gereksinimleri ÇAYKUR verileri ve tarımsal araştırmalar kapsamındadır. Küresel ölçekteki üretim, tüketim ve ticaret verileri ise Birleşmiş Milletler Gıda ve Tarım Örgütü (FAOSTAT) kaynaklıdır. Yapraklarda bulunan polifenollerin, epigallokateşin gallat (EGCG) bileşiklerinin ve antioksidanların insan sağlığı üzerindeki farmakolojik etkileri klinik çalışmalarla açıklanmaktadır.

### 🔎 Morfolojik özellikleri

Genç dallar grimsi-sarı tüysüzken ilerleyen dönemde morumsu-kızıl renkte beyaz sık tüylü olur. Uç tomurcukları gümüşi-gri ipek tüylüdür.

Yaprak sapı 4-7 mm sık tüylü, yaprak ayası eliptik, dikdörtgensi-eliptik ya da yalnızca dikdörtgensi 5-14 × 2-7.5 cm boyutlarında kayışımsıdır. Yaprakların alt yüzü soluk yeşil tüysüz veya tüylü, üst yüzeyi koyu yeşil parlak ve tüysüzdür. Yapraklarda orta damarın her iki yanı kabarık, 7-9 kadar ikincil damarlıdır. Yaprak tabanı geniş kama şeklindedir. Yaprak kenarı testere dişli ya da ince testere dişli; yaprak ucu körelmiş sivri uçlu, inci sivri uçlu ya da küttür.

2.5-3.5 cm çapındaki çiçekler gövde koltuğunda tekli ya da üçü kümelenmiş halde bulunur. Çiçek sapı 5-10 mm uzunluğunda, geriye doğru eğilmiş, tüylü veya tüysüz, ucu kalınlaşmıştır. 2 brahtecik 2 mm uzunluğunda yumurta biçiminde geçicidir.

### 🔎 Üretim

Geleneksel olarak çayın iki varyasyonu yetiştirilir: Camellia sinensis türünün sinensis varyasyonu (çalı şeklinde, küçük yapraklı, soğuğa dayanıklı, dağlık bölgelerde büyür) sadece Çin'de ve Hindistan'ın Darjiling ilinde yetiştirilir. Camellia sinensis türünün 1830'da Assam'da bulunan varyasyonu assamica (sinensisden daha hızlı büyür, daha büyük yapraklı) örneğin Hindistan'ın diğer bölgelerinde ve Sri Lanka'da yetiştirilir. Ancak bu iki varyasyon dünyada gitgide hibritler tarafından ikinci plana itilir.

Birleşmiş Milletler Gıda ve Tarım Örgütü (FAO) Ocak 2010 verilerine göre dünya çay üretimi:

Çay subtropik ve tropik iklimde, özellikle dağlık bölgelerde yetiştirilir. Büyük bir farkla en fazla çay Asya'da, daha düşük oranda Afrika, Amerika, Avustralya ve hatta Avrupa'da (Türkiye'de, Güney Batı Rusya ve Azorlar'da) yetiştirilir.

**Maddenin ana başlıkları:** Morfolojik özellikleri · Üretim · Ekilmesi · Ekolojik özellikleri · Tıbbi kullanımı

**Komşu kavramlar:**

- [Çay](https://tr.wikipedia.org/wiki/%C3%87ay) — Çay, genellikle sıcak içilen bitkisel içeceklerin çoğuna genel olarak verilen ad.
- [Camellia](https://tr.wikipedia.org/wiki/Camellia) — Kamelya, (Japonca: 椿; romaji: Tsubaki) çaygiller (Theaceae) familyasından Camellia cinsine mensup çiçek açan bitki türlerinin ortak adı.
- [Çaygiller](https://tr.wikipedia.org/wiki/%C3%87aygiller) — Çaygiller (Theaceae), Theales takımına ait bir familyadır.
- [Theaceae](https://tr.wikipedia.org/wiki/Theaceae) — Çaygiller (Theaceae), Theales takımına ait bir familyadır.
- [Tarım](https://tr.wikipedia.org/wiki/Tar%C4%B1m) — Tarım veya ziraat, bitkisel ve hayvansal ürünlerin üretilmesi, bunların kalite ve verimlerinin yükseltilmesi, bu ürünlerin uygun koşullarda muhafazası, işlenip değerlendirilmesi ve pazarlanmasını ele alan bilim dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C3%87ay_%28bitki%29) · CC BY-SA 4.0 — Görsel: AxelBoldt at en.wikipedia · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Csinensis.jpg)*

---

## 3. Tea processing

![Tea processing](../../assets/lessons/tea_processing.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Tea processing is the method in which the leaves from the tea plant Camellia sinensis are transformed into the dried leaves for brewing tea.

The categories of tea are distinguished by the processing they undergo. In its most general form, tea processing involves different manners and degrees of oxidation of the leaves, stopping the oxidation, forming the tea and drying it.

The innate flavor of the dried tea leaves is determined by the type of cultivar of the tea bush, the quality of the plucked tea leaves, and the manner and quality of the production processing they undergo. After processing, a tea may be blended with other teas or mixed with flavourants to alter the flavor of the final tea. When producing black, pu'erh and oolong teas there is an additional purpose of processing: to encourage oxidization, which further develops flavour and aroma compounds.

### 🔎 History

The history of tea processing corresponds intimately with the role that tea played in Chinese society and the preferred methods of its consumption in ancient Chinese society. The domestication of tea and the development of its processing method likely began in the area around what is now Southwest China, Indo-Burma, and Tibet. Variations of these processing techniques are still used in modern tea processing albeit being far more mechanized.

Ancient Chinese society first encountered the tea plant in what is now south-eastern China and processed it as an additional medicinal herb for use in Chinese herbology. The processing technique used to process fresh tea leaves was to immediately steam the fresh tea leaves and dry them for preservation, which is the most ancient Chinese form of tea leaf processing known to date.

### 🔎 Procedure

Although each type of tea has a different taste, smell, and visual appearance, tea processing for all tea types consists of a very similar set of methods with only minor variations. Without careful moisture and temperature control during its manufacture and life thereafter, fungi will grow on tea. This fungus causes fermentation that will contaminate the tea and may render it unfit for consumption.

Plucking: Tea leaves and flushes, which includes a terminal bud and two young leaves, are picked from Camellia sinensis bushes typically twice a year during early spring and early summer or late spring. Autumn or winter pickings of tea flushes are much less common, though they occur when climate permits. Picking is done by hand when a higher quality tea is needed, or where labour costs are not prohibitive.

**Maddenin ana başlıkları:** History · Procedure

**Komşu kavramlar:**

- [Tea](https://en.wikipedia.org/wiki/Tea) — Tea is an aromatic beverage prepared by infusion of hot or boiling fresh water with fresh or cured leaves of Camellia sinensis, an evergreen shrub native to East Asia that originated in the borderlands of southwestern…
- [Camellia sinensis](https://en.wikipedia.org/wiki/Camellia_sinensis) — Camellia sinensis, commonly known as tea plant, tea shrub, and tea tree, is a species of evergreen shrub in the flowering plant family Theaceae.
- [Oolong](https://en.wikipedia.org/wiki/Oolong) — Oolong (UK:, US:; simplified Chinese: 乌龙茶; traditional Chinese: 烏龍茶; pinyin: wūlóngchá; Jyutping: wu1lung4 caa4; Pe̍h-ōe-jī: o͘-liông tê, 'black dragon' tea) is a traditional semi-oxidized Chinese tea (Camellia…

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Tea_processing) · CC BY-SA 4.0 — Görsel: Sjschen · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Teaprocessing.svg)*

---

## 4. Çay

![Çay](../../assets/lessons/tea_plantation.webp)

Çay, çeşitli bitkilerin yapraklarının, çiçeklerinin, köklerinin, gövdelerinin, kabuklarının, tohumlarının kaynatılmasıyla veya haşlanmasıyla elde edilen bir içecek türüdür. Çay, çalının yapraklarının fermantasyonu, ısıtılması, kurutulması ve bazen diğer meyve veya bitkilerle karıştırılması sonucu hazırlanır.

Çay kelimesinin dünya dillerinin pek çoğundaki kökeni, dünyaya yayıldığı Çin'de yer alan dillere dayanır. Mandarin lehçesindeki ç'a, Min lehçesindeki (Amoy) t'e ve Kantonca çàh, 茶 karakterinin farklı telaffuzları olup çayın dünyaya yayılmış farklı söyleniş şekillerinin kökenini oluştururlar. Kantoncaya dayalı çàh formu ilk defa 1559'de Portekizli tüccarlar tarafından chà olarak benimsenmiş ve bu telaffuz tüccarlarca Hindistan'a yayılmıştır. Portekizceye ya dolaysız yoldan Kantoncadan ya da Kantonca kelimenin Malaycaya alıntılanması ve bu dilden Portekizceye geçmesi yoluyla girdiği düşünülmektedir. İngilizce gibi bazı Avrupa dillerinde kelimenin Portekizceden alıntı chaa, cha, tcha, chia ve cia gibi arkaik muadilleri bulunmaktadır.

Çin'in kuzey bölgelerinde konuşulan Mandarincede yer alan ç'a telaffuzu, Orta Asya'ya ve İran'a İpek Yolu vasıtasıyla yayılmış, bu bölgede Farsça bir ek olan -yi takısı kazanmıştır. Farsçaya girmiş kelime, ilerleyen dönemlerde Rusçaya ('чай'; çay), Arapçaya ('شاي'; şay) ve Hindustaniye (چائے, चाय; çay) alıntılanmıştır. Türkçede kelime ilk kez 17. yüzyılda tespit edilmiş olup doğrudan Portekizlilerden veya Farsçadan alıntılanmış olabileceği öne sürülmüştür.

### 🔎 Etimoloji

Çay kelimesinin dünya dillerinin pek çoğundaki kökeni, dünyaya yayıldığı Çin'de yer alan dillere dayanır. Mandarin lehçesindeki ç'a, Min lehçesindeki (Amoy) t'e ve Kantonca çàh, 茶 karakterinin farklı telaffuzları olup çayın dünyaya yayılmış farklı söyleniş şekillerinin kökenini oluştururlar. Kantoncaya dayalı çàh formu ilk defa 1559'de Portekizli tüccarlar tarafından chà olarak benimsenmiş ve bu telaffuz tüccarlarca Hindistan'a yayılmıştır. Portekizceye ya dolaysız yoldan Kantoncadan ya da Kantonca kelimenin Malaycaya alıntılanması ve bu dilden Portekizceye geçmesi yoluyla girdiği düşünülmektedir. İngilizce gibi bazı Avrupa dillerinde kelimenin Portekizceden alıntı chaa, cha, tcha, chia ve cia gibi arkaik muadilleri bulunmaktadır.

### 🔎 Tarihçe

Bir anlatıya göre, çayın ilk yudumlanışı çok eskilere, MÖ 2737 yılına, Çin'in antik dönemlerine kadar uzanır. Efsaneye göre Çin'in ilk imparatorlarından Shen Yung, çay bitkisinin tesadüfen sıcak suya düşmesine şahit olur. İmparator, işte bu keşifle birlikte çayın büyüsüne kapılır ve yine efsaneye göre yedi yıl boyunca o bölgede kalarak sürekli çay içer.

Çayın Avrupa'da ilk söz edilişi ise yüzlerce yıl önce, 1559 yılında gerçekleşir. 1606 yılı ise çayın Avrupa'yla tanıştığı yıl olarak tarihe geçer. 1635 yılından sonra, Hollanda ve Fransa Avrupa'da çay tüketimine öncülük eden ülkeler olurlar. İlk demlik örneklerinin Çin'den Avrupa'ya ulaşması ise 1650'li yıllarda gerçekleşir.

Çayı Amerika'ya ulaştıran ise Peter Stuyvesant'tır. Bugün New York olarak anılan New Amsterdam'a yerleşen Hollandalı koloniler, Amerika’nın ilk çay tiryakileri olarak tarihe geçerler.

**Maddenin ana başlıkları:** Etimoloji · Tarihçe · Üretim · Sınıflandırma · Tıbbi etkileri ve besin değeri

**Komşu kavramlar:**

- [Çay](https://tr.wikipedia.org/wiki/%C3%87ay) — Çay, genellikle sıcak içilen bitkisel içeceklerin çoğuna genel olarak verilen ad.
- [Yaprak](https://tr.wikipedia.org/wiki/Yaprak) — Yaprak, bitkilerde fotosentez, transpirasyon ve solunumun gerçekleştiği temel organlardır.
- [Çiçek](https://tr.wikipedia.org/wiki/%C3%87i%C3%A7ek) — Çiçek bitkilerde üremeyi sağlayan organları taşıyan yapı.
- [Kök](https://tr.wikipedia.org/wiki/K%C3%B6k) — Kök, kara hayatına uymuş olan gelişmiş bitkilerde, genel olarak toprak içerisine doğru büyüyen ama nadiren toprak üstünde de bulunan bir organdır.
- [Gövde](https://tr.wikipedia.org/wiki/G%C3%B6vde) — Gövde kelimesi ile şunlardan biri kastedilmiş olabilir:

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C3%87ay_%28i%C3%A7ecek%29) · CC BY-SA 4.0 — Görsel: Difference engine · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Longjing_tea_steeping_in_gaiwan.jpg)*

---

## 📝 Çalışma Soruları

1. **Çay** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Çay** maddesinin «Etimoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Çay** ile **Çay** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Çay** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Çay** maddesinin «Morfolojik özellikleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Çay** ile **Çay** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Tea processing** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Tea processing** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Tea processing** ile **Tea** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Çay** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Çay** maddesinin «Etimoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Çay** ile **Çay** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Çay**, **Çay**, **Tea processing**, **Çay** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Çay Bilimi ve Teknolojisi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Çay Bilimi ve Teknolojisi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Çay Bilimi ve Teknolojisi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Çay Bilimi ve Teknolojisi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Çay Bilimi ve Teknolojisi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Çay Bilimi ve Teknolojisi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Çay Bilimi ve Teknolojisi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
