[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Kontrol ve Otomasyon Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Kontrol teorisi** | Control theory | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **PLC** | Programmable logic controller | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 19.737 |
| 3 | **Endüstriyel robot** | Industrial robot | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 23.703 |
| 4 | **PID** | PID controller | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 108.368 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Kontrol ve Otomasyon Mühendisliği"])
    B --> K1["Kontrol teorisi"]
    K1 -.-> K1_1("Dinamik sistem")
    K1 -.-> K1_2("Matematik")
    B --> K2["PLC"]
    K2 -.-> K2_1("İngilizce")
    B --> K3["Endüstriyel robot"]
    K3 -.-> K3_1("Robot")
    K3 -.-> K3_2("Malzeme elleçleme")
    B --> K4["PID"]
    K4 -.-> K4_1("İngilizce")
    K4 -.-> K4_2("Geri besleme")
```

---

## 1. Kontrol teorisi

![Kontrol teorisi](../../assets/lessons/control_theory.webp)

Kontrol teorisi, kontrol sistemleri mühendisliğinde mühendislik süreçlerinde ve makinelerde sürekli çalışan dinamik sistemlerin kontrolü ile ilgilenen bir matematik alt alanıdır. Amaç, gecikme veya aşma olmadan bir kontrol eylemini kullanarak bu tür sistemleri kontrol etmek ve kontrol stabilitesini sağlamak için bir kontrol modeli geliştirmektir.

**Komşu kavramlar:**

- [Dinamik sistem](https://tr.wikipedia.org/wiki/Dinamik_sistem) — Dinamik sistem, geometrik uzay katmanındaki bir noktanın zamana bağlı durumunu tarif eder.
- [Matematik](https://tr.wikipedia.org/wiki/Matematik) — Matematik (Yunanca μάθημα máthēma, "bilgi, çalışma, öğrenme"); sayılar, felsefe, uzay ve fizik gibi konularla ilgilenir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kontrol_teorisi) · CC BY-SA 4.0 — Görsel: Dougsim · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Industrial_control_loop.jpg)*

---

## 2. PLC

![PLC](../../assets/lessons/programmable_logic_controller.webp)

PLC (Programlanabilir Mantıksal Denetleyici, İngilizce: programmable logic controller) fabrikalardaki imalat hatları veya makinelerin kontrolü gibi işleçlerin denetiminde kullanılan özel bilgisayar. İlk PLC 1968 yılında şimdiki adı Modicon olan Associates firması tarafından üretilmiştir.

Genel kullanımlı bilgisayarların aksine PLC birçok girişi ve çıkışı olacak şekilde düzenlenir ve elektriksel gürültülere, sıcaklık farklarına, mekanik darbe ve titreşimlere karşı daha dayanıklı tasarlanırlar. PLC'lere denetleyeceği sistemin işleyişine uygun programlar yüklenir. PLC programları, giriş bilgilerini milisaniyeler mertebesinde hızla tarayarak buna uygun çıkış bilgilerini gerçek zamanlıya yakın, cevap verecek şekilde çalışırlar.

### 🔎 Giriş

İçinde bir mikroişlemcisi olup karmaşık sistemlerin programlanmasında kullanılabilir. PC'lerden en temel farkı sinyal girişlerinin ve çıkışlarının (İng: Input/Output) çalışma ve işlenme şeklinde ortaya çıkmaktadır. PLC'ler ilk olarak karmaşık röle sistemlerinin yükünü hafifletmek için çıkarılmış basit mantıksal (lojik) işlemleri yapan cihazlardı. Daha az yer kaplar ve ekonomiktir

### 🔎 Özellikleri

Günümüzde diğer programlanabilir bilgisayarlarla arasındaki farklılıklar giderek azalmaktadır. PLC bir bakıma monitörü ve klavyesi bulunmayan bir bilgisayar gibidir. Bir diğer fark ise işletilecek verilerin gerçek ortamdan gelmesi ve sonuçların yine gerçek ortama analog veya sayısal (dijital) olarak gönderilmesidir.

Mikroişlemcilerin maliyeti daha düşük olmasına rağmen, PLC'lerin tercih edilmelerinin sebebi; elektronik tasarım için harcanacak zamanı en aza indirmesidir. Aynı zamanda endüstriyel ortamların sahip olduğu zor koşullardan (manyetik alan, büyük sıcaklık farkları, toz vb.) etkilenmeden çalışabilen hazır çözümler olmalarıdır.

**Maddenin ana başlıkları:** Giriş · Özellikleri · Programlama Yazılımı · Gelecek

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/PLC) · CC BY-SA 4.0 — Görsel: Pierre75000 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Automate_industriel_WAGO_pour_un_syst%C3%A8me_de_monitoring_en_industrie_pharmaceutique.jpg)*

---

## 3. Endüstriyel robot

![Endüstriyel robot](../../assets/lessons/industrial_robot.webp)

Endüstriyel robot, ISO 8373 standardına göre üretim için kullanılan robot sistemidir. Endüstriyel robotlar otomatiktir, programlanabilir ve üç veya daha fazla eksende hareket edebilir.

Kaynak, boyama, montaj, demontaj, baskılı devre kartları alma ve yerleştirme, paketleme ve etiketleme, paletleme, ürün kalite kontrol ve testi robotların tipik uygulamalarıdır. Bunların hepsi hızlı ve hassas şekilde yapılır. Malzeme elleçlemeye de yardımcı olabilirler.

Uluslararası Robotik Federasyonu'na (IFR) göre 2022 yılında dünyada tahmini 3.903.633 adet endüstriyel robot faaliyetteydi.

Eklemli robotlar en yaygın endüstriyel robotlardır. Birkaç serbestlik dereceli eklemleri, eklemli kollara büyük bir hareket aralığı sağlar.

Otonom robot, insan kumandasına başvurmadan hareket eden robottur. İlk otonom robot ortamları, 1940'ların sonlarında W. Grey Walter tarafından yapılan Elmer ve Elsie olarak bilinir. Tarihte biyolojik beyinlerin yaptığı gibi "düşünmek" üzere programlanmış ve özgür iradeli olmaları amaçlanan ilk robotlardı. Elmer ve Elsie, şekilleri ve hareket etme biçimleri nedeniyle sıklıkla kaplumbağa olarak etiketlendi. Işık uyarısına tepki hareketi olan fototaksi yetenekleri vardı.

Kartezyen robotlar, doğrusal, gantry robotlar ve x-y-z robotlar olarak da adlandırılır. Takım hareketi için üç prizmatik eklemi ve boşlukta yöneltilmesi için üç döner eklemi vardır.

Kartezyen robotun efektör organını her yöne hareket ettirebilmesi ve yönlendirebilmesi için 6 eksene (veya serbestlik derecesine) ihtiyacı vardır. 2 boyutlu ortamda, ikisi yer değiştirme ve birisi de yöneltme için olmak üzere üç eksen yeterlidir.

### 🔎 Türler ve özellikler

Eklemli robotlar en yaygın endüstriyel robotlardır. Birkaç serbestlik dereceli eklemleri, eklemli kollara büyük bir hareket aralığı sağlar.

Otonom robot, insan kumandasına başvurmadan hareket eden robottur. İlk otonom robot ortamları, 1940'ların sonlarında W. Grey Walter tarafından yapılan Elmer ve Elsie olarak bilinir. Tarihte biyolojik beyinlerin yaptığı gibi "düşünmek" üzere programlanmış ve özgür iradeli olmaları amaçlanan ilk robotlardı. Elmer ve Elsie, şekilleri ve hareket etme biçimleri nedeniyle sıklıkla kaplumbağa olarak etiketlendi. Işık uyarısına tepki hareketi olan fototaksi yetenekleri vardı.

Kartezyen robotlar, doğrusal, gantry robotlar ve x-y-z robotlar olarak da adlandırılır. Takım hareketi için üç prizmatik eklemi ve boşlukta yöneltilmesi için üç döner eklemi vardır.

### 🔎 Daha az hareket yetenekli paralel manipülatörler ve eş zamanlı hareket

Tam paralel bir manipülatör, tam 3T3R hareketliliği için 3 öteleme 3T ve 3 dönme 3R koordinatı tarafından belirlenen 6 serbestlik derecesine (DoF) kadar bir nesneyi hareket ettirebilir. Ancak, bir manipülasyon görevi 6 DoF'den az gerektirdiğinde, 6 DoF'den az olan daha az hareketlilik dereceli manipülatörlerin kullanımı daha basit mimari, daha kolay kontrol, daha hızlı hareket ve daha az maliyet açısından avantajlar sağlayabilir. Örneğin, 3 DoF Delta robotunun daha az 3T hareketliliği vardır ve hızlı alma ve yerleştirme öteleme konumlandırma uygulamaları için çok başarılı olduğu kanıtlanmıştır. Daha az hareketlilik dereceli manipülatörlerin çalışma alanı 'hareket' ve 'kısıtlama' alt uzaylarına ayrıştırılabilir. Örneğin, 3 konum koordinatı 3 DoF Delta robotunun hareket alt uzayını oluşturur ve 3 yönelim koordinatı kısıtlama alt uzayındadır.

**Maddenin ana başlıkları:** Türler ve özellikler · Daha az hareket yetenekli paralel manipülatörler ve eş zamanlı hareket

**Komşu kavramlar:**

- [Robot](https://tr.wikipedia.org/wiki/Robot) — Robot, otonom veya önceden programlanmış görevleri yerine getirebilen elektro-mekanik bir makinedir.
- [Malzeme elleçleme](https://tr.wikipedia.org/wiki/Malzeme_elle%C3%A7leme) — Malzeme elleçleme, (İngilizce Material Handling), doğru malzemeyi, doğru yere, doğru miktarda, doğru koşullarda, doğru sıklıkla, doğru yönlendirerek, doğru zamanda doğru yöntem kullanımı ile doğru maliyette sağlayan…
- [Robotik](https://tr.wikipedia.org/wiki/Robotik) — Robotik, robotların tasarımı, yapımı, işletimi ve kullanımına ilişkin disiplinler arası bir çalışma ve uygulamadır.
- [Ambalaj](https://tr.wikipedia.org/wiki/Ambalaj) — Ambalaj, ürünlerin, tüketiciye ulaştırılması aşamasında, taşınması, korunması, saklanması ve satışa sunulması için kullanılan herhangi bir malzemeden yapılmış ürünlerdir.
- [Baskılı devre kartı](https://tr.wikipedia.org/wiki/Bask%C4%B1l%C4%B1_devre_kart%C4%B1) — Baskılı devre kartı (kısaca BDK, İngilizce kısaltması PCB), elektronik devre elemanlarını monte etmek için yüzeyinde iletken (örneğin bakır) yollar ve adalar, yüzeyler arasında ise içi lehim kaplı delikler içeren…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/End%C3%BCstriyel_robot) · CC BY-SA 4.0 — Görsel: Phasmatisnox · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:FANUC_6-axis_welding_robots.jpg)*

---

## 4. PID

![PID](../../assets/lessons/pid_controller.webp)

PID (İngilizce: Proportional Integral Derivative) oransal-integral-türevsel denetleyici kontrol döngüsü yöntemi, endüstriyel kontrol sistemlerinde yaygın olarak kullanılan bir geri besleme denetleyicisi yöntemidir. Bir PID denetleyici sürekli olarak bir hata değerini, yani amaçlanan sistem durumu ile mevcut sistem durumu arasındaki farkı hesaplar. Denetleyici süreç kontrol girdisini ayarlayarak hatayı en aza indirmeye çalışır.

Geçmişte istatistik değerleri olmayan bir sürecin ve bilginin olmadığı durumlarda, PID denetleyici algoritması tarihsel olarak en iyi denetleyici olarak kabul edilmiştir. PID kontrol algoritması üç parametre ile, özel proseslerin gereksinimleri için kontrol eylemi sağlayabilir. Denetleyicinin tepkisi hatanın denetlenerek yanıtlanması olarak tarif edilebilir.

Bazı uygulamalarda, uygun bir sistem kontrolü sağlamak için sadece bir veya iki işlem kullanmak gerekebilir. Bu, diğer parametrelere sıfır değeri vererek elde edilebilir. Bu durumda PID, ilgili denetim eylemlerinin yokluğuna göre PI, PD, P veya I olarak tanımlanir. Türevsel eylem, ölçüm gürültüsüne maruz kaldığından PI kontrolörleri daha yaygındır. Bir Integral öğesinin olmaması kontrol hareketi nedeniyle sistemin istenilen değere ulaşmasını engelleyebilir.

### 🔎 Temel işlevi

PID algoritması hata değerini azaltmak için üç ayrı sabit parametreyi kontrol eder, bu sebeple bazen üç aşamalı kontrol olarak adlandırılır: oransal, P ile gösterilir; integral, I ile gösterilir; türevsel, D ile gösterilir. Sezgisel olarak, bu değerler mevcut değişim göz önüne alınarak şu şekilde yorumlanabilir; P mevcut hataya bağlıdır, I geçmiş hataların toplamı ve D gelecekteki hataların bir tahminidir. Sistem, bu üç eylemin ağırlıklı toplamı yoluyla kontrol edilerek istenen duruma getirilir. Örnek olarak, bir kontrol vanasının pozisyonu ya da bir ısıtma elemanının çıkış gücü kontrol edilerek istenilen akış veya sıcaklık seviyesi en düşük hata ile elde edilmeye çalışılır.

Yandaki blok şeması bu parametrelerin nasıl hesaplandığını ve uygulandığını göstermektedir. Şemada görüldüğü gibi PID denetleyici sürekli olarak bir e(t) hata değerini hesaplamaktadır.

**Maddenin ana başlıkları:** Temel işlevi

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Geri besleme](https://tr.wikipedia.org/wiki/Geri_besleme) — Geri bildirim, geri dönüş veya geri besleme, bir sürecin basamaklarındaki bir değişimin önceki bir basamağa etki etmesi ve neden-sonuç ilişkisi içerisinde bir döngü oluşturması olayına denir.
- [Parametre](https://tr.wikipedia.org/wiki/Parametre) — Parametre (Eski Yunancadan παρά para: "yanında", "karşın"; ve μέτρον, metron: "ölçmek") belirli bir sistemi tanımlamak veya sınıflandırmak için yardımcı olabilecek herhangi bir özellik (bir etkinlik, proje, nesne,…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/PID) · CC BY-SA 4.0 — Görsel: K043434 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:DTK4848V01.jpg)*

---

## 📝 Çalışma Soruları

1. **Kontrol teorisi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Kontrol teorisi** ile **Dinamik sistem** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **PLC** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **PLC** maddesinin «Giriş» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **PLC** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Endüstriyel robot** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Endüstriyel robot** maddesinin «Türler ve özellikler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Endüstriyel robot** ile **Robot** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **PID** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **PID** maddesinin «Temel işlevi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **PID** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Kontrol teorisi**, **PLC**, **Endüstriyel robot**, **PID** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Kontrol ve Otomasyon Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Kontrol ve Otomasyon Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Kontrol ve Otomasyon Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Kontrol ve Otomasyon Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Otonom Sürü Robotiği, Dağıtık Konsensüs ve Gerçek Zamanlı SLAM Navigasyonu](04_Arastirma_ve_Bitirme/arastirma_otonom_suru_robotigi_ve_slam_navigasyonu.md)
- [Lisansüstü ve Akademik Kariyer — Kontrol ve Otomasyon Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Kontrol ve Otomasyon Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
