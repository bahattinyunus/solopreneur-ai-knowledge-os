[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Akupunktur ve Moxibustion: Temel Aksiyomlar ve Kuramsal Giriş
### *Akupunktur ve Moxibustion · Kademe 01 Ders ve Uygulama Modülü*

> *“İyi uygulayıcı hastalığı tedavi eder; büyük uygulayıcı ise hastayı bütünüyle anlar ve korur.” — **William Osler***

Bu modül, **Akupunktur ve Moxibustion** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Kanıta Dayalı Uygulama:** Klinik kararları güncel sistematik derlemeler, randomize çalışmalar ve ulusal/uluslararası kılavuzlara dayandırmak.
- **Hasta Güvenliği ve Biyoetik:** Önce zarar verme (primum non nocere), aydınlatılmış onam, mahremiyet ve enfeksiyon kontrolünü mutlak kılmak.
- **Multidisipliner Ekip Bakımı:** Tanı, tedavi, rehabilitasyon ve takip süreçlerinde hekim, hemşire, eczacı ve terapist eşgüdümü sağlamak.

<!-- uaos:gorsel -->
![Moksibüsyon](../../../assets/lessons/moxibustion.webp)

> **🔎 Kavram Odağı · Moksibüsyon** — Yakı/Moksibüsyon (Çince: 灸; pinyin: jiǔ), kurutulmuş pelin otundan hazırlanan ve uygulamaya uygun akupunktur yuvalarına farklı yöntemlerle ısı vererek sağlığın kazanılmasını sağlayan çok eski bir tedavi yöntemidir. Çin, Tibet, Japonya, Kore, Vietnam ve Moğolistan'ın geleneksel tıbbi sistemlerinde önemli bir rol oynamaktadır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Moksib%C3%BCsyon)
>
> *Görsel: Li Tang 李唐 b. ca. 1070 - d. after 1150 · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Moxibustion_by_Li_Tang.jpg)*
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

1. **Kavram Haritası:** *Akupunktur ve Moxibustion* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **J. Loscalzo, A. Fauci et al.** — *Harrison's Principles of Internal Medicine*: Klinik muhakeme ve iç hastalıkları referansı.
- **V. Kumar, A. Abbas, J. Aster** — *Robbins & Cotran Pathologic Basis of Disease*: Genel ve sistemik patoloji.
- **J. E. Hall** — *Guyton and Hall Textbook of Medical Physiology*: İnsan fizyolojisi ve homeostaz.
- **B. G. Katzung** — *Basic & Clinical Pharmacology*: Klinik farmakoloji ve ilaç güvenliği.
