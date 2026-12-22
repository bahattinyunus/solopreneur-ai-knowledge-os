[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ İstatistik: Çekirdek Kuram ve Uygulama
### *İstatistik · Kademe 02 Ders ve Uygulama Modülü*

> *“Matematik, doğanın yazıldığı evrensel dildir; kesinlik onun grameridir.” — **Galileo Galilei***

Aksiyomatik ispat, lineer cebir, olasılık, istatistiksel çıkarım, stokastik modelleme ve sayısal hesaplamayı bütünleştirir. Bu modül, **İstatistik** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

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
![Serpilme diyagramı](../../../assets/lessons/scatter_plot.webp)

> **🔎 Kavram Odağı · Serpilme diyagramı** — Serpilme diyagramı, bir tür kalite diyagramı. Serpilme diyagramı, iki farklı değişkenin arasındaki ilişkiyi belirlemek için kullanılır. Aralarındaki ilişkinin sebebi görülemese de, ilgili iki değişkenin arasında direkt olarak bir ilişki bulunup bulunmadığı ve bu ilişkinin ne derece güçlü olduğu görülebilir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Serpilme_diyagram%C4%B1)
>
> *Görsel: DanielPenfield · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Scatter_diagram_for_quality_characteristic_XXX.svg)*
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

---

## 🧪 Çözümlü Hesap Laboratuvarı: Bir Oran İçin Wilson Güven Aralığı

100 bağımsız denemede 60 başarı gözlendi. Nokta tahmini 0,60 olsa da örnekleme belirsizliği vardır. %95 Wilson aralığı, z=1,96 kullanarak merkezi ve yarı genişliği ayrı hesaplar. Normal yaklaşımın basit p ± z·SE aralığından farklı olarak sınırlar küçük örneklerde daha dengeli davranır.

```python
# UAOS-ornek: wilson-araligi
from math import sqrt
n,k,z=100,60,1.96
p=k/n
den=1+z*z/n
merkez=(p+z*z/(2*n))/den
yari=z*sqrt(p*(1-p)/n+z*z/(4*n*n))/den
print(f"Oran: %{100*p:.1f} | Wilson %95: %{100*(merkez-yari):.1f}–%{100*(merkez+yari):.1f}")
```

**Beklenen çıktı:** `Oran: %60.0 | Wilson %95: %50.2–%69.1`

### Varsayımlar ve sık yapılan hatalar

Bağımsız Bernoulli denemeleri varsayılır. %95, sabit parametrenin bu tek aralıkta %95 olasılıkla bulunduğu anlamına gelmez; tekrarlanan örneklemelerde yöntemin kapsama oranını anlatır.

### Uygulama görevi

n=20 ve k=12 için tekrar hesaplayın. Örneklem büyüklüğünün aralık genişliğine etkisini karşılaştırın.

### Bu bölümün kaynakları

- E. B. Wilson (1927), Probable Inference, the Law of Succession, and Statistical Inference, JASA 22(158), 209–212.

Kaynak önerisi standart kuramsal başvuru içindir; bu paket kapsamında kaynak metni çevrim içi doğrulanmamıştır. Sayısal veriler eğitim için oluşturulmuş örneklerdir.

### Görev için çözüm ipucu

20 denemede 12 başarı için Wilson sınırları yaklaşık %38,7–%78,1 olur. Nokta tahmini yine %60 olmasına rağmen aralık genişlemiştir. Daha küçük örneklem, aynı başarı oranı için daha az bilgi taşır; bu fark yöntemin hatası değil, belirsizliğin ifadesidir.
