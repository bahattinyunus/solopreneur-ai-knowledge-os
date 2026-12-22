[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Astronomi ve Uzay Bilimleri: Çekirdek Kuram ve Uygulama
### *Astronomi ve Uzay Bilimleri · Kademe 02 Ders ve Uygulama Modülü*

> *“Doğa yalnızca en sade ve en derin yasalarla konuşur; deney ise tek hakemdir.” — **Richard Feynman***

Gözlem, kontrollü deney, ölçüm belirsizliği, istatistiksel çözümleme ve kuramsal modellemeyi doğa bilimleri bütünlüğünde sunar. Bu modül, **Astronomi ve Uzay Bilimleri** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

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
![Samanyolu](../../../assets/lessons/milky_way.webp)

> **🔎 Kavram Odağı · Samanyolu** — Samanyolu (Samanyolu Galaksisi ya da eski adıyla Kehkeşan), Güneş Sistemi'ni de içeren bir galaksidir. Galaksinin adı, Dünya'dan bakıldığında sergilediği görünümü tanımlar ve gece gökyüzünde beliren bu puslu ışık kuşağı, galaksinin diğer kollarında yer alan ve çıplak gözle tek tek ayırt edilemeyecek kadar uzakta bulunan… [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Samanyolu)
>
> *Görsel: ESO/Y. Beletsky · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ESO-VLT-Laser-phot-33a-07.jpg)*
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

---

## 🧪 Çözümlü Hesap Laboratuvarı: Kepler Yasasıyla Dış Gezegen Yörüngesi

Kütlesi Güneşin 0,8 katı olan bir yıldız çevresinde 2 yılda dönen gezegen için, gezegen kütlesi ihmal edilerek P²=a³/M kullanılır. P yıl, a astronomik birim, M Güneş kütlesi birimindedir. Dairesel yörünge varsayımıyla hız 2πa/P olur; 1 AU/yıl≈4,74047 km/s dönüşümü uygulanır.

```python
# UAOS-ornek: kepler-yorunge
from math import pi
M,P=0.8,2
a=(M*P*P)**(1/3)
v=2*pi*a/P*4.74047
print(f"Yarı büyük eksen: {a:.3f} AU | Dairesel hız: {v:.2f} km/s | Sağlama P²: {a**3/M:.2f} yıl²")
```

**Beklenen çıktı:** `Yarı büyük eksen: 1.474 AU | Dairesel hız: 21.95 km/s | Sağlama P²: 4.00 yıl²`

### Varsayımlar ve sık yapılan hatalar

Eliptik yörüngede hız konuma bağlıdır; hesaplanan hız dairesel model içindir. Büyük gezegen kütlesinde toplam kütle kullanılmalıdır. Yörünge ölçeği tek başına yaşanabilirlik kanıtı değildir.

### Uygulama görevi

Güneş kütlesinde P=1 yıl için a=1 AU sonucunu doğrulayın. M sabitken periyodu iki kat artırıp a oranını açıklayın.

### Bu bölümün kaynakları

- OpenStax, Astronomy — Kepler yasaları ve Newton kütleçekimi.

Kaynak önerisi standart kuramsal başvuru içindir; bu paket kapsamında kaynak metni çevrim içi doğrulanmamıştır. Sayısal veriler eğitim için oluşturulmuş örneklerdir.

### Görev için çözüm ipucu

M=1 ve P=1 için a=1 AU çıkar. Kütle sabitken periyodun iki katına çıkması yarı büyük ekseni 2^(2/3)≈1,587 kat artırır; iki kat artırmaz. Bu ölçek ilişkisi, formülün birim bağımlı katsayılarıyla değil boyutsuz oranlarla daha açık görülür.
