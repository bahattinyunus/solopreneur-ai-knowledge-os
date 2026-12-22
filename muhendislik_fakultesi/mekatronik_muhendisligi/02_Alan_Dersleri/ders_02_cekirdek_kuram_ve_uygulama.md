[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Mekatronik Mühendisliği: Çekirdek Kuram ve Uygulama
### *Mekatronik Mühendisliği · Kademe 02 Ders ve Uygulama Modülü*

> *“Mekanik, elektronik ve yazılımın uyumu otonom sistemin ruhudur.” — **El-Cezerî***

Katı mekaniği, termodinamik, akışkanlar mekaniği, malzeme seçimi ve imalat teknolojilerini CAD/FEA/CFD iş akışıyla sentezler. Bu modül, **Mekatronik Mühendisliği** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Statik, Dinamik ve Teknik Resim | Denge, kafes sistemler, kinematik, ISO teknik resim ve CAD | Parametrik CAD montajı |
| 3–4 | Mukavemet ve Malzeme Seçimi | Eksenel/eğilme/burulma gerilmesi, Mohr çemberi, yorulma | Mil ve kiriş dayanım hesabı |
| 5–6 | Termodinamik ve Isı Çevrimleri | Saf maddeler, Rankine, Brayton, Otto/Diesel ve soğutma çevrimleri | Çevrim verim optimizasyonu |
| 7–8 | Akışkanlar Mekaniği | Bernoulli, boru kayıpları, pompa/türbin ve sınır tabaka | Boru hattı ve basınç kaybı analizi |
| 9–10 | Isı Transferi ve Isı Değiştiriciler | İletim, taşınım, ışınım, boyutsuz sayılar (Nu, Pr, Re) | Isı değiştirici boyutlandırma |
| 11–12 | Makine Elemanları ve İmalat | Dişliler, rulmanlar, cıvata bağlantıları, talaşlı/eklemeli imalat | Güç aktarım kutusu tasarımı |
| 13–14 | Titreşim, Kontrol ve FEA/CFD | Modal analiz, sönüm, yakınsama testi ve tasarım doğrulama | Doğrulanmış bitirme simülasyonu |

<!-- uaos:gorsel -->
![Servo motor](../../../assets/lessons/servomotor.webp)

> **🔎 Kavram Odağı · Servo motor** — Servo, herhangi bir mekanizmanın işleyişini hatayı algılayarak yan bir geri besleme düzeneğinin yardımıyla denetleyen ve hatayı gideren otomatik aygıttır. Robot teknolojisinde en çok kullanılan motor çeşididir. Bu sistemler mekanik olabileceği gibi elektronik, hidrolik, pnömatik veya başka alanlarda da kullanılabilmektedir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Servo_motor)
>
> *Görsel: SEW-EURODRIVE GmbH & Co KG · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:3417_09_Servogetriebe.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["İşlev & Yük Tanımı"] --> B["Analitik Hesap & Malzeme"]
    B --> C["Parametrik 3B CAD & GD&T"]
    C --> D["FEA / CFD / Termal Doğrulama"]
    D --> E["Prototip & Test Standı"]
    E -->|"Tasarım İyileştirme"| C
```

---

## 3. Çalıştırılabilir Python Laboratuvarı: Euler Burkulma ve Carnot/Rankine Verim Analizi

```python
import math

def euler_critical_load(e_pa: float, i_m4: float, l_eff_m: float) -> float:
    return (math.pi ** 2) * e_pa * i_m4 / (l_eff_m ** 2)

def carnot_efficiency(t_cold_k: float, t_hot_k: float) -> float:
    return 1.0 - (t_cold_k / t_hot_k)

if __name__ == "__main__":
    p_cr = euler_critical_load(e_pa=200e9, i_m4=8.33e-6, l_eff_m=2.0)
    print(f"Çelik kolon kritik burkulma yükü: {p_cr / 1e3:.1f} kN")
    print(f"Carnot üst verim sınırı (300 K / 900 K): {carnot_efficiency(300, 900):.1%}")
