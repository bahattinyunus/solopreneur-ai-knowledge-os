# Kuantum Mekaniğine Giriş

Bu ders notu, **Fizik Mühendisliği** lisans programının kavramsal ve matematiksel dönüşüm noktası olan **Kuantum Mekaniğine Giriş** dersinin kapsamını, 14 haftalık müfredatını, çekirdek denklemlerini, çözümlü problemini ve hesaplamalı/deneysel laboratuvar senaryosunu sunar.

## 1. Dersin Kapsamı, Ön Koşullar ve Öğrenme Çıktıları

Kuantum mekaniği, atomik, moleküler ve nanoölçekli sistemlerde klasik fiziğin açıklayamadığı dalga-parçacık ikiliğini, enerji kuantumlanmasını, tünellemeyi, açısal momentum ve spin yapısını, özdeş parçacık istatistiğini ve ölçüm postülalarını formüle eder. Fizik mühendisleri için bu ders; katıhal, yarıiletken aygıtlar, lazer/fotonik, nükleer mühendislik ve kuantum bilgi teknolojilerinin doğrudan temel dilidir.

- **Ön Koşullar:** Modern Fizik, Lineer Cebir, Diferansiyel Denklemler, Klasik Mekanik.
- **Kredi / AKTS Önerisi:** 4+0 (Kuramsal + Problem Oturumu) / 6 AKTS.

**Öğrenme Çıktıları:**
1. Schrödinger denklemini sonsuz/sonlu potansiyel kuyusu, delta potansiyeli, potansiyel bariyeri ve kuantum harmonik osilatör için çözüp olasılık akımı ile tünelleme katsayılarını hesaplayabilir.
2. Dirac bra-ket notasyonunu, Hermitik operatörleri, komütatör cebirini ve genelleştirilmiş belirsizlik ilkesini Hilbert uzayında uygulayabilir.
3. Küresel simetrik potansiyellerde yörüngesel açısal momentum özdeğer problemini ve hidrojen atomu enerji spektrumunu türetebilir.
4. Spin-$1/2$ sistemlerini Pauli matrisleriyle modelleyebilir, Stern–Gerlach deneyini ve açısal momentum toplama kurallarını (Clebsch–Gordan) çözümleyebilir.
5. Zaman-bağımsız pertürbasyon teorisi ve varyasyonel yöntemle gerçek atomik sistemlerde (Stark, ince yapı, Zeeman) enerji düzeltmelerini kestirebilir.

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Alt Başlıklar ve Vurgu Noktaları | Uygulama / Laboratuvar |
| :--- | :--- | :--- | :--- |
| **1** | Kuantum Fiziğinin Doğuşu | Siyah cisim ışıması, fotoelektrik ve Compton olayları, de Broglie dalga boyu | Planck eğrisi analizi |
| **2** | Dalga Fonksiyonu ve Schrödinger | Born yorumu, normalizasyon, olasılık akımı, Heisenberg belirsizlik ilkesi | Dalga paketi yayılımı |
| **3** | 1B Bağlı Durumlar | Sonsuz ve sonlu kare kuyu, parite simetrisi, Dirac delta kuyusu | Transandantal kök bulma |
| **4** | Saçılma ve Tünelleme | Potansiyel basamağı, bariyerde tünelleme, WKB yaklaşımına giriş | STM tünelleme akımı |
| **5** | Kuantum Harmonik Osilatör | Analitik çözüm (Hermite) ve cebirsel merdiven operatörleri ($a, a^\dagger$) | Fock durumları matrisi |
| **6** | Biçimsellik ve Hilbert Uzayı | Dirac notasyonu, Hermitik operatörler, spektral teorem, genelleştirilmiş belirsizlik | Matris özdeğer hesabı |
| **7** | Kuantum Mekaniğinin Postülaları | Ölçüm çökmesi, zaman evrimi operatörü, Ehrenfest teoremi | **Ara Sınav Haftası** |
| **8** | 3B Sistemler ve Açısal Momentum | Küresel koordinatlar, $L^2$ ve $L_z$ özdeğerleri, küresel harmonikler $Y_l^m$ | $Y_l^m$ 3B görselleştirme |
| **9** | Hidrojen Atomu | Radyal denklem, Laguerre polinomları, enerji dejenerasyonu, spektral seriler | Rydberg ve Balmer analizi |
| **10** | Spin ve İki Seviyeli Sistemler | Stern–Gerlach deneyi, Pauli matrisleri, Larmor presesyonu, Bloch küresi | Kübit kapı matrisleri |
| **11** | Açısal Momentumun Toplanması | $J = L + S$, iki spin-$1/2$ sistemi (singlet/triplet), Clebsch–Gordan katsayıları | Spin korelasyon hesabı |
| **12** | Özdeş Parçacıklar | Bozon/fermiyon simetrisi, Pauli dışlama ilkesi, değiş-tokuş kuvveti, helyum atomu | Periyodik tablo yapısı |
| **13** | Pertürbasyon ve Varyasyon Yöntemi | Dejenere/dejenere olmayan pertürbasyon, ince yapı, Zeeman/Stark, varyasyon ilkesi | He taban enerji tahmini |
| **14** | Kuantum Dolanıklık ve Ölçüm | EPR paradoksu, Bell eşitsizlikleri, kuantum bilgi ve tünelleme uygulamaları | **Genel Değerlendirme** |

