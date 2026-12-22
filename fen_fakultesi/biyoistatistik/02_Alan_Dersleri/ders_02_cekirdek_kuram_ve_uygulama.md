[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Biyoistatistik: Çekirdek Kuram ve Uygulama
### *Biyoistatistik · Kademe 02 Ders ve Uygulama Modülü*

> *“Matematik, doğanın yazıldığı evrensel dildir; kesinlik onun grameridir.” — **Galileo Galilei***

Aksiyomatik ispat, lineer cebir, olasılık, istatistiksel çıkarım, stokastik modelleme ve sayısal hesaplamayı bütünleştirir. Bu modül, **Biyoistatistik** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Mantık, Kümeler ve İspat Teknikleri | Tümevarım, bağıntılar, sayılabilirlik ve temel cebir | İspat portföyü |
| 3–4 | Analiz ve Lineer Cebir | Limit, süreklilik, vektör uzayları, özdeğer ve SVD | Matris ayrışım uygulaması |
| 5–6 | Olasılık ve Rastgele Değişkenler | Koşullu olasılık, dağılım aileleri, moment üreten fonksiyonlar | Monte Carlo simülasyonu |
| 7–8 | İstatistiksel Çıkarım | MLE, yöntemler, hipotez testleri, güven aralıkları, ANOVA | Hipotez ve etki analizi raporu |
| 9–10 | Regresyon ve Çok Değişkenli Analiz | OLS, GLM, temel bileşenler (PCA) ve düzenlileştirme | Tahminleme ve tanı grafikleri |
| 11–12 | Stokastik Süreçler ve Zaman Serileri | Markov zincirleri, Poisson, ARIMA ve sağkalım analizi | Zaman serisi / risk modeli |
| 13–14 | Optimizasyon ve Sayısal Yöntemler | Dışbükey analiz, Newton-Raphson, gradyan inişi ve hesaplama | Tekrarlanabilir R/Python raporu |

<!-- uaos:gorsel -->
![Kaplan–Meier estimator](../../../assets/lessons/kaplanmeier_estimator.webp)

> **🔎 Kavram Odağı · Kaplan–Meier estimator** — [Vikipedi'de oku](https://en.wikipedia.org/wiki/Kaplan%E2%80%93Meier_estimator)
>
> *Görsel: Bpmcneilly · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kaplan-Meier_Plot.svg)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["Problem Tanımı & Aksiyom"] --> B["Matematiksel / Olasılıksal Model"]
    B --> C["Teorem / İspat veya Kestirim"]
    C --> D["Sayısal Simülasyon & Veri Testi"]
    D --> E["Duyarlılık & Varsayım Kontrolü"]
    E -->|"Model İyileştirme"| B
```

---

## 3. Çalıştırılabilir Python Laboratuvarı: Merkezi Limit Teoremi ve Güven Aralığı Simülasyonu

```python
import random, math

def simulate_clt(n_samples: int = 2000, sample_size: int = 40) -> tuple[float, float]:
    random.seed(42)
    means = [sum(random.random() for _ in range(sample_size)) / sample_size for _ in range(n_samples)]
    mu = sum(means) / len(means)
    var = sum((m - mu) ** 2 for m in means) / len(means)
    return mu, math.sqrt(var)

if __name__ == "__main__":
    mu, sd = simulate_clt()
    theoretical_sd = math.sqrt((1.0 / 12.0) / 40.0)
    print(f"Simüle ortalama: {mu:.4f} (Kuramsal: 0.5000)")
    print(f"Simüle SS: {sd:.4f} (Kuramsal: {theoretical_sd:.4f})")
```

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Analiz ve Lineer Cebir (%30)** | — | Limit, matris ayrışımı, türev ve yakınsama. |
| **Olasılık ve Stokastik (%25)** | — | Dağılımlar, koşullu beklenti ve limit teoremleri. |
| **İstatistiksel Çıkarım (%25)** | — | MLE, hipotez testleri ve regresyon tanısı. |
| **Modelleme ve Uygulama (%20)** | — | Simülasyon, risk/aktüerya ve optimizasyon. |

---

## 5. Kanonik Ders Kitapları

- **G. Strang** — *Introduction to Linear Algebra*: Doğrusal cebirin sezgisel ve uygulamalı kanonu.
- **W. Rudin** — *Principles of Mathematical Analysis*: Kesin analiz ve ispat disiplini.
- **G. Casella & R. L. Berger** — *Statistical Inference*: Matematiksel istatistik temel eseri.
- **S. Ross** — *Introduction to Probability Models*: Olasılık ve stokastik süreçler.
