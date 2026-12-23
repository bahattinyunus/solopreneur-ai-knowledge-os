[← Fakülte Ana Sayfası](../README.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md) · [🗂️ Müfredat İndeksi](../../SUMMARY.md)

# 🛡️ Yazılım Mühendisliği

> *“Program testi yalnızca hataların varlığını gösterebilir; yokluğunu asla kanıtlayamaz.”* — **Edsger W. Dijkstra**

**Yazılım Mühendisliği**, karmaşık sosyo-teknik gereksinimleri biçimsel spesifikasyonlar, modüler mimari sınırlar, evrimleşebilir veri sözleşmeleri ve doğrulanabilir kalite güvencesiyle büyük ölçekli sistemlere dönüştüren mühendislik disiplinidir. ZEHRA çatısı altında bu bölüm; biçimsel diller ve otomata teorisinden alan güdümlü tasarıma (DDD), TLA+ durum uzayı model kontrolünden görev-kritik dağıtık sistem güvenilirliğine uzanan mimari omurgayı temsil eder.

---

## 🏛️ Epistemik Çekirdek ve Mimari İlkeler

- **Biçimsel Spesifikasyon ve Değişmezler (Invariants):** Sistemin güvenlik (*safety*) ve canlılık (*liveness*) özelliklerini kod yazılmadan önce zamansal mantıkla tanımlayıp model kontrolüne tabi tutmak.
- **Bağlam Sınırları ve Evrimsel Mimari:** Yüksek iç bağlılık (cohesion), düşük bağımlılık (coupling) ve fitness fonksiyonlarıyla değişime dirençli değil, değişimle güçlenen mimariler kurmak.
- **Sürekli Doğrulama ve Gözlemlenebilirlik:** Özellik tabanlı testler (property-based testing), kaos mühendisliği ve yapılandırılmış telemetri ile üretim davranışını sürekli kanıtlamak.

---

## 📂 7 Katmanlı Çekirdek Müfredat Mimarisi

| Katman | Çekirdek Konular | Hedeflenen Yetkinlik | Çıktı / Teslimat |
| :--- | :--- | :--- | :--- |
| [00 — Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/) | Teknik İngilizce, Git iş akışları, ADR (Architecture Decision Records), Markdown | Mimari karar kaydı yazma ve dağıtık takım iş birliği | İlk ADR dokümanı & Git monorepo şablonu |
| [01 — Temel Bilimler ve Giriş](01_Temel_Bilimler_ve_Giris/) | [Algoritmalar](01_Temel_Bilimler_ve_Giris/algoritma/), Ayrık Mantık, [İktisadi Temeller](01_Temel_Bilimler_ve_Giris/iktisat/), Tip Kuramı | Karmaşıklık analizi, maliyet-fayda muhakemesi ve sağlam programlama | Algoritma kıyaslama paketi & teknik fizibilite |
| [02 — Alan Dersleri](02_Alan_Dersleri/) | Biçimsel Diller ve Otomata, Yazılım Tasarım Mimarisi, Sistem Programlama, İşletim Sistemleri, [VTYS](02_Alan_Dersleri/veri_tabani_yonetimi/), [Betik Diller](02_Alan_Dersleri/betik_diller/) | Durum makineleri, Hexagonal/DDD mimari ve işlem (transaction) tutarlılığı | DDD tabanlı modüler sistem prototipi & DFA/NFA motoru |
| [03 — Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/) | Mikroservisler & Olay Güdümlü Mimari, DevSecOps, Özellik Tabanlı Test, Kaos Testi | Saga/Outbox desenleri, sözleşme testi (contract testing) ve CI/CD | Olay güdümlü dağıtık uygulama & kaos testi raporu |
| [04 — Araştırma ve Bitirme](04_Arastirma_ve_Bitirme/) | Formal Doğrulama, TLA+ / PlusCal, Model Checking, Görev-Kritik Güvenilirlik | Zamansal mantıkla eşzamanlı ve dağıtık protokollerin hatasızlığını ispatlama | Doğrulanmış TLA+ spesifikasyonu & araştırma monografı |
| [05 — Lisansüstü ve Akademik Kariyer](05_Lisansustu_ve_Akademik_Kariyer/) | Ampirik Yazılım Mühendisliği, Statik Analiz & Soyut Yorumlama, Teorem İspatlayıcılar | Coq/Lean ile mekanize ispat ve büyük kod tabanlarında deneysel analiz | Lean/Coq ispat modülü & ICSE/FSE tarzı bildiri |
| [06 — Sertifikasyon ve Endüstriyel Standartlar](06_Sertifikasyon_ve_Endustriyel_Standartlar/) | ISO/IEC 25010, DO-178C / IEC 61508 (Emniyet), SOC2, SRE & DORA Metrikleri | DORA metrikleriyle teslimat olgunluğu ve güvenlik-kritik uyum denetimi | DORA/SLO ölçüm panosu & uyumluluk denetim raporu |

