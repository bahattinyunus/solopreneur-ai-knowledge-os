[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Zootekni: Temel Aksiyomlar ve Kuramsal Giriş
### *Zootekni · Kademe 01 Ders ve Uygulama Modülü*

> *“Toprağın sağlığı, toplumun sağlığının ve medeniyetin sürekliliğinin ilk koşuludur.” — **Norman Borlaug***

Bu modül, **Zootekni** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Verim ve Ekosistem Dengesi:** Birim alandan yüksek kaliteyi toprak, su ve biyoçeşitliliği tüketmeden üretmek.
- **Entegre Zararlı ve Besin Yönetimi:** Kimyasal girdiyi en aza indiren biyolojik, kültürel ve hassas tarım yaklaşımları.
- **Tarladan Sofraya İzlenebilirlik:** Gıda güvenliği, hijyen (HACCP) ve soğuk zincir standartlarını her halkada korumak.

<!-- uaos:gorsel -->
![Sığır](../../../assets/lessons/cattle.webp)

> **🔎 Kavram Odağı · Sığır** — Sığır (Latince: Bos primigenius taurus veya Bos taurus), memeliler (Mammalia) sınıfının, çift toynaklılar (Artiodactyla) takımının, boynuzlugiller (Bovidae) familyasının sığırlar (Bovinae) alt familyasından evcil büyükbaş hayvan. Çoğunlukla evcil olan, kaba ve hantal yapılı, kuyrukları püsküllü, boynuzlu büyükbaş hayvanlardır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/S%C4%B1%C4%9F%C4%B1r)
>
> *Görsel: Kim Hansen · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cow_(Fleckvieh_breed)_Oeschinensee_Slaunger_2009-07-07.jpg)*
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

1. **Kavram Haritası:** *Zootekni* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 🧪 Çözümlü Hesap Laboratuvarı: Yemden Yararlanma Oranı ve Yem Maliyeti

**Olay:** Bir etlik piliç kümesinde dönem boyunca 3.200 kg yem tüketilmiş, toplam 1.900 kg canlı ağırlık artışı sağlanmıştır. Yemden yararlanma oranı, bir kilogram canlı ağırlık artışı için tüketilen yem miktarıdır. Yemin kilogramı 14 TL ise bir kilogram canlı ağırlığın yem maliyetini hesaplayın.

```python
# UAOS-ornek: yemden-yararlanma
yem, artis, fiyat = 3200, 1900, 14
oran = yem / artis
print(f"Yemden yararlanma oranı: {oran:.2f} | 1 kg canlı ağırlığın yem maliyeti: {oran * fiyat:.2f} TL")
```

**Beklenen çıktı:** `Yemden yararlanma oranı: 1.68 | 1 kg canlı ağırlığın yem maliyeti: 23.58 TL`

### Sık yapılan hatalar

- Oranı ters yorumlamak: değer küçüldükçe yemden yararlanma iyileşir.
- Ölümleri hesaba katmamak: ölen hayvanların tükettiği yem ve ağırlığı nasıl ele alındığı belirtilmezse sürüler karşılaştırılamaz.

### Uygulama görevi

Oranın 0,05 iyileşmesinin 20.000 hayvanlık bir dönemde yem giderine etkisini hesaplayın. Bu iyileşmeyi sağlayabilecek üç yönetim önlemini kaynak göstererek sıralayın.

### Bu bölümün kaynakları

- McDonald, P. ve ark., *Animal Nutrition*.
- National Research Council, *Nutrient Requirements of Poultry*.
