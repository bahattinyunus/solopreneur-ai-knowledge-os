# Nükleer Fizik Prensipleri

Bu ders notu, **Fizik Mühendisliği** lisans programında madde çekirdeğinin yapısını, radyoaktif dönüşümleri, radyasyon-madde etkileşimini, algılama yöntemlerini ve nükleer enerji/tıp uygulamalarını ele alan **Nükleer Fizik Prensipleri** dersinin kapsamını, 14 haftalık programını, çekirdek denklemlerini, çözümlü problemini ve laboratuvar senaryosunu sunar.

## 1. Dersin Kapsamı, Ön Koşullar ve Öğrenme Çıktıları

Nükleer fizik, femtometre ($10^{-15}\,\text{m}$) ölçeğinde güçlü ve zayıf nükleer etkileşimlerle bağlı proton ve nötron sistemlerini inceler. Nükleer enerji reaktörleri, tıbbi görüntüleme (PET, SPECT), radyoterapi, radyokarbon tarihleme, nötron aktivasyon analizi, uzay radyasyon dayanıklılığı ve endüstriyel tahribatsız muayene alanları doğrudan bu dersin bilimsel ve nicel altyapısını kullanır.

- **Ön Koşullar:** Kuantum Mekaniğine Giriş, Modern Fizik, Elektromanyetik Teori, İstatistiksel Fizik.
- **Kredi / AKTS Önerisi:** 3+1 (Kuramsal + Radyasyon Algılama/Simülasyon) / 5 AKTS.

**Öğrenme Çıktıları:**
1. Sıvı damlası (yarı-ampirik kütle formülü) ve kabuk modelleriyle çekirdek bağlanma enerjilerini, sihirli sayıları ve kararlılık vadisini açıklayabilir.
2. $\alpha$, $\beta^\pm$, elektron yakalama ve $\gamma$ bozunumlarının kinematiğini, $Q$-değerlerini, seçim kurallarını ve bozunum zinciri (Bateman) denklemlerini çözebilir.
3. Ağır yüklü parçacıklar, elektronlar, gama ışınları ve nötronların maddeyle etkileşim mekanizmalarını (Bethe–Bloch, fotoelektrik, Compton, çift oluşumu, tesir kesiti) hesaplayabilir.
4. Gazlı (GM, orantılı), sintilasyon ($\text{NaI(Tl)}$) ve yarıiletken ($\text{HPGe}$) dedektörlerin enerji çözünürlüğü, verimlilik ve ölü zaman analizlerini yapabilir.
5. Fisyon ve füzyon reaksiyonlarında enerji dengesini, kritik kütle koşulunu ve temel radyasyon zırhlama/dozimetri hesaplarını (ALARA) gerçekleştirebilir.

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Alt Başlıklar ve Vurgu Noktaları | Uygulama / Laboratuvar |
| :--- | :--- | :--- | :--- |
| **1** | Çekirdeğin Temel Özellikleri | Yarıçap ($R = R_0 A^{1/3}$), kütle, yoğunluk, nükleer spin, manyetik/kuadrupol moment | Çekirdek haritası (Chart of Nuclides) |
| **2** | Bağlanma Enerjisi ve Kütle Formülü | Kütle kusuru, Bethe–Weizsäcker yarı-ampirik kütle formülü, fisyon/füzyon motivasyonu | $B/A$ Python grafiği |
| **3** | Nükleer Kuvvet ve Döteron | Yukawa potansiyeli, izospin, tensör kuvveti, döteron bağlı durumu | Mesafe-kuvvet analizi |
| **4** | Çekirdek Modelleri | Fermi gazı modeli, kabuk modeli, spin-yörünge eşleşmesi, sihirli sayılar | Spin-parite tahminleri |
| **5** | Radyoaktivite Kinetiği | Bozunum yasası, yarı ömür, aktivite (Bq/Ci), seküler ve geçici denge, Bateman | Zincir bozunum çözümü |
| **6** | Alfa ve Beta Bozunumu | Gamow tünelleme teorisi, Geiger–Nuttall kuralı, Fermi $\beta$ teorisi, nötrino | Kurie grafiği yorumu |
| **7** | Gama Bozunumu | Çok-kutuplu (E/M) geçişler, Weisskopf kestirimi, iç dönüşüm, Mössbauer etkisi | **Ara Sınav Haftası** |
| **8** | Nükleer Reaksiyonlar | $Q$-değeri, eşik enerjisi, bileşik çekirdek, rezonanslar, tesir kesiti (barn) | Breit–Wigner analizi |
| **9** | Radyasyon–Madde Etkileşimi I | Bethe–Bloch durdurma gücü, Bragg piki, Bremsstrahlung, menzil hesabı | Proton Bragg eğrisi |
| **10** | Radyasyon–Madde Etkileşimi II | Fotoelektrik, Compton, çift oluşumu, lineer zayıflama $\mu$, HVL/TVL zırhlama | Pb zırhlama deneyi |
| **11** | Nükleer Dedektörler ve Elektronik | İyonizasyon odası, GM tüpü, $\text{NaI(Tl)}$ ve $\text{HPGe}$, FWHM, ölü zaman | Gama spektroskopisi |
| **12** | Nötron Fiziği ve Fisyon | Nötron tesir kesiti, termalizasyon, sıvı damlasında fisyon bariyeri, 4-faktör formülü | Kritik reaktör hesabı |
| **13** | Nükleer Füzyon ve Astrofizik | Coulomb bariyeri, Lawson kriteri, p-p zinciri, CNO döngüsü, D–T füzyonu | Enerji kazanç ($Q_{\text{fus}}$) |
| **14** | Dozimetri, Güvenlik ve Uygulamalar | Absorbe/eşdeğer/etkin doz (Gy, Sv), ALARA, PET/SPECT ve BNCT | **Genel Değerlendirme** |

