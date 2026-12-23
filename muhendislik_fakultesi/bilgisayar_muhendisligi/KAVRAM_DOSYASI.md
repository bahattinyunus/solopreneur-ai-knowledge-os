[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Bilgisayar Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Bilgisayar mühendisliği** | Computer engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 127.002 |
| 2 | **Mikroişlemci** | Microprocessor | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 39.624 |
| 3 | **Anakart** | Motherboard | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 1.755 |
| 4 | **Mantık kapısı** | Logic gate | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 99.757 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Bilgisayar Mühendisliği"])
    B --> K1["Bilgisayar mühendisliği"]
    K1 -.-> K1_1("Bilgisayar")
    K1 -.-> K1_2("Mühendislik")
    B --> K2["Mikroişlemci"]
    K2 -.-> K2_1("Merkezî işlem birimi")
    K2 -.-> K2_2("Yarı iletken")
    B --> K3["Anakart"]
    K3 -.-> K3_1("İngilizce")
    K3 -.-> K3_2("Bilgisayar")
    B --> K4["Mantık kapısı"]
```

---

## 1. Bilgisayar mühendisliği

![Bilgisayar mühendisliği](../../assets/lessons/computer_engineering.webp)

Bilgisayar mühendisliği, bilgisayar sistemlerinin tasarımı, geliştirilmesi, analizi ve uygulanmasıyla ilgilenen mühendislik dalıdır.

Bilgisayar mühendisleri, programlama dilleri, yazılım tasarımı ve yazılım - donanım tümleştirmesi eğitimi alırlar. Yazılımların neyi yapabileceği neyi yapamayacağı (bk. Hesaplanabilirlik), yazılımların belirli bir görev üzerinde nasıl etkili bir verim gösterebilecekleri (bk. algoritma ve karmaşıklık), yazılımların saklanmış bir veriyi nasıl yazıp okuyabilecekleri (bk. veri yapıları ve veritabanları), yazılımların nasıl daha akıllı çalışabilecekleri (bk. Yapay zekâ), insan ve yazılımların birbirleriyle nasıl bir iletişim içerisinde olacakları (bk. insan bilgisayar etkileşimi ve kullanıcı arayüzleri) konuları üzerinde ve ASIC, FPGA, devre tasarımı ile donanım-yazılım entegrasyonu alanlarında çalışırlar.

**Maddenin ana başlıkları:** Eğitimi · Tarihçe · Alanları · İlgili dallar

**Komşu kavramlar:**

- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) — Mühendislik, köprüler, tüneller, yollar, araçlar ve binalar dahil olmak üzere makineler, yapılar ve diğer öğeleri tasarlamak ve inşa etmek için bilimsel ilkelerin kullanılmasıdır.
- [Yazılım](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m) — Yazılım, değişik ve çeşitli görevler yapma amaçlı tasarlanmış elektronik aygıtların birbirleriyle haberleşebilmesini ve uyumunu sağlayarak görevlerini ya da kullanılabilirliklerini geliştirmeye yarayan makine…
- [Yazılım tasarımı](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m_tasar%C4%B1m%C4%B1) — Yazılım tasarımı, bir sorunun yazılım çözümü için, sorun giderme ve planlama aşamasıdır.
- [Hesaplanabilirlik](https://tr.wikipedia.org/wiki/Hesaplanabilirlik) — Hesaplanabilirlik bir sorunun verimli bir biçimde çözülebilmesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bilgisayar_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: ZeptoBars · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:STM32F100C4T6B-HD.jpg)*

---

## 2. Mikroişlemci

![Mikroişlemci](../../assets/lessons/microprocessor.webp)

Mikroişlemci (genellikle kısaltma olarak µP kullanılır), bir merkezî işlem biriminin (CPU) tüm mantıksal ve aritmetik işlevlerini tek bir yarı iletken tümleşik devrede (entegre devre / IC) toplayan programlanabilir sayısal bir elektronik bileşendir. Mikroişlemciler; kişisel bilgisayarlarda, sunucularda, mobil cihazlarda ve endüstriyel gömülü sistemlerde ana hesaplama ve denetim birimi olarak görev yapar.

1970'lerin başında tümleşik devre teknolojisinin gelişmesiyle mikrobilgisayarların ortaya çıkmasını sağlamıştır. Bu dönemden önce işlemciler, çok sayıda ayrık transistörden ya da küçük ölçekli tümleşik devrelerden (SSI) oluşan büyük elektronik kartlar biçiminde üretilmekteydi. Milyonlarca transistörün tek bir silikon yonga üzerine sığdırılması (Büyük Ölçekli Tümleşim - LSI ve VLSI), üretim maliyetlerini düşürürken bilgi işlem hızını ve enerji verimliliğini kayda değer ölçüde artırmıştır.

Mikroişlemcilerin performansı ve bileşen yoğunluğu, uzun yıllar boyunca Moore Yasası ile paralellik göstermiştir. Bu yasa, bir yonga üzerindeki transistör sayısının yaklaşık her iki yılda bir iki katına çıkacağını öngörmektedir. 1970'lerden günümüze mikroişlemciler, süper bilgisayarlardan küçük ev aletlerine kadar modern bilişim altyapısının temel yapı taşı haline gelmiştir.

**Maddenin ana başlıkları:** Tarihçe · Sınıflandırma

**Komşu kavramlar:**

- [Merkezî işlem birimi](https://tr.wikipedia.org/wiki/Merkez%C3%AE_i%C5%9Flem_birimi) — Merkezî işlem birimi (Türkçe kısaltması MİB, İngilizce: central processing unit ya da kısaca CPU), dijital bilgisayarların veri işleyen ve yazılım komutlarını gerçekleştiren bölümüdür.
- [Yarı iletken](https://tr.wikipedia.org/wiki/Yar%C4%B1_iletken) — Yarı iletken üzerine yapılan mekanik işin etkisiyle iletken özelliği kazanabilen, normal şartlar altında yalıtkan olan maddelerdir.
- [Tümleşik devre](https://tr.wikipedia.org/wiki/T%C3%BCmle%C5%9Fik_devre) — Tümleşik devre (entegre devre ya da tümdevre olarak da bilinir; İngilizce: integrated circuit, IC), transistörlerin, dirençlerin, kondansatörlerin ve bunlar arasındaki bağlantıların tamamının aynı yarı iletken malzeme…
- [Transistör](https://tr.wikipedia.org/wiki/Transist%C3%B6r) — Transistör veya geçirgeç girişine uygulanan sinyali yükselterek gerilim ve akım kazancı sağlayan, gerektiğinde anahtarlama elemanı olarak kullanılan yarı iletken bir elektronik devre elemanıdır.
- [Moore yasası](https://tr.wikipedia.org/wiki/Moore_yasas%C4%B1) — Moore yasası, bir tümleşik devreye sığdırılabilen bileşen sayısının, bugün çoğunlukla da transistör sayısının, düzenli aralıklarla iki katına çıktığını söyleyen gözlemdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Mikroi%C5%9Flemci) · CC BY-SA 4.0 — Görsel: Peter1912 at German Wikipedia · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:C4004_two_lines.jpg)*

---

## 3. Anakart

![Anakart](../../assets/lessons/motherboard.webp)

Anakart (İngilizce: mainboard, motherboard, baseboard, system board veya planar board), çağdaş bir bilgisayar gibi karmaşık bir elektronik sistemin birincil ve en merkezî baskılı devre kartıdır. Apple bilgisayarlarda aynı karta logic board (mantık kartı) denir. Kartın üzerinde işlemci yuvası, RAM yuvaları, genişleme kartı yuvaları, devreler ve yongalar bulunmaktadır. Bu bileşenler arasındaki iletişimi büyük ölçüde yonga takımı düzenler.

İşlemci, bellek modülleri, genişleme kartları ve depolama aygıtları anakarttaki yuvalara ve konnektörlere takılır; güç kaynağından gelen gerilimler de bileşenlere bu kart üzerinden dağıtılır. Kişisel bilgisayar anakartlarının boyutları, vida deliklerinin yerleri ve arka paneldeki kapıların konumu ATX gibi belirtimlerle standartlaştırılmıştır. Anakartın üstlendiği işler zamanla değişmiştir. Ses ve grafik gibi işlevler genişleme kartlarından anakartın üzerine taşınırken bellek denetleyicisi gibi işlevler yonga takımından işlemcinin içine geçmiştir.

**Maddenin ana başlıkları:** Tanım ve görev · Adlandırma · Tarihçe · Bileşenler · Tasarım ve üretim · Sıcaklık, soğutma ve güvenilirlik · Kart türleri · Boyut standartları

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Elektronik](https://tr.wikipedia.org/wiki/Elektronik) — Elektronik, elektronları ve diğer elektrik yüklü parçacıkları yönlendiren cihazları tasarlamak, oluşturmak ve çalıştırmak için fizik prensiplerini inceleyen ve uygulayan bir bilim ve mühendislik disiplinidir.
- [Baskılı devre kartı](https://tr.wikipedia.org/wiki/Bask%C4%B1l%C4%B1_devre_kart%C4%B1) — Baskılı devre kartı (kısaca BDK, İngilizce kısaltması PCB), elektronik devre elemanlarını monte etmek için yüzeyinde iletken (örneğin bakır) yollar ve adalar, yüzeyler arasında ise içi lehim kaplı delikler içeren…
- [Apple](https://tr.wikipedia.org/wiki/Apple) — Apple Inc. ya da eski adıyla Apple Computer Inc., merkezi Cupertino'da bulunan; tüketici elektroniği, bilgisayar yazılımı ve kişisel bilgisayar tasarlayan, geliştiren ve satan Amerikan çok uluslu şirket.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Anakart) · CC BY-SA 4.0 — Görsel: jnftech · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Xbox_360E_Winchester_Top_View.png)*

---

## 4. Mantık kapısı

![Mantık kapısı](../../assets/lessons/logic_gate.webp)

Mantık kapısı (İngilizce: logic gate), girişlerindeki mantık değerlerine bir Boole işlemi uygulayıp sonucu çıkışında veren devredir; sayısal devrelerin temel yapı taşıdır. Kapının girişleri de çıkışı da iki değer alır. Devrede bu değerler gerilim aralıklarıyla gösterilir; iki aralığın arasında, 0 ile 1 durumlarının karışmaması için tanımsız bir bölge bırakılır.

Temel kapılar VE, VEYA ve DEĞİL kapılarıdır. Bunların tümleyenleri olan VE DEĞİL ile VEYA DEĞİL kapıları ve girişlerinin eşitliğine bakan dışlayan VEYA ile dışlayan VEYA DEĞİL kapıları da yaygın olarak kullanılır. Kapılar tek başına değil, on binlercesi bir arada, tümleşik devrelerin içinde üretilir.

**Maddenin ana başlıkları:** Genel bakış · Simgeleri · Boole cebriyle ilişkisi · Evrensellik · Gerçeklenmesi · Elektriksel özellikleri · Kapılardan kurulan devreler

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Mant%C4%B1k_kap%C4%B1s%C4%B1) · CC BY-SA 4.0 — Görsel: Trex4321 · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Four_bit_adder_with_carry_lookahead.svg)*

---

## 📝 Çalışma Soruları

1. **Bilgisayar mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Bilgisayar mühendisliği** maddesinin «Eğitimi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Bilgisayar mühendisliği** ile **Bilgisayar** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Mikroişlemci** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Mikroişlemci** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Mikroişlemci** ile **Merkezî işlem birimi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Anakart** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Anakart** maddesinin «Tanım ve görev» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Anakart** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Mantık kapısı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Mantık kapısı** maddesinin «Genel bakış» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Bilgisayar mühendisliği**, **Mikroişlemci**, **Anakart**, **Mantık kapısı** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Bilgisayar Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Bilgisayar Mühendisliğinin Temel Aksiyomları ve İlk İlkeler Girişi](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Bilgisayar Mühendisliği Çekirdek Kuram ve Sistem Uygulaması](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İleri Uzmanlaşma Alanları ve Sistem Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Dağıtık Sistemler, Konsensüs Protokolleri (Paxos, Raft, BFT) ve CAP Teoremi Mimarisi](04_Arastirma_ve_Bitirme/arastirma_dagitik_sistemler_ve_konsensus_protokolleri.md)
- [Lisansüstü ve Akademik Kariyer — Lisansüstü Literatür, Sistem Araştırmaları ve Metodoloji](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Endüstriyel Standartlar, Sertifikasyonlar ve Üretim Mühendisliği](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
