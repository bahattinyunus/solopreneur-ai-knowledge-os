[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Fizyoterapi ve Rehabilitasyon: Temel Aksiyomlar ve Kuramsal Giriş
### *Fizyoterapi ve Rehabilitasyon · Kademe 01 Ders ve Uygulama Modülü*

> *“İyi uygulayıcı hastalığı tedavi eder; büyük uygulayıcı ise hastayı bütünüyle anlar ve korur.” — **William Osler***

Bu modül, **Fizyoterapi ve Rehabilitasyon** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Kanıta Dayalı Uygulama:** Klinik kararları güncel sistematik derlemeler, randomize çalışmalar ve ulusal/uluslararası kılavuzlara dayandırmak.
- **Hasta Güvenliği ve Biyoetik:** Önce zarar verme (primum non nocere), aydınlatılmış onam, mahremiyet ve enfeksiyon kontrolünü mutlak kılmak.
- **Multidisipliner Ekip Bakımı:** Tanı, tedavi, rehabilitasyon ve takip süreçlerinde hekim, hemşire, eczacı ve terapist eşgüdümü sağlamak.

<!-- uaos:gorsel -->
![İskelet kası](../../../assets/lessons/skeletal_muscle.webp)

> **🔎 Kavram Odağı · İskelet kası** — İskelet kası, üç kas dokusu türünden biri. Çizgili kasın bir türü olan iskelet kasları, somatik sinir sistemi tarafından uyarılır. Böylece isteğe bağlı hareketi sağlar. Çoğu iskelet kası, kemiklere kolajen demetlerinden oluşan tendonlarla bağlanır. Kas hücresi "sarkolemma" adı verilen hücre zarı ile çevrilidir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/%C4%B0skelet_kas%C4%B1)
>
> *Görsel: BruceBlaus. When using this image in external sources it can be cited… · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Blausen_0801_SkeletalMuscle.png)*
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

1. **Kavram Haritası:** *Fizyoterapi ve Rehabilitasyon* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **J. Loscalzo, A. Fauci et al.** — *Harrison's Principles of Internal Medicine*: Klinik muhakeme ve iç hastalıkları referansı.
- **V. Kumar, A. Abbas, J. Aster** — *Robbins & Cotran Pathologic Basis of Disease*: Genel ve sistemik patoloji.
- **J. E. Hall** — *Guyton and Hall Textbook of Medical Physiology*: İnsan fizyolojisi ve homeostaz.
- **B. G. Katzung** — *Basic & Clinical Pharmacology*: Klinik farmakoloji ve ilaç güvenliği.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Dış Yükün Eklemde Oluşturduğu Tork

> ⚠️ Bu bölüm hesaplama becerisi kazandırmak için hazırlanmış eğitsel bir örnektir; klinik karar ya da bireysel öneri değildir.

**Olay:** Danışan elinde 5 kg'lık ağırlıkla dirseğini büküyor; ağırlık dirsek ekleminden 0,30 m uzaktadır (önkol ve el kütlesi ihmal edilmiştir). Tork, kuvvet ile moment kolunun çarpımıdır; moment kolu kuvvetin etki çizgisine dik uzaklıktır. Önkol yataydayken ve yataydan 60° yukarıdayken dış torku hesaplayın.

```python
# UAOS-ornek: eklem-torku
from math import cos, radians
kutle, uzaklik, g = 5, 0.30, 9.81
kuvvet = kutle * g
yatay = kuvvet * uzaklik
egik = kuvvet * uzaklik * cos(radians(60))
print(f"Kuvvet: {kuvvet:.1f} N | Yatayda tork: {yatay:.1f} Nm | 60° yukarıda: {egik:.1f} Nm")
```

**Beklenen çıktı:** `Kuvvet: 49.1 N | Yatayda tork: 14.7 Nm | 60° yukarıda: 7.4 Nm`

### Sık yapılan hatalar

- Moment kolunu segment uzunluğu sanmak: moment kolu açıyla değişir; aynı ağırlık hareketin farklı noktalarında farklı zorlar.
- Segment kütlesini her zaman ihmal etmek: önkol ve elin kendi ağırlığı da tork üretir; erken dönem rehabilitasyonda bu tek başına yeterli yük olabilir.

### Uygulama görevi

Aynı ağırlığı elastik bantla değiştirin: bant direncinin uzamayla arttığını varsayarak hareket boyunca tork eğrisinin nasıl farklılaşacağını çizin ve egzersiz seçimine etkisini tartışın.

### Bu bölümün kaynakları

- Neumann, D. A., *Kinesiology of the Musculoskeletal System: Foundations for Rehabilitation*.
- Levangie, P. K. & Norkin, C. C., *Joint Structure and Function*.
