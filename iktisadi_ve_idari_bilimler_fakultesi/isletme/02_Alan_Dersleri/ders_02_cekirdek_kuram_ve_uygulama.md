[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ İşletme: Çekirdek Kuram ve Uygulama
### *İşletme · Kademe 02 Ders ve Uygulama Modülü*

> *“Strateji, ne yapacağınıza olduğu kadar ne yapmayacağınıza karar vermektir.” — **Michael Porter***

Stratejik yönetim, pazarlama, finansal okuryazarlık, insan kaynakları, ticaret ve operasyon disiplinlerini vaka temelli sentezler. Bu modül, **İşletme** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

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
![Pazarlama](../../../assets/lessons/marketing.webp)

> **🔎 Kavram Odağı · Pazarlama** — Pazarlama firmaların veya şirketlerin, herhangi ürün veya hizmet'lerin müşterilerinin ilgisini çekeceğini tayin etmeleri ve satış, hizmet, ticaret, reklam, iletişim ve işletme idaresi geliştirmeleri için stratejileri belirlemeleri sürecidir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Pazarlama)
>
> *Görsel: Photo: Bernard Gotfryd - Edited from tif by Cart · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Steve_Jobs_and_Macintosh_computer,_January_1984,_by_Bernard_Gotfryd_-_edited.jpg)*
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

---

## 🧪 Çözümlü Hesap Laboratuvarı: Net Bugünkü Değer, İç Verim Oranı ve Geri Ödeme Süresi

**Olay:** 500.000 TL'lik bir yatırımın dört yıl boyunca yıl sonlarında 150.000, 180.000, 200.000 ve 220.000 TL net nakit girişi sağlaması bekleniyor. Sermaye maliyeti yıllık %20'dir. NBD pozitifse proje değer yaratır; İVO, NBD'yi sıfırlayan iskonto oranıdır ve burada ikiye bölme yöntemiyle bulunur.

```python
# UAOS-ornek: npv-irr
yatirim, akislar, oran = 500_000, [150_000, 180_000, 200_000, 220_000], 0.20
def nbd(r):
    return -yatirim + sum(a / (1 + r) ** (i + 1) for i, a in enumerate(akislar))
alt, ust = 0.0, 1.0
for _ in range(60):
    orta = (alt + ust) / 2
    alt, ust = (orta, ust) if nbd(orta) > 0 else (alt, orta)
kalan, yil = yatirim, 0
while kalan > akislar[yil]:
    kalan -= akislar[yil]
    yil += 1
print(f"NBD: {nbd(oran):.0f} TL | İVO: %{alt * 100:.1f} | Geri ödeme: {yil + kalan / akislar[yil]:.2f} yıl")
```

**Beklenen çıktı:** `NBD: -28164 TL | İVO: %17.2 | Geri ödeme: 2.85 yıl`

### Sık yapılan hatalar

- Nominal akışı reel oranla iskonto etmek: enflasyon varsayımı nakit akışında ve iskonto oranında tutarlı olmalıdır.
- Projeleri yalnızca İVO ile sıralamak: ölçek ve zamanlama farkında İVO sıralaması NBD sıralamasıyla çelişebilir; değer ölçüsü NBD'dir.
- Geri ödeme süresini kârlılık ölçüsü saymak: süre, geri ödemeden sonraki akışları ve paranın zaman değerini dikkate almaz.

### Uygulama görevi

İskonto oranını %10 ile %40 arasında değiştirerek NBD profilini çizin. Nakit akışları %15 düşerse proje hâlâ kabul edilir mi? Duyarlılık tablosu hazırlayın.

### Bu bölümün kaynakları

- Brealey, R. A., Myers, S. C. & Allen, F., *Principles of Corporate Finance*, yatırım kararları bölümleri.
- Ross, S. A., Westerfield, R. W. & Jaffe, J., *Corporate Finance*.
