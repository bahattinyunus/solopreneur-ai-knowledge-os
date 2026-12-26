# Güç Elektroniği

Bu ders, yarıiletken güç anahtarları (diyot, MOSFET, IGBT, tristör) kullanılarak elektrik enerjisinin yüksek verimlilikle AC–DC, DC–DC, DC–AC ve AC–AC biçimlerinde dönüştürülmesi, anahtarlamalı dönüştürücü topolojilerinin kararlı durum/geçici analizleri ve darbe genişlik modülasyonu (PWM) tekniklerini inceler.

## 1. Dersin Amacı, Önkoşullar ve Öğrenme Çıktıları

**Dersin Amacı:** Öğrencilerin ideal ve gerçek güç yarıiletken elemanlarının anahtarlama ve iletim kayıplarını modellemelerini, doğrultucuları, alçaltıcı/yükseltici (buck/boost/buck-boost) ve yalıtımlı DC–DC dönüştürücüleri, tek/üç fazlı eviricileri (inverter) tasarlamalarını ve sürücü/soğutma/harmonik filtre gereksinimlerini belirlemelerini sağlamaktır.

**Önkoşullar:** Devre Teorisi I–II, Elektronik Devreleri I–II, Sinyaller ve Sistemler.

**Öğrenme Çıktıları:**
1. Anahtarlamalı dönüştürücülerde bobin volt-saniye ve kondansatör amper-saniye dengesiyle gerilim kazancını ve dalgalanma (ripple) ifadelerini türetir.
2. Sürekli iletim modu (CCM) ile süreksiz iletim modu (DCM) sınırını hesaplar.
3. Diyotlu ve kontrollü (tristörlü) tek/üç fazlı doğrultucuların ortalama gerilim, güç faktörü ve toplam harmonik bozulma (THD) değerlerini çözer.
4. Sinüzoidal PWM (SPWM) ve Uzay Vektör PWM (SVPWM) ile tek/üç fazlı eviricileri analiz eder.
5. Güç yarıiletkenleri için iletim/anahtarlama kayıpları ve soğutucu ısıl direnç hesabını yapar.

## 2. 14 Haftalık Müfredat Planı

| Hafta | Konu Başlığı | Kuramsal İçerik ve Anahtar Kavramlar |
| :---: | :--- | :--- |
| 1 | Güç Elektroniğine Giriş | Verim, güç faktörü, harmonikler, THD, dönüşüm matrisi |
| 2 | Güç Yarıiletken Anahtarlar | Güç diyodu, BJT, MOSFET, IGBT, SiC/GaN, ters toparlanma ($t_{rr}$) |
| 3 | Diyotlu Doğrultucular (AC–DC) | Tek faz yarım/tam dalga, R ve RL yükler, büyük filtre kondansatörü |
| 4 | Üç Fazlı ve Kontrollü Doğrultucular | 6-darbeli köprü, tristör ateşleme açısı ($\alpha$), komütasyon endüktansı |
| 5 | DC–DC Buck Dönüştürücü | Volt-saniye/amper-saniye dengesi, $L$ ve $C$ tasarımı, dalgalanma |
| 6 | DC–DC Boost ve Buck-Boost | Yüksek kazanç sınırları, parazitik direnç etkisi, Cuk/SEPIC özeti |
| 7 | Süreksiz İletim Modu (DCM) | Kritik endüktans ($L_{\text{crit}}$), yük bağımlı dönüşüm oranı |
| 8 | Ara Sınav Değerlendirmesi | Doğrultucular, temel DC–DC dönüştürücüler ve harmonik analizi |
| 9 | Yalıtımlı DC–DC Dönüştürücüler | Flyback, Forward, Push-Pull, Yarım/Tam Köprü, transformatör doyumu |
| 10 | Tek Fazlı Eviriciler (DC–AC) | Kare dalga, H-köprü, bipolar/unipolar SPWM, modülasyon indeksi ($m_a, m_f$) |
| 11 | Üç Fazlı Eviriciler | 6-adımlı mod, SPWM, Uzay Vektör Modülasyonu (SVPWM), ölü zaman (dead-time) |
| 12 | AC–AC Dönüştürücüler | AC gerilim kıyıcılar, siklokonvertörler, matris dönüştürücü kavramı |
| 13 | Kayıplar, Snubber ve Isıl Tasarım | İletim/anahtarlama kayıpları, RCD snubber, $R_{\theta JA}$ ısıl devre |
| 14 | Kontrol, EMI ve Uygulamalar | Ortalama durum uzayı modeli, PID/akım modu kontrol, yenilenebilir/EV sürücüleri |

