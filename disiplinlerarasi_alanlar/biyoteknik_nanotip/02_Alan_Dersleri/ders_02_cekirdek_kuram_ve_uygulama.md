[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Biyoteknik Nanotıp: Çekirdek Kuram ve Uygulama
### *Biyoteknik Nanotıp · Kademe 02 Ders ve Uygulama Modülü*

> *“Yaşam, moleküler bilginin termodinamik ve evrimsel zaman içinde ustaca orkestrasyonudur.” — **Francis Crick***

Moleküler genetik, analitik kimya, farmakokinetik, biyoinformatik ve kalite-düzenleme standartlarını bütünleştirir. Bu modül, **Biyoteknik Nanotıp** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Biyomoleküller ve Biyogüvenlik | Proteinler, nükleik asitler, pipetleme, çözelti hazırlama | Tampon ve molarite hesabı |
| 3–4 | Hücre Biyolojisi ve Genetik | Gen ekspresyonu, sinyal iletimi, hücre döngüsü ve mutasyon | PCR / jel elektroforez planı |
| 5–6 | Analitik Yöntemler ve Enstrümantasyon | HPLC, UV-Vis, kütle spektrometrisi, ELISA | Kalibrasyon ve validasyon raporu |
| 7–8 | Farmakoloji / Moleküler Mekanizmalar | Reseptörler, ADME, ilaç-ilaç etkileşimleri, enzim kinetiği | Doz-yanıt eğrisi analizi |
| 9–10 | Genomik, Biyoinformatik ve Çoklu-Omik | Hizalama, diferansiyel ekspresyon, yapısal modelleme | RNA-seq / hizalama boru hattı |
| 11–12 | Formülasyon, Biyoproses ve Nanotaşıyıcılar | Salım sistemleri, stabilite testi, steril üretim | Preformülasyon tasarım dosyası |
| 13–14 | Düzenleyici Bilim, GLP/GMP ve Biyoetik | Klinik fazlar (I–IV), ruhsatlandırma ve patent | Kalite ve ruhsat yol haritası |

<!-- uaos:gorsel -->
![Nanopartikül](../../../assets/lessons/nanoparticle.webp)

> **🔎 Kavram Odağı · Nanopartikül** — Nanopartikül veya nanoparçacık, bir maddenin boyutları 100 nanometre ve altında kalan toz parçalarına verilen addır. Nanoteknolojinin temelini oluşturmaktadır. Nanopartiküller hacimsel yapılı malzemelerden çok daha üstün özellikler sergilemektedir. Nanopartikül demir, çinko, demiroksit ve magnetaktik cisimlerden elde edilir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Nanopartik%C3%BCl)
>
> *Görsel: Nandiyanto · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mesoporous_Silica_Nanoparticle.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["Hedef Keşfi & Omik Analiz"] --> B["Moleküler Tasarım / Tarama"]
    B --> C["In-Vitro / Analitik Validasyon"]
    C --> D["Formülasyon & PK/PD Modeli"]
    D --> E["Preklinik & Klinik Fazlar"]
    E -->|"Ruhsat & Farmakovijilans"| A
```

---

## 3. Çalıştırılabilir Python Laboratuvarı: Michaelis–Menten ve Tek Bölmeli PK Simülasyonu

```python
import math

def mm_velocity(s: float, vmax: float, km: float) -> float:
    return (vmax * s) / (km + s)

def pk_conc(dose_mg: float, vd_l: float, ke_per_h: float, t_h: float) -> float:
    return (dose_mg / vd_l) * math.exp(-ke_per_h * t_h)

if __name__ == "__main__":
    print(f"V([S]=Km): {mm_velocity(5.0, 100.0, 5.0):.1f} µmol/min")
    t_half = math.log(2) / 0.12
    print(f"Yarı ömür t1/2: {t_half:.2f} saat | t=6s derişim: {pk_conc(500, 40, 0.12, 6):.2f} mg/L")
```

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Biyokimya ve Moleküler Temeller (%30)** | — | Biyomoleküller, gen ifadesi ve enzim kinetiği. |
| **Analitik ve Formülasyon (%25)** | — | HPLC/MS, validasyon ve taşıyıcı sistemler. |
| **PK/PD ve Farmakoloji (%25)** | — | ADME, yarı ömür, doz ve güvenlik. |
| **Kalite, Biyoetik ve Düzenleme (%20)** | — | GLP/GMP, ICH ve klinik faz süreçleri. |

---

## 5. Kanonik Ders Kitapları

- **D. L. Nelson & M. M. Cox** — *Lehninger Principles of Biochemistry*: Biyokimya ve metabolizma kanonu.
- **B. Alberts et al.** — *Molecular Biology of the Cell*: Hücre ve moleküler genetik başyapıtı.
- **M. E. Aulton & K. M. G. Taylor** — *Aulton's Pharmaceutics*: İlaç şekilleri ve formülasyon bilimi.
- **L. L. Brunton** — *Goodman & Gilman's Pharmacology*: Farmakokinetik ve farmakodinamik standardı.
