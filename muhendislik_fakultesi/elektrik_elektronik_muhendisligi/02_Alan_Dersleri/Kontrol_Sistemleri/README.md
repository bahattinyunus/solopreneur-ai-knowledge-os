# Kontrol Sistemleri

Bu ders, dinamik fiziksel sistemlerin matematiksel modellenmesini, açık/kapalı çevrim geribildirim davranışlarını, kararlılık ölçütlerini, zaman ve frekans bölgesinde analizini ve klasik/modern kontrolcü tasarım yöntemlerini kapsar.

## 1. Dersin Amacı, Önkoşullar ve Öğrenme Çıktıları

**Dersin Amacı:** Öğrencilerin elektriksel, mekanik ve elektromekanik sistemleri transfer fonksiyonu ve durum uzayı biçiminde modellemelerini; Routh-Hurwitz, kök yer eğrisi (root locus), Bode ve Nyquist yöntemleriyle kararlılık ile performans analizleri yapmalarını; PID ile faz ilerletici/geriletici (lead-lag) kompanzatör tasarlamalarını sağlamaktır.

**Önkoşullar:** Diferansiyel Denklemler, Doğrusal Cebir, Sinyaller ve Sistemler, Devre Teorisi I–II.

**Öğrenme Çıktıları:**
1. Doğrusal zamanla değişmeyen (LTI) fiziksel sistemlerin diferansiyel denklemlerini, blok diyagramlarını ve sinyal akış çizgilerini (Mason formülü) transfer fonksiyonuna dönüştürür.
2. Birinci ve ikinci dereceden sistemlerin geçici rejim performans ölçütlerini (yükselme zamanı, aşım, yerleşme zamanı) kutup konumlarıyla ilişkilendirir.
3. Sistem tipi ($N$), statik hata sabitleri ($K_p, K_v, K_a$) ve kalıcı durum hatasını ($e_{ss}$) hesaplar.
4. Routh-Hurwitz ölçütü, Kök Yer Eğrisi, Bode ve Nyquist kararlılık kriterlerini uygulayarak kazanç ve faz paylarını belirler.
5. PID ayarlama ve frekans bölgesi kompanzatör tasarımı ile kapalı çevrim performans gereksinimlerini sağlar.

## 2. 14 Haftalık Müfredat Planı

| Hafta | Konu Başlığı | Kuramsal İçerik ve Anahtar Kavramlar |
| :---: | :--- | :--- |
| 1 | Kontrol Sistemlerine Giriş | Açık/kapalı çevrim, bozucu bastırma, duyarlılık fonksiyonu |
| 2 | Fiziksel Sistem Modelleme | RLC, kütle-yay-damper, DC motor, doğrusallaştırma |
| 3 | Blok Diyagramları ve Mason Kuralı | İndirgeme kuralları, sinyal akış çizgeleri, Laplace transfer fonksiyonu |
| 4 | Zaman Bölgesi Yanıtı | 1. ve 2. derece sistemler, $\zeta$, $\omega_n$, %OS, $t_s, t_r, t_p$ |
| 5 | Kararlılık ve Routh-Hurwitz | BIBO kararlılık, s-düzlemi bölgeleri, özel durumlar (sıfır sütun/satır) |
| 6 | Kalıcı Durum Hatası | Son değer teoremi, sistem tipi (0, 1, 2), $K_p, K_v, K_a$ |
| 7 | Kök Yer Eğrisi (Root Locus) | Açı/genlik koşulları, asimptotlar, ayrılma/birleşme noktaları |
| 8 | Ara Sınav Değerlendirmesi | Modelleme, geçici/kalıcı durum analizi, Routh-Hurwitz |
| 9 | Kök Yer Eğrisi ile Tasarım | P, PI, PD, PID ve Lead/Lag kompanzatör tasarımları |
| 10 | Frekans Yanıtı ve Bode Diyagramları | Asimptotik genlik/faz çizimleri, bant genişliği, rezonans tepesi |
| 11 | Nyquist Kararlılık Ölçütü | Argüman ilkesi, $N = Z - P$, kazanç payı (GM), faz payı (PM) |
| 12 | Frekans Bölgesinde Tasarım | Lead/Lag kompanzasyon, PID ayarlama (Ziegler-Nichols) |
| 13 | Durum Uzayı Modelleme | $\dot{x}=Ax+Bu$, geçiş matrisi $e^{At}$, kontrol edilebilirlik ve gözlemlenebilirlik |
| 14 | Dijital Kontrol Girişi | Örnekleme, z-düzlemi kararlılık çemberi, ayrık PID uygulaması |

## 3. Çekirdek Kuram, Matematiksel Modeller ve Diyagramlar

### 3.1 Kapalı Çevrim Transfer Fonksiyonu ve İkinci Derece Standart Form

Birim geribildirimli kapalı çevrim sisteminde ileri yol transfer fonksiyonu $G(s)$ ve kontrolcü $C(s)$ olmak üzere:

$$T(s) = \frac{Y(s)}{R(s)} = \frac{C(s)G(s)}{1 + C(s)G(s)}, \qquad S(s) = \frac{1}{1 + C(s)G(s)}$$

Standart ikinci derece sönümlü ($0 < \zeta < 1$) karakteristik denklem ve zaman bölgesi metrikleri:

$$G_{\text{cl}}(s) = \frac{\omega_n^2}{s^2 + 2\zeta\omega_n s + \omega_n^2}$$

$$\%OS = 100\,e^{-\frac{\zeta\pi}{\sqrt{1-\zeta^2}}}, \qquad t_s\,(2\%) \approx \frac{4}{\zeta\omega_n}, \qquad t_p = \frac{\pi}{\omega_n\sqrt{1-\zeta^2}}$$

