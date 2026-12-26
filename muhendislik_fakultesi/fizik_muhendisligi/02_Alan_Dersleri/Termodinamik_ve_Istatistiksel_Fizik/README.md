# Termodinamik ve İstatistiksel Fizik

Bu ders notu, **Fizik Mühendisliği** lisans programının makroskopik enerji yasaları ile mikroskopik olasılık kuramını birleştiren temel dersi **Termodinamik ve İstatistiksel Fizik** için ders kapsamını, 14 haftalık programı, çekirdek denklemlerini, çözümlü problemini ve hesaplamalı/deneysel laboratuvar senaryosunu sunar.

## 1. Dersin Kapsamı, Ön Koşullar ve Öğrenme Çıktıları

Termodinamik ve istatistiksel fizik, yaklaşık $N \sim N_A \approx 6.02 \times 10^{23}$ parçacıklı çok-cisim sistemlerinin makroskopik denge özelliklerini (sıcaklık, basınç, entropi, kimyasal potansiyel) hem aksiyomatik termodinamik yasaları hem de mikroskopik durum sayımı (bölüşüm fonksiyonları) üzerinden açıklar. Enerji dönüşüm sistemleri, kriyojenik mühendislik, yarıiletken taşıyıcı istatistiği, malzeme faz geçişleri, polimer fiziği ve istatistiksel makine öğrenmesi (Boltzmann makineleri, tavlama) bu dersin doğrudan uygulama alanlarıdır.

- **Ön Koşullar:** Fizik I–II, Kalkülüs III (Çok Değişkenli), Olasılık ve İstatistik, Kuantum Mekaniğine Giriş.
- **Kredi / AKTS Önerisi:** 4+0 (Kuramsal + Problem Oturumu) / 6 AKTS.

**Öğrenme Çıktıları:**
1. Termodinamiğin sıfırıncı, birinci, ikinci ve üçüncü yasalarını kullanarak ısı makineleri, soğutucular ve tersinir/tersinmez çevrimlerde entropi üretimi ve verim analizi yapabilir.
2. Legendre dönüşümleri ile $U, H, F, G$ termodinamik potansiyellerini ve Maxwell bağıntılarını türetip deneysel türev ilişkilerine ($C_P - C_V$, Joule–Thomson katsayısı) uygulayabilir.
3. Mikrokanonik, kanonik ve büyük kanonik topluluklarda bölüşüm fonksiyonlarını ($Z, \mathcal{Z}$) kurarak ortalama enerji, ısı sığası ve dalgalanmaları hesaplayabilir.
4. Maxwell–Boltzmann, Fermi–Dirac ve Bose–Einstein kuantum istatistiklerini ayırt edip dejenere elektron gazı, siyah cisim ışıması ve Bose–Einstein yoğunlaşmasını modelleyebilir.
5. Faz dengesi, Clausius–Clapeyron denklemi, van der Waals modeli ve 1B/2B Ising modeli üzerinden faz geçişleri ve kritik olgulara giriş yapabilir.

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Alt Başlıklar ve Vurgu Noktaları | Uygulama / Laboratuvar |
| :--- | :--- | :--- | :--- |
| **1** | Termodinamik Denge ve 1. Yasa | Durum değişkenleri, iş, ısı, entalpi, ideal gaz ve adyabatik süreçler | $P\text{--}V$ çevrim analizi |
| **2** | 2. Yasa ve Entropi | Carnot teoremi, Clausius eşitsizliği, serbest genleşme, entropi artışı ilkesi | Carnot vs. Otto/Brayton |
| **3** | Termodinamik Potansiyeller | Legendre dönüşümü ($U, H, F, G$), Maxwell bağıntıları, doğal değişkenler | $C_P - C_V$ ispatı |
| **4** | Termodinamik Tepki ve 3. Yasa | Isıl genleşme, sıkıştırılabilirlik, Joule–Thomson genleşmesi, Nernst teoremi | Gaz sıvılaştırma hesabı |
| **5** | İstatistiksel Yöntem ve Olasılık | Mikro/makro durumlar, çokluk $\Omega$, Stirling yaklaşımı, binom/Gauss dağılımları | Rastgele yürüyüş simülasyonu |
| **6** | Mikrokanonik Topluluk | Boltzmann entropisi $S = k_B \ln\Omega$, sıcaklık tanımı, iki seviyeli paramıknatıs | Negatif mutlak sıcaklık |
| **7** | Kanonik Topluluk | Boltzmann çarpanı, bölüşüm fonksiyonu $Z$, Helmholtz serbest enerjisi | **Ara Sınav Haftası** |
| **8** | Klasik İstatistiksel Sistemler | Eşbölüşüm teoremi, ideal gaz Sackur–Tetrode denklemi, Gibbs paradoksu | İki atomlu gaz $C_V(T)$ |
| **9** | Büyük Kanonik Topluluk | Kimyasal potansiyel $\mu$, büyük bölüşüm fonksiyonu $\mathcal{Z}$, parçacık dalgalanması | Yüzey adsorpsiyonu (Langmuir) |
| **10** | Kuantum İstatistikleri | Ayırt edilemezlik, Fermi–Dirac ve Bose–Einstein dağılımları, klasik limit | Dağılım karşılaştırma grafiği |
| **11** | Fermi Gazları | Dejenere elektron gazı, Sommerfeld açılımı, metaller ve beyaz cüce kararlılığı | $E_F$ ve basınç hesabı |
| **12** | Bozon Sistemleri | Foton gazı (Planck siyah cisim yasası), fononlar, Bose–Einstein yoğunlaşması (BEC) | Kritik $T_c$ tayini |
| **13** | Faz Geçişleri | Gibbs faz kuralı, Clausius–Clapeyron denklemi, van der Waals Maxwell inşası | Kritik nokta hesabı |
| **14** | Etkileşimli Sistemler ve Ising Modeli | 1B Ising tam çözümü, 2B ortalama alan yaklaşımı, simetri kırılması, kritik üsler | **Genel Değerlendirme** |