```

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Statik, Dinamik ve Mukavemet (%30)** | — | Denge, gerilme analizi, yorulma ve burkulma. |
| **Termodinamik ve Isı Transferi (%25)** | — | Çevrim analizi, ısı değiştiriciler ve verimlilik. |
| **Akışkanlar Mekaniği (%20)** | — | Basınç kayıpları, pompa/türbin seçimi ve akış rejimleri. |
| **Tasarım, Malzeme ve İmalat (%25)** | — | GD&T, makine elemanları, DfMA ve emniyet standartları. |

---

## 5. Kanonik Ders Kitapları

- **R. C. Hibbeler** — *Engineering Mechanics & Mechanics of Materials*: Statik, dinamik ve mukavemetin standart ders kaynağı.
- **Yunus A. Çengel & Michael A. Boles** — *Thermodynamics: An Engineering Approach*: Termodinamik ve enerji çevrimleri.
- **Frank M. White** — *Fluid Mechanics*: Akışkanlar mekaniği ve boyutsuz analiz.
- **Richard G. Budynas & J. Keith Nisbett** — *Shigley's Mechanical Engineering Design*: Makine elemanları ve yorulma tasarımı.

---

## 6. Uygulama: PI Hız Kontrolü

Birinci mertebe G=Kdc/(τs+1) için Ti=τ seçilirse ideal kutup-sıfır götürmesi kapalı çevrimi birinci mertebeye indirger:

$$K_p=\frac{\tau}{K_{dc}\tau_{cl}},\qquad K_i=K_p/\tau$$

Kdc=18,52, τ=0,0741 s ve τcl=0,02 s için Kp=0,20, Ki=2,70. 100 rad/s referansta ilk istek 20 V'tur; ±12 V sürücü doyar.

```python
Kdc, tau, Ts = 18.5185185185, 0.0740740741, 0.001
Kp, Ki, w, integ = 0.20, 2.70, 0.0, 0.0
for k in range(300):
    e = 100-w
    raw = Kp*e+Ki*integ
    u = max(-12,min(12,raw))
    if u == raw: integ += e*Ts  # basit integral sarma önlemi
    w += Ts*(Kdc*u-w)/tau
print(round(w,1))  # 99.7
```

**Gerçekleme kontrolü:** çevrim zamanlayıcı kesmesinde sabit periyotta çalışır; türev ölçüm gürültüsünü büyüttüğü için süzülür; kodlayıcı kopması, aşırı akım ve haberleşme zaman aşımında güvenli duruş gerekir.

**Görev:** sarma önlemini kaldırıp doyum sonrası yanıtı karşılaştırın. Aynı deneyi yük torku ile yapın ve yerleşme süresi/RMSE raporlayın.

**Kaynak:** Åström & Hägglund, *Advanced PID Control*; Franklin, Powell & Emami-Naeini, *Feedback Control of Dynamic Systems*.

---

## 7. Çözümlü Laboratuvar: Kodlayıcıdan Hız Kestirimi

Dört kat sayımla 4096 sayım/devir üreten bir kodlayıcıdan $\Delta t=0{,}02$ s içinde 512 sayım okunuyor. Devir sayısı $512/4096=0{,}125$ olduğundan:

$$n=\frac{0{,}125}{0{,}02}\times60=375\ \text{dev/dk},\qquad
\omega=375\frac{2\pi}{60}=39{,}27\ \text{rad/s}$$

```python
import math
counts_per_rev, delta_counts, dt = 4096, 512, 0.02
revolutions = delta_counts / counts_per_rev
rpm = revolutions / dt * 60
angular_speed = rpm * 2 * math.pi / 60
print(f"Hız: {rpm:.1f} dev/dk | {angular_speed:.2f} rad/s")
```

**Beklenen çıktı:** `Hız: 375.0 dev/dk | 39.27 rad/s`.

Sabit pencere yönteminde tek sayım belirsizliği bu örnekte $1/4096/0{,}02\times60=0{,}732$ dev/dk'dır. Düşük hızda sayım azalır ve bağıl nicemleme hatası büyür; pencereyi uzatmak çözünürlüğü artırırken kontrol gecikmesini de artırır. Yüksek hızda ise sayaç taşması ve kaçırılan kesmeler kontrol edilmelidir.

**Uygulama görevi:** 10, 20 ve 50 ms pencereler için hız gürültüsü ile kontrol gecikmesini karşılaştırın. Yön bilgisini iki kanal işaretinden ekleyin; sayaç sıfırlanması yerine işaretli fark kullanın. PI çevriminin gerçek periyodunu zaman damgasıyla ölçün.

**Kaynak:** Bolton, *Mechatronics*, konum ve hız algılayıcıları; Åström ve Wittenmark, *Computer-Controlled Systems*, örnekleme ve nicemleme.
