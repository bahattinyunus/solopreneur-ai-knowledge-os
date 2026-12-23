[← Fakülte Ana Sayfası](../README.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md) · [🗂️ Müfredat İndeksi](../../SUMMARY.md)

# 💻 Modelleme ve Simülasyon

> *“Basitlik ve güvenilirlik, mühendislik zarafetinin ayrılmaz iki yüzüdür.” — **Edsger W. Dijkstra***

**Modelleme ve Simülasyon**, **Mühendislik & İleri Teknoloji Bilimleri** çatısı altında **Bilişim ve Hesaplamalı Sistemler** odağında yapılandırılmış 7 kademeli (`00–06`) ZEHRA disiplinidir. Bu bölüm; terminoloji ve hazırlık aşamasından çekirdek kurama, ileri uzmanlık projelerinden lisansüstü araştırma metodolojisine ve uluslararası endüstriyel standartlara kadar kesintisiz bir öğrenme omurgası sunar.

---

## 🏛️ Epistemik Çekirdek ve Tasarım İlkeleri

- **Soyutlama ve Arayüz Sözleşmeleri:** Karmaşık donanım, ağ ve yazılım katmanlarını deterministik arayüzlerle ayrıştırarak bakım ve ölçeklenebilirlik sağlamak.
- **Algoritmik ve Kaynak Verimliliği:** Zaman-bellek karmaşıklığını ($\mathcal{O}$-notasyonu) gecikme, bant genişliği ve enerji bütçesiyle birlikte optimize etmek.
- **Doğrulanabilirlik ve Güvenlik:** Biçimsel yöntemler, otomatik test piramidi ve tehdit modellemesiyle sistem değişmezlerini güvenceye almak.

---

## 📂 7 Katmanlı Çekirdek Müfredat Mimarisi

| Katman | Çekirdek Modül | Hedeflenen Yetkinlik | Çıktı / Teslimat |
| :--- | :--- | :--- | :--- |
| [00 — Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/) | TR/EN terminoloji, notasyon, okuma stratejisi ve önkoşullar | Birincil literatürü okuma ve ortam kurulumu | Terminoloji sözlüğü & hazırlık listesi |
| [01 — Temel Bilimler ve Giriş](01_Temel_Bilimler_ve_Giris/) | Aksiyomatik çerçeve, temel ilkeler ve giriş problemleri | Kavramsal ve nicel temelin sağlamlaştırılması | İlke analizi & başlangıç uygulaması |
| [02 — Alan Dersleri](02_Alan_Dersleri/) | 14 haftalık çekirdek müfredat, akış diyagramı ve vaka/lab | Ana araç setiyle bağımsız problem çözümü | Laboratuvar / klinik / saha çıktısı |
| [03 — Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/) | Uzmanlaşma hatları, mimari/proje tasarımı ve ödünleşim | Karmaşık senaryolarda ileri sentez | Proje tasarım ve doğrulama dosyası |
| [04 — Araştırma ve Bitirme](04_Arastirma_ve_Bitirme/) | Araştırma metodolojisi, açık problemler ve bitirme tezi | Bilimsel/uygulamalı soru üretimi ve kanıt sentezi | Bitirme projesi & araştırma raporu |
| [05 — Lisansüstü ve Akademik Kariyer](05_Lisansustu_ve_Akademik_Kariyer/) | Amiral dergiler, literatür okuma ve yayın metodolojisi | Hakemli değerlendirme ve akademik proje yazımı | Literatür sentezi & araştırma önerisi |
| [06 — Sertifikasyon ve Endüstriyel Standartlar](06_Sertifikasyon_ve_Endustriyel_Standartlar/) | Küresel standartlar, sertifikalar, kariyer ve portfolyo | Mesleki yetkinlik ve üretim/kalite uyumu | Standart uyumlu portfolyo dosyası |

---

## 🧭 Kademeli Yetkinlik Yol Haritası

