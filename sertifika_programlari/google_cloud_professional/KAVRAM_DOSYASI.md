[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Google Cloud Professional — Kavram Dosyası

> Bu dosya bölümün 3 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Google data centers** | Google data centers | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Kubernetes** | Kubernetes | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Sanal makine** | Virtual machine | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 85.431 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Google Cloud Professional"])
    B --> K1["Google data centers"]
    K1 -.-> K1_1("Google")
    K1 -.-> K1_2("Data center")
    B --> K2["Kubernetes"]
    K2 -.-> K2_1("Google")
    K2 -.-> K2_2("Docker")
    B --> K3["Sanal makine"]
    K3 -.-> K3_1("Bilgisayar")
    K3 -.-> K3_2("Bilgisayar bilimi")
```

---

## 1. Google data centers

![Google data centers](../../assets/lessons/google_data_centers.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Google uses large data center facilities to provide their services, which combine large drives, computer nodes organized in aisles of racks, internal and external networking, environmental controls (mainly cooling and humidification control), and operations software (especially as concerns load balancing and fault tolerance).

There is no official data on how many servers are in Google data centers, but Gartner estimated in a July 2016 report that Google at the time had 2.5 million servers. This number is changing as the company expands capacity and refreshes its hardware.

Originally designed in the early 2000s around clusters of commodity personal computers to serve Google Search, the facilities have since evolved into hyperscale campuses powering Google Cloud Platform (GCP), YouTube, and artificial intelligence (AI) workloads. Modern sites integrate custom-designed Tensor Processing Unit (TPU) accelerators, Arm-based CPUs, and optical circuit switching fabrics, operating at a fleet-wide average power usage effectiveness (PUE) of 1.09 as of 2025.

**Maddenin ana başlıkları:** Locations · Hardware · Software · Search infrastructure · Security · Environmental impact

**Komşu kavramlar:**

- [Google](https://en.wikipedia.org/wiki/Google) — Google LLC (also known simply as Google and pronounced or GOO-gəl) is an American multinational technology corporation focused on information technology, online advertising, search engine technology, email, cloud…
- [Data center](https://en.wikipedia.org/wiki/Data_center) — A data center is a facility (typically a building or room) dedicated to housing computer equipment for the storage, manipulation, and transmission of digital information.
- [Fault tolerance](https://en.wikipedia.org/wiki/Fault_tolerance) — Fault tolerance is the ability of a system to contain the propagation of faults (e.g. failed transistor, shorted connector, intermittent data bus). Faults may manifest as errors (e.g. bad data value, missing message)…
- [Gartner](https://en.wikipedia.org/wiki/Gartner) — Gartner, Inc. is an American research and advisory firm focusing on business and technology topics.
- [Google Search](https://en.wikipedia.org/wiki/Google_Search) — Google Search (also known simply as Google) is a search engine operated by Google.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Google_data_centers) · CC BY-SA 4.0 — Görsel: erwinboogert · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Google_datacenter_(2007)_-_panoramio_-_erwinboogert_(2).jpg)*

---

## 2. Kubernetes

![Kubernetes](../../assets/lessons/kubernetes.webp)

Kubernetes (/ˌk(j)uːbərˈnɛtɪs, -ˈneɪtɪs, -ˈneɪtiːz, -ˈnɛtiːz/, genellikle K8s olarak yazılır) yazılım dağıtımını, ölçeklendirmeyi ve yönetimini otomatikleştirmek için açık kaynaklı bir yerleştirme düzenleme sistemidir. Google başlangıçta Kubernetes'i tasarladı, ancak artık Cloud Native Computing Foundation projeyi sürdürmektedir.

Kubernetes, Docker, Containerd ve CRI-O ile çalışmaktadır. Başlangıçta, bir "Dockershim" aracılığıyla yalnızca Docker runtime ile arabirim oluşturdu; ancak, Kasım 2020'den Nisan 2022'ye kadar Kubernetes, kapsayıcıyla Containerd aracılığıyla doğrudan arabirim oluşturma veya Docker'ı Container Runtime Interface (CRI) ile uyumlu bir çalışma zamanı ile değiştirme lehine "shim" kullanımdan kaldırdı. Mayıs 2022'de v1.24'ün yayınlanmasıyla birlikte "Dockershim" tamamen kaldırıldı.

**Maddenin ana başlıkları:** Tarih · Kavramlar · Dağıtımlar · Sürüm çizelgesi

**Komşu kavramlar:**

- [Google](https://tr.wikipedia.org/wiki/Google) — Google LLC, internet araması, çevrim içi bilgi dağıtımı, reklam teknolojileri ve arama motorları için yatırımlar yapan çok uluslu Amerikan şirketidir.
- [Docker](https://tr.wikipedia.org/wiki/Docker) — Docker, bir konteynerleştirme teknolojisi olarak tanımlanır ve yazılım uygulamalarının bağımsız ve izole bir ortamda çalıştırılmasını sağlar.
- [Programlama dili](https://tr.wikipedia.org/wiki/Programlama_dili) — Programlama dili, yazılımcının bir algoritmayı ifade etmek amacıyla, bir bilgisayara ne yapmasını istediğini anlatmasının tektipleştirilmiş yoludur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kubernetes) · CC BY-SA 4.0 — Görsel: Khtan66 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kubernetes.png)*

---

## 3. Sanal makine

![Sanal makine](../../assets/lessons/virtual_machine.webp)

Sanal makine, bilgisayar biliminde programları gerçek bir bilgisayar sistemindeki gibi çalıştıran mekanizmaların yazılım uyarlamasıdır. Sanal Makine, işletim sistemi ile bilgisayar platformu arasında bir sanal ortam yaratır ve bu sanal ortam üzerinde yazılımların çalıştırabilmesine imkân verir.

İlk sanal makine Gerald J. Popek ve Robert P. Goldberg tarafından tanımlanmıştır. Sanal makineler iki grup altında toplanılabilir.

(System virtual machine) bazen (hardware virtual machines) olarak bilinir. İşletim sistemi uygulamalarına destek veren sanal makinelerdir.

(Process virtual machine) tek bir yazılım çalıştırmak için dizayn edilmiş sanal makinelerdir.

Herhangi bir sanal makine tarafından sağlanmış kaynağı kullanmakta olan bir yazılım içinde bulunduğu sanal ortamı kırıp dışına çıkamaz ve bunu sanal makinelerin en önemli karakteristik özelliklerinden biri olarak kabul edebiliriz.

Aşağıdaki sanal makine yazılımları, bilgisayar donanımlarını sanal hâle getirerek konuk işletim sisteminin ana işletim sistemi içinde çalışmasına imkân verir.

Aşağıdaki sanal makine yazılımları android işletim sistemi için tasarlanmıştır.

**Maddenin ana başlıkları:** Tanımı · Sanal makine yazılımları listesi

**Komşu kavramlar:**

- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Bilgisayar bilimi](https://tr.wikipedia.org/wiki/Bilgisayar_bilimi) — Bilgisayar bilimi, bilgisayarların tasarımı ve kullanımı için temel oluşturan teori, deney ve mühendislik çalışmasıdır.
- [Sistem](https://tr.wikipedia.org/wiki/Sistem) — Dizge ya da sistem, birbiriyle etkileşen veya ilişkili olan, bir bütün oluşturan cisim veya varlıkların bileşkesidir.
- [Yazılım](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m) — Yazılım, değişik ve çeşitli görevler yapma amaçlı tasarlanmış elektronik aygıtların birbirleriyle haberleşebilmesini ve uyumunu sağlayarak görevlerini ya da kullanılabilirliklerini geliştirmeye yarayan makine…
- [Platform](https://tr.wikipedia.org/wiki/Platform)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Sanal_makine) · CC BY-SA 4.0 — Görsel: Software: Haiku, Inc. and Red Hat, Inc. Screenshot: VulcanSphere · GPL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Virt-manager_3.2.0_QEMU_KVM_screenshot.png)*

---

## 📝 Çalışma Soruları

1. **Google data centers** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Google data centers** maddesinin «Locations» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Google data centers** ile **Google** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Kubernetes** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Kubernetes** maddesinin «Tarih» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Kubernetes** ile **Google** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Sanal makine** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Sanal makine** maddesinin «Tanımı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Sanal makine** ile **Bilgisayar** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Google data centers**, **Kubernetes**, **Sanal makine** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Google Cloud Professional Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Google Cloud Professional: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Google Cloud Professional: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Google Cloud Professional: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Google Cloud Professional: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Google Cloud Professional: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Google Cloud Professional: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
