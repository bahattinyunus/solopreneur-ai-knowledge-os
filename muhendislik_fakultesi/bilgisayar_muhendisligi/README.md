[← Fakülte Ana Sayfası](../README.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md) · [🗂️ Müfredat İndeksi](../../SUMMARY.md)

# 💻 Bilgisayar Mühendisliği

> *“Bilgisayar bilimi, en az teleskopların astronomi ile ilgili olduğu kadar bilgisayarlarla ilgilidir.”* — **Edsger W. Dijkstra**

**Bilgisayar Mühendisliği**, hesaplama teorisinin soyut matematiksel sınırlarını silikon mimarisi, işletim sistemleri ve dağıtık ağ protokolleriyle birleştiren temel mühendislik disiplinidir. ZEHRA çatısı altında bu bölüm; Turing makinelerinden çok çekirdekli işlemci boru hatlarına, derleyici tasarımından hata toleranslı küresel dağıtık sistemlere uzanan epistemik omurgayı temsil eder.

---

## 🏛️ Epistemik Çekirdek ve Tasarım İlkeleri

- **Soyutlama Katmanları (Abstraction Stack):** Transistör fiziğinden kapı mantığına, ISA'dan çekirdek uzayına ve dağıtık konsensüse kadar her katmanda deterministik arayüzler kurmak.
- **Zaman–Uzay ve İletişim Karmaşıklığı:** Algoritmik karmaşıklığı ($\mathcal{O}$-notasyonu) önbellek yerelliği, bellek hiyerarşisi ve ağ gecikmesiyle birlikte optimize etmek.
- **Hata Toleransı ve Doğrulanabilirlik:** Kısmi arızalar, yarış koşulları ve Bizans hataları altında sistem değişmezlerini (invariants) matematiksel olarak korumak.

---

## 📂 7 Katmanlı Çekirdek Müfredat Mimarisi

| Katman | Çekirdek Konular | Hedeflenen Yetkinlik | Çıktı / Teslimat |
| :--- | :--- | :--- | :--- |
| [00 — Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/) | Teknik İngilizce, Git/Linux iş akışı, LaTeX, algoritmik problem çözme | Birincil literatürü okuma ve tekrarlanabilir kod ortamı kurma | Kurulum rehberi & teknik özet raporu |
| [01 — Temel Bilimler ve Giriş](01_Temel_Bilimler_ve_Giris/) | Ayrık Matematik, Lineer Cebir, Olasılık, Sayısal Mantık, C ile Programlama | Hesaplamalı modelleri formal olarak kurma ve düşük seviye bellek yönetimi | Mantık devre simülasyonu & C bellek ayırıcı |
| [02 — Alan Dersleri](02_Alan_Dersleri/) | Veri Yapıları, Algoritmalar, Bilgisayar Mimarisi, İşletim Sistemleri, Ağlar, VTYS | Çekirdek zamanlama, sanal bellek, B-Tree/LSM indeksleme ve TCP/IP analizi | Mini Unix kabuğu / RISC-V CPU prototipi |
| [03 — Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/) | Derleyiciler (LLVM), Dağıtık Sistemler, GPU/Paralel Hesaplama, Rust Sistemleri | Çok iş parçacıklı eşzamanlılık, kilit-siz veri yapıları ve kod üretimi | LLVM geçişi veya paralel işleme motoru |
| [04 — Araştırma ve Bitirme](04_Arastirma_ve_Bitirme/) | Konsensüs protokolleri, CAP/PACELC teoremleri, durum makinesi replikasyonu | Dağıtık sistemlerde güvenlik (safety) ve canlılık (liveness) ispatı | Monograf & Raft/Paxos küme uygulaması |
| [05 — Lisansüstü ve Akademik Kariyer](05_Lisansustu_ve_Akademik_Kariyer/) | Biçimsel Doğrulama (TLA+), Sistem Makalesi Okuma (SOSP/OSDI), Tez Metodolojisi | Hakemli sistem değerlendirmesi, kıyaslama (benchmark) ve literatür sentezi | TLA+ spesifikasyonu & araştırma önerisi |
| [06 — Sertifikasyon ve Endüstriyel Standartlar](06_Sertifikasyon_ve_Endustriyel_Standartlar/) | POSIX, IEEE 754, CNCF/Kubernetes, CKA/AWS SAA, ISO/IEC 25010 | Üretim ortamı gözlemlenebilirliği, SRE pratikleri ve standart uyumluluğu | Üretim mimarisi denetimi & SRE runbook |

---

## 🧭 Kademeli Yetkinlik ve Laboratuvar Yol Haritası

