[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Modelleme ve Simülasyon — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Bilgisayar simülasyonu** | Computer simulation | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 254.623 |
| 2 | **Hesaplamalı akışkanlar dinamiği** | Computational fluid dynamics | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 254.679 |
| 3 | **Uçuş simülatörü** | Flight simulator | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 20.528 |
| 4 | **Ajan tabanlı modelleme** | Agent-based model | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 5.848 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Modelleme ve Simülasyon"])
    B --> K1["Bilgisayar simülasyonu"]
    K1 -.-> K1_1("Bilgisayar")
    K1 -.-> K1_2("Fizik")
    B --> K2["Hesaplamalı akışkanlar dinamiği"]
    K2 -.-> K2_1("Akışkan")
    K2 -.-> K2_2("Nümerik analiz")
    B --> K3["Uçuş simülatörü"]
    K3 -.-> K3_1("Uçuş")
    K3 -.-> K3_2("Hava yoğunluğu")
    B --> K4["Ajan tabanlı modelleme"]
    K4 -.-> K4_1("Sistem")
    K4 -.-> K4_2("Özerk")
```

---

## 1. Bilgisayar simülasyonu

![Bilgisayar simülasyonu](../../assets/lessons/computer_simulation.webp)

Bilgisayar simülasyonu bir bilgisayar tarafından Matematiksel modelleme yöntemi ile, gerçek veya fiziksel dünyanın tahmini için modellenmesidir. Bilgisayar simülasyonları seçilmiş olan matematiksel modellerin güvenilirliklerini kontrol edebilmeleri sayesinde, birçok doğal sistemin fizik (sayısal fizik), astrofizik, iklim bilimi, kimya, biyoloji and üretim, aynı zamanda insan kaynaklı sistemlerinekonomi, psikoloji, sosyal bilimler, sağlık hizmetleri ve mühendislik, matematiksel modellemesinde faydalı bir araç olmuştur. Bir sistemin simülasyonu, o sistemin modelinin çalışmasını temsil eder. Keşif için, yeni teknoloji lere yeni bakış açısı getirmek için ve karmaşık sistemlerin performansını tahmin etmek, analitik çözüm

**Komşu kavramlar:**

- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Fizik](https://tr.wikipedia.org/wiki/Fizik) — Fizik; maddeyi, maddenin uzayzaman içinde hareketini, enerji ve kuvvetleri inceleyen doğa bilimi.
- [Astrofizik](https://tr.wikipedia.org/wiki/Astrofizik) — Astrofizik, gök fiziği ya da yıldız fiziği, gök cisimlerinin, uzaydaki konumu ile devinimlerindense yapılarını saptamak adına fizik ve kimya ilkelerini kullanan gökbilim dalı.
- [Kimya](https://tr.wikipedia.org/wiki/Kimya) — Kimya, maddelerin yapısını, özelliklerini, birleşimlerini, etkileşimlerini, tepkimelerini araştıran ve uygulayan bilim dalıdır.
- [Biyoloji](https://tr.wikipedia.org/wiki/Biyoloji) — Biyoloji ya da dirim bilimi, yaşamın bilimsel olarak incelenmesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bilgisayar_sim%C3%BClasyonu) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:FAE_visualization.jpg)*

---

## 2. Hesaplamalı akışkanlar dinamiği

![Hesaplamalı akışkanlar dinamiği](../../assets/lessons/computational_fluid_dynamics.webp)

Hesaplamalı akışkanlar dinamiği (HAD), nümerik analiz ve veri yapıları kullanarak akışkan akışı problemlerini analiz eden ve çözmeye çalışan akışkanlar mekaniğinin bir dalıdır. Akışkanın akışını ve sınır değerlerince tanımlanmış yüzey ile olan etkileşimlerini hesaplamak için bilgisayarları kullanılır.

HAD; aerodinamik, hava tahmini, havacılık ve uzay mühendisliği, doğal bilimler, çevre mühendisliği, endüstriyel sistem tasarımı ve analizi, ısı transferi, yanma analizi gibi birçok alanda kullanılmaktadır.

Hemen hemen tüm HAD problemlerinin temel dayanağı Navier-Stokes denklemleridir(Bu denklemler tek fazlı -gaz ya da sıvı ikisi birden değil- akışkan akışlarını açıklar). Navier-Stokes denklemlerinden viskozite sonucu oluşan terimlerin çıkartılması ile Euler denklemleri elde edilir. Bazı farklı terimlerin de çıkartılması sonucu tam potansiyel denklemleri elde edilir. Son olarak sesten yavaş ve hızlı akışlarındaki(transonik veya hipersonik olmayan) küçük pertübasyonlar lineerleştirilip doğrusallaşmış potansiyel denklemlerine ulaşılır.

Tarihsel olarak, yöntemler ilk olarak doğrusallaşmış potansiyel denklemlerini çözmek için geliştirilmiştir. Modern HAD'a benzeyen(Sonlu fark kullanılıp fiziksel bölgenin hücrelere ayırılması) en eski hesaplamalar Lewis Fry Richardson tarafından yapılmıştır. Tahminler fazlasıyla tutarsız olsa da verilere Richardson'un kitabı Weather Prediction by Numerical Process 'da yer verilmiştir.

Gelişen teknoloji ile bilgisayarların artan hesap güçleri üç boyutlu yöntemlere önayak oldu. Navier-Stokes denklemlerini kullanarak akışkanları modellemeye çalışan ilk çalışmanın Los Alamos Ulusal Laboratuvarı tarafından yapıldığı düşünülmektedir.

### 🔎 Arka plan ve Tarihçe

Hemen hemen tüm HAD problemlerinin temel dayanağı Navier-Stokes denklemleridir(Bu denklemler tek fazlı -gaz ya da sıvı ikisi birden değil- akışkan akışlarını açıklar). Navier-Stokes denklemlerinden viskozite sonucu oluşan terimlerin çıkartılması ile Euler denklemleri elde edilir. Bazı farklı terimlerin de çıkartılması sonucu tam potansiyel denklemleri elde edilir. Son olarak sesten yavaş ve hızlı akışlarındaki(transonik veya hipersonik olmayan) küçük pertübasyonlar lineerleştirilip doğrusallaşmış potansiyel denklemlerine ulaşılır.

Tarihsel olarak, yöntemler ilk olarak doğrusallaşmış potansiyel denklemlerini çözmek için geliştirilmiştir. Modern HAD'a benzeyen(Sonlu fark kullanılıp fiziksel bölgenin hücrelere ayırılması) en eski hesaplamalar Lewis Fry Richardson tarafından yapılmıştır.

### 🔎 Metodoloji

Problemin geometrisi ve fiziksel sınır değerleri bilgisayar destekli tasarım(CAD) kullanarak tanımlanabilir. Sonrasında veri temizlenip akışkan hacmi elde edilir.

Akışkan tarafından kaplanan hacim hücrelere bölünür ve ızgara(Mesh) oluşturulur.

Fiziksel model tanımlanır mesela: akışkan hareket yasaları + radyasyon + tür korunumu.

Simülasyon başlatılır ve denklemler tekrarlı bir şekilde çözülür.

Son olarak analiz için sonuçlar görselleştirlir.

**Maddenin ana başlıkları:** Arka plan ve Tarihçe · Metodoloji

**Komşu kavramlar:**

- [Akışkan](https://tr.wikipedia.org/wiki/Ak%C4%B1%C5%9Fkan) — Akışkan, sıvıları, gazları, plazmaları ve bazı durumlarda plastik katıları (eriyik) kapsayan, maddenin hallerinin bir altkümesidir.
- [Nümerik analiz](https://tr.wikipedia.org/wiki/N%C3%BCmerik_analiz) — Sayısal analiz, diğer adıyla numerik analiz veya sayısal çözümleme, matematiksel analiz problemlerinin yaklaşık çözümlerinde kullanılan algoritmaları inceler.
- [Veri yapıları](https://tr.wikipedia.org/wiki/Veri_yap%C4%B1lar%C4%B1) — Veri yapısı, bilgisayar ortamında verilerin etkin olarak saklanması ve işlenmesi için kullanılan yapı.
- [Akışkanlar mekaniği](https://tr.wikipedia.org/wiki/Ak%C4%B1%C5%9Fkanlar_mekani%C4%9Fi) — Akışkanlar mekaniği, akışkanların (sıvılar, gazlar ve plazmalar) davranışlarını ve onlara etkiyen kuvvetleri inceleyen fizik dalı.
- [Aerodinamik](https://tr.wikipedia.org/wiki/Aerodinamik) — Aerodinamik, hareket eden katı kütlelerin havayla etkileşimlerini inceleyen bilim dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Hesaplamal%C4%B1_ak%C4%B1%C5%9Fkanlar_dinami%C4%9Fi) · CC BY-SA 4.0 — Görsel: Lawrence Livermore National Laboratory · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Rayleigh-Taylor_instability.jpg)*

---

## 3. Uçuş simülatörü

![Uçuş simülatörü](../../assets/lessons/flight_simulator.webp)

Uçuş simülatörü, pilot eğitimi, tasarımı veya diğer amaçlar için uçak uçuşunu ve uçtuğu ortamı yapay olarak yeniden yaratan bir simülatördür. Uçağın nasıl uçtuğunu, uçuş kontrolleri uygulamalarına nasıl tepki verdiklerini, diğer uçak sistemlerinin etkilerini ve hava aracının hava yoğunluğu, türbülans, rüzgar makası, bulut, yağış vb. dış faktörlere nasıl tepki verdiğini gösterir. Uçuş simülasyonu, uçuş eğitimi, uçağın kendisinin tasarımı ve geliştirilmesi, uçak karakteristikleri ve kontrol elleçleme nitelikleri üzerine araştırmalar da dahil olmak üzere çeşitli nedenlerle kullanılır.

**Maddenin ana başlıkları:** Bibliyografi

**Komşu kavramlar:**

- [Uçuş](https://tr.wikipedia.org/wiki/U%C3%A7u%C5%9F) — Uçma; bir canlının veya hava aracının yeryüzüne temas etmeden, atmosferde ya da uzayda mesafe katetmesi.
- [Hava yoğunluğu](https://tr.wikipedia.org/wiki/Hava_yo%C4%9Funlu%C4%9Fu) — Havanın yoğunluğu, atmosferdeki birim hacimdeki havanın kütlesi.
- [Türbülans](https://tr.wikipedia.org/wiki/T%C3%BCrb%C3%BClans) — Türbülans veya Çalkantı (Latince turbare - dönmek, şaşmak) bir akışkanın hareket hâlindeki düzensizliğidir.
- [Simülasyon](https://tr.wikipedia.org/wiki/Sim%C3%BClasyon) — Simülasyon veya benzetim, teknik olmayan anlamda bir şeyin benzeri veya sahtesi anlamında kullanılır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/U%C3%A7u%C5%9F_sim%C3%BClat%C3%B6r%C3%BC) · CC BY-SA 4.0 — Görsel: U.S. Navy photo by Photographer's Mates Airman Chris Howell. · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:980310-N-7355H-003_Simulator_Training.jpg)*

---

## 4. Ajan tabanlı modelleme

![Ajan tabanlı modelleme](../../assets/lessons/agent_based_model.webp)

Bir ajan tabanlı modelleme (Agent-based model, ABM), sistem üzerindeki etkilerini bir bütün olarak değerlendirmek amacıyla özerk temsilcilerin (kuruluşlar veya gruplar gibi bireysel veya toplu varlıklar) eylemlerini ve etkileşimlerini taklit etmek için bir hesaplama modelleri sınıfından biridir. Oyun teorisi, kompleks sistemler, ortaya çıkma, hesaplama sosyolojisi, çok etmenli sistemler ve evrimsel programlama unsurlarını birleştirir. Monte Carlo yöntemleri rassallığı tanıtmak için kullanılır. Özellikle ekoloji içerisinde, ABM'lere bireysel tabanlı modeller (IBM) adı da verilir ve IBM'lerdeki bireyler ABM'ler içindeki tamamen özerk ajanlardan daha basit olabilir. Bireysel tabanlı modeller, ajan tabanlı modeller ve çok ajanlı sistemler hakkındaki son literatürün gözden geçirilmesi, ABM'lerin biyoloji, ekoloji ve sosyal bilim de dahil olmak üzere bilgisayarla ilgisiz bilimsel alanlarda kullanıldığını göstermektedir. Ajan tabanlı modelleme, çok etmenli sistemler veya çoklu etmen simülasyonu kavramından farklıdır; ABM' nin amacı, genellikle doğal sistemlerde basit kurallara uyan temsilcilerin ortak davranışlarına açıklayıcı bir bakış açısı bulmaktır.

Ajan tabanlı modeller, karmaşık olayların görünümünü yeniden yaratma ve tahmin etme girişiminde birden çok aracının eş zamanlı işlemlerini ve etkileşimlerini taklit eden bir tür mikroselüt modelidir. Süreç, alt (mikro) seviyelerden daha yüksek (makro) seviyeye doğru ortaya çıkmaktadır. Bu nedenle, önemli bir düşünce, basit davranış kurallarının karmaşık davranışlar üretmesidir. K.I.S.S olarak bilinen bu ilke. ("Basit, aptalca tutun"), modelleme topluluğunda kapsamlı bir şekilde benimsenmiştir.

### 🔎 Tarihsel Gelişimi

Ajan tabanlı modelleme fikri, ilk olarak 1940'ların sonunda oldukça basit bir kavram olarak geliştirildi. Hesaplaması yoğun prosedürler gerektirdiğinden 1990'lı yıllara kadar yaygınlaşmadı. Ajan tabanlı modelin geçmişi, yeniden üretilebilen teorik bir makina olan Von Neumann makinesine kadar izlenebilir. Von Neumann'ın önerdiği cihaz, kendisinin bir kopyasını modifiye etmek için tam ayrıntılı talimatları izleyecekti. Konsept daha sonra bir matematikçi olan von Neumann'ın arkadaşı Stanislaw Ulam tarafından geliştirildi; Ulam, makinenin bir ızgarada bir hücre kümesi olarak kâğıt üzerine kurulmasını önerdi. Bu fikir, daha sonra hücresel otomata denilen cihazların ilkini oluşturan von Neumann'ı merak etti. Bir diğer ilerleme matematikçi John Conway tarafından tanıtıldı. Ünlü Hayat Oyunu'nu kurdu.

### 🔎 Teori

Çoğu hesaplamalı modelleme araştırması dengedeki veya dengeler arası hareket eden sistemleri açıklar. Bununla birlikte, ajan tabanlı modelleme, basit kuralları kullanarak, farklı türde karmaşık ve ilginç davranışa neden olabilir. Ajan tabanlı modellerin merkezinde yer alan üç fikir, nesneler, ortaya çıkış ve karmaşıklık olarak ajanlardır. Ajan tabanlı modeller, dinamik olarak etkileşim kuran kural tabanlı ajanlardan oluşur. Etkileşim içinde oldukları sistemler gerçek dünyaya benzer karmaşıklık yaratabilir. Tipik olarak ajanlar uzayda ve zamanda bulunurlar ve ağlara veya kafes benzeri mahallelerde bulunurlar. Ajanlarının yerleri ve tepki verici davranışları, bilgisayar programlarında algoritma biçiminde kodlanmıştır. Bazı durumlarda, her zaman olmasa da, ajanlar akıllı ve maksatlı olarak düşünülebilir.

**Maddenin ana başlıkları:** Tarihsel Gelişimi · Teori · Uygulamaları

**Komşu kavramlar:**

- [Sistem](https://tr.wikipedia.org/wiki/Sistem) — Dizge ya da sistem, birbiriyle etkileşen veya ilişkili olan, bir bütün oluşturan cisim veya varlıkların bileşkesidir.
- [Özerk](https://tr.wikipedia.org/wiki/%C3%96zerk) — Özerklik ya da otonomi, başka bir kişi ya da durumdan bağımsız karar verme, kendi kendini yönetebilme yetisi.
- [Oyun teorisi](https://tr.wikipedia.org/wiki/Oyun_teorisi) — Oyun teorisi veya Oyun kuramı, istatistik, sosyal bilimler (en fazla ekonomide olmak üzere), biyoloji, mühendislik, siyasi bilimler, bilgisayar bilimleri (temel olarak yapay zekâ çalışmaları üzerinde) kullanılan meşhur…
- [Monte Carlo](https://tr.wikipedia.org/wiki/Monte_Carlo) — Monte Carlo, Monako'nun kumarhaneleriyle bilinen zengin bir semt-şehridir.
- [Olay](https://tr.wikipedia.org/wiki/Olay) — Olasılık kuramında olay, kendisine bir olasılık değeri atanan sonuç kümesine verilen addır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ajan_tabanl%C4%B1_modelleme) · CC BY-SA 4.0 — Görsel: Vassia Atanassova - Spiritia · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Model-based-reflex-intelligent-agent-bg.png)*

---

## 📝 Çalışma Soruları

1. **Bilgisayar simülasyonu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Bilgisayar simülasyonu** ile **Bilgisayar** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Hesaplamalı akışkanlar dinamiği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Hesaplamalı akışkanlar dinamiği** maddesinin «Arka plan ve Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Hesaplamalı akışkanlar dinamiği** ile **Akışkan** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Uçuş simülatörü** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Uçuş simülatörü** maddesinin «Bibliyografi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Uçuş simülatörü** ile **Uçuş** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Ajan tabanlı modelleme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Ajan tabanlı modelleme** maddesinin «Tarihsel Gelişimi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Ajan tabanlı modelleme** ile **Sistem** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Bilgisayar simülasyonu**, **Hesaplamalı akışkanlar dinamiği**, **Uçuş simülatörü**, **Ajan tabanlı modelleme** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Modelleme ve Simülasyon Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Modelleme ve Simülasyon: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Modelleme ve Simülasyon: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Modelleme ve Simülasyon: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Modelleme ve Simülasyon: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Modelleme ve Simülasyon: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Modelleme ve Simülasyon: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