## 3. Çekirdek Denklemler

**Temel termodinamik bağıntılar (Legendre potansiyelleri):**

$$dU = T\,dS - P\,dV + \mu\,dN, \qquad F = U - TS, \qquad G = U - TS + PV, \qquad H = U + PV$$

**Clausius–Clapeyron faz sınırı eğimi:**

$$\frac{dP}{dT} = \frac{L}{T\Delta V} = \frac{\Delta S}{\Delta V}$$

**Kanonik topluluk bölüşüm fonksiyonu ve termodinamik köprü:**

$$Z = \sum_r e^{-\beta E_r}, \qquad \beta = \frac{1}{k_B T}, \qquad F = -k_B T \ln Z$$

$$\langle E \rangle = -\frac{\partial \ln Z}{\partial \beta}, \qquad C_V = k_B \beta^2 \left(\langle E^2 \rangle - \langle E \rangle^2\right), \qquad S = -\left(\frac{\partial F}{\partial T}\right)_{V,N}$$

**Büyük kanonik dağılım ve kuantum doluluk fonksiyonları** ($\varepsilon_s$ tek parçacık enerji seviyesi):

$$\langle n_s \rangle = \frac{1}{e^{\beta(\varepsilon_s - \mu)} \pm 1} \qquad (+:\text{ Fermi–Dirac}, \quad -:\text{ Bose–Einstein})$$

**Planck siyah cisim tayfsal enerji yoğunluğu ve Stefan–Boltzmann yasası:**

$$u(\omega, T) = \frac{\hbar\omega^3}{\pi^2 c^3}\frac{1}{e^{\hbar\omega/(k_B T)} - 1}, \qquad I = \sigma_{\text{SB}} T^4, \qquad \sigma_{\text{SB}} = \frac{\pi^2 k_B^4}{60\hbar^3 c^2}$$

**1B Ising modeli bölüşüm fonksiyonu** ($N$ spin, periyodik sınır, dış alan $h = 0$, etkileşim $J$):

$$Z_N = (2\cosh\beta J)^N + (2\sinh\beta J)^N \;\xrightarrow{N\to\infty}\; (2\cosh\beta J)^N$$

## 4. Çözümlü Fizik Problemi

