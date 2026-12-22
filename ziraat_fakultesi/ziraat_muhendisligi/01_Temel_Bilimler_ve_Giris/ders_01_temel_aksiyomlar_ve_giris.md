[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Ziraat Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Ziraat Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Toprağın sağlığı, toplumun sağlığının ve medeniyetin sürekliliğinin ilk koşuludur.” — **Norman Borlaug***

Bu modül, **Ziraat Mühendisliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Verim ve Ekosistem Dengesi:** Birim alandan yüksek kaliteyi toprak, su ve biyoçeşitliliği tüketmeden üretmek.
- **Entegre Zararlı ve Besin Yönetimi:** Kimyasal girdiyi en aza indiren biyolojik, kültürel ve hassas tarım yaklaşımları.
- **Tarladan Sofraya İzlenebilirlik:** Gıda güvenliği, hijyen (HACCP) ve soğuk zincir standartlarını her halkada korumak.

<!-- uaos:gorsel -->
![Tarım bilimi](../../../assets/lessons/agricultural_science.webp)

> **🔎 Kavram Odağı · Tarım bilimi** — Tarım bilimleri veya nadiren tarım bilimi, insan ve hayvan gıdalarının yanı sıra yenilenebilir hammaddelerin (tarım sektörü) yetiştirilmesiyle ilgili tüm konularla ilgilenen bilimsel bir alandır. Kurucularından biri İngiliz ziraat mühendisi Jethro Tull ve Alman ziraat mühendisi Albrecht Thaer'dir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Tar%C4%B1m_bilimi)
>
> *Görsel: Painter of the burial chamber of Sennedjem · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Maler_der_Grabkammer_des_Sennudem_001.jpg)*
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

1. **Kavram Haritası:** *Ziraat Mühendisliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 🧪 Çözümlü Hesap Laboratuvarı: Dekara Atılacak Tohumluk Miktarı

**Olay:** Buğday ekiminde metrekarede 450 bitki hedeflenmektedir. Tohumluğun bin tane ağırlığı 40 g, çimlenme oranı %90, saflığı %98'dir. Metrekareye düşen tohum ağırlığı hedef bitki sayısı ile tane ağırlığının çarpımıdır; çimlenme ve saflık kayıpları için bu değer kullanım değerine (çimlenme × saflık) bölünür. Bir dekar 1.000 m² olduğundan g/m² değeri sayıca kg/da'ya eşittir.

```python
# UAOS-ornek: tohumluk
bitki_m2, bin_tane_g, cimlenme, saflik = 450, 40, 0.90, 0.98
ham = bitki_m2 * bin_tane_g / 1000
kullanim_degeri = cimlenme * saflik
tohumluk = ham / kullanim_degeri
print(f"Kullanım değeri: %{kullanim_degeri * 100:.1f} | Tohumluk: {tohumluk:.1f} kg/da | 50 da için: {tohumluk * 50:.0f} kg")
```

**Beklenen çıktı:** `Kullanım değeri: %88.2 | Tohumluk: 20.4 kg/da | 50 da için: 1020 kg`

### Sık yapılan hatalar

- Bin tane ağırlığını sabit almak: çeşit ve yıla göre değişir; her parti için ayrıca ölçülür.
- Laboratuvar çimlenmesini tarla çıkışıyla eş saymak: tohum yatağı, derinlik ve nem koşulları tarla çıkışını düşürür; gerekirse ek pay bırakılır.
- Sıklığı her koşulda aynı tutmak: geç ekim, kurak koşul ve kardeşlenme gücü hedef bitki sayısını değiştirir.

### Uygulama görevi

Ekim makinesinin kalibrasyonu için bir prosedür yazın: 1/100 dekara karşılık gelen tekerlek tur sayısını hesaplayın ve tartılan tohumun hedef normdan sapmasını yüzde olarak raporlayın.

### Bu bölümün kaynakları

- Kün, E., *Serin İklim Tahılları*, Ankara Üniversitesi Ziraat Fakültesi Yayınları.
- ISTA, *International Rules for Seed Testing*.
