[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 İstatistik: Temel Aksiyomlar ve Kuramsal Giriş
### *İstatistik · Kademe 01 Ders ve Uygulama Modülü*

> *“Matematik, doğanın yazıldığı evrensel dildir; kesinlik onun grameridir.” — **Galileo Galilei***

Bu modül, **İstatistik** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Aksiyomatik Kesinlik ve İspat:** Her önermenin tanımlı aksiyomlardan mantıksal adımlarla türetilmesi ve karşı örnek disiplini.
- **Soyutlama ve Yapısal Genelleme:** Somut problemleri vektör uzayları, gruplar veya olasılık uzayları olarak modellemek.
- **Belirsizliğin Nicel Yönetimi:** Rastgeleliği dağılımlar, asimptotik teoremler ve güvenilir kestiricilerle ölçmek.

<!-- uaos:gorsel -->
![Normal dağılım](../../../assets/lessons/normal_distribution.webp)

> **🔎 Kavram Odağı · Normal dağılım** — Normal dağılım, aynı zamanda Gauss dağılımı veya Gauss tipi dağılım olarak isimlendirilen, birçok alanda pratik uygulaması olan, çok önemli bir sürekli olasılık dağılım ailesidir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Normal_da%C4%9F%C4%B1l%C4%B1m)
>
> *Görsel: Inductiveload · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Normal_Distribution_PDF.svg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Bayes Güncelleme Kuralı
Sonsal olasılık yoğunluğu.

$$p(\theta \mid x) = \frac{p(x \mid \theta) p(\theta)}{\int p(x \mid \theta') p(\theta')\,d\theta'}$$

### Cauchy–Schwarz Eşitsizliği
İç çarpım uzaylarında temel üst sınır.

$$|\langle u, v \rangle| \le \|u\| \cdot \|v\|$$

### Cramér–Rao Alt Sınırı
Yansız bir kestiricinin ulaşabileceği minimum varyans.

$$\mathrm{Var}(\hat{\theta}) \ge \frac{1}{I(\theta)}$$

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Problem Tanımı & Aksiyom"] --> B["Matematiksel / Olasılıksal Model"]
    B --> C["Teorem / İspat veya Kestirim"]
    C --> D["Sayısal Simülasyon & Veri Testi"]
    D --> E["Duyarlılık & Varsayım Kontrolü"]
    E -->|"Model İyileştirme"| B
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *İstatistik* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **G. Strang** — *Introduction to Linear Algebra*: Doğrusal cebirin sezgisel ve uygulamalı kanonu.
- **W. Rudin** — *Principles of Mathematical Analysis*: Kesin analiz ve ispat disiplini.
- **G. Casella & R. L. Berger** — *Statistical Inference*: Matematiksel istatistik temel eseri.
- **S. Ross** — *Introduction to Probability Models*: Olasılık ve stokastik süreçler.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Bayes: Pozitif Sonuç Ne Anlatır?

Bir üretim hattında kusurlu parça oranı %2, kontrolün duyarlılığı %95 ve özgüllüğü %90 olsun. Pozitif sonuç, parçanın kesin kusurlu olduğu anlamına gelmez. 10.000 parça için 200 kusurlunun 190 tanesi, 9.800 sağlamın 980 tanesi pozitif çıkar. Pozitiflerin yalnızca 190/1.170 kadarı gerçekten kusurludur. Bu örnek, koşullu olasılığın yönünün neden ters çevrilemeyeceğini gösterir.

```python
# UAOS-ornek: bayes-tarama
n=10000
prevalans, duyarlilik, ozgulluk=0.02,0.95,0.90
dogru=n*prevalans*duyarlilik
yanlis=n*(1-prevalans)*(1-ozgulluk)
print(f"Doğru pozitif: {dogru:.0f} | Yanlış pozitif: {yanlis:.0f} | P(kusur|pozitif): %{100*dogru/(dogru+yanlis):.2f}")
```

**Beklenen çıktı:** `Doğru pozitif: 190 | Yanlış pozitif: 980 | P(kusur|pozitif): %16.24`

### Varsayımlar ve sık yapılan hatalar

Özgüllük sağlam parçalar, duyarlılık kusurlu parçalar üzerinde tanımlanır. Ana kütledeki kusur oranı değişirse sonuç da değişir; oranları mutlak sayılarla karıştırmayın.

### Uygulama görevi

Kusur oranını %20 yapın. Aynı kontrolün pozitif öngörü değerini yeniden hesaplayın; farkı iki cümleyle açıklayın.

### Bu bölümün kaynakları

- Casella ve Berger, Statistical Inference — koşullu olasılık ve Bayes kuralı.

Kaynak önerisi standart kuramsal başvuru içindir; bu paket kapsamında kaynak metni çevrim içi doğrulanmamıştır. Sayısal veriler eğitim için oluşturulmuş örneklerdir.

### Görev için çözüm ipucu

Kusur oranı %20 olduğunda 1.900 doğru ve 800 yanlış pozitif bulunur; pozitif öngörü değeri %70,37 olur. Duyarlılık aynı kalsa bile ana kütlenin bileşimi sonucun yorumunu değiştirir. Bu yüzden kontrol başarısını tek başına duyarlılıkla raporlamak eksiktir.