**Problem:** Dış bir manyetik alan $B$ içerisindeki birbirinden bağımsız $N$ adet spin-$1/2$ paramanyetik atomdan oluşan bir sistem $T$ sıcaklığında bir ısı deposuyla dengededir. Her bir spinin enerji seviyeleri $\varepsilon_\pm = \mp \mu_B B$ şeklindedir.
1. Tek bir spinin bölüşüm fonksiyonunu ($Z_1$) ve $N$ spinli sistemin Helmholtz serbest enerjisini ($F$) bulunuz.
2. Ortalama enerjiyi ($\langle E \rangle$), ortalama mıknatıslanmayı ($M$) ve ısı sığasını ($C_B$) türetiniz.
3. Düşük ($k_B T \ll \mu_B B$) ve yüksek ($k_B T \gg \mu_B B$) sıcaklık limitlerini fiziksel olarak yorumlayınız (Schottky anomalisi ve Curie yasası).

**Çözüm:**
**1. Bölüşüm fonksiyonu ve serbest enerji:** $x \equiv \beta \mu_B B = \frac{\mu_B B}{k_B T}$ tanımlayalım:

$$Z_1 = e^{+\beta\mu_B B} + e^{-\beta\mu_B B} = 2\cosh x$$

Spinler bağımsız ve örgüde konumlarıyla ayırt edilebilir olduğundan $Z_N = Z_1^N = (2\cosh x)^N$:

$$F = -k_B T \ln Z_N = -N k_B T \ln\!\left[2\cosh\!\left(\frac{\mu_B B}{k_B T}\right)\right]$$

**2. Ortalama enerji, mıknatıslanma ve ısı sığası:**

$$\langle E \rangle = -\frac{\partial \ln Z_N}{\partial \beta} = -N\frac{\partial}{\partial \beta}\ln(2\cosh(\beta\mu_B B)) = -N\mu_B B \tanh\!\left(\frac{\mu_B B}{k_B T}\right)$$

Mıknatıslanma $M = -\left(\frac{\partial F}{\partial B}\right)_T = N\mu_B \tanh\!\left(\frac{\mu_B B}{k_B T}\right)$ olur (Brillouin $J=1/2$ yasası). Isı sığası:

$$C_B = \left(\frac{\partial \langle E \rangle}{\partial T}\right)_B = N k_B \left(\frac{\mu_B B}{k_B T}\right)^2 \operatorname{sech}^2\!\left(\frac{\mu_B B}{k_B T}\right) = N k_B x^2 \operatorname{sech}^2 x$$

**3. Limitlerin yorumu:**
- **Yüksek sıcaklık limiti ($x \ll 1$):** $\tanh x \approx x$ olduğundan $M \approx \frac{N\mu_B^2 B}{k_B T}$ elde edilir; yani manyetik duyarlılık $\chi \propto 1/T$ (**Curie yasası**). Isı sığası $C_B \approx N k_B x^2 \propto T^{-2}$ şeklinde sıfıra yaklaşır.
- **Düşük sıcaklık limiti ($x \gg 1$):** $\tanh x \to 1$ olduğundan tüm spinler düşük enerji seviyesine ($\varepsilon = -\mu_B B$) kilitlenir ve $M \to N\mu_B$ (doygunluk). Isı sığası $C_B \approx 4 N k_B x^2 e^{-2x} \to 0$ (**Termodinamiğin 3. yasası** ile uyumlu).
- **Schottky anomalisi:** $C_B(T)$ fonksiyonu $x \approx 1.20$ ($k_B T \approx 0.834\,\mu_B B$) noktasında $C_{B,\max} \approx 0.439\,N k_B$ değerinde karakteristik bir tepe yapar; bu tepe iki seviyeli sistemin uyarılmaya başladığı karakteristik enerji ölçeğini deneysel olarak doğrudan ortaya koyar.

## 5. Deneysel ve Hesaplamalı Laboratuvar Senaryosu

**Senaryo:** *2B Ising Modelinde Metropolis Monte Carlo Simülasyonu ve Kritik Sıcaklık Tayini*

