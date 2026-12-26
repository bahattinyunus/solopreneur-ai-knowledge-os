# Klasik Mekanik

Bu ders notu, **Fizik Mühendisliği** lisans programının çekirdek alan derslerinden biri olan **Klasik Mekanik** dersinin kuramsal çatısını, 14 haftalık müfredatını, temel analitik denklemlerini, çözümlü problemlerini ve deneysel/hesaplamalı laboratuvar uygulamalarını kapsar.

## 1. Dersin Kapsamı, Ön Koşullar ve Öğrenme Çıktıları

Klasik mekanik, makroskopik ölçekte ve ışık hızından çok düşük hızlarda ($v \ll c$) hareket eden parçacıkların, parçacık sistemlerinin ve katı cisimlerin dinamiğini inceler. Fizik mühendisliğinde bu ders, yalnızca Newton yasalarının doğrudan uygulamalarını değil, **Lagrangian** ve **Hamiltonian** formülasyonları üzerinden simetri-korunum ilişkilerini, merkezi kuvvet problemlerini, eylemsizlik tensörlerini, bağlı titreşimleri ve doğrusal olmayan dinamik sistemlere girişi inşa eder. Bu kavramsal altyapı, sonraki dönemlerde işlenecek olan kuantum mekaniği, istatistiksel fizik ve elektromanyetik teori derslerinin matematiksel dilini hazırlar.

- **Ön Koşullar:** Fizik I (Genel Mekanik), Diferansiyel ve İntegral Kalkülüs I–II, Diferansiyel Denklemler, Lineer Cebir.
- **Kredi / AKTS Önerisi:** 4+0 (Kuramsal + Problem Oturumu) / 6 AKTS.

**Öğrenme Çıktıları:**
1. Newton, Lagrange ve Hamilton yaklaşımlarını kullanarak serbestlik derecesi belirlenmiş holonomik ve skleronomik sistemlerin hareket denklemlerini türetebilir.
2. Noether teoremi çerçevesinde uzaysal öteleme, dönme ve zaman öteleme simetrilerini doğrusal momentum, açısal momentum ve enerji korunumuna bağlayabilir.
3. Merkezi kuvvet alanlarında etkin potansiyel analizi yaparak yörünge kararlılığını ve saçılma kesitlerini hesaplayabilir.
4. Küçük salınımlar teorisiyle bağlı osilatörlerin normal mod frekanslarını ve özvektörlerini matris yöntemiyle belirleyebilir.
5. Eylemsiz olmayan referans çerçevelerinde Coriolis ve merkezkaç ivmelerini mühendislik problemlerine uygulayabilir; katı cisim dönme dinamiğini Euler denklemleriyle çözümleyebilir.

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Alt Başlıklar ve Vurgu Noktaları | Uygulama / Laboratuvar |
| :--- | :--- | :--- | :--- |
| **1** | Vektör Analizi ve Newton Mekaniği | Koordinat sistemleri, korunumlu kuvvetler, iş-enerji teoremi, değişken kütleli sistemler | Vektörel hareket analizi |
| **2** | Doğrusal Salınımlar | Sönümlü ve zorlanmış harmonik osilatör, rezonans, faz uzayı portresi | RLC–kütle-yay analojisi |
| **3** | Varyasyonlar Hesabı | Fonksiyoneller, Euler–Lagrange denklemi, brakistokron ve izoperimetrik problemler | Sayısal eğri minimizasyonu |
| **4** | Lagrangian Dinamik | Genelleştirilmiş koordinatlar, D'Alembert ilkesi, bağ kuvvetleri ve Lagrange çarpanları | Atwood ve çift sarkaç |
| **5** | Simetriler ve Korunum Yasaları | Döngüsel koordinatlar, Noether teoremi, enerji fonksiyonu ve Hamiltonian | Korunum doğrulama |
| **6** | Merkezi Kuvvet Problemi | İki cisim indirgemesi, etkin potansiyel, Kepler yasaları, yörünge kararlılığı | Elips/hiperbol yörünge çizimi |
| **7** | Saçılma ve Çarpışmalar | Etki parametresi, diferansiyel saçılma kesiti, Rutherford saçılması | **Ara Sınav Haftası** |
| **8** | Eylemsiz Referans Çerçeveleri | Dönme matrisleri, Coriolis ve merkezkaç kuvvetleri, Foucault sarkacı | Dönel platform analizi |
| **9** | Katı Cisim Dinamiği I | Kütle merkezi, eylemsizlik tensörü, asal eksenler, paralel eksen teoremi | Özdeğer ile asal moment |
| **10** | Katı Cisim Dinamiği II | Euler açıları, Euler hareket denklemleri, serbest simetrik topaç ve jiroskop | Jiroskop presesyon hesabı |
| **11** | Bağlı Salınımlar ve Normal Modlar | Kinetik ve potansiyel enerji matrisleri, genelleştirilmiş özdeğer problemi | Çoklu sarkaç/yay sistemi |
| **12** | Hamiltonian Formülasyon | Legendre dönüşümü, kanonik denklemler, faz uzayı akışı ve Liouville teoremi | Semplektik integratör |
| **13** | Kanonik Dönüşümler ve Poisson Parantezleri | Üreteç fonksiyonlar, Poisson cebiri, Hamilton–Jacobi denklemine giriş | Değişmezlik ispatları |
| **14** | Sürekli Ortam ve Kaosa Giriş | Sicim/dalga denklemi Lagrangian yoğunluğu, Duffing osilatörü, Lyapunov üssü | **Genel Değerlendirme** |