1. **Aşama 1 — Temel ve Silikon Sınırı (`00–01`):** C ile işaretçi aritmetiği, sanal bellek temelleri, mantık kapılarından tek-döngü (single-cycle) işlemci taslağına geçiş ve ayrık matematiksel ispat disiplini.
2. **Aşama 2 — Çekirdek ve Sistem Omurgası (`02`):** Süreç/iş parçacığı zamanlayıcıları, dosya sistemleri, B-Tree / LSM-Tree depolama motorları ve soket düzeyinde güvenilir aktarım protokollerinin sıfırdan inşası.
3. **Aşama 3 — Paralellik, Derleyici ve Dağıtık Mimari (`03–04`):** Çok düğümlü kümelerde ağ bölünmesi altında tutarlılık (Raft, Multi-Paxos, PBFT), kilitsiz eşzamanlılık ve LLVM IR optimizasyonu.
4. **Aşama 4 — Doğrulama ve Üretim Standardı (`05–06`):** TLA+ ile durum uzayı model kontrolü, eBPF tabanlı çekirdek telemetrisi ve SRE hata bütçesi (error budget) mühendisliği.

---

## 🔬 Öne Çıkan Araştırma Monografı

> [!IMPORTANT]
> **Ana Araştırma Raporu:** [🌐 Dağıtık Sistemler, Konsensüs Protokolleri (Paxos, Raft, BFT) ve CAP Teoremi Mimarisi](./04_Arastirma_ve_Bitirme/arastirma_dagitik_sistemler_ve_konsensus_protokolleri.md)
>
> Asenkron ağlarda FLP imkansızlık sonucunu, PACELC ödünleşimlerini, Raft lider seçimi/log replikasyonu mekaniklerini, PBFT eşiklerini ($N \ge 3f + 1$) ve TLA+ ile biçimsel doğrulama pratiklerini ele alır.

---

## 📚 Kanonik Kaynaklar ve Açık Kaynak Araç Seti

### Temel Ders Kitapları ve Başvuru Eserleri
- **Donald E. Knuth** — *The Art of Computer Programming (Vol. 1–4A)*: Algoritmik analiz ve veri yapılarının temel ansiklopedisi.
- **Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein** — *Introduction to Algorithms (CLRS)*: Asimptotik analiz, çizge ve dinamik programlama kanonu.
- **David A. Patterson & John L. Hennessy** — *Computer Organization and Design (RISC-V Edition)*: Donanım–yazılım arayüzü ve boru hattı mimarisi.
- **Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau** — *Operating Systems: Three Easy Pieces (OSTEP)*: Sanallaştırma, eşzamanlılık ve kalıcılık temelleri.
- **Martin Kleppmann** — *Designing Data-Intensive Applications*: Dağıtık veri depoları, replikasyon ve konsensüs mimarisi.
- **Alfred V. Aho, Monica S. Lam, Ravi Sethi, Jeffrey D. Ullman** — *Compilers: Principles, Techniques, and Tools*: Sözcüksel analizden kod üretimine derleyici teorisi.

### Açık Kaynak Laboratuvar ve Araç Yığını
- **Diller & Derleyiciler:** `GCC / Clang`, `LLVM`, `Rust (cargo)`, `C++23`, `Python`
- **Sistem & Donanım Simülasyonu:** `QEMU`, `RARS / Spike (RISC-V)`, `Verilator`, `Docker / containerd`
- **Gözlemlenebilirlik & Biçimsel Doğrulama:** `GDB / LLDB`, `perf`, `eBPF / bpftrace`, `TLA+ Toolbox`, `Wireshark`

---

## 🎯 İleri Uzmanlaşma Odakları (Specialization Tracks)

| Odak Alanı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Sistem & Çekirdek Mimarisi** | Sanal bellek, dosya sistemleri, I/O zamanlayıcıları | `io_uring` / eBPF tabanlı düşük gecikmeli I/O motoru |
| **Dağıtık Veri & Konsensüs** | Durum makinesi replikasyonu, parçalı veri tabanları | TLA+ ile doğrulanmış Raft tabanlı anahtar-değer deposu |
| **Derleyiciler & Dil Tasarımı** | SSA optimizasyonları, tip çıkarımı, hedef kod üretimi | LLVM tabanlı özel ara dil (IR) optimizasyon geçişi |
| **Donanım & RISC-V Tasarımı** | Boru hattı tehlikeleri, önbellek tutarlılığı (MESI) | Verilator ile simüle edilmiş 5 aşamalı RISC-V çekirdeği |

---

## 🌉 Disiplinlerarası ZEHRA Köprüleri

