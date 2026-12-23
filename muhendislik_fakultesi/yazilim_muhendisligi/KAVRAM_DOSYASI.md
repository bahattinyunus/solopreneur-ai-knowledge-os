[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Yazılım Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Yazılım mühendisliği** | Software engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 1.449.766 |
| 2 | **Kaynak kodu** | Source code | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 207.390 |
| 3 | **UML** | Unified Modeling Language | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 55.825 |
| 4 | **Git** | Git | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Yazılım Mühendisliği"])
    B --> K1["Yazılım mühendisliği"]
    K1 -.-> K1_1("Yazılım")
    K1 -.-> K1_2("Yazılım geliştirme")
    B --> K2["Kaynak kodu"]
    K2 -.-> K2_1("İngilizce")
    K2 -.-> K2_2("Yazı")
    B --> K3["UML"]
    K3 -.-> K3_1("İngilizce")
    K3 -.-> K3_2("Yazılım")
    B --> K4["Git"]
    K4 -.-> K4_1("Yazılım geliştirme")
    K4 -.-> K4_2("Linux çekirdeği")
```

---

## 1. Yazılım mühendisliği

![Yazılım mühendisliği](../../assets/lessons/software_engineering.webp)

Yazılım mühendisliği, yazılım geliştirme ile ilgilenen mühendislik dalıdır. Yazılım mühendisliği tanımı ilk olarak 1968 yılında Friedrich L. Bauer tarafından Almanya'da gerçekleştirilen NATO toplantısında gündeme gelmiştir. Ayrıca, matematikçi ve bilgisayar bilimcisi Margaret Hamilton "yazılım mühendisliği" terimini ortaya atan kişilerden biri olarak kabul edilmektedir. Yazılım mühendisliği tanım olarak "karmaşık yazılım sistemlerinin belirli bir hedefe ve sisteme dayalı olarak ve iş bölümü yapılarak, belirli prensipler, yöntemler ve araçlar kullanılarak geliştirilmesidir."

Yazılım mühendisliği belirli aşamalardan oluşmaktadır. Yazılım geliştirmenin yanında yazılımı işletmek de yazılım mühendisliğinin en önemli görevlerindendir. Bu alandaki güncel gelişmeler "Software Engineering Body of Knowledge" (SWEBOK) adlı belgede tarif edilmektedir.

**Maddenin ana başlıkları:** Geçmiş · Yazılım geliştirme aşamaları

**Komşu kavramlar:** [Yazılım](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m) · [Yazılım geliştirme](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m_geli%C5%9Ftirme) · [Mühendislik](https://tr.wikipedia.org/wiki/M%C3%BChendislik) · [Friedrich L. Bauer](https://tr.wikipedia.org/wiki/Friedrich_L._Bauer) · [Almanya](https://tr.wikipedia.org/wiki/Almanya)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: Aflafla1 · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Iterative_development_model.svg)*

---

## 2. Kaynak kodu

![Kaynak kodu](../../assets/lessons/source_code.webp)

Kaynak kodu (İngilizce: source code), yazılımı oluşturan yazıdır. Kaynak kod, herhangi bir yazılımın işlenip makine diline çevrilmeden önce insanların okuyup üzerinde çalışabildiği programlama diliyle yazılmış halidir. Kaynak kod bir tümleşik geliştirme ortamında açılabilir, derlenebilir, çalışabilir kaynak kod dosyalarının tümü birleştirilip, hedef bilgisayarlarda kullanılabilir hale getirilebilir.

Ürün ve hizmet sırlarının kullandıkları yazılımda kayıtlı olduğunu düşünen kâr amaçlı kuruluşlar ekseriyetle ürünlerinin kaynak kodlarını gizlerler. Kaynak kodu gizlenmeyen yazılımlar 'açık kaynak', 'özgür yazılım' gibi isimlerle anılır. Özgür yazılıma örnekler GNU/Linux işletim sistemi ve "Eclipse" tümleşik geliştirme ortamıdır. Birçok kâr amaçlı kurum da güven, "good-will" kazanmak, irdeleme ve kullanım kolaylığı sağlamak veya özgür yazılım ekler üretimine olanak vermek gibi amaçlarla yazılımlarını açık kaynak hale getirmişlerdir.

**Maddenin ana başlıkları:** Örnekler

**Komşu kavramlar:** [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) · [Yazı](https://tr.wikipedia.org/wiki/Yaz%C4%B1) · [Yazılım](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m) · [Makine dili](https://tr.wikipedia.org/wiki/Makine_dili) · [Programlama dili](https://tr.wikipedia.org/wiki/Programlama_dili)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kaynak_kodu) · CC BY-SA 4.0 — Görsel: No machine-readable author provided. Tysto assumed (based on… · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Html-source-code.png)*

---

## 3. UML

![UML](../../assets/lessons/unified_modeling_language.webp)

Birleşik Modelleme Dili (İngilizce: Unified Modelling Language), iş sistemlerinin nasıl modellenebileceğini belirleyen ve açıklayan yöntemlerin bir araya toplanmış hâlidir. Daha çok yazılım geliştiriciler tarafından kullanılmaktadır. Ancak bir iş sistemini veya bir süreci veya herhangi bir şeyi grafik ile açıklamak isteyen herkesçe kullanılabilir; UML ile yapılan modellemeler her zaman yazılım projelerinde kullanılmak zorunda değildir.

Bir iş sisteminin yapısını sade ve anlaşılır şekilde ortaya çıkarmak için paket diyagramı ("İngilizce: package diagram") kullanılabilir. Sınıf diyagramı vasıtası ile nesne yönelimli programlamada temel teşkil eden sınıflar oluşturulabilir ve böylelikle sınıfları geliştirmek sağlanan ek görsellik ile daha kolay hâle gelebilir.

Bir IT sisteminde sınıflar arasındaki ilişkileri vurgulamak için iletişim diyagramı (UML 2'den önceki İngilizce adı ile "İngilizce: collaboration diagram") tercih edilebilir.

UML'in faaliyet diyagramları ile yazılım hâline getirilmek istenen süreçler herkesin anlayabileceği şekilde görüntülenebilir. Bu açıdan faaliyet diyagramları hem yazılımcı hem de yazılımı kullanacak olan kişiler için net bir bakış imkânı sağlar.

**Komşu kavramlar:** [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) · [Yazılım](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m) · [Yazılım geliştirici](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m_geli%C5%9Ftirici) · [Paket diyagramı](https://tr.wikipedia.org/wiki/Paket_diyagram%C4%B1) · [Sınıf diyagramı](https://tr.wikipedia.org/wiki/S%C4%B1n%C4%B1f_diyagram%C4%B1)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/UML) · CC BY-SA 4.0 — Görsel: Luchi2022 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ADA-Esquemaresumen.png)*

---

## 4. Git

![Git](../../assets/lessons/git.webp)

Git, yazılım geliştirme süreçlerinde kullanılan, hız odaklı, dağıtık çalışan bir sürüm kontrol ve kaynak kod yönetim sistemidir. İlk sürümü Linux çekirdeğinin geliştirilmesinde kullanılmak üzere 2005 yılında bizzat Linus Torvalds tarafından tasarlanıp geliştirilmiştir. 2022 yılında yapılan Stack Overflow geliştirici anketine göre profesyonel yazılımcıların yaklaşık %95'i Git'i birincil sürüm kontrol aracı olarak kullandığını belirtmiştir.

Git sürüm kontrol sistemini kullanan her bir çalışma dizini (proje), internet erişimi ya da merkezi bir depo olmaksızın tüm tarihçeyi tutan ve sürüm kontrol sisteminin tamamını içinde barındıran tam yetkili birer depodur. Aynı çalışma dizininin birçok depodan birindeki kopyasında yapılan değişiklikler diğerlerine güven temelli bir değerlendirmeyle kabul edilir; güvenilmeyenden değişiklik alınmaz, o kendi ayrı sürümünü geliştirmeye devam eder.

Git'in şu anki yazılım bakıcılığını, Junio Hamano üstlenmiş durumdadır. Git, GNU Genel Kamu Lisansı'nın 2. sürümüyle lisanslanmış bir özgür yazılımdır. 2.26.0 sürümünden itibaren Türkçe dil desteği sunmaktadır.

**Maddenin ana başlıkları:** Tarihçe · Kullanım · Tasarım · Kısaca Git kavramları ve işlemleri · Yaygınlaşması · İsmin kökeni

**Komşu kavramlar:** [Yazılım geliştirme](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m_geli%C5%9Ftirme) · [Linux çekirdeği](https://tr.wikipedia.org/wiki/Linux_%C3%A7ekirde%C4%9Fi) · [Linus Torvalds](https://tr.wikipedia.org/wiki/Linus_Torvalds) · [Sürüm Kontrol Sistemi](https://tr.wikipedia.org/wiki/S%C3%BCr%C3%BCm_Kontrol_Sistemi) · [Sürüm kontrol sistemi](https://tr.wikipedia.org/wiki/S%C3%BCr%C3%BCm_kontrol_sistemi)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Git_%28yaz%C4%B1l%C4%B1m%29) · CC BY-SA 4.0 — Görsel: Git Open Source · GPL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Git_gui.png)*

---

## 📝 Çalışma Soruları

1. **Yazılım mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Yazılım mühendisliği** maddesinin «Geçmiş» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Yazılım mühendisliği** ile **Yazılım** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Kaynak kodu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Kaynak kodu** maddesinin «Örnekler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Kaynak kodu** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **UML** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **UML** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Git** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Git** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Git** ile **Yazılım geliştirme** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Yazılım mühendisliği**, **Kaynak kodu**, **UML**, **Git** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Yazılım Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Yazılım Mühendisliğinin Temel Aksiyomları ve İlk İlkeler Girişi](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Yazılım Mühendisliği Çekirdek Kuram ve Mimari Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İleri Uzmanlaşma Alanları ve Mimari Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Formal Doğrulama (Formal Verification), TLA+, Model Checking ve Görev-Kritik Dağıtık Yazılım Güvenilirliği](04_Arastirma_ve_Bitirme/arastirma_formal_dogrulama_ve_guvenilir_sistem_mimarisi.md)
- [Lisansüstü ve Akademik Kariyer — Lisansüstü Literatür, Ampirik Araştırma ve Biçimsel Metodoloji](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Endüstriyel Standartlar, Kalite Güvencesi ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
