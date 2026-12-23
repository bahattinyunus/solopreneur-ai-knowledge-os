[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 İktisat — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Ekonomi** | Economics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 20.530.820 |
| 2 | **Arz ve talep** | Supply and demand | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 89.636 |
| 3 | **Adam Smith** | Adam Smith | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **New York Menkul Kıymetler Borsası** | New York Stock Exchange | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["İktisat"])
    B --> K1["Ekonomi"]
    K1 -.-> K1_1("Ekonomi")
    K1 -.-> K1_2("Üretim")
    B --> K2["Arz ve talep"]
    K2 -.-> K2_1("Mikroekonomi")
    K2 -.-> K2_2("Talep")
    B --> K3["Adam Smith"]
    K3 -.-> K3_1("Ekonomi")
    K3 -.-> K3_2("Kapitalizm")
    B --> K4["New York Menkul Kıymetler Borsası"]
    K4 -.-> K4_1("New York")
    K4 -.-> K4_2("Menkul kıymetler borsası")
```

---

## 1. Ekonomi

![Ekonomi](../../assets/lessons/economics.webp)

Ekonomi veya İktisat, mal ve hizmetlerin üretim, dağıtım ve tüketimini inceleyen sosyal bilimdir. Ekonomi, ekonomik aktörlerin davranış ve etkileşimlerine ve ekonomilerin nasıl işlediğine odaklanır. Mikroekonomi, bireysel ajanlar ve piyasalar, bunların etkileşimleri ve etkileşimlerin sonuçları da dahil olmak üzere ekonomideki temel unsurlar olarak görülen şeyleri analiz eden bir alandır. Bireysel aracılar arasında örneğin hane halkı, firmalar, alıcılar ve satıcılar yer alabilir. Makroekonomi, üretim, tüketim, tasarruf ve yatırımın etkileşim içinde olduğu bir sistem olarak ekonomi ve emek, sermaye ve toprak kaynaklarının istihdamı, para birimi enflasyonu, ekonomik büyüme ve bu unsurlara etkisi olan kamu politikaları gibi ekonomiyi etkileyen faktörleri analiz eder.

Ekonomideki diğer geniş ayrımlar arasında "olanı" tanımlayan pozitif ekonomi ile "olması gerekeni" savunan normatif ekonomi, ekonomi teorisi ile uygulamalı ekonomi, rasyonel ekonomi ile davranışsal ekonomi ve ana akım ekonomi ile heterodoks ekonomi arasındaki ayrımlar yer alır.

### 🔎 Metodoloji

Ana akım ekonomi teorisi, çeşitli kavramları kullanan a priori nicel ekonomik modellere dayanır. Teori tipik olarak ceteris paribus varsayımıyla ilerler, bu da söz konusu değişken dışındaki açıklayıcı değişkenlerin sabit tutulması anlamına gelir. Teoriler oluşturulurken amaç, en azından bilgi gereksinimleri açısından basit, tahminler açısından daha kesin ve önceki teorilere kıyasla ek araştırma üretme açısından daha verimli olan teoriler bulmaktır.

Ekonomik teoriler, büyük ölçüde ekonomik veriler kullanılarak ekonometri yoluyla sıklıkla ampirik olarak test edilir.

### 🔎 Ekonomi biliminin dalları

Mikroekonomi, bir pazar yapısını oluşturan varlıkların pazar sistemi oluşturmak için pazarda nasıl etkileşime girdiğini inceler. Bu kuruluşlar, genellikle ticarete konu olan birimlerin kıtlığı ve düzenleme altında faaliyet gösteren, çeşitli sınıflandırmalara sahip özel ve kamuya açık oyuncuları içerir. Ticareti yapılan ürün, elma gibi somut bir ürün veya onarım hizmeti, hukuk danışmanlığı veya eğlence gibi bir hizmet olabilir.

Makroekonomi, genel denge teorisinin basitleştirilmiş biçimini kullanarak, büyük toplamları ve bunların etkileşimlerini "yukarıdan aşağıya" açıklamak için ekonomiyi bütün olarak inceler. Bu tür toplamlar, milli gelir ve çıktıyı, işsizlik oranı ve fiyat enflasyonu ve toplam tüketim ve yatırım harcamalarını ve bunların bileşenleri gibi alt kümeleri içerir. Ayrıca para politikası ve maliye politikası'nın etkilerini de inceler.

**Maddenin ana başlıkları:** Metodoloji · Ekonomi biliminin dalları

**Komşu kavramlar:**

- [Ekonomi](https://tr.wikipedia.org/wiki/Ekonomi) — Ekonomi veya İktisat, üretim, ticaret, dağıtım ve tüketim, ithalat ve ihracattan oluşan insan etkinliğidir.
- [Üretim](https://tr.wikipedia.org/wiki/%C3%9Cretim) — Üretim; insan ihtiyaçlarını karşılamak için mal ve hizmetlerin miktarını ya da faydalarını artırmaya yönelik çabalar olarak tanımlanabilir.
- [Tüketim](https://tr.wikipedia.org/wiki/T%C3%BCketim) — Tüketim; üretilen mal ve hizmetlerin; gereksinim ve isteklerini karşılamaları amacıyla insanlar tarafından kullanılmasıdır.
- [Mikroekonomi](https://tr.wikipedia.org/wiki/Mikroekonomi) — Mikroekonomi, ekonomiyi tüketiciler, firmalar ve endüstriler düzeyinde inceleyen disiplindir.
- [Makroekonomi](https://tr.wikipedia.org/wiki/Makroekonomi) — Makroekonomi, ekonomi biliminin; toplam tüketim, toplam üretim, toplam tasarruf, toplam yatırım, toplam gelir (millî gelir) ve istihdam gibi toplam büyüklüklerini inceleyen ve bunlar ile ilgili çözümleme ve çıkarımlar…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ekonomi_%28bilim_dal%C4%B1%29) · CC BY-SA 4.0 — Görsel: SilverStar at English Wikipedia · CC BY 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Supply-demand-right-shift-demand.svg)*

---

## 2. Arz ve talep

![Arz ve talep](../../assets/lessons/supply_and_demand.webp)

Mikroekonomi teorisinde, arz ve talep arasındaki karşılıklı dengeye dayanan ekonomi modeli, rekabet içindeki piyasalardaki ürünlerin fiyatlarını ve satışlarını tanımlamak, açıklamak ve tahmin etmek için, Alfred Marshall ve Leon Walras tarafından geliştirilmiştir. Bu model sadece önemli görülen stilize edilmiş gerçekleri inceleyip teorinin gelişmesine yardım etmeyen gerçekleri bir kenara iterek (yani Ockham'ın Usturasını kullanarak) bilimsel hipotezlerin nasıl ortaya çıkarıldığına güzel bir örnektir. Bu nedenle belirsiz bir pazarı tanımlamak için kullanılan yaklaşımdır.

Tarihte, piyasadaki bir mal için gösterilen taleple o malın fiyatı arasındaki ters yönlü ilişkiye değindiği bilinen ilk kişi İbrahim ibn Edhem'dir (718-782). İbrahim ibn Edhem bir gün bir malın fiyatını sordu ve fiyatın pahalı olduğundan kendisine şikâyet edilmesi üzerine şöyle dedi; "Almamakla onu ucuzlatınız". Arz ve talep yasası 1776'da Adam Smith tarafından popüler hale getirilmiş bir ekonomik teoridir.

Talep yasası (The Law of Demand), bir piyasada bulunan satın alıcıların davranışlarını, yani taleplerini, açıklama hedefli bir teoriye dayanır. Bir mal için olan talep miktarını belirleyen en önemli unsurun o malın fiyatı olduğuna dayanır. Talep yasası o malın satın alıcıları tarafından istenen talep miktarı ile o malın mümkün piyasa fiyatları arasındaki ters yönlü kısmi ilişkiye verilen addır. Bir malın fiyatı arttıkça o mal piyasasında o maldan satın alınmak istenen miktar azalmakta, bir malın fiyatı azaldıkça o maldan alınmak istenen miktar artmaktadır.

### 🔎 Tarihi

Tarihte, piyasadaki bir mal için gösterilen taleple o malın fiyatı arasındaki ters yönlü ilişkiye değindiği bilinen ilk kişi İbrahim ibn Edhem'dir (718-782). İbrahim ibn Edhem bir gün bir malın fiyatını sordu ve fiyatın pahalı olduğundan kendisine şikâyet edilmesi üzerine şöyle dedi; "Almamakla onu ucuzlatınız". Arz ve talep yasası 1776'da Adam Smith tarafından popüler hale getirilmiş bir ekonomik teoridir.

### 🔎 Talep Yasası

Talep yasası (The Law of Demand), bir piyasada bulunan satın alıcıların davranışlarını, yani taleplerini, açıklama hedefli bir teoriye dayanır. Bir mal için olan talep miktarını belirleyen en önemli unsurun o malın fiyatı olduğuna dayanır. Talep yasası o malın satın alıcıları tarafından istenen talep miktarı ile o malın mümkün piyasa fiyatları arasındaki ters yönlü kısmi ilişkiye verilen addır. Bir malın fiyatı arttıkça o mal piyasasında o maldan satın alınmak istenen miktar azalmakta, bir malın fiyatı azaldıkça o maldan alınmak istenen miktar artmaktadır. Unutulmamalıdır ki bir piyasada satın alıcıların o maldan ne kadar miktar satın alma davranışlarına, o malın kendi fiyatının yanında, (ortalama gelir, gelir dağılımı, diğer malların fiyatları, psikolojik etkenler gibi) başka değişkenler de tesir etmektedir.

**Maddenin ana başlıkları:** Tarihi · Talep Yasası · Arz yasası · Piyasa dengesi

**Komşu kavramlar:**

- [Mikroekonomi](https://tr.wikipedia.org/wiki/Mikroekonomi) — Mikroekonomi, ekonomiyi tüketiciler, firmalar ve endüstriler düzeyinde inceleyen disiplindir.
- [Talep](https://tr.wikipedia.org/wiki/Talep) — Talep piyasalarda, belirli bir mal ve hizmete yönelen, belirli bir satın alma gücüyle desteklenmiş, satın alma isteğidir.
- [Alfred Marshall](https://tr.wikipedia.org/wiki/Alfred_Marshall) — Alfred Marshall, (26 Temmuz 1842, Bermondsey - 13 Temmuz 1924 Cambridge), İngiliz iktisatçı.
- [Leon Walras](https://tr.wikipedia.org/wiki/Leon_Walras) — Marie-Esprit-Léon Walras (Fransızca telaffuz: [valʁas]; 16 Aralık 1834 – 5 Ocak 1910) Fransız matematiksel iktisatçı ve Georgist idi. marjinal değer teorisini (William Stanley Jevons ve Carl Menger'den bağımsız olarak)…
- [Ockham'ın Usturası](https://tr.wikipedia.org/wiki/Ockham%27%C4%B1n_Usturas%C4%B1) — Ockham'ın usturası, Occam'ın usturası, Ocham'ın usturası (Latince: Novacula Occami), tutumluluk yasası veya basitlik yasası (Latince: Lex parsimoniae), "olasılıkların zorunluluk olmadan çoğaltılmaması gerektiği"…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Arz_ve_talep) · CC BY-SA 4.0 — Görsel: The Editors of Encyclopaedia Britannica · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Supply_and_Demand_curve.png)*

---

## 3. Adam Smith

![Adam Smith](../../assets/lessons/adam_smith.webp)

Adam Smith FRSA (/ˈædəm smɪθ/; y. 16 Haziran [E.U. 5 Haziran] 1723 – 17 Temmuz 1790), "Ekonominin Babası" ve "Kapitalizmin Babası" olarak anılan İskoç ekonomist, ahlak filozofu, politik ekonominin öncüsü ve İskoç Aydınlanması sırasındaki önemli bir figürdü.

Smith, Ahlaki Duygular Teorisi (İngilizce: The Theory of Moral Sentiments) (1759) ve Milletlerin Zenginliğinin Doğası ve Nedenleri Üzerine Bir İnceleme (İngilizce: An Inquiry into the Nature and Causes of the Wealth of Nations) (1776) adlarında iki klasik eser yazdı. Kısaca Ulusların Zenginliği olarak bilinen ikinci kitabının, Smith'in başyapıtı ve ilk modern ekonomi çalışması olduğu düşünülür. Adam Smith bu eserinde mutlak üstünlükler teorisini öne sürmüştür.

Genellikle etik problemleri üzerine filozofluk yapması nedeniyle ekonomik açıklamalarında asıl işinin etkileri yoğun görülür. Ekonomide ve doğal olaylarda bir düzen olduğunu ve bunun gözlem ve ahlâk hissi ile tespit edilebileceğini söyler.

### 🔎 Yaşamı

Adam Smith, İskoçya'nın Kirkcaldy şehrinde çalışan bir gümrük denetleyicisinin oğlu olarak dünyaya geldi. Kesin doğum tarihi kayıtlarda olmasa da 5 Haziran 1723'te, babasının ölümünden 6 ay sonra vaftiz edilmiştir. Yaklaşık 4 yaşlarında bir çingene çetesi tarafından kaçırılmış, ama kısa zamanda amcası tarafından kurtarılıp annesine geri teslim edilmiştir. Smith bu sıkıntıyı kısa sürede atlatıp annesi ile eski yakınlığını kısa zamanda yakalamıştır.

On dört yaşında Glasgow Üniversitesi'nde ahlak felsefesi konusunda, Francis Hutcheson'ın yanında eğitim görmeye başlamıştır. Özgürlük, hukuk ve ifade özgürlüğü konularındaki tutkusu burada alevlenmiştir. 1740 yılında Oxford'daki Balliol Koleji'nde okumaya başlamış fakat 1746 yılında okulu terk edip Oxford'un imtiyaz denetimi konusunda eleştirmenlik yapmaya başlamıştır.

### 🔎 Ulusların Zenginliği

Bu kitabın ana konusu ekonomik büyümedir.

Ölümünden kısa bir süre önce Smith, neredeyse bütün yayımlanmamış yazılarını yok etmişti. Sanıldığı kadarıyla, son yıllarında iki büyük tez üzerinde çalışıyordu; bir tanesi hukuk teorisi ve tarihi, diğeri de bilim ve sanat hakkında. Ölümünden sonra, 1795'te yayımlanan Essays on Philosophical Subjects muhtemelen ikinci tezinin bir kısmını kapsamaktadır.

Ulusların Zenginliği, ekonomik disiplinin ortaya çıkmasını ve aynı zamanda özerk ve sistematik hale gelmesini sağladığı için döneminde etkili bir eserdi. Batı dünyasında, konusundaki yayımlanan en nüfuzlu kitap olduğu söylenebilir. 1776'da piyasaya çıktığında, İngiltere ve Amerika'da serbest ticaret anlayışı yaygınlaşmaktaydı; ve kitap ekonomik başarı için büyük külçe rezervlerinin önemli olduğunu savunduğu teori olan merkantilizme karşı klasik bir bildirge haline geldi.

**Maddenin ana başlıkları:** Yaşamı · Ulusların Zenginliği · Teorileri

**Komşu kavramlar:**

- [Ekonomi](https://tr.wikipedia.org/wiki/Ekonomi) — Ekonomi veya İktisat, üretim, ticaret, dağıtım ve tüketim, ithalat ve ihracattan oluşan insan etkinliğidir.
- [Kapitalizm](https://tr.wikipedia.org/wiki/Kapitalizm) — Kapitalizm, bir yandan belirli bir ekonomik ve toplumsal düzeni, diğer yandan ise ekonomi tarihinin bir dönemini ifade eder.
- [Ekonomist](https://tr.wikipedia.org/wiki/Ekonomist) — Ekonomist veya iktisatçı, sosyal bilimlerin bir dalı olan ekonomi alanında uzmanlaşan kişi.
- [İskoç Aydınlanması](https://tr.wikipedia.org/wiki/%C4%B0sko%C3%A7_Ayd%C4%B1nlanmas%C4%B1) — İskoç Aydınlanması (İskoçça (Cermen dili): Scots Enlichtenment, İskoçça (Kelt dili): Soillseachadh na h-Alba) olarak adlandırılan tarihsel dönem, İskoçya'da 18. yüzyılda entelektüel ve bilimsel başarıların dışavurumu…
- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Adam_Smith) · CC BY-SA 4.0 — Görsel: Unknown authorUnknown author · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Adam_Smith_The_Muir_portrait.jpg)*

---

## 4. New York Menkul Kıymetler Borsası

![New York Menkul Kıymetler Borsası](../../assets/lessons/new_york_stock_exchange.webp)

New York Menkul Kıymetler Borsası (İngilizce: New York Stock Exchange; NYSE), Amerika Birleşik Devletleri, New York City, Aşağı Manhattan, 11 Wall Street'te bulunan menkul kıymet borsasıdır. Kasım 2010'da Dünyanın en büyük borsalarının Market capları \$13.39 trilyon değeri bulan hisseye sahiptir. 2008 yılında ortalama \$153 milyar günlük işlem hacmine ulaşmaktadır.

NYSE 1903'te Wall Street Numara 11'deki binaya taşınmıştır. Binanın girişi bir yan cadde olan 18 Broad Street tarafındaydı. Bu bina New York Borsası'nın günümüze kadar olan yeridir.

Wall Street 1907 yılında ağır bir banka krizi geçirmiştir. 14 Mart 1907'de finansal dönüşümün güvencesi olarak büyük bir kısmı kullanılan Union Pacific Railroad demir yolu şirketinin hisseleri elli puan düşerken Dow Jones Endeksi yüzde 8,29 değer kaybetmiştir. 21 Kasım 1907'de Ulusal Ticaret Bankası (National Bank of Commerce) o zamanlar New York'un üçüncü en büyük bankası olan Knickerbocker Trust Şirketi'nin dönüşümünü kurtarmayı reddetmiştir. Bundan bir gün sonra Knickerbocker Trust şirketi üzerine yoğun bir şekilde yığılma Wall Street'te genel bir paniğe neden olmuştur. Bankalar verdikleri kredileri geri istemişlerdir, borsadaki hisse kurları kâr getirmiştir. Diğer bankacılarla görüşüp likidite desteği hazırlayan işletmeci ve bankacı John Pierpont Morgan bir yatıştırma sağlamıştır. Ancak Dow Jones Endeksi 1907 yılının sonunda sene başına göre yüzde 37,73 daha düşük oranda kota etmiştir. 1907'deki ekonomik kriz süresince kredi sağlamadaki sorunlar 23 Aralık 1913'te Birleşik Devletler Rezerv Bankası'nın kurulmasına zemin hazırlamıştır.

### 🔎 Tarihçe

NYSE 1903'te Wall Street Numara 11'deki binaya taşınmıştır. Binanın girişi bir yan cadde olan 18 Broad Street tarafındaydı. Bu bina New York Borsası'nın günümüze kadar olan yeridir.

Wall Street 1907 yılında ağır bir banka krizi geçirmiştir. 14 Mart 1907'de finansal dönüşümün güvencesi olarak büyük bir kısmı kullanılan Union Pacific Railroad demir yolu şirketinin hisseleri elli puan düşerken Dow Jones Endeksi yüzde 8,29 değer kaybetmiştir. 21 Kasım 1907'de Ulusal Ticaret Bankası (National Bank of Commerce) o zamanlar New York'un üçüncü en büyük bankası olan Knickerbocker Trust Şirketi'nin dönüşümünü kurtarmayı reddetmiştir. Bundan bir gün sonra Knickerbocker Trust şirketi üzerine yoğun bir şekilde yığılma Wall Street'te genel bir paniğe neden olmuştur. Bankalar verdikleri kredileri geri istemişlerdir, borsadaki hisse kurları kâr getirmiştir.

### 🔎 NYSE Endeksleri

NYSE'de kote edilen toplam piyasa değerleri en büyük olan 100 şirketten oluşur. Şirketlerin toplam piyasa değerleri 5.7 trilyon \$ ve Amerika'daki tüm şirketlerin piyasa değerlerinin 31.12.2003 tarihinde %46'sını oluşturmaktadır. NYSE'deki tüm şirketlerin piyasa değerlerinin de %40'ını oluşturmaktadır.

NYSE'nin toplam piyasa değeri en yüksek ve Amerikan olmayan 100 şirketten oluşmuştur. Bu endeks, Uluslararası Piyasaları takip etmek ve yatırımcı araştırmaları yönlendirmek amaçlı tasarlanmıştır.

Teknoloji, Medya ve İletişim sektöründeki en büyük 100 şirketten oluşmaktadır.

NYSE US100 ve NYSE Uluslararası 100 endeksinin bir kombinasyonudur. En büyük 200 şirketin performansını yansıtır.

NYSE Composite Endeksi, 1966 yılında genel olarak NYSE'deki tüm hisse senetlerinin performanslarının ölçülmesi için oluşturulmuştur.

**Maddenin ana başlıkları:** Tarihçe · NYSE Endeksleri · Popüler kültürde

**Komşu kavramlar:**

- [New York](https://tr.wikipedia.org/wiki/New_York) — New York, genellikle New York City (NYC) olarak anılır, Amerika Birleşik Devletleri'nin en kalabalık şehridir.
- [Menkul kıymetler borsası](https://tr.wikipedia.org/wiki/Menkul_k%C4%B1ymetler_borsas%C4%B1) — Menkul kıymetler borsası, hisse senedi komisyoncuları ve tüccarların hisse senedi, tahvil ve diğer menkul kıymetleri satın alıp satabildiği borsalardır.
- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Amerika Birleşik Devletleri](https://tr.wikipedia.org/wiki/Amerika_Birle%C5%9Fik_Devletleri) — Amerika Birleşik Devletleri (ABD), daha yaygın kullanılan adıyla Amerika veya Birleşik Devletler, Kuzey Amerika kıtasında Kanada ve Meksika arasında bulunan bir ülkedir.
- [Wall Street](https://tr.wikipedia.org/wiki/Wall_Street) — Wall Street, New York şehrinin Aşağı Manhattan bölgesindeki Finans Bölgesi'nde yer alan bir caddedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/New_York_Menkul_K%C4%B1ymetler_Borsas%C4%B1) · CC BY-SA 4.0 — Görsel: Jeffrey Zeldman from Manhattan, USA · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:New_York_Stock_Exchange_Facade_2015.jpg)*

---

## 📝 Çalışma Soruları

1. **Ekonomi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Ekonomi** maddesinin «Metodoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Ekonomi** ile **Ekonomi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Arz ve talep** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Arz ve talep** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Arz ve talep** ile **Mikroekonomi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Adam Smith** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Adam Smith** maddesinin «Yaşamı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Adam Smith** ile **Ekonomi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **New York Menkul Kıymetler Borsası** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **New York Menkul Kıymetler Borsası** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **New York Menkul Kıymetler Borsası** ile **New York** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Ekonomi**, **Arz ve talep**, **Adam Smith**, **New York Menkul Kıymetler Borsası** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — İktisadi Terminoloji, Matematiksel Notasyon ve Akademik Hazırlık](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — İktisadın Temel Aksiyomları: Rasyonel Seçim, Fayda Maksimizasyonu ve Piyasa Dengesi](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Çekirdek İktisat Kuramı: Mikro, Makro, Ekonometri ve Oyun Kuramı](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İleri İktisat Uzmanlıkları: Davranışsal İktisat, Para Politikası ve Mekanizma Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Makroekonomik Kaldıraç, Likidite Tuzakları ve Dijital Merkez Bankası Paraları (CBDC)](04_Arastirma_ve_Bitirme/arastirma_makroekonomik_kaldirac_ve_merkez_bankaciligi.md)
- [Lisansüstü ve Akademik Kariyer — Lisansüstü İktisat Literatürü, Nedensel Çıkarım ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — İktisat İçin Küresel Finans, Risk ve Politika Standartları Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
