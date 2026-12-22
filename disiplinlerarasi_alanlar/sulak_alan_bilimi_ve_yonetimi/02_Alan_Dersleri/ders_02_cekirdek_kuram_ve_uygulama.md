[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Sulak Alan Bilimi ve Yönetimi: Çekirdek Kuram ve Uygulama
### *Sulak Alan Bilimi ve Yönetimi · Kademe 02 Ders ve Uygulama Modülü*

> *“Doğa yalnızca en sade ve en derin yasalarla konuşur; deney ise tek hakemdir.” — **Richard Feynman***

Gözlem, kontrollü deney, ölçüm belirsizliği, istatistiksel çözümleme ve kuramsal modellemeyi doğa bilimleri bütünlüğünde sunar. Bu modül, **Sulak Alan Bilimi ve Yönetimi** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Bilimsel Yöntem ve Laboratuvar Güvenliği | Ölçüm, hata yayılımı, kalibrasyon ve veri kaydı | Belirsizlik analizi deneyi |
| 3–4 | Temel Kuram ve Matematiksel Modeller | Mekanik/yapısal temeller, denge ve diferansiyel modeller | Kavramsal model raporu |
| 5–6 | Yapı, Bileşim ve Etkileşim | Spektroskopi, mikroskopi, kimyasal/jeolojik/biyolojik analiz | Numune karakterizasyon dosyası |
| 7–8 | Dinamik Süreçler ve Akışlar | Kinetik, dalga/alan, ekosistem veya yer dinamiği | Zaman serisi gözlem analizi |
| 9–10 | Arazi / Gözlem / Deney Metodolojisi | Örnekleme planı, saha ölçümü, kontrol grupları | Arazi veya laboratuvar raporu |
| 11–12 | Veri Analizi ve Sayısal Modelleme | İstatistiksel testler, görselleştirme ve simülasyon | Python/R veri analizi defteri |
| 13–14 | Sentez, Sürdürülebilirlik ve Bilim Etiği | Çevresel etki, restorasyon ve bilimsel yayın hazırlığı | Bilimsel poster ve makale taslağı |

<!-- uaos:gorsel -->
![Ramsar Sözleşmesi](../../../assets/lessons/ramsar_convention.webp)

> **🔎 Kavram Odağı · Ramsar Sözleşmesi** — Ramsar Sözleşmesi (Özellikle Su Kuşları Yaşama Ortamı Olarak Uluslararası Öneme Sahip Sulak Alanlar Hakkında Sözleşme) sulak alanların korunması ve sürdürülebilir kullanımını sağlamayı amaçlayan uluslararası bir sözleşmedir. Sözleşme adını 2 Şubat 1971 tarihinde İran'da imzalandığı şehir olan Ramsar şehrinden almaktadır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Ramsar_S%C3%B6zle%C5%9Fmesi)
>
> *Görsel: Powell.Ramsar · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Archipel_Bolama-Bijagos_Ramsar_Site_in_Guinea-Bissau.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["Doğa Gözlemi & Soru"] --> B["Yanlışlanabilir Hipotez"]
    B --> C["Kontrollü Deney / Saha Ölçümü"]
    C --> D["İstatistiksel & Hata Analizi"]
    D --> E["Model Doğrulama / Revizyon"]
    E -->|"Yeni Öngörü"| A
```

---

## 3. Çalıştırılabilir Python Laboratuvarı: Radyoaktif Bozunma ve Hata Yayılımı

```python
import math

def decay_age(n_over_n0: float, half_life: float) -> float:
    lam = math.log(2.0) / half_life
    return -math.log(n_over_n0) / lam

def relative_error_product(rel_errors: list[float]) -> float:
    return math.sqrt(sum(e ** 2 for e in rel_errors))

if __name__ == "__main__":
    print(f"C-14 örnek yaşı (%60 kalan): {decay_age(0.60, 5730.0):.0f} yıl")
    print(f"Çarpım toplam bağıl belirsizlik: {relative_error_product([0.02, 0.03, 0.015]):.2%}")
```

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Temel Kuram ve Yasalar (%30)** | — | Korunum ilkeleri, yapı ve denge mekanizmaları. |
| **Deney ve Arazi Yöntemleri (%25)** | — | Örnekleme, kalibrasyon ve güvenlik. |
| **Veri ve Hata Analizi (%25)** | — | Belirsizlik yayılımı, grafikleme ve hipotez testi. |
| **Sentez ve Bilim Etiği (%20)** | — | Literatür yorumu, tekrarlanabilirlik ve çevresel etki. |

---

## 5. Kanonik Ders Kitapları

- **D. Halliday, R. Resnick, J. Walker** — *Fundamentals of Physics*: Temel fizik ve problem çözme.
- **P. Atkins & J. de Paula** — *Physical Chemistry*: Termodinamik, kinetik ve spektroskopi.
- **N. A. Campbell & J. B. Reece** — *Campbell Biology*: Modern biyoloji ve ekoloji temelleri.
- **S. Marshak** — *Earth: Portrait of a Planet*: Jeoloji ve yer sistemleri bilimi.
