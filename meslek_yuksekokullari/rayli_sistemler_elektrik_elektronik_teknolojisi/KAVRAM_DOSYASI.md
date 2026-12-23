[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Raylı Sistemler Elektrik Elektronik Teknolojisi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Katener** | Overhead line | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 6.837 |
| 2 | **Demiryolu elektrifikasyon sistemi** | Railway electrification | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Pantograf** | Pantograph (transport) | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Demiryolu sinyalizasyonu** | Railway signal | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Raylı Sistemler Elektrik Elektronik Teknolojisi"])
    B --> K1["Katener"]
    K1 -.-> K1_1("Metro")
    K1 -.-> K1_2("Tramvay")
    B --> K2["Demiryolu elektrifikasyon sistemi"]
    K2 -.-> K2_1("Elektrik")
    K2 -.-> K2_2("Lokomotif")
    B --> K3["Pantograf"]
    K3 -.-> K3_1("Tren")
    K3 -.-> K3_2("Tramvay")
    B --> K4["Demiryolu sinyalizasyonu"]
    K4 -.-> K4_1("Demiryolu hattı")
    K4 -.-> K4_2("Tren")
```

---

## 1. Katener

![Katener](../../assets/lessons/overhead_line.webp)

Katener, elektrikli demiryolu, metro ve tramvay araçlarına elektrik enerjisinin hareket hâlindeyken aktarılmasını sağlayan havai temas hattı sistemidir. Sistem; temas teli, taşıyıcı tel, askı elemanları, izolatörler ve destek direklerinden oluşur. Araç üzerindeki pantograf, temas teline temas ederek cer motorlarına gerekli elektrik enerjisinin iletilmesini sağlar.&lt;

Katener sistemi; temas teli, taşıyıcı tel, askı elemanları, izolatörler, konsollar ve destek direklerinden oluşur. Taşıyıcı tel, temas telinin belirli bir yükseklik ve geometride tutulmasını sağlarken askı elemanları ise taşıyıcı tel ile temas teli arasındaki mekanik bağlantıyı sağlar. Elektrikli demiryolu araçları üzerindeki pantograf, temas teline temas ederek gerekli elektrik enerjisini alır.

Katener sistemi, elektrik enerjisinin havai temas hattı aracılığıyla demiryolu aracına iletilmesi esasına göre çalışır. Araç üzerindeki pantograf, temas teliyle sürekli temas hâlinde kalarak elektrik enerjisini alır ve cer sistemine iletir. Sistemin mekanik tasarımı, pantograf ile temas teli arasındaki sürekli temasın farklı işletme hızlarında korunmasını sağlayacak şekilde yapılır.

Katener sistemleri, tasarım özellikleri, işletme hızı ve kullanım alanlarına göre farklı türlere ayrılır. Uygulanacak katener sisteminin seçiminde hat geometrisi, tünel kesiti, işletme hızı ve bakım gereksinimleri gibi teknik etkenler dikkate alınır.

Basit katener sistemi, temas telinin doğrudan taşıyıcı tel tarafından desteklendiği ve genellikle düşük hızlı demiryolu hatlarında kullanılan katener türüdür.

### 🔎 Yapısı

Katener sistemi; temas teli, taşıyıcı tel, askı elemanları, izolatörler, konsollar ve destek direklerinden oluşur. Taşıyıcı tel, temas telinin belirli bir yükseklik ve geometride tutulmasını sağlarken askı elemanları ise taşıyıcı tel ile temas teli arasındaki mekanik bağlantıyı sağlar. Elektrikli demiryolu araçları üzerindeki pantograf, temas teline temas ederek gerekli elektrik enerjisini alır.

### 🔎 Çalışma prensibi

Katener sistemi, elektrik enerjisinin havai temas hattı aracılığıyla demiryolu aracına iletilmesi esasına göre çalışır. Araç üzerindeki pantograf, temas teliyle sürekli temas hâlinde kalarak elektrik enerjisini alır ve cer sistemine iletir. Sistemin mekanik tasarımı, pantograf ile temas teli arasındaki sürekli temasın farklı işletme hızlarında korunmasını sağlayacak şekilde yapılır.

**Maddenin ana başlıkları:** Yapısı · Çalışma prensibi · Kataner türleri · Rijit katener

**Komşu kavramlar:**

- [Metro](https://tr.wikipedia.org/wiki/Metro) — Metro, genellikle kentsel alanlarda bulunan yüksek kapasiteli toplu taşıma türüdür.
- [Tramvay](https://tr.wikipedia.org/wiki/Tramvay) — Tramvay, genel olarak yerleşim yerleri içerisinde insan taşımacılığında kullanılan, kara yolunda tekerlekleri raylar üzerinde hareket eden toplu ulaşım aracıdır.
- [Pantograf](https://tr.wikipedia.org/wiki/Pantograf) — Pantograf (Yunanca παντ- 'tümü' and γραφ- 'yazmak'), ölçekli çizimde daha büyük veya daha küçük ölçekte numune çıkarmak için elle kullanılan maket ölçeklendirme aracıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Katener) · CC BY-SA 4.0 — Görsel: XoMEoX · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Electricity_(12308463104).jpg)*

---

## 2. Demiryolu elektrifikasyon sistemi

![Demiryolu elektrifikasyon sistemi](../../assets/lessons/railway_electrification.webp)

Demiryolu elektrifikasyonu, trenlerin hareketini sağlamak için elektrik enerjisinin kullanılmasıdır. Elektrikli demiryollarında genellikle iki tür tren kullanılır: yolcu veya yük vagonlarını çeken elektrikli lokomotifler ve her vagonunda kendi motoru bulunan elektrikli çoklu üniteler (EMU). Bazen bu iki tip tren birlikte de kullanılabilir.

Elektrik enerjisi tipik olarak büyük ve verimli santrallerde üretildikten sonra demiryolu ağına iletilir ve buradan da trenlere dağıtılır. Bazı demiryolları kendi elektrik üretim ve iletim hatlarına sahip olsa da, çoğu elektriği genel elektrik şirketlerinden satın alır. Demiryolu şirketi ise genellikle kendi elektrik dağıtım hatlarını, şalterlerini ve transformatörlerini kurar. Hareket halindeki trenlere elektrik, ray boyunca uzanan sürekli bir elektrik hattı aracılığıyla sağlanır. Bu genellikle iki temel yöntemle gerçekleşir: rayların üzerinde direkler veya tünel tavanlarına asılı duran ve trenin üzerindeki pantograf adı verilen bir düzenekle temas eden havai hat sistemi ya da ray seviyesine monte edilmiş ve trenin altındaki kayıcı bir akım alıcısıyla temas eden üçüncü ray sistemi. Çoğu zaman hem havai hat hem de üçüncü ray sistemlerinde trenin kullandığı raylar elektriğin geri dönüş yolu olarak işlev görürken, bazı sistemlerde bu amaç için ayrı bir dördüncü ray kullanılır.

Dizel motorlu trenlere kıyaslandığında, elektrikli demiryolları önemli ölçüde daha yüksek enerji verimliliği, daha düşük emisyon seviyeleri ve daha ekonomik işletme maliyetleri sunar. Elektrikli lokomotifler genellikle dizel muadillerine göre daha sessiz, daha güçlü, daha hızlı tepki veren ve daha güvenilirdir.

### 🔎 Tarihçe

Demiryolu elektrifikasyonu, trenleri ve lokomotifleri dizel veya buhar yerine elektrikle çalıştırma fikrinin gelişimidir. Bu alandaki ilk adımlar 19. yüzyılın sonlarına doğru atıldı. Berlin, Londra ve New York gibi şehirlerde ilk elektrikli tramvayların ortaya çıkmasıyla bu süreç başladı. 1881'de Almanya'nın Berlin şehrindeki Gross-Lichterfelde Tramvayı, dünyadaki ilk kalıcı demiryolu elektrifikasyonu oldu. Havai hat elektrifikasyonunun başarılı bir şekilde ilk uygulaması ise 1887-1888 yıllarında Frank Sprague tarafından Richmond, Virginia'da gerçekleştirildi. Bu başarı, 1890'ların başlarına kadar yüzlerce şehir içi tramvay sisteminin elektriklenmesine öncülük etti. Ana hat demiryolunun ilk elektrifikasyonu ise 1895-96 yıllarında Amerika Birleşik Devletleri'ndeki Baltimore ve Ohio Demiryolu'nun Baltimore Belt Hattı'nda yapıldı.

### 🔎 Sınıflandırılması

Elektrikli demiryolu sistemleri temel olarak üç ana parametreye göre sınıflandırılır:

Voltaj (Gerilim): Kullanılan elektrik enerjisinin potansiyel farkı.

Akım Türü: Elektriğin akış yönünün sabit (Doğru Akım - DC) mi yoksa periyodik olarak değişen (Alternatif Akım - AC) mi olduğu. AC sistemlerde ayrıca frekans (saniyedeki değişim sayısı) da önemli bir parametredir.

Temas Sistemi: Elektriğin hareket eden trene nasıl ulaştırıldığı. Bu genellikle havai hatlar (katener sistemleri), üçüncü ray, dördüncü ray veya yer seviyesinden güç beslemesi şeklinde olabilir.

Bir elektrifikasyon sisteminin seçimi, enerji tedarikinin maliyeti, bakım giderleri ve ilk yatırım maliyetlerinin, yük ve yolcu taşımacılığından elde edilen gelire kıyasla ekonomik olup olmamasına dayanır. Şehir içi ve şehirlerarası bölgeler için farklı sistemler kullanılabilir.

**Maddenin ana başlıkları:** Tarihçe · Sınıflandırılması · Doğru akım · Alternatif akım · Karşılaştırma

**Komşu kavramlar:**

- [Elektrik](https://tr.wikipedia.org/wiki/Elektrik) — Elektrik, elektrik yüküne sahip maddenin varlığı ve hareketiyle ilişkili fiziksel olaylar bütünüdür.
- [Lokomotif](https://tr.wikipedia.org/wiki/Lokomotif) — Lokomotif, raylar üstünde bir vagon dizisini çekmede kullanılan buharla ya da bir motorla çalışan makinedir.
- [Üçüncü ray](https://tr.wikipedia.org/wiki/%C3%9C%C3%A7%C3%BCnc%C3%BC_ray) — Üçüncü ray, bir demiryolu hattının rayları arasında veya yanına yerleştirilen yarı-sürekli bir katı iletken vasıtasıyla raylı taşıtlara elektrik enerjisi sağlayan bir raydır.
- [Elektrik iletim hattı](https://tr.wikipedia.org/wiki/Elektrik_iletim_hatt%C4%B1) — Elektrik iletim hattı (kısaca EİH), elektrik santralinde kontrollü ve planlı olarak elde edilmiş elektrik enerjisinin, santrallerden dağıtım hatlarına iletilmesini sağlayan hatlardır.
- [Hidroelektrik](https://tr.wikipedia.org/wiki/Hidroelektrik) — Hidroelektrik, hidrolik güç'den (su gücü) üretilen elektriktir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Demiryolu_elektrifikasyon_sistemi) · CC BY-SA 4.0 — Görsel: Bras Cyril, · CC BY-SA 2.0 fr · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Catenaire_25_kv_Caen_Paris.JPG)*

---

## 3. Pantograf

![Pantograf](../../assets/lessons/pantograph_transport.webp)

Pantograf, bir elektrikli tren, tramvay veya troleybüs çatısına monte edilen, üst katener telle temas yoluyla elektrik enerjisi toplamak için kullanılan bir cihazdır. Genellikle tek bir tel kullanılır ve geri dönüş akımı parça boyunca akmaktadır.

**Komşu kavramlar:**

- [Tren](https://tr.wikipedia.org/wiki/Tren) — Tren, raylar üzerinde bir ya da birkaç lokomotif tarafından çekilen veya itilen vagonlardan oluşan ulaşım aracı.
- [Tramvay](https://tr.wikipedia.org/wiki/Tramvay) — Tramvay, genel olarak yerleşim yerleri içerisinde insan taşımacılığında kullanılan, kara yolunda tekerlekleri raylar üzerinde hareket eden toplu ulaşım aracıdır.
- [Troleybüs](https://tr.wikipedia.org/wiki/Troleyb%C3%BCs) — Troleybüs, gücünü genellikle yol boyunca asılı olan bir elektrik hattındaki iki kablodan alan elektrikli otobüs.
- [Katener](https://tr.wikipedia.org/wiki/Katener) — Katener, elektrikli demiryolu, metro ve tramvay araçlarına elektrik enerjisinin hareket hâlindeyken aktarılmasını sağlayan havai temas hattı sistemidir.
- [Elektrik enerjisi](https://tr.wikipedia.org/wiki/Elektrik_enerjisi) — Elektrik enerjisi, elektriksel potansiyel enerjiden yeniden türetilen enerjidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Pantograf_%28ula%C5%9F%C4%B1m%29) · CC BY-SA 4.0 — Görsel: Audrius Meskauskas (Audriusa) · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Schynige_Platte_diamond_pantograph.jpg)*

---

## 4. Demiryolu sinyalizasyonu

![Demiryolu sinyalizasyonu](../../assets/lessons/railway_signal.webp)

Demiryolu sinyalizasyonu, demiryolu hattının yanında, makinistlere ilerideki hattın durumuyla ilgili bilgi vermek amacıyla kurulan mekanik veya elektrikli cihazlardan oluşan sistemdir. Genellikle, makiniste trenin güvenli bir şekilde ilerleyebileceği hızı veya makiniste durmasını bildirebilir.

**Komşu kavramlar:**

- [Demiryolu hattı](https://tr.wikipedia.org/wiki/Demiryolu_hatt%C4%B1) — Demiryolu hattı, raylar, bağlantı elemanları, traversler ve balast ile alttaki alt kattan oluşan bir yapıdır.
- [Tren](https://tr.wikipedia.org/wiki/Tren) — Tren, raylar üzerinde bir ya da birkaç lokomotif tarafından çekilen veya itilen vagonlardan oluşan ulaşım aracı.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Demiryolu_sinyalizasyonu) · CC BY-SA 4.0 — Görsel: Schermuuser · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:BhfEpfenhofen_Ausfahrsignale_Talaufwaerts_II.JPG)*

---

## 📝 Çalışma Soruları

1. **Katener** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Katener** maddesinin «Yapısı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Katener** ile **Metro** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Demiryolu elektrifikasyon sistemi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Demiryolu elektrifikasyon sistemi** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Demiryolu elektrifikasyon sistemi** ile **Elektrik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Pantograf** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Pantograf** ile **Tren** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Demiryolu sinyalizasyonu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Demiryolu sinyalizasyonu** ile **Demiryolu hattı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Katener**, **Demiryolu elektrifikasyon sistemi**, **Pantograf**, **Demiryolu sinyalizasyonu** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Raylı Sistemler Elektrik Elektronik Teknolojisi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Raylı Sistemler Elektrik Elektronik Teknolojisi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Raylı Sistemler Elektrik Elektronik Teknolojisi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Raylı Sistemler Elektrik Elektronik Teknolojisi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Raylı Sistemler Elektrik Elektronik Teknolojisi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Raylı Sistemler Elektrik Elektronik Teknolojisi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Raylı Sistemler Elektrik Elektronik Teknolojisi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
