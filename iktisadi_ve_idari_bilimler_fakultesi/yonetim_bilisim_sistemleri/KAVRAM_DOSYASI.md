[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Yönetim Bilişim Sistemleri — Kavram Dosyası

> Bu dosya bölümün 2 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Kurumsal kaynak planlaması** | Enterprise resource planning | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 29.424 |
| 2 | **Veritabanı** | Database | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 4.171.856 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Yönetim Bilişim Sistemleri"])
    B --> K1["Kurumsal kaynak planlaması"]
    K1 -.-> K1_1("İngilizce")
    K1 -.-> K1_2("Mal")
    B --> K2["Veritabanı"]
    K2 -.-> K2_1("Veri")
    K2 -.-> K2_2("Bilgi")
```

---

## 1. Kurumsal kaynak planlaması

![Kurumsal kaynak planlaması](../../assets/lessons/enterprise_resource_planning.webp)

Kurumsal kaynak planlaması ya da işletme kaynak planlaması (İngilizce: enterprise resource planning - ERP), işletmelerde mal ve hizmet üretimi için gereken işgücü, makine, malzeme gibi kaynakların verimli bir şekilde kullanılmasını sağlayan bütünleşik yönetim sistemlerine verilen genel addır. Kurumsal kaynak planlaması (KKP) sistemleri, bir işletmenin tüm veri ve işlemlerini bir araya getirmeye veya bir araya getirilmesine yardımcı olmaya çalışan ve genelde kullanımı kolay olan sistemlerdir. Klasik bir KKP yazılımı işlem yapabilmek için bilgisayarın çeşitli yazılım ve donanımlarını kullanır. KKP sistemleri temel olarak değişik verilerin saklanabildiği bütünleşik bir veri tabanı kullanır.

Kurumsal kaynak planlaması anlam olarak, işletmenin tüm kaynaklarının birleştirilip, verimli olarak kullanılması için tasarlanmış sistemlere denmektedir. KKP kavramı ilk olarak üretim çevrelerinde kullanılmaya başlansa da; günümüzde KKP sistemleri çok daha geniş bir alanda kullanılmaktadır. KKP sistemleri, bir işletmenin iş alanına ya da ismine bakmadan, işletmenin tüm temel işlemlerini kendi yapısı altında toplayabilir. İşletme, sivil toplum kuruluşları (STK), vakıflar, hükûmetler veya diğer varlıklar KKP sistemlerini kullanabilirler.

KKP sistemleri iki veya daha fazla yazılımı bir araya getirerek bir yazılım paketi halinde de sunulabilir. Bu gibi sistemlere KKP yazılım paketleri denir. Teknik olarak ise KKP yazılım paketleri hem maaş bordro akışlarını hem de muhasebe işlevlerini bünyesinde barındırır.

**Maddenin ana başlıkları:** Genel bakış · KKP uygulamaları · Pozitif yönleri · Negatif yönleri · Pazar payları[1]

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Mal](https://tr.wikipedia.org/wiki/Mal) — Mal veya emtia, ekonomide insan gereksinimlerini ve isteklerini gidermek amacıyla alınıp satılan somut araçlar.
- [Hizmet](https://tr.wikipedia.org/wiki/Hizmet) — Hizmet, ekonomide fiziksel özelliğe sahip malın tersine, elle tutulamayan ve saklanması mümkün olmayan, insan ihtiyaçlarının giderilmesine yönelik olarak üretilen veya organize edilen, turizm, haberleşme, danışmanlık…
- [Üretim](https://tr.wikipedia.org/wiki/%C3%9Cretim) — Üretim; insan ihtiyaçlarını karşılamak için mal ve hizmetlerin miktarını ya da faydalarını artırmaya yönelik çabalar olarak tanımlanabilir.
- [Makine](https://tr.wikipedia.org/wiki/Makine) — Makine, bir iş yapmak için kuvvet uygulamak ve hareketi kontrol etmek için güç kullanan fiziksel bir sistemdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kurumsal_kaynak_planlamas%C4%B1) · CC BY-SA 4.0 — Görsel: Shing Hin Yeung · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ERP_modules.svg)*

---

## 2. Veritabanı

![Veritabanı](../../assets/lessons/database.webp)

Veritabanları, yapılandırılmış bilgi veya verilerin depolandığı alanlardır. Bilgi artışıyla birlikte bilgisayarda bilgi depolama ve bilgiye erişim konularında yeni yöntemlere ihtiyaç duyulmuştur. Veritabanları; büyük miktardaki bilgileri depolamada geleneksel yöntem olan "dosya-işlem sistemine" alternatif olarak geliştirilmiştir. Telefonlardaki kişi rehberi günlük hayatta çok basit bir şekilde kullanılan veritabanı örneği olarak kabul edilebilir. Bunların dışında internet sitelerindeki üyelik sistemleri, akademik dergilerin ve üniversitelerin tez yönetim sistemleri de veritabanı kullanımına örnektir. Veritabanları sayesinde bilgilere ulaşılabilir ve bilgiler düzenlenebilir. Veritabanları genellikle bireysel olarak satın alınamayacak kadar yüksek meblağlara sahip olmasına karşın; ücretsiz kullanıma açılan akademik veritabanları da bulunmaktadır. Akademik veritabanları aracılığıyla bazen bibliyografik bilgi bazen de tam metinlere erişmek mümkündür. Veritabanları, veritabanı yönetim sistemleri aracılığıyla oluşturulur ve yönetilir. Bu sistemlere; Microsoft Access, MySQL, IBM DB2, Informix, Interbase, Microsoft SQL Server, PostgreSQL, Oracle ve Sybase örnek olarak verilebilir.

21. yüzyılda, farklı sorgulama dilleri etkin ve verimli bir şekilde kullanılabildiği için ilişkisel olmayan veritabanları popüler hâle gelmiştir.

**Maddenin ana başlıkları:** Veritabanı yöneticiliği · İlişkisel veritabanı sistemleri · İlişkisel olmayan veritabanı sistemleri · Veritabanı dilleri · Veri modelleme · Veritabanı yönetim sistem yazılımları

**Komşu kavramlar:**

- [Veri](https://tr.wikipedia.org/wiki/Veri) — Veri (İng. ve Lat. datum; ç. data), ham (işlenmemiş) gerçek enformasyon parçacığına verilen addır.
- [Bilgi](https://tr.wikipedia.org/wiki/Bilgi) — Bilgi, genellikle geçerliliği veya doğruluğu varsayılacak şekilde mümkün olan en yüksek kesinlik derecesi ile karakterize edilen, kişiler veya gruplar için mevcut olan bir dizi gerçek.
- [Microsoft Access](https://tr.wikipedia.org/wiki/Microsoft_Access) — Microsoft Access ya da Microsoft Office Access Microsoft'un ilişkisel veritabanı yönetim sistemidir.
- [MySQL](https://tr.wikipedia.org/wiki/MySQL) — MySQL, altı milyondan fazla sistemde yüklü bulunan çoklu iş parçacıklı (İngilizce: multithreading), çok kullanıcılı (İngilizce: multi-user), hızlı ve sağlam (İngilizce: robustness) bir veri tabanı yönetim sistemidir.
- [IBM DB2](https://tr.wikipedia.org/wiki/IBM_DB2) — IBM DB2, IBM tarafından geliştirilmiş ilişkisel veritabanı yönetim sistemidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Veritaban%C4%B1) · CC BY-SA 4.0 — Görsel: BernardoSulzbach · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:DVD_Rental_Query.png)*

---

## 📝 Çalışma Soruları

1. **Kurumsal kaynak planlaması** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Kurumsal kaynak planlaması** maddesinin «Genel bakış» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Kurumsal kaynak planlaması** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Veritabanı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Veritabanı** maddesinin «Veritabanı yöneticiliği» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Veritabanı** ile **Veri** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Kurumsal kaynak planlaması**, **Veritabanı** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Yönetim Bilişim Sistemleri Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Yönetim Bilişim Sistemleri: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Yönetim Bilişim Sistemleri: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Yönetim Bilişim Sistemleri: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Yönetim Bilişim Sistemleri: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Yönetim Bilişim Sistemleri: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Yönetim Bilişim Sistemleri: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
