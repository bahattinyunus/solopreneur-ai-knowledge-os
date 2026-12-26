# Yarıiletken Fiziği

Bu ders notu, **Fizik Mühendisliği** lisans programının mikroelektronik, optoelektronik ve sensör teknolojileriyle doğrudan örtüşen çekirdek dersi **Yarıiletken Fiziği** için ders kapsamını, 14 haftalık programı, çekirdek denklemlerini, çözümlü problemini ve laboratuvar/simülasyon senaryosunu sunar.

## 1. Dersin Kapsamı, Ön Koşullar ve Öğrenme Çıktıları

Yarıiletken fiziği, katkılama (doping), sıcaklık, elektrik alan ve ışık uyarımı altında kristal yarıiletkenlerdeki elektron ve hollerin (deşiklerin) dengedeki ve denge dışı davranışlarını nicel olarak inceler. Bu bilgi; p-n eklemleri, güneş hücreleri, LED'ler, lazer diyotları, MOSFET/FinFET transistörleri, güç yarıiletkenleri ($\text{SiC}$, $\text{GaN}$) ve radyasyon dedektörlerinin tasarım ve karakterizasyonunda vazgeçilmezdir.

- **Ön Koşullar:** Katıhal Fiziği, Kuantum Mekaniğine Giriş, Termodinamik ve İstatistiksel Fizik.
- **Kredi / AKTS Önerisi:** 3+1 (Kuramsal + Aygıt Simülasyonu/Ölçüm) / 6 AKTS.

**Öğrenme Çıktıları:**
1. Doğrudan ($\text{GaAs}$, $\text{GaN}$) ve dolaylı ($\text{Si}$, $\text{Ge}$) bant aralıklı yarıiletkenlerin $E\text{--}k$ diyagramlarını karşılaştırarak optik soğurma ve ışıma verimliliklerini yorumlayabilir.
2. Etkin durum yoğunlukları ($N_c, N_v$), Fermi seviyesi ve yük nötrlüğü koşulundan öz ve katkılı yarıiletkenlerde taşıyıcı yoğunluklarını hesaplayabilir.
3. Sürüklenme-difüzyon denklemleri, Einstein bağıntısı ve süreklilik denklemiyle denge dışı taşıyıcı taşınımını ve yeniden birleşmeyi (SRH, ışınsal, Auger) modelleyebilir.
4. İdeal ve gerçek p-n eklemi, Schottky bariyeri ve MOS kapasitör/MOSFET yapılarında enerji bant diyagramlarını çizebilir ve $I\text{--}V$, $C\text{--}V$ karakteristiklerini türetebilir.
5. Düşük boyutlu yarıiletken yapıların (kuantum kuyusu, heteroyapı, 2DEG) modern optoelektronik ve yüksek frekans aygıtlarındaki rolünü değerlendirebilir.

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Alt Başlıklar ve Vurgu Noktaları | Uygulama / Laboratuvar |
| :--- | :--- | :--- | :--- |
| **1** | Kristal Yapı ve Bant Diyagramları | Elmas ve çinko sülfür yapıları, $\text{Si}$, $\text{Ge}$, $\text{GaAs}$, $\text{GaN}$, $\text{SiC}$ bant aralıkları | Bant aralığı-sıcaklık (Varshni) |
| **2** | Taşıyıcı İstatistiği ve Denge Yoğunluğu | Etkin kütle, $N_c$ ve $N_v$, Fermi–Dirac/Boltzmann yaklaşımı, kütle etki yasası | $n_i(T)$ Python hesabı |
| **3** | Katkılama ve Yük Nötrlüğü | Sığ/derin safsızlıklar, hidrojen benzeri donör modeli, donma/ekstrinsik/intrinsik bölgeler | $n(T)$ grafiği analizi |
| **4** | Sürüklenme (Drift) Taşınımı | Mobilite, örgü ve iyonize safsızlık saçılması, hız doygunluğu, Hall etkisi | Hall ölçümü veri analizi |
| **5** | Difüzyon ve Einstein Bağıntısı | Fick yasaları, gradyen katkılama, dahili elektrik alan, Einstein ilişkisi | Quasi-Fermi seviyeleri |
| **6** | Üretim ve Yeniden Birleşme | Optik üretim, ışınsal, Shockley–Read–Hall (SRH) ve Auger yeniden birleşmesi | Azınlık taşıyıcı ömrü |
| **7** | Süreklilik Denklemi | Haynes–Shockley deneyi, difüzyon uzunluğu, yüzey yeniden birleşme hızı | **Ara Sınav Haftası** |
| **8** | p-n Eklemi Dengesi | Tükenme yaklaşımı, dahili potansiyel $V_{bi}$, tükenme genişliği ve tepe alan | Bant diyagramı çizimi |
| **9** | p-n Eklemi Akım–Gerilim ($I\text{--}V$) | Shockley ideal diyot denklemi, idealite faktörü, tükenme bölgesi R/G akımı, delinme | Diyot $I\text{--}V$ / $C\text{--}V$ ölçümü |
| **10** | Metal–Yarıiletken Temasları | Schottky bariyeri, termoiyonik emisyon, omik temaslar ve Fermi seviyesi sabitlenmesi | Richardson grafiği |
| **11** | MOS Yapısı ve Kapasitans | Birikme, tükenme, evrilme; düz bant gerilimi $V_{FB}$, eşik gerilimi $V_T$ | Yüksek/düşük frekans $C\text{--}V$ |
| **12** | MOSFET Aygıt Fiziği | Uzun kanal modeli, doğrusal/doygunluk bölgeleri, alt-eşik eğimi, kısa kanal etkileri | Transfer eğrisi çıkarımı |
| **13** | Optoelektronik Aygıtlar | Fotodiyotlar, güneş hücresi ($V_{oc}, I_{sc}, FF, \eta$), LED ve çift heteroyapılı lazerler | Güneş pili $J\text{--}V$ analizi |
| **14** | Geniş Bant Aralıklı ve Nanoboyut Aygıtlar | $\text{SiC}/\text{GaN}$ güç aygıtları, HEMT/2DEG, kuantum kuyusu, FinFET/GAA | **Genel Değerlendirme** |

