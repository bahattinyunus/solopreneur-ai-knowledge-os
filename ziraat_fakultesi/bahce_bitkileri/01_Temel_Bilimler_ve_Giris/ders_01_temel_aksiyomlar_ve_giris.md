[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Bahçe Bitkileri: Temel Aksiyomlar ve Kuramsal Giriş
### *Bahçe Bitkileri · Kademe 01 Ders ve Uygulama Modülü*

> *“Toprağın sağlığı, toplumun sağlığının ve medeniyetin sürekliliğinin ilk koşuludur.” — **Norman Borlaug***

Bu modül, **Bahçe Bitkileri** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Verim ve Ekosistem Dengesi:** Birim alandan yüksek kaliteyi toprak, su ve biyoçeşitliliği tüketmeden üretmek.
- **Entegre Zararlı ve Besin Yönetimi:** Kimyasal girdiyi en aza indiren biyolojik, kültürel ve hassas tarım yaklaşımları.
- **Tarladan Sofraya İzlenebilirlik:** Gıda güvenliği, hijyen (HACCP) ve soğuk zincir standartlarını her halkada korumak.

<!-- uaos:gorsel -->
![Bostan](../../../assets/lessons/orchard.webp)

> **🔎 Kavram Odağı · Bostan** — Bostan (Farsça: بوستان Būstān), sebze, meyve, meyve ağacı, çalı ya da çiçek bitkileri yetiştirilen yerlere verilen isimdir. Bahçe ya da bostan, sulanabilir veya sulanmayan arazilere kurulabilir. Bahçe kurulurken, içine dikileceği bitkilerin zamanında gelişip büyüyebilmeleri için, önce toprak işlenir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Bostan)
>
> *Görsel: Evansella · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Orchard_Lanes.jpg)*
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

1. **Kavram Haritası:** *Bahçe Bitkileri* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 🧪 Çözümlü Hesap Laboratuvarı: Dikim Sistemine Göre Dekara Ağaç Sayısı

**Olay:** Bir meyve bahçesi 5 m aralıkla kurulacaktır. Kare dikimde her ağaca $a^2$ alan düşer. Eşkenar üçgen dikimde sıra arası $a \times \sqrt{3}/2$ olduğundan ağaç başına alan $a^2 \times 0{,}866$'dır. Bir dekar 1.000 m² olduğuna göre iki sistemde dekara düşen ağaç sayısını karşılaştırın.

```python
# UAOS-ornek: dikim-sikligi
a = 5
kare = 1000 / a ** 2
ucgen = 1000 / (a ** 2 * 3 ** 0.5 / 2)
print(f"Kare: {kare:.0f} ağaç/da | Üçgen: {ucgen:.1f} ağaç/da | Fark: %{(ucgen / kare - 1) * 100:.1f}")
```

**Beklenen çıktı:** `Kare: 40 ağaç/da | Üçgen: 46.2 ağaç/da | Fark: %15.5`

### Sık yapılan hatalar

- Parsel kenarlarını hesaba katmamak: yollar, sınır boşlukları ve dönüş alanları gerçek ağaç sayısını azaltır.
- Aralığı yalnızca sayıya göre seçmek: anaç gücü, terbiye sistemi, ışıklanma ve makine geçişi aralığı belirleyen asıl etkenlerdir.

### Uygulama görevi

40 m × 60 m'lik bir parsel için sınırdan 3 m boşluk bırakarak iki sistemde gerçek ağaç sayısını bulun ve yerleşim planını ölçekli çizin.

### Bu bölümün kaynakları

- Westwood, M. N., *Temperate-Zone Pomology: Physiology and Culture*.
- Özbek, S., *Genel Meyvecilik*, Çukurova Üniversitesi Ziraat Fakültesi Yayınları.
