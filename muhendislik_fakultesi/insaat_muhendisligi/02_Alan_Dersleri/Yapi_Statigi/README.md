# Yapı Statiği

Bu ders modülü, İnşaat Mühendisliği lisans programının çekirdek yapısal çözümleme derslerinden olan **Yapı Statiği** kapsamında izostatik ve hiperstatik taşıyıcı sistemlerin iç kuvvet, yer değiştirme ve denge analizlerini kapsar. Ders, *Statik ve Mukavemet* temelinin üzerine inşa edilir ve *Betonarme Tasarımı*, *Çelik Yapılar* ile *Deprem Mühendisliği* derslerine doğrudan analitik altyapı sağlar.

---

## 1. Dersin Kapsamı ve Öğrenme Çıktıları

Bu modülü başarıyla tamamlayan öğrenci aşağıdaki yetkinlikleri kazanır:

- Düzlem ve uzay taşıyıcı sistemlerin (kiriş, çerçeve, kafes, kemer, kablo) geometrik stabilite ve hiperstatiklik derecesini ($h$) sistematik olarak tayin eder.
- İzostatik sistemlerde kesme kuvveti ($V$), eğilme momenti ($M$), normal kuvvet ($N$) ve burulma ($T$) diyagramlarını analitik ve grafik yöntemlerle çizer.
- Hareketli yükler altında tesir çizgilerini (Müller-Breslau ilkesi) oluşturur ve en olumsuz iç kuvvetleri belirler.
- Virtüel iş ilkesi, Castigliano teoremleri, birim yük yöntemi ve Mohr analojisi ile şekil değiştirme ve yer değiştirme hesapları yapar.
- Hiperstatik sistemleri **Kuvvet Yöntemi** (esneklik), **Açı Yöntemi**, **Cross (Moment Dağıtma) Yöntemi** ve **Matris Deplasman (Doğrudan Rijitlik) Yöntemi** ile çözer.

---

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Anahtar Kavramlar ve Yöntemler |
| :---: | :--- | :--- |
| **1** | Taşıyıcı Sistemler ve İdealleştirme | Yük yolları, mesnet türleri, denge denklemleri, serbest cisim diyagramı |
| **2** | Geometrik Stabilite ve Hiperstatiklik | $h = r + e - 3p$, kutup noktası, labilite ve mekanizma durumları |
| **3** | İzostatik Kiriş ve Çerçeveler | Dış yük-kesme-moment ilişkileri, Gerber kirişleri, üç mafsallı sistemler |
| **4** | Düzlem ve Uzay Kafes Sistemler | Düğüm noktası yöntemi, Ritter kesim yöntemi, sıfır çubuklar |
| **5** | Tesir Çizgileri ve Hareketli Yükler | Müller-Breslau ilkesi, kritik yük konumları, moment zarfı |
| **6** | Enerji İlkeleri ve Şekil Değiştirme | Sanal iş ilkesi, birim yük yöntemi, Vereshchagin çarpım kuralları |
| **7** | Castigliano Teoremleri ve Betti-Maxwell | Karşıtlık teoremleri, sıcaklık değişimi ve mesnet çökmesi etkileri |
| **8** | **Ara Sınav Haftası** | İzostatik sistemler, tesir çizgileri ve yer değiştirme hesapları |
| **9** | Hiperstatik Sistemler: Kuvvet Yöntemi | İzostatik ana sistem seçimi, süreklilik denklemleri, esneklik katsayıları |
| **10** | Sürekli Kirişler ve Üç Moment Denklemi | Clapeyron denklemi, sıcaklık ve mesnet oturmalı sürekli kirişler |
| **11** | Açı (Deplasman) Yöntemi | Dönme ve yatay ötelenme bilinmeyenleri, düğüm ve kat denge denklemleri |
| **12** | Moment Dağıtma (Cross) Yöntemi | Rijitlik, dağıtma ve aktarma katsayıları, simetri/antisimetri kullanımı |
| **13** | Matris Deplasman (Rijitlik) Yöntemi | Yerel/global eleman rijitlik matrisi, koordinat dönüşümü, montaj |
| **14** | Sayısal Modelleme ve TBDY 2018 Bağlantısı | Rijit diyafram, çatlamış kesit efektif rijitlik çarpanları, genel tekrar |