## 3. Çekirdek Denklemler

**Zaman-bağımlı ve zaman-bağımsız Schrödinger denklemleri:**

$$i\hbar\frac{\partial \Psi(\mathbf{r}, t)}{\partial t} = \hat{H}\Psi(\mathbf{r}, t) = \left(-\frac{\hbar^2}{2m}\nabla^2 + V(\mathbf{r})\right)\Psi(\mathbf{r}, t), \qquad \hat{H}\psi_n = E_n\psi_n$$

**Olasılık süreklilik denklemi ve akım yoğunluğu:**

$$\frac{\partial |\Psi|^2}{\partial t} + \nabla \cdot \mathbf{J} = 0, \qquad \mathbf{J} = \frac{\hbar}{2mi}\left(\Psi^*\nabla\Psi - \Psi\nabla\Psi^*\right)$$

**Kuantum harmonik osilatör merdiven operatörleri:** $a = \sqrt{\frac{m\omega}{2\hbar}}\left(\hat{x} + \frac{i}{m\omega}\hat{p}\right)$ ile $[a, a^\dagger] = 1$:

$$\hat{H} = \hbar\omega\left(a^\dagger a + \frac{1}{2}\right), \qquad E_n = \left(n + \frac{1}{2}\right)\hbar\omega, \qquad n = 0, 1, 2, \dots$$

**Genelleştirilmiş Robertson–Schrödinger belirsizlik ilkesi:**

$$\sigma_A^2 \sigma_B^2 \ge \left(\frac{1}{2i}\langle[\hat{A}, \hat{B}]\rangle\right)^2$$

**Açısal momentum cebiri ve hidrojen atomu enerji spektrumu:**

$$[\hat{L}_i, \hat{L}_j] = i\hbar\varepsilon_{ijk}\hat{L}_k, \qquad \hat{L}^2|l,m\rangle = \hbar^2 l(l+1)|l,m\rangle, \qquad \hat{L}_z|l,m\rangle = \hbar m|l,m\rangle$$

$$E_n = -\frac{m_e e^4}{2(4\pi\varepsilon_0)^2\hbar^2}\frac{1}{n^2} = -\frac{13.6\,\text{eV}}{n^2}, \qquad n = 1, 2, 3, \dots$$

**Birinci ve ikinci mertebe dejenere olmayan pertürbasyon düzeltmeleri** ($\hat{H} = \hat{H}^0 + \hat{H}'$):

$$E_n^{(1)} = \langle n^{(0)}|\hat{H}'|n^{(0)}\rangle, \qquad E_n^{(2)} = \sum_{m \ne n} \frac{|\langle m^{(0)}|\hat{H}'|n^{(0)}\rangle|^2}{E_n^{(0)} - E_m^{(0)}}$$

## 4. Çözümlü Fizik Problemi

**Problem:** Genişliği $L$ olan tek boyutlu sonsuz bir potansiyel kuyusunda ($0 < x < L$) hapsolmuş kütlesi $m$ olan bir parçacığın $t = 0$ anındaki dalga fonksiyonu aşağıdaki gibi verilmiştir:

$$\Psi(x, 0) = A\left[\psi_1(x) + 2i\psi_2(x)\right]$$

