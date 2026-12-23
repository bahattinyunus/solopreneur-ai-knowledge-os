[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Bilgisayar ve Öğretim Teknolojileri Eğitimi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Eğitim teknolojisi** | Educational technology | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 257.409 |
| 2 | **Etkileşimli tahta** | Interactive whiteboard | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 3.908 |
| 3 | **Scratch** | Scratch (programming language) | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Bilgisayar laboratuvarı** | Computer lab | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 2.464 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Bilgisayar ve Öğretim Teknolojileri Eğitimi"])
    B --> K1["Eğitim teknolojisi"]
    K1 -.-> K1_1("Eğitim")
    K1 -.-> K1_2("Eğitim bilimleri")
    B --> K2["Etkileşimli tahta"]
    K2 -.-> K2_1("İngilizce")
    K2 -.-> K2_2("Yüksek teknoloji")
    B --> K3["Scratch"]
    K3 -.-> K3_1("Massachusetts Teknoloji Enstitüsü")
    K3 -.-> K3_2("Programlama dili")
    B --> K4["Bilgisayar laboratuvarı"]
    K4 -.-> K4_1("Bilgisayar")
    K4 -.-> K4_2("Laboratuvar")
```

---

## 1. Eğitim teknolojisi

![Eğitim teknolojisi](../../assets/lessons/educational_technology.webp)

Eğitim teknolojisi "eğitim bilimleri" ailesinde yer almakla birlikte bilgisayar bilimleri, dizge kuramı, bilişsel bilimler, psikoloji, toplumbilim ve diğer bazı bilim dallarından beslenen, kendine has özellikleri olan, çoklu disiplin bir bilim dalıdır. Daha çok bir toplum bilim paradigması içerisinde yer bulsa da doğa bilimleri ile de ilişki içerisindedir. Hem araştırma yöntemleri hem de oluşturulan bilginin uygulanması bağlamında doğa bilimleri ile kesişir.

Eğitim teknolojisi bilim dalını tanımlamak için birçok kurum ve örgüt tarafından birçok ifade ortaya atılmış ve/veya ilgili kurullarda ve toplantılarda kabul edilmiştir. Yukarıdaki ifade, eğitim teknolojisi bilim dalının uluslararası örgütü olan Association for Educational Communications and Technology'nin (AECT) son eğitim teknolojisi tanımıdır.

Eğitim teknolojisi bir bilim dalının adı olmakla birlikte hem bu bilim dalı çerçevesinde geliştirilen tek bir uygulamanın ifadesi olarak hem de uygulayıcıların meslek adı olarak da kullanılır. Bu bağlamda "eğitim teknolojisi" bilim dalının ortaya koyduğu bilgi ve ilkeler doğrultusunda çalışan bireylere Eğitim teknoloğu denir. Ortaya çıkarılan teknolojilerin tamamına birden eğitim teknolojileri denir.

Eğitim Teknolojisi bilim dalını ifade etmek için öğretim teknolojisi ifadesi de kullanılabilmektedir. Ancak, öğretim teknolojisi eğitim teknolojisinin kapsadığı başka bir bilim dalıdır. Bizatihi kendisi değildir. Eğitim teknolojisi tüm öğrenmeleri hedef almakta iken öğretim teknolojisi kurumsal, tasarlanmış, müfredatlandırılmış ve istendik öğrenmeleri hedef almaktadır.

**Komşu kavramlar:**

- [Eğitim](https://tr.wikipedia.org/wiki/E%C4%9Fitim) — Eğitim; okullar, kurslar ve üniversiteler vasıtasıyla bireylere hayatta gerekli olan bilgi ve kabiliyetlerin sistematik bir şekilde verilmesi.
- [Eğitim bilimleri](https://tr.wikipedia.org/wiki/E%C4%9Fitim_bilimleri) — Eğitim bilimleri, eğitimi inceleyen bilim dallarının tamamına verilen addır.
- [Bilgisayar bilimleri](https://tr.wikipedia.org/wiki/Bilgisayar_bilimleri) — Bilgisayar bilimi, bilgisayarların tasarımı ve kullanımı için temel oluşturan teori, deney ve mühendislik çalışmasıdır.
- [Psikoloji](https://tr.wikipedia.org/wiki/Psikoloji) — Psikoloji veya ruh bilimi, davranışları ve zihinsel süreçleri inceleyen bilimdir.
- [Toplumbilim](https://tr.wikipedia.org/wiki/Toplumbilim) — Sosyoloji veya toplum bilimi, toplum ve insanın etkileşimi üzerinde çalışan bir bilim dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/E%C4%9Fitim_teknolojisi) · CC BY-SA 4.0 — Görsel: svonog · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Interactive_whiteboard_at_CeBIT_2007.jpg)*

---

## 2. Etkileşimli tahta

![Etkileşimli tahta](../../assets/lessons/interactive_whiteboard.webp)

Akıllı Sınıflar (İngilizce: Smart Classrooms), öğretilen müfredatın daha iyi uygulanabilmesi, derslerin işitsel ve görsel olarak daha zengin bir biçimde öğretilebilmesi ve öğrencilerin daha donanımlı eğitilebilmesi için hazırlanmış sınıflardır.

Akıllı Sınıfların içerisinde projeksiyon cihazı, tepegöz, dizüstü bilgisayar, İnternet bağlantısı, interaktif tahta, doküman kamerası, sunum kumandası, ses sistemi, renkli lazer yazıcı, motorlu projeksiyon perdesi gibi yüksek teknoloji ürünleri bulunmaktadır. Bu ürünlerin kullanıldığı sınıflarda öğrenciler bilgilere daha kolay ulaşıp sınıf içinde veya dışında kolayca paylaşabilmektedirler.

Akıllı sınıflarda kullanılan akıllı tahtaya eğitmen tarafından yazılan her şey öğrencilerin bilgisayarlarına yansımaktadır. Bunun yanı sıra öğrencilerin ders esnasında yaptıkları uygulamalarda eğitmenin bilgisayarında görülebilmektedir.

### 🔎 Tarihçe

Akıllı sınıflar, San Diego Eyalet Üniversitesi 13 Ağustos 2008 tarihinde Wayback Machine sitesinde arşivlendi.'nin eğitim alanında artan talepleri doğrultusunda 1990'ların ortalarında ITS tarafından hayata geçirilmiştir. Bilgisayarların ve multimedya ekipmanlarının eğitim alanında yaygınlaşmasıyla beraber üniversite bu ekipmanların eğitime sağlayabileceği katkıların farkına varmıştır. 1997'de fakülte, akıllı sınıf konsollarını kampüs genelinde daha küçük sınıflara uygulama talebinde bulunmuştur. Teknolojinin ilerlemesiyle birlikte ortaya çıkan akıllı sınıflar günümüzde gelişimlerine devam etmektedir.

### 🔎 Uygulamalar

McGill Üniversitesi24 Aralık 2008 tarihinde Wayback Machine sitesinde arşivlendi.

Chicago Üniversitesi27 Aralık 2007 tarihinde Wayback Machine sitesinde arşivlendi.

Ohio-State Üniversitesi17 Ekim 2012 tarihinde Wayback Machine sitesinde arşivlendi.

San Diego Eyalet Üniversitesi14 Haziran 2008 tarihinde Wayback Machine sitesinde arşivlendi.

Kyoto Üniversitesi29 Ocak 2014 tarihinde Wayback Machine sitesinde arşivlendi.

Bilgisayar Mühendisliği bölümünde aktif olarak kullanılmaktadır.

Fizik Bölümü zemin katında (Z-53) kurulan akıllı sınıflar rektörlüğe bağlı olup, Bilgi İşlem Dairesi Başkanlığı tarafından işletilmektedir. Video konferans ve canlı yayın teknolojisi ile yapılandırılmış, fiziksel olarak farklı mekanlarda bulunan eğitmen ve katılımcıları interaktif ortamda birleştiren bir yapı olmuştur.

**Maddenin ana başlıkları:** Tarihçe · Uygulamalar · Donanımı · Faydaları · Kullanım Amaçları · Mevcut Yapıda Yaşanan Problemler

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Yüksek teknoloji](https://tr.wikipedia.org/wiki/Y%C3%BCksek_teknoloji) — Yüksek teknoloji, mevcut en gelişmiş ve ileri teknoloji için kullanılan bir tanımdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Etkile%C5%9Fimli_tahta) · CC BY-SA 4.0 — Görsel: svonog · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Interactive_whiteboard_at_CeBIT_2007.jpg)*

---

## 3. Scratch

![Scratch](../../assets/lessons/scratch_programming_language.webp)

Scratch, ABD’de bulunan MIT’in (Massachusetts Teknoloji Enstitüsü) geliştirdiği, 8-16 yaş arası çocukların kullanımına göre tasarlanmış ve basit bir arayüze sahip bir programlama dilidir. Geleneksel programlama dillerinin aksine kullanıcı, istediği fonksiyonları fareyle tıklayıp sürükleyerek animasyonlar, oyunlar yaratabilir.

Renkli bir arayüze sahip olduğu için çocukları yaratıcılığa teşvik ederek animasyon yapmalarını sağlar. Java, C, Python, PHP, Visual Basic gibi birçok programlama dilinin yanında Scratch hazır fonksiyonları kategorilere ayırıp kolay bir biçimde kullanıma sunar. Bu sayede programlamaya yeni başlayan kişiler, algoritma yapısını “if, else, while, for” gibi karmaşık kod yapılarını ve noktalama işaretleri gibi dikkat gerektiren kod satırlarını kullanmadan kavrayabilir.

5-7 yaş arası çocuklar için Scratch'ın basitleştirilmiş hali ScratchJr programlama dili mevcuttur.

### 🔎 Topluluk

Scratch, kullanıcıların geliştirdikleri projeleri paylaşabilecekleri, diğer kullanıcıların çalışmalarını inceleyip "remix" (yeniden düzenleme) yapabilecekleri küresel bir çevrimiçi topluluğa sahiptir. Web sitesi üzerinde milyonlarca kullanıcının oluşturduğu bu ekosistem, çocukların birbirleriyle dijital ortamda yardımlaşarak kodlama öğrenmesini, projelerine yorum almasını ve ortak projeler geliştirmesini sağlar. Platformda paylaşılan tüm projelerin kaynak kodları açık olarak herkes tarafından incelenebilir

### 🔎 Sürümler

2013 yılında kullanıma sunulan Scratch 2.0 sürümüyle birlikte platform web tarayıcıları üzerinden de çalışabilir hale gelmiş ve Adobe Flash altyapısını kullanmaya başlamıştır. Ocak 2019'da yayınlanan Scratch 3.0 sürümü ise tamamen HTML5, CSS ve JavaScript (WebGL) altyapısına taşınmıştır. Bu teknolojik dönüşüm sayesinde yazılım; tablet, akıllı telefondan ve modern mobil tarayıcılarda uyumlu bir şekilde çalışabilir hale gelmiştir.

**Maddenin ana başlıkları:** Topluluk · Sürümler · Eğitimdeki Yeri ve Pedagojik Yaklaşım

**Komşu kavramlar:**

- [Massachusetts Teknoloji Enstitüsü](https://tr.wikipedia.org/wiki/Massachusetts_Teknoloji_Enstit%C3%BCs%C3%BC) — Massachusetts Teknoloji Enstitüsü (İngilizce: Massachusetts Institute of Technology, MIT, [ˈɛm ˈaɪ ˈtiː]), Cambridge, Massachusetts'te bulunan özel bir araştırma üniversitesi.
- [Programlama dili](https://tr.wikipedia.org/wiki/Programlama_dili) — Programlama dili, yazılımcının bir algoritmayı ifade etmek amacıyla, bir bilgisayara ne yapmasını istediğini anlatmasının tektipleştirilmiş yoludur.
- [Python](https://tr.wikipedia.org/wiki/Python) — Python, nesne yönelimli, yorumlamalı, birimsel (modüler) ve etkileşimli yüksek seviyeli bir programlama dilidir.
- [PHP](https://tr.wikipedia.org/wiki/PHP) — PHP, açılımıyla Hypertext Preprocessor (çev. 'Üstünyazı Önişlemcisi') ya da eski açılımıyla Personal Home Page (çev. 'Kişisel Ana Sayfa'), internet için üretilmiş, sunucu taraflı, çok geniş kullanımlı, genel amaçlı,…
- [Visual Basic](https://tr.wikipedia.org/wiki/Visual_Basic) — Visual Basic, Microsoft tarafından, Basic programlama dili üzerinde geliştirilmiş, olay yönlendirmeli, üst seviye, nesne tabanlı ve görsel bir programlama dilidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Scratch_%28programlama_dili%29) · CC BY-SA 4.0 — Görsel: MouseCursor · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Scratch_editor_screenshot.png)*

---

## 4. Bilgisayar laboratuvarı

![Bilgisayar laboratuvarı](../../assets/lessons/computer_lab.webp)

Bilgisayar laboratuvarı, kütüphaneler, okullar, hükümet binaları, fen laboratuvarları, toplum merkezleri gibi kamuya açık alanlarda yer alan bir odanın internete bağlı bilgisayarlarla dekore edilerek, kişilerin bilgisayar üzerinden çalışma ve işlem yapmalarını sağlayan odalardır. Bu odalar İnternet kafelerden farklıdır. Bu odalar genellikle ücretsiz olup, bazıları yalnızca bazı kurum üyeleri tarafından kullanılabilmektedir. Bir bilgisayar birden fazla kullanıcı tarafından kullanıldığından, birçok bilgisayarda güvenlik programları kurulur. Bu program ile bazı programları kullanma, değiştirme ve bilgisayara sürekli olarak kaydetme gibi aktivitelerin bazıları kullanıcılar için engellenir. Okullarda bilgisayar laboratuvarlarında öğrencilerin bilgisayarı, öğretmen bilgisayarı tarafından yönetilmektedir. Bu sayede öğretmen tarafından öğrencilerin bilgisayar aktiviteleri kontrol edilmiş olur.

**Komşu kavramlar:**

- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Laboratuvar](https://tr.wikipedia.org/wiki/Laboratuvar) — Laboratuvar (halk dilinde lab), bilimsel veya teknolojik araştırmaların, deneylerin ve ölçümlerin kontrollü koşullarda gerçekleştirilmesini sağlayan tesistir.
- [Kütüphane](https://tr.wikipedia.org/wiki/K%C3%BCt%C3%BCphane) — Kütüphane anlamına gelen ve genellikle Batı dünyasında yaygın olarak kullanılan ‘bibliothek’ kelimesinin aslı Eski Yunancadır ve biblion kitap, baskılı ürünlerin saklandığı yer demektir.
- [Okul](https://tr.wikipedia.org/wiki/Okul) — Okul, eğitim-öğretim verilen kurum ve bu faaliyetlerin gerçekleştirildiği eğitim kurumu ve diğer tesislerdir.
- [Hükümet](https://tr.wikipedia.org/wiki/H%C3%BCk%C3%BCmet) — Hükûmet, bir devleti yöneten sistem veya insan grubudur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bilgisayar_laboratuvar%C4%B1) · CC BY-SA 4.0 — Görsel: PurchY0 · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Contemporary_Computer_Lab.jpg)*

---

## 📝 Çalışma Soruları

1. **Eğitim teknolojisi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Eğitim teknolojisi** ile **Eğitim** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Etkileşimli tahta** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Etkileşimli tahta** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Etkileşimli tahta** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Scratch** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Scratch** maddesinin «Topluluk» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Scratch** ile **Massachusetts Teknoloji Enstitüsü** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Bilgisayar laboratuvarı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Bilgisayar laboratuvarı** ile **Bilgisayar** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Eğitim teknolojisi**, **Etkileşimli tahta**, **Scratch**, **Bilgisayar laboratuvarı** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — BÖTE Terminolojisi, Öğretim Tasarımı ve Pedagojik Hazırlık](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Bilişsel Yük Aksiyomları, Çoklu Ortam Öğrenmesi ve Psikometri Temelleri](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Öğretim Tasarımı Mühendisliği, LMS Mimarisi ve Öğrenme Analitiği](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Uyarlamalı Öğrenme Sistemleri, AI Pedagojik Ajanlar ve Capstone Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Uyarlanabilir Öğrenme Sistemleri, Bilgi İzleme ve Bilişsel Tanı Modelleri](04_Arastirma_ve_Bitirme/arastirma_uyarlanabilir_ogrenme_sistemleri_ve_bilgi_izleme_modelleri.md)
- [Lisansüstü ve Akademik Kariyer — Lisansüstü Eğitim Teknolojileri Literatürü ve Tasarım-Tabanlı Araştırma](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Eğitim Teknolojileri Standartları, WCAG Erişilebilirlik ve EdTech Kariyeri](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
