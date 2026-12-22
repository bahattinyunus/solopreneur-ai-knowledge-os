[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Gazetecilik: Çekirdek Kuram ve Uygulama
### *Gazetecilik · Kademe 02 Ders ve Uygulama Modülü*

> *“Ortam, mesajın ta kendisidir; teknolojinin biçimi toplumsal algıyı yeniden kurar.” — **Marshall McLuhan***

İletişim kuramları, editoryal yazım, görsel-işitsel prodüksiyon, teyitçilik ve stratejik kriz iletişimini projelerle birleştirir. Bu modül, **Gazetecilik** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | İletişim Kuramları ve Medya Ekolojisi | Kitle iletişimi, göstergebilim, gündem belirleme ve etik | Medya çözümleme raporu |
| 3–4 | Metin Yazarlığı ve Anlatı | Haber yazımı, senaryo yapısı, ikna ve editoryal dil | Dosya haber veya kısa senaryo |
| 5–6 | Fotoğraf, Ses ve Işık Temelleri | Pozlama, mikrofon seçimi, ses temizleme ve aydınlatma | 3 dakikalık ses/görsel etüt |
| 7–8 | Kamera, Çekim ve Kurgu | Çekim ölçekleri, süreklilik, ritim ve renk düzeltme | Kısa belgesel/video projesi |
| 9–10 | Teyitçilik ve Veri Gazeteciliği | Tersine görsel arama, coğrafi konumlama, grafik anlatı | Veri destekli araştırma dosyası |
| 11–12 | Dijital Strateji, PR ve Kriz | Hedef kitle, kampanya planlama, medya ilişkileri, kriz kiti | Kampanya & kriz iletişim planı |
| 13–14 | Yayın Hukuku ve Yapım Portfolyosu | Telif, kişilik hakları, festival/yayın dağıtımı | Yayın hazır bitirme yapımı |

<!-- uaos:gorsel -->
![Baskı makinesi](../../../assets/lessons/printing_press.webp)

> **🔎 Kavram Odağı · Baskı makinesi** — Baskı makinası kâğıt ya da kumaş gibi bir yüzey üzerine, boya taşıyan bir başka yüzey ile mekanik baskı uygulayarak görüntüyü aktaran, matbaacılığın temel aracıdır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Bask%C4%B1_makinesi)
>
> *Görsel: International Printing Museum · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gutenberg_press.png)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["Konu, Araştırma & Teyit"] --> B["Senaryo / Yayın Planı"]
    B --> C["Çekim, Ses & İçerik Üretimi"]
    C --> D["Kurgu, Grafik & Altyazı"]
    D --> E["Yayın, Dağıtım & Etik Kontrol"]
    E -->|"İzleyici Analitiği"| A
```

---

## 3. Uygulamalı Teyit ve Yayın Kontrol Protokolü

1. **Kaynak Kimliği:** Görsel, video veya beyanın ilk yayınlandığı hesap, tarih ve yer tersine arama/meta veriyle saptanır.
2. **Coğrafi ve Zamansal Doğrulama:** Görüntüdeki tabela, gölge açısı, hava durumu ve mimari uydu görüntüleriyle eşleştirilir.
3. **Çapraz Beyan:** Karşı tarafın görüşü ve bağımsız uzman yorumu dengeli biçimde dosyaya eklenir.
4. **Hukuk ve Etik Süzgeci:** Hakaret, nefret söylemi, özel hayat ihlali ve telif riski denetlenir.
5. **Erişilebilirlik:** Açık altyazı, ses seviyesi dengesi (-14 LUFS) ve mobil okunabilir grafikler eklenir.

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Kuram ve Medya Etiği (%25)** | — | İletişim modelleri, sorumluluk ve hukuk. |
| **Yazım, Anlatı ve Senaryo (%25)** | — | 5N1K, yapı ve editoryal doğruluk. |
| **Prodüksiyon ve Teknik (%25)** | — | Kamera, ışık, ses ve kurgu ilkeleri. |
| **Teyit ve Stratejik İletişim (%25)** | — | Doğrulama, kriz yönetimi ve ölçümleme. |

---

## 5. Kanonik Ders Kitapları

- **M. McLuhan** — *Understanding Media*: Medya ekolojisi klasiği.
- **B. Kovach & T. Rosenstiel** — *The Elements of Journalism*: Doğruluk ve gazetecilik etiği.
- **R. McKee** — *Story*: Senaryo ve dramatik yapı rehberi.
- **B. Brown** — *Cinematography: Theory and Practice*: Görsel dil ve kamera teknikleri.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Yüzde, Yüzde Puan ve Nüfusa Oranlı Hız

**Olay 1:** Bir ilde işsizlik oranı %8'den %10'a çıkmıştır. **Olay 2:** Nüfusu 600.000 olan A ilçesinde yılda 150, nüfusu 150.000 olan B ilçesinde 60 olay kaydedilmiştir. Değişimi hem yüzde puan hem yüzde olarak, olayları ise 100.000 kişi başına hız olarak ifade edin.

```python
# UAOS-ornek: oran-degisim
eski, yeni = 8, 10
puan = yeni - eski
yuzde = (yeni - eski) / eski * 100
ilceler = {"A": (150, 600_000), "B": (60, 150_000)}
hiz = {ad: olay / nufus * 100_000 for ad, (olay, nufus) in ilceler.items()}
print(f"Artış: {puan} puan (%{yuzde:.0f}) | A: {hiz['A']:.0f} / 100 bin | B: {hiz['B']:.0f} / 100 bin")
```

**Beklenen çıktı:** `Artış: 2 puan (%25) | A: 25 / 100 bin | B: 40 / 100 bin`

### Sık yapılan hatalar

- Yüzde puanı yüzde diye yazmak: %8'den %10'a çıkış “%2 artış” değil, 2 puanlık yani %25'lik artıştır.
- Ham sayılarla yer karşılaştırmak: olay sayısı fazla olan ilçe, nüfusa oranlandığında daha güvenli çıkabilir.
- Küçük tabandan büyük yüzde üretmek: 2 olaydan 4 olaya çıkış %100 artıştır ama haber değeri taban sayıyla birlikte verilmelidir.

### Uygulama görevi

TÜİK'in güncel bir bülteninden üç gösterge seçin; her biri için hem doğru hem yanıltıcı birer başlık yazın ve yanıltıcı olanın hangi hesap hatasına dayandığını açıklayın.

### Bu bölümün kaynakları

- Cohn, V. & Cope, L., *News & Numbers: A Writer's Guide to Statistics*.
- Cairo, A., *How Charts Lie*.
