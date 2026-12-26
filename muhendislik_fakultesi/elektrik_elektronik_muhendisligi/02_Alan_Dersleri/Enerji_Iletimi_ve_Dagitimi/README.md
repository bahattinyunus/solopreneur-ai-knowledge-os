# Enerji İletimi ve Dağıtımı

Bu ders, elektrik enerjisinin üretim santrallerinden tüketim merkezlerine yüksek verimlilik, kararlılık ve güvenilirlikle taşınmasını sağlayan iletim hatlarının elektriksel modellenmesini, yük akışı (load flow) çözüm yöntemlerini, simetrik/asimetrik arıza analizini ve dağıtım şebekesi koruma/gerilim regülasyonunu inceler.

## 1. Dersin Amacı, Önkoşullar ve Öğrenme Çıktıları

**Dersin Amacı:** Öğrencilerin üç fazlı iletim hatlarının $R, L, C$ parametrelerini ve kısa/orta/uzun hat (ABCD) modellerini hesaplamalarını, birim değer (per-unit) sistemde tek hat diyagramı kurmalarını, Gauss-Seidel ve Newton-Raphson yük akışı algoritmalarını uygulamalarını ve kısa devre arızaları ile dağıtım şebekesi kesit/koruma tasarımlarını yapmalarını sağlamaktır.

**Önkoşullar:** Devre Teorisi I–II, Elektromanyetik Alan Teorisi, Doğrusal Cebir.

**Öğrenme Çıktıları:**
1. Birim değer (per-unit) taban dönüşümlerini uygulayarak generatör, transformatör ve hatlardan oluşan güç sistemini modeller.
2. Kısa, orta ($\pi$-modeli) ve uzun (hiperbolik) iletim hatlarının gerilim regülasyonu, verim ve ABCD parametrelerini hesaplar.
3. Korona kaybı, deri olayı (skin effect), demet iletken (bundle conductor) ve Ferranti etkisini değerlendirir.
4. Bara admitans matrisini ($Y_{\text{bus}}$) oluşturur ve Newton-Raphson yük akışı denklemlerini kurar.
5. Simetrik bileşenler dönüşümü ile tek faz–toprak, faz–faz ve üç fazlı kısa devre akımlarını hesaplar.

## 2. 14 Haftalık Müfredat Planı