## 3. Çekirdek Kuram, Matematiksel Modeller ve Diyagramlar

### 3.1 Kararlı Durum Denge Yasaları ve Dönüştürücü Kazançları

Periyodik kararlı durumda bir bobinin bir anahtarlama periyodu ($T_s = 1/f_s$) boyunca ortalama gerilimi ve bir kondansatörün ortalama akımı sıfırdır:

$$\langle v_L \rangle = \frac{1}{T_s} \int_0^{T_s} v_L(t)\,dt = 0, \qquad \langle i_C \rangle = \frac{1}{T_s} \int_0^{T_s} i_C(t)\,dt = 0$$

Görev oranı $D \in (0, 1)$ için ideal CCM dönüştürücü kazançları:

$$M_{\text{Buck}} = \frac{V_o}{V_i} = D, \qquad M_{\text{Boost}} = \frac{V_o}{V_i} = \frac{1}{1 - D}, \qquad M_{\text{Buck-Boost}} = \frac{V_o}{V_i} = -\frac{D}{1 - D}$$

### 3.2 Toplam Harmonik Bozulma (THD) ve Güç Faktörü

$$\text{THD}_I = \frac{\sqrt{\sum_{n=2}^{\infty} I_{n,\text{rms}}^2}}{I_{1,\text{rms}}}, \qquad \text{PF} = \underbrace{\frac{I_{1,\text{rms}}}{I_{\text{rms}}}}_{\text{Bozulma Faktörü}} \cdot \underbrace{\cos\phi_1}_{\text{Yer Değiştirme}}$$

### 3.3 Buck Dönüştürücü Devre Topolojisi

```text
         S (MOSFET)
Vin+ ----/ o----+----[  L  ]----+----+----> Vout+
                |               |    |
               --- D (Serbest  ===  [R]
                ^   geçiş)      C    |
Vin- -----------+---------------+----+----> Vout-
```

### 3.4 Enerji Dönüşüm Kontrol Döngüsü

```mermaid
flowchart LR
    Vref["Referans Vref"] --> E["(+) / (-) Hata"]
    E --> C["Kompanzatör (PI/PID)"]
    C --> PWM["PWM Üreteci (D)"]
    PWM --> GD["Kapı Sürücüsü"]
    GD --> CONV["Güç Aşaması (Buck/Boost)"]
    CONV --> LOAD["Yük"]
    CONV -. "Geribildirim Vout" .-> E
```

## 4. Çözümlü Mühendislik Problemi ve Uygulama

### 4.1 Çözümlü Problem: Buck Dönüştürücü Tasarımı

**Soru:** $V_i = 48\,\text{V}$ girişten $V_o = 12\,\text{V}$, $I_o = 5\,\text{A}$ çıkış üreten bir CCM Buck dönüştürücü $f_s = 100\,\text{kHz}$ frekansta çalışmaktadır. Bobin akım dalgalanması tepeden tepeye $\Delta i_L \le \%20 \cdot I_o$ ve çıkış gerilim dalgalanması $\Delta v_o \le \%1 \cdot V_o$ olacak şekilde asgari $L$ ve $C$ değerlerini bulunuz.

