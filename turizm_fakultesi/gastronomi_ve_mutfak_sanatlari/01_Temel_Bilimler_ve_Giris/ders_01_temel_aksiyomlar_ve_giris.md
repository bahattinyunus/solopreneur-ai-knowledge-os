[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🔥 Gıda Kimyası, Isı Transferi ve Lezzet Biliminin Temel Aksiyomları

### *Gastronomi ve Mutfak Sanatları · Kademe 01 Ders ve Uygulama Modülü*

> *“Mutfak bir laboratuvardır; fark yalnızca deneylerimizi yememizdir.”* — **Nicholas Kurti**

---

## 🎯 Modülün Amacı

Kademe 01; pişirmenin arkasındaki fiziksel ve kimyasal yasaları — ısı iletimi, protein denatürasyonu, esmerleşme reaksiyonları ve tat algısı — aksiyomatik olarak kurar.

<!-- uaos:gorsel -->
![Gastronomi ve mutfak sanatları](../../../assets/lessons/culinary_arts.webp)

> **🔎 Kavram Odağı · Gastronomi ve mutfak sanatları** — Yükseköğretim kurumlarında lisans düzeyinde eğitim verilen bölümün adı. Bu bölümde gastronomi bilimi ile ilgili konularda teorik ve mutfak ile ilgili konularda da uygulamalı ve sanatsal dersler verilmektedir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Gastronomi_ve_mutfak_sanatlar%C4%B1)
>
> *Görsel: U.S. Department of Agriculture Lance Cheung/Multimedia PhotoJournalist · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:20150319-OC-LSC-0194_(16682627630).jpg)*
<!-- /uaos:gorsel -->

---

## ⚖️ Gastronomi Biliminin Temel Aksiyomları

### 1. Isı İletimi ve Pişirme Süresi (Fourier Yasası)
Gıdanın içine ısı iletimi Fourier ısı denklemiyle tanımlanır:

$$\frac{\partial T}{\partial t} = \alpha \nabla^2 T, \qquad \alpha = \frac{k}{\rho c_p}$$

Bu denklemin sonucu olarak, merkeze ulaşma süresi kalınlığın **karesiyle** orantılıdır: $t \propto L^2 / \alpha$. Bir bifteğin kalınlığı iki katına çıktığında merkezin hedef sıcaklığa ulaşması yaklaşık dört kat uzun sürer.

### 2. Reaksiyon Hızı ve Sıcaklık (Arrhenius)
Maillard ve diğer kimyasal reaksiyonların hızı sıcaklıkla üstel artar:

$$k = A \, e^{-E_a / (R T)}$$

Bu nedenle haşlanan et (100 °C) esmerleşmez, tavada mühürlenen et (180 °C+ yüzey) zengin aroma bileşikleri üretir.

### 3. Protein Denatürasyon Sıcaklıkları
Et pişirmede kas proteinleri farklı sıcaklıklarda denatüre olur: miyozin ~50 °C, aktin ~66–73 °C, kolajenin jelatine dönüşümü ~70 °C üzerinde uzun sürede. Sulu bir et için aktin denatürasyonundan önce durmak gerekir.

```mermaid
flowchart LR
    RAW["Çiğ Gıda\n(Su, Protein, Karbonhidrat, Yağ)"] --> HEAT["Isı Transferi\n(İletim, Taşınım, Işınım)"]
    HEAT --> PROT["Protein Denatürasyonu\n(Doku Değişimi)"]
    HEAT --> MAIL["Maillard & Karamelizasyon\n(Renk & Aroma)"]
    HEAT --> STARCH["Nişasta Jelatinizasyonu\n(Kıvam)"]
    PROT & MAIL & STARCH --> DISH["Duyusal Deneyim\n(Tat, Doku, Aroma)"]
```

---

## 🔬 Çözümlü Uygulama: Kalınlığa Göre Pişirme Süresi Ölçekleme

**Problem:** 2 cm kalınlığındaki bir dana bonfile dilimi, 56 °C su banyosunda merkez sıcaklığa 50 dakikada ulaşmaktadır. Aynı koşullarda 3 cm kalınlığındaki dilim için gereken süre nedir?

1. **Ölçek Yasası:** $t \propto L^2$ olduğundan $t_2 = t_1 (L_2 / L_1)^2$.
2. **Hesap:** $t_2 = 50 \times (3/2)^2 = 50 \times 2.25 = 112.5\text{ dk}$.
3. **Güvenlik Notu:** Pastörizasyon için yalnızca merkezin hedef sıcaklığa ulaşması değil, o sıcaklıkta yeterli süre tutulması da gerekir (ör. tavukta 60 °C'de ~30 dk).

---

## 📚 Temel Kaynaklar

- **Harold McGee**, *On Food and Cooking* (Scribner).
- **Hervé This**, *Molecular Gastronomy: Exploring the Science of Flavor* (Columbia University Press).
- **Nathan Myhrvold vd.**, *Modernist Cuisine* (The Cooking Lab).

---

## 🧪 Çözümlü Hesap Laboratuvarı: Verim Yüzdesi ve Kullanılabilir Ürün Maliyeti

**Olay:** Kilogramı 400 TL'den 5 kg bütün levrek alınmış, temizleme ve fileto çıkarma sonunda 2,1 kg kullanılabilir fileto elde edilmiştir. Verim yüzdesi kullanılabilir ağırlığın satın alınan ağırlığa oranıdır; kullanılabilir ürünün gerçek kilogram maliyeti alış fiyatının verime bölünmesiyle bulunur. 150 g'lık porsiyonun balık maliyetini hesaplayın.

```python
# UAOS-ornek: verim-yuzdesi
alis_kg, fiyat, kullanilabilir_kg, porsiyon_g = 5, 400, 2.1, 150
verim = kullanilabilir_kg / alis_kg
gercek_maliyet = fiyat / verim
porsiyon = gercek_maliyet * porsiyon_g / 1000
print(f"Verim: %{verim * 100:.0f} | Kullanılabilir kg maliyeti: {gercek_maliyet:.2f} TL | Porsiyon: {porsiyon:.2f} TL | Porsiyon sayısı: {kullanilabilir_kg * 1000 / porsiyon_g:.0f}")
```

**Beklenen çıktı:** `Verim: %42 | Kullanılabilir kg maliyeti: 952.38 TL | Porsiyon: 142.86 TL | Porsiyon sayısı: 14`

### Sık yapılan hatalar

- Porsiyonu alış fiyatından maliyetlendirmek: fire hesaba katılmazsa balık maliyeti yarıdan fazla eksik görünür.
- Verimi sabit saymak: verim ürünün boyuna, mevsime, tedarikçiye ve işleyen kişinin becerisine göre değişir; düzenli tartımla güncellenir.
- Yan ürünleri yok saymak: kılçık ve baş fümeye, kırpıntılar başka reçetelere girerse gerçek maliyet düşer.

### Uygulama görevi

Mutfağınızda üç farklı ürün (bir balık, bir et, bir sebze) için verim testi yapın; sonuçları tartım tutanağıyla belgeleyin ve reçete kartlarındaki maliyetleri güncelleyin.

### Bu bölümün kaynakları

- The Culinary Institute of America, *The Professional Chef*.
- Dopson, L. R. & Hayes, D. K., *Food and Beverage Cost Control*.
