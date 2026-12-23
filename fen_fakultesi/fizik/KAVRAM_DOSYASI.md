[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Fizik — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Fizik** | Physics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 47.004.043 |
| 2 | **Çift yarık deneyi** | Double-slit experiment | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 1.511 |
| 3 | **Büyük Hadron Çarpıştırıcısı** | Large Hadron Collider | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 161.733 |
| 4 | **Genel görelilik** | General relativity | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 77.866 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Fizik"])
    B --> K1["Fizik"]
    K1 -.-> K1_1("Uzayzaman")
    K1 -.-> K1_2("Enerji")
    B --> K2["Çift yarık deneyi"]
    K2 -.-> K2_1("Modern fizik")
    K2 -.-> K2_2("Fotoelektrik etki")
    B --> K3["Büyük Hadron Çarpıştırıcısı"]
    K3 -.-> K3_1("Çarpıştırıcı")
    K3 -.-> K3_2("CERN")
    B --> K4["Genel görelilik"]
    K4 -.-> K4_1("Teori")
    K4 -.-> K4_2("Albert Einstein")
```

---

## 1. Fizik

![Fizik](../../assets/lessons/physics.webp)

Fizik; maddeyi, maddenin uzayzaman içinde hareketini, enerji ve kuvvetleri inceleyen doğa bilimi. Fizik, temel bilimlerden biridir. Temel amacı evrenin işleyişini araştırmaktır. Fizik en eski bilim dallarından biridir. 16. yüzyıldan bu yana kendi sınırlarını çizmiş modern bir bilim olmasına karşın, Bilimsel Devrim'den önce 2.000 sene boyunca felsefe, kimya, matematik ve biyolojinin belirli alt dalları ile eş anlamlı olarak kullanılmıştır. Buna karşın, matematiksel fizik ve kuantum kimyası gibi alanlardan dolayı fiziğin sınırlarını net olarak belirlemek güçtür.

Fizik, tüm bilimsel sahalar üzerinde etkilidir. Matematik, felsefe gibi soyut sahalara yeni sistemler sunar. Teknolojilerin kökeni tümüyle fizik bilimine yaslanır. Teknolojiler tarafından kullanılır ki fizik biliminin doğa bilimi olmaktan çıktığı iddia edilir hale gelmiştir. Örneğin, elektromanyetik, nükleer fizik ve malzeme bilimi günümüzde tıbbın ve hekimlik anlayışının, savaşların ve ticaretin, yönetim anlayışlarının tümünün uygulamasında kökten değişikliklere yol açmıştır. Ancak, bu etkilerin bilim olarak fiziğin değil insan kaynaklı etkilerin sonucu olarak bu yöne evrildiği hatırlanmalıdır.

### 🔎 Tarihi

"Fizik" kelimesi, Latincede "doğa[nın] araştırılması" anlamına gelen physica kelimesinden türemiştir. Bu kelime ise, Yunancada "köken" anlamına gelen "φύσις" ("fusis") kelimesinden türetilen ve "doğa bilgisi" anlamına gelen "φυσική" (fusiki) kelimesi kökenlidir.

Antik çağlardan bu yana insanlar doğanın nasıl davrandığını anlamaya çalıştılar. En büyük gizemlerden biri Güneş ve Ay gibi gök cisimlerinin hareketiydi. Çoğunluğunun yanlışlığı kanıtlanan teoriler ortaya atıldı.

Her olayın doğanın içinde bir nedeni olduğunu savunan filozof Tales (yaklaşık MÖ 624-546) doğal olayları açıklamak için kullanılan doğaüstü, mitolojik ve dinsel açıklamaları reddeden ilk kişi oldu. İlk fiziksel teoriler felsefi terminolojiyle anlatılıyordu ve bu yüzden sistematik deneysel test uygulamak mümkün değildi. Batlamyus ve Aristoteles'in birçok çalışması gündelik gözlemlerle de örtüşüyor değildir.

### 🔎 Fizikte Temel Kollar

Fizikte gelişim süreci boyunca farklı kollar gelişmiştir. Temeli Newton Kanunları'na dayanan fizik koluna Klasik Fizik veya Klasik Mekanik denir. 20.yy ile birlikte iki ana kol daha eklenmiştir. Görecilik Mekaniği ve Kuantum Mekaniği.

Klasik Mekanik belirli hızların altında ve belirli boyutların üstündeki madde ve hareketini açıklar. Görecelilik Mekaniği, ışık hızında ve çok büyük mesafelerde gerçekleşen hareketleri inceler. Kuantum Mekaniği ise çok çok küçük parçacıkların etkileşimini inceler.

Bu temel üç fizik kolunun birbiriyle örtüşen birçok yanı bulunmasına karşın, birbirleriyle çelişen bulguları da vardır. Bu yüzden, bu üç fizik kolunu kapsayan ve çelişmeyen başka bir kuram arayışı, fizikçiler arasında halen devam etmektedir.

**Maddenin ana başlıkları:** Tarihi · Fizikte Temel Kollar · Araştırma yöntemleri · Felsefi Yönleri · Temel Kuramlar · Araştırma Alanları · Temel fizik · Uygulamaları ve etkileri

**Komşu kavramlar:**

- [Uzayzaman](https://tr.wikipedia.org/wiki/Uzayzaman) — Uzay-zaman, uzay ile zamanı "uzay-zaman sürekliliği" adı verilen dört boyutlu bir yapıda birleştiren matematiksel bir modeldir.
- [Enerji](https://tr.wikipedia.org/wiki/Enerji) — Fizikte enerji (Antik Yunanca ἐνέργεια (enérgeia) 'aktivite'den gelir), bir cisime veya fiziksel bir sisteme aktarılan, işin performansında ve ısı ve ışık biçiminde tanınabilen niceliksel özelliktir.
- [Kuvvet](https://tr.wikipedia.org/wiki/Kuvvet) — Fizik disiplininde, kuvvet bir cismin hızını değiştirmeye zorlayabilen, yani ivmelenmeye sebebiyet verebilen — hızında veya yönünde bir değişiklik oluşturabilen — bir etki olarak tanımlanır; bu etki diğer kuvvetlerle…
- [Bilim](https://tr.wikipedia.org/wiki/Bilim) — Bilim veya ilim, nedensellik, merak ve amaç besleyen, olguları ve iddiaları deney, gözlem ve düşünce aracılığıyla sistematik bir şekilde inceleyen entelektüel ve uygulamalı disiplinler bütünüdür.
- [Temel bilimler](https://tr.wikipedia.org/wiki/Temel_bilimler) — Temel Bilimler fizik, kimya, biyoloji'den oluşur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Fizik) · CC BY-SA 4.0 — Görsel: Daniele Pugliesi · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CollageFisica.jpg)*

---

## 2. Çift yarık deneyi

![Çift yarık deneyi](../../assets/lessons/double_slit_experiment.webp)

Modern fizikte Young deneyi olarak da bilinen çift-yarık deneyi, ışığın dalga özelliği sergilediğini gösterir. Fotoelektrik etkisi ışığın dalga özelliğinin yanı sıra parçacık özelliği de sergilediğini gösterir. Deneyin basit versiyonunda lazer ışını gibi bağdaşık (eş fazlı) bir ışık kaynağı, iki paralel yarık açılmış ince bir levhayı aydınlatır ve yarıktan geçen ışık levhanın arkasındaki bir ekranda gözlemlenir. Işığın dalga doğası ışık dalgalarının iki yarıktan da geçerek girişim yapmasını ve ekranda aydınlık ile karanlık bantlar oluşturmasını sağlar ki bu sonuç ışık tamamen parçacıklı yapıda olsa beklenemez. Fakat, parçacıklardan veya fotonlardan oluşuyormuş gibi, ekranda her zaman ışığın soğurulduğu görülür.

Bu durum dalga-parçacık ikiliği olarak bilinen prensibi ortaya koyar.

### 🔎 Genel bakış

Eğer ışık tamamen sıradan parçacıklardan oluşsaydı ve bu parçacıklar bir yarıktan geçirilip ekrana çarptırılsaydı, yarığın büyüklüğüne ve şekline bağlı bir desen görürdük. Hâlbuki tek yarık deneyi gerçekleştirildiğinde, ekrandaki desen bir dağılma desenidir, ortada dar bir merkezi bant ve ona paralel olarak dizilmiş daha karanlık bantlar olarak görünür.

Benzer şekilde, ışık sadece parçacıklardan oluşsaydı ve iki paralel yarıktan geçirilseydi, ekrandaki desen basitçe iki adet tek yarığın oluşturduğu desenlerin toplamı olurdu. Fakat gerçekte, desen daha geniş ve daha detaylı hale gelir, bir dizi aydınlık ve karanlık bant içerir.

Thomas Young bu olguyu ilk defa ispatladığında, ışığın dalgalardan oluştuğuna işaret ediyordu ki aydınlık bölgelerin dağılımı dalga cephelerinin girişimiyle açıklanabilir. Young deneyi, Isaac Newton tarafından öne sürülen ve 17. ve 18.

### 🔎 Young'ın düzeneği

Thomas Young tek ışık kaynağı olarak iğne deliğinden geçen güneş ışığını kullanmıştır. İğne deliğinden yayılan ışık, üzerinde birbirine yakın iki iğne deliği bulunan ve deliklerin ilk kaynağa uzaklıkları eşit olacak şekilde yerleştirilen saydam olmayan bir engele düşürülür. Birinci iğne deliğinden herhangi bir anda çıkan ışık diğer iki iğne deliğinden aynı anda geçeceği için iki iğne deliğinden çıkan ışık o anda aynı fazda olur ve ekranda girişim çizgilerinin yeri değişmez; girişim saçakları gözlemlenir.

Şekil A, girişimi meydana getiren dalgaların çizgi halindeki kaynağa ve yarıklara üstten bakılmış halini gösterir. İmgede düğüm çizgileri açıkça seçilmektedir. Bunlar dalga hareketinin ve bu nedenle ışığın bulunmadığı alanlardır; perdeyle ara kesitleri siyah olarak çizilmiştir. Perdede bir parlak bir karanlık olarak sıralanan renklerde girişim çizgileri görülmektedir.

**Maddenin ana başlıkları:** Genel bakış · Young'ın düzeneği · Deneyin çeşitlemeleri · Matematiksel analiz · Detaylar · Deneyin yorumlanması

**Komşu kavramlar:**

- [Modern fizik](https://tr.wikipedia.org/wiki/Modern_fizik) — Modern fizik, klasik fizik ile tanımlanamayan olayları açıklamak üzere ortaya atılmış teorilerin tümüdür.
- [Fotoelektrik etki](https://tr.wikipedia.org/wiki/Fotoelektrik_etki) — Fotoelektrik etki ya da fotoemisyon, ışık bir maddeyi aydınlattığında elektronların ya da diğer serbest taşıyıcıların ortaya çıkmasıdır.
- [Girişim](https://tr.wikipedia.org/wiki/Giri%C5%9Fim) — Girişim, iki veya daha çok dalga hareketinin, aynı noktaya aynı anda gelmesiyle birbirini yok edebilmesi veya kuvvetlendirebilmesi olayıdır.
- [Foton](https://tr.wikipedia.org/wiki/Foton) — Foton, (Grekçe: φῶς, φωτός (phôs, phōtós) 'ışık') Modern Fizikte ışık, radyo dalgaları gibi elektromanyetik radyasyonu içeren Elektromanyetik Alan kuantumu yani ışığın temel birimidir.
- [Dalga-parçacık ikiliği](https://tr.wikipedia.org/wiki/Dalga-par%C3%A7ac%C4%B1k_ikili%C4%9Fi) — Dalga-parçacık ikililiği teorisi tüm maddelerin

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C3%87ift_yar%C4%B1k_deneyi) · CC BY-SA 4.0 — Görsel: Original: NekoJaNekoJa Vector: Johannes Kalliauer · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Double-slit.svg)*

---

## 3. Büyük Hadron Çarpıştırıcısı

![Büyük Hadron Çarpıştırıcısı](../../assets/lessons/large_hadron_collider.webp)

Büyük Hadron Çarpıştırıcısı (LHC, İngilizce: Large Hadron Collider) dünyanın en büyük ve en güçlü parçacık çarpıştırıcısı ve dünyanın en büyük makinesi. Avrupa Nükleer Araştırmalar Merkezi (CERN) tarafından, 1998 ve 2008 yılları arasına 100'ü aşkın ülkeden 10.000 bilim insanı ve mühendisin yanı sıra 100'ün üzerinde üniversite ve laboratuvarın katılımıyla inşa edildi. Cenevre yakınlarında, Fransa-İsviçre sınırının altındaki 27 kilometre uzunluğunda ve derinliği 175 metreyi bulan bir tünel boyunca uzanır.

Maddeyi yüksek sıcaklık ve yüksek yoğunlukta incelemek için tasarlanmıştır. Böylece Büyük Patlama'dan hemen sonra oluşan plazma ortamındaki kuark-gluon birleşimleri gerçekleşebilir ve bu sayede mezon ve baryonlar oluşabilir. İlk araştırması 30 Mart 2010 ve 13 Şubat 2013 arasında daha önceki çarpıştırıcı dünya rekorundan yaklaşık 4 kat daha fazla, demet başına 3,5 teraelektronvoltluk (toplamda 7 TeV) bir enerji ile, 2012'den itibaren demet başına 4 TeV'e çıkarak (toplamda 8 TeV) gerçekleşti. 13 Şubat 2013'te LHC'nin ilk çalışması resmi olarak sonlandırıldı ve planlı yükseltmeler için faaliyeti sonlandırıldı. Yükseltilmiş çarpıştırıcıda 'test' çarpıştırmaları 5 Nisan 2015'te yeniden başladı, 20 Mayıs 2015'te demet başına 6,5 TeV'e ulaştı (toplamda 13 TeV, şimdiki dünya rekoru). İkinci araştırması 3 Haziran 2015'te başlamıştır.

Sistem iki yıllık modernizasyonun ardından, iki katına çıkartılmış enerji seviyesiyle, 5 Nisan 2015 tarihinde yeniden çalıştırıldı. Bilim insanları 20 Mayıs 2015'te protonları 13 TeV'ta çarpıştırarak ilk rekorunu kırdı. Daha önce 2012 yılında en yüksek 8 TeV'de çarpışma başarılmıştı.

**Maddenin ana başlıkları:** LHC'deki deneyler

**Komşu kavramlar:**

- [Çarpıştırıcı](https://tr.wikipedia.org/wiki/%C3%87arp%C4%B1%C5%9Ft%C4%B1r%C4%B1c%C4%B1) — Çarpıştırıcı, yönlendirilmiş parçacık ışınlarını içeren bir tür parçacık hızlandırıcıdır.
- [CERN](https://tr.wikipedia.org/wiki/CERN) — Avrupa Nükleer Araştırma Merkezi veya Fransızca adı olan Conseil Européen pour la Recherche Nucléaire'in kısaltmasıyla CERN, İsviçre ve Fransa sınırında yer alan, dünyanın en büyük parçacık fiziği laboratuvarını…
- [Cenevre](https://tr.wikipedia.org/wiki/Cenevre) — Cenevre (Fransızca: Genève, Arpitanca: Genèva, Almanca: Genf, Romanşça: Genevra; İtalyanca: Ginevra, dil devriminde Jönev), İsviçre'de Cenevre Gölü kıyısında yer alan, İsviçre'nin Zürih şehrinden sonra en yüksek…
- [Fransa](https://tr.wikipedia.org/wiki/Fransa) — Fransa, resmî adıyla Fransız Cumhuriyeti, Batı Avrupa'da yer alan bir ülkedir.
- [İsviçre](https://tr.wikipedia.org/wiki/%C4%B0svi%C3%A7re) — İsviçre, resmî adıyla İsviçre Konfederasyonu, Batı, Orta ve Güney Avrupa'nın kesişme noktasında bulunan bir ülkedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/B%C3%BCy%C3%BCk_Hadron_%C3%87arp%C4%B1%C5%9Ft%C4%B1r%C4%B1c%C4%B1s%C4%B1) · CC BY-SA 4.0 — Görsel: Chepry 💬 (Andrzej Barabasz) 📷 🇵🇱 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CERN_LHC_map_en_AB.svg)*

---

## 4. Genel görelilik

![Genel görelilik](../../assets/lessons/general_relativity.webp)

Genel görelilik teorisi (kısaca genel görelilik), 1915'te Albert Einstein tarafından yayımlanan, kütleçekimin geometrik teorisidir ve modern fizikte kütle çekiminin güncel açıklamasıdır. Genel görelilik, özel göreliliği ve Newton'ın evrensel çekim yasasını genelleştirerek, yerçekimin uzay ve zamanın veya dört boyutlu uzay-zamanın geometrik bir özelliği olarak birleşik bir tanımını sağlar. Özellikle uzayzaman eğriliğine maruz kalmış maddenin ve radyasyonun, enerjisi ve momentumuyla doğrudan ilişkilidir. Bu ilişki, kısmi bir diferansiyel denklemler sistemi olan Einstein alan denklemleriyle belirlenir.

Genel göreliliğin zamanın akışı, uzayın geometrisi, serbest düşme yapan cisimlerin hareketi, ışığın yayılımı gibi konulardaki öngörüleri, klasik fiziğin önermeleri ile belirgin farklılıklar gösterir. Kütleçekimsel zaman genişlemesi, kütleçekimsel merceklenme, ışığın kütleçekimsel kızıla kayması, kütleçekimsel zaman gecikmesi bu farklılıkların örnekleridir. Genel göreliliğin bugüne kadarki tüm önermeleri deney ve gözlemler ile doğrulanmıştır. Her ne kadar genel görelilik kütleçekimin tek göreli kuramı olmasa da, deneysel veri ile uyum sağlayan en basit teoridir. Buna rağmen, teorinin hala cevaplayamadığı sorular varlığını sürdürmektedir. Bunlara örnek olarak pioneer anomalisi, galaksilerin dönüş eğrisi ve genel görelilik ile kuantum mekaniğinin yasalarının hangi şekilde bağdaştırılarak, tamamlanmış kendi içinde tutarlı bir kuantum alan kuramı yaratılabileceğidir.

Einstein'ın teorisinin astrofiziğe kayda değer etkileri olmuştur; örneğin, büyük bir yıldızın ömrünün sonuna yaklaştığı bir zamanda içine çökerek karadelik oluşturduğuna işaret eder.

### 🔎 Tarihi

1905'te özel görelilik teorisini açıkladıktan hemen sonra, Einstein bu göreli çerçeveye kütleçekimini nasıl dahil edeceğine dair fikir yürütmeye başladı. 1907 yılında serbest düşen bir gözlemciyi ele alan basit bir düşünce deneyinden yola çıkarak, kütleçekimin göreli teorisi üzerine sekiz yıl sürecek bir araştırmaya başladı. Birçok denemenin ardından, bugün Einstein alan denklemleri olarak bilinen çalışmasını sonlandırarak, Kasım 1915'te Prusya Bilimler Akademisi'nde sundu. Bu denklemler Einstein'ın kuramının çekirdeğini oluşturur ve herhangi bir maddenin uzay ve zamanı nasıl etkilediğini belirler.

Einstein alan denklemleri doğrusal olmayan ve çözümü oldukça zor olan diferansiyel denklemlerdir. Einstein, başlangıçta kuramını öngörüye dayanarak biçimlendirmişti.

### 🔎 Klasik mekanikten genel göreliliğe

Genel göreliliği iyi anlamanın yolu klasik mekanik ile benzerliklerini ve farklılıklarını gözden geçirmektir. Öncelikle klasik mekaniğin ve Newton'un kütleçekim yasasının geometrik bir şekilde tanımlanabileceği bilinmelidir. Bu tanım özel göreliliğin yasaları ile birleştirilerek, genel göreliliğin yasaları becerikli bir fizikçi tarafından türetilebilir.

Klasik mekaniğin özünde, bir cismin hareketinin serbest (ya da ivmeli) hareketinin ve bu serbest hareketten sapmaların bileşimi yatar. Bu sapmalar cisme etkiyen dış kuvvetlerin varlığından kaynaklanır ve kuvvetin tanımı Newton'un ikinci yasası ile verilmiştir. İkinci yasa bir cisme etkiyen net kuvvetin cismin eylemsiz kütlesi ve ivmesinin çarpımı kadar olacağını söyler.

**Maddenin ana başlıkları:** Tarihi · Klasik mekanikten genel göreliliğe · Tanım ve temel uygulamalar · Einstein’in teorisinin sonuçları · Işık sapması ve kütleçekimsel zaman gecikmesi · Yörüngesel etkiler ve göreliliğin yönü · Apsislerin devinimi · Yörüngesel gecikme

**Komşu kavramlar:**

- [Teori](https://tr.wikipedia.org/wiki/Teori) — Teori veya kuram, bilimde bir olgunun, sürekli olarak doğrulanmış gözlem ve deneyler temel alınarak yapılan bir açıklamasıdır.
- [Albert Einstein](https://tr.wikipedia.org/wiki/Albert_Einstein) — Albert Einstein (14 Mart 1879 - 18 Nisan 1955), en çok görelilik kuramını geliştirmesiyle tanınan Almanya doğumlu teorik fizikçi ve bilim adamı.
- [Kütleçekim](https://tr.wikipedia.org/wiki/K%C3%BCtle%C3%A7ekim) — Kütleçekim ya da çekim kuvveti, kütleli her şeyin gezegenler, yıldızlar ve galaksiler de dahil olmak üzere birbirine doğru hareket ettiği (ya da birbirine doğru çekildiği) doğal bir fenomendir.
- [Modern fizik](https://tr.wikipedia.org/wiki/Modern_fizik) — Modern fizik, klasik fizik ile tanımlanamayan olayları açıklamak üzere ortaya atılmış teorilerin tümüdür.
- [Uzay](https://tr.wikipedia.org/wiki/Uzay) — Uzay veya dış uzay (Arapçadan geçtiği haliyle feza), Dünya atmosferinin ötesinde ve gök cisimleri arasında var olan genişliktir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Genel_g%C3%B6relilik) · CC BY-SA 4.0 — Görsel: Simulating eXtreme Spacetimes Lensing (SXS) · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:BBH_gravitational_lensing_of_gw150914.webm)*

---

## 📝 Çalışma Soruları

1. **Fizik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Fizik** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Fizik** ile **Uzayzaman** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Çift yarık deneyi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Çift yarık deneyi** maddesinin «Genel bakış» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Çift yarık deneyi** ile **Modern fizik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Büyük Hadron Çarpıştırıcısı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Büyük Hadron Çarpıştırıcısı** maddesinin «LHC'deki deneyler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Büyük Hadron Çarpıştırıcısı** ile **Çarpıştırıcı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Genel görelilik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Genel görelilik** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Genel görelilik** ile **Teori** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Fizik**, **Çift yarık deneyi**, **Büyük Hadron Çarpıştırıcısı**, **Genel görelilik** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Fizik Terminolojisi, SI Birim Sistemi ve Akademik Hazırlık](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Fiziğin Birinci İlkeleri: Newton, Lagrange ve Noether Korunum Yasaları](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Çekirdek Fizik Kuramları: Elektromanyetizma, Kuantum ve İstatistiksel Mekanik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İleri Fizik Uzmanlıkları ve Araştırma Projesi Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Parçacık Fiziği Standart Modeli, Ayar Alanları ve Kuantum Kütleçekimi Ufukları](04_Arastirma_ve_Bitirme/arastirma_standart_model_ve_sicim_teorisi_ufuklari.md)
- [Lisansüstü ve Akademik Kariyer — Lisansüstü Fizik Literatürü ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Fizikte Endüstriyel Standartlar, Metroloji ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