---

## 🧭 Kademeli Yetkinlik ve Mühendislik Yol Haritası

1. **Aşama 1 — Mantık, Otomata ve Tasarım Disiplini (`00–01`):** Önermeler/yüklemler mantığı, sonlu durum makineleri, bellek ve işlem maliyeti farkındalığı ile temiz kod alışkanlıkları.
2. **Aşama 2 — Mimari Sınırlar ve Veri Tutarlılığı (`02`):** Bounded Context sınırlarının çizilmesi, katmanlı/altıgen mimariler, ACID izolasyon seviyeleri ve otomata tabanlı sözdizimi çözümleyicileri.
3. **Aşama 3 — Dağıtık Dayanıklılık ve Biçimsel Doğrulama (`03–04`):** TLA+ ile durum patlaması yönetimi, $Liveness$ ve $Safety$ değişmezlerinin model kontrolüyle sınanması ve özellik tabanlı (Hypothesis/PropTest) test üretimi.
4. **Aşama 4 — Emniyet Standartları ve Evrimsel Operasyon (`05–06`):** DO-178C / ISO 25010 kalite güvence çerçeveleri, OpenTelemetry izleme hatları ve DORA performans ölçütleriyle sürekli teslimat yönetimi.

---

## 🔬 Öne Çıkan Araştırma Monografı

> [!TIP]
> **Ana Araştırma Raporu:** [🛡️ Formal Doğrulama (Formal Verification), TLA+, Model Checking ve Görev-Kritik Dağıtık Yazılım Güvenilirliği](./04_Arastirma_ve_Bitirme/arastirma_formal_dogrulama_ve_guvenilir_sistem_mimarisi.md)
>
> Doğrusal Zamansal Mantık (LTL) ve Hesaplama Ağacı Mantığı (CTL) temellerini, Kripke durum geçiş sistemlerini, TLA+ ile dağıtık konsensüs/yarış durumu model kontrolünü ve görev-kritik sistemlerde biçimsel güvence pratiklerini inceler.

---

## 📚 Kanonik Kaynaklar ve Açık Kaynak Araç Seti

### Temel Ders Kitapları ve Başvuru Eserleri
- **Eric Evans** — *Domain-Driven Design: Tackling Complexity in the Heart of Software*: Karmaşık iş alanlarının yazılım modellerine çevrilmesi.
- **Leslie Lamport** — *Specifying Systems: The TLA+ Language and Tools for Hardware and Software Engineers*: TLA+ ve zamansal mantıkla sistem doğrulama kanonu.
- **Martin Fowler** — *Patterns of Enterprise Application Architecture*: Kurumsal mimari, veri erişim ve etki alanı mantığı örüntüleri.
- **Mark Richards & Neal Ford** — *Fundamentals of Software Architecture*: Mimari karakteristikler, ödünleşimler ve fitness fonksiyonları.
- **Michael Sipser** — *Introduction to the Theory of Computation*: Otomata, bağlamdan bağımsız gramerler ve karar verilebilirlik.
- **Gene Kim, Jez Humble, Patrick Debois, John Willis** — *The DevOps Handbook*: Sürekli teslimat, telemetri ve akış mühendisliği.

### Açık Kaynak Doğrulama ve Mimari Araç Yığını
- **Biçimsel Doğrulama & İspat:** `TLA+ / TLC Model Checker`, `Alloy Analyzer`, `Lean 4 / Coq`, `Z3 SMT Solver`
- **Test & Statik Analiz:** `Hypothesis / PropTest`, `Semgrep`, `SonarQube`, `k6 (Yük Testi)`, `Chaos Mesh`
- **Mimari & Gözlemlenebilirlik:** `OpenTelemetry`, `Prometheus / Grafana`, `Structurizr (C4 Model)`, `GitHub Actions / ArgoCD`

---

## 🎯 İleri Uzmanlaşma Odakları (Specialization Tracks)

