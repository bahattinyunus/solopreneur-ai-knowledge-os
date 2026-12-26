# Katıhal Fiziği

Bu ders notu, **Fizik Mühendisliği** lisans programının temel yapı taşlarından biri olan **Katıhal Fiziği** dersinin kristal geometrisinden elektronik bant teorisine, fononlardan süperiletkenlik ve manyetizmaya uzanan kapsamını, 14 haftalık programını, çekirdek denklemlerini, çözümlü problemini ve laboratuvar senaryosunu sunar.

## 1. Dersin Kapsamı, Ön Koşullar ve Öğrenme Çıktıları

Katıhal fiziği (yoğun madde fiziğinin kristal yapılı temeli), yaklaşık $10^{23}\,\text{cm}^{-3}$ mertebesindeki atomun periyodik potansiyeller altında etkileşerek oluşturduğu makroskopik mekanik, ısıl, elektriksel, optik ve manyetik özellikleri mikroskopik kuantum ilkeleriyle açıklar. Fizik mühendisleri için bu ders; mikroelektronik aygıt tasarımı, fotovoltaik malzeme geliştirme, kuantum sensörler, pil teknolojileri ve nanomalzeme karakterizasyonunun doğrudan bilimsel temelidir.

- **Ön Koşullar:** Kuantum Mekaniğine Giriş, Termodinamik ve İstatistiksel Fizik, Elektromanyetik Teori, Lineer Cebir.
- **Kredi / AKTS Önerisi:** 4+0 (Kuramsal + Problem/Karakterizasyon) / 6 AKTS.

**Öğrenme Çıktıları:**
1. Bravais örgülerini, Miller indislerini, ters örgüyü ve Brillouin bölgelerini tanımlayarak X-ışını kırınımı (XRD) desenlerinden kristal yapı ve örgü sabiti belirleyebilir.
2. Tek boyutlu ve üç boyutlu örgü titreşimlerini (fononlar) analiz ederek Einstein ve Debye modellerinde özgül ısı davranışını karşılaştırabilir.
3. Serbest elektron Fermi gazı modelinden enerji yoğunluğu, Fermi enerjisi, ısı sığası ve elektriksel iletkenlik ifadelerini türetebilir.
4. Bloch teoremi, Kronig–Penney modeli ve zayıf/sıkı bağ yaklaşımları ile metaller, yarıiletkenler ve yalıtkanlar arasındaki bant aralığı farkını açıklayabilir.
5. Paramanyetizma, ferromanyetizma ve BCS süperiletkenliğinin temel fiziksel mekanizmalarını mühendislik uygulamalarıyla ilişkilendirebilir.

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Alt Başlıklar ve Vurgu Noktaları | Uygulama / Laboratuvar |
| :--- | :--- | :--- | :--- |
| **1** | Kristal Yapı ve Bravais Örgüleri | İlkel hücre, Wigner–Seitz hücresi, FCC/BCC/HCP yapıları, dolgu oranı | 3B kristal modelleme |
| **2** | Kristal Düzlemleri ve Simetri | Miller indisleri, nokta ve uzay grupları, kristal bağ türleri (iyonik, kovalent, metalik, van der Waals) | Düzlemler arası mesafe |
| **3** | Ters Örgü ve X-Işını Kırınımı | Bragg yasası, von Laue koşulları, Ewald küresi, yapı faktörü ve sistematik sönümler | XRD desen indeksleme |
| **4** | Örgü Titreşimleri (Fononlar) | Tek ve çift atomlu 1B zincir, akustik ve optik dallar, Brillouin bölge sınırı | Dispersiyon eğrisi çizimi |
| **5** | Isıl Özellikler | Fonon durum yoğunluğu, Planck dağılımı, Dulong–Petit, Einstein ve Debye modelleri | $C_V(T)$ uyum analizi |
| **6** | Serbest Elektron Modeli | Drude modeli, Sommerfeld kuantum gazı, Fermi küresi, elektronik ısı sığası | Hall katsayısı hesabı |
| **7** | Periyodik Potansiyelde Elektronlar | Bloch teoremi, Kronig–Penney modeli, enerji boşlukları | **Ara Sınav Haftası** |
| **8** | Elektronik Bant Teorisi | Neredeyse serbest elektron (NFE) ve sıkı bağ (TB) modelleri, etkin kütle tensörü | Grafen sıkı bağ bantları |
| **9** | Yarıiletken ve Metal Taşınım Olayları | Taşıyıcı yoğunluğu, Boltzmann taşınım denklemi, saçılma mekanizmaları, Wiedemann–Franz yasası | Dört nokta direnç ölçümü |
| **10** | Dielektrik ve Optik Özellikler | Yerel alan, Clausius–Mossotti bağıntısı, plazma frekansı, fonon-polariton ve eksitonlar | UV-Vis soğurma analizi |
| **11** | Diamanyetizma ve Paramanyetizma | Langevin, Pauli ve Brillouin fonksiyonları, Curie yasası | Manyetik duyarlılık |
| **12** | Ferromanyetizma ve Antiferromanyetizma | Değiş-tokuş etkileşimi, Heisenberg modeli, ortalama alan (Weiss) teorisi, domainler ve histerezis | $M\text{--}H$ döngüsü analizi |
| **13** | Süperiletkenlik | Sıfır direnç, Meissner–Ochsenfeld etkisi, London denklemleri, Tip I/II, Cooper çiftleri ve BCS teorisi | Kritik alan ve sıcaklık |
| **14** | Kusurlar, Yüzeyler ve Nanoyapılar | Nokta/çizgi kusurları, dislokasyonlar, kuantum kuyuları/noktaları, 2B malzemeler | **Genel Değerlendirme** |

