[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📈 Merkeziyetsiz Finans (DeFi) Terminolojisi ve Akademik Hazırlık Modülü
### *Merkeziyetsiz Finans (DeFi) · Kademe 00 Ders ve Uygulama Modülü*

> *“İyi iktisatçı yalnızca bir politikanın görünen etkilerini değil, görünmeyen uzun dönem sonuçlarını da okur.” — **Frédéric Bastiat***

Bu modül, **Merkeziyetsiz Finans (DeFi)** (İktisat, Finans, Muhasebe, Ekonometri ve Risk Yönetimi) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

---

## 1. Çekirdek TR / EN Terminoloji Sözlüğü

| Türkçe Terim | İngilizce Karşılık | Teknik ve Kavramsal Tanım |
| :--- | :--- | :--- |
| **Fırsat Maliyeti** | Opportunity Cost | Bir seçim yapılırken vazgeçilen en değerli alternatifin getirisi. |
| **Marjinal Analiz** | Marginal Analysis | İlave bir birimin getirdiği ek fayda ile ek maliyetin karşılaştırılması. |
| **Esneklik** | Elasticity | Bir değişkendeki %1 değişimin diğerinde yarattığı yüzdesel tepki. |
| **NPV / IRR** | Discounted Cash Flow | Gelecekteki nakit akışlarının bugünkü değere indirgenerek değerlendirilmesi. |
| **Bilanço & Gelir Tablosu** | Financial Statements | Varlık-kaynak dengesi ve dönemsel faaliyet performansının standart sunumu. |
| **Faiz / İskonto Oranı** | Discount Rate | Paranın zaman değerini ve risk primini yansıtan fiyat. |
| **Enflasyon & Reel Değer** | Inflation | Genel fiyat düzeyi artışı ve satın alma gücü düzeltmesi. |
| **Endojenite** | Endogeneity | Açıklayıcı değişkenin hata terimiyle ilişkili olarak kestirimi saptırması. |
| **Farkların Farkı (DiD)** | Difference-in-Differences | Politika etkisini ölçmede kullanılan yarı-deneysel yöntem. |
| **Likidite & Kaldıraç** | Liquidity & Leverage | Kısa vadeli borç ödeme gücü ve yabancı kaynak kullanım oranı. |
| **VaR / Beklenen Kayıp** | Risk Metrics | Belirli güven düzeyinde potansiyel portföy/kurum kaybı tahmini. |
| **Dışsallık** | Externality | Piyasa fiyatına yansımayan üçüncü taraf yarar veya maliyetleri. |

<!-- uaos:gorsel -->
![Merkeziyetsiz finans](../../../assets/lessons/decentralized_finance.webp)

> **🔎 Kavram Odağı · Merkeziyetsiz finans** — Merkeziyetsiz Finans (Decentralized Finance ya da kısaltılmış ismiyle DeFi), süreç içerisinde hiçbir merkezi bir yapı barındırmayan ve tamamıyla blokzinciri üzerinde çalışan yazılımların işleyişi yönettiği finans ekosistemidir. Kripto paraların popüler olmasıyla birlikte finansal ekosistem içerisinde popülerliği artmıştır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Merkeziyetsiz_finans)
>
> *Görsel: Dennis Consorte · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SXSW_2022_-_Larry_Sharpe_at_Radix_booth_(decentralized_finance).jpg)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **Muhasebe Standartları:** Finansal raporlamada TFRS/IFRS ve Tekdüzen Hesap Planı ilkeleri esas alınır.
- **Nominal–Reel Ayrımı:** Zaman serisi karşılaştırmalarında enflasyondan arındırılmış reel değerler kullanılır.
- **Ekonometrik Tablo:** Regresyon tablolarında katsayı, sağlam standart hata, $R^2$ ve gözlem sayısı verilir.
- **Atıf:** Akademik metinlerde APA 7 veya Chicago kaynakça standardı uygulanır.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *Merkeziyetsiz Finans (DeFi)* bağlamındaki ana problem, yöntem ve katkı belirlenir.
2. **İkinci Geçiş (30–60 dk — Yapısal Kavrama):** Şekiller, tablolar, diyagramlar ve temel bulgular dikkatle incelenir; ana argümanların ispat veya veri zinciri kenar notlarıyla özetlenir.
3. **Üçüncü Geçiş (2–4 saat — Eleştirel Yeniden İnşa):** Varsayımlar, sınırlılıklar ve örneklem/sınır koşulları sorgulanır; bulgu küçük bir özet, hesap veya vaka üzerinde yeniden test edilir.

---

## 4. Kademe 00 Önkoşul ve Ortam Hazırlık Kontrol Listesi

- [ ] **Temel Matematik:** Türev, yüzde/faiz hesapları ve doğrusal fonksiyonlar.
- [ ] **Veri Okuryazarlığı:** Tablo, zaman serisi grafiği ve oran yorumlama.
- [ ] **Elektronik Tablo:** Excel formülleri, pivot tablolar ve duyarlılık matrisleri.
- [ ] **Güncel Ekonomi Takibi:** Merkez bankası ve istatistik kurumu raporlarını okuma.

---

## 5. Kademe 00 Başlangıç Araç Seti

- **Veri & Ekonometri:** `Python (pandas/statsmodels)`, `R (fixest/AER)`, `Stata/gretl`, `SQL`
- **Modelleme & Raporlama:** `Excel/LibreOffice`, `Power BI`, `EVDS/FRED API`, `Quarto`
- **Dokümantasyon:** `LaTeX`, `Zotero`, `Git`