## 3. Çekirdek Denklemler

Klasik mekaniğin analitik temeli, en küçük etki (Hamilton) ilkesinden türeyen Euler–Lagrange denklemleridir:

$$\mathcal{S}[q] = \int_{t_1}^{t_2} L(q_i, \dot{q}_i, t)\,dt, \qquad L = T - U$$

$$\frac{d}{dt}\left(\frac{\partial L}{\partial \dot{q}_i}\right) - \frac{\partial L}{\partial q_i} = 0, \qquad i = 1, 2, \dots, s$$

Burada $q_i$ genelleştirilmiş koordinatları, $T$ kinetik enerjiyi, $U$ ise genelleştirilmiş potansiyeli ifade eder. Sistemde holonomik olmayan veya skleronomik olmayan kısıtlar $f_k(q, t) = 0$ şeklinde mevcutsa, sağ tarafa $\sum_k \lambda_k \frac{\partial f_k}{\partial q_i}$ Lagrange çarpanı terimleri eklenir.

**Merkezi kuvvet ve etkin potansiyel:** İndirgenmiş kütle $\mu = \frac{m_1 m_2}{m_1 + m_2}$ ve korunan açısal momentum büyüklüğü $\ell = \mu r^2 \dot{\theta}$ için radyal hareket denklemi:

$$\mu \ddot{r} = -\frac{d U_{\text{etkin}}(r)}{dr}, \qquad U_{\text{etkin}}(r) = U(r) + \frac{\ell^2}{2\mu r^2}$$

**Katı cisim dönme dinamiği (Euler denklemleri):** Asal eksen çerçevesinde asal eylemsizlik momentleri $I_1, I_2, I_3$ ve açısal hız bileşenleri $\omega_1, \omega_2, \omega_3$ için dış tork $\boldsymbol{\tau}$ altında:

$$I_1 \dot{\omega}_1 - (I_2 - I_3)\omega_2\omega_3 = \tau_1$$

$$I_2 \dot{\omega}_2 - (I_3 - I_1)\omega_3\omega_1 = \tau_2$$

$$I_3 \dot{\omega}_3 - (I_1 - I_2)\omega_1\omega_2 = \tau_3$$

**Hamiltonian ve Poisson parantezi:** Legendre dönüşümüyle tanımlanan genelleştirilmiş momentum $p_i = \frac{\partial L}{\partial \dot{q}_i}$ ve Hamiltonian $H(q, p, t) = \sum_i p_i \dot{q}_i - L$ üzerinden hareket denklemleri ve herhangi bir $A(q, p, t)$ gözlenebilirinin zaman evrimi:

$$\dot{q}_i = \frac{\partial H}{\partial p_i}, \qquad \dot{p}_i = -\frac{\partial H}{\partial q_i}, \qquad \frac{dA}{dt} = \{A, H\} + \frac{\partial A}{\partial t}$$

$$\{A, B\} = \sum_{i=1}^{s} \left(\frac{\partial A}{\partial q_i}\frac{\partial B}{\partial p_i} - \frac{\partial A}{\partial p_i}\frac{\partial B}{\partial q_i}\right)$$

**Küçük salınımlar:** Denge noktası $q_0$ civarında $T = \frac{1}{2}\dot{\boldsymbol{\eta}}^T \mathbf{T} \dot{\boldsymbol{\eta}}$ ve $U = \frac{1}{2}\boldsymbol{\eta}^T \mathbf{V} \boldsymbol{\eta}$ açılımı ile normal mod frekansları seküler denklemden bulunur:

$$\det(\mathbf{V} - \omega^2 \mathbf{T}) = 0$$

## 4. Çözümlü Fizik Problemi

