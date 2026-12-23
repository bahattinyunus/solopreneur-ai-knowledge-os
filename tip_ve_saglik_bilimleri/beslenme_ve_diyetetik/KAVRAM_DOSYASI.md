[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Beslenme ve Diyetetik — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Beslenme** | Nutrition | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Diyetisyen** | Dietitian | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Vitamin** | Vitamin | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 199.119 |
| 4 | **Akdeniz diyeti** | Mediterranean diet | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 16.906 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Beslenme ve Diyetetik"])
    B --> K1["Beslenme"]
    K1 -.-> K1_1("Canlı")
    K1 -.-> K1_2("Heterotrof")
    B --> K2["Diyetisyen"]
    K2 -.-> K2_1("Diyet")
    K2 -.-> K2_2("Sağlık")
    B --> K3["Vitamin"]
    K3 -.-> K3_1("Metabolizma")
    K3 -.-> K3_2("Besin")
    B --> K4["Akdeniz diyeti"]
    K4 -.-> K4_1("İspanya")
    K4 -.-> K4_2("Güney İtalya")
```

---

## 1. Beslenme

![Beslenme](../../assets/lessons/nutrition.webp)

Beslenme, canlılığın gereklerini yerine getirmek için gerekli olan maddeleri, canlı dışı ortamdan edinme faaliyetine verilen isimdir.

Canlılar beslenme şekillerine göre 2'ye ayrılırlar. Bunlar:

Heterotrof canlılar (ardıbeslek, ışbeslek)

Bu ayrımda temel kriter, canlının yaşamını sürdürmek, diğer deyişle metabolizma faaliyetlerini sürdürebilmek için gereken enerjinin kaynağıdır. Ototrof canlılar bu enerjiyi doğal çevreden alırlar, heterotrof canlılar ise, başka canlıların biyokütlelerinde depolanmış enerjiyi kullanırlar.

Metabolizma için gereken enerji, organizma açısından besindir. Dolayısıyla ototrof organizmalara, kendi besinini üretebilen organizmalar demek de olanaklıdır. Keza, heterotrof organizmalar da başka canlıları "yiyerek" beslenen organizmalardır.

Canlıların beslenme biçimleri yönünden ototrof ve heterotrof olarak ayrımı, bu canlıların kullandıkları karbonun kaynağı açısından da net bir ayrımdır. Ototrof organizmalar, metabolizma için gereken karbonu atmosferdeki karbondioksitden alırlar. Heterotrof organizmalar ise gerekli karbonu, diğer canlıların biyokütlelerinden sağlarlar. Dolayısıyla ekosistemde yer alan canlılar, ekosistemdeki karbon çevrimi içinde farklı rollere sahiptirler.

### 🔎 Ototrof canlılar (Üretici canlılar)

Kendi besinlerini kendi sentezleyen, su (H2O), karbondioksit (CO2) ve inorganik tuzlardan organik bileşikler esas olarak glikoz oluşturan, enerjiyi bu organik bileşiklerde depolayan canlılardır. Bitkiler ve algler günes ışığını kullanarak besinlerini kendileri üretir. Bu canlılar kendi içinde:

Fotosentetik ototroflar. (Fotoototroflar) Biyokimyasal olaylar için gereksinim duydukları enerjiyi güneş ışınlarından, fotosentezle sağlayan canlılardır. Örn: Yeşil ve mor bakteriler.

Kemosentetik ototroflar. (Kemoototroflar) Kendileri için gerekli olan enerjiyi amonyak (NH3),hidrojen sülfür (H2S) gibi belli organik maddeleri oksitleyerek, kimyasal yoldan, kemosentezle sağlayan canlılardır. Örn: Nitrit, nitrat ve demir bakterileri.

### 🔎 Heterotrof canlılar (Tüketici canlılar)

Besinlerini ölü veya canlı diğer organizmaların biyokütlelerinden sağlayan canlılar heterotrof canlılardır. Tüm hayvan ve mantar türleri ile birçok bakteri türü bu gruba girmektedir. Heterotrof canlılar besin çeşidine göre üç gruba ayrılırlar:

Herbivorlar: (otçullar) bitkilerle beslenen canlılar. (gevişgetiren memeliler, kemiriciler, bazı böcekler)

Karnivorlar: (etçiller) hayvansal besinlerle beslenen canlılar. (tüm etçiller, kediler, birçok deniz hayvanı)

Omnivorlar: Hem bitkisel hem de hayvansal besinlerle beslenen canlılar: (insan, evsıçanı, ayı, domuz)

Heterotrof beslenme ayrıca üç tipe ayrılabilir:

Organik besin maddelerini katı besinler halinde alan veya başka canlı organizmayı bütün veya parçalar halinde yutan ve bunları sindirerek emen canlılara holozoik canlılar, bu tarz beslenmeye de holozoik beslenme denir. bu canlılar besinlerini bulmak için sürekli hareket halindedirler.

**Maddenin ana başlıkları:** Ototrof canlılar (Üretici canlılar) · Heterotrof canlılar (Tüketici canlılar) · Besin · Beslenme tıbbı · Tarihçe

**Komşu kavramlar:**

- [Canlı](https://tr.wikipedia.org/wiki/Canl%C4%B1) — Canlı ya da organizma, biyoloji ve ekolojide, yaşam fonksiyonlarını sürdürebilen, çevresine mümkün olduğunca uyum sağlayarak varlığını devam ettiren, basit yapı moleküllerinden ya da karmaşık organ sistemlerinden…
- [Heterotrof](https://tr.wikipedia.org/wiki/Heterotrof) — Dışbeslenen, dışbeslek, ardıbeslek ya da heterotrof (Yunan. heterone = (bir)başka ve trophe = beslenme) canlılar; besinlerini kendi kendilerine sentezleyemeyen canlılardır.
- [Metabolizma](https://tr.wikipedia.org/wiki/Metabolizma) — Metabolizma (yapım-yıkım) veya istiklâp, canlıda yaşamın sürdürülmesi sırasında gerçekleşen tüm kimyasal tepkimelerdir.
- [Ototrof](https://tr.wikipedia.org/wiki/Ototrof) — Bir ototrof, karbondioksit gibi basit maddelerden karbon kullanarak, genellikle ışıktan (fotosentez) veya inorganik kimyasal reaksiyonlardan (kemosentez) gelen enerjiyi kullanarak karmaşık organik bileşikler…
- [Organizma](https://tr.wikipedia.org/wiki/Organizma) — Canlı ya da organizma, biyoloji ve ekolojide, yaşam fonksiyonlarını sürdürebilen, çevresine mümkün olduğunca uyum sağlayarak varlığını devam ettiren, basit yapı moleküllerinden ya da karmaşık organ sistemlerinden…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Beslenme) · CC BY-SA 4.0 — Görsel: Anitava Roy · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Close_wing_posture_of_Amblypodia_anita_(Hewitson,_1862)_-_Purple_Leaf_Blue_(Male)_gathering_nutrients_from_bird_dropping_WLB.jpg)*

---

## 2. Diyetisyen

![Diyetisyen](../../assets/lessons/dietitian.webp)

Diyetisyen, sağlık bilimleri beslenme ve diyetetik eğitim ve öğretim programını en az dört yılda (bir yıl hazırlık ile 5 yılda) tamamlayarak Beslenme ve Diyetetik Lisans Diploması alarak diyetisyen unvanını kazanıp; diyetisyenlik mesleğini yapmaya ve uygulamaya hak kazanan profesyonel sağlık personelidir. Lisans eğitimi ardından lisanüstü eğitimini tamamlayan diyetisyenler, uzman diyetisyen ünvanına sahip olmaktadırlar.

Diyetisyenlik büyüme, gelişme ve yaşam boyu tüm bireylerin sağlığının korunması, geliştirilmesi, yaşam kalitesinin artırılması için beslenme biliminin ilkeleri doğrultusunda bireysel ve toplu beslenmenin plan ve programlarını düzenleyen; besin ögesi, besin ve beslenmeden kaynaklanan sağlık sorunlarını araştıran, değerlendiren, çözüm yolları bulan; var olan besin kaynaklarının ekonomi ve sağlık kurallarına uygun olarak kullanılmasını sağlayan, besin denetimini yapan, bu konularda fizyolojik, psikolojik ve sosyolojik olarak sağlıklı yaşam biçimlerinin benimsenmesi amacıyla bireyi ve toplumu bilgilendiren, bilinçlendiren, doğuştan ve sonradan oluşan hastalıklar ve diğer özel durumlarda tıbbi ve cerrahi tedavilere uygun, doğal ve tedavi edici besinlerin bileşimlerine göre diyet programı planlayan, eğitim veren, eğitim programlarını planlayan uygulatan ve izleyen sağlık meslek alanıdır. Diyetisyenlik meslek grubu, ilk olarak 1961 yılında ILO (International Labour Organisation) tarafından yapılan meslek sınıflandırılmasında 0.69 kodu ile, 1988 yılında ise 32.23 kodu ile standartlaştırılmıştır.

Beslenme ve diyet uzmanı; diyetisyen unvanını diploma ile aldıktan sonra besin, beslenme ve diyetetik alanında bilim uzmanlığı ve/veya doktora derecesi almış diyetisyendir.

### 🔎 Dünya Sağlık Örgütü sınıflandırması

Diyetisyenler gıdanın hazırlanmasını ve yemek hizmetini denetler, değiştirilmiş diyetler araştırır ve geliştirir, bireyleri ve grupları iyi beslenme alışkanlıkları konusunda eğitirler.

Diyetisyenlerin hedefleri, tıbbi beslenme müdahalesi sağlamak, hastalara, gruplara ve topluluklara lezzetli, çekici ve besleyici gıdaların güvenli bir şekilde hazırlanmasını ve sunumunu sağlamak ve tavsiyelerde bulunmaktır. Diyet alımını içeren tıbbi sorunları ele almak için diyet değişikliği, diyetetiğin (sağlıkla ilgili olarak beslenme etüdü) önemli bir parçasıdır. Örneğin doktor ve diğer sağlık hizmeti sağlayıcılarıyla istişare halinde çalışan diyetisyen, normal gıda tüketemeyen hastalara özel yapay beslenme ihtiyaçları sağlayabilir. Profesyonel diyetisyenler ayrıca diyabet, obezite, onkoloji, osteoporoz, pediatri, böbrek hastalığı ve mikrobesin araştırma gibi uzmanlık hizmetleri de verebilir.

### 🔎 Diyetisyenlerin çalışma alanları

Klinik diyetisyenler hastanelerde, polikliniklerde, huzurevlerinde ve diğer sağlık kuruluşlarında çeşitli sağlık sorunları olan hastalara beslenme tedavisi vermek ve hastalara ve ailelerine diyet danışmanlığı yapmak için çalışırlar. Hastaların tıbbi çizelgelerini gözden geçirmek ve beslenme gereksinimlerini karşılamak için bireysel planlar geliştirmek için diğer sağlık uzmanlarıyla görüşürler. Bazı klinik diyetisyenler aynı zamanda sağlık ve beslenme konusunda ayakta tedavi programları veya halk eğitim programları oluşturacak veya sunacaktır. Klinik diyetisyenler, beslenme ve diyetler, tüple besleme (enteral beslenme olarak adlandırılır) ve total parenteral beslenme (TPN) veya periferik parenteral beslenme (PPN) gibi intravenöz beslemeler (parenteral beslenme olarak adlandırılır) alanlarında uzmanlaşmış hizmetler sağlayabilirler.

**Maddenin ana başlıkları:** Dünya Sağlık Örgütü sınıflandırması · Diyetisyenlerin çalışma alanları

**Komşu kavramlar:**

- [Diyet](https://tr.wikipedia.org/wiki/Diyet) — Diyet, temelde bir insan ya da başka bir organizma tarafından tüketilen veya tüketilmeyen yiyeceklerin toplamıdır.
- [Sağlık](https://tr.wikipedia.org/wiki/Sa%C4%9Fl%C4%B1k) — Yaygın kullanımda ve tıpta sağlık, Dünya Sağlık Örgütüne göre, "yalnızca hastalık ve sakatlığın olmaması değil, fiziksel, zihinsel ve sosyal açıdan tam bir iyilik halidir". Zaman içinde farklı amaçlar için çeşitli…
- [Beslenme](https://tr.wikipedia.org/wiki/Beslenme) — Beslenme, canlılığın gereklerini yerine getirmek için gerekli olan maddeleri, canlı dışı ortamdan edinme faaliyetine verilen isimdir.
- [Eğitim](https://tr.wikipedia.org/wiki/E%C4%9Fitim) — Eğitim; okullar, kurslar ve üniversiteler vasıtasıyla bireylere hayatta gerekli olan bilgi ve kabiliyetlerin sistematik bir şekilde verilmesi.
- [Diploma](https://tr.wikipedia.org/wiki/Diploma) — Diploma birinin belirli bir dersi başarıyla tamamladığını gösteren, kolej veya üniversite gibi bir eğitim kurumu tarafından verilen bir sertifika veya belgedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Diyetisyen) · CC BY-SA 4.0 — Görsel: USDAgov · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Agriculture_Research_Service_(ARS)_(8423828231).jpg)*

---

## 3. Vitamin

![Vitamin](../../assets/lessons/vitamin.webp)

Vitamin, bir canlının metabolizmasının düzgün çalışması için küçük miktarlarda ihtiyaç duyduğu temel bir mikro besin olan organik bir moleküldür (veya kimyasal olarak yakından ilişkili bir molekül grubudur, yani vitamerlerdir). Esansiyel besinler canlıda ya hiç sentezlenemez ya da yeterli miktarlarda sentezlenemez ve bu nedenle beslenme yoluyla alınması gerekir. C vitamini bazı türler tarafından sentezlenebilirken diğerleri tarafından sentezlenemez; ilk etapta bir vitamin değildir, ikinci sıradadır. Vitamin terimi diğer üç temel besin grubunu içermez: mineraller, esansiyel yağ asitleri ve esansiyel amino asitler. Çoğu vitamin tek bir molekül değil, vitaminler adı verilen ilgili molekül gruplarıdır. Örneğin, sekiz E vitamini vardır: dört tokoferol ve dört tokotrienol. Bazı kaynaklar kolin de dahil olmak üzere on dört vitamini listeler, ancak büyük sağlık kuruluşları on üç vitamini listeler: A vitamini (tüm trans-retinol, tüm-trans-retinil-esterler, ayrıca tüm-trans-beta-karoten ve diğer provitamin A karotenoidleri olarak), B1 vitamini (tiamin), B2 vitamini (riboflavin), B3 vitamini (niasin), B5 vitamini (pantotenik asit), B6 vitamini (piridoksin), B7 vitamini (biyotin), B9 vitamini (folik asit veya folat), B12 vitamini (kobalaminler), C vitamini (askorbik asit), D vitamini (kalsiferoller), E vitamini (tokoferoller ve tokotrienoller) ve K vitamini (filokinon ve menakinonlar).

Tüm vitaminler 1913 ile 1948 arasında keşfedildi (tanımlandı). Tarihsel olarak, beslenmeden vitamin alımı eksik olduğunda, sonuçlar vitamin eksikliği hastalıklarıydı.

### 🔎 Kökenbilim

"Vitamin" terimi, 1912'de Polonyalı biyokimyacı Casimir Funk tarafından Lister Önleyici Tıp Enstitüsü'nde çalışırken icat edilen bileşik bir kelime olan "vitamin"den türetilmiştir. Funk, adı vital (yaşamsal) ve aminden oluşturdu, çünkü beriberi ve belki de diğer benzer diyet eksikliği hastalıklarını önleyen bu organik mikrobesin gıda faktörlerinin yaşam için gerekli olduğu, dolayısıyla "hayati" olduğu ve kimyasal aminler, dolayısıyla "amin" olduğu ortaya çıktı. Bu, tiamin için doğruydu, ancak C vitamini ve bu tür diğer mikro besinlerin amin olmadığı bulunduktan sonra, sözcük İngilizcede "vitamin" olarak kısaltıldı.

**Maddenin ana başlıkları:** Kökenbilim

**Komşu kavramlar:**

- [Metabolizma](https://tr.wikipedia.org/wiki/Metabolizma) — Metabolizma (yapım-yıkım) veya istiklâp, canlıda yaşamın sürdürülmesi sırasında gerçekleşen tüm kimyasal tepkimelerdir.
- [Besin](https://tr.wikipedia.org/wiki/Besin) — Besin ya da gıda, yaşamı sürdürmek için gereksinim duyulan inorganik ve organik kimyasal maddeleri topluca belirten terim.
- [Vitamer](https://tr.wikipedia.org/wiki/Vitamer) — Vitamer, belirli bir vitaminin, her biri benzer bir moleküler yapıya sahip olan, vitamin bakımından yetersiz biyolojik sistemlerde vitamin aktivitesi gösteren, bir dizi kimyasal bileşiğin herhangi birisidir.
- [C vitamini](https://tr.wikipedia.org/wiki/C_vitamini) — C vitamini veya askorbik asit, suda çözünebilen ve birçok görevi olan vitamin.
- [Un](https://tr.wikipedia.org/wiki/Un) — Un, tahılların öğütülmesiyle elde edilen ince toza verilen addır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Vitamin) · CC BY-SA 4.0 — Görsel: Ragesoss · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:B_vitamin_supplement_tablets.jpg)*

---

## 4. Akdeniz diyeti

![Akdeniz diyeti](../../assets/lessons/mediterranean_diet.webp)

Akdeniz diyeti, Güney İspanya, Güney İtalya ve Girit'e özgü beslenme alışkanlıklarından ve geleneksel yemeklerden esinlenerek 1960'ların başında formüle edilen bir diyettir. Akdeniz ülkelerinin mutfaklarını kapsayan Akdeniz mutfağından ve kuzeybatı İspanya ve Portekiz'in Atlantik diyetinden farklıdır. Belirli bir zaman ve yerden esinlenmiş olsa da, “Akdeniz diyeti” daha sonra çok sayıda bilimsel çalışmanın sonuçlarına dayanarak rafine edilmiştir.

Bu yaklaşım, işlenmemiş tahıllar, baklagiller, sebzeler ve meyvelere odaklanan bitki bazlı bir beslenmeyi vurgulamaktadır. Ayrıca orta düzeyde balık, süt ürünleri (çoğunlukla peynir ve yoğurt) ve düşük miktarda kırmızı et tüketimini de içermektedir. Diyetin önemli bir parçası olan zeytinyağı, tüm nedenlere bağlı ölüm oranını ve kronik hastalık riskini azaltan potansiyel bir sağlık faktörü olarak incelenmiştir.

Akdeniz diyeti, gözlemsel çalışmalarda tüm nedenlere bağlı ölüm oranlarında azalma ile ilişkilidir. 2017 yılında yapılan bir inceleme, Akdeniz diyetinin kalp hastalığı ve erken ölüm riskini azalttığına dair kanıtlar sunmuştur. Akdeniz diyeti obez kişilerde kilo kaybına yardımcı olabilmektedir. Akdeniz diyeti, DASH diyeti ve vejetaryen diyet ile birlikte 2015-2020 Amerikalılar için Guidelines for Americans beslenme kılavuzunda önerilen üç sağlıklı diyetten biridir.

### 🔎 Sağlığa etkileri

2017 yılında yapılan bir inceleme, Akdeniz diyeti uygulamasının kardiyovasküler hastalıklar, genel kanser vakaları, nörodejeneratif hastalıklar, diyabet ve erken ölüm riskinde azalmaya yol açabileceğine dair kanıtlar bulmuştur. 2018 yılında yapılan bir inceleme, Akdeniz diyeti uygulamasının bulaşıcı olmayan hastalık riskinde azalma, toplam yaşam maliyetlerinde azalma ve ulusal sağlık hizmetleri maliyetlerinde azalma gibi genel sağlık durumunu iyileştirebileceğini göstermiştir. 2016 yılında yapılan bir inceleme, diğer diyetlerle benzer kilo kaybı bulmuştur. 2019 yılında yapılan bir Cochrane incelemesi, Akdeniz tarzı diyet tavsiyesinin hem mevcut kardiyovasküler hastalığı olan hem de olmayan kişilerde kardiyovasküler hastalık oluşumu ve risk faktörleri üzerindeki etkileri konusunda hala belirsizlik olduğunu ortaya koymuştur.

### 🔎 Diyet bileşenleri

Etnik, kültürel, ekonomik ve dini çeşitlilikler nedeniyle farklı ülkelerde ve Akdeniz havzasındaki bireysel nüfuslar arasında “Akdeniz diyetleri” farklılıklar göstermektedir. Diyetisyenler tarafından tanımlandığı şekliyle “Akdeniz diyeti” genellikle Akdeniz Havzası'ndaki diyetler için tipik olmayan aşağıdaki bileşenleri içerir:

Yüksek miktarda zeytinyağı (temel yağ kaynağı olarak) ve bitki bazlı diyet: sebzeler (yeşil yapraklı sebzeler, soğan, sarımsak, domates ve biber dahil), taze meyveler (tatlı veya atıştırmalık olarak tüketilir), tahıllar (çoğunlukla tam tahıllar), kuruyemişler ve baklagiller.

Orta düzeyde balık ve diğer deniz ürünleri, kümes hayvanları, yumurta, süt ürünleri (özellikle peynir ve yoğurt) alımı.

Düşük miktarda kırmızı et, işlenmiş et, rafine karbonhidratlar ve tatlıların alımı.

**Maddenin ana başlıkları:** Sağlığa etkileri · Diyet bileşenleri · Çevreye etkisi · Tarihçe ve araştırmalar

**Komşu kavramlar:**

- [İspanya](https://tr.wikipedia.org/wiki/%C4%B0spanya) — İspanya, resmî adıyla İspanya Krallığı, Avrupa'nın güneybatısında yer alan ve Kuzey Afrika'da da bazı topraklara sahip olan bir ülkedir.
- [Güney İtalya](https://tr.wikipedia.org/wiki/G%C3%BCney_%C4%B0talya) — Güney İtalya veya Mezzogiorno (İtalyanca telaffuz: [ˌmɛddzoˈdʒorno], kelime anlamı "günortası"), geleneksel olarak eski Sicilyateyn Kraliyeti'nin (İtalya Yarımadası'nın güneyi ve Sicilya ile çoğunlukla Sardinya adası…
- [Girit](https://tr.wikipedia.org/wiki/Girit) — Girit (Grekçe: Κρήτη (Krḗtē), Yunanca: Κρήτη (Kríti), Osmanlıca: كرید (girid)), Yunanistan'ın en büyük, Akdeniz'in beşinci büyük adasıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Akdeniz_diyeti) · CC BY-SA 4.0 — Görsel: G.steph.rocket · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:DIETA_MEDITERRANEA_ITALIA.JPG)*

---

## 📝 Çalışma Soruları

1. **Beslenme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Beslenme** maddesinin «Ototrof canlılar (Üretici canlılar)» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Beslenme** ile **Canlı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Diyetisyen** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Diyetisyen** maddesinin «Dünya Sağlık Örgütü sınıflandırması» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Diyetisyen** ile **Diyet** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Vitamin** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Vitamin** maddesinin «Kökenbilim» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Vitamin** ile **Metabolizma** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Akdeniz diyeti** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Akdeniz diyeti** maddesinin «Sağlığa etkileri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Akdeniz diyeti** ile **İspanya** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Beslenme**, **Diyetisyen**, **Vitamin**, **Akdeniz diyeti** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Beslenme ve Diyetetik Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Beslenme ve Diyetetik: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Beslenme ve Diyetetik: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Beslenme ve Diyetetik: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Beslenme ve Diyetetik: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Beslenme ve Diyetetik: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Beslenme ve Diyetetik: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
