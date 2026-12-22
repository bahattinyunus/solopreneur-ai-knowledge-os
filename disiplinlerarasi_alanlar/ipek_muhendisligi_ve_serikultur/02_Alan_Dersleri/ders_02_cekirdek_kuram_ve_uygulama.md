[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ İpek Mühendisliği ve Serikültür: Çekirdek Kuram ve Uygulama
### *İpek Mühendisliği ve Serikültür · Kademe 02 Ders ve Uygulama Modülü*

> *“Doğada hiçbir şey yoktan var olmaz, var olan da yok olmaz; yalnızca biçim değiştirir.” — **Antoine Lavoisier***

Kütle-enerji denklikleri, taşınım olayları, malzeme karakterizasyonu ve güvenli proses tasarımını laboratuvar uygulamalarıyla birleştirir. Bu modül, **İpek Mühendisliği ve Serikültür** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Genel ve Fiziksel Kimya Temelleri | Stokiyometri, termokimya, faz dengesi ve kimyasal bağ | Kütle-enerji denklik föyü |
| 3–4 | Taşınım Olayları | Momentum, ısı ve kütle transferinin birleşik analizi | Isı/kütle transfer deneyi |
| 5–6 | Termodinamik ve Faz Dengeleri | Buhar-sıvı dengesi, aktivite katsayıları, çözeltiler | Faz diyagramı yorumlama |
| 7–8 | Malzeme Bilimi ve Karakterizasyon | Kristal yapılar, XRD/SEM/FTIR, mekanik testler | Mikroyapı analiz raporu |
| 9–10 | Reaktör ve Proses Tasarımı | Kesikli, CSTR, PFR reaktörler; damıtma ve membran | Reaktör boyutlandırma hesabı |
| 11–12 | Otomasyon, Reoloji ve Ölçek Büyütme | PID proses kontrolü, akışkan davranışları, pilot tesis | Proses akış şeması (PFD) |
| 13–14 | Proses Güvenliği ve Sürdürülebilirlik | HAZOP, yeşil çözücüler, atık geri kazanımı ve maliyet | Ekonomik/güvenli tesis projesi |

<!-- uaos:gorsel -->
![İpek böceği](../../../assets/lessons/bombyx_mori.webp)

> **🔎 Kavram Odağı · İpek böceği** — İpek böceği (Bombyx mori). Kelebek yumurtalarını dut yaprakları üzerine bırakır, yumurtladıktan üç dört gün sonra ölür. Baharda taze dut yaprakları üzerindeki yumurtalardan larva halinde çıkan tırtıllar sık tüylü ve siyahtır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/%C4%B0pek_b%C3%B6ce%C4%9Fi)
>
> *Görsel: Oakenking at en.wikipedia · CC BY-SA 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pairedmoths.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["Hammadde & Karakterizasyon"] --> B["Tepkime / Mikroyapı Modeli"]
    B --> C["Ayırma & Proses Akış Şeması"]
    C --> D["Pilot Ölçek & Kalite Testi"]
    D --> E["HAZOP Güvenlik & Çevre"]
    E -->|"Süreç Optimizasyonu"| B
```

---

## 3. Çalıştırılabilir Python Laboratuvarı: Arrhenius Kinetiği ve CSTR Hacim Hesabı

```python
import math

def arrhenius_k(a_pre: float, ea_j_mol: float, temp_k: float, r: float = 8.31446) -> float:
    return a_pre * math.exp(-ea_j_mol / (r * temp_k))

def cstr_volume_first_order(flow_m3_s: float, k_1_s: float, conversion: float) -> float:
    return (flow_m3_s * conversion) / (k_1_s * (1.0 - conversion))

if __name__ == "__main__":
    k = arrhenius_k(1e7, 55000.0, 350.0)
    vol = cstr_volume_first_order(flow_m3_s=0.05, k_1_s=k, conversion=0.85)
    print(f"T=350 K hız sabiti k: {k:.4f} 1/s | %85 dönüşüm için CSTR hacmi: {vol:.2f} m³")
```

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Kütle-Enerji ve Termodinamik (%30)** | — | Denklikler, faz dengeleri ve tepkime verimi. |
| **Taşınım ve Reaktör Tasarımı (%25)** | — | Isı/kütle transferi, CSTR/PFR ve ayırma. |
| **Malzeme ve Karakterizasyon (%25)** | — | Mikroyapı, mekanik/kimyasal test yöntemleri. |
| **Güvenlik, Kalite ve Standartlar (%20)** | — | HAZOP, REACH/GHS ve ISO/ASTM protokolleri. |

---

## 5. Kanonik Ders Kitapları

- **W. D. Callister & D. G. Rethwisch** — *Materials Science and Engineering*: Malzeme biliminin temel ansiklopedisi.
- **R. B. Bird, W. E. Stewart, E. N. Lightfoot** — *Transport Phenomena*: Taşınım olayları klasiği.
- **H. Scott Fogler** — *Elements of Chemical Reaction Engineering*: Kinetik ve reaktör tasarımı.
- **R. Sinnott & G. Towler** — *Chemical Engineering Design*: Proses ve tesis tasarımı.
