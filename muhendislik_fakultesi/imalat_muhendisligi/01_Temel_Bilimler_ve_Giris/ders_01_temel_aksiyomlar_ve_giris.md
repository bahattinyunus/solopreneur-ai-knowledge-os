[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 İmalat Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş
### *İmalat Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Bilim var olanı inceler; mühendislik ise hiç var olmamış olanı inşa eder.” — **Theodore von Kármán***

Bu modül, **İmalat Mühendisliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Korunum Yasaları:** Kütle, momentum ve enerji korunumunu kontrol hacmi ve serbest cisim diyagramları üzerinden kurmak.
- **Tasarım–Malzeme–İmalat Üçgeni:** Mekanik dayanımı, ağırlık, yorulma ömrü ve üretilebilirlik kısıtlarıyla birlikte optimize etmek.
- **Deneysel Doğrulama ve Tolerans:** CAD/FEA/CFD tahminlerini fiziksel test verisi ve GD&T boyutsal toleranslarla eşleştirmek.

<!-- uaos:gorsel -->
![Sayısal kontrol](../../../assets/lessons/numerical_control.webp)

> **🔎 Kavram Odağı · Sayısal kontrol** — Sayısal kontrol (İngilizce: numerical control, NC) veya tam ismi ile bilgisayarlı sayısal kontrol (İngilizce: computer numerical control, CNC), işleme takımlarının (matkaplar, delme takımları, torna tezgâhları gibi) ve 3B yazıcıların bir bilgisayar aracılığıyla otomatik olarak kontrol edilerek şekil verilecek iş parçasının… [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Say%C4%B1sal_kontrol)
>
> *Görsel: Elma Verhouden · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CNC_machine.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Newton–Euler Hareket
Öteleme ve dönme dinamiklerinin temel denklemleri.

$$\sum \mathbf{F} = m\mathbf{a}, \quad \sum \mathbf{M}_G = I_G\boldsymbol{\alpha} + \boldsymbol{\omega} \times (I_G\boldsymbol{\omega})$$

### Termodinamiğin 1. ve 2. Yasası
Kapalı ve açık sistemlerde enerji korunumu ile entropi üretimi.

$$\dot{Q} - \dot{W} = \sum \dot{m}_e h_e - \sum \dot{m}_i h_i, \quad \dot{S}_{\text{gen}} \ge 0$$

### Hooke Yasası ve von Mises
Elastik davranış ve sünek malzemeler için eşdeğer akma kriteri.

$$\sigma_{\text{vm}} = \sqrt{\frac{(\sigma_1-\sigma_2)^2 + (\sigma_2-\sigma_3)^2 + (\sigma_3-\sigma_1)^2}{2}}$$

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["İşlev & Yük Tanımı"] --> B["Analitik Hesap & Malzeme"]
    B --> C["Parametrik 3B CAD & GD&T"]
    C --> D["FEA / CFD / Termal Doğrulama"]
    D --> E["Prototip & Test Standı"]
    E -->|"Tasarım İyileştirme"| C
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *İmalat Mühendisliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **R. C. Hibbeler** — *Engineering Mechanics & Mechanics of Materials*: Statik, dinamik ve mukavemetin standart ders kaynağı.
- **Yunus A. Çengel & Michael A. Boles** — *Thermodynamics: An Engineering Approach*: Termodinamik ve enerji çevrimleri.
- **Frank M. White** — *Fluid Mechanics*: Akışkanlar mekaniği ve boyutsuz analiz.
- **Richard G. Budynas & J. Keith Nisbett** — *Shigley's Mechanical Engineering Design*: Makine elemanları ve yorulma tasarımı.
