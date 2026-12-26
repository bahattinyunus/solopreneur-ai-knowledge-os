# Devre Teorisi I ve II

Bu iki dönemlik çekirdek ders serisi, doğrusal ve zamanla değişmeyen (LTI) elektrik devrelerinin DC doğru akım analizinden başlayarak geçici (transient) rejimlerine, sinüzoidal kararlı durum (AC/fazör) analizine, Laplace dönüşümüne, iki kapılı devre ağlarına ve üç fazlı güç sistemlerine kadar tam kuramsal ve uygulamalı temelini sunar.

## 1. Dersin Amacı, Önkoşullar ve Öğrenme Çıktıları

**Dersin Amacı:** Öğrencilerin Kirchhoff yasalarını, düğüm gerilimleri ve çevre akımları yöntemlerini, Thévenin–Norton eşdeğerlerini, birinci/ikinci derece RC–RL–RLC geçiş tepkilerini, fazör/empedans analizini, AC güç (aktif/reaktif/görünür) ve üç fazlı dengeli/dengesiz sistemleri, manyetik kuplajlı devreleri ve Laplace bölgesi transfer fonksiyonlarını eksiksiz çözmelerini sağlamaktır.

**Önkoşullar:** Fizik II (Elektrik ve Manyetizma), Diferansiyel Denklemler, Kalkülüs I–II.

**Öğrenme Çıktıları:**
1. Düğüm ve çevre analizi, süperpozisyon, kaynak dönüşümü ve Thévenin/Norton teoremleriyle karmaşık DC/AC devreleri çözer.
2. İdeal işlemsel kuvvetlendirici (Op-Amp) devrelerini (eviren, evirmeyen, toplayıcı, integral/türev alıcı) analiz eder.
3. 1. ve 2. derece devrelerde doğal ve zorlanmış tepkileri (aşırı/kritik/eksik sönümlü) zaman bölgesinde hesaplar.
4. Sinüzoidal kararlı durumda fazör diyagramları, kompleks güç ($S = P + jQ$), maksimum güç aktarımı ve güç faktörü düzeltmesini uygular.
5. Laplace dönüşümü ile başlangıç koşullu devreleri çözer; Bode/rezonans analizi ve iki kapılı ($Z, Y, H, ABCD$) parametre dönüşümlerini yürütür.

## 2. 14 Haftalık Bütünleşik Müfredat Planı (Devre Teorisi I & II)

| Hafta | Bölüm | Konu Başlığı | Kuramsal İçerik ve Anahtar Kavramlar |
| :---: | :---: | :--- | :--- |
| 1 | I | Temel Devre Kavramları | Yük, akım, gerilim, güç işareti, Ohm ve Kirchhoff yasaları |
| 2 | I | Sistematik Analiz Yöntemleri | Düğüm gerilimleri, çevre akımları, süper düğüm/süper çevre |
| 3 | I | Devre Teoremleri ve Op-Amp | Süperpozisyon, Thévenin/Norton, maksimum güç, ideal Op-Amp |
| 4 | I | Kapasitör ve İndüktör | Depolanan enerji, süreklilik koşulları, seri/paralel eşdeğer |
| 5 | I | 1. Derece RC ve RL Devreler | Zaman sabiti ($\tau$), doğal ve basamak yanıtı |
| 6 | I | 2. Derece RLC Devreler | Karakteristik kökler, $\alpha$, $\omega_0$, aşırı/kritik/eksik sönüm |
| 7 | II | Sinüzoidler ve Fazörler | RMS değer, kompleks empedans/admitans, fazör diyagramları |
| 8 | — | Ara Sınav Değerlendirmesi | DC teoremleri, geçici rejim analizi ve AC fazör yöntemleri |
| 9 | II | AC Güç Analizi | Anlık/ortalama güç, kompleks güç ($S=P+jQ$), PF düzeltme |
| 10 | II | Üç Fazlı Devreler | Y–Y, Y–$\Delta$, $\Delta$–$\Delta$ bağlantıları, hat/faz ilişkileri |
| 11 | II | Manyetik Kuplaj ve Transformatör | Ortak endüktans ($M$), nokta kuralı, ideal transformatör |
| 12 | II | Frekans Yanıtı ve Rezonans | Seri/paralel rezonans, kalite faktörü ($Q$), bant genişliği, filtreler |
| 13 | II | Laplace ile Devre Analizi | s-bölgesi eşdeğerleri, başlangıç koşulları, transfer fonksiyonu |
| 14 | II | İki Kapılı Ağlar ve Fourier | $Z, Y, H, ABCD$ parametreleri, simetrik/karşılıklı ağlar, Fourier özeti |

## 3. Çekirdek Kuram, Matematiksel Modeller ve Diyagramlar

### 3.1 Kirchhoff Yasaları ve Thévenin Eşdeğeri

$$\sum_{k=1}^{n} i_k = 0 \quad (\text{KCL}), \qquad \sum_{m=1}^{p} v_m = 0 \quad (\text{KVL})$$

AC sinüzoidal kararlı durumda karmaşık empedanslar ve maksimum güç aktarımı koşulu:

$$Z_R = R, \qquad Z_L = j\omega L, \qquad Z_C = \frac{1}{j\omega C}, \qquad Z_L^{\text{opt}} = Z_{\text{Th}}^*$$

### 3.2 Kompleks Güç ve Güç Üçgeni

