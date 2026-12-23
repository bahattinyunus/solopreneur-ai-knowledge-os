[← Fakülte Ana Sayfası](../README.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md) · [🗂️ Müfredat İndeksi](../../SUMMARY.md)

# ⚛️ Kuantum Mühendisliği

> *“Doğa klasik değildir; eğer doğanın bir simülasyonunu yapmak istiyorsanız, onu kuantum mekaniği cinsinden inşa etmek zorundasınız.”* — **Richard Feynman**

**Kuantum Mühendisliği**, süperpozisyon, dolanıklık ve kuantum girişimi gibi mikroskobik ilkeleri kontrol edilebilir donanım mimarilerine, hata düzeltmeli kuantum işlemcilere ve ultra hassas algılama/iletişim sistemlerine dönüştüren ileri teknoloji disiplinidir. ZEHRA bünyesinde bu bölüm; Hilbert uzayı cebrinden kriyojenik süperiletken Transmon çiplerine ve yüzey kodlarına (Surface Codes) uzanan tam yığın (full-stack) bir kuantum mühendisliği yolu sunar.

---

## 🏛️ Epistemik Çekirdek ve Mühendislik İlkeleri

- **Koherens ve Gürültü Bütçesi Yönetimi:** $T_1$ enerji gevşemesi ve $T_2$ faz bozulması sürelerini mikrodalga/lazer kontrol darbesi hassasiyetiyle dengeleyerek kapı sadakatini (gate fidelity) maksimize etmek.
- **Fizikselden Mantıksal Kübite Ölçekleme:** Gürültülü orta ölçekli (NISQ) aygıtların sınırlarını aşmak için topolojik ve stabilizatör tabanlı Kuantum Hata Düzeltme (QEC) kodları tasarlamak.
- **Donanım–Yazılım Ortak Tasarımı (Co-Design):** Kuantum algoritmalarını (Shor, Grover, VQE, QAOA) doğrudan hedef işlemcinin bağlantı topolojisine ve doğal kapı kümesine göre derlemek.

---

## 📂 7 Katmanlı Çekirdek Müfredat Mimarisi

| Katman | Çekirdek Konular | Hedeflenen Yetkinlik | Çıktı / Teslimat |
| :--- | :--- | :--- | :--- |
| [00 — Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/) | Dirac bra-ket notasyonu, karmaşık sayılar, Python/Qiskit ortamı, kriyojenik güvenlik | Bloch küresi ve üniter matris notasyonunu akıcı biçimde kullanma | Bra-ket alıştırma seti & kurulum raporu |
| [01 — Temel Bilimler ve Giriş](01_Temel_Bilimler_ve_Giris/) | Lineer Cebir (Hermitik/Üniter Operatörler), Kuantum Mekaniği Temelleri, Elektromagnetik | Tensör çarpımı, Bell durumları, ölçüm postulatları ve süperpozisyon analizi | Tek/çift kübit durum simülatörü |
| [02 — Alan Dersleri](02_Alan_Dersleri/) | Kuantum Devreleri ve Algoritmaları, Devre QED, Süperiletken/Tuzak İyon Fiziği, Mikrodalga | Grover/QFT devreleri kurma, Josephson eklemi ve anharmonik osilatör modelleme | QFT/Grover devresi & Hamiltonian modeli |
| [03 — Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/) | Kuantum Hata Düzeltme (Surface Code), VQE/QAOA, Kuantum Kontrol & Darbe Şekillendirme | Sendrom ölçümü, MWPM kod çözme ve gürültü kanalı (Lindblad) simülasyonu | Gürültülü devre & QEC sendrom simülasyonu |
| [04 — Araştırma ve Bitirme](04_Arastirma_ve_Bitirme/) | Transmon/Fluxonium Mimarileri, Hata Eşiği Teoremi, Fotonik/Nötral Atom Platformları | Fizikselden mantıksala ölçekleme analizi ve kriyojenik kontrol bütçesi hesabı | Araştırma monografı & hata eşiği deneyi |
| [05 — Lisansüstü ve Akademik Kariyer](05_Lisansustu_ve_Akademik_Kariyer/) | Topolojik Kuantum Hesaplama (Anyonlar), qLDPC Kodları, Açık Kuantum Sistemleri | PRX Quantum / Nature Quantum Information makalelerini analiz ve yeniden üretim | qLDPC benchmark & seminer sunumu |
| [06 — Sertifikasyon ve Endüstriyel Standartlar](06_Sertifikasyon_ve_Endustriyel_Standartlar/) | Qiskit Developer Sertifikasyonu, OpenQASM 3.0, PQC Geçişi, Kriyojenik/RF Laboratuvar | Bulut QPU'larda derleme (transpilation), kalibrasyon ve endüstriyel standart uyumu | OpenQASM 3.0 derleme raporu & QPU kıyaslaması |

