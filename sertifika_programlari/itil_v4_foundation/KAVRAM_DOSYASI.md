[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 ITIL v4 Foundation — Kavram Dosyası

> Bu dosya bölümün 3 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Bilgi Teknolojisi Altyapı Kütüphanesi** | ITIL | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Yardım masası** | Help desk | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Network operations center** | Network operations center | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["ITIL v4 Foundation"])
    B --> K1["Bilgi Teknolojisi Altyapı Kütüphanesi"]
    B --> K2["Yardım masası"]
    K2 -.-> K2_1("Elektronik")
    K2 -.-> K2_2("Bilgisayar")
    B --> K3["Network operations center"]
    K3 -.-> K3_1("Network management")
    K3 -.-> K3_2("Network monitoring")
```

---

## 1. Bilgi Teknolojisi Altyapı Kütüphanesi

![Bilgi Teknolojisi Altyapı Kütüphanesi](../../assets/lessons/itil.webp)

ITIL, Information Technology Infrastructure Library sözcüklerinin ilk harflerinde oluşmuş bir kısaltmadır ve Bilgi Teknolojisi Altyapı Kütüphanesi olarak adlandırılır. ITIL, BT servislerini eksiksiz ve en iyi kalitede yönetmek üzere geliştirilmiş servis yönetim metodolojisidir.

ITIL, 1987'de İngiltere Ticaret Bakanlığı tarafından geliştirilmiştir. İş süreç yaklaşımı sayesinde ITIL, müşteri, tedarikçi, BT bölümü ve kullanıcıları arasında başarılı bir şekilde iletişim kurulmasını sağlamaktadır. "En iyi uygulamalar / deneyimler" üzerine yapılandırılmış olan ITIL BT Servis Yönetimi ve dağıtımı süreçleri ile dünyada yaygın olarak kullanılmakta ve kabul görmüş bir çerçeve çalışması olarak benimsenmektedir. ITIL versiyon 2 2001'de yayınlanmıştır. 2007 yılında ITIL'ın üçüncü versiyonu bir giriş ve 5 temel kitap olarak yayınlanmıştır. 2019 yılında ise ITIL 4 ve ilgili dokümantasyonu yayınlanmıştır.

ITIL, servis yönetimi ve sağlama süreçleri için en uygun başvuru kaynağıdır. Servis yönetimini en iyi şekilde sürdürmek için yol gösteren ve kullanıcılarına servis sağlama süreçlerini ayrıntılı şekilde gösteren bir kitap kümesi olmaktan çıkmış, dünyaca kabul gören yöntemler dizisine dönüşmüştür. ITIL yaklaşımının servis yönetimi süreçlerine nasıl uygulanacağı her organizasyon tarafından, organizasyonun kendi kültürüne, yapısına ve teknolojisine göre belirlenmelidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bilgi_Teknolojisi_Altyap%C4%B1_K%C3%BCt%C3%BCphanesi) · CC BY-SA 4.0 — Görsel: HBEL · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Management_du_cycle_de_vie_d%27ITIL.jpg)*

---

## 2. Yardım masası

![Yardım masası](../../assets/lessons/help_desk.webp)

Yardım masası, genellikle elektronik veya bilgisayar sorunları için yardım ve bilgi sağlayan bir bölüm veya kişidir. Yardım masası yazılımı, kurumsal yazılım ve iş yazılımı kullanılır. Büyük yardım masalarında, gelen istekleri yönetmekten sorumlu ekip bulunur. Sanal yardım masası, teknik sorunlar yaşayan bir bilgisayar kullanıcısını desteklemek için BT teknisyenlerini sanal olarak dağıtmalarına olanak tanır.

**Komşu kavramlar:**

- [Elektronik](https://tr.wikipedia.org/wiki/Elektronik) — Elektronik, elektronları ve diğer elektrik yüklü parçacıkları yönlendiren cihazları tasarlamak, oluşturmak ve çalıştırmak için fizik prensiplerini inceleyen ve uygulayan bir bilim ve mühendislik disiplinidir.
- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Kurumsal yazılım](https://tr.wikipedia.org/wiki/Kurumsal_yaz%C4%B1l%C4%B1m) — Kurumsal yazılım kamu kurumu, işletmeler, hastaneler, okullar, kullanıcı grupları, kulüpler, hayır kurumları tarafından kullanılan yazılımlardır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Yard%C4%B1m_masas%C4%B1) · CC BY-SA 4.0 — Görsel: Teaching and Learning with Technology · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ITS_Help_Desk.jpg)*

---

## 3. Network operations center

![Network operations center](../../assets/lessons/network_operations_center.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A network operations center (NOC, pronounced like the word knock), also known as a "network management center", is one or more locations from which network monitoring and control, or network management, is exercised over a computer, telecommunication or satellite network.

The earliest NOCs started during the 1960s. A Network Control Center was opened in New York by AT&T in 1962 which used status boards to display switch and routing information, in real-time, from AT&T's most important toll switches. AT&T later replaced this Network Control Center with a modernized NOC in 1977, located in Bedminster, New Jersey.

NOCs are implemented by business organizations, public utilities, universities, and government agencies that oversee complex networking environments that require high availability. NOC personnel are responsible for monitoring one or many networks for certain conditions that may require special attention to avoid degraded service. Organizations may operate more than one NOC, either to manage different networks or to provide geographic redundancy in the event of one site becoming unavailable.

In addition to monitoring internal and external networks of related infrastructure, NOCs can monitor social networks to get a head-start on disruptive events.

Computer environments can range in size from one to millions of servers.

In telecommunication environments, NOCs are responsible for monitoring power failures, communication line alarms (such as bit errors, framing errors, line coding errors, and circuits down) and other performance issues that may affect the network, and in telecom sector have to track details about the call flow.

### 🔎 History

The earliest NOCs started during the 1960s. A Network Control Center was opened in New York by AT&T in 1962 which used status boards to display switch and routing information, in real-time, from AT&T's most important toll switches. AT&T later replaced this Network Control Center with a modernized NOC in 1977, located in Bedminster, New Jersey.

### 🔎 Purpose

NOCs are implemented by business organizations, public utilities, universities, and government agencies that oversee complex networking environments that require high availability. NOC personnel are responsible for monitoring one or many networks for certain conditions that may require special attention to avoid degraded service. Organizations may operate more than one NOC, either to manage different networks or to provide geographic redundancy in the event of one site becoming unavailable.

In addition to monitoring internal and external networks of related infrastructure, NOCs can monitor social networks to get a head-start on disruptive events.

**Maddenin ana başlıkları:** History · Purpose · Networking environments · Design · Personnel

**Komşu kavramlar:**

- [Network management](https://en.wikipedia.org/wiki/Network_management) — Network management is the process of administering and managing computer networks.
- [Network monitoring](https://en.wikipedia.org/wiki/Network_monitoring) — Network monitoring is the use of a system that constantly monitors a computer network for slow or failing components and that notifies the network administrator (via email, SMS or other alarms) in case of outages or…

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Network_operations_center) · CC BY-SA 4.0 — Görsel: Alan Levine from United States · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:NOC-IUPUI.jpg)*

---

## 📝 Çalışma Soruları

1. **Bilgi Teknolojisi Altyapı Kütüphanesi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Yardım masası** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
3. **Yardım masası** ile **Elektronik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Network operations center** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Network operations center** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Network operations center** ile **Network management** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Bilgi Teknolojisi Altyapı Kütüphanesi**, **Yardım masası**, **Network operations center** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — ITIL v4 Foundation Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — ITIL v4 Foundation: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — ITIL v4 Foundation: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — ITIL v4 Foundation: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — ITIL v4 Foundation: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — ITIL v4 Foundation: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — ITIL v4 Foundation: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
