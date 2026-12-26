# Elektronik Devreleri I ve II

Bu iki dönemlik çekirdek ders serisi, yarıiletken fiziğinin devre düzeyindeki sonuçlarından başlayarak diyot, BJT ve MOSFET elemanlarının DC öngerilimli (bias) ve küçük sinyal (AC) modellerini, çok katlı ve fark kuvvetlendiricileri, geribildirim topolojilerini, frekans yanıtını, aktif filtreleri ve osilatörleri kapsar.

## 1. Dersin Amacı, Önkoşullar ve Öğrenme Çıktıları

**Dersin Amacı:** Öğrencilerin doğrusal olmayan yarıiletken elemanları çalışma noktası (Q-point) etrafında doğrusallaştırarak yüksek performanslı analog kuvvetlendirici katları tasarlamalarını, Miller etkisi ve kutup analiziyle bant genişliğini öngörmelerini, negatif geribildirim ile kazanç kararlılığı/giriş-çıkış empedanslarını iyileştirmelerini ve güç kuvvetlendiricileri ile osilatör devrelerini analiz etmelerini sağlamaktır.

**Önkoşullar:** Devre Teorisi I–II, temel yarıiletken fiziği.

**Öğrenme Çıktıları:**
1. PN eklem diyodu, Zener, Schottky ve kırpıcı/kenetleyici/doğrultucu devrelerini analiz eder.
2. BJT ve MOSFET transistörlerde DC çalışma noktası kararlılığını sağlar; hibrit-$\pi$ ve $T$ küçük sinyal modelleriyle $A_v, R_{\text{in}}, R_{\text{out}}$ hesaplar.
3. Çok katlı kuvvetlendiriciler, akım aynaları ve fark (differential) kuvvetlendiricilerin CMRR değerlerini belirler.
4. Düşük ve yüksek frekans kutuplarını (bağlama/bypass kondansatörleri ve Miller kapasitansı) hesaplar.
5. Dört temel geribildirim topolojisini, kararlılık kriterlerini, Sınıf A/B/AB güç kuvvetlendiricilerini ve osilatörleri (Barkhausen) tasarlar.

## 2. 14 Haftalık Bütünleşik Müfredat Planı (Elektronik Devreleri I & II)

| Hafta | Bölüm | Konu Başlığı | Kuramsal İçerik ve Anahtar Kavramlar |
| :---: | :---: | :--- | :--- |
| 1 | I | Yarıiletkenler ve Diyot Modelleri | p-n eklemi, Shockley denklemi, ideal/parçalı doğrusal model |
| 2 | I | Diyot Uygulamaları | Doğrultucular, kırpıcı, kenetleyici, Zener gerilim regülasyonu |
| 3 | I | MOSFET Çalışma Bölgeleri | Kesim/triod/doyum, $I_D$–$V_{DS}$, kanal boyu modülasyonu ($\lambda$) |
| 4 | I | BJT Fiziği ve Karakteristikleri | Aktif/doyum/kesim, Early etkisi ($V_A$), DC öngerilimleme |
| 5 | I | Küçük Sinyal Analizi (DC+AC) | Transkondüktans ($g_m$), $r_\pi$, $r_o$, CS/CE/CG/CB/CD/CC katları |
| 6 | I | Çok Katlı Kuvvetlendiriciler | Kaskod, Darlington, doğrudan bağlı katlar |
| 7 | II | Fark Kuvvetlendiriciler ve Akım Aynası | BJT/MOS diff-amp, $A_d, A_{cm}$, CMRR, aktif yük |
| 8 | — | Ara Sınav Değerlendirmesi | Diyot, BJT/MOSFET DC ve küçük sinyal kuvvetlendirici tasarımı |
| 9 | II | Frekans Yanıtı | Kısa devre/açık devre zaman sabitleri, Miller teoremi, $f_L, f_H, f_T$ |
| 10 | II | Negatif Geribildirim Topolojileri | Seri-şönt, şönt-şönt, seri-seri, şönt-seri; kazanç duyarsızlığı |
| 11 | II | Geribildirim Kararlılığı | Kutup yarılması, faz payı, dominant kutup kompanzasyonu |
| 12 | II | Op-Amp İç Mimarisi ve Aktif Filtreler | Slew rate, GBW, Sallen-Key, Butterworth/Chebyshev filtreler |
| 13 | II | Çıkış Katları ve Güç Kuvvetlendiricileri | Sınıf A, B, AB (crossover distorsiyonu), verim sınırları |
| 14 | II | Osilatörler ve Zamanlayıcılar | Barkhausen ölçütü, Wien köprüsü, faz kaymalı, LC (Colpitts/Hartley) |