## 3. Çekirdek Denklemler

**Yarı-ampirik kütle formülü (Bethe–Weizsäcker):**

$$B(Z, A) = a_v A - a_s A^{2/3} - a_c \frac{Z(Z-1)}{A^{1/3}} - a_{\text{sym}} \frac{(A - 2Z)^2}{A} + \delta(A, Z)$$

**Radyoaktif bozunum, aktivite ve ortalama ömür:**

$$N(t) = N_0 e^{-\lambda t}, \qquad A(t) = \left|\frac{dN}{dt}\right| = \lambda N(t), \qquad T_{1/2} = \frac{\ln 2}{\lambda} = \tau \ln 2$$

**İki basamaklı ardışık bozunum ($1 \to 2 \to 3$, başlangıçta $N_2(0)=0$):**

$$N_2(t) = N_1(0)\frac{\lambda_1}{\lambda_2 - \lambda_1}\left(e^{-\lambda_1 t} - e^{-\lambda_2 t}\right)$$

**Foton zayıflaması ve yarı/onda bir değer kalınlığı (HVL / TVL):**

$$I(x) = I_0 e^{-\mu x}, \qquad \text{HVL} = \frac{\ln 2}{\mu}, \qquad \text{TVL} = \frac{\ln 10}{\mu}$$

**Compton saçılması dalga boyu kayması:**

$$\lambda' - \lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad E_\gamma' = \frac{E_\gamma}{1 + \frac{E_\gamma}{m_e c^2}(1 - \cos\theta)}$$

**Termal nötron reaksiyon hızı ve makroskopik tesir kesiti:** Hedef atom sayı yoğunluğu $N$ ve mikroskopik tesir kesiti $\sigma$ (1 barn $= 10^{-28}\,\text{m}^2$) için:

$$\Sigma = N\sigma = \frac{\rho N_A}{M}\sigma, \qquad R = \Sigma \phi, \qquad \lambda_{\text{mfp}} = \frac{1}{\Sigma}$$

## 4. Çözümlü Fizik Problemi

