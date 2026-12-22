[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Hemşirelik: Temel Aksiyomlar ve Kuramsal Giriş
### *Hemşirelik · Kademe 01 Ders ve Uygulama Modülü*

> *“İyi uygulayıcı hastalığı tedavi eder; büyük uygulayıcı ise hastayı bütünüyle anlar ve korur.” — **William Osler***

Bu modül, **Hemşirelik** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Kanıta Dayalı Uygulama:** Klinik kararları güncel sistematik derlemeler, randomize çalışmalar ve ulusal/uluslararası kılavuzlara dayandırmak.
- **Hasta Güvenliği ve Biyoetik:** Önce zarar verme (primum non nocere), aydınlatılmış onam, mahremiyet ve enfeksiyon kontrolünü mutlak kılmak.
- **Multidisipliner Ekip Bakımı:** Tanı, tedavi, rehabilitasyon ve takip süreçlerinde hekim, hemşire, eczacı ve terapist eşgüdümü sağlamak.

<!-- uaos:gorsel -->
![Florence Nightingale](../../../assets/lessons/florence_nightingale.webp)

> **🔎 Kavram Odağı · Florence Nightingale** — Florence Nightingale, İngiliz sosyal reformcu, istatistikçi ve hemşiredir. Modern hemşireliğin kurucusudur. Kırım Savaşı sırasında eğitim alan hemşirelerin yöneticisi olarak öne çıkmış, savaşta yaralanan askerlerin tedavi ve bakımlarını yapmıştır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Florence_Nightingale)
>
> *Görsel: Henry Hering (1814-1893) · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Florence_Nightingale_(H_Hering_NPG_x82368).jpg)*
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

1. **Kavram Haritası:** *Hemşirelik* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 🧪 Çözümlü Hesap Laboratuvarı: Beden Kitle İndeksi ve Aldığı–Çıkardığı Takibi

> ⚠️ Bu bölüm hesaplama becerisi kazandırmak için hazırlanmış eğitsel bir örnektir. Klinik uygulamada hekim istemi, kurum protokolü, güncel ilaç prospektüsü ve çift kontrol kuralı esastır.

**Olay:** 82 kg ağırlığında ve 1,70 m boyundaki hastanın 24 saatlik izleminde aldığı: ağızdan 1.200 mL, damar yolundan 1.000 mL, ilaç seyreltmeleriyle 100 mL. Çıkardığı: idrar 1.500 mL, dren 200 mL, kusma 150 mL. Beden kitle indeksini ve ölçülebilir sıvı dengesini hesaplayın.

```python
# UAOS-ornek: sivi-dengesi
kilo, boy = 82, 1.70
aldigi = {"oral": 1200, "iv": 1000, "ilac": 100}
cikardigi = {"idrar": 1500, "dren": 200, "kusma": 150}
bki = kilo / boy ** 2
denge = sum(aldigi.values()) - sum(cikardigi.values())
print(f"BKİ: {bki:.1f} kg/m² | Aldığı: {sum(aldigi.values())} mL | Çıkardığı: {sum(cikardigi.values())} mL | Denge: {denge:+d} mL")
```

**Beklenen çıktı:** `BKİ: 28.4 kg/m² | Aldığı: 2300 mL | Çıkardığı: 1850 mL | Denge: +450 mL`

### Sık yapılan hatalar

- Ölçülemeyen kayıpları yok saymak: solunum ve ter yoluyla olan kayıplar çizelgede görünmez; ateş ve hızlı solunum bu kaybı artırır.
- Dengeyi tek başına yorumlamak: günlük kilo, yaşamsal bulgular, ödem ve laboratuvar bulgularıyla birlikte değerlendirilir.
- Kayıt saatlerini karıştırmak: 24 saatlik dönem her gün aynı saatte kapatılmazsa günler arası karşılaştırma anlamsızlaşır.

### Uygulama görevi

Saatlik idrar çıkışını kg başına mL/saat olarak hesaplayan satırı ekleyin. Hangi bulgu örüntüsünde hekime haber vermeniz gerekir? Kurumunuzun protokolündeki eşikleri bulup not edin.

### Bu bölümün kaynakları

- Potter, P. A. & Perry, A. G., *Fundamentals of Nursing*, sıvı-elektrolit dengesi bölümü.
- Dünya Sağlık Örgütü, beden kitle indeksi sınıflandırması.