Burada $\psi_n(x) = \sqrt{\frac{2}{L}}\sin\!\left(\frac{n\pi x}{L}\right)$ enerji özfonksiyonları olup $E_n = n^2 E_1$ ($E_1 = \frac{\pi^2\hbar^2}{2mL^2}$) şeklindedir.
1. Normalizasyon sabiti $A$'yı (gerçel ve pozitif) bulunuz.
2. $\Psi(x, t)$ zaman evrimini yazınız ve $t$ anında yapılan bir enerji ölçümünde $E_1$ ve $E_2$ değerlerinin çıkma olasılıklarını ile enerji beklenti değerini ($\langle H \rangle$) hesaplayınız.
3. Konum beklenti değerinin $\langle x \rangle(t)$ zamana bağlı ifadesini ve salınım frekansını belirleyiniz.

**Çözüm:**
**1. Normalizasyon:** Özfonksiyonlar ortonormal ($\langle\psi_m|\psi_n\rangle = \delta_{mn}$) olduğundan:

$$1 = \langle\Psi(0)|\Psi(0)\rangle = A^2\left(|1|^2 + |2i|^2\right) = A^2(1 + 4) = 5A^2 \implies A = \frac{1}{\sqrt{5}}$$

**2. Zaman evrimi ve enerji ölçümü:** Her durağan durum $e^{-iE_n t/\hbar}$ faz çarpanıyla evrilir:

$$\Psi(x, t) = \frac{1}{\sqrt{5}}\left[\psi_1(x) e^{-iE_1 t/\hbar} + 2i\psi_2(x) e^{-iE_2 t/\hbar}\right]$$

Olasılıklar genliklerin mutlak karelerine eşittir ve zamandan bağımsızdır:

$$P(E_1) = \left|\frac{1}{\sqrt{5}}\right|^2 = \frac{1}{5} = 0.20, \qquad P(E_2) = \left|\frac{2i}{\sqrt{5}}\right|^2 = \frac{4}{5} = 0.80$$

Enerji beklenti değeri (enerji korunumu nedeniyle sabittir):

$$\langle H \rangle = \frac{1}{5}E_1 + \frac{4}{5}(4E_1) = \frac{17}{5}E_1 = 3.4\,E_1$$

**3. Konum beklenti değeri $\langle x \rangle(t)$:** Kuyu simetrisi nedeniyle köşegen elemanlar $\langle\psi_1|x|\psi_1\rangle = \langle\psi_2|x|\psi_2\rangle = \frac{L}{2}$'dir. Çapraz terimler $E_2 - E_1 = 3E_1 \equiv \hbar\omega_{21}$ ile:

$$\langle x \rangle(t) = \frac{1}{5}\left(\frac{L}{2}\right) + \frac{4}{5}\left(\frac{L}{2}\right) + \frac{1}{5}\left[2i e^{-i\omega_{21} t} - 2i e^{+i\omega_{21} t}\right]\langle\psi_1|x|\psi_2\rangle$$

Köşeli parantez $4\sin(\omega_{21} t)$'dir. Çapraz matris elemanı $\langle\psi_1|x|\psi_2\rangle = \frac{2}{L}\int_0^L x\sin\!\left(\frac{\pi x}{L}\right)\sin\!\left(\frac{2\pi x}{L}\right)dx = -\frac{16L}{9\pi^2}$ hesaplanırsa:

$$\langle x \rangle(t) = \frac{L}{2} - \frac{64L}{45\pi^2}\sin\!\left(\frac{3E_1 t}{\hbar}\right)$$

Parçacığın ortalama konumu, kuyu merkezi $L/2$ etrafında Bohr geçiş açısal frekansı $\omega_{21} = \frac{3E_1}{\hbar} = \frac{3\pi^2\hbar}{2mL^2}$ ile harmonik olarak salınır.

## 5. Deneysel ve Hesaplamalı Laboratuvar Senaryosu

**Senaryo:** *Sonlu Kare Kuyu Özdeğerleri, Kuantum Tünelleme ve Balmer Serisi Spektroskopisi*