**Problem:** $^{137}\text{Cs}$ radyoizotopu ($T_{1/2} = 30.17\,\text{yıl}$) $\beta^-$ bozunumu ile %94.4 olasılıkla $^{137m}\text{Ba}$ uyarılmış durumuna ($T_{1/2} = 2.55\,\text{dakika}$) geçer ve ardından $E_\gamma = 661.7\,\text{keV}$ enerjili gama fotonu yayar. Başlangıçta aktivitesi $A_0 = 370\,\text{kBq}$ ($10\,\mu\text{Ci}$) olan bir $^{137}\text{Cs}$ kaynağı verilmiştir.
1. Kaynağın bozunum sabitini ($\lambda$, $\text{s}^{-1}$) ve başlangıçtaki $^{137}\text{Cs}$ çekirdek sayısını ($N_0$) hesaplayınız.
2. Bu $661.7\,\text{keV}$ gama fotonu için Compton kenarı enerjisini ($E_C$) ve geri saçılma (backscatter) pik enerjisini ($E_b$) bulunuz.
3. Kurşun ($\text{Pb}$, $\rho = 11.34\,\text{g/cm}^3$) için $661.7\,\text{keV}$ enerjide kütle zayıflama katsayısı $\mu/\rho \approx 0.110\,\text{cm}^2/\text{g}$ olarak verilmiştir. Dar demet geometrisinde foton şiddetini 100 kat azaltmak için gereken minimum kurşun kalınlığını hesaplayınız.

**Çözüm:**
**1. Bozunum sabiti ve çekirdek sayısı:** $1\,\text{yıl} = 3.1557 \times 10^7\,\text{s}$ alınırsa $T_{1/2} = 30.17 \times 3.1557\times 10^7 \approx 9.521 \times 10^8\,\text{s}$:

$$\lambda = \frac{\ln 2}{T_{1/2}} = \frac{0.69315}{9.521\times 10^8\,\text{s}} \approx 7.280 \times 10^{-10}\,\text{s}^{-1}$$

$$N_0 = \frac{A_0}{\lambda} = \frac{3.70\times 10^5\,\text{s}^{-1}}{7.280\times 10^{-10}\,\text{s}^{-1}} \approx 5.08 \times 10^{14}\text{ çekirdek}$$

**2. Compton kenarı ve geri saçılma piki:** Maksimum enerji aktarımı $\theta = 180^\circ$ ($\cos\theta = -1$) saçılmasında gerçekleşir. Elektronun durgun enerjisi $m_e c^2 = 511.0\,\text{keV}$ kullanılarak geri saçılan foton enerjisi:

$$E_b = E_\gamma'(180^\circ) = \frac{661.7}{1 + \frac{2 \times 661.7}{511.0}} = \frac{661.7}{1 + 2.590} \approx 184.3\,\text{keV}$$

Compton kenarı (geri tepen elektrona aktarılan maksimum kinetik enerji):

$$E_C = E_\gamma - E_b = 661.7 - 184.3 = 477.4\,\text{keV}$$

**3. Kurşun zırhlama kalınlığı:** Lineer zayıflama katsayısı:

$$\mu = \left(\frac{\mu}{\rho}\right)\rho = 0.110\,\text{cm}^2/\text{g} \times 11.34\,\text{g/cm}^3 \approx 1.247\,\text{cm}^{-1}$$

$I/I_0 = 1/100 = 0.01$ için:

$$x = \frac{\ln 100}{\mu} = \frac{4.6052}{1.247\,\text{cm}^{-1}} \approx 3.69\,\text{cm}$$

(Geniş demet geometrisinde saçılan fotonlar nedeniyle birikim faktörü $B(\mu x, E)$ devreye girer ve gerçek mühendislik zırhlama kalınlığı $I = B I_0 e^{-\mu x}$ denkleminden belirlenir; dolayısıyla güvenlik için yaklaşık $4.5\text{--}5.0\,\text{cm}$ kurşun gerekir.)

## 5. Deneysel ve Hesaplamalı Laboratuvar Senaryosu

**Senaryo:** *$\text{NaI(Tl)}$ Gama Spektroskopisi ile Enerji Kalibrasyonu, Çözünürlük ve Zayıflama Katsayısı Ölçümü*