## 3. Çekirdek Denklemler

**Ters örgü ve kırınım koşulları:** İlkel örgü vektörleri $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$ için ters örgü vektörü $\mathbf{b}_1 = 2\pi \frac{\mathbf{a}_2 \times \mathbf{a}_3}{\mathbf{a}_1 \cdot (\mathbf{a}_2 \times \mathbf{a}_3)}$ (döngüsel) ve yapı faktörü:

$$S_{\mathbf{G}} = \sum_{j} f_j \, e^{-i \mathbf{G} \cdot \mathbf{r}_j}, \qquad 2d_{hkl}\sin\theta = n\lambda$$

Burada $\mathbf{G} = h\mathbf{b}_1 + k\mathbf{b}_2 + l\mathbf{b}_3$ ters örgü vektörü, $f_j$ atomik saçılma faktörü, $\mathbf{r}_j$ baz atomunun birim hücre içi konumudur.

**Çift atomlu zincir fonon dispersiyonu:** Kütleleri $M_1, M_2$, yay sabiti $C$ ve örgü parametresi $a$ olan 1B zincirde:

$$\omega_\pm^2(k) = C\left(\frac{1}{M_1} + \frac{1}{M_2}\right) \pm C\sqrt{\left(\frac{1}{M_1} + \frac{1}{M_2}\right)^2 - \frac{4\sin^2(ka/2)}{M_1 M_2}}$$

**Debye özgül ısı modeli:** Debye sıcaklığı $\Theta_D = \hbar v_s k_D / k_B$ olmak üzere düşük sıcaklıklarda ($T \ll \Theta_D$) ünlü $T^3$ yasası ortaya çıkar:

$$C_V(T) = 9 N k_B \left(\frac{T}{\Theta_D}\right)^3 \int_0^{\Theta_D/T} \frac{x^4 e^x}{(e^x - 1)^2}\,dx \;\xrightarrow{T \ll \Theta_D}\; \frac{12\pi^4}{5} N k_B \left(\frac{T}{\Theta_D}\right)^3$$

**3B serbest elektron gazı Fermi enerjisi ve elektronik ısı sığası:** Elektron yoğunluğu $n = N/V$ için:

$$E_F = \frac{\hbar^2}{2m_e}(3\pi^2 n)^{2/3}, \qquad g(E_F) = \frac{3n}{2E_F}, \qquad C_{V,\text{el}} = \frac{\pi^2}{2} N k_B \frac{T}{T_F} = \gamma T$$

**Bloch teoremi ve etkin kütle tensörü:** Örgü çevrim vektörü $\mathbf{R}$ için $V(\mathbf{r}+\mathbf{R}) = V(\mathbf{r})$ periyodik potansiyelde özfonksiyonlar:

$$\psi_{n\mathbf{k}}(\mathbf{r}) = u_{n\mathbf{k}}(\mathbf{r})\, e^{i\mathbf{k}\cdot\mathbf{r}}, \qquad u_{n\mathbf{k}}(\mathbf{r}+\mathbf{R}) = u_{n\mathbf{k}}(\mathbf{r})$$

$$\left(\frac{1}{m^*}\right)_{ij} = \frac{1}{\hbar^2}\frac{\partial^2 E_n(\mathbf{k})}{\partial k_i \partial k_j}$$

**London denklemi ve nüfuz derinliği:** Süperiletken içinde manyetik alanın üstel sönümü:

$$\nabla^2 \mathbf{B} = \frac{1}{\lambda_L^2}\mathbf{B}, \qquad \lambda_L = \sqrt{\frac{m_s}{\mu_0 n_s q_s^2}}$$

## 4. Çözümlü Fizik Problemi

**Problem:** Bakır ($\text{Cu}$), örgü sabiti $a = 3.61\,\text{\AA}$ olan yüzey merkezli kübik (FCC) bir kristalde kristalleşir ve her bakır atomu iletim bandına $1$ serbest elektron verir.
1. $\text{Cu}$ için (111) ve (200) kırınım düzlemleri arası uzaklıkları bulunuz ve $\lambda = 1.5406\,\text{\AA}$ ($\text{Cu}\,K_\alpha$) X-ışını için ilk Bragg açılarını ($2\theta$) hesaplayınız.
2. Serbest elektron yoğunluğunu ($n$), Fermi enerjisini ($E_F$, eV cinsinden) ve Fermi hızını ($v_F$) belirleyiniz.
3. Yapı faktörü açısından neden (100) ve (110) kırınım piklerinin FCC yapıda gözlenmediğini ispatlayınız.

**Çözüm:**
**1. Kırınım geometrisi:** Kübik sistemde $d_{hkl} = \frac{a}{\sqrt{h^2 + k^2 + l^2}}$ bağıntısı geçerlidir:

$$d_{111} = \frac{3.61}{\sqrt{1^2+1^2+1^2}} = \frac{3.61}{\sqrt{3}} \approx 2.084\,\text{\AA}$$

$$d_{200} = \frac{3.61}{\sqrt{2^2+0^2+0^2}} = 1.805\,\text{\AA}$$

Bragg yasası $2d\sin\theta = \lambda$ ($n=1$) kullanılarak:

$$\sin\theta_{111} = \frac{1.5406}{2 \times 2.084} \approx 0.3696 \implies \theta_{111} \approx 21.69^\circ \implies 2\theta_{111} \approx 43.38^\circ$$

$$\sin\theta_{200} = \frac{1.5406}{2 \times 1.805} \approx 0.4268 \implies \theta_{200} \approx 25.26^\circ \implies 2\theta_{200} \approx 50.52^\circ$$

**2. Fermi parametreleri:** FCC konvansiyonel birim hücresinde $4$ atom bulunur ($V_{\text{hücre}} = a^3$). Her atom $1$ serbest elektron sağladığından:

$$n = \frac{4}{a^3} = \frac{4}{(3.61 \times 10^{-10}\,\text{m})^3} \approx 8.50 \times 10^{28}\,\text{m}^{-3}$$

Fermi dalga vektörü ve enerjisi:

$$k_F = (3\pi^2 n)^{1/3} = \left(3\pi^2 \times 8.50 \times 10^{28}\right)^{1/3} \approx 1.36 \times 10^{10}\,\text{m}^{-1}$$

$$E_F = \frac{\hbar^2 k_F^2}{2m_e} = \frac{(1.0546\times 10^{-34})^2 (1.36\times 10^{10})^2}{2 \times 9.1094\times 10^{-31}} \approx 1.129 \times 10^{-18}\,\text{J} \approx 7.05\,\text{eV}$$

Fermi hızı:

$$v_F = \frac{\hbar k_F}{m_e} \approx \frac{1.0546\times 10^{-34} \times 1.36\times 10^{10}}{9.1094\times 10^{-31}} \approx 1.57 \times 10^6\,\text{m/s}$$

**3. Yapı faktörü sönüm kuralı:** FCC birim hücresindeki 4 atomun kesirli koordinatları $(0,0,0)$, $(\frac{1}{2},\frac{1}{2},0)$, $(\frac{1}{2},0,\frac{1}{2})$, $(0,\frac{1}{2},\frac{1}{2})$ şeklindedir. Aynı tür atomlar için ($f_j = f$):

$$S_{hkl} = f\left[1 + e^{-i\pi(h+k)} + e^{-i\pi(h+l)} + e^{-i\pi(k+l)}\right]$$

$h, k, l$ indislerinin **tamamı çift** veya **tamamı tek** ise tüm üsteller çift $\pi$'nin tam katıdır ve $S_{hkl} = 4f$ olur. (100) ve (110) gibi karışık pariteli düzlemlerde ise iki terim $+1$, iki terim $-1$ değerini alır; toplam $S_{100} = S_{110} = 0$ olduğundan kırınım pikleri sistematik olarak söner.