- **Amaç:** Periyodik sınır koşullarına sahip bir $L \times L$ ($L = 16, 32, 64$) kare örgüde 2B Ising modelini Metropolis Monte Carlo algoritmasıyla simüle ederek ikinci mertebe faz geçişini, kendiliğinden mıknatıslanmayı ($|m|(T)$), özgül ısı zirvesini ($C(T)$) ve Onsager tam kritik sıcaklığını ($k_B T_c / J = \frac{2}{\ln(1+\sqrt{2})} \approx 2.269$) sayısal olarak doğrulamak.
- **Yazılım ve Donanım:** Python (`numpy`, `numba` veya `scipy`, `matplotlib`).
- **Uygulama Adımları:**
  1. $T / J \in [1.5, 3.2]$ aralığında $\Delta T = 0.05$ adımlarıyla sistem rastgele veya sıralı durumdan başlatılır.
  2. Her sıcaklıkta termalizasyon için en az $2000$ Monte Carlo süpürmesi (sweep) atılır; ardından ölçüm aşamasında her $10$ süpürmede bir $E$ ve $M$ örneklenerek otokorelasyon azaltılır.
  3. Enerji ve mıknatıslanma dalgalanmalarından ısı sığası $C = \frac{\langle E^2 \rangle - \langle E \rangle^2}{N k_B T^2}$ ve duyarlılık $\chi = \frac{\langle M^2 \rangle - \langle M \rangle^2}{N k_B T}$ hesaplanır.
  4. Farklı örgü boyutları ($L = 16, 32, 64$) için Binder kümülantı $U_L = 1 - \frac{\langle m^4 \rangle}{3\langle m^2 \rangle^2}$ çizilerek eğrilerin kesişim noktasından sonlu boyut etkilerinden bağımsız $T_c$ kestirilir.
- **Raporlama Çıktısı:** $T < T_c$, $T \approx T_c$ ve $T > T_c$ spin konfigürasyon haritaları, Binder kümülantı kesişim grafiği, hata çubuklu $C(T)$ eğrisi ve kod deposu.

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Schroeder, D. V. (2021). *An Introduction to Thermal Physics*. Oxford University Press.
- Blundell, S. J., & Blundell, K. M. (2009). *Concepts in Thermal Physics* (2nd ed.). Oxford University Press.
- Pathria, R. K., & Beale, P. D. (2021). *Statistical Mechanics* (4th ed.). Academic Press.
- Kardar, M. (2007). *Statistical Physics of Particles*. Cambridge University Press.
- Callen, H. B. (1985). *Thermodynamics and an Introduction to Thermostatistics* (2nd ed.). Wiley.
- Reif, F. (1965). *Fundamentals of Statistical and Thermal Physics*. McGraw-Hill.

## 7. Öz-Değerlendirme Soruları

1. Gibbs paradoksunun klasik ideal gaz entropisinde nasıl ortaya çıktığını ve kuantum mekaniğindeki ayırt edilemez parçacık kavramından gelen $1/N!$ çarpanının entropiyi nasıl ekstansif hale getirdiğini açıklayınız.
2. İki seviyeli bir sistemde sıcaklık $T = \frac{\partial S}{\partial E}^{-1}$ tanımı gereği hangi koşulda negatif mutlak sıcaklık ($T < 0$) ortaya çıkar? Negatif sıcaklıklı bir sistemin neden $T = +\infty$ durumundan daha "sıcak" olduğunu açıklayınız.
3. Clausius–Clapeyron denklemini kullanarak buzun basınç arttıkça erime sıcaklığının neden düştüğünü, suyun normal sıvılara göre hacim anomalisi üzerinden kanıtlayınız.
4. Üç boyutlu bir Fermi gazında sıfır sıcaklıktaki ($T = 0$) dejenere basıncın ($P = \frac{2}{5}nE_F$) varlığını Pauli dışlama ilkesiyle açıklayınız ve bunun beyaz cüce yıldızlarını kütleçekimsel çöküşe karşı nasıl koruduğunu belirtiniz.
5. 1B Ising modelinde sıfırdan farklı sonlu bir sıcaklıkta ($T > 0$) neden faz geçişi gözlenmezken, 2B Ising modelinde sonlu bir kritik sıcaklıkta ($T_c \approx 2.269\,J/k_B$) kendiliğinden simetri kırılması gerçekleşir? Alan duvarı enerji-entropi rekabetiyle (Peierls argümanı) tartışınız.
