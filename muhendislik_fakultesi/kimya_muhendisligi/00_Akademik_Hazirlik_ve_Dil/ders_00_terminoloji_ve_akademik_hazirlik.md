[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚗️ Kimya Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü
### *Kimya Mühendisliği · Kademe 00 Ders ve Uygulama Modülü*

> *“Doğada hiçbir şey yoktan var olmaz, var olan da yok olmaz; yalnızca biçim değiştirir.” — **Antoine Lavoisier***

Bu modül, **Kimya Mühendisliği** (Kimya, Malzeme, Süreç ve Polimer/Tekstil Mühendisliği) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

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
![Kimya mühendisliği](../../../assets/lessons/chemical_engineering.webp)

> **🔎 Kavram Odağı · Kimya mühendisliği** — Kimya mühendisliği, kimya, matematik, fizik, biyoloji, mikrobiyoloji, biyokimya,ve ekonomi bilimlerini, ham maddelerin ya da kimyasalların daha kullanışlı ve değerli biçimlere dönüştürüldüğü proseslere uygulayan mühendislik dalıdır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Kimya_m%C3%BChendisli%C4%9Fi)
>
> *Görsel: User:Luigi Chiesa · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Colonne_distillazione.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **Mol ve Stokiyometri:** Tüm denkliklerde mol, kütle kesri ($x_i, w_i$) ve baz (kuru/ıslak) açıkça belirtilir.
- **P&ID Standartları:** Proses ve enstrümantasyon diyagramları ISA-5.1 ve ISO 10628 kurallarına uyar.
- **Malzeme Güvenlik Bilgi Formu:** Laboratuvar ve tesislerde SDS/MSDS sınıflandırması (GHS) zorunludur.
- **Ölçüm Belirsizliği:** Analitik karakterizasyonlarda tekrarlanabilirlik, kalibrasyon eğrisi ve $R^2$ verilir.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *Kimya Mühendisliği* bağlamındaki ana problem, yöntem ve katkı belirlenir.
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

---

## 6. Birim ve Bileşim Atölyesi

Gaz yasalarında **mutlak basınç ve kelvin** kullanılır: Pmutlak=Pgösterge+Patm; T(K)=T(°C)+273,15. 1 bar=10⁵ Pa, 1 cP=10⁻³ Pas. PFD ekipman ve ana akımları; P&ID boruları, vanaları ve enstrümanları gösterir. TIC sıcaklık gösterge-kontrol, FT debi vericisi etiketidir.

**Örnek 1:** 25 °C ve 1 atm'de 1 kmol ideal gaz:

$$V=nRT/P\approx24{,}46\ \text{m}^3$$

**Örnek 2:** kütlece %40 etanol (46 g/mol), %60 su (18 g/mol):

$$x_{etanol}=\frac{40/46}{40/46+60/18}\approx0{,}207$$

Kütlece %40 etanol, molce yalnızca %21'dir. Buhar–sıvı dengesinde bu fark doğrudan sonuçları değiştirir.

**Görev:** akımları numaralanmış bir PFD çizin; her akım için debi, bileşim, sıcaklık, basınç ve fazı tabloya yazın. Bilinmeyenleri işaretleyin ve hesap temeli seçin.

**Araçlar:** DWSIM (proses benzetimi), CoolProp (özellikler), Python/NumPy (denklikler).

**Kaynak:** Felder, Rousseau & Bullard, *Elementary Principles of Chemical Processes*; *Perry's Chemical Engineers' Handbook*.