**Problem:** Kütlesi $m$ olan bir boncuk, yarıçapı $R$ olan pürüzsüz bir çember tel üzerinde kayabilmektedir. Çember tel, düşey bir eksen etrafında sabit $\Omega$ açısal hızıyla döndürülmektedir.
1. Sistemin Lagrangian fonksiyonunu ve hareket denklemini türetiniz.
2. Denge açılarını belirleyip kararlılık koşulunu bulunuz.
3. Kararlı denge noktası civarındaki küçük salınımların açısal frekansını hesaplayınız.

**Çözüm:**
Düşey aşağı yönden ölçülen kutup açısı $\theta$ sistemin tek genelleştirilmiş koordinatıdır. Boncuğun kartezyen koordinatları, telin dönme açısı $\phi = \Omega t$ olmak üzere:

$$x = R\sin\theta\cos(\Omega t), \qquad y = R\sin\theta\sin(\Omega t), \qquad z = -R\cos\theta$$

Hız bileşenlerinin kareleri toplamı $v^2 = \dot{x}^2 + \dot{y}^2 + \dot{z}^2 = R^2\dot{\theta}^2 + R^2\Omega^2\sin^2\theta$ olur. Potansiyel enerji $U = -mgR\cos\theta$ alındığında Lagrangian:

$$L(\theta, \dot{\theta}) = \frac{1}{2}mR^2\dot{\theta}^2 + \frac{1}{2}mR^2\Omega^2\sin^2\theta + mgR\cos\theta$$

Euler–Lagrange denklemi $\frac{d}{dt}\left(\frac{\partial L}{\partial \dot{\theta}}\right) - \frac{\partial L}{\partial \theta} = 0$ uygulandığında:

$$mR^2\ddot{\theta} - mR^2\Omega^2\sin\theta\cos\theta + mgR\sin\theta = 0$$

$$\ddot{\theta} + \left(\frac{g}{R} - \Omega^2\cos\theta\right)\sin\theta = 0$$

Denge noktalarını bulmak için etkin potansiyel tanımlanabilir: $U_{\text{etkin}}(\theta) = -mgR\cos\theta - \frac{1}{2}mR^2\Omega^2\sin^2\theta$. Birinci türev sıfırlanırsa:

$$\frac{dU_{\text{etkin}}}{d\theta} = mR^2\sin\theta\left(\frac{g}{R} - \Omega^2\cos\theta\right) = 0$$

Buradan $\theta_1 = 0$, $\theta_2 = \pi$ ve yalnızca $\Omega > \omega_0 \equiv \sqrt{g/R}$ koşulunda var olan $\cos\theta_3 = \frac{g}{R\Omega^2} = \frac{\omega_0^2}{\Omega^2}$ (simetrik $\pm\theta_3$) çözümleri elde edilir. İkinci türev:

$$\frac{d^2 U_{\text{etkin}}}{d\theta^2} = mR^2\left[\frac{g}{R}\cos\theta - \Omega^2\cos(2\theta)\right]$$

- $\theta_1 = 0$ için $U''_{\text{etkin}}(0) = mR^2(\omega_0^2 - \Omega^2)$ olur: $\Omega < \omega_0$ iken **kararlı**, $\Omega > \omega_0$ iken **kararsızdır** (süperkritik çatal çatallanma / pitchfork bifurcation).
- $\theta_2 = \pi$ için $U''_{\text{etkin}}(\pi) = -mR^2(\omega_0^2 + \Omega^2) < 0$: her zaman **kararsızdır**.
- $\theta_3 = \pm\arccos(\omega_0^2/\Omega^2)$ ($\Omega > \omega_0$) için $\cos(2\theta_3) = 2\cos^2\theta_3 - 1$ kullanılarak:

$$U''_{\text{etkin}}(\theta_3) = mR^2\left(\Omega^2\cos^2\theta_3 - 2\Omega^2\cos^2\theta_3 + \Omega^2\right) = mR^2\Omega^2\sin^2\theta_3 > 0$$

Dolayısıyla yeni denge açıları **kararlıdır**. Bu noktalar civarındaki küçük salınımların açısal frekansı:

$$\omega_{\text{sal}} = \sqrt{\frac{U''_{\text{etkin}}(\theta_3)}{mR^2}} = \Omega\sin\theta_3 = \Omega\sqrt{1 - \left(\frac{g}{R\Omega^2}\right)^2}$$

Dönme hızı kritik değerin çok üzerine çıktığında ($\Omega \gg \omega_0$), $\theta_3 \to \pi/2$ ve $\omega_{\text{sal}} \to \Omega$ limitine ulaşır.

## 5. Deneysel ve Hesaplamalı Laboratuvar Senaryosu

**Senaryo:** *Çift Sarkaç Dinamiğinde Enerji Korunumu ve Kaotik Duyarlılık Analizi*

