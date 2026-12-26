[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Matematik Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Matematik Mühendisliği · Kademe 06 Ders ve Uygulama Modülü*

> *“Ölçemediğiniz şeyi iyileştiremez, optimize etmediğiniz sistemi ölçekleyemezsiniz.” — **W. Edwards Deming***

Bu modül, **Matematik Mühendisliği** akademik birikimini yüksek başarım hesaplama (HPC), bilimsel simülasyon, kriptografi, istatistiksel/yapay zekâ modelleme ve aktüeryal/nicel sistemlerde küresel geçerliliğe sahip sayısal doğruluk, biçimsel doğrulama ve analitik sertifikasyon standartlarına dönüştürmek için hazırlanmıştır.

---

## 1. Küresel Standartlar ve Sertifikasyon Matrisi

| Kategori | Standart / Sertifikasyon | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **Kayan Nokta Aritmetiği** | **IEEE 754-2019** | IEEE | `binary32`/`binary64` temsili, yuvarlama kipleri, `NaN`/`Inf` ve sayısal kararlılık |
| **Model Doğrulama (V&V)** | **ASME V&V 10 / V&V 20** | ASME | Katı/akışkan mekaniği simülasyonlarında doğrulama, geçerli kılma ve belirsizlik ölçümü |
| **Kriptografi & PQC** | **NIST FIPS 140-3 · FIPS 203/204/205** | NIST / ISO 19790 | Kriptografik modül güvenliği ve kuantum sonrası (kafes tabanlı) şifreleme standartları |
| **Yapay Zekâ Yönetişimi** | **ISO/IEC 42001 · ISO/IEC 22989** | ISO/IEC | ML/YZ yaşam döngüsü, açıklanabilirlik, sapma denetimi ve model güvenilirliği |
| **Biçimsel Doğrulama** | **DO-178C (DO-333) · ISO 26262** | RTCA / ISO | Havacılık ve otomotiv kritik yazılımlarında matematiksel ispat ve güvenlik güvencesi |
| **İleri Analitik & Optimizasyon** | **INFORMS CAP · SAS Cert.** | INFORMS / SAS | Problem çerçeveleme, istatistiksel modelleme, tahmin ve karar analitiği yetkinliği |
| **Aktüerya & Nicel Finans** | **SOA / CAS · FRM · CQF** | SOA / GARP / Fitch | Yaşam/hasar aktüeryası, stokastik süreçler ve risk modelleme sertifikaları |

---

## 2. Örnek Sertifikasyon ve Sınav Hazırlık Planı (CAP / Bilimsel Hesaplama Odaklı)

1. **Sayısal Analiz ve Lineer Cebir (%30):** Matris ayrışımları (LU, QR, SVD, Cholesky), koşul sayısı, yakınsama hızı, ODE/PDE çözücüleri (sonlu fark/eleman).
2. **Olasılık, İstatistik ve Stokastik Süreçler (%25):** MLE/Bayes tahmini, Markov zincirleri, Monte Carlo ve varyans azaltma teknikleri.
3. **Optimizasyon ve Yöneylem (%25):** Konveks optimizasyon (KKT koşulları), doğrusal/tamsayılı programlama ve gradyan/yarı-Newton yöntemleri.
4. **Yazılım, Doğrulama ve Kriptografi (%20):** IEEE 754 hata analizi, karmaşıklık ($O(\cdot)$), birim/regresyon testi, sayısal güvenlik ve tekrarlanabilirlik.

---

## 3. Çözümlü Mühendislik Uygulaması (Koşul Sayısı ve Yuvarlama Hatası Analizi)

**Senaryo:** Bilimsel bir çözümleyicide aşağıdaki $2 \times 2$ doğrusal sistem çözülmektedir:

$$A = \begin{pmatrix} 1 & 1 \\ 1 & 1.001 \end{pmatrix}, \qquad b = \begin{pmatrix} 2 \\ 2.001 \end{pmatrix}$$

a) Sonsuz norm ($L_\infty$) koşul sayısını ($\kappa_\infty(A)$) hesaplayınız.  
b) Sağ taraf vektöründe yalnızca $\%0.05$'lik bir ölçüm sapması oluşarak $\tilde{b} = \begin{pmatrix} 2 \\ 2.002 \end{pmatrix}$ olduğunda çözümdeki göreli hatayı bulunuz ve teorik sınırla doğrulayınız.  
c) **IEEE 754 `binary64`** ($\epsilon_{\text{mach}} \approx 2.22 \times 10^{-16}$) hassasiyetinde kaç ondalık basamak kaybedileceğini tahmin ediniz.

**Çözüm:**

**a) Sonsuz Norm Koşul Sayısı ($\kappa_\infty(A)$):**
- Satır mutlak toplamlarının maksimumu:
  $$\|A\|_\infty = \max(|1| + |1|,\; |1| + |1.001|) = 2.001$$
- Determinant ve ters matris:
  $$\det(A) = 1.001 - 1 = 0.001 \implies A^{-1} = \frac{1}{0.001}\begin{pmatrix} 1.001 & -1 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} 1001 & -1000 \\ -1000 & 1000 \end{pmatrix}$$
  $$\|A^{-1}\|_\infty = \max(1001 + 1000,\; 1000 + 1000) = 2001$$