$$S = \mathbf{V}_{\text{rms}}\,\mathbf{I}_{\text{rms}}^* = P + jQ = |S|\angle\theta, \qquad P = |S|\cos\theta, \qquad Q = |S|\sin\theta$$

```text
           /|
     |S|  / |  Q (Reaktif, VAr)
         /  |
        /θ__|
     P (Aktif, W)
```

### 3.3 Laplace s-Bölgesi Eleman Modelleri

```mermaid
flowchart LR
    T["Zaman Bölgesi (L, C)"] --> L["Indüktör: sL seri (-Li0)"]
    T --> C["Kapasitör: 1/(sC) seri (+v0/s)"]
    L --> K["Cebirsel KVL/KCL Çözümü"]
    C --> K
    K --> INV["Ters Laplace -> y(t)"]
```

## 4. Çözümlü Mühendislik Problemi ve Uygulama

### 4.1 Çözümlü Problem: Güç Faktörü Düzeltme (AC)

**Soru:** $230\,\text{V}_{\text{rms}}$, $50\,\text{Hz}$ tek fazlı şebekeye bağlı bir endüktif yük $P = 4\,\text{kW}$ aktif güç çekmekte ve güç faktörü $\cos\theta_1 = 0.70$ (gecikmeli) değerindedir. Güç faktörünü $\cos\theta_2 = 0.95$ (gecikmeli) seviyesine çıkarmak için yüke paralel bağlanacak kondansatör değerini ($C$) hesaplayınız.

**Çözüm:**
1. Başlangıç açısı: $\theta_1 = \arccos(0.70) \approx 45.57^\circ \implies Q_1 = P\tan\theta_1 = 4000 \times 1.0202 \approx 4081\,\text{VAr}$.
2. Hedef açı: $\theta_2 = \arccos(0.95) \approx 18.19^\circ \implies Q_2 = P\tan\theta_2 = 4000 \times 0.3287 \approx 1315\,\text{VAr}$.
3. Kondansatörün sağlaması gereken reaktif güç:
   $$Q_C = Q_1 - Q_2 = 4081 - 1315 = 2766\,\text{VAr}$$
4. $\omega = 2\pi(50) = 100\pi\,\text{rad/sn}$ için kapasitans:
   $$C = \frac{Q_C}{\omega V_{\text{rms}}^2} = \frac{2766}{100\pi \times 230^2} \approx 166.4\,\mu\text{F}$$

### 4.2 Doğrulanmış Kısa Python Örneği: Seri RLC Empedans ve Rezonans

```python
import cmath, math

def rlc_impedance(R, L, C, freq_hz):
    w = 2 * math.pi * freq_hz
    return R + 1j * (w * L - 1.0 / (w * C))

R, L, C = 10.0, 25e-3, 10e-6
f0 = 1.0 / (2 * math.pi * math.sqrt(L * C))
Q = (1.0 / R) * math.sqrt(L / C)
Z0 = rlc_impedance(R, L, C, f0)
print(f"f0={f0:.2f} Hz, Q={Q:.2f}, Z(f0)={Z0:.2f} ohm")
```

### 4.3 Laboratuvar Senaryosu: RLC Geçici ve Frekans Yanıtı

Öğrenciler breadboard üzerinde seri RLC devresi kurup osiloskopla kare dalga uyarımı altında eksik, kritik ve aşırı sönümlü tepkileri kaydeder. Ardından frekans taramasıyla rezonans tepe frekansı ($f_0$), yarım güç frekansları ($f_1, f_2$) ve bant genişliğini ($BW = f_0 / Q$) ölçüp LTspice simülasyonuyla karşılaştırır.

## 5. Temel Ders Kitapları ve Akademik Kaynakça

- Alexander, C. K., & Sadiku, M. N. O. (2021). *Fundamentals of Electric Circuits* (7. Baskı). McGraw-Hill.
- Nilsson, J. W., & Riedel, S. A. (2022). *Electric Circuits* (12. Baskı). Pearson.
- Hayt, W. H., Kemmerly, J. E., & Durbin, S. M. (2018). *Engineering Circuit Analysis* (9. Baskı). McGraw-Hill.
- Irwin, J. D., & Nelms, R. M. (2020). *Basic Engineering Circuit Analysis* (12. Baskı). Wiley.

## 6. Öz-Değerlendirme ve Sınav Hazırlık Soruları

1. Bağımlı kaynak içeren doğrusal bir devrede Thévenin eşdeğer empedansını ($Z_{\text{Th}}$) bulurken neden yalnızca bağımsız kaynakları sıfırlamak yetersiz kalır? Test kaynağı yöntemi nasıl uygulanır?
2. Seri RLC devresinde kritik sönüm ($\alpha = \omega_0$) ile paralel RLC devresinde kritik sönüm koşullarını $R, L, C$ cinsinden karşılaştırınız.
3. Dengeli üç fazlı yıldız (Y) bağlantılı sistemde hat gerilimi ile faz gerilimi arasındaki $\sqrt{3}$ genlik ve $30^\circ$ faz ilişkisini fazör diyagramıyla ispatlayınız.
4. Seri rezonans devresinde kalite faktörü ($Q$) arttıkça rezonans anında bobin ve kondansatör üzerindeki gerilimler nasıl davranır?
5. Bir iki kapılı ağın karşılıklı (reciprocal) olması durumunda $Z$, $Y$ ve $ABCD$ parametre matrislerinin sağladığı özdeşlikler nelerdir?