- **Amaç:** Hem hesaplamalı (Python ile sonlu farklar yöntemi kullanarak keyfi 1B potansiyellerin sayısal Schrödinger çözümü) hem de deneysel (hidrojen gaz deşarj tüpünün kırınım ızgaralı spektrometre ile Balmer çizgilerinin ölçümü) yöntemlerle kuantum enerji seviyelerini doğrulamak.
- **Ekipman ve Yazılım:** Hidrojen spektral lambası, yüksek çözünürlüklü kırınım ızgaralı spektrometre/gonyometre, Python (`numpy`, `scipy.linalg.eigh`, `matplotlib`).
- **Uygulama Adımları:**
  1. Spektrometrede $\text{H}_\alpha$ ($656.3\,\text{nm}$), $\text{H}_\beta$ ($486.1\,\text{nm}$), $\text{H}_\gamma$ ($434.0\,\text{nm}$) ve $\text{H}_\delta$ ($410.2\,\text{nm}$) çizgilerinin kırınım açıları ölçülür.
  2. $\frac{1}{\lambda} = R_H\left(\frac{1}{2^2} - \frac{1}{n^2}\right)$ doğrusal grafiğinden Rydberg sabiti $R_H$ ve indirgenmiş kütle düzeltmesi belirsizliğiyle birlikte hesaplanır.
  3. Python'da Hamiltonyen matrisi $\mathbf{H} = -\frac{\hbar^2}{2m\Delta x^2}\mathbf{D}_2 + \operatorname{diag}(V(x))$ kurularak sonlu kare kuyu ve çift kuyu (amonyak inversiyon modeli) özdeğerleri ile özfonksiyonları çözülür.
  4. Bariyer kalınlığı $d$ ve yüksekliği $V_0$ değiştirilerek tünelleme iletim katsayısı $T(E)$ hesaplanır ve STM (Taramalı Tünelleme Mikroskobu) akımının üstel hassasiyetiyle karşılaştırılır.
- **Raporlama Çıktısı:** Balmer spektral tablosu, $R_H$ uyum grafiği, çift kuyu simetrik/antisimetrik yarılma raporu ve belgelenmiş Python kodu.

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Griffiths, D. J., & Schroeter, D. F. (2018). *Introduction to Quantum Mechanics* (3rd ed.). Cambridge University Press.
- Sakurai, J. J., & Napolitano, J. (2020). *Modern Quantum Mechanics* (3rd ed.). Cambridge University Press.
- Shankar, R. (1994). *Principles of Quantum Mechanics* (2nd ed.). Springer.
- Cohen-Tannoudji, C., Diu, B., & Laloë, F. (2019). *Quantum Mechanics* (Vol. 1–2, 2nd ed.). Wiley-VCH.
- Zettili, N. (2009). *Quantum Mechanics: Concepts and Applications* (2nd ed.). Wiley.
- McIntyre, D. H. (2012). *Quantum Mechanics: A Paradigms Approach*. Pearson.

## 7. Öz-Değerlendirme Soruları

1. Kuantum harmonik osilatörün taban durum enerjisinin neden sıfır olamadığını ($E_0 = \frac{1}{2}\hbar\omega$) Heisenberg belirsizlik ilkesi üzerinden türetiniz.
2. Hermitik operatörlerin özdeğerlerinin her zaman gerçel ve farklı özdeğerlere ait özvektörlerinin birbirine dik olduğunu Dirac bra-ket notasyonuyla ispatlayınız.
3. Klasik olarak yasak bölgede ($E < V_0$) bulunan bir dalga fonksiyonunun sonlu genişlikli bir bariyeri geçebilme (tünelleme) olasılığı neden bariyer genişliği ve $\sqrt{V_0 - E}$ ile üstel olarak azalır? Flash bellek veya $\alpha$-bozunumu üzerinden bir mühendislik/fizik örneği veriniz.
4. $\hat{L}_x$, $\hat{L}_y$ ve $\hat{L}_z$ operatörleri birbirleriyle komüte etmediği halde $\hat{L}^2$ neden her üçüyle de komüte eder? Bunun atomik yörüngelerdeki fiziksel anlamı nedir?
5. Hidrojen atomunda $2s$ ve $2p$ seviyelerinin Coulomb potansiyelinde dejenere olmasının nedenini belirtiniz; ince yapı (göreli kinetik enerji + spin-yörünge etkileşimi) ve Lamb kaymasının bu dejenerasyonu nasıl kırdığını açıklayınız.
