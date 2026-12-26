# Optik ve Fotonik

Bu ders notu, **Fizik Mühendisliği** lisans programının uygulamalı ve kuramsal açıdan kritik alan derslerinden biri olan **Optik ve Fotonik** dersinin kapsamını, 14 haftalık müfredatını, çekirdek denklemlerini, çözümlü problemini ve deneysel/hesaplamalı laboratuvar senaryosunu içerir.

## 1. Dersin Kapsamı, Ön Koşullar ve Öğrenme Çıktıları

Optik ve fotonik, ışığın üretimi, yayılımı, maddeyle etkileşimi, manipülasyonu ve algılanmasını geometrik, dalga ve kuantum/fotonik ölçeklerde inceler. Lazer sistemleri, fiber optik haberleşme, interferometrik metroloji, LiDAR, entegre fotonik devreler ve biyomedikal görüntüleme gibi modern yüksek teknoloji alanları doğrudan bu dersin teorik ve deneysel temellerine dayanır.

- **Ön Koşullar:** Elektromanyetik Teori, Diferansiyel Denklemler, Fizik III (Dalgalar ve Optik), Lineer Cebir.
- **Kredi / AKTS Önerisi:** 3+2 (Kuramsal + Optik Laboratuvarı) / 6 AKTS.

**Öğrenme Çıktıları:**
1. ABCD ışın transfer matrislerini kullanarak çok elemanlı mercek sistemlerini, görüntülemeyi ve optik rezonatör kararlılığını analiz edebilir.
2. Maxwell denklemlerinden Fresnel yansıma/geçirme katsayılarını, Brewster açısını ve tam iç yansıma (TIR) koşullarını türetebilir.
3. Polarizasyon durumlarını Jones vektörleri/matrisleri ve Stokes parametreleriyle modelleyebilir; dalga plakalarının etkisini hesaplayabilir.
4. Michelson, Mach–Zehnder ve Fabry–Pérot interferometrelerinin spektral çözünürlüğünü, inceliğini (finesse) ve faz duyarlılığını değerlendirebilir.
5. Fraunhofer/Fresnel kırınımı, Fourier optiği, lazer hız denklemleri ve adım indisli fiber modları üzerine mühendislik hesaplamaları gerçekleştirebilir.

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Alt Başlıklar ve Vurgu Noktaları | Uygulama / Laboratuvar |
| :--- | :--- | :--- | :--- |
| **1** | Geometrik Optik ve Fermat İlkesi | Snell yasası, paraksiyel yaklaşım, ABCD matrisleri, asal düzlemler | Çoklu mercek simülasyonu |
| **2** | Optik Sistemler ve Aberasyonlar | Diyaframlar, pupiller, Seidel aberasyonları (küresel, koma, astigmatizm) | Zernike/ışın izleme |
| **3** | Elektromanyetik Dalgalar ve Sınır Koşulları | Düzlem dalgalar, Poynting vektörü, Fresnel denklemleri, Brewster ve kritik açı | Yansıma-açı ölçümü |
| **4** | Polarizasyon Optiği | Doğrusal/dairesel/eliptik polarizasyon, Jones kalkülüsü, çift kırılım ve dalga plakaları | Polarimetre deneyi |
| **5** | Girişim ve Koherans I | İki demet girişimi, zamansal ve uzaysal koherans, Wiener–Khinchin teoremi | Michelson interferometresi |
| **6** | Girişim ve Çoklu Yansıma | Fabry–Pérot etalonu, finesse, serbest spektral aralık, ince film yansıma önleyici kaplamalar | İnce film spektrumu |
| **7** | Kırınım Teorisi I | Huygens–Fresnel ilkesi, Fraunhofer kırınımı, yarık/dairesel açıklık ve Rayleigh kriteri | **Ara Sınav Haftası** |
| **8** | Kırınım Teorisi II ve Fourier Optiği | Fresnel kırınımı, 4f optik işleme, uzaysal filtreleme, kırınım ızgaraları | FFT tabanlı kırınım |
| **9** | Gauss Demetleri | Paraksiyel Helmholtz denklemi, demet beli, Rayleigh aralığı, $q$-parametresi | Lazer demet profili |
| **10** | Optik Rezonatörler ve Lazer Fiziği | Kararlılık şartı, Einstein katsayıları, tersine nüfus, eşik kazancı ve hız denklemleri | Rezonatör kararlılık haritası |
| **11** | Fiber Optik ve Dalga Kılavuzları | Adım/dereceli indisli fiber, sayısal açıklık (NA), $V$-parametresi, dispersiyon | Fiber bağlantı kaybı |
| **12** | Elektro-Optik ve Akusto-Optik | Pockels ve Kerr etkileri, faz/genlik modülatörleri, Bragg akusto-optik saptırıcı | Modülatör sürüş hesabı |
| **13** | Doğrusal Olmayan Optiğe Giriş | İkinci harmonik üretimi (SHG), faz eşleştirme, optik Kerr etkisi, kendi kendine odaklanma | Faz uyum bant genişliği |
| **14** | Fotodeteksiyon ve Fotonik Sistemler | Kuantum verimi, duyarlılık (responsivity), atış/ısıl gürültü, entegre fotonik | **Genel Değerlendirme** |

