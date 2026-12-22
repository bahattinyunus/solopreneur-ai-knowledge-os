[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Havacılık Yönetimi: Çekirdek Kuram ve Uygulama
### *Havacılık Yönetimi · Kademe 02 Ders ve Uygulama Modülü*

> *“Strateji, ne yapacağınıza olduğu kadar ne yapmayacağınıza karar vermektir.” — **Michael Porter***

Stratejik yönetim, pazarlama, finansal okuryazarlık, insan kaynakları, ticaret ve operasyon disiplinlerini vaka temelli sentezler. Bu modül, **Havacılık Yönetimi** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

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
![Havayolu şirketi](../../../assets/lessons/airline.webp)

> **🔎 Kavram Odağı · Havayolu şirketi** — Havayolu ya da hava yolu, hava taşıtlarıyla (büyük oranda uçaklarla), insan ve yük taşımacılığı yapan ticari şirket. Hızlı bir taşıma türü olan havayolu taşımacılığı diğer ulaşım metotlarına göre daha masraflıdır. Havayolu taşımacılığının önemli bir kısmı ekspres ve kurye kargo taşımacılığıdır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Havayolu_%C5%9Firketi)
>
> *Görsel: MarcelX42 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Frankfurt_Airport_United_Airlines_Boeing_777-224ER_N77006_(DSC02815).jpg)*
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