- [📐 Matematik](../../fen_fakultesi/matematik/README.md) — Ayrık yapılar, kategori teorisi ve biçimsel ispat temelleri
- [⚛️ Kuantum Mühendisliği](../../disiplinlerarasi_alanlar/kuantum_muhendisligi/README.md) — Kuantum kapı devreleri ve post-klasik hesaplama modelleri
- [🧠 Zihin Mimarisi](../../ortak_dersler_ve_yetkinlikler/zihin_mimarisi/README.md) — İlk ilkeler düşüncesi, bilişsel sistem tasarımı ve bilgi grafikleri

---

> [!TIP]
> Bu bölüm altına yeni bir ders veya çalışma notu eklerken kök dizindeki [templates/COURSE_TEMPLATE.md](../../templates/COURSE_TEMPLATE.md) şablonunu kopyalayıp ilgili katman klasörüne yerleştirin.

<!-- uaos:kavram -->
## 🧩 Kavram Dosyası

Bölümün çekirdek kavramları tek sayfada: tanım, ana başlıklar, komşu kavramlar ve çalışma soruları.

- **Bilgisayar mühendisliği** — Bilgisayar mühendisliği, bilgisayar sistemlerinin tasarımı, geliştirilmesi, analizi ve uygulanmasıyla ilgilenen mühendislik dalıdır.
- **Mikroişlemci** — Mikroişlemci (genellikle kısaltma olarak µP kullanılır), bir merkezî işlem biriminin (CPU) tüm mantıksal ve aritmetik işlevlerini tek bir yarı iletken tümleşik devrede (entegre devre / IC) toplayan programlanabilir…
- **Anakart** — Anakart (İngilizce: mainboard, motherboard, baseboard, system board veya planar board), çağdaş bir bilgisayar gibi karmaşık bir elektronik sistemin birincil ve en merkezî baskılı devre kartıdır.
- **Mantık kapısı** — Mantık kapısı (İngilizce: logic gate), girişlerindeki mantık değerlerine bir Boole işlemi uygulayıp sonucu çıkışında veren devredir; sayısal devrelerin temel yapı taşıdır.

Tamamı: [KAVRAM_DOSYASI.md](KAVRAM_DOSYASI.md)
<!-- /uaos:kavram -->

<!-- uaos:arastirma -->
## 📡 Araştırma Gündemi

**Bilgisayar mühendisliği** alanında 2020'den beri en çok atıf alan çalışmalardan üçü:

- [LAMMPS - a flexible simulation tool for particle-based materials modeling at the atomic, meso, and continuum scales](https://doi.org/10.1016/j.cpc.2021.108171) — Aidan Patrick Thompson, Hasan Metin Aktulga, Richard A. Berger ve 12 diğer. *Computer Physics Communications*, 2021 · 15.298 atıf
- [Scalable molecular dynamics on CPU and GPU architectures with NAMD](https://doi.org/10.1063/5.0014475) — James C. Phillips, David J. Hardy, Julio D. C. Maia ve 20 diğer. *The Journal of Chemical Physics*, 2020 · 3.482 atıf
- [Q uantum ESPRESSO toward the exascale](https://doi.org/10.1063/5.0005082) — Paolo Giannozzi, Oscar Baseggio, Pietro Bonfà ve 12 diğer. *The Journal of Chemical Physics*, 2020 · 2.536 atıf

Tam liste ve okuma önerileri: [ARASTIRMA_GUNDEMI.md](ARASTIRMA_GUNDEMI.md)
<!-- /uaos:arastirma -->

<!-- uaos:atlas -->
## 🖼️ Görsel Atlas

Bu bölümün derslerine yerleştirilen kavram görselleri. Künyeler: [assets/lessons/CREDITS.md](../../assets/lessons/CREDITS.md)

| [![Bilgisayar mühendisliği](../../assets/lessons/computer_engineering.webp)](https://tr.wikipedia.org/wiki/Bilgisayar_m%C3%BChendisli%C4%9Fi) | [![Mikroişlemci](../../assets/lessons/microprocessor.webp)](https://tr.wikipedia.org/wiki/Mikroi%C5%9Flemci) | [![Anakart](../../assets/lessons/motherboard.webp)](https://tr.wikipedia.org/wiki/Anakart) | [![Mantık kapısı](../../assets/lessons/logic_gate.webp)](https://tr.wikipedia.org/wiki/Mant%C4%B1k_kap%C4%B1s%C4%B1) |
| :---: | :---: | :---: | :---: |
| **Bilgisayar mühendisliği** | **Mikroişlemci** | **Anakart** | **Mantık kapısı** |
<!-- /uaos:atlas -->
