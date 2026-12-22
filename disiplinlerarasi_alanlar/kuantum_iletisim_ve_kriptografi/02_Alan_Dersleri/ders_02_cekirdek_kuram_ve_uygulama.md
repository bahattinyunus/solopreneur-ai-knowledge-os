[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Kuantum İletişim ve Kriptografi: Çekirdek Kuram ve Uygulama
### *Kuantum İletişim ve Kriptografi · Kademe 02 Ders ve Uygulama Modülü*

> *“Geleceği tahmin etmenin en güvenilir yolu, onu ilk ilkelerden başlayarak inşa etmektir.” — **Alan Kay***

İlk ilkeler modellemesi, tekrarlanabilir prototipleme, otomatik değerlendirme (eval) ve güvenlik/yönetişim boyutlarını bütünleştirir. Bu modül, **Kuantum İletişim ve Kriptografi** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Alan Ontolojisi ve İlk İlkeler | Temel fizik/matematik sınırları ve literatür haritası | Kavram ve sınır analizi |
| 3–4 | Çekirdek Kuram ve Modelleme | Temsil uzayları, olasılıksal çıkarım veya mimari | Matematiksel model özeti |
| 5–6 | Veri, Simülasyon ve Araç Zinciri | Deney ortamı kurulumu, kıyaslama (benchmark) seçimi | Tekrarlanabilir başlangıç (baseline) |
| 7–8 | İleri Uygulama ve Prototip | Sistem inşası, entegrasyon ve darboğaz profilleme | Çalışan çekirdek prototip |
| 9–10 | Değerlendirme, Ablasyon ve Sağlamlık | Hata analizi, kenar durumlar ve adversarial test | Eval ve ablasyon raporu |
| 11–12 | Güvenlik, Etik ve Mevzuat | Risk modellemesi, yönetişim ve kötüye kullanım önleme | Güvenlik/etik kartı |
| 13–14 | Sentez ve Açık Araştırma Önerisi | Gelecek yönelimler, teknik rapor ve açık kaynak yayın | Ön baskı (preprint) taslağı |

<!-- uaos:gorsel -->
![Kuantum dolanıklığı](../../../assets/lessons/quantum_entanglement.webp)

> **🔎 Kavram Odağı · Kuantum dolanıklığı** — Kuantum dolanıklığı, bir parçacık grubu oluşturulduğunda, etkileşime girdiğinde veya uzamsal yakınlığı paylaştığında, grubun her bir parçacığının kuantum durumunun, parçacıkların büyük bir mesafe ile ayrıldığı durumlar da dahil olmak üzere, diğerlerinin durumundan bağımsız olarak tanımlanamayacak şekilde meydana gelen olgudur. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Kuantum_dolan%C4%B1kl%C4%B1%C4%9F%C4%B1)
>
> *Görsel: J-Wiki at English Wikipedia · GFDL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SPDC_figure.png)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["İlk İlkeler & Hipotez"] --> B["Baseline & Eval Harness"]
    B --> C["Prototip / Mimari Deney"]
    C --> D["Ablasyon & Stres Testi"]
    D --> E["Güvenlik, Etik & Yayın"]
    E -->|"Açık Kaynak Geri Bildirim"| A
```

---

## 3. Çalıştırılabilir Python Laboratuvarı: Shannon Entropisi ve Pareto Sınırı

```python
import math

def shannon_entropy(probs: list[float]) -> float:
    return -sum(p * math.log2(p) for p in probs if p > 0)

def pareto_front(points: list[tuple[str, float, float]]) -> list[str]:
    # (name, cost_min, score_max)
    front = []
    for name, c, s in points:
        dominated = any((c2 <= c and s2 >= s) and (c2 < c or s2 > s) for _, c2, s2 in points)
        if not dominated:
            front.append(name)
    return front

if __name__ == "__main__":
    print(f"Dengeli dağılım entropisi: {shannon_entropy([0.25, 0.25, 0.25, 0.25]):.2f} bit")
    candidates = [("A", 1.0, 0.72), ("B", 2.0, 0.85), ("C", 2.5, 0.80), ("D", 4.0, 0.91)]
    print("Pareto optimal adaylar:", pareto_front(candidates))
```

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Kuramsal Temeller (%30)** | — | Matematiksel/fiziksel sınırlar ve bilgi kuramı. |
| **Prototip ve Deney Tasarımı (%25)** | — | Baseline, veri kalitesi ve ablasyon. |
| **Değerlendirme ve Sağlamlık (%25)** | — | Metrikler, kenar durumlar ve hata analizi. |
| **Güvenlik, Etik ve Yönetişim (%20)** | — | Risk, lisans, şeffaflık ve politika. |

---

## 5. Kanonik Ders Kitapları

- **I. Goodfellow, Y. Bengio, A. Courville** — *Deep Learning*: Modern derin öğrenme temelleri.
- **D. MacKay** — *Information Theory, Inference, and Learning Algorithms*: Bilgi kuramı ve olasılık.
- **S. Russell & P. Norvig** — *Artificial Intelligence: A Modern Approach*: Klasik ve modern YZ ansiklopedisi.
- **N. Bostrom / B. Christian** — *AI Alignment & Safety Readings*: Risk ve hizalama perspektifleri.
