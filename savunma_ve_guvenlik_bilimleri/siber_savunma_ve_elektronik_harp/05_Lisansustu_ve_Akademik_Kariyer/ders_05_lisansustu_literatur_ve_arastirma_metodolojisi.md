[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🎓 Lisansüstü Savunma Literatürü, Bilişsel EW ve Araştırma Metodolojisi

### *Siber Savunma ve Elektronik Harp · Kademe 05 Ders ve Uygulama Modülü*

> *“Elektronik muharebede üstünlük, fiziksel donanımın ötesinde karar döngüsünün (OODA Loop) rakipten katbekat hızlı ve gürbüz işlemesidir.”* — **John Boyd (uyarlama)**

---

## 🎯 Modülün Amacı

Kademe 05; savunma teknolojileri, bilişsel radar, siber-fiziksel güvenlik ve stratejik komuta-kontrol alanlarında yüksek lisans ve doktora düzeyinde özgün bilimsel araştırma yürütecek araştırmacılar için kuramsal kanonu ve doğrulama metodolojilerini sunar.

---

## 🏛️ Alanın Kurucu Çalışmaları ve Bilimsel Doktrinleri

| Kuramcı / Kurum | Temel Eser veya Çerçeve | Alana Katkısı |
| :--- | :--- | :--- |
| **Simon Haykin** | *Cognitive Radar: A Way of the Future* (IEEE SPM, 2006) | Algı–eylem döngüsüyle ortamdan öğrenen bilişsel radar paradigmasını tanımladı |
| **Joseph Mitola III** | *Cognitive Radio: An Integrated Agent Architecture* (2000) | Dinamik spektrum erişimi ve yazılım tanımlı radyo zekâsının temelini attı |
| **John Boyd** | *Patterns of Conflict / OODA Loop* | Gözlem–Yönelim–Karar–Eylem döngüsüyle bilgi savaşında tempo üstünlüğünü kuramlaştırdı |
| **A. Farina & F. A. Studer** | *Radar Data Processing* | Çoklu sensör füzyonu, Kalman filtreleme ve elektronik karıştırma altında izleme teorisi |
| **DARPA** | *Spectrum Collaboration Challenge (SC2)* | Otonom radyo ağlarının işbirlikçi spektrum paylaşımı için yapay zekâ ölçütleri |

<!-- uaos:literatur -->
### 📚 Güncel Literatür Taraması

Aşağıdaki çalışmalar **Elektronik harp** alanında 2020'den beri en çok atıf alanlardır. Literatür taramanıza bu beş çalışmayla başlayın; her biri için problem, yöntem ve bulguyu birer cümleyle özetleyin.

1. [Radar Jamming Decision-Making in Cognitive Electronic Warfare: A Review](https://doi.org/10.1109/jsen.2023.3267068) — Chudi Zhang, Lei Wang, Rundong Jiang ve 2 diğer. *IEEE Sensors Journal*, 2023 · 139 atıf
2. [Artificial Intelligence Aided Electronic Warfare Systems- Recent Trends and Evolving Applications](https://doi.org/10.1109/access.2020.3044453) — Purabi Sharma, Kandarpa Kumar Sarma, Nikos E. Mastorakis. *IEEE Access*, 2020 · 131 atıf
3. [Adaptation of Frequency Hopping Interval for Radar Anti-Jamming Based on Reinforcement Learning](https://doi.org/10.1109/tvt.2022.3197425) — Ailiya, Wei Yi, Pramod K. Varshney. *IEEE Transactions on Vehicular Technology*, 2022 · 119 atıf
4. [Electronic Warfare Cyberattacks, Countermeasures, and Modern Defensive Strategies of UAV Avionics: A Survey](https://doi.org/10.1109/access.2025.3561068) — A Mityagin Yu., Iuliia Kolotylo, Hashim A. Hashim ve 1 diğer. *IEEE Access*, 2025 · 92 atıf
5. [Attention-Based Radar PRI Modulation Recognition With Recurrent Neural Networks](https://doi.org/10.1109/access.2020.2982654) — Xueqiong Li, Zhangmeng Liu, Zhitao Huang. *IEEE Access*, 2020 · 81 atıf

> Listenin tamamı: [Araştırma Gündemi](../ARASTIRMA_GUNDEMI.md) · Kaynak: OpenAlex (CC0)
<!-- /uaos:literatur -->

---

## 🔬 Savunma ve Spektrum Araştırma Metodolojileri

1. **Çoklu-Sadakatli Simülasyon (HIL / SIL):** Önce fiziksel kanal ve çoklu yol (*multipath*) modellerinde yazılım-döngüde (SIL) Monte Carlo denemeleri yapılır; ardından FPGA/USRP donanım-döngüde (HIL) testleriyle gecikme ve faz gürültüsü doğrulanır.
2. **Oyun Kuramsal Etki Analizi:** Jammer ile radar/alıcı arasındaki etkileşim sıfır toplamlı veya Stackelberg oyunları olarak modellenip Nash dengesi stratejileri ispatlanır.
3. **Çekişmeli Sağlamlık (Adversarial Robustness):** Derin öğrenme tabanlı modülasyon tanıma (AMC) sınıflandırıcılarının RF bozucu saldırılara (*adversarial RF perturbations*) karşı direnci ölçülür.

---

## 📚 Başlıca Hakemli Dergi ve Konferanslar

- *IEEE Transactions on Aerospace and Electronic Systems (TAES)*
- *IEEE Transactions on Information Forensics and Security (TIFS)*
- *IET Radar, Sonar & Navigation*
- *IEEE Radar Conference / Military Communications Conference (MILCOM)*

---

## ✅ Lisansüstü Tez ve Makale Kontrol Listesi

- [ ] Fiziksel kanal modeli (AWGN, Rayleigh/Rician sönümleme, Doppler kayması) gerçekçi parametrelerle tanımlandı.
- [ ] Önerilen algoritma, klasik baz çizgisi yöntemlerle (ör. CFAR, MVDR, standart HMM) SNR ve $J/S$ eksenlerinde kıyaslandı.
- [ ] Siber güvenlik deneylerinde CVE/CWE ve MITRE ATT&CK referansları eksiksiz verildi; etik açıklık bildirim kurallarına uyuldu.
- [ ] Hesaplama karmaşıklığı ($O$-notasyonu) ve gerçek zamanlı FPGA/DSP uygulanabilirliği raporlandı.
