[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Biyoistatistik: Temel Aksiyomlar ve Kuramsal Giriş
### *Biyoistatistik · Kademe 01 Ders ve Uygulama Modülü*

> *“Matematik, doğanın yazıldığı evrensel dildir; kesinlik onun grameridir.” — **Galileo Galilei***

Bu modül, **Biyoistatistik** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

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

1. **Kavram Haritası:** *Biyoistatistik* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **G. Strang** — *Introduction to Linear Algebra*: Doğrusal cebirin sezgisel ve uygulamalı kanonu.
- **W. Rudin** — *Principles of Mathematical Analysis*: Kesin analiz ve ispat disiplini.
- **G. Casella & R. L. Berger** — *Statistical Inference*: Matematiksel istatistik temel eseri.
- **S. Ross** — *Introduction to Probability Models*: Olasılık ve stokastik süreçler.
