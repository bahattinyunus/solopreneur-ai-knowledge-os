[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Enerji Yönetimi: Çekirdek Kuram ve Uygulama
### *Enerji Yönetimi · Kademe 02 Ders ve Uygulama Modülü*

> *“Strateji, ne yapacağınıza olduğu kadar ne yapmayacağınıza karar vermektir.” — **Michael Porter***

Stratejik yönetim, pazarlama, finansal okuryazarlık, insan kaynakları, ticaret ve operasyon disiplinlerini vaka temelli sentezler. Bu modül, **Enerji Yönetimi** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Yönetim Bilimi ve Örgüt Kuramı | Planlama, örgütleme, liderlik, kontrol ve örgüt kültürü | Kurum analizi notu |
| 3–4 | Pazarlama ve Müşteri İçgörüsü | Segmentasyon, değer önerisi, fiyatlandırma ve kanal yönetimi | Pazarlama planı taslağı |
| 5–6 | Finansal Yönetim ve Bütçeleme | Nakit akışı, başabaş, maliyet muhasebesi ve bütçe kontrolü | İş planı finansal tablosu |
| 7–8 | İnsan Kaynakları ve Örgütsel Davranış | Yetkinlik, performans, motivasyon ve çatışma yönetimi | İşe alım/yetkinlik matrisi |
| 9–10 | Operasyon, Dış Ticaret ve Lojistik | Tedarik ağları, Incoterms, gümrük ve stok stratejisi | Dış ticaret maliyet hesabı |
| 11–12 | Dijital Dönüşüm ve Girişimcilik | İş modeli kanvası, veri analitiği, platform ekonomisi | MVP doğrulama dosyası |
| 13–14 | Stratejik Yönetim, Etik ve ESG | Porter 5 Güç, kurumsal yönetişim ve sürdürülebilirlik | Kapsamlı strateji raporu |

<!-- uaos:gorsel -->
![Akıllı sayaç](../../../assets/lessons/smart_meter.webp)

> **🔎 Kavram Odağı · Akıllı sayaç** — Akıllı sayaç elektronik bir cihazdır. Elektrik enerjisi tüketimi, voltaj seviyeleri, akım ve güç faktörü gibi bilgileri kaydeder. Akıllı sayaçlar, tüketim davranışının daha net olması için tüketiciye sistem izleme ve müşteri faturalandırması için elektrik tedarikçilerini iletir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Ak%C4%B1ll%C4%B1_saya%C3%A7)
>
> *Görsel: EVB Energy Ltd (no mention of the photographer required) · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Intelligenter_zaehler-_Smart_meter.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["Çevre & Pazar Analizi"] --> B["Değer Önerisi & Strateji"]
    B --> C["Kaynak, Bütçe & Ekip Planı"]
    C --> D["Operasyon & Tedarik Yürütme"]
    D --> E["KPI / OKR & Müşteri Geri Bildirimi"]
    E -->|"Uyarlama"| B
```

---

## 3. Uygulamalı İş Vakası: Başabaş, Birim Ekonomi ve Stratejik Karar Analizi

```python
def unit_economics(arpu_monthly: float, gross_margin: float, churn_monthly: float, cac: float) -> dict:
    ltv = (arpu_monthly * gross_margin) / churn_monthly
    payback_months = cac / (arpu_monthly * gross_margin)
    return {"LTV": ltv, "ratio": ltv / cac, "payback_m": payback_months}

if __name__ == "__main__":
    res = unit_economics(arpu_monthly=120, gross_margin=0.75, churn_monthly=0.05, cac=350)
    print(f"LTV: {res['LTV']:.0f} | LTV/CAC: {res['ratio']:.2f} | Geri dönüş: {res['payback_m']:.1f} ay")
```

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Strateji ve Örgüt (%25)** | — | SWOT/PESTEL, Porter 5 Güç ve yönetişim. |
| **Finansal & Birim Ekonomi (%25)** | — | Başabaş, bütçe, LTV/CAC ve yatırım getirisi. |
| **Pazarlama & Ticaret (%25)** | — | Segmentasyon, fiyatlandırma ve Incoterms. |
| **Operasyon, İK ve Etik (%25)** | — | Proje yönetimi, KPI/OKR ve sürdürülebilirlik. |

---

## 5. Kanonik Ders Kitapları

- **P. Drucker** — *The Effective Executive*: Yönetsel etkinlik ve öncelik yönetimi klasiği.
- **M. E. Porter** — *Competitive Strategy*: Rekabet avantajı ve sektör analizi.
- **P. Kotler & K. L. Keller** — *Marketing Management*: Modern pazarlama ve değer önerisi.
- **A. Osterwalder & Y. Pigneur** — *Business Model Generation*: İş modeli tasarımı ve yenilik.
