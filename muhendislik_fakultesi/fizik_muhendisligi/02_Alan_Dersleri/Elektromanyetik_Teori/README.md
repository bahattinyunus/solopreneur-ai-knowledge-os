# Elektromanyetik Teori

Bu ders notu, **Fizik Mühendisliği** lisans programının temel direklerinden biri olan **Elektromanyetik Teori** dersinin statik ve dinamik alan kuramından Maxwell denklemlerine, dalga kılavuzlarından ışıma teorisi ve özel göreliliğe uzanan kapsamını, 14 haftalık programını, çekirdek denklemlerini, çözümlü problemini ve laboratuvar/simülasyon senaryosunu sunar.

## 1. Dersin Kapsamı, Ön Koşullar ve Öğrenme Çıktıları

Elektromanyetik teori, elektrik ve manyetik alanların yükler ve akımlarla etkileşimini vektör analizi ve kısmi diferansiyel denklemler çerçevesinde birleştiren temel alan kuramıdır. Anten tasarımı, mikrodalga mühendisliği, plazma fiziği, optik/fotonik, hızlandırıcı teknolojileri, tıbbi görüntüleme (MRI) ve elektromanyetik uyumluluk (EMC) disiplinlerinin tamamı bu dersin prensiplerine dayanır.

- **Ön Koşullar:** Fizik II (Elektrik ve Manyetizma), Vektör Analizi / Kalkülüs III, Diferansiyel Denklemler.
- **Kredi / AKTS Önerisi:** 4+0 (Kuramsal + Problem Oturumu) / 6 AKTS.

**Öğrenme Çıktıları:**
1. Laplace ve Poisson denklemlerini değişkenlere ayırma, görüntüler yöntemi ve multipol açılımıyla çözerek sınır değerli elektrostatik problemleri analiz edebilir.
2. Dielektrik ve manyetik malzemelerde bağlı yük/akım yoğunluklarını, $\mathbf{D}$ ve $\mathbf{H}$ yardımcı alanlarını ve arayüz sınır koşullarını uygulayabilir.
3. Maxwell denklemlerinden elektromanyetik dalga denklemini, Poynting teoremini ve iletken/yalıtkan ortamlarda yayılım parametrelerini türetebilir.
4. Dikdörtgen dalga kılavuzlarında TE/TM modlarını, kesim frekanslarını ve grup/faz hızlarını hesaplayabilir.
5. Gecikmiş potansiyeller üzerinden elektrik dipol ışımasını ve dört-vektör notasyonunda Maxwell denklemlerinin Lorentz kovaryansını ifade edebilir.

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Alt Başlıklar ve Vurgu Noktaları | Uygulama / Laboratuvar |
| :--- | :--- | :--- | :--- |
| **1** | Vektör Analizi ve Dirac Delta | Gradyen, diverjans, rotasyonel, Gauss/Stokes teoremleri, Helmholtz ayrışımı | Eğrisel koordinat işlemleri |
| **2** | Elektrostatik ve Potansiyel | Gauss yasası, skaler potansiyel, elektrostatik enerji, iletkenler ve kapasitans | Sayısal Poisson çözücüsü |
| **3** | Sınır Değer Problemleri | Teklik teoremi, görüntüler yöntemi, kartezyen/küresel/silindirik değişken ayırma | Legendre açılımı uygulaması |
| **4** | Multipol Açılımı ve Dielektrikler | Elektrik dipol/kuadrupol, polarizasyon $\mathbf{P}$, bağlı yükler, $\mathbf{D}$ alanı ve sınır koşulları | Dielektrik kapasitör analizi |
| **5** | Manyetostatik | Lorentz kuvveti, Biot–Savart ve Ampère yasaları, vektör potansiyeli $\mathbf{A}$, ayar değişmezliği | Helmholtz bobini alanı |
| **6** | Maddede Manyetik Alanlar | Mıknatıslanma $\mathbf{M}$, bağlı akımlar, $\mathbf{H}$ alanı, dia/para/ferromanyetik sınır koşulları | Manyetik devre analizi |
| **7** | Elektrodinamik ve Maxwell Denklemleri | Faraday yasası, öz/karşılıklı indüktans, yer değiştirme akımı | **Ara Sınav Haftası** |
| **8** | Korunum Yasaları | Yük korunumu, Poynting teoremi, Maxwell gerilim tensörü, elektromanyetik momentum | Işınım basıncı hesabı |
| **9** | Elektromanyetik Dalgalar | Boşlukta/dielektrikte düzlem dalgalar, iletkenlerde zayıflama ve deri derinliği | Dispersiyon ve polarizasyon |
| **10** | Yansıma, Geçirme ve Kılavuzlar | Fresnel denklemleri, dikdörtgen dalga kılavuzlarında TE/TM modları, rezonatör boşlukları | Mod profili görselleştirme |
| **11** | Potansiyeller ve Ayar Dönüşümleri | Coulomb ve Lorenz ayarları, gecikmiş (retarded) potansiyeller, Jefimenko denklemleri | Potansiyel doğrulama |
| **12** | Elektromanyetik Işıma | Elektrik dipol ışıması, Larmor formülü, manyetik dipol, kısa/yarım dalga antenler | Işıma diyagramı çizimi |
| **13** | Elektrodinamik ve Özel Görelilik | Lorentz dönüşümleri, dört-vektörler, elektromanyetik alan tensörü $F^{\mu\nu}$ | Hareketli yük alanı |
| **14** | Modern Uygulamalar | Plazma frekansı, metamalzemeler, senkrotron ışımasına giriş | **Genel Değerlendirme** |

