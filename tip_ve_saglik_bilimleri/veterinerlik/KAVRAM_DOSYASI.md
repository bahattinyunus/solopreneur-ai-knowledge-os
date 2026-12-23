[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Veterinerlik — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Veteriner tıp** | Veterinary medicine | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 911.873 |
| 2 | **Veteriner hekim** | Veterinarian | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **At** | Horse | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Veteriner cerrahi** | Veterinary surgery | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Veterinerlik"])
    B --> K1["Veteriner tıp"]
    K1 -.-> K1_1("Gıda güvenliği")
    K1 -.-> K1_2("Anatomi")
    B --> K2["Veteriner hekim"]
    K2 -.-> K2_1("Veteriner tıp")
    K2 -.-> K2_2("Tıp")
    B --> K3["At"]
    K3 -.-> K3_1("Equus")
    K3 -.-> K3_2("Atgiller")
    B --> K4["Veteriner cerrahi"]
    K4 -.-> K4_1("Cerrahi")
    K4 -.-> K4_2("Veteriner hekim")
```

---

## 1. Veteriner tıp

![Veteriner tıp](../../assets/lessons/veterinary_medicine.webp)

Veteriner tıp; hayvan hastalıkları, bozuklukları ve yaralanmalarının önlenmesi, teşhisi ve tedavisi uygulamalarının yanı sıra hayvan besleme, genetik ıslah, hijyen ve gıda güvenliği, salgın hastalıkların önlenmesi, insan ve çevre sağlığı konularıyla ilgilenen bir tıp alanıdır. Veteriner tıbbı, evcil ve vahşi tüm hayvan türlerini kapsayacak kadar geniştir. Veteriner tıp uygulamaları hayvan sağlığının yanı sıra doğrudan ve dolaylı olarak insan sağlığına da etki etmektedir.

Dünyada birçok farklı türde canlı bulunduğundan ve canlıların birçok anatomik ve fizyolojik farklılıklara sahip olduklarından, Veteriner tıp bilimi, eğitimde ve uygulamada karşılaştırmalı (comparative) yöntemleri temel almıştır.

Veteriner tıp uygulamaları genelde profesyonel gözlem dahilinde yapılmaktadır, profesyonel uygulamalar veteriner hekim tarafından ve bazen de yardımcı veteriner sağlık çalışanları tarafından yapılır. Nalbantlık gibi bazı uygulamalar ise Veteriner hekim gözetimi olmadan da yapılmaktadır.

Veteriner tıp bilimi zoonoz hastalıklar (insanlara hayvanlardan bulaşan hastalıklar) konusunda, gıda güvenliği konusunda ve dolaylı veya doğrudan insan sağlığını etkileyen konularda temel araştırmalar yapar. Veteriner hekim bilim insanları, araştırdıkları konuya göre epidemiyologlar, biyologlar, beşeri hekimler ve diğer sağlık ve doğa bilim insanlarının yanı sıra hayvan refahı konularında mühendisler ile iş birliği yapabilirler. Çalışmalarında etik olarak hayvan refahı konusuna dikkat ederler.

### 🔎 Tarih

Kahun'un mısır papiruslarında (1900 BCE) ve eski Hindistan'da Veda literatüründe veteriner tıpla ilgili ilk yazılı kayıtlar bulunmuştur.[1] (Shalihotra) (Budizm) Hindistanın ilk Budist imparatorluğunun Asoka Fermanları'nda: "Her yerde Kral Piyadasi (Büyük Asoka) hayvanlar için ve insanlar için kullanılan iki çeşit ilaç yapmıştır (चिकित्सा). O insanlar ve hayvanlar için nerede şifalı bitkiler var ise, oradan alıp yetiştirilmesini emretti" yazmaktadır.[2]

Antik Yunan'da ise bir veteriner cerrah olan Agathotychus'a rastlanır.

Ekonomik değerleri nedeniyle, ilk düzenli tedavi uygulamalarında atlar üzerine odaklanılmıştır. Orta Çağ'da, nalburlar nalburluk ile diğer genel konuları birleştirerek At hekimliğinin ilk örneklerini sunmuşlardır.

### 🔎 Veteriner tıp çalışanları

Veteriner bakım ve hekimlik uygulamaları genellikle bir Veteriner hekim tarafından yapılır. Bu unvan genellikle beşeri hekimlikle eşdeğer bir unvandır ve yüksek lisans eğitimi gerektirir.

Birçok ülkede, Veteriner tıp uygulamalarını Veteriner hekimler veya Veteriner hekimlerin gözetiminde, yardımcı veteriner sağlık çalışanları yapabilmektedir. Veteriner hekim unvanı alabilmek için veteriner fakültesi eğitimini bitirmek ve mesleği düzenleyici kuruluşa kaydolmak gereklidir. Bu şartları sağlamadan uygulama yapan kişiler suç işlemiş olurlar.

Birçok Veteriner hekim klinik ortamda çalışır ve hayvanları doğrudan tedavi eder. Bu tedavi ve uygulamalar genel olarak birçok türü kapsayabilir veya hekim belli bir türde kendini geliştirebilir (kedi-köpek, çiftlik hayvanları vb) ya da belli bir alanda uzmanlaşabilir (dahiliye, cerrahi, hayvan besleme vb.)

**Maddenin ana başlıkları:** Tarih · Veteriner tıp çalışanları

**Komşu kavramlar:**

- [Gıda güvenliği](https://tr.wikipedia.org/wiki/G%C4%B1da_g%C3%BCvenli%C4%9Fi) — Gıda güvenliği, gıda kaynaklı hastalıkları engelleyerek, gıdaların işlenmesi ve depolanmasını ele alan bilimsel bir disiplin.
- [Anatomi](https://tr.wikipedia.org/wiki/Anatomi) — Anatomi (Eski Yunanca ἀνατομή (anatomḗ) 'diseksiyon'), organizmaların ve parçalarının yapısının incelenmesi ile ilgili biyoloji dalıdır.
- [Fizyoloji](https://tr.wikipedia.org/wiki/Fizyoloji) — Fizyoloji (işlevbilim), canlıların mekanik, fiziksel ve biyokimyasal fonksiyonlarını ve sistemlerinin işleyişini inceleyen bilim dalıdır.
- [Veteriner hekim](https://tr.wikipedia.org/wiki/Veteriner_hekim) — Veteriner hekim ya da eski adıyla baytar, veteriner tıp uygulamalarını uzmanlıkla yapan ve insan harici hayvanların üremelerinin engellenmesi veya arttırılmasına, beslenmelerine, hastalıklarına, rahatsızlıklarına ve…
- [Zoonoz hastalıklar](https://tr.wikipedia.org/wiki/Zoonoz_hastal%C4%B1klar) — Zoonoz omurgalı hayvanlardan insanlara geçen (zooantroponoz) ve insanlardan omurgalı hayvanlara geçen (antropozoonoz) herhangi bir enfeksiyon hastalığını tanımlayan terimdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Veteriner_t%C4%B1p) · CC BY-SA 4.0 — Görsel: US Army Africa · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Veterinary_Outreach_Hawaye_Kebele_Ethiopia.jpg)*

---

## 2. Veteriner hekim

![Veteriner hekim](../../assets/lessons/veterinarian.webp)

Veteriner hekim ya da eski adıyla baytar, veteriner tıp uygulamalarını uzmanlıkla yapan ve insan harici hayvanların üremelerinin engellenmesi veya arttırılmasına, beslenmelerine, hastalıklarına, rahatsızlıklarına ve yaralanmalarına uzmanlıkla müdahale eden, koruyucu hekimlik uygulamalarıyla hastalıkları ve bozuklukları daha oluşmadan önleyen, hayvan hastalıklarının ve parazitlerin kontrol altına alınması için araştırmalar ve uygulamalar yapan, yaptığı çalışmalarla insan sağlığına da hizmet eden bir tıp mensubu. Veteriner fakültesinden mezun olarak ve ülkelere göre değişen şartları yerine getirerek unvan alırlar.

Türkiye'de 6343 Sayılı Veteriner Hekimliği Mesleğinin İcrasına, Türk Veteriner Hekimleri Birliği İle Odalarının Teşekkül Tarzına ve Göreceği İşlere Dair Kanun'un 1. Maddesinde belirtildiği üzere "Yüksek veteriner okulları ile veteriner fakültelerinden veya muadeleti Maarif Vekaletince tasdik edilmiş veteriner okullarından diploma almış olanlara (Veteriner hekim) denir."

### 🔎 Tanım

Birçok ülkede veteriner hekim terimi tanımlanmıştır ve eğitimini almayan kişiler bu unvanı alamazlar. Birçok durumda, veteriner hekimlerin yapabileceği uygulamalar (hastalık tedavisi ve cerrahi operasyonlar gibi), bu eğitimi almayan kişiler tarafından yasal olarak yapılamazlar. Örneğin, Birleşik Krallık'ta ve diğer ülkelerde de olduğu gibi, hayvan tedavisi sadece kayıtlı veteriner hekimler tarafından yapılmaktadır (bazı uygulamalar yardımcı veteriner sağlık çalışanları tarafından yapılabilir) ve kayıtlı olmayan kişilerce yapılması yasaklanmıştır.

### 🔎 Tarihi

Antik Yunan'da 4. yüzyıl veya 5. yüzyılda Agathotychus adındaki bir veteriner cerraha rastlanır.

İlk veteriner fakültesi 1762'de Claude Bourgelat tarafından Fransa'nın Lyon şehrinde kuruldu, Avrupa'da Sığır vebası'nın verdiği büyük zarar, bazı bilim insanlarının bu alanda çalışmalar yapılmasına ve hayvan sağlığı ve hastalıklarının araştırılmasına neden oldu, bu da ilk veteriner fakültesinin kurulmasıyla sonuçlandı. Veteriner tıbbına verilen destek ve yapılan araştırmalar sayesinde kısa bir süre sonra veba vakaları sonlandı."

Odiham Tarım Derneği tarım ve sanayinin geliştirilmesi için İngiltere'de 1783 yılında kuruldu ve Britanya'da veteriner hekimliği eğitiminin başlatılmasında önemli rol oynadı. 1785'te bir dernek toplantısında "rasyonel bilimsel ilkeler üzerine Nalbantlık çalışmalarının" teşvik edilmesi kararı alındı.

**Maddenin ana başlıkları:** Tanım · Etimoloji ve isimlendirme · Tarihi · Roller ve sorumluluklar · Hizmet · Eğitim ve düzenlemeler · İnsan tıbbına ve sağlığına etkileri · Popüler kültürdeki yansımaları

**Komşu kavramlar:**

- [Veteriner tıp](https://tr.wikipedia.org/wiki/Veteriner_t%C4%B1p) — Veteriner tıp; hayvan hastalıkları, bozuklukları ve yaralanmalarının önlenmesi, teşhisi ve tedavisi uygulamalarının yanı sıra hayvan besleme, genetik ıslah, hijyen ve gıda güvenliği, salgın hastalıkların önlenmesi,…
- [Tıp](https://tr.wikipedia.org/wiki/T%C4%B1p) — Tıp, bir hastaya bakma, teşhis, prognoz, önleme, tedavi, yaralanma veya hastalıklarının palyasyonunu yönetme ve sağlığını geliştirme bilimi ve uygulamasıdır.
- [Hayvanlar](https://tr.wikipedia.org/wiki/Hayvanlar) — Hayvan, canlılar dünyasının ökaryotlar üst âlemindeki hayvanlar âleminde sınıflanan canlıların ortak adıdır.
- [Veteriner fakültesi](https://tr.wikipedia.org/wiki/Veteriner_fak%C3%BCltesi) — Veteriner fakültesi: Veteriner hekimlerin mezun olduğu ve veteriner hekimlik eğitimi veren fakültedir.
- [Diyetisyen](https://tr.wikipedia.org/wiki/Diyetisyen) — Diyetisyen, sağlık bilimleri beslenme ve diyetetik eğitim ve öğretim programını en az dört yılda (bir yıl hazırlık ile 5 yılda) tamamlayarak Beslenme ve Diyetetik Lisans Diploması alarak diyetisyen unvanını kazanıp;…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Veteriner_hekim) · CC BY-SA 4.0 — Görsel: rawpixel.com · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Surgery_performed_on_a_domestic_cat.jpg)*

---

## 3. At

![At](../../assets/lessons/horse.webp)

At (Equus ferus caballus), atgiller (Equidae) ailesine (familya) ait otobur bir toynaklı memeli. Evcil olan bu at alt türü (caballus alt türüne mensup atlar), Altay dağlarının her iki yanındaki açık arazilerde yaşayan ve “Prezewalski” denen yaban atlarıyla ve Amerikan bozkırlarında yaşayan, esasen evcil atların sonradan yabanileşmesiyle (İng. feral horse) ortaya çıkan "Mustang" atlarıyla yakın akrabadır. En meşhur at ırkları Arap, İngiliz, Ahal Teke, Rahvan (Türk) ve Midillidir.

Tek toynaklılar (Perissodactyla) takımının, Atgiller (Equidae) familyasının tek mevcut cinsi olan Equus cinsine ait bir memelidir. Erkeğine aygır, dişisine kısrak, yavrusuna tay, yumurtaları çıkarılmış, iğdiş edilmiş olana da beygir denir. Küçük başlı ve kısa kulaklıdır. Yelesi ve kuyruk ucu uzun kıllıdır. Ömrü 20 ila 30 sene civarındadır. Arapçada binek ve yük hayvanı olan ata; dabbe, matiyye, Farsçada semend, tusen denir. Firdevsî'nin Şehnâme efsanelerinde adı geçen çil ata da rahş (رخش) denir. Hepsi otla beslenir. Geviş getirmezler. Memeleri kasık bölgesinde arka ayaklarına yakındır. Üçüncü parmakları geniş bir tırnakla çevrilmiş olup “toynak” adını alır. Bunun üzerine basarak yürürler. Ayrıca atların insanlardan 18 tane fazla kemiği vardır.

İnsanlara hizmet eden hayvanların en kabiliyetlilerindendir. İnsanların, harp meydanlarında, izinsiz gösteri kontrolünde, yük taşımada, yarış, cirit, çit atlama ve av sporlarında yardımcısıdır. Silah gürültüsüne ve bando sesine rahatlıkla alışır. Atlar aynı zamanda dizlerini kilitleyebilir.

At, cesur ve atılgan olduğu gibi sahibine son derece itaatkârdır. Sahibi dilerse dolu dizgin, dörtnala koşar, isterse aheste yürür, isterse durur.

### 🔎 Özellikler

Tek toynaklılar (Perissodactyla) takımının, Atgiller (Equidae) familyasının tek mevcut cinsi olan Equus cinsine ait bir memelidir. Erkeğine aygır, dişisine kısrak, yavrusuna tay, yumurtaları çıkarılmış, iğdiş edilmiş olana da beygir denir. Küçük başlı ve kısa kulaklıdır. Yelesi ve kuyruk ucu uzun kıllıdır. Ömrü 20 ila 30 sene civarındadır. Arapçada binek ve yük hayvanı olan ata; dabbe, matiyye, Farsçada semend, tusen denir. Firdevsî'nin Şehnâme efsanelerinde adı geçen çil ata da rahş (رخش) denir. Hepsi otla beslenir. Geviş getirmezler. Memeleri kasık bölgesinde arka ayaklarına yakındır. Üçüncü parmakları geniş bir tırnakla çevrilmiş olup “toynak” adını alır. Bunun üzerine basarak yürürler. Ayrıca atların insanlardan 18 tane fazla kemiği vardır.

### 🔎 Irklar

Evcil atlar: Bazı bilim adamlarına göre atı ilk evcilleştiren topluluğun İskitler olduğu ileri sürülmektedir. Bu bölge, Türklerin tarih sahnesine çıktığı Avrasya bozkır kuşağıdır ve göçebe-atlı kültürün doğduğu coğrafyadır. Günümüzde bilim dünyasında, atın evcilleştirilmesinin Avrasya bozkır hattında (Pontus–Hazar–Altay–Türkistan) gerçekleştiği genel kabul görmektedir.

Yakın dönem genetik çalışmalarda atın tek bir merkezde değil, farklı coğrafyalarda yerel yabani at popülasyonlarının evcil sürülere katılmasıyla genetik çeşitlilik kazandığı ileri sürülmüş olsa da, atın ana yurdunun Avrupa olduğu iddiasını destekleyen tek bir arkeolojik evcilleştirme bulgusu bulunmamaktadır. Avrupa’daki Chauvet, Lascaux, Niaux, Cougnac, Cosquer ve Pech Merle mağaralarındaki at tasvirleri Paleolitik döneme ait sanatsal betimlemeler olup, evcilleştirme kanıtı değildir.

**Maddenin ana başlıkları:** Özellikler · Taksonomi ve Evrim · Irklar · Atın rengi (don) · Atın tarihçesi · Fotoğraf galerisi · Kitap

**Komşu kavramlar:**

- [Equus](https://tr.wikipedia.org/wiki/Equus) — Atgiller (Equidae), at ve benzeri memelileri içeren, Tek toynaklılar takımına ait bir familyadır.
- [Atgiller](https://tr.wikipedia.org/wiki/Atgiller) — Atgiller (Equidae), at ve benzeri memelileri içeren, Tek toynaklılar takımına ait bir familyadır.
- [Familya](https://tr.wikipedia.org/wiki/Familya) — Familya (Latince:familia, çoğul: Latince: familiae), Linnaean taksonomisindeki dokuz büyük hiyerarşik taksonomik seviyeden biridir.
- [Otobur](https://tr.wikipedia.org/wiki/Otobur) — Otoburlar ya da herbivor bitkisel organizmaları besin olarak kullanan hayvanlardır.
- [Toynaklı](https://tr.wikipedia.org/wiki/Toynakl%C4%B1) — Toynaklılar (Latince: Ungulata), memelilerin Ferungulata grubundan, pençelerini toynak biçiminde geliştirmiş bir memeli üst takımıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/At) · CC BY-SA 4.0 — Görsel: NokotaHorses.jpg: François Marchal derivative work: Dana boomer (talk) · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Nokota_Horses_cropped.jpg)*

---

## 4. Veteriner cerrahi

![Veteriner cerrahi](../../assets/lessons/veterinary_surgery.webp)

Veteriner cerrahisi, hayvanlar üzerinde veteriner hekimler tarafından gerçekleştirilen cerrahidir ve prosedürler üç geniş kategoriye ayrılır: ortopedi (kemikler, eklemler, kaslar), yumuşak doku cerrahisi (cilt, vücut boşlukları, kardiyovasküler sistem, GI/ürogenital/solunum yolları) ve beyin cerrahisi. Eklem replasmanı, kırık onarımı, kraniyal çapraz bağ eksikliğinin stabilizasyonu, onkolojik (kanser) cerrahi, fıtık disk tedavisi, komplike gastrointestinal veya ürogenital prosedürler, böbrek nakli, deri greftleri gibi ileri cerrahi prosedürler veteriner hekimler tarafından (kendi yetki alanlarında kayıtlı olduğu şekilde) gerçekleştirilir. Çoğu genel uygulama veteriner hekimleri, kısırlaştırma ve küçük kitle eksizyonları gibi rutin ameliyatları gerçekleştirebilir.

Veteriner cerrahinin amacı evcil hayvanlarda ve çiftlik hayvanlarında oldukça farklı olabilir. Evcil hayvan ameliyatlarında, durum insana daha yakındır, burada hastaya fayda önemli faktördür. Çiftlik hayvanlarında ise ekonomik fayda daha önemlidir.

### 🔎 Veteriner anestezisi

Hayvanlarda anestezi, insan anesteziyle benzerlikler taşır, ancak bazı farklılıklar da vardır. Lokal anestezi öncelikle yaraların kapatılması ve küçük tümörlerin çıkarılması için kullanılır. Lidokain, mepivakain ve bupivakain, veteriner hekimlerin en sık kullanılan lokal anesteziklerdir. Daha kapsamlı işlemler için genel anestezi olmadan sedasyon kullanılır. Yaygın olarak kullanılan yatıştırıcılar arasında asepromazin, hidromorfon, midazolam, diazepam, ksilazin ve medetomidin bulunur.

Genel anestezi hayvanlarda büyük ameliyatlar için yaygın olarak kullanılmaktadır.

**Maddenin ana başlıkları:** Cerrahide uzmanlık · Veteriner anestezisi

**Komşu kavramlar:**

- [Cerrahi](https://tr.wikipedia.org/wiki/Cerrahi) — Cerrahi, ilaçla ya da başka tedavi yöntemleriyle iyileştirilemeyen hastalıkların, yaralanmaların, vücuttaki yapı bozukluklarının ameliyatla onarılmasına ya da hastalıklı organı kesip çıkararak iyileştirilmesine dayanır.
- [Veteriner hekim](https://tr.wikipedia.org/wiki/Veteriner_hekim) — Veteriner hekim ya da eski adıyla baytar, veteriner tıp uygulamalarını uzmanlıkla yapan ve insan harici hayvanların üremelerinin engellenmesi veya arttırılmasına, beslenmelerine, hastalıklarına, rahatsızlıklarına ve…
- [Ortopedi](https://tr.wikipedia.org/wiki/Ortopedi) — Ortopedi ve Travmatoloji, kas iskelet sistemini ve sorunlarını inceleyen ve tedavisiyle ilgilenen cerrahi bilim dalıdır.
- [Kardiyovasküler](https://tr.wikipedia.org/wiki/Kardiyovask%C3%BCler) — Dolaşım sistemi veya kardiyovasküler sistem maddelerin vücuttaki dolaşımını sağlayan organ sistemidir.
- [Kısırlaştırma](https://tr.wikipedia.org/wiki/K%C4%B1s%C4%B1rla%C5%9Ft%C4%B1rma) — Kısırlaştırma, hayvanın cinsel organının tamamı veya önemli ölçüde büyük bir kısmının çıkarılmasıdır. "Kısırlaştırma" genellikle yalnızca erkek hayvanları ifade etmek için yanlış kullanılır ancak terim her iki cinsiyet…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Veteriner_cerrahi) · CC BY-SA 4.0 — Görsel: Joel Mills · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Spay_1.JPG)*

---

## 📝 Çalışma Soruları

1. **Veteriner tıp** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Veteriner tıp** maddesinin «Tarih» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Veteriner tıp** ile **Gıda güvenliği** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Veteriner hekim** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Veteriner hekim** maddesinin «Tanım» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Veteriner hekim** ile **Veteriner tıp** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **At** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **At** maddesinin «Özellikler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **At** ile **Equus** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Veteriner cerrahi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Veteriner cerrahi** maddesinin «Cerrahide uzmanlık» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Veteriner cerrahi** ile **Cerrahi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Veteriner tıp**, **Veteriner hekim**, **At**, **Veteriner cerrahi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Veterinerlik Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Veterinerlik: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Veterinerlik: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Veterinerlik: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Veterinerlik: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Veterinerlik: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Veterinerlik: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
