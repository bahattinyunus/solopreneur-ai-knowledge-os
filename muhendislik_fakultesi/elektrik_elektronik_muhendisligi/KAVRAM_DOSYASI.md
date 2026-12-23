[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Elektrik-Elektronik Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Elektrik mühendisliği** | Electrical engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 6.265.503 |
| 2 | **Transformatör** | Transformer | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 277.753 |
| 3 | **Baskılı devre kartı** | Printed circuit board | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 54.438 |
| 4 | **Elektrik motoru** | Electric motor | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 54.465 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Elektrik-Elektronik Mühendisliği"])
    B --> K1["Elektrik mühendisliği"]
    K1 -.-> K1_1("Elektronik")
    K1 -.-> K1_2("Elektromanyetizma")
    B --> K2["Transformatör"]
    K2 -.-> K2_1("Elektromanyetik indüksiyon")
    K2 -.-> K2_2("Bobin")
    B --> K3["Baskılı devre kartı"]
    K3 -.-> K3_1("Elektronik")
    K3 -.-> K3_2("Bakır")
    B --> K4["Elektrik motoru"]
    K4 -.-> K4_1("Elektrik enerjisi")
    K4 -.-> K4_2("Rotor")
```

---

## 1. Elektrik mühendisliği

![Elektrik mühendisliği](../../assets/lessons/electrical_engineering.webp)

Dünyada Elektrik mühendisliği; genellikle elektrik, elektronikle ilgili tüm mühendislik disiplinlerinin genel adı olarak kullanılır. bu madde Elektrik-Elektronik Mühendisliği ile ilgilidir. Elektrik-Elektronik Mühendisliği; elektrik, elektronik ve elektromanyetizma üzerine çalışan ve bunları kullanarak çeşitli donanım ve sistemlerin tasarımı ve geliştirilmesi ile ilgilenen kapsamlı bir mühendislik disiplinidir. 19. yüzyıldan itibaren telefon, telgraf, elektrik enerjisisinin üretimi, dağıtımı ve geniş ölçekte kullanımıyla birlikte ayrı bir disiplin olarak ortaya çıkmıştır. 20. yüzyılda yarı iletken teknolojisinin gelişimi,

transistörün icadı, mikroişlemcilerin ve bilgisayarların gelişimi ile daha kapsamlı bir disiplin haline gelmiştir.

"Elektrik Mühendisliği" elektrik, elektronik ve elektromanyetizma ile ilgili tüm mühendislik disiplinlerinin bir çatı adı olarak kullanılmaktadır. Bunun yanı sıra "Elektrik Mühendisliği" yerine "Elektrik-Elektronik Mühendisliği" ismi de akademide yaygın olarak tercih edilmektedir. Ayrıca Türkiye'de, Elektrik-Elektronik Mühendisliğinin bir dalı olan power engineering (güç mühendisliği) "Elektrik Mühendisliğinin" karşılığı olarak geçer. Bunun için Türkiye'de Elektrik Mühendisliği maddesine bakabilirsiniz.

### 🔎 Tarihi

Elektrik ve mıknatıs (magnet)sözcüklerinin kökeni eski Yunancadan gelmektedir.Eski Yunan döneminde Milet'te (Anadolu, Aydın civarında eski yerleşim yeri) yaşayan Thales (MÖ 624-MÖ 546) doğayla ilgili araştırmalar yaparken kehribarın yünle ovulduğunda tüy ve saman gibi hafif maddeleri kendine çektiğini, uzun süreli ovmalarda ise insan vücuduna yaklaştırıldığında küçük kıvılcımlar çıkardığını fark edip bazı araştırmalarda bulunmuştu. Elektriğin bilim dünyasında bir araştırma alanı olarak yer alması 17. yüzyılda gerçekleşmiştir. İlk elektrik mühendisi olarak ilk elektroskobu icat eden William Gilbert kabul edilebilir.

Elektrik ve manyetizma üzerine araştırmalar ve ilk mühendislik çalışmalarına başlanması 18. yüzyıldan itibaren mümkün olmuştur.

1672: Otto von Guericke (1602 – 1686), Kükürt bir küreyi döndüren bir aygıt yaptı. Yün parçasını dönen küreye tutarak bir kıvılcım üretti.

### 🔎 Eğitimi

Türkiye'de, üniversiteye geçiş sınavı ile Elektrik-Elektronik Mühendisliği bölümü kazanılarak 4 yıllık lisans eğitimi(yabancı dil hazırlık hariç) görülür. 4.sınıfta seçtiği altdala göre daha detaylı eğitim alır. Farklı bir alt dalı yüksek lisansta da seçerek uzmanlaşabilir.

Elektrik-elektronik Mühendisliği dışında elektrik mühendisliği, elektronik ve haberleşme mühendisliği, kontrol mühendisliği, biyomedikal mühendisliği gibi bölümler de vardır. Bu bölümlerde elektrik-elektronik mühendisliğinden farklı olarak opsiyon (alt dal) seçimleri sınırlıdır. Alt dallar ayrı bölüm olarak açıldığında daha detaylı ve alana yönelik bir eğitim alınır ancak iş alanları daraltılmış olur.

**Maddenin ana başlıkları:** Tarihi · Alt dallar · Eğitimi · Elektrik-Elektronik Mühendisinin Çalışma Alanları

**Komşu kavramlar:**

- [Elektronik](https://tr.wikipedia.org/wiki/Elektronik) — Elektronik, elektronları ve diğer elektrik yüklü parçacıkları yönlendiren cihazları tasarlamak, oluşturmak ve çalıştırmak için fizik prensiplerini inceleyen ve uygulayan bir bilim ve mühendislik disiplinidir.
- [Elektromanyetizma](https://tr.wikipedia.org/wiki/Elektromanyetizma) — Elektromanyetizma, elektrikle yüklü parçacıklar arasındaki etkileşime neden olan fiziksel kuvvet'tir.
- [Yarı iletken](https://tr.wikipedia.org/wiki/Yar%C4%B1_iletken) — Yarı iletken üzerine yapılan mekanik işin etkisiyle iletken özelliği kazanabilen, normal şartlar altında yalıtkan olan maddelerdir.
- [Transistör](https://tr.wikipedia.org/wiki/Transist%C3%B6r) — Transistör veya geçirgeç girişine uygulanan sinyali yükselterek gerilim ve akım kazancı sağlayan, gerektiğinde anahtarlama elemanı olarak kullanılan yarı iletken bir elektronik devre elemanıdır.
- [Mikroişlemci](https://tr.wikipedia.org/wiki/Mikroi%C5%9Flemci) — Mikroişlemci (genellikle kısaltma olarak µP kullanılır), bir merkezî işlem biriminin (CPU) tüm mantıksal ve aritmetik işlevlerini tek bir yarı iletken tümleşik devrede (entegre devre / IC) toplayan programlanabilir…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Elektrik_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: Ikar.us · CC BY 3.0 de · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Umspannwerk-Pulverdingen_380kV-Trennschalter.jpg)*

---

## 2. Transformatör

![Transformatör](../../assets/lessons/transformer.webp)

Transformatör ya da kısa adıyla trafo iki veya daha fazla elektrik devresini elektromanyetik indüksiyonla birbirine bağlayan bir elektrik aletidir. Bir elektrik devresinden diğer elektrik devresine, enerjiyi elektromanyetik alan aracılığıyla nakletmektedir. Transformatörler elektrik enerjisinin belirli gücünde gerilim ve akım değerlerinde istenilen değişimi yapan makinelerdir.

Transformatör, elektrik enerjisini bir elektrik devresinden başka bir devreye veya birden fazla devreye aktaran bileşendir. Transformatörün herhangi bir bobinindeki değişen akım, transformatörün çekirdeğinde değişken bir manyetik akı üretmektedir. Oluşan akım, aynı çekirdek etrafına sarılmış diğer bobinler boyunca değişen bir elektromotor kuvveti indüklemektedir. Elektrik enerjisi, iki devre arasında metalik (iletken) bir bağlantı olmadan ayrı bobinler arasında aktarılabilmektedir.

### 🔎 Genel bakış

Transformatörün işlevi, düşük akımlı yüksek gerilimli elektriği, hemen hiç enerji kaybı olmaksızın yüksek akımlı düşük gerilimli duruma (veya tam tersi) dönüştürmektir. Transformatörler elektrikle çalışan birçok cihazın tamamlayıcı elemanıdır. Masa lambaları, pil şarj araçları, oyuncak arabalar ve bilgisayar gibi cihazların hepsinde gerilimi ayarlamak için transformatör kullanılmaktadır. Transformatörün boyutları kullanım yerine göre bezelye iriliğinde küçük olabildiği gibi, 500 ton ağırlığında olanları da vardır.

Transformatör en basit halde, birbirine yakın konan iki sargıdan ibarettir. Eğer bu iki sargı ince demir levhaların üzerine sarılmışsa buna demir çekirdekli transformatör denir. Eğer demirsiz plastik tüp gibi bir çekirdeğe sarılmışsa buna hava çekirdekli transformatör denmektedir. Sargılardan birine voltaj uygulanırsa, diğerinde de bir voltaj meydana gelmektedir.

### 🔎 Kullanım amacı

Genel olarak transformatörler bir elektrik devresinde voltaj veya akımı düşürmek veya yükseltmek için kullanılmaktadır. Elektronikteyse esas olarak farklı devrelerdeki yükselticileri birleştirmek, doğru akım dalgalarını daha yüksek bir değerdeki alternatif akıma çevirmek ve sadece belirli frekansları iletmek için kullanılmaktadır. İzolasyon amacıyla ve bazen de sığaçlar ve dirençlerle beraber kullanılmaktadır. Elektrik akım iletiminde, esas olarak voltajı yükseltmek veya düşürmek için kullanılmaktadır. Ölçü aletlerinde özel transformatörler kullanılmaktadır.

Esas olarak transformatörler, elektromanyetik indüksiyonla enerjiyi bir devreden diğer devreye geçirmektedir. Gerilimi yükseltmek özellikle elektrik enerjisinin elde edildiği yerden uzaklara nakledilmesinde gerekmektedir. Çünkü yüksek akımla iletim yapmak P=I2\*R formülünde görüleceği gibi çok büyük güç kayıplarına sebep olmaktadır.

**Maddenin ana başlıkları:** Genel bakış · Kullanım amacı · Prensipler · Tarihçe

**Komşu kavramlar:**

- [Elektromanyetik indüksiyon](https://tr.wikipedia.org/wiki/Elektromanyetik_ind%C3%BCksiyon) — Elektromanyetik indüksiyon, değişen bir alana maruz kalmış bir iletkenin üzerindeki potansiyel fark (voltaj) üretimidir.
- [Bobin](https://tr.wikipedia.org/wiki/Bobin) — Bobin ya da makara, içinden elektrik akımı geçebilen, yalıtılmış tel ile bu telin sarılı bulunduğu silindirden oluşan aygıt.
- [Manyetik akı](https://tr.wikipedia.org/wiki/Manyetik_ak%C4%B1) — Φ harfiyle gösterilen Manyetik akı, toplam manyetizmanın ölçüsüdür ve bu yönüyle elektrik yükün manyetik karşılığıdır.
- [Elektromotor kuvvet](https://tr.wikipedia.org/wiki/Elektromotor_kuvvet) — Elektromanyetizma ve elektronikte, elektromotor kuvvet (emf, ℰ ile gösterilir ve birimi volttur), elektriksel olmayan bir kaynak tarafından üretilen elektriksel eylemdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Transformat%C3%B6r) · CC BY-SA 4.0 — Görsel: Raimond Spekking · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Philips_N4422_without_background.png)*

---

## 3. Baskılı devre kartı

![Baskılı devre kartı](../../assets/lessons/printed_circuit_board.webp)

Baskılı devre kartı (kısaca BDK, İngilizce kısaltması PCB), elektronik devre elemanlarını monte etmek için yüzeyinde iletken (örneğin bakır) yollar ve adalar, yüzeyler arasında ise içi lehim kaplı delikler içeren değişik yalıtkan materyallerden yapılmış plakalardır.

Delik içi kaplama, içi kaplanmış delik (İngilizce via), kartın katmanları arasında elektrik akımını taşıyan yollar arasında bağlantı sağlayan deliklerdir. Karta monte edilen bacaklı devre elemanları bu deliklere takılır veya sadece katmanlar arası iletim sağlamak için de yapılabilir. Yüzey montaj teknolojisinde elemanların üzerinde duracağı düz bir yüzey halinde olan bakırdan veya üzeri lehim kaplanmış adalar bulunur. Bazı iletken bakır bölgeler su yolları ile birbirlerine bağlantılıdır. Su yolları akımı geçirir. Çok fazla akım taşıyacak su yolları kalın tutulur az akım taşıyacaklar ince yapılır.

BDK (PCB) çizimi genelde bilgisayar programları ile yapılır. En bilinen BDK (PCB) tasarım programlarına OrCad, Proteus (ISIS ve ARES) ve Protel, PCAD örnek verilebilir. PCB çiziminde, yol aralıkları, via genişlikleri, bypass kondansatörlerinin yerleştirilmesi, radyo frekans yayan parçalar var ise bunların mümkün olduğunca entegre devre elemanlarını etkilemeyecek şekilde yerleştirilmesi, aksi halde Faraday kafesi ile yalıtılması, dijital ve analog şaselerin (toprak-ground) ayrıştırılması gibi konulara dikkat edilir.

Fiber vb malzemelerin üzerine ince film tabakası halinde bakır yapıştırılmış malzemeler bakırlı pertinaks olarak isimlendirilir. Bu malzeme üzerine, devre şeması (değişik şekillerde) hazırlanarak aktarılır. Aktarma işleminde bir çeşit boya ile akım taşıyacak yollar plakete çizilmiş olur.

**Maddenin ana başlıkları:** Malzemeler

**Komşu kavramlar:**

- [Elektronik](https://tr.wikipedia.org/wiki/Elektronik) — Elektronik, elektronları ve diğer elektrik yüklü parçacıkları yönlendiren cihazları tasarlamak, oluşturmak ve çalıştırmak için fizik prensiplerini inceleyen ve uygulayan bir bilim ve mühendislik disiplinidir.
- [Bakır](https://tr.wikipedia.org/wiki/Bak%C4%B1r) — Bakır, Cu sembollü ve 29 atom sayılı bir kimyasal elementtir.
- [Yüzey montaj teknolojisi](https://tr.wikipedia.org/wiki/Y%C3%BCzey_montaj_teknolojisi) — Yüzey montaj teknolojisi (YMT)(İngilizce SMT = surface-mount technology).
- [Kondansatör](https://tr.wikipedia.org/wiki/Kondansat%C3%B6r) — Kondansatör (bugünkü İngilizcede capacitor, "kapasitör") ya da sığaç veya yoğunlaç, elektronların kutuplanıp elektriksel yükü elektrik alanın içerisinde depolayabilme özelliklerinden faydalanılarak bir yalıtkan…
- [Entegre devre](https://tr.wikipedia.org/wiki/Entegre_devre) — Tümleşik devre (entegre devre ya da tümdevre olarak da bilinir; İngilizce: integrated circuit, IC), transistörlerin, dirençlerin, kondansatörlerin ve bunlar arasındaki bağlantıların tamamının aynı yarı iletken malzeme…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bask%C4%B1l%C4%B1_devre_kart%C4%B1) · CC BY-SA 4.0 — Görsel: Raimond Spekking · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SEG_DVD_430_-_Printed_circuit_board-4276.jpg)*

---

## 4. Elektrik motoru

![Elektrik motoru](../../assets/lessons/electric_motor.webp)

Elektrik motoru, elektrik enerjisini mekanik enerjiye dönüştüren aygıttır. Her elektrik motoru biri sabit (stator) ve diğeri kendi çevresinde dönen (rotor ya da endüvi) iki ana parçadan oluşur. Bu ana parçalar, sargılar gibi elektrik akımını ileten parçalar, manyetik akımı nı ileten parçalar ve vidalar ve yataklar gibi konstrüksiyon parçaları olmak üzere tekrar kısımlara ayrılır.

Bir elektrik motorunun iki mekanik parçası vardır: Hareket eden rotor ve hareket etmeyen stator. Elektriksel olarak motor, biri rotora, diğeri statora bağlı olan alan mıknatısları ve armatür olmak üzere iki parçadan oluşur. Birlikte manyetik bir devre oluştururlar. Mıknatıslar armatürden geçen manyetik bir alan oluşturur. Bunlar elektromıknatıslar veya kalıcı mıknatıslar olabilir. Alan mıknatısı genellikle stator üzerinde, armatür ise rotor üzerindedir ancak bunlar tersine de çevrilebilir.

Rotor, mekanik gücü sağlayan hareketli parçadır. Rotor tipik olarak statorun manyetik alanının şaftı döndürmek için kuvvet uyguladığı akımları taşıyan iletkenleri tutar. Bazı rotorlar kalıcı mıknatıslar taşır. Kalıcı mıknatıslar geniş çalışma hızı ve güç aralığında yüksek verimlilik sunar.

Stator, rotoru çevreler ve genellikle elektromıknatıslar (ferromanyetik bir demir çekirdeğin etrafındaki tel sargılar) veya kalıcı mıknatıslar olan alan mıknatıslarını tutar. Bunlar, rotor armatüründen geçen ve rotor sargılarına kuvvet uygulayan bir manyetik alan oluşturur. Stator çekirdeği, laminasyon adı verilen, birbirinden yalıtılmış birçok ince metal levhadan oluşur. Bu laminasyonlar, belirli bir manyetik geçirgenliğe, histerezise ve doygunluğa sahip elektriksel çelikten yapılır.

### 🔎 Bileşenler

Bir elektrik motorunun iki mekanik parçası vardır: Hareket eden rotor ve hareket etmeyen stator. Elektriksel olarak motor, biri rotora, diğeri statora bağlı olan alan mıknatısları ve armatür olmak üzere iki parçadan oluşur. Birlikte manyetik bir devre oluştururlar. Mıknatıslar armatürden geçen manyetik bir alan oluşturur. Bunlar elektromıknatıslar veya kalıcı mıknatıslar olabilir. Alan mıknatısı genellikle stator üzerinde, armatür ise rotor üzerindedir ancak bunlar tersine de çevrilebilir.

Rotor, mekanik gücü sağlayan hareketli parçadır. Rotor tipik olarak statorun manyetik alanının şaftı döndürmek için kuvvet uyguladığı akımları taşıyan iletkenleri tutar. Bazı rotorlar kalıcı mıknatıslar taşır. Kalıcı mıknatıslar geniş çalışma hızı ve güç aralığında yüksek verimlilik sunar.

### 🔎 Üretimi

Alternatif akım (AA/AC) ile çalışan elektrik motorlarında rotor ve statorun manyetik akıyı ileten kısımları fuko akımlarından kaçınmak amacıyla tabakalandırılmış saçlardan yapılır. Rotor ve stator saç paketlerinin yapılması için 0,35 - 1,5 mm kalınlığında, tek ya da çift taraflı yalıtılmış saç levhalar makas tezgâhlarında şeritler halinde kesilir. Bu şekilde oluşturulan saç şeritler şerit çekirdekli trafoların ve makinaların yapımında başka bir işleme gereksinilmeden derhal kullanılabilmektedir. Makastan çıkan saç şeritler çok seri -çalışan kalıp- kesme presine verilir. Dakikada 300 - 500 kesme yapan 500000 kp'lık presler stator ve rotor saç profillerini bir dizi-kesme halinde arka arkaya çıkartır.

Rotor ve stator saç profilleri birbirinin boşluğunu dolduracak şekilde kesildiğinden (kalıpla), üretim sonu kırpıntı parça miktarı çok azdır.

**Maddenin ana başlıkları:** Bileşenler · Üretimi · Elektrik motorlarının çeşitleri · EX-PROOF motorlar

**Komşu kavramlar:**

- [Elektrik enerjisi](https://tr.wikipedia.org/wiki/Elektrik_enerjisi) — Elektrik enerjisi, elektriksel potansiyel enerjiden yeniden türetilen enerjidir.
- [Rotor](https://tr.wikipedia.org/wiki/Rotor) — Rotor kelimesi, makinelerin dönen bölümlerini tanımlamakta kullanılır.
- [Vida](https://tr.wikipedia.org/wiki/Vida) — Vida, bir tutturucu türü. silindirik bir mil üzerine vida profili adı verilen diş şeklinin, helis eğrisi boyunca sarılması ile meydana gelir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Elektrik_motoru) · CC BY-SA 4.0 — Görsel: VEM motors GmbH · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:VEM_motor_Wernigerode.png)*

---

## 📝 Çalışma Soruları

1. **Elektrik mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Elektrik mühendisliği** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Elektrik mühendisliği** ile **Elektronik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Transformatör** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Transformatör** maddesinin «Genel bakış» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Transformatör** ile **Elektromanyetik indüksiyon** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Baskılı devre kartı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Baskılı devre kartı** maddesinin «Malzemeler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Baskılı devre kartı** ile **Elektronik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Elektrik motoru** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Elektrik motoru** maddesinin «Bileşenler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Elektrik motoru** ile **Elektrik enerjisi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Elektrik mühendisliği**, **Transformatör**, **Baskılı devre kartı**, **Elektrik motoru** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Elektrik-Elektronik Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Elektrik-Elektronik Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Elektrik-Elektronik Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Elektrik-Elektronik Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Silikon Fotonik Entegre Devreler, Kuantum Anahtar Dağıtımı (QKD) ve 6G Terahertz Haberleşme Mimarisi](04_Arastirma_ve_Bitirme/arastirma_silikon_fotonik_ve_kuantum_haberlesme_mimari.md)
- [Lisansüstü ve Akademik Kariyer — Elektrik-Elektronik Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Elektrik-Elektronik Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