- Koşul sayısı:
  $$\kappa_\infty(A) = \|A\|_\infty \cdot \|A^{-1}\|_\infty = 2.001 \times 2001 = \mathbf{4004.001} \approx 4.00 \times 10^3$$

**b) Pertürbasyon ve Göreli Hata Doğrulaması:**
- Gerçek çözüm ($Ax = b$): $x = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ ($\|x\|_\infty = 1$).
- Pertürbasyonlu çözüm:
  $$\tilde{x} = A^{-1}\tilde{b} = \begin{pmatrix} 1001(2) - 1000(2.002) \\ -1000(2) + 1000(2.002) \end{pmatrix} = \begin{pmatrix} 0 \\ 2 \end{pmatrix}$$
- Gerçek göreli çözüm hatası:
  $$\frac{\|\tilde{x} - x\|_\infty}{\|x\|_\infty} = \frac{\max(|-1|,\; |1|)}{1} = \mathbf{1.00\ (\%100)}$$
- Sağ taraf göreli hatası: $\frac{\|\Delta b\|_\infty}{\|b\|_\infty} = \frac{0.001}{2.001} = 0.00050$ (%0.05).
- Teorik üst sınır kontrolü:
  $$\frac{\|\Delta x\|_\infty}{\|x\|_\infty} \le \kappa_\infty(A)\frac{\|\Delta b\|_\infty}{\|b\|_\infty} = 4004.0 \times 0.00050 = \mathbf{2.001}$$
  Gerçek hata ($1.00$) teorik sınırın ($2.001$) altında doğrulanmıştır; yalnızca **%0.05'lik veri hatası çözümün %100 bozulmasına** yol açmıştır.

**c) IEEE 754 Basamak Kaybı Tahmini:**
$$\text{Kaybedilen ondalık basamak} \approx \log_{10}(\kappa_\infty(A)) = \log_{10}(4004) \approx \mathbf{3.6\text{ basamak}}$$
`binary64` (~15.9 anlamlı ondalık basamak) kullanıldığında sonuçta yaklaşık 12 anlamlı basamak güvenle korunur; `binary32` (~7.2 basamak) kullanılırsa yalnızca ~3.6 basamak anlamlı kalır.

---

## 4. Profesyonel Portfolyo Kontrol Listesi

- [ ] **Sayısal Çözücü Kütüphanesi (Python/C++/Julia):** Birim testli, yakınsama mertebesi grafiği ve hata sınırı ispatlı kod deposu.
- [ ] **ASME V&V / Ağ Bağımsızlık Raporu:** 3 farklı grid/adım boyutunda Richardson ekstrapolasyonu ve GCI hesabı.
- [ ] **Konveks / MILP Optimizasyon Çalışması:** Primal-dual formülasyon, KKT doğrulaması ve çözücü kıyaslaması.
- [ ] **İstatistiksel / ML Validasyon Defteri:** Çapraz doğrulama, kalibrasyon eğrisi, güven aralığı ve dağılım kayması analizi.

---

## 5. Matematik Mühendisliği Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | Bilimsel Hesaplama / Veri Bilimci / Aktüer Adayı | Sayısal modelleme, istatistiksel analiz, algoritmik test ve doğrulama |
| **Kıdemli (L5)** | Senior ML / Optimization / Simulation Engineer | Üretim ölçeğinde çözücüler, belirsizlik nicelleştirme ve HPC hızlandırma |
| **Kurmay (L6)** | Lead Research Scientist / Quantitative Architect | Kriptografik güvenlik, biçimsel doğrulama ve Ar-Ge platform mimarisi |
| **Üst Düzey (L7+)** | Principal Mathematician / Chief Scientist | Kurum çapında algoritmik üstünlük ve bilimsel strateji liderliği |

---

## 6. Kaynakça

- Trefethen, L. N. ve Bau, D., *Numerical Linear Algebra*, SIAM.
- Higham, N. J., *Accuracy and Stability of Numerical Algorithms*, 2. Baskı, SIAM.
- Boyd, S. ve Vandenberghe, L., *Convex Optimization*, Cambridge University Press.
- ASME V&V 20-2009, *Standard for Verification and Validation in Computational Fluid Dynamics and Heat Transfer*.
- IEEE Std 754-2019, *IEEE Standard for Floating-Point Arithmetic*.

---

## 7. Öz-Değerlendirme Soruları

1. Kötü koşullu (*ill-conditioned*) bir matris ile kararsız (*unstable*) bir sayısal algoritma arasındaki kavramsal farkı açıklayınız.
2. Doğrusal sistem çözümünde neden $A^{-1}$ matrisini açıkça hesaplamak yerine LU/QR veya Cholesky ayrışımı tercih edilir?
3. Kısıtlı bir doğrusal olmayan optimizasyon probleminde KKT koşullarının global optimumu garanti etmesi için hangi ek varsayım gereklidir?
4. Kuantum bilgisayarların klasik RSA ve ECC şifrelemeye karşı oluşturduğu tehdit nedeniyle NIST'in FIPS 203/204/205 standartları hangi matematiksel problemlere dayanmaktadır?
