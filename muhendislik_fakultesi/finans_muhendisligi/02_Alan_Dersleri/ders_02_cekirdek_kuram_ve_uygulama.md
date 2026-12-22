[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Finans Mühendisliği: Çekirdek Kuram ve Uygulama
### *Finans Mühendisliği · Kademe 02 Ders ve Uygulama Modülü*

> *“Risk, ne yaptığınızı bilmemekten doğar.” — **Warren Buffett***

Optimizasyon, istatistiksel kalite, simülasyon, üretim planlama ve tedarik zinciri yönetimini tek sistem çerçevesinde birleştirir. Bu modül, **Finans Mühendisliği** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Sistem Mühendisliği ve Süreç Analizi | VSM, iş etüdü, ergonomi ve BPMN süreç haritalama | Değer akış haritası |
| 3–4 | Olasılık ve Mühendislik İstatistiği | Dağılımlar, güven aralıkları, ANOVA ve regresyon | İstatistiksel kalite raporu |
| 5–6 | Yöneylem Araştırması I (Deterministik) | LP, Simpleks, duyarlılık analizi, ulaştırma ve atama | PuLP/OR-Tools optimizasyon |
| 7–8 | Yöneylem Araştırması II (Stokastik) | Markov zincirleri, kuyruk teorisi ve envanter modelleri | Stokastik kapasite modeli |
| 9–10 | Üretim Planlama ve Çizelgeleme | Talep tahmini, MRP, çizelgeleme algoritmaları ve ERP | Haftalık üretim çizelgesi |
| 11–12 | Tedarik Zinciri ve Simülasyon | Ağ tasarımı, kamçı etkisi, SimPy kesikli olay simülasyonu | Tedarik ağı stres testi |
| 13–14 | Kalite (Six Sigma) ve Karar Destek | SPC, Cp/Cpk, çok kriterli karar verme (AHP/TOPSIS) | DMAIC iyileştirme dosyası |

<!-- uaos:gorsel -->
![Menkul kıymetler borsası](../../../assets/lessons/stock_exchange.webp)

> **🔎 Kavram Odağı · Menkul kıymetler borsası** — Menkul kıymetler borsası, hisse senedi komisyoncuları ve tüccarların hisse senedi, tahvil ve diğer menkul kıymetleri satın alıp satabildiği borsalardır. Bir menkul kıymetin belirli bir borsada alınıp satılabilmesi için menkul kıymetin orada listelenmiş olması gerekir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Menkul_k%C4%B1ymetler_borsas%C4%B1)
>
> *Görsel: TomasEE · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:New_York_Stock_Exchange_-_panoramio_(2).jpg)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["Veri Toplama & Süreç Haritası"] --> B["İstatistiksel Teşhis & Tahmin"]
    B --> C["Optimizasyon (MILP) & Simülasyon"]
    C --> D["Pilot İyileştirme (DMAIC)"]
    D --> E["KPI / OEE / SPC İzleme"]
    E -->|"Sürekli İyileştirme"| A
```

---

## 3. Çalıştırılabilir Python Laboratuvarı: EOQ ve Kingman Kuyruk Analizi

```python
import math

def eoq(demand_annual: float, order_cost: float, hold_cost: float) -> float:
    return math.sqrt(2.0 * demand_annual * order_cost / hold_cost)

def kingman_wq(utilization: float, cv_a: float, cv_s: float, service_time: float) -> float:
    return (utilization / (1.0 - utilization)) * ((cv_a**2 + cv_s**2) / 2.0) * service_time

if __name__ == "__main__":
    print(f"Optimal EOQ sipariş miktarı: {eoq(12000, 150, 4.5):.0f} birim")
    for rho in [0.6, 0.8, 0.9, 0.95]:
        print(f"Kullanım ρ={rho:.2f} -> Ortalama bekleme: {kingman_wq(rho, 1.0, 1.0, 10.0):.1f} dk")
```

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Yöneylem ve Optimizasyon (%30)** | — | LP/MILP modelleme, duyarlılık ve yorumlama. |
| **İstatistik ve Kalite (%25)** | — | Hipotez testi, SPC, Cp/Cpk ve DMAIC. |
| **Üretim ve Tedarik Zinciri (%25)** | — | Tahmin, envanter, MRP ve çizelgeleme. |
| **Simülasyon ve Ergonomi (%20)** | — | Kuyruk analizi, DES ve iş tasarımı. |

---

## 5. Kanonik Ders Kitapları

- **W. L. Winston** — *Operations Research: Applications and Algorithms*: Yöneylem araştırması kanonu.
- **Wallace J. Hopp & Mark L. Spearman** — *Factory Physics*: Üretim ve akış fiziğinin temel yasaları.
- **Douglas C. Montgomery** — *Introduction to Statistical Quality Control*: SPC ve deney tasarımı.
- **Sunil Chopra** — *Supply Chain Management*: Strateji, planlama ve tedarik ağı tasarımı.
