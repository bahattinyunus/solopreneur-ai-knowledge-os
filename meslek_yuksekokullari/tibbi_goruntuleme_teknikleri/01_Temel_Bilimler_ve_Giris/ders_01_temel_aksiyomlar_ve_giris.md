[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Tıbbi Görüntüleme Teknikleri: Temel Aksiyomlar ve Kuramsal Giriş
### *Tıbbi Görüntüleme Teknikleri · Kademe 01 Ders ve Uygulama Modülü*

> *“İyi uygulayıcı hastalığı tedavi eder; büyük uygulayıcı ise hastayı bütünüyle anlar ve korur.” — **William Osler***

Bu modül, **Tıbbi Görüntüleme Teknikleri** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Kanıta Dayalı Uygulama:** Klinik kararları güncel sistematik derlemeler, randomize çalışmalar ve ulusal/uluslararası kılavuzlara dayandırmak.
- **Hasta Güvenliği ve Biyoetik:** Önce zarar verme (primum non nocere), aydınlatılmış onam, mahremiyet ve enfeksiyon kontrolünü mutlak kılmak.
- **Multidisipliner Ekip Bakımı:** Tanı, tedavi, rehabilitasyon ve takip süreçlerinde hekim, hemşire, eczacı ve terapist eşgüdümü sağlamak.

<!-- uaos:gorsel -->
![X ışını](../../../assets/lessons/x_ray.webp)

> **🔎 Kavram Odağı · X ışını** — X ışınları veya Röntgen ışınları, 0,125 ile 125 keV enerji aralığında veya buna karşılık, dalgaboyu 10 ile 0,01 nm aralığında olan elektromanyetik dalgalar veya foton demetidir. 30 ile 30.000 PHz (1015 hertz) aralığındaki titreşim sayısı aralığına eşdeğerdir. X ışınları özellikle tıpta tanısal amaçlarla kullanılmaktadırlar. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/X_%C4%B1%C5%9F%C4%B1n%C4%B1)
>
> *Görsel: NickSpiker · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Color_X-ray_photogram.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Bayesyen Tanı Güncellemesi
Test öncesi olasılık ve olabilirlik oranı (LR) ile hastalık olasılığını güncelleme.

$$P(D\mid T^+) = \frac{P(T^+\mid D)P(D)}{P(T^+)}$$

### Doz ve Klirens İlişkisi
Kararlı durum plazma derişimi ve infüzyon hızı dengesi.

$$C_{ss} = \frac{R_0}{CL}$$

### Kanıt Düzeyi Hiyerarşisi
Sistematik derleme > RKÇ > Kohort > Vaka-kontrol > Uzman görüşü.

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart TD
    A["Başvuru & Vital Bulgular"] --> B["Anamnez & Klinik Değerlendirme"]
    B --> C{"Acil Tehdit / Kırmızı Bayrak?"}
    C -->|"Evet"| D["Acil Stabilizasyon & Triyaj"]
    C -->|"Hayır"| E["Ayırıcı Tanı & Hedefe Yönelik Tetkik"]
    E --> F["Kanıta Dayalı Tedavi / Bakım Planı"]
    F --> G["İzlem, Hasta Eğitimi & Rehabilitasyon"]
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Tıbbi Görüntüleme Teknikleri* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **J. Loscalzo, A. Fauci et al.** — *Harrison's Principles of Internal Medicine*: Klinik muhakeme ve iç hastalıkları referansı.
- **V. Kumar, A. Abbas, J. Aster** — *Robbins & Cotran Pathologic Basis of Disease*: Genel ve sistemik patoloji.
- **J. E. Hall** — *Guyton and Hall Textbook of Medical Physiology*: İnsan fizyolojisi ve homeostaz.
- **B. G. Katzung** — *Basic & Clinical Pharmacology*: Klinik farmakoloji ve ilaç güvenliği.
