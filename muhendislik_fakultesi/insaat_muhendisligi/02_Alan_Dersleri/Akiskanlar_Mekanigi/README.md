# Akışkanlar Mekaniği

Bu ders modülü, durgun ve hareket hâlindeki akışkanların (su, hava, yağ, gaz) davranışını kütle, momentum ve enerji korunumu yasaları çerçevesinde inceleyen temel mühendislik dersidir. İnşaat Mühendisliğinde *Hidrolik*, *Su Yapıları*, *Su Temini ve Atıksu* ile *Kıyı Mühendisliği* derslerinin kuramsal omurgasını oluşturur.

---

## 1. Dersin Kapsamı ve Öğrenme Çıktıları

Bu modülü başarıyla tamamlayan öğrenci:

- Yoğunluk, viskozite, yüzey gerilmesi, kapilarite ve buhar basıncı (kavitasyon) gibi temel akışkan özelliklerini hesaplar.
- Hidrostatik basınç dağılımlarını çıkararak düzlem/eğri batmış yüzeylere etkiyen kuvvetleri, basınç merkezini ve kaldırma/denge koşullarını (metasentrik yükseklik) belirler.
- Reynolds Taşıma Teoremi'nden hareketle süreklilik, doğrusal momentum ve enerji (Bernoulli) denklemlerini kontrol hacmi problemlerine uygular.
- Boyut analizi (Buckingham $\Pi$ teoremi) ve hidrolik benzerlik ($Re, Fr, We, Ma$) kurallarını ölçekli fiziksel modellerde kullanır.
- Laminer ve türbülanslı boru akışlarında Darcy-Weisbach, Moody diyagramı ve yersel kayıp katsayılarıyla basınçlı şebeke ve pompa seçimi yapar.

---

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Anahtar Kavramlar ve Yöntemler |
| :---: | :--- | :--- |
| **1** | Akışkanların Temel Özellikleri | Sürekli ortam hipotezi, Newtonien/non-Newtonien akışkan, $\mu, \nu, \sigma_s$ |
| **2** | Hidrostatik ve Basınç Ölçümü | Pascal yasası, hidrostatik denklem, manometreler, mutlak/etkin basınç |
| **3** | Batmış Yüzeylere Etkiyen Kuvvetler | Düzlem ve eğri yüzeyler, basınç merkezi, kapak stabilitesi |
| **4** | Kaldırma Kuvveti ve Yüzen Cisimler | Arşimet ilkesi, kaldırma merkezi, metasentrik yükseklik ($GM$) |
| **5** | Akışkan Kinematiği | Euler/Lagrange tanımı, akım/yörünge/iz çizgileri, ivme alanı |
| **6** | Kontrol Hacmi: Kütle ve Enerji | Reynolds Taşıma Teoremi, Bernoulli denklemi, HGL ve EGL çizgileri |
| **7** | Doğrusal ve Açısal Momentum | Dirsek/nozul kuvvetleri, su jeti etkisi, türbin/pompa momenti |
| **8** | **Ara Sınav Haftası** | Hidrostatik, kinematik, Bernoulli ve momentum uygulamaları |
| **9** | Boyut Analizi ve Benzerlik | Buckingham $\Pi$ teoremi, Reynolds, Froude ve Euler sayıları |
| **10** | Borularda Viskoz (Laminer) Akış | Hagen-Poiseuille denklemi, parabolik hız profili, kayma gerilmesi |
| **11** | Türbülanslı Akış ve Yük Kayıpları | Darcy-Weisbach, Colebrook-White, Swamee-Jain, Moody diyagramı |
| **12** | Boru Sistemleri ve Pompa Analizi | Seri/paralel borular, üç hazne problemi, pompa karakteristik eğrisi, NPSH |
| **13** | Diferansiyel Analiz ve Sınır Tabakası | Navier-Stokes denklemleri, Prandtl sınır tabakası, sürüklenme ($C_D$) |
| **14** | Açık Kanal Akışına Giriş ve Ölçüm | Özgül enerji, kritik derinlik, Venturi/orifis/savak debimetleri |