- **Amaç:** İki serbestlik dereceli bağlı bir sistem olan çift sarkacın hareket denklemlerini Lagrangian yöntemle türeterek sayısal olarak çözmek; semplektik ve semplektik olmayan integratörleri enerji sapması açısından karşılaştırmak ve başlangıç koşullarına duyarlılığı (kaos) Lyapunov üssü kestirimiyle deneysel/video-izleme verileriyle doğrulamak.
- **Deney Düzeneği ve Yazılım:** Düşük sürtünmeli rulmanlı çift sarkaç düzeneği, yüksek hızlı kamera (≥240 fps), Tracker video analiz yazılımı, Python (`numpy`, `scipy`, `matplotlib`).
- **Uygulama Adımları:**
  1. Kütleler ($m_1, m_2$) ve kol uzunlukları ($l_1, l_2$) kumpas ve hassas teraziyle ölçülüp sistematik belirsizlikleriyle kaydedilir.
  2. Küçük genlikli iki farklı başlangıç koşuluyla sistem serbest bırakılır; iki normal mod frekansı FFT spektrumundan çıkarılır ve $\det(\mathbf{V}-\omega^2\mathbf{T})=0$ analitik tahminiyle karşılaştırılır.
  3. Büyük genlikli rejimde ($\theta_1(0) = \theta_2(0) \approx 120^\circ$) hareket en az 15 s boyunca kaydedilir.
  4. Python ortamında 4. mertebe Runge–Kutta (RK4) ve hız-Verlet/semplektik Euler algoritmalarıyla aynı denklemler çözülür; toplam mekanik enerji $E(t)$ sapmasının $\Delta E/E_0$ grafiği çizilir.
  5. Başlangıç açısı $\Delta\theta = 10^{-4}\,\text{rad}$ değiştirilerek iki yörünge arasındaki faz uzayı uzaklığı $d(t)$ logaritmik ölçekte grafiklenir ve en büyük Lyapunov üssü $\lambda_1$ hesaplanır.
- **Raporlama Çıktısı:** Normal mod hata tablosu, Poincaré kesiti ($\theta_2, \dot{\theta}_2$ grafiği, $\theta_1 = 0$ ve $\dot{\theta}_1 > 0$), sürtünme kaynaklı enerji sönümleme yorumu ve tekrarlanabilir Jupyter/Python kodu.

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Goldstein, H., Poole, C., & Safko, J. (2002). *Classical Mechanics* (3rd ed.). Addison-Wesley.
- Taylor, J. R. (2005). *Classical Mechanics*. University Science Books.
- Thornton, S. T., & Marion, J. B. (2022). *Classical Dynamics of Particles and Systems* (5th ed.). Cengage Learning.
- Landau, L. D., & Lifshitz, E. M. (1976). *Mechanics* (Course of Theoretical Physics, Vol. 1, 3rd ed.). Butterworth-Heinemann.
- Morin, D. (2008). *Introduction to Classical Mechanics: With Problems and Solutions*. Cambridge University Press.
- Arnold, V. I. (1989). *Mathematical Methods of Classical Mechanics* (2nd ed.). Springer.

## 7. Öz-Değerlendirme Soruları

1. Holonomik olmayan kısıtlarla (ör. eğik düzlemde kaymadan dönen küre ile yüzeyde kaymadan yuvarlanan disk farkı) holonomik kısıtlar arasındaki matematiksel farkı açıklayınız; D'Alembert ilkesinin hangi koşullarda geçerli olduğunu belirtiniz.
2. Zaman bağımlı bir Lagrangian sisteminde Jacobi enerji fonksiyonu $h = \sum_i \dot{q}_i \frac{\partial L}{\partial \dot{q}_i} - L$ ne zaman toplam mekanik enerjiye eşit olur ve ne zaman korunur? Bir karşı örnek vererek açıklayınız.
3. Merkezi kuvvet potansiyeli $U(r) = -\frac{k}{r^n}$ için dairesel yörüngelerin kararlı kalabileceği maksimum $n$ değerini Bertrand teoremini ve etkin potansiyelin ikinci türevini kullanarak belirleyiniz.
4. Eylemsizlik tensörünün simetrik ve pozitif yarı tanımlı bir $3\times 3$ matris olmasının fiziksel sonuçlarını, asal eksenlerin dikliği ve asimetrik bir topacın orta ekseni etrafındaki dönme kararsızlığı (Tenis Raketi / Dzhanibekov teoremi) üzerinden açıklayınız.
5. Kanonik bir dönüşümün Poisson parantezlerini neden koruduğunu gösteriniz ve Liouville teoreminin istatistiksel mekanikteki faz uzayı yoğunluğu kavramına nasıl temel oluşturduğunu tartışınız.
