[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Gıda Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Gıda Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Doğada hiçbir şey yoktan var olmaz, var olan da yok olmaz; yalnızca biçim değiştirir.” — **Antoine Lavoisier***

Bu modül, **Gıda Mühendisliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Kütle ve Enerji Denkliği:** Her proses birimini giriş-çıkış, dönüşüm ve birikim denklikleriyle kapatmak.
- **Yapı–İşlem–Özellik İlişkisi:** Mikroyapı ve moleküler düzenin makroskobik dayanım, geçirgenlik ve reaktiviteyi belirlemesi.
- **Proses Güvenliği ve Yeşil Kimya:** Toksik atık ve kaza riskini tasarımda azaltmak (HAZOP ve atom ekonomisi).

<!-- uaos:gorsel -->
![Pastörizasyon](../../../assets/lessons/pasteurization.webp)

> **🔎 Kavram Odağı · Pastörizasyon** — Pastörizasyon, gıda sanayide, besin maddelerini hastalık yapıcı mikroorganizmalardan arındırmak amacıyla uygulanan ısıtma yöntemi. İlk kez 1860'larda Fransız bilim insanı Louis Pasteur tarafından geliştirilen ve onun adıyla anılan bu yöntem, mikroorganizmaların ısı yardımıyla tahrip edilmesi esasına dayanır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Past%C3%B6rizasyon)
>
> *Görsel: Chicago Department of Health artist · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Give_The_Bottle-Fed_Baby_a_Chance_For_It%27s_Life_poster.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Arrhenius Hız Yasası
Tepkime hız sabitinin sıcaklığa üstel bağımlılığı.

$$k(T) = A e^{-E_a / (RT)}$$

### Fick Birinci Yasası
Konsantrasyon gradyanına bağlı moleküler difüzyon akısı.

$$J = -D \frac{dC}{dx}$$

### Genel Kütle Denkliği
Kontrol hacmi için zamanla birikim dengesi.

$$\text{Giriş} - \text{Çıkış} + \text{Üretim} - \text{Tüketim} = \text{Birikim}$$

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Hammadde & Karakterizasyon"] --> B["Tepkime / Mikroyapı Modeli"]
    B --> C["Ayırma & Proses Akış Şeması"]
    C --> D["Pilot Ölçek & Kalite Testi"]
    D --> E["HAZOP Güvenlik & Çevre"]
    E -->|"Süreç Optimizasyonu"| B
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Gıda Mühendisliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **W. D. Callister & D. G. Rethwisch** — *Materials Science and Engineering*: Malzeme biliminin temel ansiklopedisi.
- **R. B. Bird, W. E. Stewart, E. N. Lightfoot** — *Transport Phenomena*: Taşınım olayları klasiği.
- **H. Scott Fogler** — *Elements of Chemical Reaction Engineering*: Kinetik ve reaktör tasarımı.
- **R. Sinnott & G. Towler** — *Chemical Engineering Design*: Proses ve tesis tasarımı.