### 3.2 PID Kontrolcü Biçimi

$$u(t) = K_p e(t) + K_i \int_0^t e(\tau)\,d\tau + K_d \frac{de(t)}{dt} \iff C(s) = K_p + \frac{K_i}{s} + K_d s$$

### 3.3 Geribildirimli Kontrol Döngüsü

```mermaid
flowchart LR
    R["Referans r(t)"] --> SUM["(+) / (-)"]
    SUM -- "Hata e(t)" --> C["Kontrolcü C(s)"]
    C -- "u(t)" --> P["Sistem G(s)"]
    D["Bozucu d(t)"] --> P
    P -- "Çıkış y(t)" --> OUT["Çıkış"]
    P -. "Sensör H(s)" .-> SUM
```

### 3.4 S-Düzlemi Kutup Bölgeleri

```text
          Im(s)
            ^
  Kararlı   |   Kararsız
   x  (p<0) |   (p>0)  x
 -----------+-----------> Re(s)
   x        |          x
```

Tüm kapalı çevrim kutupları açık sol yarı düzlemde ($\text{Re}(s_i) < 0$) yer almalıdır.

## 4. Çözümlü Mühendislik Problemi ve Uygulama

### 4.1 Çözümlü Problem: Routh-Hurwitz Kararlılık Aralığı ve Aşım Tasarımı

**Soru:** Birim geribildirimli bir sistemin açık çevrim transfer fonksiyonu $G(s) = \frac{K}{s(s+2)(s+5)}$'tir. Kapalı çevrim sistemin kararlı olacağı $K$ aralığını ve marjinal kararlılıktaki salınım frekansını bulunuz.

**Çözüm:**
1. Karakteristik denklem:
   $$1 + G(s) = 0 \implies s^3 + 7s^2 + 10s + K = 0$$
2. Routh tablosu:
   - $s^3$: $1 \quad 10$
   - $s^2$: $7 \quad K$
   - $s^1$: $\frac{70 - K}{7} \quad 0$
   - $s^0$: $K$
3. Kararlılık için ilk sütunun tüm elemanları pozitif olmalıdır: $K > 0$ ve $70 - K > 0 \implies 0 < K < 70$.
4. Marjinal kararlılıkta ($K = 70$) yardımcı polinom ($s^2$ satırı):
   $$7s^2 + 70 = 0 \implies s^2 = -10 \implies \omega_{\text{osc}} = \sqrt{10} \approx 3.16\,\text{rad/sn}$$

### 4.2 Doğrulanmış Kısa Python Örneği: Ayrık PID Kontrolcü

```python
class PID:
    def __init__(self, kp, ki, kd, dt, out_min=-10.0, out_max=10.0):
        self.kp, self.ki, self.kd, self.dt = kp, ki, kd, dt
        self.out_min, self.out_max = out_min, out_max
        self.integral = 0.0
        self.prev_err = 0.0

    def step(self, ref, meas):
        err = ref - meas
        deriv = (err - self.prev_err) / self.dt
        candidate = self.integral + err * self.dt
        u_raw = self.kp * err + self.ki * candidate + self.kd * deriv
        u = max(self.out_min, min(self.out_max, u_raw))
        if u == u_raw:
            self.integral = candidate
        self.prev_err = err
        return u
```

Bu kodda aktüatör doyuma ulaştığında integral birikiminin durdurulması (*anti-windup* koşullu entegrasyonu) sağlanmıştır.

### 4.3 Laboratuvar Senaryosu: DC Motor Hız ve Konum Kontrolü

Öğrenciler bir DC motorun endüvi direnci, endüktansı ve rotor eylemsizliğini ölçüp transfer fonksiyonunu çıkarır. MATLAB/Simulink veya Python Control ile önce açık çevrim basamak yanıtı incelenir, ardından $\%OS < 10\%$ ve $t_s < 0.8\,\text{s}$ gereksinimleri için PID/Lead kompanzatör tasarlanıp bozucu yük altında test edilir.

## 5. Temel Ders Kitapları ve Akademik Kaynakça

- Ogata, K. (2010). *Modern Control Engineering* (5. Baskı). Pearson.
- Nise, N. S. (2019). *Control Systems Engineering* (8. Baskı). Wiley.
- Dorf, R. C., & Bishop, R. H. (2021). *Modern Control Systems* (14. Baskı). Pearson.
- Franklin, G. F., Powell, J. D., & Emami-Naeini, A. (2019). *Feedback Control of Dynamic Systems* (8. Baskı). Pearson.

## 6. Öz-Değerlendirme ve Sınav Hazırlık Soruları

1. Açık çevrim kararlı bir sisteme integral (I) terimi eklendiğinde kalıcı durum hatası ve bağıl kararlılık (faz payı) nasıl etkilenir?
2. Birim geribildirimli Tip-1 sistemin birim rampa ($r(t) = t\,u(t)$) girişine verdiği kalıcı durum hatasını $K_v$ cinsinden türetiniz.
3. Kök yer eğrisinde gerçel eksen üzerindeki noktaların yer eğrisine ait olma koşulunu ve asimptot açılarını yazınız.
4. Minimum fazlı olmayan (sağ yarı düzlemde sıfır içeren) sistemlerde Nyquist ve Bode tasarımında neden özel dikkat gerekir?
5. Bir durum uzayı modelinde $(A, B)$ çifti kontrol edilebilir olduğunda kutup yerleştirme (Ackermann formülü) ile istenen tüm kapalı çevrim kutupları nereye taşınabilir?