## 3. Çekirdek Kuram, Matematiksel Modeller ve Diyagramlar

### 3.1 Temel Yarıiletken ve Küçük Sinyal Denklemleri

Diyot (Shockley) denklemi, MOSFET doyum akımı ve BJT transkondüktansı:

$$I_D = I_S\left(e^{\frac{V_D}{n V_T}} - 1\right), \qquad I_{D,\text{MOS}} = \frac{1}{2}\mu_n C_{ox}\frac{W}{L}(V_{GS} - V_{th})^2(1 + \lambda V_{DS}), \qquad g_{m,\text{BJT}} = \frac{I_C}{V_T}$$

Miller teoremi (giriş ve çıkış düğümleri arasında $C_f$ kapasitansı, gerilim kazancı $A_v < 0$):

$$C_{M,\text{in}} = C_f(1 - A_v), \qquad C_{M,\text{out}} = C_f\left(1 - \frac{1}{A_v}\right)$$

### 3.2 Barkhausen Osilasyon Ölçütü

Çevrim kazancı $L(j\omega) = A(j\omega)\beta(j\omega)$ olmak üzere sürekli sinüzoidal osilasyon için:

$$|A(j\omega_0)\beta(j\omega_0)| = 1 \qquad \text{ve} \qquad \angle A(j\omega_0)\beta(j\omega_0) = 0^\circ \text{ (veya } 360^\circ n\text{)}$$

### 3.3 Ortak Emiterli (CE) BJT Kuvvetlendirici Mimarisi

```text
          +Vcc
           |
     +-----+-----+
     |           |
    [R1]        [Rc]----||-----> Vout
     |           |      Co
Vin--||--+---B  |C
     Ci  |   |\ |
        [R2] | \|E
         |      +----+
         |      |    |
         |     [Re] === Ce (bypass)
         |      |    |
        GND    GND  GND
```

### 3.4 Fark Kuvvetlendirici – Aktif Yük Blok Akışı

```mermaid
flowchart LR
    IN["Fark Girişi (v1 - v2)"] --> DIFF["Fark Katı (MOS/BJT)"]
    DIFF --> MIR["Akım Aynası Aktif Yük"]
    MIR --> GAIN["Kazanç Katı"]
    GAIN --> BUF["Sınıf AB Çıkış Katı"]
    BUF --> OUT["Yük Çıkışı"]
```

## 4. Çözümlü Mühendislik Problemi ve Uygulama

### 4.1 Çözümlü Problem: Ortak Kaynaklı (CS) MOSFET Kazancı ve Miller Etkisi

**Soru:** Bir NMOS ortak kaynaklı kuvvetlendiricinin çalışma noktasında $g_m = 4\,\text{mA/V}$, $r_o = 50\,\text{k}\Omega$, yük/drain direnci $R_D = 10\,\text{k}\Omega$ ve sinyal kaynağı direnci $R_{\text{sig}} = 5\,\text{k}\Omega$'dur. Parazitik kapasitanslar $C_{gs} = 2\,\text{pF}$ ve $C_{gd} = 0.5\,\text{pF}$ olduğuna göre orta bant kazancını ve Miller yaklaşımıyla üst 3 dB kesim frekansını ($f_H$) bulunuz.