## 3. Çekirdek Denklemler

**Denge taşıyıcı yoğunlukları ve kütle etki yasası:** Dejenere olmayan yarıiletkenlerde ($E_c - E_F \gg k_B T$, $E_F - E_v \gg k_B T$):

$$n_0 = N_c \exp\!\left(-\frac{E_c - E_F}{k_B T}\right), \qquad p_0 = N_v \exp\!\left(-\frac{E_F - E_v}{k_B T}\right), \qquad n_0 p_0 = n_i^2 = N_c N_v \exp\!\left(-\frac{E_g}{k_B T}\right)$$

**Sürüklenme–difüzyon akım yoğunlukları ve Einstein bağıntısı:**

$$J_n = q n \mu_n E + q D_n \frac{dn}{dx}, \qquad J_p = q p \mu_p E - q D_p \frac{dp}{dx}, \qquad \frac{D_n}{\mu_n} = \frac{D_p}{\mu_p} = \frac{k_B T}{q} = V_T$$

**Ani (abrupt) p-n eklemi tükenme parametreleri:** Akseptör $N_a$ ve donör $N_d$ yoğunlukları için ters gerilim $V_R$ altında ($V = -V_R$):

$$V_{bi} = \frac{k_B T}{q}\ln\!\left(\frac{N_a N_d}{n_i^2}\right), \qquad W = \sqrt{\frac{2\varepsilon_s}{q}\left(\frac{1}{N_a} + \frac{1}{N_d}\right)(V_{bi} - V_a)}$$

Eklem kapasitansı $C_j = \frac{\varepsilon_s A}{W}$ olduğundan $1/C_j^2$ — $V_R$ grafiği doğrusal olup kesim noktası $V_{bi}$ değerini, eğimi ise katkı profilini verir.

**Shockley ideal diyot denklemi:**

$$J = J_0\left[\exp\!\left(\frac{qV_a}{n_{\text{id}} k_B T}\right) - 1\right], \qquad J_0 = q n_i^2 \left(\frac{D_n}{L_n N_a} + \frac{D_p}{L_p N_d}\right)$$

Burada $L_n = \sqrt{D_n \tau_n}$, $L_p = \sqrt{D_p \tau_p}$ azınlık taşıyıcı difüzyon uzunluklarıdır.

**Güneş hücresi güç dönüşüm verimliliği:** Gelen güneş ışınım gücü yoğunluğu $P_{\text{in}}$ (AM1.5G için $1000\,\text{W/m}^2$):

$$FF = \frac{V_{mp} J_{mp}}{V_{oc} J_{sc}}, \qquad \eta = \frac{V_{oc} J_{sc} FF}{P_{\text{in}}}, \qquad V_{oc} \approx \frac{k_B T}{q}\ln\!\left(\frac{J_L}{J_0} + 1\right)$$

