[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Stratejik Hammadde Ekonomisi: Çekirdek Kuram ve Uygulama
### *Stratejik Hammadde Ekonomisi · Kademe 02 Ders ve Uygulama Modülü*

> *“İyi iktisatçı yalnızca bir politikanın görünen etkilerini değil, görünmeyen uzun dönem sonuçlarını da okur.” — **Frédéric Bastiat***

Mikro/makro iktisat, finansal raporlama, değerleme, ekonometrik analiz ve kurumsal risk yönetimini vaka ve kodla birleştirir. Bu modül, **Stratejik Hammadde Ekonomisi** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Mikroekonomi ve Karar Temelleri | Arz-talep, esneklik, tüketici/üretici teorisi, piyasa yapıları | Piyasa dengesi vaka analizi |
| 3–4 | Makroekonomi ve Para-Maliye | GSYH, enflasyon, merkez bankası, maliye politikası | Makro gösterge panosu |
| 5–6 | Finansal Muhasebe ve Raporlama | Bilanço, gelir tablosu, nakit akışı ve oran analizi | Şirket mali tablo çözümlemesi |
| 7–8 | Kurumsal Finans ve Değerleme | NPV/IRR, WACC, sermaye yapısı ve risk-getiri (CAPM) | DCF değerleme şablonu |
| 9–10 | Ekonometri ve Veri Analizi | OLS, heterokedastisite, panel veri ve DiD | R/Python ekonometrik çalışma |
| 11–12 | Risk, Sigorta ve Uluslararası Ticaret | Döviz/faiz riski, türevler, ödemeler dengesi ve gümrük | Riskten korunma (hedging) notu |
| 13–14 | Kamu Politikası, Vergi ve Denetim | Bütçe, vergi analizi, iç kontrol ve etik yönetişim | Bütünleşik finans/politika raporu |

<!-- uaos:gorsel -->
![Kobalt](../../../assets/lessons/cobalt.webp)

> **🔎 Kavram Odağı · Kobalt** — Kobalt kimyasal bir elementtir. Sembolü Co ve atom numarası 27'dir. Nikel gibi kobalt da, doğal meteorik demir alaşımlarında bulunan küçük birikintiler dışında, yer kabuğunda yalnızca kimyasal olarak birleşik formda bulunur. İndirgeyici eritme yoluyla üretilen serbest element sert, parlak, gümüş rengi bir metal'dir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Kobalt)
>
> *Görsel: Alchemist-hp (talk) (www.pse-mendelejew.de) · FAL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kobalt_electrolytic_and_1cm3_cube.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["Ekonomik / Finansal Soru"] --> B["Kuramsal Model & Veri"]
    B --> C["Tablo / Ekonometrik Analiz"]
    C --> D["Senaryo & Duyarlılık Testi"]
    D --> E["Risk-Ayarlı Karar Önerisi"]
    E -->|"Performans İzleme"| A
```

---

## 3. Çalıştırılabilir Python Laboratuvarı: DCF / NPV Değerleme ve Duyarlılık Analizi

```python
def npv(rate: float, cash_flows: list[float]) -> float:
    return sum(cf / ((1.0 + rate) ** t) for t, cf in enumerate(cash_flows))

if __name__ == "__main__":
    cfs = [-1000.0, 280.0, 320.0, 360.0, 410.0]
    for r in [0.08, 0.10, 0.12, 0.15]:
        print(f"İskonto %{r*100:>2.0f} -> NPV: {npv(r, cfs):>8.2f} birim")
```

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **İktisadi Kuram (%25)** | — | Piyasa dengesi, esneklik, para ve maliye politikası. |
| **Muhasebe ve Raporlama (%25)** | — | Bilanço, gelir/nakit tabloları ve IFRS/TFRS. |
| **Finans ve Risk (%30)** | — | NPV/IRR, WACC, CAPM ve risk metrikleri. |
| **Ekonometri ve Veri (%20)** | — | Regresyon, hipotez testi ve nedensellik. |

---

## 5. Kanonik Ders Kitapları

- **G. N. Mankiw** — *Principles of Economics*: Mikro ve makroekonomi temel çerçevesi.
- **R. A. Brealey, S. C. Myers, F. Allen** — *Principles of Corporate Finance*: Kurumsal finans ve değerleme kanonu.
- **J. M. Wooldridge** — *Introductory Econometrics*: Uygulamalı ekonometri ve nedensellik.
- **J. C. Hull** — *Options, Futures, and Other Derivatives*: Türev ürünler ve risk yönetimi.