---

## 🧭 Kademeli Yetkinlik ve Donanım Yol Haritası

1. **Aşama 1 — Kuantum Bilgi Temeli (`00–01`):** Hilbert uzayları, yoğunluk matrisleri, dolanıklık ölçütleri ve temel kuantum mantık kapılarının matris analizi.
2. **Aşama 2 — Algoritmalar ve Fiziksel Platformlar (`02`):** Kuantum Fourier Dönüşümü, faz kestirimi, Josephson eklemi fiziği ve tuzak iyon / fotonik donanım mimarileri.
3. **Aşama 3 — Hata Düzeltme ve Darbe Mühendisliği (`03–04`):** Stabilizatör formalizmi, Yüzey Kodu sendrom çıkarımı, MWPM dekoderleri ve 10 mK kriyojenik mikrodalga yığını tasarımı.
4. **Aşama 4 — Ölçeklenebilirlik ve Endüstriyel Standart (`05–06`):** qLDPC yüksek oranlı kodlar, donanım-farkında devre derleme (transpilation) ve açık kaynak QPU kalibrasyon protokolleri.

---

## 🔬 Öne Çıkan Araştırma Monografı

> [!IMPORTANT]
> **Ana Araştırma Raporu:** [⚛️ Kuantum Hesaplama, Süperiletken Kübit Mimarileri ve Kuantum Hata Düzeltme (QEC)](./04_Arastirma_ve_Bitirme/arastirma_kuantum_hesaplama_ve_kubit_mimarileri.md)
>
> Bloch küresi ve yoğunluk matrisi temellerini, Süperiletken Transmon vs. Tuzak İyon platformlarının karşılaştırmasını, Shor 9-kübit ve Yüzey Kodu (Surface Code) topolojilerini, eşik teoremini ve seyreltme buzdolabı (10 mK) kriyojenik kontrol yığınını inceler.

---

## 📚 Kanonik Kaynaklar ve Açık Kaynak Araç Seti

### Temel Ders Kitapları ve Başvuru Eserleri
- **Michael A. Nielsen & Isaac L. Chuang** — *Quantum Computation and Quantum Information* ("Mike & Ike"): Kuantum bilişimin evrensel başucu kitabı.
- **John Preskill** — *Lecture Notes for Quantum Computation* (Caltech): Kuantum enformasyon ve hata düzeltme ders notları.
- **Alexandre Blais, Arne L. Grimsmo, S. M. Girvin, Andreas Wallraff** — *Circuit Quantum Electrodynamics*: Süperiletken kübit ve kavite QED teorisi.
- **Daniel A. Lidar & Todd A. Brun** — *Quantum Error Correction*: Stabilizatör, topolojik ve hata bastırma yöntemleri.
- **Chris Bernhardt** — *Quantum Computing for Everyone*: Sezgisel lineer cebirden kuantum algoritmalarına giriş.
- **Scott Aaronson** — *Quantum Computing Since Democritus*: Kuantum karmaşıklık sınıfları ve kuramsal sınırlar.

### Açık Kaynak Laboratuvar ve Araç Yığını
- **Kuantum SDK & Derleyiciler:** `Qiskit`, `Cirq`, `PennyLane`, `TKET`, `OpenQASM 3.0`
- **Hata Düzeltme & Fizik Simülasyonu:** `Stim (stabilizer QEC)`, `PyMatching`, `QuTiP`, `scQubits`
- **Donanım & Kontrol:** `Qiskit Metal (süperiletken çip tasarımı)`, `ARTIQ (tuzak iyon kontrolü)`

---

## 🎯 İleri Uzmanlaşma Odakları (Specialization Tracks)

| Odak Alanı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Süperiletken Kübit & Devre QED** | Transmon/Fluxonium tasarımı, Purcell filtresi, 10 mK yığın | `scQubits` + `Qiskit Metal` ile kavite-kübit kuplaj modeli |
| **Kuantum Hata Düzeltme (QEC)** | Yüzey kodu, qLDPC, mantıksal hata eşiği ve sendrom çözme | `Stim` + `PyMatching` ile mantıksal hata eşiği eğrisi |
| **Kuantum Algoritmalar & Derleme** | VQE, QAOA, topolojiye duyarlı kapı sentezi (transpilation) | Özel OpenQASM 3.0 devre optimizasyon geçişi |
| **Kuantum Kontrol & Darbe Tasarımı** | DRAG darbeleri, sızıntı bastırma, Lindblad gürültü analizi | QuTiP ile optimal kontrol (GRAPE) darbe şekillendirmesi |