---

## 3. Çekirdek Denklemler ve Yönetmelik Çerçevesi

### 3.1 Temel Denge ve Hiperstatiklik Bağıntıları

Düzlem çubuk sistemlerde diferansiyel iç kuvvet ilişkileri:

$$\frac{dV}{dx} = -q(x), \qquad \frac{dM}{dx} = V(x), \qquad \frac{d^2M}{dx^2} = -q(x)$$

Birim yük yöntemiyle $\Delta$ yer değiştirmesi (eğilme, eksenel, kesme ve sıcaklık etkileri dâhil):

$$\Delta = \int_0^L \frac{M \bar{M}}{EI}\,dx + \int_0^L \frac{N \bar{N}}{EA}\,dx + \int_0^L \kappa\frac{V \bar{V}}{GA}\,dx + \int_0^L \alpha_t \Delta T \bar{N}\,dx$$

### 3.2 Kuvvet Yöntemi Süreklilik Sistemi

$n$ kez hiperstatik bir sistemde bilinmeyenler vektörü $\{X\}$ şu matris denkleminden elde edilir:

$$[F]\{X\} + \{\delta_0\} + \{\delta_T\} + \{\delta_s\} = \{0\} \quad \Longrightarrow \quad \delta_{ij} = \int_0^L \frac{\bar{M}_i \bar{M}_j}{EI}\,dx$$

### 3.3 İlgili Standartlar ve Yönetmelik Uygulamaları

- **TS 498:** Yapı elemanlarının boyutlandırılmasında alınacak yüklerin hesap değerleri (öz, hareketli, kar ve rüzgar yükleri).
- **TS EN 1990 / Eurocode 0 & TS EN 1991 / Eurocode 1:** Yapısal tasarım esasları ve etki kombinasyonları.
- **TBDY 2018 (Bölüm 4.5):** Doğrusal elastik yapısal analizde kullanılacak etkin kesit rijitlikleri (ör. kirişlerde $0.35 E_c I_g$, kolonlarda $0.70 E_c I_g$, perdelerde $0.50 E_c I_g$).

---

## 4. Çözümlü Mühendislik Problemi (Kuvvet Yöntemi)

**Soru:** A mesnedinde ankastre, B mesnedinde kayıcı mesnetli, $L = 6.0\text{ m}$ açıklıklı ve sabit $EI$ rijitlikli kiriş, tüm açıklık boyunca $q = 20\text{ kN/m}$ düzgün yayılı düşey yük altındadır. Kuvvet yöntemiyle mesnet tepkilerini, ankastre momentini ve açıklıktaki maksimum pozitif momenti hesaplayınız.

**Çözüm:**

1. **Hiperstatiklik Derecesi:** Mesnet tepki sayısı $r = 3 + 1 = 4$, denge denklemi sayısı $3$ olduğundan sistem $h = 1$. derece hiperstatiktir.
2. **İzostatik Ana Sistem:** B mesnedindeki düşey tepki kuvveti kaldırılarak $X_1 = B_y$ (aşağı yönlü pozitif) hiperstatik bilinmeyen seçilir; ana sistem A'dan ankastre bir konsol kiriştir.
3. **Yer Değiştirmeler:** Birim yük yöntemiyle B ucundaki düşey çökmeler:
   - Dış yük ($q$) altında:
     $$\delta_{10} = \frac{qL^4}{8EI}$$
   - Birim yük ($\bar{X}_1 = 1$, aşağı) altında:
     $$\delta_{11} = \frac{L^3}{3EI}$$
4. **Süreklilik Şartı:** B mesnedinde düşey yer değiştirme sıfır olduğundan:
   $$\delta_{10} + X_1 \delta_{11} = 0 \implies X_1 = -\frac{\delta_{10}}{\delta_{11}} = -\frac{3}{8}qL$$
   Sayısal değerlerle ($q = 20\text{ kN/m}$, $L = 6\text{ m}$):
   $$B_y = -X_1 = \frac{3}{8} \times 20 \times 6 = 45.0\text{ kN}\quad (\text{yukarı})$$
