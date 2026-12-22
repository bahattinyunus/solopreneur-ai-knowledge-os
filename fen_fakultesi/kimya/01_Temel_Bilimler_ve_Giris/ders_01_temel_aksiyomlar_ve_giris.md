[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Kimya: Temel Aksiyomlar ve Kuramsal Giriş
### *Kimya · Kademe 01 Ders ve Uygulama Modülü*

> *“Doğa yalnızca en sade ve en derin yasalarla konuşur; deney ise tek hakemdir.” — **Richard Feynman***

Bu modül, **Kimya** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Gözlem, Hipotez ve Yanlışlanabilirlik:** Kuramsal modelleri deneysel ve gözlemsel verilerle sınayarak revize etmek.
- **Ölçekler Arası Bağlantı:** Atomik/moleküler etkileşimleri makroskobik sistem ve ekosistem davranışına bağlamak.
- **Ölçüm Belirsizliği ve Hata Yayılımı:** Her sayısal bulguyu sistematik/rastgele hata payı ve anlamlı basamak disipliniyle sunmak.

<!-- uaos:gorsel -->
![Periyodik tablo](../../../assets/lessons/periodic_table.webp)

> **🔎 Kavram Odağı · Periyodik tablo** — Periyodik tablo, periyodik cetvel ya da Mendeleyev cetveli, kimyasal elementlerin sınıflandırılması için geliştirilmiş tablodur. Bu tablo bilinen bütün elementlerin artan atom numaralarına (buna proton sayısı da denir) göre sıralanışıdır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Periyodik_tablo)
>
> *Görsel: Lekritz · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Colour_18-col_PT_with_labels.svg)*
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

1. **Kavram Haritası:** *Kimya* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 🧪 Çözümlü Hesap Laboratuvarı: Sınırlayıcı Reaktif ve Teorik Verim

N₂ + 3H₂ → 2NH₃ tepkimesinde 2 mol N₂ ve 3 mol H₂ bulunsun. Tepkime ilerlemesi min(2/1,3/3)=1 mol olur; hidrojen sınırlayıcıdır. 2 mol amonyak üretilir, 1 mol azot kalır. NH₃ mol kütlesi bu eğitim hesabında 17,031 g/mol alınmıştır.

```python
# UAOS-ornek: sinirlayici-reaktif
nN,nH=2,3
ilerleme=min(nN,nH/3)
nNH=2*ilerleme
print(f"NH3: {nNH:.1f} mol | Teorik kütle: {nNH*17.031:.3f} g | Kalan N2: {nN-ilerleme:.1f} mol | Kalan H2: {nH-3*ilerleme:.1f} mol")
```

**Beklenen çıktı:** `NH3: 2.0 mol | Teorik kütle: 34.062 g | Kalan N2: 1.0 mol | Kalan H2: 0.0 mol`

### Varsayımlar ve sık yapılan hatalar

En az mol bulunan madde her zaman sınırlayıcı değildir; stokiyometrik katsayıya bölmek gerekir. Teorik verim, denge veya gerçek üretim verimi değildir. Bu hesap laboratuvarda gaz tepkimesi yapma talimatı değildir.

### Uygulama görevi

Gerçekte 25,0 g ürün elde edilirse yüzde verimi hesaplayın. Azot miktarını artırmanın teorik sonucu neden değiştirmediğini açıklayın.

### Bu bölümün kaynakları

- P. Atkins ve J. de Paula, Physical Chemistry — stokiyometri ve tepkime ilerlemesi.

Kaynak önerisi standart kuramsal başvuru içindir; bu paket kapsamında kaynak metni çevrim içi doğrulanmamıştır. Sayısal veriler eğitim için oluşturulmuş örneklerdir.

### Görev için çözüm ipucu

Yüzde verim 100×25,0/34,062≈%73,40 olur. Hidrojen tükenene kadar yalnızca 1 mol azot tüketilebilir; azot stokunu artırmak teorik ürün miktarını artırmaz. Gerçek verimde denge, yan tepkimeler ve ürün kayıpları gibi nedenler ayrıca incelenmelidir.