| Odak Alanı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Biçimsel Yöntemler & Güvenilirlik** | Durum uzayı patlaması, kilitlenme, Bizans/ağ arızaları | TLC ile tam doğrulanmış TLA+ protokolü ve kod eşlemesi |
| **Dağıtık Mimari & DDD** | Olay kaynağı (Event Sourcing), CQRS, nihai tutarlılık | C4 dokümantasyonlu, sözleşme testli mikroservis çekirdeği |
| **DevSecOps & Platform Müh.** | Tedarik zinciri güvenliği (SBOM), GitOps, hata bütçesi | Sıfır kesintili (canary) GitOps ve OpenTelemetry platformu |
| **Program Analizi & Kalite** | Soyut sözdizimi ağacı (AST), sembolik yürütme, fuzzing | Z3 destekli özel statik analiz veya fuzzer kural motoru |

---

## 🌉 Disiplinlerarası ZEHRA Köprüleri

- [📐 Matematik](../../fen_fakultesi/matematik/README.md) — Matematiksel mantık, küme kuramı, kategori teorisi ve biçimsel ispat teknikleri
- [🕸️ Bilgi Ontolojisi](../../ortak_dersler_ve_yetkinlikler/bilgi_ontolojisi/README.md) — Kavramsal alan modelleme, taksonomiler ve semantik tutarlılık ilkeleri
- [☁️ AWS Certified Architect](../../sertifika_programlari/aws_certified_architect/README.md) — Yüksek erişilebilirlikli bulut altyapısı ve çok bölgeli dayanıklılık tasarımı

---

> [!NOTE]
> Bu bölüm altına yeni bir ders veya çalışma notu eklerken kök dizindeki [templates/COURSE_TEMPLATE.md](../../templates/COURSE_TEMPLATE.md) şablonunu kopyalayıp ilgili katman klasörüne yerleştirin.

<!-- uaos:kavram -->
## 🧩 Kavram Dosyası

Bölümün çekirdek kavramları tek sayfada: tanım, ana başlıklar, komşu kavramlar ve çalışma soruları.

- **Yazılım mühendisliği** — Yazılım mühendisliği, yazılım geliştirme ile ilgilenen mühendislik dalıdır.
- **Kaynak kodu** — Kaynak kodu (İngilizce: source code), yazılımı oluşturan yazıdır.
- **UML** — Birleşik Modelleme Dili (İngilizce: Unified Modelling Language), iş sistemlerinin nasıl modellenebileceğini belirleyen ve açıklayan yöntemlerin bir araya toplanmış hâlidir.
- **Git** — Git, yazılım geliştirme süreçlerinde kullanılan, hız odaklı, dağıtık çalışan bir sürüm kontrol ve kaynak kod yönetim sistemidir.

Tamamı: [KAVRAM_DOSYASI.md](KAVRAM_DOSYASI.md)
<!-- /uaos:kavram -->

<!-- uaos:arastirma -->
## 📡 Araştırma Gündemi

**Yazılım mühendisliği** alanında 2020'den beri en çok atıf alan çalışmalardan üçü:

- [SciPy 1.0: fundamental algorithms for scientific computing in Python](https://doi.org/10.1038/s41592-019-0686-2) — Pauli Virtanen, Ralf Gommers, Travis E. Oliphant ve 97 diğer. *Nature Methods*, 2020 · 59.021 atıf
- [Array programming with NumPy](https://doi.org/10.1038/s41586-020-2649-2) — Charles R. Harris, KJ Millman, Stefan Johann Van Walt ve 23 diğer. *Nature*, 2020 · 38.570 atıf
- [seaborn: statistical data visualization](https://doi.org/10.21105/joss.03021) — Michael Waskom. *The Journal of Open Source Software*, 2021 · 9.468 atıf

Tam liste ve okuma önerileri: [ARASTIRMA_GUNDEMI.md](ARASTIRMA_GUNDEMI.md)
<!-- /uaos:arastirma -->

<!-- uaos:atlas -->
## 🖼️ Görsel Atlas

Bu bölümün derslerine yerleştirilen kavram görselleri. Künyeler: [assets/lessons/CREDITS.md](../../assets/lessons/CREDITS.md)

| [![Yazılım mühendisliği](../../assets/lessons/software_engineering.webp)](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m_m%C3%BChendisli%C4%9Fi) | [![Kaynak kodu](../../assets/lessons/source_code.webp)](https://tr.wikipedia.org/wiki/Kaynak_kodu) | [![UML](../../assets/lessons/unified_modeling_language.webp)](https://tr.wikipedia.org/wiki/UML) | [![Git](../../assets/lessons/git.webp)](https://tr.wikipedia.org/wiki/Git_%28yaz%C4%B1l%C4%B1m%29) |
| :---: | :---: | :---: | :---: |
| **Yazılım mühendisliği** | **Kaynak kodu** | **UML** | **Git** |
<!-- /uaos:atlas -->
