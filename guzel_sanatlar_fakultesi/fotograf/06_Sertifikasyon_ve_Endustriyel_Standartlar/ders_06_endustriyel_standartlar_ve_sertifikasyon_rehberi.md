[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏅 Arşivsel Baskı Standartları, Renk Akreditasyonları ve Küratöryel Kariyer

### *Fotoğraf · Kademe 06 Ders ve Uygulama Modülü*

> *“Bir fotoğrafın müze koleksiyonunda yüzyıllarca yaşaması, estetik değeri kadar ISO arşiv standartlarına uygun işlenmesine bağlıdır.”* — **Müze Konservasyon İlkesi**

---

## 🎯 Modülün Amacı

Kademe 06, profesyonel fotoğrafçıların, görüntü yönetmenlerinin, fine-art baskı ustalarının, müze arşivcilerinin ve görsel sanatçıların küresel piyasada tabi olduğu baskı kalıcılığı, renk yönetimi, sayısallaştırma, telif hukuku ve sergi akreditasyon standartlarını kapsamlı bir kariyer rehberinde toplar.

---

## 🌐 Endüstriyel ve Arşivsel Standartlar

| Standart / Akreditasyon | Kurum | Kapsam ve Teknik Gereklilik | Kariyer Odağı |
| :--- | :--- | :--- | :--- |
| **ISO 18916 (PAT) & ISO 18920** | ISO | Fotoğrafik baskıların ve muhafaza kılıflarının kimyasal/pigment kalıcılığı (*archival permanence*) | Müze Konservasyonu & Fine Art |
| **ISO 12647 & Fogra / ICC** | ISO / Fogra | Ofset/dijital baskıda renk doğruluğu, prova toleransları ($\Delta E_{00}$), kağıt beyazı ve profilleme | Ticari Baskı & Sanat Yönetimi |
| **ISO 18902** | ISO | Albüm, çerçeveleme, paspartu ve saklama kutularında asitsiz/ligninsiz malzeme şartı | Koleksiyon & Galeri Yönetimi |
| **FIAP / PSA Unvanları (AFIAP, EFIAP)** | FIAP / PSA | Uluslararası jüri sergilerinde kabul ve ödül puanına dayalı fotoğrafçılık dereceleri | Uluslararası Sergi Fotoğrafçılığı |
| **FIAF & FADGI Kılavuzları** | FIAF / Library of Congress | Tarihi film ve cam negatiflerin kayıpsız sayısallaştırılması (`16-bit TIFF`, çözünürlük, renk doğruluğu) | Görsel Miras & Arşiv Uzmanlığı |
| **IPTC & XMP Meta Veri** | IPTC / Adobe | Dosya içine gömülü yazar, telif, açıklama, anahtar kelime ve lisans bilgisi | Basın, Stok & Dijital Arşiv |

### Renk Yönetimi ve Müze Baskı Toleransları

- **Donanım Kalibrasyonu:** Profesyonel düzenleme monitörleri tipik olarak `D65` (veya baskı ışığına göre `D50` — `5000 K`), `80–120 cd/m²` parlaklık (ofis/galeri ortamına göre) ve `Gamma 2.2` hedefinde donanım kalibratörüyle aylık profillenir.
- **Renk Uzayı Stratejisi:** Arşiv ve düzenleme ana dosyası geniş gamutlu **ProPhoto RGB (16-bit)** veya **Adobe RGB**, baskı öncesi yumuşak prova (*soft-proofing*) hedef yazıcının özel `.icc` kağıt profili üzerinden, web ve sosyal medya teslimatı ise **sRGB** olarak üretilir.
- **Arşivsel Kağıt Özellikleri:** Müze standardında baskılarda `%100 pamuk rag` veya `alfa-selüloz`, optik parlatıcı (*OBA*) içermeyen veya minimum düzeyli, asitsiz ve tamponlanmış kağıtlar ile pigment bazlı mürekkepler (*giclée*) veya geleneksel *silver-gelatin* fiber (*FB*) baskı tercih edilir.

---

## ⚙️ Ticari İş Akışı, Telif Hukuku ve Müşteri Yönetimi

1. **Lisanslama ve Kullanım Hakları (FSEK 5846 Uyum):** Fotoğraf satışı kural olarak telif devri değil **kullanım lisansı**dır. Sözleşmede süre (ör. `1 yıl` / `süresiz`), coğrafya, mecra (*editorial* vs. *commercial* / açıkhava / dijital), münhasırlık ve türev eser kısıtları net tanımlanır; insan ve özel mülk çekimlerinde imzalı *Model Release* ve *Property Release* alınır.
2. **Sınırlı Edisyon (*Limited Edition*) Yönetimi:** Galeri ve koleksiyoner satışlarında edisyon sayısı (ör. `1/7 + 2 AP`) asla sonradan artırılmaz; her baskı asitsiz kalemle imzalanıp **Orijinallik Sertifikası (*Certificate of Authenticity*)** ile teslim edilir.
3. **3-2-1 Yedekleme ve Bütünlük Doğrulaması:** Minimum **3 kopya**, **2 farklı depolama medyası** (ör. RAID NAS + harici SSD/LTO teyp) ve **1 saha dışı (*off-site*) bulut/kasa** kopyası. Arşiv dosyaları `checksum` (SHA-256) doğrulamasıyla bit çürümesine (*bit rot*) karşı yıllık kontrol edilir.

---

## 🧩 Çözümlü Vaka Senaryosu: Müze Sergisi İçin Tarihi Cam Negatif Arşivleme

**Problem:** Bir kent müzesinde saklanan 1920'lere ait `250 adet` `13×18 cm` jelatin-gümüş cam negatifin hem sergi baskısı hem de kalıcı dijital arşivi hazırlanacaktır.

1. **Fiziksel Koruma ve Temizlik:** Negatifler pudrasız nitril eldivenle tutulur; kuru fırça/hava pompasıyla toz temizliği yapılır. Her negatif **ISO 18916 (PAT)** testinden geçmiş tamponsuz dört kanatlı (*four-flap*) asitsiz kağıt zarflara ve `ISO 18902` uyumlu dikey muhafaza kutularına alınır. İdeal depo: `16–18 °C`, `%30–40` bağıl nem.
2. **Sayısallaştırma (FADGI 4-Yıldız Hedefi):** Makro lensli dijital orta format sistem ve CRI `≥ 95` homojen ışıklı tabla ile `16-bit grayscale/RGB`, sıkıştırılmamış `TIFF` ana kopya üretilir. Her karede kalibrasyon için **ColorChecker / FADGI DICE** hedefi çekilir; piksel çözünürlüğü uzun kenarda en az `4000–6000 px` (veya `600–1200 ppi` eşdeğeri) olarak belirlenir.
3. **Sergi Baskısı ve Işık Kontrolü:** Ana TIFF dosyasından kopya oluşturularak restorasyon/rötuş ayrı katmanda yapılır (ana kopyaya asla dokunulmaz). `%100 pamuk` asitsiz kağıda pigment baskı alınır, UV filtreli müze camıyla çerçevelenir ve sergi alanında aydınlatma `50–150 lux` aralığında tutulur.
4. **Üstveri ve Yedekleme:** **Dublin Core / IPTC** alanlarına tarih, yer, envanter kodu ve hak durumu işlenir; dosyalar `3-2-1` mimarisiyle yedeklenir.

---

## 📁 Profesyonel Fotoğrafçı Portföy Kontrol Listesi

- [ ] **Küratöryel Portfolyo:** Web ve fiziksel kutu/baskı formatında `2` tutarlı proje serisi (her biri `12–18` seçilmiş kare + küratöryel metin).
- [ ] **Işık Diyagramı & Prodüksiyon Dosyası:** Ticari/stüdyo işler için *call sheet*, ekipman, bütçe ve ışık yerleşim şemaları.
- [ ] **Kalibre İş İstasyonu:** Donanım kalibrasyonlu monitör raporu ($\Delta E < 1.5$) ve *soft-proofing* prova baskı örnekleri.
- [ ] **Lisans & Sözleşme Şablonları:** Ticari çekim sözleşmesi, *Model/Property Release* ve imzalı **Edisyon Sertifikası** taslakları.
- [ ] **Üstveri Disiplini:** Tüm teslim klasörlerinde doldurulmuş IPTC telif ve iletişim bilgileri.

---

## 🚀 Kariyer İlerleme Yol Haritası

```mermaid
flowchart LR
    F["Fotoğraf Lisans / Portfolyo"] --> C1["Ticari & Stüdyo\nProdüksiyonu"]
    F --> C2["Belgesel, Basın &\nKüratöryel Sanat"]
    F --> C3["Hesaplamalı Görüntüleme &\nGörsel Miras Arşivciliği"]
    C1 & C2 & C3 --> D["Kreatif Direktör / Müze Baş Küratörü /\nGörüntüleme Sistem Mimarı"]
```

---

## ❓ Değerlendirme Soruları

1. Müze sergilerinde **ISO 18916 (Photographic Activity Test - PAT)** hangi riski önlemek için yapılır ve asitsiz etiket taşımayan malzemeler neden yeterli kabul edilmez?
2. `ProPhoto RGB` renk uzayında kaydedilmiş bir dosyayı tarayıcıya/web'e profil dönüşümü (`Convert to Profile`) yapmadan yüklemek görüntüde nasıl bir renk bozulmasına yol açar?
3. Ticari bir reklam çekimi sözleşmesinde "telif hakkının devri" ile "2 yıllık dijital/açıkhava kullanım lisansı" arasındaki hukuki ve fiyatlama farklarını açıklayınız.
4. `3-2-1` yedekleme kuralında neden iki kopyanın aynı ofiste farklı hard disklerde durması yeterli değildir?

---

## 📖 Kaynakça

- ISO 18916 — *Imaging Materials — Processed Imaging Materials — Photographic Activity Test for Enclosure Materials*. ISO.
- ISO 12647 Serisi — *Graphic Technology — Process Control for the Production of Half-Tone Colour Separations, Proof and Production Prints*. ISO.
- Federal Agencies Digital Guidelines Initiative (FADGI, 2023). *Technical Guidelines for Digitizing Cultural Heritage Materials* (3rd ed.). Library of Congress.
- Fraser, B., Murphy, C., & Bunting, F. (2004). *Real World Color Management* (2nd ed.). Peachpit Press.
- Wilhelm, H. (1993). *The Permanence and Care of Color Photographs*. Preservation Publishing.
- T.C. Resmî Gazete (1951). *5846 Sayılı Fikir ve Sanat Eserleri Kanunu (FSEK)*.