---

## 3. Çekirdek Denklemler ve Standartlar

### 3.1 Korunum ve Akış Denklemleri

- **Newton Viskozite Yasası:** $\tau = \mu \frac{du}{dy}$
- **Hidrostatik Basınç Kuvveti (Düzlem Yüzey):** $F_R = \gamma h_c A$, $\quad y_p = y_c + \frac{I_{xc}}{y_c A}$
- **Genelleştirilmiş Enerji (Bernoulli) Denklemi:**
  $$\frac{P_1}{\gamma} + \frac{V_1^2}{2g} + z_1 + H_p = \frac{P_2}{\gamma} + \frac{V_2^2}{2g} + z_2 + H_t + h_L$$
- **Darcy-Weisbach ve Yersel Kayıp Denklemi:**
  $$h_L = \left(f\frac{L}{D} + \sum K_L\right)\frac{V^2}{2g}$$
- **Swamee-Jain Türbülanslı Sürtünme Katsayısı Yaklaşımı:**
  $$f = \frac{0.25}{\left[\log_{10}\!\left(\frac{\varepsilon / D}{3.7} + \frac{5.74}{Re^{0.9}}\right)\right]^2}$$
- **Hidrolik Pompa ve Mil Gücü:** $P_{hid} = \rho g Q H_p$, $\quad P_{mil} = \frac{P_{hid}}{\eta}$

### 3.2 İlgili Standartlar ve Kılavuzlar

- **TS EN 805:** Su temini — şebeke sistemleri ve bileşenleri için gerekler.
- **TS ISO 5167:** Dairesel kesitli borularda orifis, nozul ve Venturi tüpleriyle debi ölçümü.
- **ANSI/HI 9.6.1:** Pompalarda net pozitif emme yüksekliği (NPSH) marjı standartları.

---

## 4. Çözümlü Mühendislik Problemi (Basınçlı Boru Hattı ve Pompa Gücü)

**Soru:** Kot farkı $\Delta z = z_2 - z_1 = +20.0\text{ m}$ olan iki açık su haznesi arasına iç çapı $D = 0.20\text{ m}$, uzunluğu $L = 500\text{ m}$ ve pürüzlülüğü $\varepsilon = 0.046\text{ mm}$ olan ticari çelik boru döşenmiştir. Sistemden $Q = 62.83\text{ L/s}$ ($0.06283\text{ m}^3/\text{s}$) debi ($\rho = 1000\text{ kg/m}^3$, $\nu = 1.0 \times 10^{-6}\text{ m}^2/\text{s}$) basılacaktır. Boru hattında keskin giriş ($K_1 = 0.5$), iki adet $90^\circ$ dirsek ($K_d = 0.9$ her biri), tam açık sürgülü vana ($K_v = 0.2$) ve hazneye çıkış ($K_2 = 1.0$) bulunmaktadır.

a) Toplam yük kaybını ($h_L$),  
b) Verimi $\eta = 0.80$ olan pompanın gerekli mil gücünü ($P_{mil}$) hesaplayınız.

**Çözüm:**

1. **Ortalama Akış Hızı ve Hız Yüksekliği:**
   $$A = \frac{\pi D^2}{4} = \frac{\pi (0.20)^2}{4} = 0.031416\text{ m}^2 \implies V = \frac{Q}{A} = \frac{0.06283}{0.031416} = 2.00\text{ m/s}$$
   $$\frac{V^2}{2g} = \frac{2.00^2}{2 \times 9.81} = 0.2039\text{ m}$$

