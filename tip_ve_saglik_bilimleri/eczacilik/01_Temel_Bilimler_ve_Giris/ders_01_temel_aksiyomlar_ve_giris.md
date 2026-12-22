[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Eczacılık: Temel Aksiyomlar ve Kuramsal Giriş
### *Eczacılık · Kademe 01 Ders ve Uygulama Modülü*

> *“Yaşam, moleküler bilginin termodinamik ve evrimsel zaman içinde ustaca orkestrasyonudur.” — **Francis Crick***

Bu modül, **Eczacılık** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Merkezi Doğma ve Çoklu-Omik Bütünlük:** Genom, transkriptom, proteom ve metabolom katmanlarını birlikte çözümlemek.
- **Doz, Hedef ve Seçicilik:** Terapötik pencereyi farmakokinetik (ADME) ve hedef özgüllüğüyle en üst düzeye çıkarmak.
- **Biyoetik ve Tekrarlanabilirlik:** Veri bütünlüğü, biyogüvenlik düzeyi (BSL) ve iyi laboratuvar uygulamalarına (GLP) tam uyum.

<!-- uaos:gorsel -->
![Havan tokmağı](../../../assets/lessons/mortar_and_pestle.webp)

> **🔎 Kavram Odağı · Havan tokmağı** — Havan ve tokmağı, Taş Devri'nden günümüze mutfakta, laboratuvarda ve eczanede malzemeleri veya maddeleri ezip ince bir macun veya toz halinde öğüterek hazırlamak için kullanılan iki basit araçtan oluşan bir settir. Havan genellikle sert ahşap, metal, seramik veya granit gibi sert taştan yapılmış bir kasedir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Havan_tokma%C4%9F%C4%B1)
>
> *Görsel: Evan-Amos · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:White-Mortar-and-Pestle.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Michaelis–Menten Kinetiği
Enzimatik tepkime hızı ve substrat derişimi ilişkisi.

$$v = \frac{V_{\max}[S]}{K_m + [S]}$$

### Henderson–Hasselbalch
İlaç iyonizasyonu ve emilim davranışının pH/$pK_a$ dengesi.

$$\mathrm{pH} = \mathrm{p}K_a + \log\left(\frac{[A^-]}{[HA]}\right)$$

### Yarı Ömür ve Eliminasyon
Birinci derece kinetikte plazma yarı ömrü.

$$t_{1/2} = \frac{0.693 \cdot V_d}{CL}$$

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Hedef Keşfi & Omik Analiz"] --> B["Moleküler Tasarım / Tarama"]
    B --> C["In-Vitro / Analitik Validasyon"]
    C --> D["Formülasyon & PK/PD Modeli"]
    D --> E["Preklinik & Klinik Fazlar"]
    E -->|"Ruhsat & Farmakovijilans"| A
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Eczacılık* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **D. L. Nelson & M. M. Cox** — *Lehninger Principles of Biochemistry*: Biyokimya ve metabolizma kanonu.
- **B. Alberts et al.** — *Molecular Biology of the Cell*: Hücre ve moleküler genetik başyapıtı.
- **M. E. Aulton & K. M. G. Taylor** — *Aulton's Pharmaceutics*: İlaç şekilleri ve formülasyon bilimi.
- **L. L. Brunton** — *Goodman & Gilman's Pharmacology*: Farmakokinetik ve farmakodinamik standardı.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Seyreltme Hesabı ve Yüzde Derişim

> ⚠️ Bu bölüm hesaplama becerisi kazandırmak için hazırlanmış eğitsel bir örnektir; klinik karar ya da bireysel öneri değildir.

**Olay:** Stoktaki %10 (a/h) çözeltiden 250 mL %2 (a/h) çözelti hazırlanacaktır. Seyreltmede çözünen madde miktarı korunur: $C_1 V_1 = C_2 V_2$. Alınacak stok hacmini, eklenecek çözücü hacmini ve son çözeltideki etken madde miktarını bulun (% a/h, 100 mL'deki gram sayısıdır).

```python
# UAOS-ornek: seyreltme
c1, c2, v2 = 10, 2, 250
v1 = c2 * v2 / c1
madde = c2 * v2 / 100
print(f"Stok: {v1:.0f} mL | Çözücü: {v2 - v1:.0f} mL | Etken madde: {madde:.1f} g | Seyreltme: 1:{c1 / c2:.0f}")
```

**Beklenen çıktı:** `Stok: 50 mL | Çözücü: 200 mL | Etken madde: 5.0 g | Seyreltme: 1:5`

### Sık yapılan hatalar

- Derişim türlerini karıştırmak: % a/h, % a/a ve % h/h farklı büyüklüklerdir; etikette hangisinin yazdığı okunmalıdır.
- Çözücüyü 250 mL eklemek: son hacim 250 mL'dir; stok, ölçülü kapta bu hacme tamamlanır.

### Uygulama görevi

Aynı hesabı mg/mL ve molarite cinsinden yineleyin (molekül kütlesini kendiniz seçin). İki basamaklı seri seyreltme için bir tablo hazırlayın.

### Bu bölümün kaynakları

- Aulton, M. E. & Taylor, K. M. G., *Aulton's Pharmaceutics: The Design and Manufacture of Medicines*.
- Ansel, H. C., *Pharmaceutical Calculations*.