**Çözüm:**
1. Orta bant gerilim kazancı:
   $$A_v = -g_m(R_D \parallel r_o) = -4\,\text{mS} \times (10\,\text{k}\Omega \parallel 50\,\text{k}\Omega) = -4\,\text{mS} \times 8.33\,\text{k}\Omega \approx -33.33\,\text{V/V}$$
2. Miller giriş kapasitansı:
   $$C_M = C_{gd}(1 - A_v) = 0.5\,\text{pF} \times (1 + 33.33) \approx 17.17\,\text{pF}$$
3. Toplam giriş kapasitansı: $C_{\text{in}} = C_{gs} + C_M = 2 + 17.17 = 19.17\,\text{pF}$.
4. Üst kesim frekansı:
   $$f_H \approx \frac{1}{2\pi R_{\text{sig}} C_{\text{in}}} = \frac{1}{2\pi (5 \times 10^3)(19.17 \times 10^{-12})} \approx 1.66\,\text{MHz}$$

### 4.2 Doğrulanmış Kısa Python Örneği: Sallen-Key 2. Derece Alçak Geçiren Filtre

```python
import math

def sallen_key_lp(R, C, K=1.586):
    """Eşit R, C ile 2. derece Butterworth (K = 3 - sqrt(2)) hesabı."""
    fc = 1.0 / (2.0 * math.pi * R * C)
    Q = 1.0 / (3.0 - K)
    return fc, Q

fc, Q = sallen_key_lp(10e3, 10e-9)
print(f"fc={fc:.2f} Hz, Q={Q:.3f}")
```

### 4.3 Laboratuvar Senaryosu: İki Katlı Kuvvetlendirici Tasarımı ve LTspice Doğrulama

Öğrenciler $100\,\text{Hz}$–$100\,\text{kHz}$ bandında en az $40\,\text{dB}$ kazançlı, $V_{cc} = 12\,\text{V}$ tek kaynaklı bir CE+CC (veya CS+CD) kuvvetlendirici tasarlar; DC çalışma noktası, AC Bode grafiği ve osiloskop üzerinde THD/kırpılma sınırını ölçer.

## 5. Temel Ders Kitapları ve Akademik Kaynakça

- Sedra, A. S., Smith, K. C., Carusone, T. C., & Gaudet, V. (2020). *Microelectronic Circuits* (8. Baskı). Oxford University Press.
- Razavi, B. (2021). *Fundamentals of Microelectronics* (3. Baskı). Wiley.
- Boylestad, R. L., & Nashelsky, L. (2013). *Electronic Devices and Circuit Theory* (11. Baskı). Pearson.
- Jaeger, R. C., & Blalock, T. N. (2015). *Microelectronic Circuit Design* (5. Baskı). McGraw-Hill.

## 6. Öz-Değerlendirme ve Sınav Hazırlık Soruları

1. Ortak kaynaklı (CS) veya ortak emiterli (CE) bir kuvvetlendiricinin bant genişliğini neden kaskod (cascode) yapı kullanarak belirgin biçimde artırabiliriz?
2. Negatif geribildirimde gerilim kazancındaki bağıl değişimin $(1 + A\beta)$ faktörü kadar azaldığını türeterek gösteriniz.
3. Fark kuvvetlendiricilerde yüksek ortak mod bastırma oranı (CMRR) elde etmek için kuyruk akım kaynağının çıkış direnci ($R_{SS}$) neden çok büyük olmalıdır?
4. Sınıf B push-pull güç kuvvetlendiricisinin ideal maksimum veriminin neden $\%78.5$ olduğunu gösteriniz ve Sınıf AB öngerilimlemesinin çapraz geçiş (crossover) bozulmasını nasıl giderdiğini açıklayınız.
5. Wien köprülü bir osilatörde başlangıçta çevrim kazancı $|A\beta| = 1.05$ olarak tasarlanıp ardından neden genlik sınırlama mekanizması eklenir?
