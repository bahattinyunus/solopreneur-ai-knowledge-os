[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Futbol Bilimi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Futbol** | Association football | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Futbol sahası** | Football pitch | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Diziliş** | Formation (association football) | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **FIFA Dünya Kupası** | FIFA World Cup | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Futbol Bilimi"])
    B --> K1["Futbol"]
    K1 -.-> K1_1("Takım sporu")
    K1 -.-> K1_2("Spor")
    B --> K2["Futbol sahası"]
    K2 -.-> K2_1("Futbol")
    K2 -.-> K2_2("Futbol kuralları")
    B --> K3["Diziliş"]
    K3 -.-> K3_1("Futbol")
    K3 -.-> K3_2("Defans")
    B --> K4["FIFA Dünya Kupası"]
    K4 -.-> K4_1("FIFA")
    K4 -.-> K4_2("Futbol")
```

---

## 1. Futbol

![Futbol](../../assets/lessons/association_football.webp)

Futbol, on birer oyuncudan oluşan iki takım arasında, kendine özgü bir topla oynanan takım sporudur. 21. yüzyıl itibarıyla 200'ün üzerinde ülkede 250 milyonu aşkın oyuncu tarafından oynanmakta olup dünyadaki en popüler spordur.

Her iki kısa kenarında birer kalenin yer aldığı, dikdörtgen şeklindeki bir sahada oynanır. Oyuncuların amacı, temelde ayak olmak üzere, eller ve kollar hariç vücudun kısımlarını kullanarak topu karşı takımın kalesine sokarak gol atmaktır. İstisnai olarak her iki takımın kalesini koruyan kaleciler, ceza alanı olarak adlandırılan, kendileri için belirlenmiş alanların sınırları dâhilinde topa elle müdahale edebilmektedir. Topun, sahanın uzun kenarlarından saha dışına çıkması durumunda taç atışı (topa son olarak hangi takım oyuncusu temas etmişse karşı takım kullanır), kısa kenarlarından dışarı çıkması durumunda ise köşe (bir oyuncunun, topu kendi kale çizgisi dışına çıkarması durumunda karşı taraf lehine kale çizgisi ile yan çizgisinin kesiştiği noktadan kullanılır) veya aut vuruşu (topun, hücum oyuncuları tarafından kale çizgisi dışına vurulması sonucunda ceza sahası içindeki kale sahasından vuruşu yapılarak top oyuna sokulur) ile oyun yeniden başlar. Kırk beşer dakikalık iki devreye ayrılan 90 dakikadan oluşan bir maçta karşı takımdan daha fazla gol atmayı başaran takım galip gelirken atılan gol sayılarının eşit olması durumunda maç berabere tamamlanır. Bazı müsabakalardaki kurallara göre normal süresi berabere tamamlanan maçlarda on beşer dakikalık iki devre hâlinde oynanan uzatma dakikaları, eşitliğin bu sürede de bozulmaması durumunda penaltı vuruşları sonucunda galip gelen taraf belirlenir.

### 🔎 Etimoloji

"Futbol" kelimesi Türkçeye, İngilizcedeki foot ("ayak") ve ball ("top") kelimelerinin birleştirilmesiyle oluşturulan football kelimesinden geçmiştir. İngilizcede football adını taşıyan diğer futbol sporlarından ayırmak amacıyla, modern futbolun ilk kurallarını belirleyen kurumun adı olan Futbol Birliğinden (İngilizce: The Football Association) yola çıkılarak association football ("birlik futbolu") ifadesi kullanılmaktadır. Football association ifadesindeki soc hecesine -er eki getirilerek oluşturulan ve İngilizce konuşan bazı ülkelerde futbolu tanımlamak için kullanılan soccer kelimesinin çıkışı 1880'lere denk gelir. Günümüzde, İngilizce konuşan ülkelerin bazıları futbolu tanımlamak için yalnızca football ifadesini kullanırken bu kelime diğer bazı dillere değişerek girmiş ve bu şekilde kullanılmaya başlanmıştır.

### 🔎 Tarihçe

FIFA, futbola benzeyen ve bilimsel kanıtlara sahip olan ilk oyunu, MÖ 300-200 yıllarında Çin'de askerî eğitim amacıyla oynanan cuju olarak göstermektedir. Kıl ve tüyle doldurulmuş deriden yapılan bir topun, iki bambu kamışıyla sabitlenen 30–40 cm yüksekliğindeki bir kaleye sokulmasını amaçlayan bu oyunda, topa el ve kollar dışındaki her yerle temas etmek mümkündü. Birkaç yüzyıl sonra Japonya'da, cuju'dan izler taşıyan ve varlığına ilk kez 644 yılında rastlanan kemari adlı oyun ortaya çıktı. Cuju'nun aksine rekabete dayalı olmayan kemari'de amaç, dairesel bir alan içerisinde yer alan oyuncuların topa ayaklarıyla vurarak topu yere düşürmeden birbirine göndermeleriydi.

**Maddenin ana başlıkları:** Etimoloji · Tarihçe · Temel oynanış · Kurallar ve ölçüler · Yönetim kurumları · Yarışmalar · Kadın futbolu · Türevleri ve günlük oynanış

**Komşu kavramlar:**

- [Takım sporu](https://tr.wikipedia.org/wiki/Tak%C4%B1m_sporu) — Takım sporu, aynı amacı paylaşan oyunculardan oluşan takımların karşılaştığı sporlardır.
- [Spor](https://tr.wikipedia.org/wiki/Spor) — Spor, önceden belirlenmiş kurallara göre bireysel veya takım halinde yapılan, genellikle rekabete dayalı yarışma ve kişisel eğlence veya mükemmelliğe ulaşmak için yapılan fiziksel veya zihinsel aktivite.
- [Gol](https://tr.wikipedia.org/wiki/Gol) — Gol, futbol, hentbol, hokey ve buz hokeyi gibi spor müsabakalarında, topun kale çizgisini geçmesi ile kazanılan sayının isimdir.
- [Çin](https://tr.wikipedia.org/wiki/%C3%87in) — Çin, resmî adıyla Çin Halk Cumhuriyeti, Doğu Asya'da Çin Komünist Partisi tarafından tek parti rejimiyle yönetilen üniter egemen devlet.
- [Taç atışı](https://tr.wikipedia.org/wiki/Ta%C3%A7_at%C4%B1%C5%9F%C4%B1) — Taç atışı (İngilizcede "dokunmak" anlamında "touch" sözünden); futbolda topun, sahanın yan çizgilerinden dışarı çıkmasının ardından oyunun tekrar başlaması yöntemi.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Futbol) · CC BY-SA 4.0 — Görsel: Rick Dikeman · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Football_in_Bloomington,_Indiana,_1995.jpg)*

---

## 2. Futbol sahası

![Futbol sahası](../../assets/lessons/football_pitch.webp)

Futbol sahası, doğal veya yapay çimle kaplı, futbol maçlarının oynandığı dikdörtgen şeklindeki alandır. Boyutları ve standartları, futbol kurallarının birinci kuralında belirtilmektedir.

Oyun alanı dikdörtgen şeklindedir. Sahanın yanlarında yer alan iki uzun çizgi taç çizgisi, kısa kenarlarda yer alan çizgiler ise kale çizgisi olarak adlandırılır. Kale çizgileri 45 ile 90 m (50 ile 100 yd) arasında ve birbirleriyle aynı uzunlukta olmalıdır. Taç çizgileri de yine birbirleriyle aynı uzunlukta ve 90 ile 120 m (100 ile 130 yd) arasında olmak zorundadır. Diğer taraftan, uluslararası maçlarda bu uzunluklar kale çizgileri için 64 ile 75 m (70 ile 80 yd), taç çizgileri için ise 100 ile 110 m (110 ile 120 yd) olarak belirlenmiştir. Sahanın tüm çizgileri aynı kalınlıkta olup, 12 cm'nin (5 in) üzerinde olmamalıdır. Sahanın dört köşesine de yüksekliği en az 1,5 m (5 ft) olan ve ucu sivri olmayan birer bayrak direği dikilmesi zorunludur. Orta saha çizgisi hizasında, taç çizgisinin en az 1 m (1 yd) dışına da dikilebilmektedir.

Mart 2008'de, futbol oyun kurallarını belirlemekle sorumlu Uluslararası Futbol Birliği Kurulunun (kısaca IFAB), uluslararası maçlar için saha ölçülerinin 105 m uzunluğunda ve 68 m genişliğinde standartlaşması yönünde bir girişimi oldu. 8 Mayıs 2008'de IFAB tarafından yapılan toplantıda bu konu gündeme getirilse de mevcut kural değişmedi.

Her iki kale çizgisinin ortasına birer kale yerleştirilir. Zemine dik iki direkle, bunları birleştiren ve zemine paralel olan bir üst direkten oluşur. Kale direkleri tahta, metal veya onaylanmış diğer malzemelerden üretilmiş; kare, dikdörtgen, yuvarlak veya elips şeklinde ve beyaz renkli olmalıdır.

### 🔎 Sınırları

Oyun alanı dikdörtgen şeklindedir. Sahanın yanlarında yer alan iki uzun çizgi taç çizgisi, kısa kenarlarda yer alan çizgiler ise kale çizgisi olarak adlandırılır. Kale çizgileri 45 ile 90 m (50 ile 100 yd) arasında ve birbirleriyle aynı uzunlukta olmalıdır. Taç çizgileri de yine birbirleriyle aynı uzunlukta ve 90 ile 120 m (100 ile 130 yd) arasında olmak zorundadır. Diğer taraftan, uluslararası maçlarda bu uzunluklar kale çizgileri için 64 ile 75 m (70 ile 80 yd), taç çizgileri için ise 100 ile 110 m (110 ile 120 yd) olarak belirlenmiştir. Sahanın tüm çizgileri aynı kalınlıkta olup, 12 cm'nin (5 in) üzerinde olmamalıdır. Sahanın dört köşesine de yüksekliği en az 1,5 m (5 ft) olan ve ucu sivri olmayan birer bayrak direği dikilmesi zorunludur. Orta saha çizgisi hizasında, taç çizgisinin en az 1 m (1 yd) dışına da dikilebilmektedir.

### 🔎 Kaleler

Her iki kale çizgisinin ortasına birer kale yerleştirilir. Zemine dik iki direkle, bunları birleştiren ve zemine paralel olan bir üst direkten oluşur. Kale direkleri tahta, metal veya onaylanmış diğer malzemelerden üretilmiş; kare, dikdörtgen, yuvarlak veya elips şeklinde ve beyaz renkli olmalıdır. İki direk arasındaki mesafe 7,32 m (8 yd), üst direkle zemin arasındaki mesafe ise 2,44 m'dir (8 ft). Tüm direklerin boyutları eşit olmalı ve 12 cm'yi (5 in) geçmemelidir. Genellikle kalelerin arkasına birer file konulsa da, bu durum kurallar tarafından zorunlu kılınmamıştır.

Günümüzdeki kale direklerinin kullanımına ilk kez Sheffield Kuralları'nda yer verildi. 1863 yılında, İngiltere Futbol Federasyonu tarafından belirlenen 7,32 m'lik (8 yd) kale genişliği, günümüze kadar korundu.

**Maddenin ana başlıkları:** Sınırları · Kaleler · Kale ve ceza alanı · Diğer ölçüler · Zemin

**Komşu kavramlar:**

- [Futbol](https://tr.wikipedia.org/wiki/Futbol) — Futbol, on birer oyuncudan oluşan iki takım arasında, kendine özgü bir topla oynanan takım sporudur.
- [Futbol kuralları](https://tr.wikipedia.org/wiki/Futbol_kurallar%C4%B1) — Futbol kuralları, futbolun oynanması için hazırlanan kurallardır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Futbol_sahas%C4%B1) · CC BY-SA 4.0 — Görsel: snater.com · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Association_Football_field_diagram_-en.svg)*

---

## 3. Diziliş

![Diziliş](../../assets/lessons/formation_association_football.webp)

Futbolda diziliş, oyuncuların sahadaki pozisyonlarının ne şekilde olduğunu tanımlayan terim. Takımlar, oyun tarzlarına göre çeşitli dizilişler gerçekleştirmektedirler.

Futboldaki dizilişleri tanımlamak için, oyuncuların sahanın boylamasına yer aldıkları pozisyonlar göz önünde bulundurulur. Pozisyonu sabit olan kaleciler dizilişin dışındadır. Kendi kalesine en yakın oyuncu grubundan başlanarak, aynı hat üzerindeki oyuncu sayısına göre diziliş belirtilir. Dört defans, dört orta saha ve iki forvet oyuncusundan oluşan bir diziliş 4-4-2 olarak adlandırılır. Oyunun bu üç ana pozisyonu da kendi içerisinde alt gruplara ayrıldığından, bu alt grupları ifade etmek için daha fazla rakamdan oluşan dizilişler de kullanılmaktadır. 4-2-3-1 dizilişinde orta saha oyuncuları, ikisi defansif ve üçü ofansif olmak üzere iki ana gruba ayrılmıştır.

### 🔎 Terminoloji

Dizişler, oyuncuları (kaleci hariç) sahadaki konumlarına göre kategorize ederek tanımlamaktadır. Defans oyuncularına öncelik verilir. Örneğin 4-4-2, dört defans, dört orta saha ve iki forveti tanımlamak için kullanılır.

Geleneksel olarak, aynı kategorideki oyuncular (örneğin 4-4-2'deki dört orta saha oyuncusu) genellikle saha boyunca oldukça düz bir çizgide oynarlar, dışarıda olanlar ise genellikle biraz daha ileri bir pozisyonda oynarlar. Birçok modern dizilişte durum böyle değildir ve bu da bazı analistlerin kategorileri iki ayrı gruba ayırmasına ve dört, hatta beş numaralı dizilişleri kullanmasını sağlamıştır. Yaygın bir örnek, orta saha oyuncularının iki savunma ve bir hücum oyuncusuna bölündüğü 4-2-1-3'tür; bu nedenle bu dizilişin 4-3-3 tipi olduğu düşünülebilir.

Numaralandırma sistemi 1950'lerde 4-2-4 sistemi geliştirilene kadar mevcut değildi.

### 🔎 Dizilişlerin seçimi ve kullanımı

Dizilişlerin seçimi genellikle teknik direktörün oynatabileceği futbolcu tipleriyle ilgilidir.

Dar dizilişler: Merkezî orta saha oyuncularının çok olduğu takımlar veya merkezden daha iyi hücum yapan takımlar, dizilişte dört veya beş merkezî orta saha oyuncusuna yer vererek 4-1-2-1-2 veya 4-3-2-1 gibi dar dizilişleri benimseyebilir. Bununla birlikte, dar dizilişlerde genişlik sağlamak ve geniş alanlardaki hücumu destekleyebilmek için bek oyuncularına ihtiyaç duyar.

Geniş dizilişler: Forvet ve kanatlarının güçlü olduğu takımlar, 4-2-3-1, 3-5-2 ve 4-3-3 gibi dizilişleri benimseyebilir. Geniş dizilişler hücum yaparken oyunun geniş alana yayılmasını ve defans oyuncularının daha fazla alana odaklanabilmesini sağlar.

Takımlar oyun sırasında dizilişlerini değiştirme gereği duyabilir.

**Maddenin ana başlıkları:** Terminoloji · Dizilişlerin seçimi ve kullanımı · Tarihsel dizilişler · Çağdaş dizilişler · 1-6-3 · Eksik futbolcuyla dizilişler

**Komşu kavramlar:**

- [Futbol](https://tr.wikipedia.org/wiki/Futbol) — Futbol, on birer oyuncudan oluşan iki takım arasında, kendine özgü bir topla oynanan takım sporudur.
- [Defans](https://tr.wikipedia.org/wiki/Defans) — Defans (lit. "savunma"), futbol, basketbol ve diğer bazı takım oyunlarında takım halinde yapılan savunmadır.
- [Orta saha](https://tr.wikipedia.org/wiki/Orta_saha) — Orta saha pozisyonu, futbolda oyuna yön veren ve defans ile forvet arasında köprü görevi gören pozisyondur.
- [Futbol sahası](https://tr.wikipedia.org/wiki/Futbol_sahas%C4%B1) — Futbol sahası, doğal veya yapay çimle kaplı, futbol maçlarının oynandığı dikdörtgen şeklindeki alandır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Dizili%C5%9F) · CC BY-SA 4.0 — Görsel: Unknown authorUnknown author · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Leaflet_advert_for_blackburn_rovers_match-1887.jpg)*

---

## 4. FIFA Dünya Kupası

![FIFA Dünya Kupası](../../assets/lessons/fifa_world_cup.webp)

FIFA Dünya Kupası, uluslararası alanda futboldan sorumlu en üst düzey yönetim organı olan Uluslararası Futbol Federasyonları Birliği (FIFA) üyesi ülkelerin erkek millî takımlarının katılabildiği uluslararası futbol turnuvasıdır. İlk kez düzenlendiği 1930'daki turnuvadan beri, II. Dünya Savaşı sebebiyle gerçekleştirilemeyen 1942 ve 1946 yılları dışında dört yılda bir düzenlenmektedir.

Turnuva öncesindeki üç yıl boyunca süren eleme aşaması vardır. FIFA'ya üye olan 211 ülkenin millî takımlarının katılabildiği eleme aşamasını geçmeyi başaran takımlar "FIFA Dünya Kupası Finalleri" adını taşıyan finaller aşamasında mücadele eder. Finallere ev sahipliği yapan ülke/ülkeler eleme oynamaksızın direkt olarak katılır. Ev sahibi ülke/ülkelerle birlikte toplamda 48 millî takım yer alır. Dörder takımdan oluşan 12 gruba ayrılan katılımcılar, ilk aşamada grubundaki takımlarla birer maç yapar. Grupları ilk iki sırada tamamlayan 24 takım ile en iyi 8 üçüncü toplamda 32 takım tek maçlı eleme sistemiyle gerçekleştirilen ikinci tura geçer. İkinci turdan sonra sırayla son 16, çeyrek final, yarı final ve final aşaması ile turnuva tamamlanır. Ayrıca turnuvada yarı final aşamasında kaybeden iki takım arasında üçüncülük maçı da oynanır.

Günümüze kadar düzenlenmiş olan toplam 23 turnuvada 8 farklı takım şampiyonluğa ulaşmıştır. Her turnuvaya katılmış olan tek takım konumundaki Brezilya, kazandığı 5 şampiyonluk ile kupanın en başarılı takımıdır. İtalya ve Almanya 4 kez, Arjantin 3 kez, İspanya, Fransa ve Uruguay 2 kez, İngiltere ise bir kez şampiyonluk kazanmıştır.

Turnuvanın son şampiyonu, 2026'da düzenlenen turnuvada finalde Arjantin'i uzatmalar sonrasında 1-0 yenen İspanya'dır.

### 🔎 Tarihçe

Dünyada ilk uluslararası millî futbol maçı 20 Kasım 1872'de Glasgow'da İskoçya ve İngiltere arasında oynandı ve 0-0 bitti. İlk uluslararası turnuva ise 1884 yılında düzenlenmeye başlanan British Home Championship'ti. 20. yüzyılda tüm dünyada popülerleşmesinin ardından futbol, 1900 ve 1904 Yaz Olimpiyatları'nda madalya verilmeyen gösteri sporu olarak yer aldı (daha sonraları Uluslararası Olimpiyat Komitesi tarafından resmî yarışma olarak kabul edildi). 1906 Ara Olimpiyatları'nda da futbol kendine yer buldu.

1904'te kurulan Uluslararası Futbol Federasyonları Birliği (FIFA), 1906'da İsviçre'de Olimpiyatlar dışında bir uluslararası futbol turnuvası organize etmeye çalışsa da bu girişim başarılı olamadı. Londra'da düzenlenen 1908 Yaz Olimpiyatları'nda futbol ilk kez resmî yarışma olarak kabul edildi.

### 🔎 Kupa

Dünya Kupası organize edilmeye başladığında, şampiyon olan takımlara dört seneliğine Jules Rimet Kupası verilmekte, bir sonraki turnuvanın şampiyonuna ise kupa devredilmekteydi. Konulan kurala göre üç kez şampiyon olan takım daimi olarak kupayı alacaktı. Brezilya, 1970 Dünya Kupası'nda 3. kez şampiyon olarak bu kupayı müzesine götürme hakkı kazandı. Ancak kupa, 1983'te Brezilya'da çalındı ve o zamandan beri bulunamadı.

Julet Rimet Kupası'nı Brezilya'nın alması sonrasında turnuvada şampiyonluğa ulaşan takımlara verilmek üzere yeni bir kupanın tasarlanması ihtiyacı doğdu. Yedi farklı ülkeden gelen 53 farklı tasarım arasından İtalyan heykeltıraş Silvio Gazzaniga'nın tasarımı seçildi ve 1974'ten itibaren şampiyon olarak takımlara verilmeye başlandı. Yeni kupa 36,5 cm yüksekliğinde 6,175 kg ağırlığındaydı ve 18 ayar altından yapılmıştı.

**Maddenin ana başlıkları:** Tarihçe · Kupa · Format · Ev sahipleri · Yayın ve tanıtım · Seyirciler · Sonuçlar · Ödüller

**Komşu kavramlar:**

- [FIFA](https://tr.wikipedia.org/wiki/FIFA) — FIFA ya da açılımıyla Uluslararası Futbol Federasyonu (Fransızca: Fédération Internationale de Football Association), futbol ve futsalın dünya çapındaki en üst düzey yönetim organıdır.
- [Futbol](https://tr.wikipedia.org/wiki/Futbol) — Futbol, on birer oyuncudan oluşan iki takım arasında, kendine özgü bir topla oynanan takım sporudur.
- [II. Dünya Savaşı](https://tr.wikipedia.org/wiki/II._D%C3%BCnya_Sava%C5%9F%C4%B1) — II. Dünya Savaşı, 1939'dan 1945'e kadar süren küresel savaştır.
- [Tek maçlı eleme sistemi](https://tr.wikipedia.org/wiki/Tek_ma%C3%A7l%C4%B1_eleme_sistemi) — Tek maçlı eleme sistemi, bazı spor turnuvalarında iki tarafın tek bir maç üzerinden karşılaştığı ve kaybeden tarafın turnuvayı kazanma şansını kaybettiği sistemdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/FIFA_D%C3%BCnya_Kupas%C4%B1) · CC BY-SA 4.0 — Görsel: Djuradj Vujcic · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:FIFA_World_Cup_Trophy_photo_by_Djuradj_Vujcic.jpg)*

---

## 📝 Çalışma Soruları

1. **Futbol** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Futbol** maddesinin «Etimoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Futbol** ile **Takım sporu** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Futbol sahası** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Futbol sahası** maddesinin «Sınırları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Futbol sahası** ile **Futbol** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Diziliş** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Diziliş** maddesinin «Terminoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Diziliş** ile **Futbol** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **FIFA Dünya Kupası** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **FIFA Dünya Kupası** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **FIFA Dünya Kupası** ile **FIFA** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Futbol**, **Futbol sahası**, **Diziliş**, **FIFA Dünya Kupası** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Futbol Bilimi Terminolojisi, Performans Dili ve Analitik Hazırlık](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Egzersiz Fizyolojisi, Biyomekanik ve Futbol Performansının Aksiyomları](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Antrenman Planlama, GPS Yük İzleme ve Futbol Analitiği](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Taktik Veri Bilimi, Oyuncu Scouting ve Performans Departmanı Projesi](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Futbol Analitiği: Beklenen Gol (xG), Mekânsal Kontrol ve Dinamik Pozisyon Değerleme](04_Arastirma_ve_Bitirme/arastirma_futbol_analitigi_beklenen_gol_xg_ve_mekansal_kontrol.md)
- [Lisansüstü ve Akademik Kariyer — Lisansüstü Futbol Bilimi Literatürü ve Spor Bilimi Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — UEFA Antrenörlük Lisansları, NSCA ve Performans Bilimi Sertifikasyonları](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