---

## 🌉 Disiplinlerarası ZEHRA Köprüleri

- [🌌 Fizik](../../fen_fakultesi/fizik/README.md) — Kuantum mekaniği, yoğun madde fiziği ve kuantum optik
- [💻 Bilgisayar Mühendisliği](../../muhendislik_fakultesi/bilgisayar_muhendisligi/README.md) — Karmaşıklık sınıfları (BQP), derleyici tasarımı ve kontrol sistemleri
- [📐 Matematik](../../fen_fakultesi/matematik/README.md) — Hilbert uzayları, grup temsilleri ve cebirsel topoloji

---

> [!TIP]
> Bu bölüm altına yeni bir ders veya çalışma notu eklerken kök dizindeki [templates/COURSE_TEMPLATE.md](../../templates/COURSE_TEMPLATE.md) şablonunu kopyalayıp ilgili katman klasörüne yerleştirin.

<!-- uaos:kavram -->
## 🧩 Kavram Dosyası

Bölümün çekirdek kavramları tek sayfada: tanım, ana başlıklar, komşu kavramlar ve çalışma soruları.

- **Kuantum hesaplama** — Kuantum bilgisayarı, süperpozisyon ve kuantum dolanıklığı durumlarını kullanan (gerçek ya da teorik) bir bilgisayardır.
- **Kübit** — Kübit (kuantum biti), kuantum hesaplamada kuantum bilgisinin temel birimidir.
- **Bloch sphere** — In quantum mechanics and computing, the Bloch sphere is a geometrical representation of the pure state space of a two-level quantum mechanical system (qubit), named after the physicist Felix Bloch.
- **Dilution refrigerator** — A 3He/4He dilution refrigerator, or simply dilution refrigerator, is a cryogenic device that provides continuous cooling to temperatures as low as 2 mK, with no moving parts in the low-temperature region.

Tamamı: [KAVRAM_DOSYASI.md](KAVRAM_DOSYASI.md)
<!-- /uaos:kavram -->

<!-- uaos:arastirma -->
## 📡 Araştırma Gündemi

**Kübit** alanında 2020'den beri en çok atıf alan çalışmalardan üçü:

- [Circuit quantum electrodynamics](https://doi.org/10.1103/revmodphys.93.025005) — Alexandre Blais, Arne L. Grimsmo, Steven M. Girvin ve 1 diğer. *Reviews of Modern Physics*, 2021 · 2.649 atıf
- [Suppressing quantum errors by scaling a surface code logical qubit](https://doi.org/10.1038/s41586-022-05434-1) — Google Quantum AI, Rajeev Acharya, I. L. Aleǐner ve 97 diğer. *Nature*, 2023 · 2.089 atıf
- [How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits](https://doi.org/10.22331/q-2021-04-15-433) — Craig Gidney, Martin Ekerå. *Quantum*, 2021 · 1.711 atıf

Tam liste ve okuma önerileri: [ARASTIRMA_GUNDEMI.md](ARASTIRMA_GUNDEMI.md)
<!-- /uaos:arastirma -->

<!-- uaos:atlas -->
## 🖼️ Görsel Atlas

Bu bölümün derslerine yerleştirilen kavram görselleri. Künyeler: [assets/lessons/CREDITS.md](../../assets/lessons/CREDITS.md)

| [![Kuantum hesaplama](../../assets/lessons/quantum_computing.webp)](https://tr.wikipedia.org/wiki/Kuantum_hesaplama) | [![Kübit](../../assets/lessons/qubit.webp)](https://tr.wikipedia.org/wiki/K%C3%BCbit) | [![Bloch sphere](../../assets/lessons/bloch_sphere.webp)](https://en.wikipedia.org/wiki/Bloch_sphere) | [![Dilution refrigerator](../../assets/lessons/dilution_refrigerator.webp)](https://en.wikipedia.org/wiki/Dilution_refrigerator) |
| :---: | :---: | :---: | :---: |
| **Kuantum hesaplama** | **Kübit** | **Bloch sphere** | **Dilution refrigerator** |
<!-- /uaos:atlas -->
