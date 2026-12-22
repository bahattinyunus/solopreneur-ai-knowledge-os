[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Astronomi ve Uzay Bilimleri: Temel Aksiyomlar ve Kuramsal Giriş
### *Astronomi ve Uzay Bilimleri · Kademe 01 Ders ve Uygulama Modülü*

> *“Doğa yalnızca en sade ve en derin yasalarla konuşur; deney ise tek hakemdir.” — **Richard Feynman***

Bu modül, **Astronomi ve Uzay Bilimleri** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Gözlem, Hipotez ve Yanlışlanabilirlik:** Kuramsal modelleri deneysel ve gözlemsel verilerle sınayarak revize etmek.
- **Ölçekler Arası Bağlantı:** Atomik/moleküler etkileşimleri makroskobik sistem ve ekosistem davranışına bağlamak.
- **Ölçüm Belirsizliği ve Hata Yayılımı:** Her sayısal bulguyu sistematik/rastgele hata payı ve anlamlı basamak disipliniyle sunmak.

<!-- uaos:gorsel -->
![Hubble Uzay Teleskobu](../../../assets/lessons/hubble_space_telescope.webp)

> **🔎 Kavram Odağı · Hubble Uzay Teleskobu** — Hubble Uzay Teleskobu (kısaca Hubble, kısaltılmışı HUT, İngilizce kısaltılmışı HST), ismi Amerikalı astronom Edwin Hubble'ın anısına verilmiş; Nisan 1990'da STS-31 Görevi esnasında Discovery Uzay Mekiği tarafından Dünya etrafındaki yörüngesine taşınmış bir uzay teleskobudur. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Hubble_Uzay_Teleskobu)
>
> *Görsel: NASA · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hubble_2009_close-up_2.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Enerji ve Termodinamik
Kapalı sistemde iç enerji değişimi ve serbest enerji yönelimi.

$$\Delta G = \Delta H - T\Delta S$$

### Dalga–Frekans Bağıntısı
Elektromanyetik ve mekanik dalgalarda yayılım yasası.

$$v = \lambda f, \quad E = h f$$

### Üstel Bozunma / Büyüme
Birinci derece süreç ve radyoaktif yaş tayini.

$$N(t) = N_0 e^{-\lambda t}$$

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Doğa Gözlemi & Soru"] --> B["Yanlışlanabilir Hipotez"]
    B --> C["Kontrollü Deney / Saha Ölçümü"]
    C --> D["İstatistiksel & Hata Analizi"]
    D --> E["Model Doğrulama / Revizyon"]
    E -->|"Yeni Öngörü"| A
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Astronomi ve Uzay Bilimleri* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **D. Halliday, R. Resnick, J. Walker** — *Fundamentals of Physics*: Temel fizik ve problem çözme.
- **P. Atkins & J. de Paula** — *Physical Chemistry*: Termodinamik, kinetik ve spektroskopi.
- **N. A. Campbell & J. B. Reece** — *Campbell Biology*: Modern biyoloji ve ekoloji temelleri.
- **S. Marshak** — *Earth: Portrait of a Planet*: Jeoloji ve yer sistemleri bilimi.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Paralaksla Uzaklık ve Belirsizlik

Bir yıldızın paralaksı 50±1 miliaçı saniyesi ölçülsün. Önce açı saniyesine çevrilir: 0,050±0,001. d=1/p ile uzaklık 20 parsektir. Küçük göreli hata yaklaşımında σd=σp/p² olur. Işık yılı dönüşümünde 1 pc≈3,26156 ışık yılı kullanılır.

```python
# UAOS-ornek: paralaks-uzaklik
p,sp=50/1000,1/1000
d=1/p
sd=sp/(p*p)
print(f"Uzaklık: {d:.1f} ± {sd:.1f} pc | Işık yılı: {d*3.26156:.2f} | Göreli hata: %{100*sd/d:.1f}")
```

**Beklenen çıktı:** `Uzaklık: 20.0 ± 0.4 pc | Işık yılı: 65.23 | Göreli hata: %2.0`

### Varsayımlar ve sık yapılan hatalar

Ters alma, büyük belirsizliklerde simetrik hata üretmez. Negatif veya sıfıra yakın gözlemsel paralakslar doğrudan 1/p ile yorumlanmamalıdır. Sistematik sıfır noktası hatası bu örneğe dahil değildir.

### Uygulama görevi

Hatayı 10 mas yapın. p−σ ve p+σ değerlerinden elde edilen uzaklık sınırlarını doğrusal yaklaşımla karşılaştırın.

### Bu bölümün kaynakları

- OpenStax, Astronomy — yıldız uzaklıkları ve trigonometrik paralaks.

Kaynak önerisi standart kuramsal başvuru içindir; bu paket kapsamında kaynak metni çevrim içi doğrulanmamıştır. Sayısal veriler eğitim için oluşturulmuş örneklerdir.

### Görev için çözüm ipucu

40 ve 60 mas sınırlarının uzaklıkları 25,00 ve 16,67 pc olur. Doğrusal yaklaşım 20±4 pc verir; gerçek ters dönüşümün sınırları asimetriktir. Uzaklık için alt sınır büyük paralakstan gelir. Hata büyüdükçe simetrik uzaklık raporu yanıltıcı olabilir.