**Çözüm:**
1. Görev oranı: $D = \frac{V_o}{V_i} = \frac{12}{48} = 0.25$.
2. İzin verilen bobin akım dalgalanması: $\Delta i_L = 0.20 \times 5 = 1\,\text{A}$.
3. Endüktans hesabı ($T_s = 10\,\mu\text{s}$):
   $$L = \frac{(V_i - V_o)\,D\,T_s}{\Delta i_L} = \frac{(48 - 12)(0.25)(10 \times 10^{-6})}{1} = 90\,\mu\text{H}$$
4. İzin verilen gerilim dalgalanması: $\Delta v_o = 0.01 \times 12 = 0.12\,\text{V}$.
5. Kapasitans hesabı:
   $$C = \frac{\Delta i_L\,T_s}{8\,\Delta v_o} = \frac{1 \times 10 \times 10^{-6}}{8 \times 0.12} \approx 10.42\,\mu\text{F}$$
Pratikte ESR etkisini sınırlamak için düşük ESR'li seramik/polimer kondansatörlerle en az $22\,\mu\text{F}$ seçilir.

### 4.2 Doğrulanmış Kısa Python Doğrulama Betiği (Boost Kayıplı Kazanç)

```python
def boost_gain_with_dcr(D, r_L, R_load):
    """DCR (bobin sargı direnci) içeren Boost dönüştürücü kazancı."""
    return (1.0 / (1.0 - D)) * (1.0 / (1.0 + (r_L / R_load) / ((1.0 - D) ** 2)))

for d in [0.2, 0.5, 0.75, 0.9]:
    ideal = 1 / (1 - d)
    real = boost_gain_with_dcr(d, r_L=0.5, R_load=50.0)
    print(f"D={d:.2f} | ideal={ideal:.2f} | gercek={real:.2f}")
```

`D=0.90` düzeyinde ideal kazanç 10 iken yalnızca `0.5 ohm` bobin direnci kazancı `5.0` seviyesine düşürür.

### 4.3 Laboratuvar Senaryosu: SPWM Evirici ve Buck Simülasyonu

Öğrenciler LTspice/MATLAB-Simulink/PLECS ortamında $V_{dc} = 400\,\text{V}$ baralı tek fazlı H-köprü SPWM evirici ($m_a = 0.8, f_1 = 50\,\text{Hz}, f_s = 10\,\text{kHz}$) kurar; LC filtre boyutlandırıp FFT spektrumundan yük akımı THD değerini %5 altında doğrular.

## 5. Temel Ders Kitapları ve Akademik Kaynakça

- Erickson, R. W., & Maksimović, D. (2020). *Fundamentals of Power Electronics* (3. Baskı). Springer.
- Rashid, M. H. (2014). *Power Electronics: Devices, Circuits, and Applications* (4. Baskı). Pearson.
- Mohan, N., Undeland, T. M., & Robbins, W. P. (2003). *Power Electronics: Converters, Applications, and Design* (3. Baskı). Wiley.
- Hart, D. W. (2011). *Power Electronics*. McGraw-Hill.

## 6. Öz-Değerlendirme ve Sınav Hazırlık Soruları

1. Boost dönüştürücüde görev oranı $D \to 1$'e yaklaştıkça çıkış gerilimi neden sonsuza gitmez? Bobin sargı direnci ve diyot iletim düşümü üzerinden açıklayınız.
2. Tam kontrollü tek fazlı köprü doğrultucuda endüktif yük altında ateşleme açısı $\alpha > 90^\circ$ seçildiğinde enerji akışı hangi yönde gerçekleşir?
3. Bir MOSFET anahtarının yüksek frekansta çalışırken iletim kaybı ile anahtarlama kaybı arasındaki ödünleşimi açıklayınız; ölü zaman (dead-time) neden zorunludur?
4. Buck dönüştürücüde CCM–DCM sınırını belirleyen kritik endüktans ($L_{\text{crit}}$) formülünü türetiniz.
5. Uzay Vektör PWM (SVPWM) yönteminin standart sinüzoidal PWM'e (SPWM) kıyasla DC bara gerilim kullanım oranı avantajı nedir?