| Hafta | Konu Başlığı | Kuramsal İçerik ve Anahtar Kavramlar |
| :---: | :--- | :--- |
| 1 | Güç Sistemine Giriş ve Per-Unit | Üretim-iletim-dağıtım mimarisi, tek hat şeması, per-unit dönüşümü |
| 2 | İletim Hattı Parametreleri I (R, L) | Deri olayı, GMR, GMD, transpozisyon, demet iletkenler |
| 3 | İletim Hattı Parametreleri II (C) | Görüntü yöntemi, toprak etkisi, şarj akımı, korona (Peek formülü) |
| 4 | Kısa ve Orta Uzunluklu Hatlar | Nominal $\pi$ ve $T$ modelleri, $ABCD$ parametreleri, gerilim regülasyonu |
| 5 | Uzun İletim Hatları | Dağıtık parametreler, karakteristik empedans ($Z_c$), yayılma sabiti ($\gamma$), SIL |
| 6 | Güç Akışı Temelleri ve $Y_{\text{bus}}$ | Bara türleri (PQ, PV, Slack), hat güç aktarım limiti, Ferranti etkisi |
| 7 | Yük Akışı Çözüm Yöntemleri | Gauss-Seidel, Newton-Raphson, Jakobiyen matrisi, hızlı ayrışık yük akışı |
| 8 | Ara Sınav Değerlendirmesi | Per-unit, hat modelleri, ABCD ve $Y_{\text{bus}}$ oluşturma |
| 9 | Simetrik Arıza Analizi | Üç fazlı kısa devre, senkron makine geçici reaktansları ($X_d'', X_d'$) |
| 10 | Simetrik Bileşenler Kuramı | Pozitif, negatif, sıfır bileşenler, dönüşüm matrisi $A$, dizi şebekeleri |
| 11 | Asimetrik Arızalar | Tek faz-toprak (SLG), faz-faz (LL), çift faz-toprak (DLG) |
| 12 | Dağıtım Şebekeleri | Radyal/ring/ağ şebekeler, gerilim düşümü, kablo kesiti, enerji kaybı |
| 13 | Koruma ve Topraklama | Aşırı akım/mesafe röleleri, yıldız/direnç/Peterson topraklama, kesici seçimi |
| 14 | Kararlılık, HVDC ve Akıllı Şebekeler | Eşit alan kriteri, reaktif kompanzasyon (SVC/STATCOM), dağıtık üretim |

## 3. Çekirdek Kuram, Matematiksel Modeller ve Diyagramlar

### 3.1 Uzun İletim Hattı (ABCD) ve Güç Aktarım Denklemi

Karakteristik empedans $Z_c = \sqrt{z/y}$ ve yayılma sabiti $\gamma = \sqrt{zy}$ olmak üzere uzunluğu $\ell$ olan kayıplı iletim hattının gönderme ($S$) ve alma ($R$) ucu ilişkisi:

$$\begin{bmatrix} V_S \\ I_S \end{bmatrix} = \begin{bmatrix} \cosh(\gamma\ell) & Z_c\sinh(\gamma\ell) \\ \frac{1}{Z_c}\sinh(\gamma\ell) & \cosh(\gamma\ell) \end{bmatrix} \begin{bmatrix} V_R \\ I_R \end{bmatrix}$$

Kayıpsız bir hatta ($R \approx 0$) iki bara arasındaki aktif güç aktarımı (güç açısı $\delta$):

$$P = \frac{|V_S|\,|V_R|}{X}\,\sin\delta$$

### 3.2 Yük Akışı Denklemleri (Bara $i$)

$$P_i = |V_i| \sum_{k=1}^{n} |V_k|\,|Y_{ik}|\,\cos(\theta_{ik} + \delta_k - \delta_i), \qquad Q_i = -|V_i| \sum_{k=1}^{n} |V_k|\,|Y_{ik}|\,\sin(\theta_{ik} + \delta_k - \delta_i)$$

### 3.3 Enerji İletim ve Dağıtım Zinciri

```mermaid
flowchart LR
    G["Santral (10-20 kV)"] --> T1["Yükseltici Trafo (154/380 kV)"]
    T1 --> HT["Yüksek Gerilim İletim Hattı"]
    HT --> T2["İndirici Trafo Merkezi (34.5 kV)"]
    T2 --> OG["OG Dağıtım (34.5 / 15.8 kV)"]
    OG --> T3["Dağıtım Trafosu (0.4 kV)"]
    T3 --> AG["AG Tüketici (230/400 V)"]
```

### 3.4 Nominal $\pi$ Orta Hat Eşdeğer Devresi

```text
Vs o----+----[ R + jXL ]----+----o Vr
        |                   |
       === jωC/2           === jωC/2
        |                   |
   -----+-------------------+----- (Nötr)
```

## 4. Çözümlü Mühendislik Problemi ve Uygulama

### 4.1 Çözümlü Problem: Kısa Hat Gerilim Regülasyonu ve Verim

**Soru:** Üç fazlı, $50\,\text{Hz}$ bir kısa iletim hattının hat başına toplam empedansı $Z = 4 + j12\,\Omega$'dur. Hat, alıcı ucunda $V_{R,\text{hat}} = 34.5\,\text{kV}$ gerilimde ve $0.85$ gecikmeli güç faktöründe $S_{3\phi} = 15\,\text{MVA}$ yük beslemektedir. Gönderici uç gerilimini, gerilim regülasyonunu (%VR) ve hat verimini hesaplayınız.

**Çözüm:**
1. Faz gerilimi (alıcı ucu referans): $V_{R,\phi} = \frac{34500}{\sqrt{3}} \approx 19918.6\angle 0^\circ\,\text{V}$.
2. Hat akımı genliği:
   $$|I| = \frac{15 \times 10^6}{\sqrt{3} \times 34500} \approx 251.02\,\text{A}$$
   $\theta = -\arccos(0.85) \approx -31.79^\circ \implies I = 251.02\angle -31.79^\circ\,\text{A}$.
3. Gönderici faz gerilimi:
   $$V_{S,\phi} = V_{R,\phi} + I Z = 19918.6 + (251.02\angle -31.79^\circ)(12.649\angle 71.57^\circ)$$
   $$V_{S,\phi} = 19918.6 + 3175.2\angle 39.78^\circ = (19918.6 + 2440.1) + j2031.7 \approx 22450.8\angle 5.19^\circ\,\text{V}$$
4. Gerilim regülasyonu:
   $$\%VR = \frac{|V_{S,\phi}| - |V_{R,\phi}|}{|V_{R,\phi}|} \times 100 = \frac{22450.8 - 19918.6}{19918.6} \times 100 \approx \%12.71$$
5. Aktif güçler ve verim:
   $$P_R = 15\,\text{MW} \times 0.85 = 12.75\,\text{MW}, \qquad P_{\text{kayıp}} = 3|I|^2 R = 3(251.02)^2(4) \approx 0.756\,\text{MW}$$
   $$\eta = \frac{12.75}{12.75 + 0.756} \times 100 \approx \%94.40$$

### 4.2 Doğrulanmış Kısa Python Örneği: $Y_{\text{bus}}$ Matrisi Oluşturma

```python
import numpy as np

def build_ybus(n_bus, lines):
    """lines: [(i, j, z_series, y_shunt_half)] (0-indeksli)."""
    Y = np.zeros((n_bus, n_bus), dtype=complex)
    for i, j, z, y_half in lines:
        y = 1.0 / z
        Y[i, i] += y + y_half
        Y[j, j] += y + y_half
        Y[i, j] -= y
        Y[j, i] -= y
    return Y
```

### 4.3 Laboratuvar Senaryosu: 5 Baralı Şebeke Yük Akışı ve Arıza Analizi

Öğrenciler DIgSILENT PowerFactory, ETAP veya Python `pandapower` ortamında 5 baralı bir 154 kV şebeke kurar; tepe yükte düşük gerilim baralarına şönt kondansatör yerleştirerek gerilimleri `0.95–1.05 pu` bandına çeker ve bir barada üç fazlı kısa devre akımını hesaplayarak kesici kesme kapasitesini seçer.

## 5. Temel Ders Kitapları ve Akademik Kaynakça

- Glover, J. D., Overbye, T., & Sarma, M. S. (2022). *Power System Analysis and Design* (7. Baskı). Cengage.
- Saadat, H. (2010). *Power System Analysis* (3. Baskı). PSA Publishing.
- Grainger, J. J., Stevenson, W. D., & Chang, G. W. (2016). *Power System Analysis* (2. Baskı). McGraw-Hill.
- Kundur, P. (1994). *Power System Stability and Control*. McGraw-Hill.

## 6. Öz-Değerlendirme ve Sınav Hazırlık Soruları

1. Yüksek gerilim iletiminde neden demet iletkenler (bundle conductors) tercih edilir? Hem endüktans hem korona başlangıç gerilimi açısından açıklayınız.
2. Uzun ve yüksüz/az yüklü bir AC iletim hattında alıcı uç geriliminin gönderici uç geriliminden büyük olması (Ferranti etkisi) fiziksel olarak nasıl oluşur?
3. Newton-Raphson yük akışı algoritmasında neden her güç sisteminde mutlaka bir salınım (slack) barası tanımlanmalıdır?
4. Tek faz–toprak (SLG) arızasında pozitif, negatif ve sıfır dizi şebekeleri nasıl bağlanır? Nötr topraklama direncinin ($Z_n$) arıza akımına etkisi nedir?
5. Bir trafoda düşük gerilim ve yüksek gerilim sargıları arasında per-unit empedans değeri neden taban gerilim değişiminden etkilenmez?