## 3. Çekirdek Denklemler

**Makroskopik Maxwell denklemleri (SI birimleri):**

$$\nabla \cdot \mathbf{D} = \rho_f, \qquad \nabla \cdot \mathbf{B} = 0$$

$$\nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t}, \qquad \nabla \times \mathbf{H} = \mathbf{J}_f + \frac{\partial \mathbf{D}}{\partial t}$$

Doğrusal, izotropik ve homojen ortamlarda bünye bağıntıları $\mathbf{D} = \varepsilon\mathbf{E}$, $\mathbf{B} = \mu\mathbf{H}$ ve $\mathbf{J}_f = \sigma\mathbf{E}$ şeklindedir.

**Poynting teoremi (enerji korunumu):**

$$\frac{\partial u}{\partial t} + \nabla \cdot \mathbf{S} = -\mathbf{E} \cdot \mathbf{J}_f, \qquad u = \frac{1}{2}(\mathbf{E}\cdot\mathbf{D} + \mathbf{B}\cdot\mathbf{H}), \qquad \mathbf{S} = \mathbf{E} \times \mathbf{H}$$

**İletken ortamda dalga sayısı ve deri derinliği:** İyi iletken limitinde ($\sigma \gg \omega\varepsilon$):

$$\tilde{k} = k + i\kappa \approx \sqrt{\frac{\omega\mu\sigma}{2}}(1 + i), \qquad \delta = \frac{1}{\kappa} \approx \sqrt{\frac{2}{\omega\mu\sigma}}$$

**Dikdörtgen dalga kılavuzu (boyutlar $a \times b$) kesim frekansı ve faz/grup hızları:**

$$f_{c,mn} = \frac{1}{2\sqrt{\mu\varepsilon}}\sqrt{\left(\frac{m}{a}\right)^2 + \left(\frac{n}{b}\right)^2}, \qquad v_p = \frac{v}{\sqrt{1 - (f_c/f)^2}}, \qquad v_g = v\sqrt{1 - (f_c/f)^2}$$

**Lorenz ayarında gecikmiş potansiyeller ve elektrik dipol ışıma gücü:**

$$\nabla^2 V - \frac{1}{c^2}\frac{\partial^2 V}{\partial t^2} = -\frac{\rho}{\varepsilon_0}, \qquad \nabla^2 \mathbf{A} - \frac{1}{c^2}\frac{\partial^2 \mathbf{A}}{\partial t^2} = -\mu_0 \mathbf{J}$$

$$\langle P_{\text{dipol}} \rangle = \frac{\mu_0 p_0^2 \omega^4}{12\pi c}$$

**Kovaryant Maxwell denklemleri:** Alan tensörü $F^{\mu\nu} = \partial^\mu A^\nu - \partial^\nu A^\mu$ ile:

$$\partial_\mu F^{\mu\nu} = \mu_0 J^\nu, \qquad \partial_\mu \tilde{F}^{\mu\nu} = 0$$

## 4. Çözümlü Fizik Problemi

