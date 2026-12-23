[← Fakülte Ana Sayfası](../README.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md) · [🗂️ Müfredat İndeksi](../../SUMMARY.md)

# 💻 Bilişim Sistemleri Mühendisliği

> *“Basitlik ve güvenilirlik, mühendislik zarafetinin ayrılmaz iki yüzüdür.” — **Edsger W. Dijkstra***

**Bilişim Sistemleri Mühendisliği**, **Mühendislik & İleri Teknoloji Bilimleri** çatısı altında **Bilişim ve Hesaplamalı Sistemler** odağında yapılandırılmış 7 kademeli (`00–06`) ZEHRA disiplinidir. Bu bölüm; terminoloji ve hazırlık aşamasından çekirdek kurama, ileri uzmanlık projelerinden lisansüstü araştırma metodolojisine ve uluslararası endüstriyel standartlara kadar kesintisiz bir öğrenme omurgası sunar.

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

1. **Aşama 1 — Temel & Hazırlık (`00–01`):** Bilişim Sistemleri Mühendisliği terminolojisine, gösterim standartlarına ve temel aksiyomlara tam hakimiyet.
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

- **Veri merkezi** — Veri merkezi (İngilizce: data center), bilgisayar sistemleri ile telekomünikasyon ve veri ambarı sistemleri gibi ek sistemleri barındıran bir tesistir.
- **Bilgi sistemi** — Bilgi sistemi; bilgiyi toplamak, işlemek, depolamak ve dağıtmak için tasarlanmış biçimsel, sosyoteknik ve örgütsel bir sistemdir.
- **Sunucu** — Sunucu (İngilizce: server), bilişim alanında "istemci" denilen diğer program ve cihazlara çeşitli işlevler sunan bilgisayar donanımları veya yazılımlarıdır.
- **Bilgisayar ağı** — Bilgisayar ağı, küçük bir alan içerisindeki veya uzak mesafelerdeki bilgisayarların ve/veya iletişim cihazını iletişim hatları aracılığıyla birbirine bağlandığı, dolayısıyla bilgi ve sistem kaynaklarının farklı…

Tamamı: [KAVRAM_DOSYASI.md](KAVRAM_DOSYASI.md)
<!-- /uaos:kavram -->

<!-- uaos:arastirma -->
## 📡 Araştırma Gündemi

**Veri merkezi** alanında 2020'den beri en çok atıf alan çalışmalardan üçü:

- [Recalibrating global data center energy-use estimates](https://doi.org/10.1126/science.aba3758) — Eric R. Masanet, Arman Shehabi, Nuoa Lei ve 2 diğer. *Science*, 2020 · 2.562 atıf
- [Database Resources of the National Genomics Data Center, China National Center for Bioinformation in 2022](https://doi.org/10.1093/nar/gkab951) — CNCB-NGDC Members and Partners, Yongbiao Xue, Yīmíng Bào ve 97 diğer. *Nucleic Acids Research*, 2021 · 1.084 atıf
- [The Johns Hopkins University Center for Systems Science and Engineering COVID-19 Dashboard: data collection process, challenges faced, and lessons learned](https://doi.org/10.1016/s1473-3099(22)00434-0) — Ensheng Dong, Jeremy D. Ratcliff, Tamara D Goyea ve 15 diğer. *The Lancet Infectious Diseases*, 2022 · 802 atıf

Tam liste ve okuma önerileri: [ARASTIRMA_GUNDEMI.md](ARASTIRMA_GUNDEMI.md)
<!-- /uaos:arastirma -->

<!-- uaos:atlas -->
## 🖼️ Görsel Atlas

Bu bölümün derslerine yerleştirilen kavram görselleri. Künyeler: [assets/lessons/CREDITS.md](../../assets/lessons/CREDITS.md)

| [![Veri merkezi](../../assets/lessons/data_center.webp)](https://tr.wikipedia.org/wiki/Veri_merkezi) | [![Bilgi sistemi](../../assets/lessons/information_system.webp)](https://tr.wikipedia.org/wiki/Bilgi_sistemi) | [![Sunucu](../../assets/lessons/server_computing.webp)](https://tr.wikipedia.org/wiki/Sunucu_%28bili%C5%9Fim%29) | [![Bilgisayar ağı](../../assets/lessons/computer_network.webp)](https://tr.wikipedia.org/wiki/Bilgisayar_a%C4%9F%C4%B1) |
| :---: | :---: | :---: | :---: |
| **Veri merkezi** | **Bilgi sistemi** | **Sunucu** | **Bilgisayar ağı** |
<!-- /uaos:atlas -->
