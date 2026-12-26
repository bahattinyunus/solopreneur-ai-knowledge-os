[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏅 LEED, BREEAM, Passive House, ISO 19650 (BIM) ve Ruhsat Standartları

### *Mimarlık · Kademe 06 Ders ve Uygulama Modülü*

> *“Mimarlığın kamusal sorumluluğu; imza yetkisini yeşil bina standartları, deprem güvenliği ve şeffaf dijital teslim süreçleriyle birleştirmektir.”* — **Sürdürülebilir Yapı İlkesi**

---

## 🎯 Modülün Amacı

Kademe 06, mimarların mezuniyet sonrası ulusal ve uluslararası mesleki yetki (**SMM**, **MİAK** akreditasyon bağlamı), yeşil bina derecelendirme sistemleri, **BIM** süreç liderliği ve sismik/yangın/erişilebilirlik yönetmelikleri uyumu konularında ihtiyaç duyduğu küresel standartları ve profesyonel uygulama rehberini sunar.

---

## 🌐 Küresel Mimarlık Sertifikasyonları ve Yönetmelik Çerçeveleri

| Standart / Sertifika | Kurum | Kapsam ve Teknik Gereklilik | Kariyer Rolü |
| :--- | :--- | :--- | :--- |
| **LEED GA & LEED AP (BD+C)** | USGBC | Su verimliliği, enerji/karbon, malzeme döngüselliği, iç hava kalitesi (`40–110` puan) | Sürdürülebilir Tasarım Danışmanı |
| **BREEAM Assessor / AP** | BRE (İngiltere/AB) | Yaşam döngüsü maliyeti, ekoloji, ulaşım, yönetim ve kirlilik denetimi | Yeşil Bina Denetçisi |
| **Certified Passive House Designer** | Passive House Institute (PHI) | Isıtma/soğutma talebi $\le 15\text{ kWh/m}^2\cdot\text{yıl}$, hava sızdırmazlığı $n_{50} \le 0.6\text{ h}^{-1}$ | Ultra Düşük Enerjili Yapı Uzmanı |
| **ISO 19650 (BIM Management)** | ISO / buildingSMART | Ortak Veri Ortamı (CDE), EIR, BEP ve LOD/LOIN bilgi yönetim süreçleri | BIM Yöneticisi / Koordinatörü |
| **WELL AP** | IWBI | Hava, su, beslenme, ışık, akustik ve zihinsel refah odaklı kullanıcı sağlığı | Sağlıklı Bina Danışmanı |
| **ÇEDBİK Yeşil Sertifika (YES-TR)** | ÇŞİDB / ÇEDBİK | Türkiye iklim ve mevzuatına uyarlanmış ulusal yeşil bina değerlendirmesi | Yerel Sürdürülebilirlik Uzmanı |
| **TBDY-2018 & BYKHY & TS 9111** | ÇŞİDB / İçişleri / TSE | Deprem, yangından korunma ve engelsiz erişilebilirlik zorunlu mevzuatı | Proje Müellifi / Şantiye Şefi |

### Türkiye'de Mesleki Yetkilendirme ve Ruhsat Aşamaları

Mimarlık lisans mezuniyetinin ardından **TMMOB Mimarlar Odası** üyeliği ile başlayan süreçte; bağımsız proje müellifliği ve imza yetkisi **Serbest Mimarlık Hizmetleri (SMM)** belgesiyle yürütülür. Uluslararası geçerlilik ve eşdeğerlik açısından **MİAK** (Mimarlık Akreditasyon Kurulu) onaylı programlardan mezuniyet, Avrupa (**ACE**) ve ABD (**NCARB / NAAB**) denklik süreçlerinde önemli avantaj sağlar. Ruhsat aşamasında mimari proje; zemin etüdü, statik, mekanik, elektrik, peyzaj, **BEP/EKB** ön hesabı ve **TS 9111** erişilebilirlik kontrolüyle belediye/yapı denetim onayına sunulur.

---

## ⚙️ Mesleki Pratik, BIM Yönetimi ve Şantiye Koordinasyonu

1. **BIM Uygulama Planı (BEP) ve Çakışma Matrisi:** Mimari, statik ve mekanik-elektrik (MEP) modellerin **IFC4** üzerinden haftalık federasyonu, *Navisworks/Solibri* ile sert/yumuşak çakışma (*hard/soft clash*) kontrolü ve **BCF** biletleriyle revizyon takibi.
2. **İhale, Şartname ve Keşif-Metraj Şeffaflığı:** BIM modelinden `QTO` (miktar çıkarımı) ile **Birim Fiyat Tarifleri / ÇŞİDB Pozları** eşleştirmesi, teknik şartname yazımı ve şantiye hak ediş kontrolü.
3. **Yaşam Döngüsü ve Karbon Muhasebesi (EN 15978):** Operasyonel enerjinin yanı sıra gömülü karbon (`A1`–`A3` ürün, `A4`–`A5` şantiye, `B` kullanım, `C` yıkım/geri dönüşüm) için EPD verileriyle malzeme karşılaştırması.
4. **Kullanım Sonrası Değerlendirme (*POE*):** Teslim edilen binaların gerçek enerji tüketimi, *blower-door* hava sızdırmazlık testi, termal kamera taraması ve kullanıcı memnuniyetinin işletmenin ilk yılında ölçülmesi.

---

## 🧩 Çözümlü Uygulama Senaryosu: Ofis Projesinde LEED Gold + ISO 19650 Entegrasyonu

**Problem:** İstanbul'da `12.000 m²` yeni bir kurumsal ofis binası için hem **LEED v4.1 Gold (`60–79` puan)** sertifikası hem de **ISO 19650** uyumlu BIM teslimi hedeflenmektedir. Tasarım ekibinin koordinasyon ve sertifikasyon adımlarını planlayınız.

1. **EIR ve BEP Kurulumu (Avan Proje):** İşverenin Bilgi Gereksinimleri (*EIR*) kapsamında tüm disiplinler ortak koordinat sisteminde (`EPSG:5254` / yerel şantiye sıfırı) birleştirilir; **CDE** (`WIP → Shared → Published → Archived`) klasör ve isimlendirme standardı tanımlanır.
2. **Enerji ve Gün Işığı Optimizasyonu (Kesin Proje):** Enerji modellemesiyle **ASHRAE 90.1** referans binasına göre en az `%25–30` enerji tasarrufu hedeflenir (`Optimize Energy Performance`). Güney/batı cephede dış güneş kırıcılar ve yüksek verimli **Low-E** camla soğutma yükü ve kamaşma (*ASE*) dengelenir.
3. **Su, Malzeme ve İç Hava Kalitesi (Uygulama Projesi):** Düşük debili armatürler + yağmur suyu depolamasıyla iç mekan su tüketiminde `%40+` tasarruf sağlanır. En az `20` farklı **EPD** belgeli ürün seçilir; düşük **VOC** boya/yapıştırıcılarla `EQ` kredileri garanti altına alınır.
4. **Devreye Alma (*Commissioning*) ve Teslim:** Şantiye atıklarının en az `%75`'i geri dönüşüme ayrıştırılır. Bağımsız *CxA* uzmanı HVAC/aydınlatma otomasyonunu test eder; `LOD 500` *as-built* BIM modeli işletme ekibine teslim edilir.

---

## 📁 Mimar Profesyonel Portföy Kontrol Listesi

- [ ] **Küratöryel Proje Portfolyosu:** Konseptten `1/20` uygulama detayına kadar `4–6` seçilmiş proje (PDF `< 25 MB` + Web).
- [ ] **BIM & Parametrik Dosya:** **ISO 19650** yapısında temiz bir `IFC4` model, çakışma raporu ve parametrik bileşen örneği.
- [ ] **Sürdürülebilirlik Analizi:** Seçilmiş bir proje için gün ışığı (*sDA/ASE*), gömülü karbon ve enerji simülasyon özeti.
- [ ] **Yönetmelik Kontrol Dosyası:** Bir projenin **BYKHY** yangın kaçış şeması ve **TS 9111** erişilebilirlik kontrol listesi.
- [ ] **Oda Kaydı & Akreditasyon:** TMMOB Mimarlar Odası kaydı + hedef `LEED Green Associate` / `Passive House` / `buildingSMART` sertifikası.

---

## 🚀 Kariyer İlerleme Yol Haritası

```mermaid
flowchart LR
    M["Mimarlık Lisans\nMezuniyeti"] --> P1["Tasarım Stüdyosu &\nProje Müellifliği"]
    M --> P2["BIM Yönetimi &\nHesaplamalı Tasarım"]
    M --> P3["Sürdürülebilirlik, Enerji &\nMiras Restorasyonu"]
    P1 & P2 & P3 --> D["Kurucu Ortak Mimar / Tasarım Direktörü /\nKüresel BIM & Net-Sıfır Lideri"]
```

---

## ❓ Değerlendirme Soruları

1. **LEED** ve **BREEAM** sistemlerini değerlendirme odakları, yerel mevzuat esnekliği ve puanlama/yüzde ağırlıkları açısından karşılaştırınız.
2. **Passive House** standardındaki `n50 ≤ 0.6 h⁻¹` hava sızdırmazlık şartı hangi şantiye detayıyla doğrulanır ve neden mekanik ısı geri kazanımlı havalandırma (*HRV/ERV*) ile birlikte tasarlanmalıdır?
3. **ISO 19650** sürecinde `WIP` (Devam Eden Çalışma) ile `Shared` (Paylaşılan) alanları arasındaki fark nedir; bir modelin kontrol edilmeden doğrudan `Published` klasörüne atılması ne tür riskler doğurur?
4. Mevcut bir binayı yıkıp sıfırdan LEED Platinum bir bina yapmak yerine uyarlanabilir yeniden kullanım (*adaptive reuse*) uygulamak **gömülü karbon** açısından neden çoğu zaman daha sürdürülebilir olabilir?

---

## 📖 Kaynakça

- USGBC (2024). *LEED v4.1 Building Design and Construction (BD+C) Reference Guide*. U.S. Green Building Council.
- BRE Global — *BREEAM International New Construction Technical Manual*. Building Research Establishment.
- Feist, W. (2015). *Passive House Planning Package (PHPP) Handbook*. Passive House Institute.
- ISO (2018). *ISO 19650-1 & 19650-2 — Organization and Digitization of Information about Buildings and Civil Engineering Works, Including BIM*. ISO.
- Çevre, Şehircilik ve İklim Değişikliği Bakanlığı (2018). *Türkiye Bina Deprem Yönetmeliği (TBDY-2018)*.
- T.C. Resmî Gazete — *Binaların Yangından Korunması Hakkında Yönetmelik (BYKHY)* ve *Binalarda Enerji Performansı Yönetmeliği*.
