[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Elektrik-Elektronik Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Elektrik-Elektronik Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Doğanın enerjisini anlamak ve onu insanlığın hizmetine dönüştürmek mühendisliğin en saf sanatlarındandır.” — **Nikola Tesla***

Bu modül, **Elektrik-Elektronik Mühendisliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Alan ve Devre Dualitesi:** Maxwell denklemlerinin toplu elemanlı devre modellerine indirgenmesi ve sınır koşullarının korunması.
- **Sinyal, Gürültü ve Bant Genişliği:** Bilgi iletimini zaman ve frekans domenlerinde SNR ve distorsiyon sınırları içinde optimize etmek.
- **Güç Kalitesi ve Elektromanyetik Uyumluluk:** Enerji dönüşüm verimliliği, harmonik bastırma ve EMC/EMI standartlarına tam uyum.

<!-- uaos:gorsel -->
![Transformatör](../../../assets/lessons/transformer.webp)

> **🔎 Kavram Odağı · Transformatör** — Transformatör ya da kısa adıyla trafo iki veya daha fazla elektrik devresini elektromanyetik indüksiyonla birbirine bağlayan bir elektrik aletidir. Bir elektrik devresinden diğer elektrik devresine, enerjiyi elektromanyetik alan aracılığıyla nakletmektedir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Transformat%C3%B6r)
>
> *Görsel: Raimond Spekking · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Philips_N4422_without_background.png)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Kirchhoff Yasaları (KCL/KVL)
Düğümde akımların ve kapalı çevrimde gerilimlerin cebirsel toplamı sıfırdır.

$$\sum_k I_k = 0, \quad \sum_m V_m = 0$$

### Maxwell–Faraday ve Ampère
Değişen manyetik ve elektrik alanların uzaysal kuplajı.

$$\nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t}, \quad \nabla \times \mathbf{H} = \mathbf{J} + \frac{\partial \mathbf{D}}{\partial t}$$

### Bode / Nyquist Kararlılık
Kapalı çevrim transfer fonksiyonunda kutupların sol yarı düzlemde yer alma koşulu.

$$T(s) = \frac{G(s)}{1 + G(s)H(s)}$$

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Fiziksel Model & Spesifikasyon"] --> B["Devre / RF / Güç Simülasyonu"]
    B --> C["Şematik & Çok Katmanlı PCB"]
    C --> D["Gömülü Yazılım & Kontrol"]
    D --> E["Osiloskop / VNA / EMC Testi"]
    E -->|"Revizyon"| B
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Elektrik-Elektronik Mühendisliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **Adel S. Sedra & Kenneth C. Smith** — *Microelectronic Circuits*: Analog ve sayısal elektronik devre tasarımının temel kaynağı.
- **Alan V. Oppenheim & Alan S. Willsky** — *Signals and Systems*: Zaman-frekans analizi ve doğrusal sistem teorisi.
- **David K. Cheng / M. N. O. Sadiku** — *Field and Wave Electromagnetics*: Elektromanyetik alan ve dalga yayılım temelleri.
- **Muhammad H. Rashid** — *Power Electronics*: Anahtarlamalı güç dönüştürücüleri ve motor sürücüleri.

---

## 6. Çözümlü Örnek: RC Geçici Rejimi

**Problem:** Başlangıçta yüksüz kondansatör, ideal 5 V basamak kaynağından R = 10 kΩ ve C = 10 µF üzerinden şarj oluyor. Bir zaman sabitindeki kondansatör gerilimi nedir?

**Çözüm:** τ = RC = **0,1 s**. İdeal birinci dereceden devrede vc(t) = 5(1 − exp(−t/τ)); t = τ için **3,161 V**, yani son değerin yaklaşık %63,2'si. Beş zaman sabitinde 4,966 V elde edilir; matematiksel olarak tam 5 V'a sonlu zamanda ulaşılmaz.

```python
import math
r, c, supply = 10_000, 10e-6, 5
tau = r * c
voltage = supply * (1 - math.exp(-1))
print(f"Tau: {tau:.3f} s | V(tau): {voltage:.3f} V")
```

**Beklenen çıktı:** `Tau: 0.100 s | V(tau): 3.161 V`.

**Bağımsız görev:** C'yi iki katına çıkar. Son gerilim değişmeden zaman sabitinin iki katına çıktığını göster. Direnç toleransı %5 ve kondansatör toleransı %10 ise uç değerlerle τ aralığını hesapla. Model ideal kaynak, ideal kondansatör ve başlangıç geriliminin sıfır olmasını varsayar.

**Kaynak:** Nilsson ve Riedel, *Electric Circuits*, birinci dereceden devreler.
