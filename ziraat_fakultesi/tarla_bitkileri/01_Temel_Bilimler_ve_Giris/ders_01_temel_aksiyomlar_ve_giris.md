[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Tarla Bitkileri: Temel Aksiyomlar ve Kuramsal Giriş
### *Tarla Bitkileri · Kademe 01 Ders ve Uygulama Modülü*

> *“Toprağın sağlığı, toplumun sağlığının ve medeniyetin sürekliliğinin ilk koşuludur.” — **Norman Borlaug***

Bu modül, **Tarla Bitkileri** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Verim ve Ekosistem Dengesi:** Birim alandan yüksek kaliteyi toprak, su ve biyoçeşitliliği tüketmeden üretmek.
- **Entegre Zararlı ve Besin Yönetimi:** Kimyasal girdiyi en aza indiren biyolojik, kültürel ve hassas tarım yaklaşımları.
- **Tarladan Sofraya İzlenebilirlik:** Gıda güvenliği, hijyen (HACCP) ve soğuk zincir standartlarını her halkada korumak.

<!-- uaos:gorsel -->
![Mısır](../../../assets/lessons/maize.webp)

> **🔎 Kavram Odağı · Mısır** — Mısır (Zea mays), genellikle çok nemli iklim bölgelerinde yetiştirilebilen bir tarım bitkisi. Meksika ve Orta Amerika kökenlidir. Mısırda lisin ve triptofan proteinin biyolojik değeri de aminoasitlerin limite edici etkisi altındadır. Tanesindeki ham yağ yulaftan sonra en yüksek değer veren besin maddesidir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/M%C4%B1s%C4%B1r_%28bitki%29)
>
> *Görsel: Franz Eugen Köhler, Köhler's Medizinal-Pflanzen · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Zea_mays_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-283.jpg)*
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

1. **Kavram Haritası:** *Tarla Bitkileri* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 🧪 Çözümlü Hesap Laboratuvarı: Hasat İndeksi

**Olay:** Bir buğday parselinde dekardan 450 kg tane ve toplam 1.200 kg toprak üstü kuru madde (biyolojik verim) alınmıştır. Hasat indeksi, tane veriminin biyolojik verime oranıdır ve bitkinin ürettiği kuru maddenin ne kadarını taneye aktardığını gösterir. İndeksi ve sap-saman verimini bulun.

```python
# UAOS-ornek: hasat-indeksi
tane, biyolojik = 450, 1200
indeks = tane / biyolojik
print(f"Hasat indeksi: {indeks:.3f} | Sap-saman: {biyolojik - tane} kg/da | Tane/saman oranı: {tane / (biyolojik - tane):.2f}")
```

**Beklenen çıktı:** `Hasat indeksi: 0.375 | Sap-saman: 750 kg/da | Tane/saman oranı: 0.60`

### Sık yapılan hatalar

- Nem düzeltmesi yapmamak: tane ve biyokütle aynı nem esasına getirilmeden oranlanırsa indeks yanıltıcı olur.
- Yüksek indeksi tek başına hedef saymak: verim, biyolojik verim ile indeksin çarpımıdır; biyokütle düşükse yüksek indeks yüksek verim getirmez.

### Uygulama görevi

İki çeşidi karşılaştırın: A çeşidi 1.400 kg biyolojik verim ve 0,34 indeks, B çeşidi 1.100 kg ve 0,42 indeks. Hangisi daha çok tane verir? Samanın da gelir getirdiği bir işletmede seçiminiz değişir mi?

### Bu bölümün kaynakları

- Donald, C. M. & Hamblin, J. (1976), “The biological yield and harvest index of cereals as agronomic and plant breeding criteria”, *Advances in Agronomy*, 28, 361–405.
- Gardner, F. P., Pearce, R. B. & Mitchell, R. L., *Physiology of Crop Plants*.