**Problem:** İç boyutları $a = 2.286\,\text{cm}$ ve $b = 1.016\,\text{cm}$ olan hava dolgulu bir X-bandı (WR-90) dikdörtgen dalga kılavuzu ideal iletken duvarlara sahiptir.
1. İlk üç yayınım modunun ($\text{TE}_{10}$, $\text{TE}_{20}$, $\text{TE}_{01}$) kesim frekanslarını ($f_c$) hesaplayınız.
2. Yalnızca baskın modun ($\text{TE}_{10}$) yayılmasına izin veren frekans çalışma bandını belirtiniz.
3. Kılavuz $f = 10\,\text{GHz}$ frekansında çalıştırıldığında kılavuz dalga boyunu ($\lambda_g$), faz hızını ($v_p$), grup hızını ($v_g$) ve $\text{TE}_{10}$ mod dalga empedansını ($Z_{\text{TE}}$) bulunuz.
4. Duvarlar bakırdan ($\sigma = 5.8 \times 10^7\,\text{S/m}$, $\mu \approx \mu_0$) yapılmışsa $10\,\text{GHz}$'de deri derinliğini ($\delta$) hesaplayınız.

**Çözüm:**
**1. Kesim frekansları:** Hava için $v = c \approx 3.00\times 10^8\,\text{m/s}$. $a = 0.02286\,\text{m}$, $b = 0.01016\,\text{m}$ kullanılarak:

$$f_{c,10} = \frac{c}{2a} = \frac{3.00\times 10^8}{2 \times 0.02286} \approx 6.56\,\text{GHz}$$

$$f_{c,20} = \frac{c}{a} = 2 f_{c,10} \approx 13.12\,\text{GHz}$$

$$f_{c,01} = \frac{c}{2b} = \frac{3.00\times 10^8}{2 \times 0.01016} \approx 14.76\,\text{GHz}$$