2. **Reynolds Sayısı ve Sürtünme Katsayısı ($f$):**
   $$Re = \frac{V D}{\nu} = \frac{2.00 \times 0.20}{1.0 \times 10^{-6}} = 4.0 \times 10^5 \quad (\text{Türbülanslı akış})$$
   $$\frac{\varepsilon}{D} = \frac{0.046 \times 10^{-3}}{0.20} = 0.00023$$
   Swamee-Jain bağıntısından:
   $$f = \frac{0.25}{\left[\log_{10}\!\left(\frac{0.00023}{3.7} + \frac{5.74}{(4 \times 10^5)^{0.9}}\right)\right]^2} = \frac{0.25}{(-3.942)^2} = 0.0161$$

3. **a) Toplam Yük Kaybı ($h_L$):**
   - Sürekli (sürtünme) kayıp çarpanı: $f\frac{L}{D} = 0.0161 \times \frac{500}{0.20} = 40.25$
   - Yersel kayıplar toplamı: $\sum K_L = 0.5 + 2(0.9) + 0.2 + 1.0 = 3.50$
   $$h_L = (40.25 + 3.50) \times 0.2039 = 43.75 \times 0.2039 = \mathbf{8.92\text{ m}}$$
   *(Sürtünme kaybı $8.21\text{ m}$ [%92], yersel kayıplar $0.71\text{ m}$ [%8] paya sahiptir.)*

4. **b) Gerekli Pompa Yüksekliği ve Mil Gücü:**
   İki hazne serbest yüzeyi de atmosfere açık ($P_1 = P_2 = 0$) ve hızlar ihmal edilebilir olduğundan:
   $$H_p = \Delta z + h_L = 20.0 + 8.92 = 28.92\text{ m}$$
   $$P_{hid} = \rho g Q H_p = 1000 \times 9.81 \times 0.06283 \times 28.92 = 17.83\text{ kW}$$
   $$P_{mil} = \frac{P_{hid}}{\eta} = \frac{17.83}{0.80} = \mathbf{22.28\text{ kW}}$$

---

## 5. Laboratuvar ve Uygulama Çalışmaları

- **Hidrolik Laboratuvarı:** Hidrostatik basınç merkezi deneyi, Bernoulli/Venturi tüpüyle piyezometrik ve toplam yük çizgisi (HGL/EGL) ölçümü, Reynolds boyalı akım (laminer-geçiş-türbülans) gözlemi, dirsek/vana yersel kayıp katsayısı tayini, jet çarpma kuvveti ve üçgen/dikdörtgen savak kalibrasyonu.
- **Sayısal Uygulama:** EPANET ile basit bir mahalle su şebekesinde Hardy-Cross / gradyan tabanlı debi-basınç dengelemesi ve yangın debisi kontrolü.

---

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Çengel, Y. A. ve Cimbala, J. M., *Akışkanlar Mekaniği: Temelleri ve Uygulamaları*, Palme Yayıncılık.
- White, F. M., *Fluid Mechanics*, McGraw-Hill.
- Munson, B. R., Rothmayer, A. P., Okiishi, T. H. ve Huebsch, W. W., *Fundamentals of Fluid Mechanics*, Wiley.
- Şen, Z. ve Kırkgöz, M. S., *Akışkanlar Mekaniği* (akademik kaynak ve ders notları).
- Streeter, V. L., Wylie, E. B. ve Bedford, K. W., *Fluid Mechanics*, McGraw-Hill.

---

## 7. Öz-Değerlendirme Soruları

1. Açık hava basıncında çalışan bir boru hattında **kavitasyon** neden genellikle vana boğazı, pompa emme ağzı veya yüksek tepelerde meydana gelir?
2. Laminer boru akışında sürtünme katsayısının ($f = 64/Re$) neden boru yüzey pürüzlülüğünden bağımsız olduğunu açıklayınız.
3. Boru çapı sabit kalırken debi iki katına çıkarılırsa türbülanslı akışta sürekli yük kaybı yaklaşık kaç katına çıkar?
4. Açık kanal modellerinde neden Reynolds benzerliği yerine **Froude benzerliği** tercih edilir?
5. Bir su şebekesinde enerji çizgisinin (EGL) boru ekseninin altına düşmesi ne tür bir mühendislik tehlikesi yaratır?
