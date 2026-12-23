[← Fakülte Ana Sayfası](../README.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md) · [🗂️ Müfredat İndeksi](../../SUMMARY.md)

# 💻 Adli Bilişim Mühendisliği

> *“Basitlik ve güvenilirlik, mühendislik zarafetinin ayrılmaz iki yüzüdür.” — **Edsger W. Dijkstra***

**Adli Bilişim Mühendisliği**, **Mühendislik & İleri Teknoloji Bilimleri** çatısı altında **Bilişim ve Hesaplamalı Sistemler** odağında yapılandırılmış 7 kademeli (`00–06`) ZEHRA disiplinidir. Bu bölüm; terminoloji ve hazırlık aşamasından çekirdek kurama, ileri uzmanlık projelerinden lisansüstü araştırma metodolojisine ve uluslararası endüstriyel standartlara kadar kesintisiz bir öğrenme omurgası sunar.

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

1. **Aşama 1 — Temel & Hazırlık (`00–01`):** Adli Bilişim Mühendisliği terminolojisine, gösterim standartlarına ve temel aksiyomlara tam hakimiyet.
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

- **Adli bilişim** — Adli bilişim, elektromanyetik ve elektrooptik ortamlarda muhafaza edilen veya bu ortamlarca iletilen ses, görüntü, veri, bilgi veya bunların birleşiminden oluşan her türlü bilişim nesnesinin, mahkemede sayısal delil…
- **Sabit disk sürücüsü** — Sabit disk sürücüsü ya da hard disk kısaca HDD veri depolanması amacı ile kullanılan manyetik kayıt ortamı.
- **Forensic disk controller** — A forensic disk controller or hardware write-block device is a specialized type of computer hard disk controller made for the purpose of gaining read-only access to computer hard drives without the risk of damaging the…
- **Hex editörü** — Bir hex düzenleyici [hex editör] (veya ikili dosya düzenleyici veya bayt düzenleyici), bir bilgisayar dosyası oluşturan temel ikili verilerinin değiştirilmesine izin veren bir bilgisayar programıdır. 'Hex' adı, ikili…

Tamamı: [KAVRAM_DOSYASI.md](KAVRAM_DOSYASI.md)
<!-- /uaos:kavram -->

<!-- uaos:arastirma -->
## 📡 Araştırma Gündemi

**Adli bilişim** alanında 2020'den beri en çok atıf alan çalışmalardan üçü:

- [A Survey on the Internet of Things (IoT) Forensics: Challenges, Approaches, and Open Issues](https://doi.org/10.1109/comst.2019.2962586) — Maria Stoyanova, Yannis Nikoloudakis, Spyros Panagiotakis ve 2 diğer. *IEEE Communications Surveys & Tutorials*, 2020 · 1.068 atıf
- [Digital Transformation and Cybersecurity Challenges for Businesses Resilience: Issues and Recommendations](https://doi.org/10.3390/s23156666) — Saqib Saeed, Salha A. Altamimi, Norah A. Alkayyal ve 2 diğer. *Sensors*, 2023 · 770 atıf
- [Internet of Things: Evolution, Concerns and Security Challenges](https://doi.org/10.3390/s21051809) — Parushi Malhotra, Yashwant Prasad Singh, Pooja Anand ve 3 diğer. *Sensors*, 2021 · 363 atıf

Tam liste ve okuma önerileri: [ARASTIRMA_GUNDEMI.md](ARASTIRMA_GUNDEMI.md)
<!-- /uaos:arastirma -->

<!-- uaos:atlas -->
## 🖼️ Görsel Atlas

Bu bölümün derslerine yerleştirilen kavram görselleri. Künyeler: [assets/lessons/CREDITS.md](../../assets/lessons/CREDITS.md)

| [![Adli bilişim](../../assets/lessons/digital_forensics.webp)](https://tr.wikipedia.org/wiki/Adli_bili%C5%9Fim) | [![Sabit disk sürücüsü](../../assets/lessons/hard_disk_drive.webp)](https://tr.wikipedia.org/wiki/Sabit_disk_s%C3%BCr%C3%BCc%C3%BCs%C3%BC) | [![Forensic disk controller](../../assets/lessons/write_blocker.webp)](https://en.wikipedia.org/wiki/Forensic_disk_controller) | [![Hex editörü](../../assets/lessons/hex_editor.webp)](https://tr.wikipedia.org/wiki/Hex_edit%C3%B6r%C3%BC) |
| :---: | :---: | :---: | :---: |
| **Adli bilişim** | **Sabit disk sürücüsü** | **Forensic disk controller** | **Hex editörü** |
<!-- /uaos:atlas -->
