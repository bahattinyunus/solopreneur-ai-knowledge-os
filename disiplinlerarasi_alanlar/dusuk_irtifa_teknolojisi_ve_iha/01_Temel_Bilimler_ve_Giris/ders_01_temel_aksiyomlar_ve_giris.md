[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Düşük İrtifa Teknolojisi ve İHA: Temel Aksiyomlar ve Kuramsal Giriş
### *Düşük İrtifa Teknolojisi ve İHA · Kademe 01 Ders ve Uygulama Modülü*

> *“Uçmak, yerçekimini inkâr etmek değil; fiziğin yasalarını kusursuz bir hassasiyetle yönetmektir.” — **Orville Wright***

Bu modül, **Düşük İrtifa Teknolojisi ve İHA** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Ağırlık–İtki–Sürükleme Dengesi:** Her gram kütleyi taşıma/sürükleme oranı ($L/D$) ve özgül yakıt tüketimi üzerinden gerekçelendirmek.
- **Uçuş Güvenliği ve Yedeklilik:** Kritik aviyonik, eyleyici ve yapısal bileşenlerde tek nokta arızasına karşı çoklu yedeklilik kurmak.
- **Sertifikasyon ve Doğrulama:** Her alt sistemi gereksinimden yer/uçuş testine izlenebilir V-model doğrulama zinciriyle onaylamak.

<!-- uaos:gorsel -->
![Kuadkopter](../../../assets/lessons/quadcopter.webp)

> **🔎 Kavram Odağı · Kuadkopter** — Kuadkopter veya kuadrotor, dört pervaneye sahip bir helikopter veya multicopterdir. Her ne kadar dört rotorlu helikopterler ve dönebilir kanatlı uçaklar uzun süredir deneysel olarak uçurulsa da, konfigürasyonu, modern insansız hava aracı veya insansız hava aracının gelişine kadar bir merak konusu olarak kaldı. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Kuadkopter)
>
> *Görsel: Josh Sorenson · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Quadcopter_camera_drone_in_flight.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Tsiolkovsky Roket Denklemi
Uzay itki ve yörünge bütçesi temel bağıntısı.

$$\Delta v = I_{\mathrm{sp}} g_0 \ln\left(\frac{m_0}{m_f}\right)$$

### Breguet Menzil Bağıntısı
Pervaneli/jet hava aracı menzil tahmini.

$$R = \frac{V}{c}\frac{L}{D}\ln\left(\frac{W_i}{W_f}\right)$$

### Taşıma Kuvveti
Dinamik basınç, kanat alanı ve taşıma katsayısı ilişkisi.

$$L = \frac{1}{2}\rho V^2 S C_L$$

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Görev Gereksinimleri"] --> B["Aerodinamik & Kütle Bütçesi"]
    B --> C["Yapı, İtki & Aviyonik"]
    C --> D["6-DoF Simülasyon & HIL"]
    D --> E["Rüzgar Tüneli & Uçuş Testi"]
    E -->|"Sertifikasyon"| A
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Düşük İrtifa Teknolojisi ve İHA* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **John D. Anderson** — *Introduction to Flight & Fundamentals of Aerodynamics*: Aerodinamik ve uçuş performans kanonu.
- **Howard D. Curtis** — *Orbital Mechanics for Engineering Students*: Yörünge dinamiği ve uzay manevraları.
- **Robert C. Nelson** — *Flight Stability and Automatic Control*: Uçuş kararlılığı ve otopilot temelleri.
- **Daniel P. Raymer** — *Aircraft Design: A Conceptual Approach*: Kavramsal hava aracı boyutlandırma ve bütçeleme.