1. **Aşama 1 — Temel & Hazırlık (`00–01`):** Modelleme ve Simülasyon terminolojisine, gösterim standartlarına ve temel aksiyomlara tam hakimiyet.
2. **Aşama 2 — Çekirdek Uygulama (`02`):** 14 haftalık ana müfredatın kavram, diyagram ve uygulamalı laboratuvar/vaka çıktılarıyla tamamlanması.
3. **Aşama 3 — İleri Uzmanlık & Araştırma (`03–04`):** Seçilen odak alanında uçtan uca tasarım, doğrulama ve bitirme çalışması.
4. **Aşama 4 — Akademik & Endüstriyel Ustalık (`05–06`):** Güncel literatür sentezi, küresel standart uyumu ve doğrulanabilir kariyer portfolyosu.

---

## 📚 Kanonik Kaynaklar ve Araç Seti

### Temel Ders Kitapları ve Başvuru Eserleri
- **Martin Kleppmann** — *Designing Data-Intensive Applications*: Dağıtık veri sistemleri, replikasyon ve güvenilirlik mimarisi.
- **Thomas H. Cormen et al.** — *Introduction to Algorithms (CLRS)*: Algoritmik analiz ve temel veri yapıları kanonu.
- **Ian Sommerville / R. Pressman** — *Software Engineering*: Süreç modelleri, gereksinim ve kalite güvence temelleri.
- **James F. Kurose & Keith W. Ross** — *Computer Networking: A Top-Down Approach*: Uygulamadan fiziksel katmana ağ mimarisi.

### Açık Kaynak ve Sektörel Araç Yığını
- **Geliştirme & Otomasyon:** `Git`, `Linux/POSIX`, `Docker`, `Python`, `Go/Rust`, `GitHub Actions`
- **Veri & Gözlemlenebilirlik:** `PostgreSQL`, `Redis`, `Prometheus`, `Grafana`, `OpenTelemetry`
- **Güvenlik & Doğrulama:** `Wireshark`, `pytest`, `k6`, `OWASP ZAP`, `Trivy`, `Terraform`

---

## 🎯 İleri Uzmanlaşma Odakları (Specialization Tracks)

| Odak Alanı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Çekirdek & Sistem Mimarisi** | Düşük gecikmeli I/O, bellek güvenliği ve işletim sistemi katmanı | Kıyaslanmış sistem prototipi |
| **Bulut Yerel & Dağıtık Altyapı** | Çok bölgeli yüksek erişilebilirlik, orkestrasyon ve SRE | IaC ile kurulu dayanıklı küme |
| **Veri & Uygulamalı Zeka** | Büyük ölçekli veri akışları, model eğitimi ve değerlendirme | Üretime hazır ML/veri hattı |
| **Güvenlik & Adli Analiz** | Tehdit tespiti, güvenli kodlama ve olay müdahale otomasyonu | Tehdit modeli & sertleştirme raporu |

---

## 🌉 Disiplinlerarası ZEHRA Köprüleri

- [Bilgisayar Mühendisliği](../../muhendislik_fakultesi/bilgisayar_muhendisligi/README.md) — Çekirdek sistem mimarisi, işletim sistemleri ve algoritmalar
- [Yazılım Mühendisliği](../../muhendislik_fakultesi/yazilim_muhendisligi/README.md) — Büyük ölçekli tasarım, test ve yaşam döngüsü yönetimi
- [Yapay Zeka ve Veri Mühendisliği](../../muhendislik_fakultesi/yapay_zeka_ve_veri_muhendisligi/README.md) — İstatistiksel öğrenme ve veri hattı otomasyonu
- [Matematik](../../fen_fakultesi/matematik/README.md) — Ayrık yapılar, olasılık ve biçimsel ispat temelleri

---

> [!TIP]
> Bu bölüm altına yeni bir ders veya çalışma notu eklerken kök dizindeki [templates/COURSE_TEMPLATE.md](../../templates/COURSE_TEMPLATE.md) şablonunu kopyalayıp ilgili katman klasörüne yerleştirin.

<!-- uaos:kavram -->
## 🧩 Kavram Dosyası

