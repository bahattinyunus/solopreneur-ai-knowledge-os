[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Beslenme ve Diyetetik: Temel Aksiyomlar ve Kuramsal Giriş
### *Beslenme ve Diyetetik · Kademe 01 Ders ve Uygulama Modülü*

> *“İyi uygulayıcı hastalığı tedavi eder; büyük uygulayıcı ise hastayı bütünüyle anlar ve korur.” — **William Osler***

Bu modül, **Beslenme ve Diyetetik** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Kanıta Dayalı Uygulama:** Klinik kararları güncel sistematik derlemeler, randomize çalışmalar ve ulusal/uluslararası kılavuzlara dayandırmak.
- **Hasta Güvenliği ve Biyoetik:** Önce zarar verme (primum non nocere), aydınlatılmış onam, mahremiyet ve enfeksiyon kontrolünü mutlak kılmak.
- **Multidisipliner Ekip Bakımı:** Tanı, tedavi, rehabilitasyon ve takip süreçlerinde hekim, hemşire, eczacı ve terapist eşgüdümü sağlamak.

<!-- uaos:gorsel -->
![Diyetisyen](../../../assets/lessons/dietitian.webp)

> **🔎 Kavram Odağı · Diyetisyen** — Diyetisyen, sağlık bilimleri beslenme ve diyetetik eğitim ve öğretim programını en az dört yılda (bir yıl hazırlık ile 5 yılda) tamamlayarak Beslenme ve Diyetetik Lisans Diploması alarak diyetisyen unvanını kazanıp; diyetisyenlik mesleğini yapmaya ve uygulamaya hak kazanan profesyonel sağlık personelidir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Diyetisyen)
>
> *Görsel: USDAgov · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Agriculture_Research_Service_(ARS)_(8423828231).jpg)*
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

1. **Kavram Haritası:** *Beslenme ve Diyetetik* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 🧪 Çözümlü Hesap Laboratuvarı: Dinlenme Metabolizma Hızı ve Günlük Enerji Gereksinimi

> ⚠️ Bu bölüm hesaplama becerisi kazandırmak için hazırlanmış eğitsel bir örnektir; bireysel sağlık ya da antrenman önerisi değildir.

**Olay:** 30 yaşında, 80 kg ağırlığında ve 180 cm boyunda bir erkek danışan orta düzeyde aktiftir (fiziksel aktivite katsayısı 1,55). Mifflin–St Jeor denklemi erkeklerde $10 \times \text{kg} + 6{,}25 \times \text{cm} - 5 \times \text{yaş} + 5$, kadınlarda sabit terim $-161$ ile dinlenme metabolizma hızını kestirir. Günlük toplam enerji gereksinimi bu değerin aktivite katsayısıyla çarpımıdır.

```python
# UAOS-ornek: enerji-gereksinimi
kilo, boy, yas, aktivite = 80, 180, 30, 1.55
dmh = 10 * kilo + 6.25 * boy - 5 * yas + 5
toplam = dmh * aktivite
print(f"DMH: {dmh:.0f} kcal/gün | Toplam gereksinim: {toplam:.0f} kcal/gün")
```

**Beklenen çıktı:** `DMH: 1780 kcal/gün | Toplam gereksinim: 2759 kcal/gün`

### Sık yapılan hatalar

- Kestirimi ölçüm sanmak: denklem grup ortalamasını yansıtır; bireyde gerçek değer belirgin biçimde sapabilir, altın standart dolaylı kalorimetridir.
- Aktivite katsayısını gözlemsiz seçmek: katsayı danışanın beyanına değil, kayıt altına alınmış aktivite örüntüsüne dayanmalıdır.
- Hastalık durumunda sağlıklı birey denklemini kullanmak: klinik tabloda stres ve hastalık etkenleri ayrıca değerlendirilir.

### Uygulama görevi

Aynı danışan için kadın sabitini kullanarak hesabı yineleyin ve farkı yorumlayın. Sonra Harris–Benedict denklemiyle karşılaştıran bir tablo hazırlayın; hangi koşulda hangi denklemi tercih edersiniz?

### Bu bölümün kaynakları

- Mifflin, M. D. ve ark. (1990), “A new predictive equation for resting energy expenditure in healthy individuals”, *American Journal of Clinical Nutrition*, 51(2), 241–247.
- T.C. Sağlık Bakanlığı, *Türkiye Beslenme Rehberi (TÜBER)*.
