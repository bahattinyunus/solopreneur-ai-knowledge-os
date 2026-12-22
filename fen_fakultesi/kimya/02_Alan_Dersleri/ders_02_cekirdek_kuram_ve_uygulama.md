[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Kimya: Çekirdek Kuram ve Uygulama
### *Kimya · Kademe 02 Ders ve Uygulama Modülü*

> *“Doğa yalnızca en sade ve en derin yasalarla konuşur; deney ise tek hakemdir.” — **Richard Feynman***

Gözlem, kontrollü deney, ölçüm belirsizliği, istatistiksel çözümleme ve kuramsal modellemeyi doğa bilimleri bütünlüğünde sunar. Bu modül, **Kimya** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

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
![Laboratory glassware](../../../assets/lessons/laboratory_glassware.webp)

> **🔎 Kavram Odağı · Laboratory glassware** — [Vikipedi'de oku](https://en.wikipedia.org/wiki/Laboratory_glassware)
>
> *Görsel: Tweenk · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lab_glassware.jpg)*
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

## 🧪 Çözümlü Hesap Laboratuvarı: Birinci Derece Kinetikte Hız Sabiti

A derişimi 0,100 mol/L iken 120 saniye sonra 0,025 mol/L ölçülsün. Birinci derece modelde ln(A₀/A)=kt; iki yarı ömür geçtiği için t½=60 saniye beklenir. k hesaplandıktan sonra 180 saniyedeki derişim bağımsız bir öngörü olarak üretilir.

```python
# UAOS-ornek: birinci-derece-kinetik
from math import log,exp
A0,A,t=0.100,0.025,120
k=log(A0/A)/t
print(f"k: {k:.5f} 1/s | Yarı ömür: {log(2)/k:.1f} s | A(180 s): {A0*exp(-k*180):.4f} mol/L")
```

**Beklenen çıktı:** `k: 0.01155 1/s | Yarı ömür: 60.0 s | A(180 s): 0.0125 mol/L`

### Varsayımlar ve sık yapılan hatalar

İki veri noktası tepkime derecesini kanıtlamaz. Sıcaklık sabit, ölçüm güvenilir ve ters tepkime ihmal edilebilir kabul edilir. Logaritmada pozitif ve aynı birimde derişimler kullanılmalıdır.

### Uygulama görevi

En az beş zaman noktasını üretin. ln(A)–t doğrusunun eğimini bulun; ölçüm gürültüsü ekleyip uyum artıklarını inceleyin.

### Bu bölümün kaynakları

- P. Atkins ve J. de Paula, Physical Chemistry — tümleşik hız yasaları.

Kaynak önerisi standart kuramsal başvuru içindir; bu paket kapsamında kaynak metni çevrim içi doğrulanmamıştır. Sayısal veriler eğitim için oluşturulmuş örneklerdir.

### Görev için çözüm ipucu

0, 60, 120, 180 ve 240 saniyede derişimler sırasıyla 0,100; 0,050; 0,025; 0,0125; 0,00625 mol/L olur. ln(A) doğrusunun eğimi yaklaşık −0,01155 s⁻¹ bulunur. Gürültülü veride yalnızca uyum katsayısına değil, artıkların zamana göre sistematik desenine de bakın.
