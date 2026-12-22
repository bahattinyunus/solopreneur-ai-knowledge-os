[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 UAOS Ana Sayfa](../../../readme.md)

# 📐 Mekatronik Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Mekatronik Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Mekanik, elektronik ve yazılımın uyumu otonom sistemin ruhudur.” — **El-Cezerî***

Bu modül, **Mekatronik Mühendisliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Korunum Yasaları:** Kütle, momentum ve enerji korunumunu kontrol hacmi ve serbest cisim diyagramları üzerinden kurmak.
- **Tasarım–Malzeme–İmalat Üçgeni:** Mekanik dayanımı, ağırlık, yorulma ömrü ve üretilebilirlik kısıtlarıyla birlikte optimize etmek.
- **Deneysel Doğrulama ve Tolerans:** CAD/FEA/CFD tahminlerini fiziksel test verisi ve GD&T boyutsal toleranslarla eşleştirmek.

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

1. **Kavram Haritası:** *Mekatronik Mühendisliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **R. C. Hibbeler** — *Engineering Mechanics & Mechanics of Materials*: Statik, dinamik ve mukavemetin standart ders kaynağı.
- **Yunus A. Çengel & Michael A. Boles** — *Thermodynamics: An Engineering Approach*: Termodinamik ve enerji çevrimleri.
- **Frank M. White** — *Fluid Mechanics*: Akışkanlar mekaniği ve boyutsuz analiz.
- **Richard G. Budynas & J. Keith Nisbett** — *Shigley's Mechanical Engineering Design*: Makine elemanları ve yorulma tasarımı.

---

## 6. Çözümlü Örnek: DC Motor Modeli

$$V=Ri+L\dot i+K_e\omega,\qquad J\dot\omega=K_ti-b\omega-\tau_L$$

SI birimlerinde Kt=Ke=K. L ihmal edildiğinde hız modeli birinci mertebedir:

$$G(s)=\frac{K_{dc}}{\tau s+1},\quad K_{dc}=\frac{K}{Rb+K^2},\quad\tau=\frac{JR}{Rb+K^2}$$

V=12 V, R=2 Ω, K=0,05, J=10⁻⁴ kgm², b=10⁻⁴ Nms/rad ve yük yoksa Kdc≈18,52 (rad/s)/V, kalıcı hız≈222,2 rad/s (2122 dev/dk), τ≈0,074 s. İlk anda zıt EMK sıfırdır; kalkış akımı 6 A, kalıcı akım yaklaşık 0,444 A'dır.

**Yorum:** çalışma akımına göre seçilen sürücü ilk kalkışta arızalanabilir. Akım limiti, motor modelinin dışına eklenmiş bir ayrıntı değil sistem tasarımının parçasıdır.

**Görev:** yük torkunu 0,01 Nm yapıp kalıcı hızı bulun (214,8 rad/s). L'yi yeniden ekleyerek iki kutuplu modeli kurun; hangi zaman ölçeğinde L ihmal edilebilir?

**Kaynak:** Ogata, *Modern Control Engineering*; Hughes & Drury, *Electric Motors and Drives*.