5. **Denge Denklemleri:**
   - $\sum F_y = 0 \implies A_y = qL - B_y = 120.0 - 45.0 = 75.0\text{ kN}\quad (\text{yukarı})$
   - $\sum M_A = 0 \implies M_A = \frac{qL^2}{2} - B_y L = \frac{20 \times 6^2}{2} - 45.0 \times 6.0 = 360.0 - 270.0 = 90.0\text{ kN}\cdot\text{m}$ (saat yönünün tersi, çekme üst lifte).
   - *Doğrulama:* Ankastre-kayıcı sürekli kirişin teorik mesnet momenti $\frac{qL^2}{8} = \frac{720}{8} = 90.0\text{ kN}\cdot\text{m}$.
6. **Maksimum Açıklık Momenti:** Kesme kuvvetinin sıfır olduğu kesit:
   $$V(x) = 75.0 - 20.0x = 0 \implies x = 3.75\text{ m}\quad (\text{A'dan})$$
   $$M_{\max} = -90.0 + 75.0(3.75) - \frac{20.0(3.75)^2}{2} = -90.0 + 281.25 - 140.625 = 50.625\text{ kN}\cdot\text{m}$$
   (Teorik değer: $\frac{9}{128}qL^2 = \frac{9 \times 720}{128} = 50.625\text{ kN}\cdot\text{m}$.)
7. **Sıfır Moment (Büküm) Noktası:** $-90 + 75x - 10x^2 = 0 \implies (2x - 3)(x - 6) = 0 \implies x = 1.50\text{ m}$.

---

## 5. Laboratuvar ve Sayısal Uygulama

- **Fiziksel Deney Düzeneği:** Sürekli kiriş ve portal çerçeve aparatlarında yük hücreleri ve gerinim ölçerler (strain gauge) ile mesnet tepkilerinin ve tesir çizgilerinin deneysel olarak elde edilmesi, teorik kuvvet yöntemi sonuçlarıyla karşılaştırılması.
- **Sayısal Modelleme Atölyesi:** Aynı 2 açıklıklı çerçevenin önce el hesabı (Cross veya açı yöntemi), ardından Python (`numpy` ile doğrudan rijitlik matrisi kodu) ve SAP2000 / ETABS ortamında modellenerek $M, V, N$ diyagramları ve düğüm deplasmanlarının %1'in altında sapmayla doğrulanması.

---

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Hibbeler, R. C., *Structural Analysis*, Pearson Education.
- Kassimali, A., *Structural Analysis*, Cengage Learning.
- Çakıroğlu, A., Özden, E. ve Özmen, G., *Yapı Statiği (Cilt I–II)*, Birsen Yayınevi.
- Ghali, A., Neville, A. M. ve Brown, T. G., *Structural Analysis: A Unified Classical and Matrix Approach*, CRC Press.
- T.C. AFAD, *Türkiye Bina Deprem Yönetmeliği (TBDY 2018)*, Ankara.
- TSE, *TS 498 — Yapı Elemanlarının Boyutlandırılmasında Alınacak Yüklerin Hesap Değerleri*.

---

## 7. Öz-Değerlendirme Soruları

1. Bir düzlem çerçevede serbestlik derecesi, labilite ve hiperstatiklik derecesi arasındaki farkı örnek bir şekil üzerinden açıklayınız.
2. Neden hiperstatik sistemlerde sıcaklık değişimi ve mesnet çökmesi iç kuvvet doğururken izostatik sistemlerde yalnızca yer değiştirme üretir?
3. Kuvvet yöntemiyle çözümde izostatik ana sistem seçiminin sayısal koşullama (matris determinantı) üzerindeki etkisini tartışınız.
4. Matris deplasman yönteminde eksenel rijit ($EA \to \infty$) varsayımı yapıldığında küresel rijitlik matrisinin boyutu nasıl değişir?
5. TBDY 2018 kapsamında çatlamış kesit rijitlik çarpanlarının iç kuvvet dağılımına ve göreli kat ötelemelerine etkisi nedir?
