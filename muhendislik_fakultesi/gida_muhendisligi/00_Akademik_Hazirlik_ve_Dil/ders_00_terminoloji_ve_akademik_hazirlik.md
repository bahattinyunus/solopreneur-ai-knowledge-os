[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚗️ Gıda Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü
### *Gıda Mühendisliği · Kademe 00 Ders ve Uygulama Modülü*

> *“Doğada hiçbir şey yoktan var olmaz, var olan da yok olmaz; yalnızca biçim değiştirir.” — **Antoine Lavoisier***

Bu modül, **Gıda Mühendisliği** (Kimya, Malzeme, Süreç ve Polimer/Tekstil Mühendisliği) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

---

## 1. Çekirdek TR / EN Terminoloji Sözlüğü

| Türkçe Terim | İngilizce Karşılık | Teknik ve Kavramsal Tanım |
| :--- | :--- | :--- |
| **Kütle ve Isı Aktarımı** | Transport Phenomena | Taşınım, difüzyon ve iletim yoluyla fazlar arası aktarım süreçleri. |
| **Faz Diyagramı** | Phase Diagram | Sıcaklık, basınç ve bileşim fonksiyonu olarak denge fazlarını gösteren harita. |
| **Kimyasal Kinetik** | Reaction Kinetics | Tepkime hızı, aktivasyon enerjisi ve katalizör mekanizmasının analizi. |
| **Atom Ekonomisi** | Atom Economy | Tepkime girdilerinin hedeflenen ürüne dönüşme verimlilik oranı. |
| **Reoloji** | Rheology | Polimer, gıda ve süspansiyonların akış ve şekil değiştirme davranışı. |
| **Korozyon** | Corrosion | Malzemenin çevresel elektrokimyasal reaksiyonlarla bozulması. |
| **HAZOP** | Hazard and Operability Study | Proses akış şemaları üzerinden sistematik güvenlik ve sapma analizi. |
| **Isıl İşlem** | Heat Treatment | Metal ve alaşımlarda kontrollü ısıtma-soğutma ile mikroyapı mühendisliği. |
| **Spektroskopi** | Spectroscopy | FTIR, XRD, SEM ve NMR ile bileşim ve yapısal karakterizasyon. |
| **Ayırma Süreçleri** | Separation Processes | Damıtma, ekstraksiyon, membran ve adsorpsiyonla saflaştırma. |
| **Ölçek Büyütme** | Scale-Up | Laboratuvar bulgusunun pilot ve endüstriyel tesise güvenli aktarımı. |
| **Kompozit Malzeme** | Composite | Matris ve takviye fazlarının sinerjik özellik üreten birleşimi. |

<!-- uaos:gorsel -->
![Gıda mühendisliği](../../../assets/lessons/food_engineering.webp)

> **🔎 Kavram Odağı · Gıda mühendisliği** — Gıda mühendisliği, bilimsel bilgiler ve mühendislik bilgileri yardımıyla gıdaların güvenilir bir şekilde üretimini, hazırlanmasını, işlenmesini, paketlenmesini, dağıtılmasını ve gıdalardan uygun bir şekilde yararlanılmasını sağlayan mühendislik dalıdır. Temel amacı insanların sağlıklı beslenmesidir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/G%C4%B1da_m%C3%BChendisli%C4%9Fi)
>
> *Görsel: KUKA Roboter GmbH, Bachmann · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Factory_Automation_Robotics_Palettizing_Bread.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **Mol ve Stokiyometri:** Tüm denkliklerde mol, kütle kesri ($x_i, w_i$) ve baz (kuru/ıslak) açıkça belirtilir.
- **P&ID Standartları:** Proses ve enstrümantasyon diyagramları ISA-5.1 ve ISO 10628 kurallarına uyar.
- **Malzeme Güvenlik Bilgi Formu:** Laboratuvar ve tesislerde SDS/MSDS sınıflandırması (GHS) zorunludur.
- **Ölçüm Belirsizliği:** Analitik karakterizasyonlarda tekrarlanabilirlik, kalibrasyon eğrisi ve $R^2$ verilir.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *Gıda Mühendisliği* bağlamındaki ana problem, yöntem ve katkı belirlenir.
2. **İkinci Geçiş (30–60 dk — Yapısal Kavrama):** Şekiller, tablolar, diyagramlar ve temel bulgular dikkatle incelenir; ana argümanların ispat veya veri zinciri kenar notlarıyla özetlenir.
3. **Üçüncü Geçiş (2–4 saat — Eleştirel Yeniden İnşa):** Varsayımlar, sınırlılıklar ve örneklem/sınır koşulları sorgulanır; bulgu küçük bir özet, hesap veya vaka üzerinde yeniden test edilir.

---

## 4. Kademe 00 Önkoşul ve Ortam Hazırlık Kontrol Listesi

- [ ] **Genel Kimya ve Fizik:** Stokiyometri, termodinamik ve temel elektrik/mekanik.
- [ ] **Laboratuvar Güvenliği:** KKD kullanımı, MSDS okuma ve kimyasal atık ayrıştırma.
- [ ] **Matematiksel Araçlar:** Diferansiyel denklemler, istatistik ve regresyon analizi.
- [ ] **Veri Analizi:** Excel/Python ile grafik çizimi ve eğri uydurma.

---

## 5. Kademe 00 Başlangıç Araç Seti

- **Proses Simülasyonu:** `DWSIM`, `Cantera`, `Python (thermo, CoolProp)`
- **Karakterizasyon & Görüntü:** `ImageJ/Fiji`, `VESTA`, `GSAS-II`, `Origin/SciPy`
- **Moleküler & Veri:** `RDKit`, `ASE`, `Jupyter`, `LibreOffice Calc`