(Not: $\text{TM}_{mn}$ modları yalnızca $m \ge 1, n \ge 1$ için var olduğundan en düşük TM modu $\text{TM}_{11}$'dir: $f_{c,11} = \sqrt{f_{c,10}^2 + f_{c,01}^2} \approx 16.15\,\text{GHz}$.)

**2. Tek mod çalışma bandı:** Yalnızca baskın $\text{TE}_{10}$ modunun yayılabilmesi için $f_{c,10} < f < f_{c,20}$ gerekir; yani teorik tek mod aralığı **$6.56\,\text{GHz} < f < 13.12\,\text{GHz}$**'dir (ticari WR-90 kılavuzları düşük kayıp ve güvenlik marjı ile $8.2\text{--}12.4\,\text{GHz}$ aralığında derecelendirilir).

**3. $f = 10\,\text{GHz}$ yayılım parametreleri:** Boş uzay dalga boyu $\lambda_0 = c/f = 3.00\,\text{cm}$ ve $f_c/f = 6.56/10 = 0.656$:

$$\sqrt{1 - (f_c/f)^2} = \sqrt{1 - (0.656)^2} = \sqrt{0.5697} \approx 0.7548$$

$$\lambda_g = \frac{\lambda_0}{\sqrt{1 - (f_c/f)^2}} = \frac{3.00\,\text{cm}}{0.7548} \approx 3.97\,\text{cm}$$

$$v_p = \frac{c}{0.7548} \approx 3.97 \times 10^8\,\text{m/s} > c, \qquad v_g = c \times 0.7548 \approx 2.26 \times 10^8\,\text{m/s} < c$$

(Enerji ve bilgi $v_g$ hızıyla taşındığından özel görelilik ihlal edilmez; ayrıca $v_p v_g = c^2$ sağlanır.)

$\text{TE}_{10}$ dalga empedansı ($\eta_0 = \sqrt{\mu_0/\varepsilon_0} \approx 376.7\,\Omega$):

$$Z_{\text{TE}} = \frac{\eta_0}{\sqrt{1 - (f_c/f)^2}} = \frac{376.7}{0.7548} \approx 499.1\,\Omega$$

**4. Bakır duvar deri derinliği ($f = 10\,\text{GHz}$):**

$$\delta = \sqrt{\frac{1}{\pi f \mu_0 \sigma}} = \sqrt{\frac{1}{\pi (10^{10})(4\pi\times 10^{-7})(5.8\times 10^7)}} \approx 6.61 \times 10^{-7}\,\text{m} = 0.661\,\mu\text{m}$$

Bu nedenle mikrodalga bileşenlerde yalnızca birkaç mikrometre kalınlığında gümüş veya altın kaplama, tüm yüzey akımını düşük kayıpla taşımak için yeterlidir.

## 5. Deneysel ve Hesaplamalı Laboratuvar Senaryosu

**Senaryo:** *X-Bandı Mikrodalga Dalga Kılavuzunda Duran Dalga ve Deri Derinliği/Zayıflama Simülasyonu*

- **Amaç:** WR-90 dalga kılavuzunda Gunn diyot kaynağı ($9\text{--}10\,\text{GHz}$) ve yarıklı hat (slotted line) probu kullanarak kılavuz dalga boyunu ($\lambda_g$), duran dalga oranını (VSWR) ve bilinmeyen bir dielektrik levhanın göreli geçirgenliğini ($\varepsilon_r$) deneysel olarak ölçmek; ardından 2B FDTD/Python simülasyonuyla $\text{TE}_{10}$ alan dağılımını görselleştirmek.
- **Ekipman ve Yazılım:** Gunn osilatör, izolatör, zayıflatıcı, yarıklı ölçüm hattı, kristal dedektör, SWR metre, kısa devre plakası, Python (`numpy`, `matplotlib`).
- **Uygulama Adımları:**
  1. Kılavuz sonuna kısa devre plakası bağlanır; ardışık iki minimum arasındaki mesafe ölçülerek $\lambda_g = 2\Delta z_{\min}$ bulunur.
  2. $\frac{1}{\lambda_0^2} = \frac{1}{\lambda_g^2} + \frac{1}{(2a)^2}$ bağıntısından osilatörün serbest uzay dalga boyu ve çalışma frekansı hesaplanır.
  3. Uyumlu yük ve teflon levha sonlandırmaları için $V_{\max}/V_{\min}$ oranı ölçülerek VSWR ve yansıma katsayısı $|\Gamma| = \frac{\text{VSWR}-1}{\text{VSWR}+1}$ belirlenir.
  4. Python'da $E_y(x,z,t)$ ve $H_x, H_z$ alan bileşenlerinin anlık vektör haritası ve yüzey akımı yoğunluğu çizilir.
- **Raporlama Çıktısı:** $\lambda_g$ hata analizi, Smith abakı üzerinde empedans gösterimi, $\text{TE}_{10}$ mod animasyonu veya kesit grafikleri ve belirsizlik bütçesi.

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Griffiths, D. J. (2017). *Introduction to Electrodynamics* (4th ed.). Cambridge University Press.
- Jackson, J. D. (1998). *Classical Electrodynamics* (3rd ed.). Wiley.
- Pozar, D. M. (2011). *Microwave Engineering* (4th ed.). Wiley.
- Zangwill, A. (2012). *Modern Electrodynamics*. Cambridge University Press.
- Purcell, E. M., & Morin, D. J. (2013). *Electricity and Magnetism* (3rd ed.). Cambridge University Press.
- Balanis, C. A. (2016). *Antenna Theory: Analysis and Design* (4th ed.). Wiley.

## 7. Öz-Değerlendirme Soruları

1. Maxwell denklemlerinde Ampère yasasına $\mu_0 \varepsilon_0 \frac{\partial \mathbf{E}}{\partial t}$ yer değiştirme akımı teriminin eklenmesi neden süreklilik denkleminin sağlanması ve elektromanyetik dalgaların öngörülmesi açısından zorunludur?
2. Bir dielektrik-dielektrik arayüzünde $\mathbf{E}$, $\mathbf{D}$, $\mathbf{B}$ ve $\mathbf{H}$ alanlarının teğetsel ve normal bileşenleri için sınır koşullarını Maxwell'in integral formlarından türetiniz.
3. Görüntüler yönteminin geçerli olması için orijinal bölgedeki potansiyel dağılımının tekliğinin neden teklik teoremiyle garanti altına alındığını açıklayınız.
4. Rayleigh saçılmasında gökyüzünün neden mavi, gün batımının ise kırmızı göründüğünü elektrik dipol ışıma gücünün $\omega^4$ bağımlılığı üzerinden nicel olarak tartışınız.
5. Dört-potansiyel $A^\mu = (V/c, \mathbf{A})$ ve Lorenz ayar koşulu $\partial_\mu A^\mu = 0$ altında dalga denkleminin neden tüm eylemsiz referans çerçevelerinde aynı biçimi koruduğunu açıklayınız.
