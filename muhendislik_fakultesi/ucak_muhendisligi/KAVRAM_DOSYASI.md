[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Uçak Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Jet motoru** | Jet engine | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 17.362 |
| 2 | **Yolcu uçağı** | Airliner | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Kanat** | Wing | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 95.245 |
| 4 | **Kokpit** | Cockpit | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 17.547 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Uçak Mühendisliği"])
    B --> K1["Jet motoru"]
    K1 -.-> K1_1("Motor")
    K1 -.-> K1_2("Hava")
    B --> K2["Yolcu uçağı"]
    K2 -.-> K2_1("Uçak")
    K2 -.-> K2_2("Hafif uçak")
    B --> K3["Kanat"]
    B --> K4["Kokpit"]
    K4 -.-> K4_1("Uçak")
```

---

## 1. Jet motoru

![Jet motoru](../../assets/lessons/jet_engine.webp)

Jet motoru veya diğer adıyla tepkili motor, atmosferden aldığı havayı sıkıştırıp jet yakıtıyla yakarak ısıtan havacılık motorudur. Bu ısıtma sonucunda ortaya çıkan gazları, hızla dışarı püskürterek, ters yönde bir itiş gücü oluşturur ve bu güçle, motorun bağlı olduğu aracın hareket etmesi sağlanır. Bu motorlar, Newton'ın hareket yasalarına bağlı olarak geliştirilmiştir. Bu yasaya göre; her etki eşit büyüklükte ve ters yönde bir tepki doğurur.

1903'ten 1935'e kadar olan dönemde, uçakların itme sistemlerinde alternatif piston hareketli içten yanmalı motor ve pervane düzenekleri kullanılıyordu. 1935'te Hans von Ohain tarafından ilk jet motorlu uçak (jet uçağı) yapıldı. Jet motorlu uçaklar, diğer uçaklara göre çok daha hızlı ve çok daha yükseğe çıkabiliyor.

Günümüzde birçok jet motoru çeşidi geliştirilmiştir. Bunlardan bazıları; turbojet, turbofan, turboprop, turboşaft ve ramjettir.

### 🔎 Tarihçe

Gaz tepkimesiyle çalışan ilk makine M.S. 250 yılında İskenderiyeli Heron tarafından buhar tepkisinden faydalanılarak gerçekleştirildi. Bu, içine gönderilen buharı iki tarafında bulunan kıvrık borulardan fışkırtarak dönen bir küresel kap şeklindeydi. Gaz tepkisiyle çalışan roketler, M.S. 1232'de Kaifeng Kuşatması'nda Çinliler tarafından silah olarak kullanıldı. Çinlilerin aynı prensibe göre çalışan havaî fişekleri kullanmaları M.Ö. 3000 yılına kadar dayanır. İnsan tarafından idâre edilen ilk taşıt aracının gaz tepkisiyle tahriki, İngiliz fizikçi Newton tarafından gerçekleştirildi. 1687'de Newton “Hareket Miktarı Teoremi” ile jet tepkisini fiziki olarak açıkladı. Bunun uygulaması olarak da buhar tepkisi kullanarak bir arabanın hareketini sağladı.

### 🔎 Gelişimi ve çalışma prensibi

Günümüzün jet motorlarının esası olan gaz türbini ilk defa 1791 yılında John Baber tarafından tasarlandı. İlk başarılı uygulama ise 1911'de Alfred Büchi tarafından tasarlanan türboşarjörlerin Brown-boveri firması tarafından üretimi ve 1916'da uçaklarda kullanılmaya başlanmasıyla gerçekleştirildi. Gaz türbininin bir uygulaması olan turboşarjör motordan çıkan sıcak egzoz gazlarının bir türbini, türbinin de motorun yanma odasına sıkıştırılmış basınçlı hava gönderen kompresörü tahrik etmesiyle çalışır. Basınçlı havanın içine yakıt püskürtülmesi ile yanma sonucu ısınarak âniden genişleyen hava egzoztan hızla çıkarken türbini de döndürür. Bu şekilde motorun gücü çok artar. Egzoz gazlarının jet tepkisinden uçakların tahrikinde faydalanmayı tasarlayarak ilk olarak gerçekleştiren kişi İngiliz Krallık Hava kuvvetleri pilotlarından Frank Whittle'dir.

**Maddenin ana başlıkları:** Tarihçe · Gelişimi ve çalışma prensibi

**Komşu kavramlar:**

- [Motor](https://tr.wikipedia.org/wiki/Motor) — Motor, herhangi bir enerji formunu (elektrik, kimyasal enerji, ısı vb.) alarak mekanik enerjiye, yani hareket enerjisine dönüştüren düzenektir.
- [Hava](https://tr.wikipedia.org/wiki/Hava) — Dünya atmosferi, Dünya'nın kütleçekimi ile gezegenin çevresini sarmalayan gaz tabakası.
- [Jet yakıtı](https://tr.wikipedia.org/wiki/Jet_yak%C4%B1t%C4%B1) — Jet yakıtı veya havacılık türbin yakıtı (ATF, ayrıca kısaltılmış avtur), gaz türbinli motorlarla çalışan uçaklarda kullanılmak üzere tasarlanmış bir tür havacılık yakıtıdır.
- [Havacılık](https://tr.wikipedia.org/wiki/Havac%C4%B1l%C4%B1k) — Havacılık, insanlar tarafından üretilmiş hava taşıtlarıyla uçmak ya da uçmak için gerekli olan makinelerin tasarımıyla veya bakımlarıyla uğraşmak demektir.
- [Gaz](https://tr.wikipedia.org/wiki/Gaz) — Gaz, maddenin 4 temel hâlinden biridir. Bu haldeyken maddenin yoğunluğu çok az, akışkanlığı son derece fazladır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Jet_motoru) · CC BY-SA 4.0 — Görsel: Shelley Gill · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:F100_F-15_engine.JPG)*

---

## 2. Yolcu uçağı

![Yolcu uçağı](../../assets/lessons/airliner.webp)

Yolcu uçağı, genel anlamda sadece yolcu taşıma amacına yönelik olarak üretilmiş uçak. Yolcuların yanı sıra yolculara ait bagajların ve kısmen diğer malzemelerin nakliyesinde de kullanılırlar. Yolcu uçağı tabiriyle daha çok havayolları tarafından kullanılan yüksek kapasiteli ve performanslı uçaklar kastedilir. Bununla birlikte hafif uçaklar da az sayıda yolcunun çoğunlukla kısa mesafelere ulaştırılmasında kullanılırlar.

Yolcu uçakları zamandan tasarruf sağlaması nedeniyle, özellikle ülkelerarası yolculuklarda sıkça tercih edilen taşıma araçlarıdır.

Yolcu uçakları 20. yüzyılın başlarından bu yana genişleyen büyük bir sektör olan ticari havacılık sektöründe önemli rol oynar. İlk yolcu uçakları günümüzdeki modern yolcu uçaklarından çok farklıydı. Düzenli tarifeli ilk hava yolcu taşımacılığı 1912'de Graf Von Zeppelin'in "Delag" adlı hava gemisiyle başlamıştı. Bu hava gemisi ilk yolcu uçağı sayılabilirdi. Bu alandaki asıl etkinlikler I. Dünya Savaşı'ndan sonra başlatıldı. 1919'da Zeplinler yine düzenli seferlere başladı. Ama 1936'da hidrojen gazıyla havalanan 'Hindenburg' adlı hava gemisinin yanması hava taşımacılığında zeplinlerin yerini uçakların almasını hızlandırdı.

1933-1934 arasında, aerodinamik profilli gövdesi tümüyle metalden yapılmış hızlı ve rahat "Boeing 247 D"ler "Douglas DC-2"ler ve "DC-3"ler, "Lockheed 10"lar hizmete girdi. ABD'deki ve Avrupa'daki önde gelen havayolu şirketleri uzun yıllar hava filolarını bu uçaklardan oluşturdular.

Kıtalar arası yolcu uçakları 20 yüzyılın başında deniz uçakları ile sürdürüldü. 1930'larda Lufthansa şirketi 12 motorlu dünyanın en büyük deniz yolcu uçağını hizmete soktu.

### 🔎 Tarihçe

Yolcu uçakları 20. yüzyılın başlarından bu yana genişleyen büyük bir sektör olan ticari havacılık sektöründe önemli rol oynar. İlk yolcu uçakları günümüzdeki modern yolcu uçaklarından çok farklıydı. Düzenli tarifeli ilk hava yolcu taşımacılığı 1912'de Graf Von Zeppelin'in "Delag" adlı hava gemisiyle başlamıştı. Bu hava gemisi ilk yolcu uçağı sayılabilirdi. Bu alandaki asıl etkinlikler I. Dünya Savaşı'ndan sonra başlatıldı. 1919'da Zeplinler yine düzenli seferlere başladı. Ama 1936'da hidrojen gazıyla havalanan 'Hindenburg' adlı hava gemisinin yanması hava taşımacılığında zeplinlerin yerini uçakların almasını hızlandırdı.

1933-1934 arasında, aerodinamik profilli gövdesi tümüyle metalden yapılmış hızlı ve rahat "Boeing 247 D"ler "Douglas DC-2"ler ve "DC-3"ler, "Lockheed 10"lar hizmete girdi.

### 🔎 Modern yolcu uçakları

21 yüzyılda yolcu uçaklarında yolcu kapasitesini artırmaya yönelik geniş gövde şeklinde tasarlanmaktadır. Buna en güzel örnek "Airbus A380". "Airbus A380" 853 yolcu kapasiteli "Rolls-Royce Trent 900" gibi çok geliştirmiş motora sahip ve her türlü modern teknoloji donatılmış uçaklardır. Aynı prensibi Rus yapımı yolcu uçakları izlemektedir.

**Maddenin ana başlıkları:** Tarihçe · Modern yolcu uçakları · Aktif üreticiler

**Komşu kavramlar:**

- [Uçak](https://tr.wikipedia.org/wiki/U%C3%A7ak) — Uçak veya tayyare; hava akımının başta kanatlar olmak üzere kanat profilli parçaların alt ve üst yüzeyleri arasında basınç farkı oluşturması sayesinde havada tutunarak yükselebilen, uçma özellikli motorlu bir hava…
- [Hafif uçak](https://tr.wikipedia.org/wiki/Hafif_u%C3%A7ak) — Hafif hava aracı, maksimum gross kalkış ağırlığı 12.500 lb (5.670 kg) veya daha düşük olan havadan ağır hava aracı.
- [Havayolu](https://tr.wikipedia.org/wiki/Havayolu) — Hava yolu, seyrüsefer yardımcıları arasında oluşturulmuş, koridor şeklinde kontrollü hava sahası.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Yolcu_u%C3%A7a%C4%9F%C4%B1) · CC BY-SA 4.0 — Görsel: G BNZ · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:United_A320_N405UA_at_BOS_(33787222465).jpg)*

---

## 3. Kanat

![Kanat](../../assets/lessons/wing.webp)

Kanat, uçma veya hareket etme amacıyla kullanılan ve genellikle kuşlar, böcekler veya uçaklar gibi hayvanlar veya araçlar tarafından kullanılan bir yapıdır. Kanatlar, aerodinamik prensiplere dayalı olarak tasarlanmış ve şekillendirilmiştir, böylece hava akışını kontrol ederek uçuş veya hareket sağlayabilirler. Kanat belli bir evrimsel ve biyolojik süreç sonrası oluşabilmesinin yanı sıra beşeri olarak da modellenebilip uçmak veya bir sıvı içerisinde hareket sağlamak için de özelleştirilebilmektedir.

Kanat" kelimesinin kökeni Türkçedir ve eski Türkçede "kana+(d)" olarak kullanılıyordu. Bu kelime, Orta Asya'da (Moğol) kullanılan Türk lehçelerinde de aynı şekilde kullanılıyordu.

"Kanat" kelimesi, Türkçeden diğer dillere de geçmiştir. Örneğin, Farsçada "kanat" kelimesi aynı şekilde kullanılırken, Arapçada "canaat" kelimesi olarak yer almaktadır.

Köken olarak "kanat" kelimesi, Türkçedeki "kan" kelimesinden türemiştir. "Kan" kelimesi, bir şeyin yanlarına eklenen uzantıları ifade etmek için kullanılan bir kelimeydi. Bu nedenle, "kanad" kelimesi, bir şeyin yanlarında bulunan uzantılar anlamında kullanılmıştır ve zamanla "kanat" şekline dönüşmüştür.

Kanat, günlük hayatta farklı alanlarda kullanılan ve çeşitli anlamları olan bir kelime olarak karşımıza çıkmaktadır. Örneğin, havacılıkta kanat, uçakların uçmasını sağlayan, yüzey alanı geniş ve genellikle aerodinamik olarak tasarlanmış yapılardır. Kanatlar, uçağın havalanmasını, havada kalmasını ve iniş yapmasını sağlayan önemli bir bileşendir.

Kanat ayrıca, hayvan anatomisinde kullanılan bir terimdir. Kuşlar, tavuklar, ördekler gibi kanatlı hayvanların uçmasını sağlayan ve hareketli parçalardan oluşan yapıya kanat denir.

### 🔎 Etimolojisi ve kullanımı

Kanat" kelimesinin kökeni Türkçedir ve eski Türkçede "kana+(d)" olarak kullanılıyordu. Bu kelime, Orta Asya'da (Moğol) kullanılan Türk lehçelerinde de aynı şekilde kullanılıyordu.

"Kanat" kelimesi, Türkçeden diğer dillere de geçmiştir. Örneğin, Farsçada "kanat" kelimesi aynı şekilde kullanılırken, Arapçada "canaat" kelimesi olarak yer almaktadır.

Köken olarak "kanat" kelimesi, Türkçedeki "kan" kelimesinden türemiştir. "Kan" kelimesi, bir şeyin yanlarına eklenen uzantıları ifade etmek için kullanılan bir kelimeydi. Bu nedenle, "kanad" kelimesi, bir şeyin yanlarında bulunan uzantılar anlamında kullanılmıştır ve zamanla "kanat" şekline dönüşmüştür.

Kanat, günlük hayatta farklı alanlarda kullanılan ve çeşitli anlamları olan bir kelime olarak karşımıza çıkmaktadır. Örneğin, havacılıkta kanat, uçakların uçmasını sağlayan, yüzey alanı geniş ve genellikle aerodinamik olarak tasarlanmış yapılardır.

### 🔎 Aerodinamik

Kelime iki Yunanca kelimeden gelir: hava ile ilgili "aerios" ve kuvvet anlamına gelen "dynamis". Aerodinamik, kuvvetlerin ve bunun sonucunda nesnelerin havadaki hareketinin incelenmesidir.

İki katı cisim bir mekanik süreçte etkileştiğinde, kuvvetler temas noktasında iletilir veya uygulanır. Ancak bir katı cisim bir akışkanla etkileştiğinde, akışkan şeklini değiştirebildiği için açıklamak daha zordur. Bir akışkan içindeki katı bir cisim için "temas noktası", cismin yüzeyindeki her noktadır. Akışkan, cisim etrafında akabilir ve tüm noktalarda fiziksel teması sürdürebilir. Katı bir cisim ile akışkan arasındaki mekanik kuvvetlerin iletimi veya uygulanması, cismin yüzeyindeki her noktada gerçekleşir. Ve iletim, akışkan basıncı aracılığıyla gerçekleşir.

**Maddenin ana başlıkları:** Etimolojisi ve kullanımı · Aerodinamik · Biyomekanik &amp; mekanik

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kanat) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wing.two.arp.600pix.jpg)*

---

## 4. Kokpit

![Kokpit](../../assets/lessons/cockpit.webp)

Kokpit, genellikle uçaklar için kullanılan herhangi bir aracın kontrol edildiği yerdir.

Bir uçağın kokpitinde gösterge paneli, uçuş aletleri ve pilotun uçağı uçurabilmesini sağlayan kontroller bulunur. Çoğu uçakta bir kapı, kokpiti uçak kabininden ayırır. 11 Eylül 2001 saldırılarından sonra tüm büyük havayolu şirketleri kokpit kapıları korsanların erişimine karşı güçlendirdiler.

Kokpit kelimesi, 17. yüzyılda horoz dövüşüne atıfta bulunmadan, denizcilik terimi olarak bir geminin arka tarafındaki cockswain istasyonunun bulunduğu bölgeyi belirtmek amacıyla kullanılmış olduğu görülmektedir. Cockswain, bir gemiden başka bir gemiye binmek veya insanları karaya çıkarmak için gönderilen daha küçük bir "teknenin" pilotuna verilen isimdir. "cockswain" kelimesi, tekne hizmetçileri için eski İngilizce terimlerden türetilmiştir (coque yani kabuk Fransızca bir kelimedir; swain ise eski İngilizcede oğlan veya hizmetkar demektir). Denizciler tarafından savaş sırasında kokpitte rıhtım haline getirildi ve geminin cerrahı için operasyon istasyonu olarak hizmet etti. Böylece 18. yüzyılda, "kokpit" yaralıların alındığı bir savaş gemisinin arka alt güvertesinde yer alan bir yer olarak tanımlandı. Aynı terim daha sonra bir yelkenli geminin yönlendirildiği yeri belirlemek için kullanıldı, çünkü eski anlamlarında belirtildiği gibi arkada yer alıyor ve genellikle bir kuyu veya "çukurda" bulunuyordu.

### 🔎 Etimoloji

Kokpit kelimesi, 17. yüzyılda horoz dövüşüne atıfta bulunmadan, denizcilik terimi olarak bir geminin arka tarafındaki cockswain istasyonunun bulunduğu bölgeyi belirtmek amacıyla kullanılmış olduğu görülmektedir. Cockswain, bir gemiden başka bir gemiye binmek veya insanları karaya çıkarmak için gönderilen daha küçük bir "teknenin" pilotuna verilen isimdir. "cockswain" kelimesi, tekne hizmetçileri için eski İngilizce terimlerden türetilmiştir (coque yani kabuk Fransızca bir kelimedir; swain ise eski İngilizcede oğlan veya hizmetkar demektir). Denizciler tarafından savaş sırasında kokpitte rıhtım haline getirildi ve geminin cerrahı için operasyon istasyonu olarak hizmet etti. Böylece 18. yüzyılda, "kokpit" yaralıların alındığı bir savaş gemisinin arka alt güvertesinde yer alan bir yer olarak tanımlandı.

**Maddenin ana başlıkları:** Etimoloji

**Komşu kavramlar:**

- [Uçak](https://tr.wikipedia.org/wiki/U%C3%A7ak) — Uçak veya tayyare; hava akımının başta kanatlar olmak üzere kanat profilli parçaların alt ve üst yüzeyleri arasında basınç farkı oluşturması sayesinde havada tutunarak yükselebilen, uçma özellikli motorlu bir hava…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kokpit) · CC BY-SA 4.0 — Görsel: Dmitry Petrov · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Polet_Antonov_An-124-100_cockpit_Petrov.jpg)*

---

## 📝 Çalışma Soruları

1. **Jet motoru** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Jet motoru** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Jet motoru** ile **Motor** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Yolcu uçağı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Yolcu uçağı** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Yolcu uçağı** ile **Uçak** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Kanat** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Kanat** maddesinin «Etimolojisi ve kullanımı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Kokpit** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Kokpit** maddesinin «Etimoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Kokpit** ile **Uçak** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Jet motoru**, **Yolcu uçağı**, **Kanat**, **Kokpit** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Uçak Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Uçak Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Uçak Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Uçak Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Uçak Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Uçak Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Uçak Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