Bölümün çekirdek kavramları tek sayfada: tanım, ana başlıklar, komşu kavramlar ve çalışma soruları.

- **Bilgisayar simülasyonu** — Bilgisayar simülasyonu bir bilgisayar tarafından Matematiksel modelleme yöntemi ile, gerçek veya fiziksel dünyanın tahmini için modellenmesidir.
- **Hesaplamalı akışkanlar dinamiği** — Hesaplamalı akışkanlar dinamiği (HAD), nümerik analiz ve veri yapıları kullanarak akışkan akışı problemlerini analiz eden ve çözmeye çalışan akışkanlar mekaniğinin bir dalıdır.
- **Uçuş simülatörü** — Uçuş simülatörü, pilot eğitimi, tasarımı veya diğer amaçlar için uçak uçuşunu ve uçtuğu ortamı yapay olarak yeniden yaratan bir simülatördür.
- **Ajan tabanlı modelleme** — Bir ajan tabanlı modelleme (Agent-based model, ABM), sistem üzerindeki etkilerini bir bütün olarak değerlendirmek amacıyla özerk temsilcilerin (kuruluşlar veya gruplar gibi bireysel veya toplu varlıklar) eylemlerini ve…

Tamamı: [KAVRAM_DOSYASI.md](KAVRAM_DOSYASI.md)
<!-- /uaos:kavram -->

<!-- uaos:arastirma -->
## 📡 Araştırma Gündemi

**Bilgisayar simülasyonu** alanında 2020'den beri en çok atıf alan çalışmalardan üçü:

- [Quantum simulation of 2D antiferromagnets with hundreds of Rydberg atoms](https://doi.org/10.1038/s41586-021-03585-1) — Pascal Scholl, Michael Schuler, Hannah Williams ve 9 diğer. *Nature*, 2021 · 1.041 atıf
- [Dedalus: A flexible framework for numerical simulations with spectral methods](https://doi.org/10.1103/physrevresearch.2.023068) — Keaton J. Burns, Geoffrey M. Vasil, Jeffrey S. Oishi ve 2 diğer. *Physical Review Research*, 2020 · 780 atıf
- [Qulacs: a fast and versatile quantum circuit simulator for research purpose](https://doi.org/10.22331/q-2021-10-06-559) — Yasunari Suzuki, Yoshiaki Kawase, Yuya Masumura ve 17 diğer. *Quantum*, 2021 · 501 atıf

Tam liste ve okuma önerileri: [ARASTIRMA_GUNDEMI.md](ARASTIRMA_GUNDEMI.md)
<!-- /uaos:arastirma -->

<!-- uaos:atlas -->
## 🖼️ Görsel Atlas

Bu bölümün derslerine yerleştirilen kavram görselleri. Künyeler: [assets/lessons/CREDITS.md](../../assets/lessons/CREDITS.md)

| [![Bilgisayar simülasyonu](../../assets/lessons/computer_simulation.webp)](https://tr.wikipedia.org/wiki/Bilgisayar_sim%C3%BClasyonu) | [![Hesaplamalı akışkanlar dinamiği](../../assets/lessons/computational_fluid_dynamics.webp)](https://tr.wikipedia.org/wiki/Hesaplamal%C4%B1_ak%C4%B1%C5%9Fkanlar_dinami%C4%9Fi) | [![Uçuş simülatörü](../../assets/lessons/flight_simulator.webp)](https://tr.wikipedia.org/wiki/U%C3%A7u%C5%9F_sim%C3%BClat%C3%B6r%C3%BC) | [![Ajan tabanlı modelleme](../../assets/lessons/agent_based_model.webp)](https://tr.wikipedia.org/wiki/Ajan_tabanl%C4%B1_modelleme) |
| :---: | :---: | :---: | :---: |
| **Bilgisayar simülasyonu** | **Hesaplamalı akışkanlar dinamiği** | **Uçuş simülatörü** | **Ajan tabanlı modelleme** |
<!-- /uaos:atlas -->
