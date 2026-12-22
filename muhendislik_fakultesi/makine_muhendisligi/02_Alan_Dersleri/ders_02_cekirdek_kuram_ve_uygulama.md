[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Makine Mühendisliği: Çekirdek Kuram ve Uygulama
### *Makine Mühendisliği · Kademe 02 Ders ve Uygulama Modülü*

> *“Bilim var olanı inceler; mühendislik ise hiç var olmamış olanı inşa eder.” — **Theodore von Kármán***

Katı mekaniği, termodinamik, akışkanlar mekaniği, malzeme seçimi ve imalat teknolojilerini CAD/FEA/CFD iş akışıyla sentezler. Bu modül, **Makine Mühendisliği** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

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
![Buhar makinesi](../../../assets/lessons/steam_engine.webp)

> **🔎 Kavram Odağı · Buhar makinesi** — Buhar makinesi, buharın içinde var olan ısı enerjisini, mekanik enerjiye dönüştüren bir dıştan yanmalı motordur. Buhar makineleri, lokomotifler, buharlı gemiler, pompalar, buharlı traktörler ve endüstriyel devreler olabilir. Bir buhar makinesi basınç altında buhar üretmek için suyu kaynatacak bir kazana ihtiyaç duyar. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Buhar_makinesi)
>
> *Görsel: Petar Milošević · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Steam_locomotive_gear_(J%C5%BD_06-018;_Slovenia).jpg)*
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

---

## 6. Çözümlü Laboratuvar: Boru Hattı ve Pompa Gücü

İç çapı $D=0{,}05$ m, uzunluğu $L=100$ m olan düz ve pürüzsüz borudan $Q=0{,}01$ m³/s su taşınıyor. $\rho=1000$ kg/m³, $\mu=0{,}001$ Pa·s için:

$$V=\frac{Q}{\pi D^2/4}=5{,}093\ \text{m/s},\qquad Re=\frac{\rho VD}{\mu}\approx254\,648$$

Akış türbülanslıdır. Darcy sürtünme katsayısı için Blasius yaklaşımı $f=0{,}3164Re^{-1/4}$ kullanılırsa $f\approx0{,}0141$ ve

$$h_f=f\frac{L}{D}\frac{V^2}{2g}\approx37{,}2\ \text{m}$$

bulunur. %75 pompa verimiyle gerekli mil gücü $P=\rho gQh_f/\eta\approx4{,}9$ kW olur.

```python
import math
rho, mu, g = 1000.0, 0.001, 9.81
D, L, Q, efficiency = 0.05, 100.0, 0.01, 0.75
V = Q / (math.pi * D**2 / 4)
Re = rho * V * D / mu
f = 0.3164 * Re**(-0.25)
hf = f * (L / D) * V**2 / (2 * g)
power = rho * g * Q * hf / efficiency
print(f"Re: {Re:.0f} | Kayıp: {hf:.1f} m | Güç: {power / 1000:.1f} kW")
```

**Beklenen çıktı:** `Re: 254648 | Kayıp: 37.2 m | Güç: 4.9 kW`.

**Yaygın hata:** Fanning ve Darcy katsayılarını karıştırmak; ikincisi birincisinin dört katıdır. Blasius bağıntısı pürüzlülüğü, vanaları, dirsekleri ve giriş–çıkış kayıplarını kapsamaz.

**Uygulama görevi:** Çapı 40 mm'ye düşürüp güç değişimini inceleyin; ardından yerel kayıp katsayıları toplamı $\sum K=6$ için toplam yük kaybını yeniden hesaplayın.

**Kaynak:** White, *Fluid Mechanics*, tam gelişmiş boru akışı ve Darcy–Weisbach kayıpları.
