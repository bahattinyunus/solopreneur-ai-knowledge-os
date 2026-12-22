[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Makine Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Makine Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Bilim var olanı inceler; mühendislik ise hiç var olmamış olanı inşa eder.” — **Theodore von Kármán***

Bu modül, **Makine Mühendisliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Korunum Yasaları:** Kütle, momentum ve enerji korunumunu kontrol hacmi ve serbest cisim diyagramları üzerinden kurmak.
- **Tasarım–Malzeme–İmalat Üçgeni:** Mekanik dayanımı, ağırlık, yorulma ömrü ve üretilebilirlik kısıtlarıyla birlikte optimize etmek.
- **Deneysel Doğrulama ve Tolerans:** CAD/FEA/CFD tahminlerini fiziksel test verisi ve GD&T boyutsal toleranslarla eşleştirmek.

<!-- uaos:gorsel -->
![Dişli çark](../../../assets/lessons/gear.webp)

> **🔎 Kavram Odağı · Dişli çark** — Dişliler ya da dişli çarklar, tork ve hız iletmek veya dönüştürmek üzere başka uyumlu dişli çark parçasıyla birbirine geçen kesilmiş dişlere veya bazı durumlarda sonradan eklenmiş dişlere sahip dairesel bir makine elemanıdır. Dişlilerin çalışmasındaki temel prensip kaldıraçların temel prensibine benzemektedir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Di%C5%9Fli_%C3%A7ark)
>
> *Görsel: Inductiveload · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Spur_Gear_12mm,_18t.svg)*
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

1. **Kavram Haritası:** *Makine Mühendisliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 6. Çözümlü Örnek: Konsol Kirişte Dayanım ve Sehim

$0{,}5$ m uzunluğunda, dikdörtgen kesitli ($b=20$ mm, $h=10$ mm) bir konsolun ucuna $F=20$ N kuvvet uygulanıyor. Malzeme çeliği $E=200$ GPa ve akma dayanımı $250$ MPa kabul edilsin.

$$I=\frac{bh^3}{12}=1{,}667\times10^{-9}\ \text{m}^4,\qquad M_{\max}=FL=10\ \text{N·m}$$

En dış lifteki gerilme $\sigma=Mc/I=30$ MPa, uç sehimi $\delta=FL^3/(3EI)=2{,}5$ mm olur. Basit güvenlik katsayısı $n=250/30\approx8{,}33$ bulunur; bu değer dinamik yük, çentik, kaynak veya yorulma etkilerini içermez.

```python
F, L, b, h, E = 20.0, 0.5, 0.020, 0.010, 200e9
I = b * h**3 / 12
stress = (F * L) * (h / 2) / I
deflection = F * L**3 / (3 * E * I)
print(f"Gerilme: {stress / 1e6:.1f} MPa | Sehim: {deflection * 1000:.1f} mm")
```

**Beklenen çıktı:** `Gerilme: 30.0 MPa | Sehim: 2.5 mm`.

**Model sınırı:** Küçük sehim, doğrusal elastik malzeme ve mükemmel ankastre mesnet varsayılır. Kesit yüksekliğini iki katına çıkarmak gerilme ve sehimi aynı oranda azaltmaz; $I$, $h^3$ ile değişir.

**Bağımsız görev:** Yüksekliği 15 mm yapıp gerilme ve sehimdeki değişimi hesaplayın; sonucu yalnızca güvenlik katsayısıyla değil, kütle artışıyla birlikte yorumlayın.

**Kaynak:** Hibbeler, *Mechanics of Materials*, eğilme gerilmesi ve kiriş sehimleri.
