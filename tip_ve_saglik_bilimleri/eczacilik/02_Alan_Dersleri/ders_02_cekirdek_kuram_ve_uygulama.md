[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Eczacılık: Çekirdek Kuram ve Uygulama
### *Eczacılık · Kademe 02 Ders ve Uygulama Modülü*

> *“Yaşam, moleküler bilginin termodinamik ve evrimsel zaman içinde ustaca orkestrasyonudur.” — **Francis Crick***

Moleküler genetik, analitik kimya, farmakokinetik, biyoinformatik ve kalite-düzenleme standartlarını bütünleştirir. Bu modül, **Eczacılık** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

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
![Tablet](../../../assets/lessons/tablet_pharmacy.webp)

> **🔎 Kavram Odağı · Tablet** — Tablet, ilacın dozaj şekillerinden biridir. Toz halindeki hammaddelerin karıştırılıp, basılarak katı hale getirilmesiyle elde edilir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Tablet_%28ila%C3%A7%29)
>
> *Görsel: David Richfield · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:FlattenedRoundPills.jpg)*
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

---

## 🧪 Çözümlü Hesap Laboratuvarı: Yarı Ömür ve Kararlı Duruma Ulaşma Süresi

> ⚠️ Bu bölüm hesaplama becerisi kazandırmak için hazırlanmış eğitsel bir örnektir; klinik karar ya da bireysel öneri değildir.

**Olay:** Tek kompartmanlı modelde bir ilacın dağılım hacmi 40 L, klirensi 4 L/saat'tir. Eliminasyon hız sabiti $k = CL / V_d$, yarı ömür $t_{1/2} = \ln 2 / k$'dir. Yinelenen dozlamada kararlı durum derişiminin yaklaşık %97'sine beş yarı ömürde ulaşılır. Yarı ömrü, kararlı duruma ulaşma süresini ve 12 saat sonra kalan ilaç oranını hesaplayın.

```python
# UAOS-ornek: yari-omur
from math import exp, log
vd, cl = 40, 4
k = cl / vd
yari = log(2) / k
print(f"k: {k:.2f} 1/saat | Yarı ömür: {yari:.1f} saat | Kararlı durum: yaklaşık {5 * yari:.0f} saat | 12 saatte kalan: %{exp(-k * 12) * 100:.0f}")
```

**Beklenen çıktı:** `k: 0.10 1/saat | Yarı ömür: 6.9 saat | Kararlı durum: yaklaşık 35 saat | 12 saatte kalan: %30`

### Sık yapılan hatalar

- Yarı ömrü dozla ilişkilendirmek: birinci derece kinetikte yarı ömür dozdan bağımsızdır; doz yalnızca derişim düzeyini değiştirir.
- Modeli her ilaca uygulamak: doyurulabilir eliminasyon ya da çok kompartmanlı dağılım gösteren ilaçlarda bu basit bağıntılar geçerli olmaz.

### Uygulama görevi

Klirens yarıya düştüğünde (ör. böbrek işlevi azaldığında) yarı ömrün ve kararlı duruma ulaşma süresinin nasıl değiştiğini hesaplayın ve derişim–zaman eğrisini çizin.

### Bu bölümün kaynakları

- Shargel, L. & Yu, A. B. C., *Applied Biopharmaceutics & Pharmacokinetics*.
- Rowland, M. & Tozer, T. N., *Clinical Pharmacokinetics and Pharmacodynamics*.
