[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Mekatronik Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Mekatronik Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Mekanik, elektronik ve yazılımın uyumu otonom sistemin ruhudur.” — **El-Cezerî***

Bu modül, **Mekatronik Mühendisliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Korunum Yasaları:** Kütle, momentum ve enerji korunumunu kontrol hacmi ve serbest cisim diyagramları üzerinden kurmak.
- **Tasarım–Malzeme–İmalat Üçgeni:** Mekanik dayanımı, ağırlık, yorulma ömrü ve üretilebilirlik kısıtlarıyla birlikte optimize etmek.
- **Deneysel Doğrulama ve Tolerans:** CAD/FEA/CFD tahminlerini fiziksel test verisi ve GD&T boyutsal toleranslarla eşleştirmek.

<!-- uaos:gorsel -->
![Robot](../../../assets/lessons/robot.webp)

> **🔎 Kavram Odağı · Robot** — Robot, otonom veya önceden programlanmış görevleri yerine getirebilen elektro-mekanik bir makinedir. Güncel tanımı ile robotlar, elektronik ve mekanik birimlerden oluşan, algılama yeteneğine sahip olan ve programlanabilen cihazlardır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Robot)
>
> *Görsel: Gnsin · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:HONDA_ASIMO.jpg)*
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

---

## 7. Çözümlü Örnek: Motorun Yerleşme Süresi

Önceki DC motor modelinde $R=2\ \Omega$, $K=0{,}05$, $J=10^{-4}$ kg·m², $b=10^{-4}$ N·m·s/rad ve $V=12$ V için:

$$K_{dc}=\frac{K}{Rb+K^2}=18{,}52,\qquad \tau=\frac{JR}{Rb+K^2}=0{,}0741\ \text{s}$$

Yüksüz kalıcı hız $\omega_{ss}=K_{dc}V=222{,}2$ rad/s olur. Birinci mertebe basamak yanıtında %95 yerleşme zamanı yaklaşık $3\tau$ yerine daha doğrudan $-\tau\ln(0{,}05)=0{,}222$ s olarak bulunur.

```python
import math
R, K, J, b, V = 2.0, 0.05, 1e-4, 1e-4, 12.0
denominator = R * b + K**2
Kdc = K / denominator
tau = J * R / denominator
steady_speed = Kdc * V
settling_95 = -tau * math.log(0.05)
print(f"Hız: {steady_speed:.1f} rad/s | %95 süre: {settling_95:.3f} s")
```

**Beklenen çıktı:** `Hız: 222.2 rad/s | %95 süre: 0.222 s`.

Bu süre mekanik zaman sabitinin sonucudur; sürücü akım sınırı, PWM, sürtünme değişimi ve yük torku modele dahil değildir. Akım sınırı devreye girerse hız artışı lineer modelden sapar ve daha uzun sürer.

**Doğrulama görevi:** Kodlayıcı verisinden hızı çıkarıp kalıcı değerin %63,2'sine ulaşma anından $\tau$ kestirin. Model ve ölçüm farkını yük, besleme düşümü ve hız hesaplama penceresiyle açıklayın. Deneyi akım sınırlı kaynakla ve sabitlenmiş gövde üzerinde yapın.

**Kaynak:** Ogata, *Modern Control Engineering*, birinci mertebe sistemler; Hughes ve Drury, *Electric Motors and Drives*.
