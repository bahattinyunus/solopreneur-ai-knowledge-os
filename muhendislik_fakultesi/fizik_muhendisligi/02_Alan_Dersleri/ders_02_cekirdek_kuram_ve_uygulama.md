[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Fizik Mühendisliği: Çekirdek Kuram ve Uygulama
### *Fizik Mühendisliği · Kademe 02 Ders ve Uygulama Modülü*

> *“Bilim var olanı inceler; mühendislik ise hiç var olmamış olanı inşa eder.” — **Theodore von Kármán***

Katı mekaniği, termodinamik, akışkanlar mekaniği, malzeme seçimi ve imalat teknolojilerini CAD/FEA/CFD iş akışıyla sentezler. Bu modül, **Fizik Mühendisliği** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Statik, Dinamik ve Teknik Resim | Denge, kafes sistemler, kinematik, ISO teknik resim ve CAD | Parametrik CAD montajı |
| 3–4 | Mukavemet ve Malzeme Seçimi | Eksenel/eğilme/burulma gerilmesi, Mohr çemberi, yorulma | Mil ve kiriş dayanım hesabı |
| 5–6 | Termodinamik ve Isı Çevrimleri | Saf maddeler, Rankine, Brayton, Otto/Diesel ve soğutma çevrimleri | Çevrim verim optimizasyonu |
| 7–8 | Akışkanlar Mekaniği | Bernoulli, boru kayıpları, pompa/türbin ve sınır tabaka | Boru hattı ve basınç kaybı analizi |
| 9–10 | Isı Transferi ve Isı Değiştiriciler | İletim, taşınım, ışınım, boyutsuz sayılar (Nu, Pr, Re) | Isı değiştirici boyutlandırma |
| 11–12 | Makine Elemanları ve İmalat | Dişliler, rulmanlar, cıvata bağlantıları, talaşlı/eklemeli imalat | Güç aktarım kutusu tasarımı |
| 13–14 | Titreşim, Kontrol ve FEA/CFD | Modal analiz, sönüm, yakınsama testi ve tasarım doğrulama | Doğrulanmış bitirme simülasyonu |

<!-- uaos:gorsel -->
![Parçacık hızlandırıcı](../../../assets/lessons/particle_accelerator.webp)

> **🔎 Kavram Odağı · Parçacık hızlandırıcı** — Parçacık hızlandırıcı, yüklü parçacıkları yüksek hızlara çıkarmak ve demet halinde bir arada tutmak için elektromanyetik alanları kullanan araçların genel adıdır. Büyük hızlandırıcılar parçacık fiziğinde çarpıştırıcılar olarak bilinirler (örn. CERN'deki LHC, Brookhaven Ulusal Laboratuvarı’ndaki RHIC ve Fermilab’daki Tevatron). [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Par%C3%A7ac%C4%B1k_h%C4%B1zland%C4%B1r%C4%B1c%C4%B1)
>
> *Görsel: Fermilab, Reidar Hahn · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fermilab.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["İşlev & Yük Tanımı"] --> B["Analitik Hesap & Malzeme"]
    B --> C["Parametrik 3B CAD & GD&T"]
    C --> D["FEA / CFD / Termal Doğrulama"]
    D --> E["Prototip & Test Standı"]
    E -->|"Tasarım İyileştirme"| C
```

---

## 3. Çalıştırılabilir Python Laboratuvarı: Euler Burkulma ve Carnot/Rankine Verim Analizi

```python
import math

def euler_critical_load(e_pa: float, i_m4: float, l_eff_m: float) -> float:
    return (math.pi ** 2) * e_pa * i_m4 / (l_eff_m ** 2)

def carnot_efficiency(t_cold_k: float, t_hot_k: float) -> float:
    return 1.0 - (t_cold_k / t_hot_k)

if __name__ == "__main__":
    p_cr = euler_critical_load(e_pa=200e9, i_m4=8.33e-6, l_eff_m=2.0)
    print(f"Çelik kolon kritik burkulma yükü: {p_cr / 1e3:.1f} kN")
    print(f"Carnot üst verim sınırı (300 K / 900 K): {carnot_efficiency(300, 900):.1%}")
```

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Statik, Dinamik ve Mukavemet (%30)** | — | Denge, gerilme analizi, yorulma ve burkulma. |
| **Termodinamik ve Isı Transferi (%25)** | — | Çevrim analizi, ısı değiştiriciler ve verimlilik. |
| **Akışkanlar Mekaniği (%20)** | — | Basınç kayıpları, pompa/türbin seçimi ve akış rejimleri. |
| **Tasarım, Malzeme ve İmalat (%25)** | — | GD&T, makine elemanları, DfMA ve emniyet standartları. |

---

## 5. Kanonik Ders Kitapları

- **R. C. Hibbeler** — *Engineering Mechanics & Mechanics of Materials*: Statik, dinamik ve mukavemetin standart ders kaynağı.
- **Yunus A. Çengel & Michael A. Boles** — *Thermodynamics: An Engineering Approach*: Termodinamik ve enerji çevrimleri.
- **Frank M. White** — *Fluid Mechanics*: Akışkanlar mekaniği ve boyutsuz analiz.
- **Richard G. Budynas & J. Keith Nisbett** — *Shigley's Mechanical Engineering Design*: Makine elemanları ve yorulma tasarımı.