## 3. Çekirdek Denklemler

**Fresnel yansıma katsayıları** ($s$ / TE ve $p$ / TM polarizasyonları için; geliş açısı $\theta_i$, kırılma açısı $\theta_t$):

$$r_s = \frac{n_1\cos\theta_i - n_2\cos\theta_t}{n_1\cos\theta_i + n_2\cos\theta_t}, \qquad r_p = \frac{n_2\cos\theta_i - n_1\cos\theta_t}{n_2\cos\theta_i + n_1\cos\theta_t}, \qquad \tan\theta_B = \frac{n_2}{n_1}$$

**Fabry–Pérot geçirgenlik (Airy) fonksiyonu ve ince ayar parametreleri:** Ayna yansıtıcılığı $R$, optik yol farkı $\delta = \frac{4\pi n d \cos\theta}{\lambda}$ için:

$$T(\delta) = \frac{1}{1 + F\sin^2(\delta/2)}, \qquad F = \frac{4R}{(1-R)^2}, \qquad \mathcal{F} = \frac{\pi\sqrt{R}}{1-R}, \qquad \Delta\nu_{\text{FSR}} = \frac{c}{2nd\cos\theta}$$

**Gauss demetinin yayılımı:** Demet beli $w_0$ ve Rayleigh aralığı $z_R = \frac{\pi w_0^2 n}{\lambda}$ ile:

$$w(z) = w_0\sqrt{1 + \left(\frac{z}{z_R}\right)^2}, \qquad R(z) = z\left[1 + \left(\frac{z_R}{z}\right)^2\right], \qquad \zeta(z) = \arctan\left(\frac{z}{z_R}\right)$$

**Rezonatör kararlılık koşulu:** Uzunluğu $L$ ve ayna eğrilik yarıçapları $R_1, R_2$ olan küresel boşluk için $g_i = 1 - L/R_i$:

$$0 \le g_1 g_2 \le 1$$

**Lazer eşik kazanç katsayısı:** İç kayıp $\alpha_i$ ve ayna yansıtıcılıkları $R_1, R_2$ için:

$$\gamma_{\text{eşik}} = \alpha_i + \frac{1}{2L}\ln\left(\frac{1}{R_1 R_2}\right)$$

**Adım indisli optik fiber parametreleri:** Çekirdek $n_1$, kılıf $n_2$ ve çekirdek yarıçapı $a$ için:

$$\text{NA} = \sqrt{n_1^2 - n_2^2}, \qquad V = \frac{2\pi a}{\lambda}\text{NA}, \qquad M \approx \frac{V^2}{2}\;\;(V \gg 1)$$

Tek mod çalışma şartı $V < 2.4048$ (Bessel $J_0$ ilk kökü) olarak tanımlanır.

## 4. Çözümlü Fizik Problemi

