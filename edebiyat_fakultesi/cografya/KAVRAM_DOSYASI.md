[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Coğrafya — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Coğrafya** | Geography | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 38.873.547 |
| 2 | **Yer küresi** | Globe | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Topoğrafik harita** | Topographic map | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Köppen iklim sınıflandırması** | Köppen climate classification | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Coğrafya"])
    B --> K1["Coğrafya"]
    K1 -.-> K1_1("Dağ")
    K1 -.-> K1_2("Dağılış ilkesi")
    B --> K2["Yer küresi"]
    K2 -.-> K2_1("Dünya")
    K2 -.-> K2_2("Gök küre")
    B --> K3["Topoğrafik harita"]
    K3 -.-> K3_1("Morfolojik")
    K3 -.-> K3_2("Coğrafi")
    B --> K4["Köppen iklim sınıflandırması"]
    K4 -.-> K4_1("Wladimir Köppen")
```

---

## 1. Coğrafya

![Coğrafya](../../assets/lessons/geography.webp)

Coğrafya; beşerî (insanî) sistemleri ve yeryüzünü araştıran, bunlar arasındaki ilişkiyi neden-sonuç ve dağılış ilkesine bağlı olarak inceleyen ve sorgulayan bir bilim dalıdır. Yer ve insanlar arasındaki ilişkiler coğrafyanın konusunu oluşturur. Coğrafya sözcüğü Yunanca “γεωγραφία” gaia (yer) ve gráphein (yazmak, betimlemek) sözcüklerinden türemiştir. Türkçesi yerçizim sözcüğüdür. Zamanımızdan 2200 yıl önce coğrafya terimini ilk kullanan kişi Eratosthenes (MÖ 276-MÖ 194) olmuştur. Gregg ve Leinhardt (1994), coğrafyayı 4 özellikle karakterize edilen bir disiplin olarak tanımlamaktadırlar:

Birincisi, bir yere eşsiz bir karakter kazandıran, yeryüzü üzerindeki özelliklerin dağılımıdır (örneğin dağlar, ırmaklar, denizler vb.).

İkincisi, bazı şeylerin oldukları yerlerde ve zamanda neden ve nasıl meydana geldiğini anlamaktır (örneğin yanardağlar gibi).

Üçüncüsü, meydana gelen olayların, diğer olaylarla ilgisi ve bağlantısıdır (örneğin yağmur ormanlarının tahribi).

Sonuncusu, coğrafyanın haritalar ile bilgilerin ve düşüncelerin iletişimini sağlamasıdır.

Bu dört özellik birbiri ile çok çeşitli yollardan etkileşim içindedir. Bunlardan ilk üçü coğrafyanın dayanak ilkeleridir. Sonuncusu ise coğrafî araştırmalar sonucu elde edilen bilgilerin söylenişidir.

Coğrafyanın bu değişik yönleri arasındaki etkileşim, onu tanımlama amaçlı olarak kesin çizgilerle bölünmesini zorlaştırır. Coğrafi beceriler, yerler, fizikî, beşerî ve çevre coğrafyası biçiminde bir bölümleme, bunlardan bir veya iki alanın coğrafya eğitiminin çeşitli basamaklarında yer alması; öğrencinin çeşitli alanlar arasındaki ilişkiyi anlamasının engellenmesi şeklinde bir sonuç doğurabilir.

### 🔎 Coğrafi bilgi

Coğrafi Bilgi, bir coğrafi varlık hakkındaki bilgidir. Yersel bilgi türüdür. Bu bağlamda Yer mekânsal bilgi olarak da adlandırılır. Coğrafi Bilgi, birbirleriyle bağlantılı üç ayrı bilgiden oluşur:

Coğrafi Konum Bilgisi: Konumsal Bilgi türüdür. Bu bağlamda Yer konumsal Bilgi olarak da adlandırılır. Coğrafi varlığın yeryuvarına ilişkin belli bir datum (referans sistemi) ve projeksiyon (izdüşüm) düzenindeki konum (koordinat) bilgisidir.

Öznitelik Bilgisi: Coğrafi varlığa ilişkin öznitelik ile öznitelik değeri bilgisidir.

Topolojik Bilgi: Matematik (Sayıbilim) biliminin bir alt dalı olan Topoloji bilimi esasları çerçevesinde; bir coğrafi varlığın, diğer coğrafi varlıklara göre komşuluk ilişkileri (sağında, solunda, başında, sonunda vb.) hakkındaki bilgidir.

### 🔎 Araştırma dalları

Fiziki coğrafya ve Beşeri coğrafyadır. Fiziki coğrafya yeryüzünün fiziksel özellikleri (yer, su, hava ve canlılar) ile ilgilenirken beşeri coğrafya bu fiziksel özelliklere göre şekillenmiş insan yaşayışı, ekonomisi gibi toplumsal konularla ilgilenmektedir.

Modern coğrafya mekâna bağlı tüm olayları kendi metot ve teknikleriyle araştırmaktadır. Coğrafyanın beş temel unsuru; Konum, Mekan (yer), Hareket, Bölge ile Beşeri ve Fiziki ortam ilişkisi, coğrafyayı diğer bilimlerden farklılaştırır.

Konum: Her olay ve varlık yeryüzünde tanımlanabilir bir konuma sahiptir. Coğrafya bir olay ve varlığın neden orada yer aldığını, mekanla ilişkisini, insan hayatı üzerindeki etkisini konuma bağlı olarak inceler. Konum; Matematik konum ve Özel konum olarak iki türlü ifade edilir.

**Maddenin ana başlıkları:** Coğrafyanın dalları · Coğrafi bilgi · Araştırma dalları · Coğrafyada temel paradigmalar · Coğrafyanın tarihsel gelişimi · Coğrafi yer şekilleri · Coğrafi olaylar · Yerleşim birimleri

**Komşu kavramlar:**

- [Dağ](https://tr.wikipedia.org/wiki/Da%C4%9F) — Dağ, çevresindeki karasal alanlardan daha yüksek olan kara kütlelerine verilen addır. "Dağlık" sıfatı, dağlarla ilişkili ve kaplı alanları tanımlamak için kullanılır.
- [Dağılış ilkesi](https://tr.wikipedia.org/wiki/Da%C4%9F%C4%B1l%C4%B1%C5%9F_ilkesi) — Dağılış ilkesi, diğer adıyla yayılma ilkesi, coğrafyayı diğer bilim dallarından ayıran temel ilkedir.
- [Gaia](https://tr.wikipedia.org/wiki/Gaia) — Gaia, Gaea ya da Ge, Yunan mitolojisinde yeryüzünün kozmik bir varlık olarak kişileştirilmiş halidir.
- [Türkçe](https://tr.wikipedia.org/wiki/T%C3%BCrk%C3%A7e) — Türkçe ya da Türkiye Türkçesi, Güneydoğu Avrupa ve Batı Asya'da konuşulan, Türk dilleri dil ailesine ait sondan eklemeli bir dildir.
- [Eratosthenes](https://tr.wikipedia.org/wiki/Eratosthenes) — Eratosthenes (Eratosten; Grekçe: Ἐρατοσθένης, MÖ 276 - MÖ 194), Yunan matematikçi, coğrafyacı, astronom ve filozoftur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Co%C4%9Frafya) · CC BY-SA 4.0 — Görsel: Tom Patterson · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Equal-Earth-Map-0-EN_B.jpg)*

---

## 2. Yer küresi

![Yer küresi](../../assets/lessons/globe.webp)

Yer küresi veya dünya küresi; Dünya'nın, başka bir gök cisminin ya da gök küresinin küresel bir modelidir. Küreler haritalara benzer amaçlara hizmet eder; ancak haritaların aksine, yalnızca ölçeğini küçültmek dışında gösterdikleri yüzeyi çarpıtmazlar. Dünya'nın model küresine yer küresi denir. Gök küresinin model küresine ise göksel küre denir.

**Komşu kavramlar:**

- [Dünya](https://tr.wikipedia.org/wiki/D%C3%BCnya) — Dünya, Güneş Sistemi'nde Güneş'e en yakın üçüncü gezegen olup şu an için üzerinde yaşam ve sıvı su barındırdığı kesin olarak bilinen tek astronomik cisimdir.
- [Gök küre](https://tr.wikipedia.org/wiki/G%C3%B6k_k%C3%BCre) — Gökküre, Gökbilim ve seyrüseferde kullanılan, Dünya'yla eşmerkezli ve eşeksenli, devasa çaplı varsayımsal bir küredir.
- [Harita](https://tr.wikipedia.org/wiki/Harita) — Harita, yeryüzünün tümünün ya da bir parçasının belirli oranlarda küçültülmüş bir şekilde bir düzlem üzerinde gösterimidir.
- [Göksel küre](https://tr.wikipedia.org/wiki/G%C3%B6ksel_k%C3%BCre) — Göksel küre, gökyüzündeki yıldızların görünen konumlarını gösteren bir alettir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Yer_k%C3%BCresi) · CC BY-SA 4.0 — Görsel: David Keddie · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_Great_Globe,_Guyot_Hall,_Princeton_University.jpg)*

---

## 3. Topoğrafik harita

![Topoğrafik harita](../../assets/lessons/topographic_map.webp)

Topoğrafik harita, yeryüzünün veya bir parçasının morfolojik yapısının belli bir ölçekte eşyükselti eğrileri

yardımıyla yatay düzlem üzerinde gösterilmesiyle elde edilen harita türüdür. Haritalar üzerinde yeryüzündeki unsurlar değişik simgeler ile işaretlenmektedirler. Topoğrafik haritalar hem doğal hem de beşeri özellikleri gösterirler ve her türlü coğrafi planlama veya büyük ölçekli mimarlıklar, yerbilimleri ve diğer pek çok coğrafi dallarda, madencilik ve diğer yer esaslı kazılar, inşaat mühendisliği ile yürüyüş ve oryantiring gibi aktivitelerde kullanılırlar.

Topoğrafik haritalar ölçeklerine göre küçük, orta ve büyük olmak üzere üçe ayrılırlar;

Küçük ölçekli topoğrafik haritalar – 1/600.000 ve daha küçük

Orta ölçekli topoğrafik haritalar – 1/600.000 ile 1/75.000 arası

Büyük ölçekli topoğrafik haritalar – 1/75.000 ve daha büyük

**Komşu kavramlar:**

- [Morfolojik](https://tr.wikipedia.org/wiki/Morfolojik) — Morfolojinin farklı anlamları ve kullanımları şunlardır:
- [Coğrafi](https://tr.wikipedia.org/wiki/Co%C4%9Frafi) — Coğrafya; beşerî (insanî) sistemleri ve yeryüzünü araştıran, bunlar arasındaki ilişkiyi neden-sonuç ve dağılış ilkesine bağlı olarak inceleyen ve sorgulayan bir bilim dalıdır.
- [Mimarlık](https://tr.wikipedia.org/wiki/Mimarl%C4%B1k) — Mimarlık, mimari veya arkitektür, binaları ve diğer fiziki yapıları tasarlama ve kurma sanatı ve bilimidir.
- [Yerbilimleri](https://tr.wikipedia.org/wiki/Yerbilimleri) — Yer bilimleri, Dünya'nın ve atmosferinin fiziksel ve kimyasal yapısıyla uğraşan bir bilim dalı olup, Dünya gezegenine ait bütün doğa bilimi alanlarını kapsar.
- [Madencilik](https://tr.wikipedia.org/wiki/Madencilik) — Madencilik, yeraltındaki maden cevherlerinin araştırılması, çıkarılması ve işletilmesiyle ilgili teknik ve yöntemlerin bütünüdür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Topo%C4%9Frafik_harita) · CC BY-SA 4.0 — Görsel: USGS · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Topographic_map_example.png)*

---

## 4. Köppen iklim sınıflandırması

![Köppen iklim sınıflandırması](../../assets/lessons/koppen_climate_classification.webp)

Köppen iklim sınıflandırması, tüm dünyada en sık kullanılan iklim sınıflandırma yöntemlerinden biridir. Bu yöntem 1900'lü yıllarda Alman klimatolog Wladimir Köppen tarafından ortaya atılmış ve 1918 ile 1936 yılları arasında yine Köppen tarafından büyük ölçüde geliştirilmiştir.Köppen-Geiger iklim sınıflandırması, iklim tiplerini belirlemek için uzun dönemli aylık sıcaklık ve yağış verilerini kullanır.Bu sınıflandırma, farklı dönemlerdeki küresel ve bölgesel iklim değişimlerini incelemek için de kullanılmaktadır.Bu nedenle Köppen iklim bölgelerini ayırırken bitki örtüsünün dağılışını göz önüne almıştır. Köppen sınıflandırması bir bölgenin yıllık ve aylık sıcaklık ortalaması ile yağış miktarını hesaplayarak iklim bölgelerinin sınırlarını çizer. Köppen iklim sınıflandırması, en yaygın kullanılan iklim sınıflandırma sistemlerinden birisidir. İlk olarak Alman - Rus bilimci Wladimir Köppen (1846 - 1940) 1884'te Köppen tarafından, özellikle 1918 - 1936'da yapılan birkaç değişiklikle yayınlandı. Daha sonra, iklim bilimci Rudolf Geiger sınıflandırma sisteminde bazı değişiklikler yaptı ve bu nedenle bazen Köppen - Geiger iklim sınıflandırma sistemi olarak adlandırıldı.

Köppen iklim sınıflandırması, iklimleri beş ana gruba ayırmıştır. Bu gruplar; A (tropikal), B (kuru), C (ılıman), D (kıtasal) ve E (kutupsal) olmak üzere beş farklı gruplar oluşturmuştur. Her grup ve alt gruplar bir harfle temsil edilmektedir. E grubundakiler dışında tüm iklimlere bir mevsimsel yağış, alt gruba ise bir harf atanır. Örneğin, Af, tropikal yağmur ormanı yağmur iklimini gösterir.

### 🔎 İklim ɓölgeleri

Tropikal iklim bölgesi: Bu tür bir iklim yılın her ayı 18 °C veya daha yüksek sıcaklıkta önemli yağışlarla birlikte vardır.

Af: Tropikal yağmur ormanı iklimi; Her ay ortalama yağış en az 60 mm'den gelmektedir. (Örneğin; Kongo)

Am: Tropikal muson iklimi; 60 mm'den daha az yağış alan bir iklim türüdür. Güneydoğu taraflarında özellikle Vietnam, Çin ve Japonya gibi ülkelerde görülmektedir. (Örn. Batı Hindistan)

Aw: Tropikal nemli iklim ve savan iklimi; En kurak iklim türüne sahip olan bir iklim türüdür. Genellikle arap yarımadasındaki ülkelerde sıkça görülmektedir. Yağış oranı yok denilecek kadar azdır. (Örn. Sudan)

Kurak iklim bölgesi: Bu tür bir iklim, az yağış olarak da tanımlanabilir. Milimetre cinsinden eşik, Santigrat cinsinden ortalama yıllık sıcaklığın 20 ile çarpılması ve ardından eklenmesi ile belirlenmektedir. Sıcaklığı belirtmek için üçüncü bir harf eklenebilir.

### 🔎 Grup B: Kuru (çöl ve yarı kurak ) İklimler

Bu iklimler potansiyel evapotranspirasyona yaklaşan bir eşik değerin altındaki yıllık yağış miktarı ile karakterize edilir. Eşik değeri (mm cinsinden) aşağıdaki şekilde hesaplanmaktadır.

Yıllık ortalama sıcaklığı °C cinsinden 20 ile çarpıp ardından ekliyoruz.

A -): Toplam yağışın %70'i veya daha fazlası yılın yüksek güneş yarısında ise 280 (Kuzey Yarımküre' de Nisan'dan Eylül'e veya Güney Yarımküre'de Ekim'den Mart' a kadardır.)

B -): Veyahut uygulanabilir dönemde toplam yağışın %30-%70'i alınırsa 140 veya 0 toplam yağışın %30'undan azı bu şekilde alınıp sonuç bulunur.

Modern iklimbilimciler tarafından kullanılan değiştirilmiş Köppen sistemine göre, yılın yüksek güneşli günlerinde toplam yağış yerine yılın en sıcak altı ayındaki toplam yağış referans alınır.

Yıllık yağış bu eşiğin %50'sinden azsa sınıflandırma BW'dir. (Kurak: çöl iklimi); %50-%100 aralığı içindeyse, sınıflandırma BS'dir.

**Maddenin ana başlıkları:** İklim ɓölgeleri · Grup B: Kuru (çöl ve yarı kurak ) İklimler · GRUP C: Ilıman / mezotermal iklimler · Grup D: Kıtasal / Mikrotermal İklimler · Grup E: Kutupsal iklimler · Diğer Köppen iklim haritaları · İklim Kayıtları

**Komşu kavramlar:**

- [Wladimir Köppen](https://tr.wikipedia.org/wiki/Wladimir_K%C3%B6ppen) — Wladimir Köppen (7 Ekim 1846 - 22 Haziran 1940), Rus-Alman coğrafyacı, meteorolog ve botanikçidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/K%C3%B6ppen_iklim_s%C4%B1n%C4%B1fland%C4%B1rmas%C4%B1) · CC BY-SA 4.0 — Görsel: Beck, H.E., McVicar, T.R., Vergopolan, N., Alexis, B., Lutsko, N.J.,… · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Koppen-Geiger_Map_v2_World_1991%E2%80%932020.svg)*

---

## 📝 Çalışma Soruları

1. **Coğrafya** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Coğrafya** maddesinin «Coğrafyanın dalları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Coğrafya** ile **Dağ** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Yer küresi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Yer küresi** ile **Dünya** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Topoğrafik harita** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Topoğrafik harita** ile **Morfolojik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **Köppen iklim sınıflandırması** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **Köppen iklim sınıflandırması** maddesinin «İklim ɓölgeleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
10. **Köppen iklim sınıflandırması** ile **Wladimir Köppen** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Coğrafya**, **Yer küresi**, **Topoğrafik harita**, **Köppen iklim sınıflandırması** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Coğrafya Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Coğrafya: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Coğrafya: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Coğrafya: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Coğrafya: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Coğrafya: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Coğrafya: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