## 4. Çözümlü Fizik Problemi

**Problem:** $T = 300\,\text{K}$ sıcaklığında çalışan ani bir silisyum ($\text{Si}$) $p^+n$ eklemi verilmiştir. Parametreler: $N_a = 10^{19}\,\text{cm}^{-3}$, $N_d = 10^{16}\,\text{cm}^{-3}$, $n_i = 1.0 \times 10^{10}\,\text{cm}^{-3}$, $\varepsilon_r = 11.7$, $\varepsilon_0 = 8.854\times 10^{-14}\,\text{F/cm}$, $k_B T/q = 0.02585\,\text{V}$, $q = 1.602\times 10^{-19}\,\text{C}$.
1. Eklemin dahili potansiyelini ($V_{bi}$), denge durumundaki ($V_a = 0$) toplam tükenme genişliğini ($W$), $p$ ve $n$ taraflarındaki yayılımları ($x_p, x_n$) ve maksimum elektrik alanı ($|\mathcal{E}_{\max}|$) hesaplayınız.
2. Ters kutuplama $V_R = 5\,\text{V}$ uygulandığında birim alan eklem kapasitansını ($C'_j$, $\text{nF/cm}^2$) belirleyiniz.

**Çözüm:**
**1. Denge tükenme parametreleri:**

$$V_{bi} = 0.02585 \ln\!\left(\frac{10^{19} \times 10^{16}}{(10^{10})^2}\right) = 0.02585 \ln(10^{15}) = 0.02585 \times 34.539 \approx 0.893\,\text{V}$$

Silisyumun geçirgenliği $\varepsilon_s = 11.7 \times 8.854\times 10^{-14} = 1.036\times 10^{-12}\,\text{F/cm}$. $N_a \gg N_d$ olduğundan $\frac{1}{N_a} + \frac{1}{N_d} \approx \frac{1}{N_d} = 10^{-16}\,\text{cm}^3$ yaklaşımı geçerlidir:

$$W = \sqrt{\frac{2 \times 1.036\times 10^{-12} \times 0.893}{1.602\times 10^{-19} \times 10^{16}}} = \sqrt{1.155 \times 10^{-9}} \approx 3.40 \times 10^{-5}\,\text{cm} = 0.340\,\mu\text{m}$$

Yük dengesi $N_a x_p = N_d x_n$ gereği tükenme bölgesi neredeyse tamamen hafif katkılı $n$-tarafına uzanır:

$$x_n \approx 0.340\,\mu\text{m}, \qquad x_p = x_n \frac{N_d}{N_a} = 0.340\,\mu\text{m} \times 10^{-3} = 0.34\,\text{nm}$$

Metalürjik eklemdeki ($x = 0$) tepe elektrik alan büyüklüğü:

$$|\mathcal{E}_{\max}| = \frac{q N_d x_n}{\varepsilon_s} = \frac{2 V_{bi}}{W} = \frac{2 \times 0.893}{3.40 \times 10^{-5}} \approx 5.25 \times 10^4\,\text{V/cm}$$

(Bu alan silisyumun çığ delinme eşiği olan $\sim 3\text{--}4\times 10^5\,\text{V/cm}$ değerinin oldukça altındadır.)

**2. Ters kutuplamada eklem kapasitansı ($V_a = -5\,\text{V}$):**

$$W(5\,\text{V}) = W(0)\sqrt{\frac{V_{bi} + V_R}{V_{bi}}} = 0.340\,\mu\text{m} \times \sqrt{\frac{5.893}{0.893}} \approx 0.873\,\mu\text{m}$$

$$C'_j = \frac{\varepsilon_s}{W(5\,\text{V})} = \frac{1.036\times 10^{-12}\,\text{F/cm}}{8.73\times 10^{-5}\,\text{cm}} \approx 1.187 \times 10^{-8}\,\text{F/cm}^2 = 11.87\,\text{nF/cm}^2$$

## 5. Deneysel ve Hesaplamalı Laboratuvar Senaryosu

**Senaryo:** *Sıcaklığa Bağlı Diyot $I\text{--}V$ ve $C\text{--}V$ Karakterizasyonu ile Bant Aralığı Tayini*

- **Amaç:** Ticari bir $\text{Si}$ p-n diyodunun $250\text{--}370\,\text{K}$ aralığında ileri/ters $I\text{--}V$ eğrilerini ve $1\,\text{MHz}$ frekansında $C\text{--}V$ profilini ölçerek idealite faktörünü ($n_{\text{id}}$), doygunluk akımını ($I_0(T)$), silisyumun bant aralığını ($E_g$), $V_{bi}$ değerini ve katkı yoğunluğunu ($N_d$) deneysel olarak çıkarmak.
- **Ekipman:** Kaynak-ölçüm ünitesi (SMU), LCR metre ($1\,\text{MHz}$), Peltier kontrollü numune tutucu, Pt100 sıcaklık sensörü, Python (`numpy`, `scipy`).
- **Uygulama Adımları:**
  1. $250, 275, 300, 325, 350\,\text{K}$ sabit sıcaklıklarında $\ln(I)$ — $V$ ileri kutuplama eğrileri kaydedilir.
  2. Doğrusal bölgenin eğiminden $n_{\text{id}} = \frac{q}{k_B T} \left(\frac{d\ln I}{dV}\right)^{-1}$ ve düşey eksen kesiminden $I_0(T)$ belirlenir; seri direnç sapması ($V > 0.7\,\text{V}$) not edilir.
  3. $\ln(I_0 / T^3)$ — $1/(k_B T)$ Arrhenius grafiğinin eğiminden etkin bant aralığı $E_g(0)$ elde edilir (baskın yeniden birleşme durumunda $E_g/2$ çıktığı tartışılır).
  4. $C\text{--}V$ ölçümü $V_R = 0\text{--}10\,\text{V}$ aralığında yapılır; $1/C^2$ — $V_R$ grafiğinin doğrusallığı incelenerek ani eklem mi yoksa kademeli eklem mi olduğu test edilir.
- **Raporlama Çıktısı:** Yarı-logaritmik $I\text{--}V$ ailesi, Arrhenius doğrulama grafiği, $1/C^2\text{--}V_R$ katkı profili analizi ve hata bütçesi.

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Sze, S. M., & Ng, K. K. (2006). *Physics of Semiconductor Devices* (3rd ed.). Wiley.
- Neamen, D. A. (2012). *Semiconductor Physics and Devices: Basic Principles* (4th ed.). McGraw-Hill.
- Streetman, B. G., & Banerjee, S. K. (2015). *Solid State Electronic Devices* (7th ed.). Pearson.
- Pierret, R. F. (1996). *Semiconductor Device Fundamentals*. Addison-Wesley.
- Grundmann, M. (2016). *The Physics of Semiconductors* (3rd ed.). Springer.
- Hu, C. (2010). *Modern Semiconductor Devices for Integrated Circuits*. Pearson.

## 7. Öz-Değerlendirme Soruları

1. Yüksek verimli LED ve lazer diyotlarında neden doğrudan bant aralıklı ($\text{GaAs}$, $\text{InGaN}$) malzemeler tercih edilirken, dolaylı bant aralıklı $\text{Si}$ aynı verimde ışık yayamaz? Enerji ve kristal momentum korunumu üzerinden açıklayınız.
2. Katkılı bir yarıiletkenin taşıyıcı yoğunluğu $n(T)$ grafiğindeki donma (freeze-out), ekstrinsik ve intrinsik bölgeleri fiziksel mekanizmalarıyla çizip yorumlayınız; yüksek sıcaklık çalışan güç aygıtlarında neden geniş bant aralıklı ($\text{SiC}$, $\text{GaN}$) malzemeler zorunludur?
3. İdeal bir p-n ekleminde idealite faktörünün $n_{\text{id}} = 1$ ve $n_{\text{id}} = 2$ değerleri hangi baskın akım mekanizmalarına işaret eder? Düşük ileri gerilimde $n_{\text{id}} \approx 2$ gözlenmesinin nedenini açıklayınız.
4. Güneş hücresinde bant aralığı arttıkça açık devre gerilimi ($V_{oc}$) artmasına rağmen kısa devre akımı ($J_{sc}$) neden azalır? Shockley–Queisser limitinin yaklaşık $1.1\text{--}1.4\,\text{eV}$ civarında zirve yapmasının fiziksel sebebini tartışınız.
5. MOS yapısında ters frekans (yüksek frekans vs. düşük frekans) $C\text{--}V$ eğrilerinin evrilme (inversion) bölgesinde neden farklılaştığını azınlık taşıyıcı üretim-yeniden birleşme zaman sabiti üzerinden açıklayınız.