**Problem:** İletişim bandında ($\lambda = 1550\,\text{nm}$) çalışan silika tabanlı bir adım indisli fiberin çekirdek kırılma indisi $n_1 = 1.4682$ ve kılıf kırılma indisi $n_2 = 1.4628$ olarak verilmiştir.
1. Fiberin sayısal açıklığını ($\text{NA}$), kabul açısını ($\theta_{\text{kabul}}$) ve tek mod (SMF) çalışması için izin verilen maksimum çekirdek çapını ($2a_{\max}$) hesaplayınız.
2. Bu çekirdek-kılıf yapısına sahip bir lazer boşluğunda aynı $\lambda = 1550\,\text{nm}$ dalga boyu ve $w_0 = 5.2\,\mu\text{m}$ demet beli varsayıldığında, boş uzayda ($n=1$) Rayleigh aralığını ($z_R$) ve uzak alan tam açılma açısını ($\Theta_{\text{tam}}$) bulunuz.
3. Uzunluğu $L = 10\,\text{cm}$ olan bir Fabry–Pérot lazer rezonatöründe ayna yansıtıcılıkları $R_1 = 0.995$, $R_2 = 0.95$ ve aktif ortam iç kaybı $\alpha_i = 0.02\,\text{cm}^{-1}$ ise eşik kazanç katsayısını ($\gamma_{\text{eşik}}$) ve boşluk inceliğini ($\mathcal{F}$) belirleyiniz.

**Çözüm:**
**1. Fiber parametreleri:**

$$\text{NA} = \sqrt{n_1^2 - n_2^2} = \sqrt{(1.4682)^2 - (1.4628)^2} = \sqrt{2.15561 - 2.13978} \approx 0.1258$$

Hava ortamında ($n_0 = 1$) maksimum kabul yarı açısı:

$$\theta_{\text{kabul}} = \arcsin(\text{NA}) = \arcsin(0.1258) \approx 7.23^\circ$$

Tek mod sınırı $V = 2.4048$ için maksimum çekirdek yarıçapı ve çapı:

$$a_{\max} = \frac{2.4048 \times \lambda}{2\pi \cdot \text{NA}} = \frac{2.4048 \times 1.55\,\mu\text{m}}{2\pi \times 0.1258} \approx 4.72\,\mu\text{m} \implies 2a_{\max} \approx 9.43\,\mu\text{m}$$

(Pratikte standart SMF-28 fiberleri $\sim 8.2\,\mu\text{m}$ çekirdek çapı ile kesim dalga boyunu $\sim 1260\,\text{nm}$ civarında tutar.)

**2. Gauss demeti yayılımı:**

$$z_R = \frac{\pi w_0^2}{\lambda} = \frac{\pi (5.2 \times 10^{-6}\,\text{m})^2}{1.55 \times 10^{-6}\,\text{m}} \approx 54.8\,\mu\text{m}$$

Uzak alan tam açılma açısı:

$$\Theta_{\text{tam}} = \frac{2\lambda}{\pi w_0} = \frac{2 \times 1.55}{\pi \times 5.2} \approx 0.1898\,\text{rad} \approx 10.87^\circ$$

**3. Fabry–Pérot rezonatör eşiği ve inceliği:**

$$\gamma_{\text{eşik}} = 0.02 + \frac{1}{2 \times 10}\ln\left(\frac{1}{0.995 \times 0.95}\right) = 0.02 + 0.05 \times 0.05631 \approx 0.0228\,\text{cm}^{-1}$$

Efektif yansıtıcılık $R = \sqrt{R_1 R_2} = \sqrt{0.995 \times 0.95} \approx 0.9722$ kullanılarak boşluk inceliği:

$$\mathcal{F} = \frac{\pi\sqrt{R}}{1-R} = \frac{\pi\sqrt{0.9722}}{1 - 0.9722} \approx 111.4$$

Bu değer, yaklaşık $1.5\,\text{GHz}$'lik serbest spektral aralıkta ($n \approx 1$ için) $\Delta\nu \approx \Delta\nu_{\text{FSR}}/\mathcal{F} \approx 13.5\,\text{MHz}$ civarında bir çizgi genişliği çözünürlüğüne karşılık gelir.

## 5. Deneysel ve Hesaplamalı Laboratuvar Senaryosu

**Senaryo:** *Michelson İnterferometresi ile He–Ne Lazer Koherans ve İnce Film Kırılma İndisi Tayini*

