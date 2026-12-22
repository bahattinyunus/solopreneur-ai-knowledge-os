[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Karbon Nötr Bilimi ve Teknolojisi: Temel Aksiyomlar ve Kuramsal Giriş
### *Karbon Nötr Bilimi ve Teknolojisi · Kademe 01 Ders ve Uygulama Modülü*

> *“Sağlam bir yapı yalnızca yükü taşımaz; zamanı, depremi ve doğanın dengesini saygıyla karşılar.” — **Mimar Sinan***

Bu modül, **Karbon Nötr Bilimi ve Teknolojisi** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Yapısal Güvenlik ve Süneklik:** Deprem ve ekstrem yüklerde göçmeden enerji sönümleyen dayanım–süneklik dengesi kurmak.
- **Sürdürülebilir Altyapı ve Yaşam Döngüsü:** Karbon ayak izi, su dengesi ve işletme maliyetlerini tasarım anında optimize etmek.
- **Saha Doğruluğu ve Jeodezik Hassasiyet:** Zemin etüdü, konumsal veri ve ölçüm belirsizliğini mühendislik kararlarına entegre etmek.

<!-- uaos:gorsel -->
![Karbon döngüsü](../../../assets/lessons/carbon_cycle.webp)

> **🔎 Kavram Odağı · Karbon döngüsü** — Karbon döngüsü, ekosistemdeki canlıların yapısını oluşturan en önemli elementlerden biri karbondur. Karbon, canlılardaki bütün organik bileşiklerin yapısında bulunur. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Karbon_d%C3%B6ng%C3%BCs%C3%BC)
>
> *Görsel: Diagram adapted from U.S. DOE, Biological and Environmental Research… · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Carbon_cycle.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Terzaghi Efektif Gerilme
Zeminin mekanik davranışı toplam gerilme ile boşluk suyu basıncı farkına bağlıdır.

$$\sigma' = \sigma - u$$

### Euler–Bernoulli Kiriş Denklemi
Eğilme momenti ve çökme arasındaki dördüncü mertebe diferansiyel bağıntı.

$$\frac{d^2}{dx^2}\left(EI \frac{d^2 w}{dx^2}\right) = q(x)$$

### Manning Açık Kanal Akışı
Akarsu ve drenaj kanallarında ortalama hız ve debi tahmini.

$$V = \frac{1}{n} R_h^{2/3} S_0^{1/2}$$

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Jeodezik / Zemin & Çevre Etüdü"] --> B["Kavramsal & Hidrolik Tasarım"]
    B --> C["Yapısal / Deprem Analizi"]
    C --> D["BIM, Metraj & İş Programı"]
    D --> E["Saha Uygulama & Kalite Kontrol"]
    E -->|"İzleme & Bakım"| A
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Karbon Nötr Bilimi ve Teknolojisi* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **R. C. Hibbeler** — *Structural Analysis*: Yapı statiği ve çözüm yöntemleri.
- **Braja M. Das** — *Principles of Geotechnical Engineering*: Zemin mekaniği ve temel mühendisliği.
- **Metcalf & Eddy** — *Wastewater Engineering: Treatment and Resource Recovery*: Su ve atıksu mühendisliği kanonu.
- **Paul R. Wolf & Charles D. Ghilani** — *Elementary Surveying*: Geomatik ve ölçme temelleri.
