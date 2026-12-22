[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Düşük İrtifa Teknolojisi ve İHA: Çekirdek Kuram ve Uygulama
### *Düşük İrtifa Teknolojisi ve İHA · Kademe 02 Ders ve Uygulama Modülü*

> *“Uçmak, yerçekimini inkâr etmek değil; fiziğin yasalarını kusursuz bir hassasiyetle yönetmektir.” — **Orville Wright***

Aerodinamik, yapısal dayanım, itki, uçuş kontrolü ve sertifikasyon disiplinlerini bütüncül sistem mühendisliğiyle birleştirir. Bu modül, **Düşük İrtifa Teknolojisi ve İHA** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Atmosfer Fiziği ve Uçuş Mekaniği | Standart atmosfer (ISA), uçuş performansı ve zarf analizi | Uçuş performans hesabı |
| 3–4 | Sıkıştırılamaz ve Sıkıştırılabilir Aerodinamik | Kanat profilleri, şok dalgaları, kaldırma-sürükleme kutbu | XFLR5 / OpenFOAM profil analizi |
| 5–6 | Hava/Uzay Yapıları ve Aeroelastisite | İnce cidarlı kabuklar, kompozitler, çırpıntı ve yorulma | Kanat kutusu FEA raporu |
| 7–8 | İtki Sistemleri ve Termodinamik | Turbofan, roket nozülü, elektrikli/hibrit İHA tahriki | İtki çevrim ve menzil hesabı |
| 9–10 | Uçuş Kararlılığı ve Otopilot Kontrolü | Doğrusal uçuş modelleri, LQR/PID, durum kestirimi | Simulink / Python 6-DoF model |
| 11–12 | Yörünge Mekaniği ve Uzay Sistemleri | Kepler kanunları, Hohmann transferi, ADCS ve güç bütçesi | Görev bütçesi (mission budget) |
| 13–14 | Aviyonik, Görev Bilgisayarı ve Sertifikasyon | MAVLink/ARINC, emniyet analizi (FHA/FMEA), uçuş testi | Ön tasarım incelemesi (PDR) |

<!-- uaos:gorsel -->
![Teslimat dronu](../../../assets/lessons/delivery_drone.webp)

> **🔎 Kavram Odağı · Teslimat dronu** — Teslimat dronu, teslimat amacıyla kullanılan insansız hava aracıdır. Teslimat dronları tipik olarak otonom ve elektriklidir. COVID-19 pandemisi zamanında teslimat dronları yaygın olarak posta, yemek teslimi ve paket teslimi'nde, ayrıca kan ürünleri, aşılar, ilaçlar, tıbbi numuneler ve tıbbi ürünleri taşımak için kullanıldı. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Teslimat_dronu)
>
> *Görsel: Roksenhorn · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Zipline-package-drop.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["Görev Gereksinimleri"] --> B["Aerodinamik & Kütle Bütçesi"]
    B --> C["Yapı, İtki & Aviyonik"]
    C --> D["6-DoF Simülasyon & HIL"]
    D --> E["Rüzgar Tüneli & Uçuş Testi"]
    E -->|"Sertifikasyon"| A
```

---

## 3. Çalıştırılabilir Python Laboratuvarı: Tsiolkovsky Delta-V ve Hohmann Transfer Hesabı

```python
import math

def tsiolkovsky_dv(isp_s: float, m0: float, mf: float, g0: float = 9.80665) -> float:
    return isp_s * g0 * math.log(m0 / mf)

def hohmann_dv(r1_km: float, r2_km: float, mu: float = 398600.4418) -> tuple[float, float]:
    v1 = math.sqrt(mu / r1_km)
    v2 = math.sqrt(mu / r2_km)
    vt1 = math.sqrt(mu * (2.0 / r1_km - 2.0 / (r1_km + r2_km)))
    vt2 = math.sqrt(mu * (2.0 / r2_km - 2.0 / (r1_km + r2_km)))
    return abs(vt1 - v1), abs(v2 - vt2)

if __name__ == "__main__":
    print(f"Delta-V (Isp=320s, m0/mf=3.5): {tsiolkovsky_dv(320, 3500, 1000):.1f} m/s")
    dv1, dv2 = hohmann_dv(6778, 42164)
    print(f"LEO->GEO Hohmann toplam Δv: {dv1 + dv2:.2f} km/s (dv1={dv1:.2f}, dv2={dv2:.2f})")
```

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Aerodinamik ve Performans (%30)** | — | Taşıma/sürükleme, menzil, tırmanma ve zarf hesabı. |
| **Yapı ve İtki (%25)** | — | Hafif yapılar, kompozitler ve itki çevrim verimliliği. |
| **GNC ve Aviyonik (%25)** | — | Kararlılık, kontrol döngüleri ve veri yolları. |
| **Emniyet ve Sertifikasyon (%20)** | — | DO-178C/254, FMEA ve uçuş test prosedürleri. |

---

## 5. Kanonik Ders Kitapları

- **John D. Anderson** — *Introduction to Flight & Fundamentals of Aerodynamics*: Aerodinamik ve uçuş performans kanonu.
- **Howard D. Curtis** — *Orbital Mechanics for Engineering Students*: Yörünge dinamiği ve uzay manevraları.
- **Robert C. Nelson** — *Flight Stability and Automatic Control*: Uçuş kararlılığı ve otopilot temelleri.
- **Daniel P. Raymer** — *Aircraft Design: A Conceptual Approach*: Kavramsal hava aracı boyutlandırma ve bütçeleme.