- **Amaç:** Sabit dalga boylu ($\lambda = 632.8\,\text{nm}$) bir He–Ne lazerle Michelson interferometresini hizalamak, mikrometre hareketinden dalga boyu kalibrasyonu yapmak ve ışın kollarından birine yerleştirilen dönel cam plakanın kırılma indisini faz kayması sayımıyla belirlemek.
- **Ekipman:** Optik masa, He–Ne lazer (güvenlik gözlüğü ve ışın durdurucu ile), 50:50 demet bölücü, iki yüksek yansıtıcılıklı ayna (birisi piezoelektrik/mikrometre kızaklı), genişletici mercek, dönel tabla, Si fotodiyot ve osiloskop.
- **Uygulama Adımları:**
  1. İki kol uzunluğu yaklaşık eşitlenerek dairesel girişim saçakları (Haidinger halkaları) elde edilir.
  2. Hareketli ayna $\Delta d = 50\,\mu\text{m}$ ilerletilirken merkezden geçen saçak sayısı $N$ fotodiyotla sayılır; $\lambda = 2\Delta d/N$ ile bağıl hata hesaplanır.
  3. Kalınlığı $t$ mikrometreyle ölçülen cam levha bir kola yerleştirilir ve $\theta = 0^\circ$ ile $20^\circ$ arasında döndürülerek geçen saçak sayısı $N(\theta)$ kaydedilir.
  4. $N(\theta) = \frac{2t}{\lambda}\left(\sqrt{n^2 - \sin^2\theta} - \cos\theta - n + 1\right)$ bağıntısı Python'da doğrusal olmayan en küçük kareler yöntemiyle uydurularak $n$ ve standart belirsizliği $\sigma_n$ elde edilir.
- **Raporlama Çıktısı:** Optik hizalama diyagramı, $\Delta N(\theta)$ uyum grafiği, mekanik titreşim ve termal sürüklenme kaynaklı hata analizi ve lazer güvenliği risk notu.

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Hecht, E. (2017). *Optics* (5th ed.). Pearson.
- Saleh, B. E. A., & Teich, M. C. (2019). *Fundamentals of Photonics* (3rd ed.). Wiley.
- Goodman, J. W. (2017). *Introduction to Fourier Optics* (4th ed.). W. H. Freeman.
- Yariv, A., & Yeh, P. (2006). *Photonics: Optical Electronics in Modern Communications* (6th ed.). Oxford University Press.
- Born, M., & Wolf, E. (2019). *Principles of Optics* (7th anniversary ed.). Cambridge University Press.
- Agrawal, G. P. (2012). *Fiber-Optic Communication Systems* (4th ed.). Wiley.

## 7. Öz-Değerlendirme Soruları

1. Brewster açısında $p$-polarizasyonlu ışığın neden tamamen geçirildiğini, yansıyan ışın ile kırılan ışın arasındaki diklik koşulu ($\theta_B + \theta_t = \pi/2$) ve indüklenen dipollerin ışıma diyagramı üzerinden açıklayınız.
2. Yarı dalga plakası (HWP) ve çeyrek dalga plakası (QWP) için Jones matrislerini yazınız; hızlı ekseni yatayla $\theta$ açısı yapan bir HWP'nin doğrusal polarize ışığı $2\theta$ döndürdüğünü matris çarpımıyla gösteriniz.
3. Fraunhofer kırınımının geçerli olduğu uzak alan koşulu (Fresnel sayısı $N_F \ll 1$) bozulduğunda kırınım deseninde hangi nitel ve nicel değişimler gözlenir?
4. Tek modlu bir optik fiberde kromatik dispersiyonun iki ana bileşeni olan malzeme dispersiyonu ve dalga kılavuzu dispersiyonunun nasıl birbirini sıfırlayabileceğini ($\lambda_{\text{ZD}}$) açıklayınız.
5. Üç seviyeli ve dört seviyeli lazer sistemlerini eşik pompa gücü ve tersine nüfus oluşturma kolaylığı açısından karşılaştırınız; yarıiletken diyot lazerlerde taşıyıcı hapsedilmesinin önemini belirtiniz.
