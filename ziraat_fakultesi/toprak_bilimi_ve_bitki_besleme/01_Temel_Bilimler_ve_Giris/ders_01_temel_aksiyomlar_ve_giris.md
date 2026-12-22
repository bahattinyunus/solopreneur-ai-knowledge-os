[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Toprak Bilimi ve Bitki Besleme: Temel Aksiyomlar ve Kuramsal Giriş
### *Toprak Bilimi ve Bitki Besleme · Kademe 01 Ders ve Uygulama Modülü*

> *“Toprağın sağlığı, toplumun sağlığının ve medeniyetin sürekliliğinin ilk koşuludur.” — **Norman Borlaug***

Bu modül, **Toprak Bilimi ve Bitki Besleme** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Verim ve Ekosistem Dengesi:** Birim alandan yüksek kaliteyi toprak, su ve biyoçeşitliliği tüketmeden üretmek.
- **Entegre Zararlı ve Besin Yönetimi:** Kimyasal girdiyi en aza indiren biyolojik, kültürel ve hassas tarım yaklaşımları.
- **Tarladan Sofraya İzlenebilirlik:** Gıda güvenliği, hijyen (HACCP) ve soğuk zincir standartlarını her halkada korumak.

<!-- uaos:gorsel -->
![Toprak horizonları](../../../assets/lessons/soil_horizon.webp)

> **🔎 Kavram Odağı · Toprak horizonları** — Horizon, kelime anlamı olarak toprağı meydana getiren katmanlara horizon adı verilir. Toprak profiline yüzeyden alta doğru bakıldığında toprağın renk, yapı ve bünye gibi fiziksel özellikleri ile asitlik, besin kapasitesi gibi kimyasal özelliklerinin değiştiği görülür. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Toprak_horizonlar%C4%B1)
>
> *Görsel: Original: Wilsonbiggs Vector: EssensStrassen · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Soil_Horizons.svg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Liebig Minimum Yasası
Bitki gelişimini, miktarı en düşük olan sınırlayıcı besin elementi belirler.

### NDVI Bitki Sağlığı İndeksi
Yakın kızılötesi (NIR) ve kırmızı yansıma oranı.

$$\mathrm{NDVI} = \frac{\mathrm{NIR} - \mathrm{RED}}{\mathrm{NIR} + \mathrm{RED}}$$

### Sulama Su İhtiyacı
Kültür bitkisinin net sulama gereksinimi ($ET_c = K_c \cdot ET_0$).

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Toprak / İklim / Gen Kaynağı"] --> B["Planlama & Yetiştirme / Üretim"]
    B --> C["Besleme, Sulama & Biyogüvenlik"]
    C --> D["Hasat & Soğuk Zincir"]
    D --> E["Kalite Kontrol & İzlenebilirlik"]
    E -->|"Sertifikasyon & Toprak Geri Dönüşü"| A
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Toprak Bilimi ve Bitki Besleme* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **R. R. Weil & N. C. Brady** — *The Nature and Properties of Soils*: Toprak bilimi başyapıtı.
- **L. Taiz & E. Zeiger** — *Plant Physiology and Development*: Bitki fizyolojisi kanonu.
- **J. M. Jay** — *Modern Food Microbiology*: Gıda mikrobiyolojisi ve güvenliği.
- **D. H. Farm / NRC** — *Nutrient Requirements & Ration Guides*: Hayvan besleme standartları.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Hacim Ağırlığı ve Toplam Gözeneklilik

**Olay:** 100 cm³'lük bozulmamış örnek silindiriyle alınan toprağın fırın kurusu ağırlığı 130 g'dır. Hacim ağırlığı kuru ağırlığın toplam hacme oranıdır. Mineral topraklarda özgül ağırlık yaklaşık 2,65 g/cm³ alınır; toplam gözeneklilik $1 - \text{hacim ağırlığı} / \text{özgül ağırlık}$ ile bulunur.

```python
# UAOS-ornek: hacim-agirligi
kuru, hacim, ozgul = 130, 100, 2.65
hacim_agirligi = kuru / hacim
gozeneklilik = 1 - hacim_agirligi / ozgul
print(f"Hacim ağırlığı: {hacim_agirligi:.2f} g/cm³ | Toplam gözeneklilik: %{gozeneklilik * 100:.1f}")
```

**Beklenen çıktı:** `Hacim ağırlığı: 1.30 g/cm³ | Toplam gözeneklilik: %50.9`

### Sık yapılan hatalar

- Nemli ağırlıkla hesap yapmak: hacim ağırlığı fırın kurusu (105 °C) ağırlık üzerinden hesaplanır.
- Toplam gözenekliliği yeterli saymak: havalanma ve su tutma, gözeneklerin toplamına değil boyut dağılımına bağlıdır.

### Uygulama görevi

Aynı toprak sıkışarak hacim ağırlığı 1,55 g/cm³ olduğunda gözenekliliğin ne kadar azaldığını hesaplayın ve kök gelişimine olası etkisini kaynak göstererek tartışın.

### Bu bölümün kaynakları

- Brady, N. C. & Weil, R. R., *The Nature and Properties of Soils*.
- Blake, G. R. & Hartge, K. H. (1986), “Bulk density”, *Methods of Soil Analysis, Part 1*, American Society of Agronomy.
