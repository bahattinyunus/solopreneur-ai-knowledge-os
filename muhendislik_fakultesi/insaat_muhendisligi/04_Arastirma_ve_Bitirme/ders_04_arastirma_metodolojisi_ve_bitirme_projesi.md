[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🔬 İnşaat Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi
### *İnşaat Mühendisliği · Kademe 04 Ders ve Uygulama Modülü*

> *“Sağlam bir yapı yalnızca yükü taşımaz; zamanı, depremi ve doğanın dengesini saygıyla karşılar.” — **Mimar Sinan***

Bu modül, **İnşaat Mühendisliği** alanında lisans bitirme projesi veya uygulamalı araştırma çalışması yürütecek öğrenciye soru formülasyonu, metodoloji seçimi, doğrulama, etik uyum ve tez savunması için uçtan uca bir yol haritası sunar.

---

## 1. Bitirme Araştırma Tasarımı ve Yöntemler

| Yöntem / Yaklaşım | Kapsam ve Uygulama Amacı |
| :--- | :--- |
| **Sayısal Yapısal/Jeoteknik Modelleme** | Zaman tanım alanında deprem analizi ve zemin-yapı etkileşimi. |
| **Mekansal İstatistik ve Uzaktan Algılama** | Sentinel/Landsat ve InSAR verileriyle deformasyon ve kirlilik takibi. |
| **Yaşam Döngüsü ve Karbon Envanteri** | Malzeme ve enerji akışlarının çevresel etki modellemesi. |

---

## 2. Güncel Açık Problemler ve Bitirme Konu Havuzu

1. **Mevcut yaşlı yapı stokunun düşük maliyetli, hızlı sismik güçlendirme yöntemleri**
2. **İklim değişikliği kaynaklı aşırı yağış ve kuraklıklara dirençli sünger kent altyapıları**
3. **Düşük karbonlu bağlayıcılar ve geri dönüştürülmüş agrega ile dayanıklı beton üretimi**

---

## 3. 14 Haftalık Bitirme Projesi Takvimi

| Faz | Hafta | Ana Kilometre Taşı | Teslimat |
| :--- | :---: | :--- | :--- |
| **I. Keşif & Soru** | 1–3 | Literatür taraması, araştırma boşluğu ve hipotez tanımı | Öneri formu (Proposal) |
| **II. Tasarım & Etik** | 4–5 | Veri/örneklem/araç seçimi ve etik/güvenlik onayı | Yöntem bölümü taslağı |
| **III. Uygulama** | 6–10 | Deney, saha, simülasyon, analiz veya vaka yürütme | Ara rapor ve ham bulgular |
| **IV. Doğrulama** | 11–12 | Hata/duyarlılık analizi, sınırlılıklar ve karşılaştırma | Bulgular & tartışma bölümü |
| **V. Yazım & Savunma** | 13–14 | Redaksiyon, kaynakça denetimi ve jüri sunumu | Nihai tez/rapor & savunma |

---

## 4. Kalite, Tekrarlanabilirlik ve Savunma Kontrol Listesi

- [ ] **Açık Araştırma Sorusu:** Ölçülebilir, daraltılmış ve literatürdeki bir boşluğa bağlanmış soru.
- [ ] **Kanıt ve Veri Bütünlüğü:** Ham veriler, kaynaklar veya hesap adımları bağımsız doğrulamaya hazır.
- [ ] **Sınırlılıkların Bildirimi:** Çalışmanın geçerli olduğu sınırlar ve olası yanlılıklar şeffafça tartışıldı.
- [ ] **Etik ve Atıf Uyumu:** İntihal taraması, gizlilik/KVKK kontrolü ve tutarlı kaynakça biçimi tamamlandı.
- [ ] **Temiz Sunum:** 10–15 dakikalık akıcı savunma sunumu ve olası jüri sorularına yedek ekler hazır.

---

## 5. Temel Referanslar ve Yazım Araçları

- **R. C. Hibbeler** — *Structural Analysis*: Yapı statiği ve çözüm yöntemleri.
- **Braja M. Das** — *Principles of Geotechnical Engineering*: Zemin mekaniği ve temel mühendisliği.
- **Metcalf & Eddy** — *Wastewater Engineering: Treatment and Resource Recovery*: Su ve atıksu mühendisliği kanonu.
- **Araçlar:** `Zotero`, `LaTeX / Markdown`, `Git`, `Python / R / Jamovi`

---

## 6. Deney Tasarımı ve Sayısal Model Doğrulama

Araştırma sorusunu "lifli beton" diye değil, "%0,5 ve %1 çelik lif C30 betonun eğilme tokluğunu nasıl değiştirir?" diye yazın. Bağımsız değişken, ölçülecek yanıt, kontrol grubu ve tekrar sayısı belirli olmalıdır.

**Örnek veri:** 28 günlük altı dayanım sonucu 36, 38, 35, 40, 37, 39 MPa. Ortalama 37,5 MPa, örnek standart sapma 1,87 MPa. Normal dağılım varsayımıyla alt %5 tahmini:

$$f_{0.05}=\bar{x}-1{,}645s\approx34{,}4\ \text{MPa}$$

Bu öğretici tahmin, az sayıdaki numuneyle resmi beton kabul kriterlerinin yerine geçmez; TS EN 206'nın örnekleme ve uygunluk kuralları ayrıca uygulanır.

**Sayısal model üç sınavdan geçer:** (1) ağ inceltildiğinde hedef sonuç yakınsar; (2) basit bir alt problem analitik çözümü üretir; (3) model bağımsız deney verisiyle karşılaştırılır. Kalibrasyon verisiyle uyum, bağımsız doğrulama değildir.

**14 haftalık plan:** 1–2 soru ve literatür; 3–5 yöntem; 6–10 deney/model; 11–12 belirsizlik ve analiz; 13–14 rapor ve savunma. Rapor ham veriyi, birimleri ve kullanılan kod sürümünü içerir.

**Kaynak:** Douglas C. Montgomery, *Design and Analysis of Experiments*; A. M. Neville, *Properties of Concrete*.