- **Amaç:** Standart düşük aktiviteli kalibrasyon kaynakları ($^{22}\text{Na}$, $^{60}\text{Co}$, $^{137}\text{Cs}$) ile $\text{NaI(Tl)}$ sintilasyon dedektörünün kanal-enerji kalibrasyonunu yapmak, enerji çözünürlüğünün (FWHM/$E$) $E^{-1/2}$ bağımlılığını doğrulamak ve alüminyum/kurşun plakalarla $^{137}\text{Cs}$ için lineer zayıflama katsayısı $\mu$'yü belirlemek.
- **Ekipman:** $\text{NaI(Tl)}$ dedektör + fotoçoğaltıcı tüp (PMT), ön yükselteç, şekillendirici amplifikatör, çok kanallı analizör (MCA), kurşun kalkan, dozimetre ve kalibrasyon kaynakları (radyasyon güvenliği gözetiminde).
- **Uygulama Adımları:**
  1. Arka plan spektrumu ($t = 600\,\text{s}$) kaydedilir ve sonraki tüm ölçümlerden canlı zaman (live time) normalize edilerek çıkarılır.
  2. $511\,\text{keV}$ ($^{22}\text{Na}$), $661.7\,\text{keV}$ ($^{137}\text{Cs}$), $1173\,\text{keV}$, $1274\,\text{keV}$ ve $1332\,\text{keV}$ ($^{60}\text{Co}$) foto-piklerinin merkez kanalları ve FWHM değerleri Gauss uydurmasıyla elde edilir.
  3. Lineer enerji kalibrasyonu $E = a\cdot\text{CH} + b$ yapılır; $\text{HPGe}$ dedektörlerin tipik çözünürlüğü ($\sim \%0.2$) ile $\text{NaI(Tl)}$ çözünürlüğü ($\sim \%7\text{--}8$ at $662\,\text{keV}$) karşılaştırılır.
  4. $^{137}\text{Cs}$ foto-pik net alanı farklı $\text{Pb}$ kalınlıkları için ölçülüp $\ln(N/N_0) = -\mu x$ regresyonundan $\mu$ ve HVL hesaplanır.
- **Raporlama Çıktısı:** Kalibreli gama spektrumları, Compton kenarı/geri saçılma doğrulaması, $\text{FWHM}(E)$ güç yasası uyumu ve NIST XCOM verileriyle $\mu/\rho$ karşılaştırması.

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Krane, K. S. (1987). *Introductory Nuclear Physics*. Wiley.
- Knoll, G. F. (2010). *Radiation Detection and Measurement* (4th ed.). Wiley.
- Lamarsh, J. R., & Baratta, A. J. (2017). *Introduction to Nuclear Engineering* (4th ed.). Pearson.
- Leo, W. R. (1994). *Techniques for Nuclear and Particle Physics Experiments* (2nd ed.). Springer.
- Martin, B. R., & Shaw, G. (2019). *Nuclear and Particle Physics: An Introduction* (3rd ed.). Wiley.
- Povh, B., Rith, K., Scholz, C., Zetsche, F., & Rodejohann, W. (2015). *Particles and Nuclei* (7th ed.). Springer.

## 7. Öz-Değerlendirme Soruları

1. Yarı-ampirik kütle formülündeki her bir terimin (hacim, yüzey, Coulomb, simetri ve çiftlenme) fiziksel kökenini açıklayınız; ağır çekirdeklerde ($A > 100$) kararlılık için neden $N > Z$ olması gerektiğini gösteriniz.
2. $\beta^-$ bozunumunun sürekli enerji spektrumu vermesi 1930'larda enerji korunumu krizine nasıl yol açmıştır? Pauli'nin nötrino hipotezinin bu sorunu ve açısal momentum korunumunu nasıl çözdüğünü açıklayınız.
3. Radyasyon terapisinde kanserli dokuyu çevreleyen sağlıklı dokuya zarar vermemek için neden gama ışınları yerine proton demetlerinin Bragg piki özelliğinden yararlanılır?
4. Bir sintilasyon dedektörü ($\text{NaI(Tl)}$) ile bir yarıiletken dedektör ($\text{HPGe}$) arasındaki enerji çözünürlüğü farkının temel nedenini tek bir bilgi taşıyıcısı (fotoelektron vs. elektron-hol çifti) üretmek için gereken ortalama enerji ($W$-değeri) ve Fano faktörü üzerinden açıklayınız.
5. Çoğaltma faktörü $k_{\text{eff}} = 1$ (kritik) durumunda gecikmiş nötronların (delayed neutrons) nükleer reaktörlerin güvenli kontrol edilebilirliğindeki yaşamsal rolünü açıklayınız.