## 5. Deneysel ve Hesaplamalı Laboratuvar Senaryosu

**Senaryo:** *Toz XRD Karakterizasyonu ve Debye Özgül Isı Uyumlandırması*

- **Amaç:** Bilinmeyen bir kübik metal tozunun XRD deseninden Bravais örgü tipini, örgü sabitini ve Scherrer denklemiyle kristalit boyutunu belirlemek; ayrıca düşük sıcaklık ısı sığası verisinden elektronik Sommerfeld katsayısını ($\gamma$) ve Debye sıcaklığını ($\Theta_D$) ayırmak.
- **Ekipman ve Yazılım:** $\text{Cu}\,K_\alpha$ radyasyonlu masaüstü X-ışını kırınım ölçer (XRD), referans $\text{Si}$ kalibrasyon standardı, Python (`scipy.optimize.curve_fit`, `scipy.signal.find_peaks`).
- **Uygulama Adımları:**
  1. $2\theta = 20^\circ\text{--}100^\circ$ aralığında $0.02^\circ$ adım büyüklüğüyle kırınım deseni kaydedilir; $\text{Cu}\,K_{\alpha_2}$ katkısı ve arka plan çıkarılır.
  2. Bulunan ilk 5 pikin $\sin^2\theta_i / \sin^2\theta_1$ oranları hesaplanır (FCC için $3:4:8:11:12$, BCC için $1:2:3:4:5$ dizilimi kontrol edilir).
  3. Nelson–Riley ekstrapolasyonuyla sistematik numune yer değiştirme hatası düzeltilip hassas örgü sabiti $a$ belirlenir.
  4. En şiddetli pikin yarı yükseklik tam genişliğinden (FWHM) cihaz genişlemesi çıkarılarak Scherrer kristalit boyutu $D = \frac{K\lambda}{\beta\cos\theta}$ kestirilir.
  5. Verilen deneysel $C_P(T)/T$ — $T^2$ grafiğinde düşük sıcaklık doğrusundan kesim noktası ($\gamma$) ve eğim ($\beta = \frac{12\pi^4 N k_B}{5\Theta_D^3}$) lineer regresyonla elde edilir.
- **Raporlama Çıktısı:** İndekslenmiş XRD grafiği, belirsizlik bütçeli örgü sabiti tablosu, literatür değerleriyle yüzde sapma analizi ve $C_V/T\text{--}T^2$ doğrulama grafiği.

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Kittel, C. (2004). *Introduction to Solid State Physics* (8th ed.). Wiley.
- Ashcroft, N. W., & Mermin, N. D. (1976). *Solid State Physics*. Holt, Rinehart and Winston.
- Simon, S. H. (2013). *The Oxford Solid State Basics*. Oxford University Press.
- Ibach, H., & Lüth, H. (2009). *Solid-State Physics: An Introduction to Principles of Materials Science* (4th ed.). Springer.
- Marder, M. P. (2010). *Condensed Matter Physics* (2nd ed.). Wiley.
- Callister, W. D., & Rethwisch, D. G. (2018). *Materials Science and Engineering: An Introduction* (10th ed.). Wiley.

## 7. Öz-Değerlendirme Soruları

1. Elmas kübik yapıda (ör. $\text{Si}$, $\text{Ge}$) neden (200) kırınım piki sönümlenirken (220) ve (311) pikleri gözlenir? İki atomlu baz üzerinden yapı faktörü hesabı ile kanıtlayınız.
2. Tek boyutlu çift atomlu zincirde $M_1 = M_2$ yapıldığında akustik ve optik dallar Brillouin bölgesi sınırında neden birleşir? Yeni ilkel hücre ve ters örgü boyutuyla açıklayınız.
3. Klasik Drude modelinin metallerdeki ısı sığasını deneysel değerden yaklaşık 100 kat büyük öngörmesinin nedenini Pauli dışlama ilkesi ve Fermi–Dirac dağılımı üzerinden açıklayınız.
4. Bir elektronun etkin kütlesinin ($m^*$) Brillouin bölgesi sınırına yaklaşırken negatif hale gelmesi fiziksel olarak ne anlama gelir? "Hol (deşik)" kavramının bu durumdan nasıl doğduğunu belirtiniz.
5. Tip I ve Tip II süperiletkenleri Ginzburg–Landau parametresi $\kappa = \lambda_L / \xi$ üzerinden karşılaştırınız ve yüksek alanlı MRI/tokamak mıknatıslarında neden yalnızca Tip II süperiletkenlerin kullanıldığını açıklayınız.
