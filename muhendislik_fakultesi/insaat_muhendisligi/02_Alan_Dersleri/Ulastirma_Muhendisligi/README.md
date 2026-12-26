# Ulaştırma Mühendisliği

Bu ders modülü, karayolu, demiryolu, havayolu ve liman/deniz ulaştırma sistemlerinin planlanması, geometrik tasarımı, trafik akım teorisi, üstyapı (asfalt ve rijit kaplama) tasarımı ve yol güvenliği ilkelerini kapsar. İçerik **KGM (Karayolları Genel Müdürlüğü) Karayolu Tasarım El Kitabı**, **AASHTO** ve **HCM (Highway Capacity Manual)** standartlarına dayandırılmıştır.

---

## 1. Dersin Kapsamı ve Öğrenme Çıktıları

Bu modülü başarıyla tamamlayan öğrenci:

- Ulaştırma planlamasının dört aşamalı modelini (yolculuk üretimi, dağılımı, tür seçimi, atama) ve başlangıç-varış (O-D) matrislerini yorumlar.
- Trafik akımının temel parametreleri (hacim $q$, yoğunluk $k$, hız $u$), Greenshields modeli ve **Hizmet Düzeyi (LOS A–F)** analizini uygular.
- Görüş mesafelerini (duruş ve geçme görüş mesafesi), yatay ve düşey kurp geometrisini, dever ($e$) ve geçiş eğrisini (klotoid) tasarlar.
- Toprak işleri (yarma/dolgu), kütleler diyagramı (Brückner) ve drenaj yapıları planlamasını gerçekleştirir.
- Esnek (bitümlü) ve rijit (beton) üstyapı tabaka kalınlıklarını eşdeğer tek dingil yükü (ESAL) ve CBR/taşıma gücü yöntemleriyle boyutlandırır.
- Sinyalize kavşak faz tasarımını (Webster optimum devre süresi) ve demiryolu hattı temel geometrisini (dever, rampa) analiz eder.

---

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Anahtar Kavramlar ve Standartlar |
| :---: | :--- | :--- |
| **1** | Ulaştırma Sistemleri ve Planlama | 4 aşamalı model, sürdürülebilir hareketlilik, çok modlu ağlar |
| **2** | Taşıt ve Sürücü Karakteristikleri | Algılama-reaksiyon süresi, ivmelenme/frenleme, tasarım aracı |
| **3** | Trafik Akım Teorisi | $q = k \cdot u$, Greenshields, şok dalgaları, zirve saat faktörü (PHF) |
| **4** | Kapasite ve Hizmet Düzeyi (LOS) | HCM 7. sürüm, serbest akım hızı, yoğunluk ve gecikme eşikleri |
| **5** | Sinyalize Kavşaklar ve Kontrol | Webster denklemi, kayıp süre, yeşil/sarı/kırmızı süre tasarımı |
| **6** | Güzergah Seçimi ve Görüş Mesafeleri | Duruş (SSD) ve geçme (PSD) görüş mesafesi, enine kesit elemanları |
| **7** | Yatay Kurp ve Dever Tasarımı | $R_{\min}$, dever geçiş boyu, klotoid ($A^2 = R \cdot L$), kurp içi görüş |
| **8** | **Ara Sınav Haftası** | Trafik akımı, kavşak, görüş mesafesi ve yatay kurp |
| **9** | Düşey Kurp Tasarımı | Parabolik tepe ve dere kurpları, $K$ parametresi, eğim sınırları |
| **10** | Toprak İşleri ve Brückner Diyagramı | Enkesit alanı, hacim hesabı, kabarma/sıkışma, ortalama taşıma mesafesi |
| **11** | Yol Drenajı ve Sanat Yapıları | Yüzey/yeraltı drenajı, hendek, menfez, rasyonel yöntem ($Q = CiA$) |
| **12** | Yol Üstyapısı: Esnek Kaplamalar | AASHTO 1993, CBR, $SN$ yapısal sayı, ESAL ($T_{8.2}$ / 18-kip) |
| **13** | Rijit Kaplamalar ve Asfalt Teknolojisi | Westergaard analizi, derz tasarımı, Superpave / Bitümlü Sıcak Karışım |
| **14** | Demiryolu, Havayolu ve Yol Güvenliği | Kılavuz ray, dever eksikliği, pist boyu, trafik güvenliği denetimi (RSA) |

---

## 3. Çekirdek Denklemler ve Standartlar

### 3.1 Temel Trafik ve Geometrik Tasarım Bağıntıları

- **Temel Trafik İlişkisi ve Greenshields:** $q = k \cdot u$, $\quad u = u_f\left(1 - \frac{k}{k_j}\right)$, $\quad q_{\max} = \frac{u_f k_j}{4}$
- **Duruş Görüş Mesafesi (AASHTO / KGM):**
  $$SSD = 0.278\,V\,t_r + \frac{V^2}{254\!\left(\frac{a}{9.81} \pm G\right)}$$
  *($V$: km/h, $t_r$: 2.5 s, $a$: 3.4 m/s², $G$: ondalık boyuna eğim; çıkış +, iniş −)*
- **Yatay Kurp Minimum Yarıçapı:**
  $$R_{\min} = \frac{V^2}{127\,(e_{\max} + f_{\max})}$$
- **Kurp İçi Yatay Görüş Açıklığı ($S < L$):**
  $$M = R\left[1 - \cos\!\left(\frac{28.65\,S}{R}\right)\right] \approx \frac{S^2}{8R}$$
- **Webster Optimum Sinyal Devre Süresi:** $C_0 = \frac{1.5L + 5}{1 - \sum y_i}$

### 3.2 İlgili Standartlar ve Teknik Şartnameler

- **KGM Karayolu Tasarım El Kitabı** ve **Karayolları Teknik Şartnamesi (KTŞ)**.
- **AASHTO *A Policy on Geometric Design of Highways and Streets*** (Green Book) ve **AASHTO 1993 Pavement Design Guide**.
- **TRB Highway Capacity Manual (HCM)**.
- **TS EN 13108:** Bitümlü karışımlar (BSK) malzeme özellikleri.

---

## 4. Çözümlü Mühendislik Problemi (Görüş Mesafesi ve Yatay Kurp Tasarımı)

**Soru:** Proje (tasarım) hızı $V = 90\text{ km/h}$ olan iki şeritli bir devlet yolunda boyuna eğim $G = -\%3$ (iniş) olarak planlanmıştır. Maksimum dever oranı $e_{\max} = 0.08$, bu hız için izin verilen yanal sürtünme katsayısı $f_{\max} = 0.13$, algılama-reaksiyon süresi $t_r = 2.5\text{ s}$ ve yavaşlama ivmesi $a = 3.4\text{ m/s}^2$'dir.

a) Gerekli duruş görüş mesafesini ($SSD$),  
b) Minimum yatay kurp yarıçapını ($R_{\min}$),  
c) Tasarımda $R = 350\text{ m}$ seçildiğinde kurp içindeki engelden korunması gereken en küçük yatay görüş açıklığını ($M$) hesaplayınız.

**Çözüm:**

**a) Duruş Görüş Mesafesi ($SSD$):**
İniş eğimi olduğu için $G = -0.03$ alınır:
- Algılama-reaksiyon mesafesi:
  $$d_r = 0.278 \times 90 \times 2.5 = 62.55\text{ m}$$
- Fren mesafesi:
  $$\frac{a}{9.81} + G = \frac{3.4}{9.81} - 0.03 = 0.3466 - 0.03 = 0.3166$$
  $$d_f = \frac{90^2}{254 \times 0.3166} = \frac{8100}{80.42} = 100.73\text{ m}$$
- Toplam duruş görüş mesafesi:
  $$SSD = 62.55 + 100.73 = 163.28\text{ m} \approx \mathbf{165\text{ m}}$$

**b) Minimum Yatay Kurp Yarıçapı ($R_{\min}$):**
$$R_{\min} = \frac{V^2}{127(e_{\max} + f_{\max})} = \frac{90^2}{127(0.08 + 0.13)} = \frac{8100}{26.67} = 303.7\text{ m} \approx \mathbf{305\text{ m}}$$
*(Seçilen $R = 350\text{ m} > R_{\min}$ olduğundan yatay kurp yarıçapı güvenlidir.)*

**c) Kurp İçi Yatay Görüş Açıklığı ($M$):**
$S = 165\text{ m}$ ve $R = 350\text{ m}$ ($S < L$ varsayımıyla):
$$M = 350\left[1 - \cos\!\left(\frac{28.65 \times 165}{350}\right)\right] = 350\left[1 - \cos(13.51^\circ)\right] = 350(1 - 0.97235) = \mathbf{9.68\text{ m}}$$
*(Yaklaşık kontrol: $\frac{S^2}{8R} = \frac{165^2}{8 \times 350} = 9.72\text{ m}$.)*  
Bu nedenle iç şerit ekseninden itibaren en az **$9.7\text{ m}$**'lik görüş bandında ağaç, şev, istinat duvarı veya trafik levhası gibi görüş engelleyici unsurlara izin verilmemelidir.

---

## 5. Laboratuvar ve Uygulama Çalışmaları

- **Ulaştırma / Bitüm Laboratuvarı:** Bitümde penetrasyon, yumuşama noktası (halka-bilye), düktilite ve parlama noktası deneyleri; agrega Los Angeles aşınma testi; Marshall stabilite-akma deneyi ile optimum bitüm yüzdesinin tayini.
- **Tasarım ve Simülasyon Atölyesi:** Civil 3D veya Netcad/Netpro ile 2 km'lik arazi üzerinde geçki (yatay+düşey kurp, enkesit) ve Brückner toprak dengelemesi; PTV Vissim veya SUMO ile sinyalize kavşak gecikme ve kuyruk analizi.

---

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Garber, N. J. ve Hoel, L. A., *Traffic and Highway Engineering*, Cengage Learning.
- Mannering, F. L. ve Washburn, S. S., *Principles of Highway Engineering and Traffic Analysis*, Wiley.
- Huang, Y. H., *Pavement Analysis and Design*, Pearson.
- Yayla, N., *Karayolu Mühendisliği*, Birsen Yayınevi.
- Evren, G., *Demiryolu*, Birsen Yayınevi.
- Karayolları Genel Müdürlüğü (KGM), *Karayolu Tasarım El Kitabı*, Ankara.

---

## 7. Öz-Değerlendirme Soruları

1. Bir yatay kurpta maksimum dever oranının ($e_{\max}$) soğuk/karlı iklimlerde neden daha düşük (%4–%6) seçildiğini açıklayınız.
2. Düşey tepe kurpunda minimum kurp uzunluğunu duruş görüş mesafesi belirlerken, dere kurpunda hangi etki (özellikle gece sürüşünde) belirleyici olur?
3. Trafik akımında hız-yoğunluk eğrisinin tepe noktasında (kapasite) neden küçük bir rahatsızlık bile sıkışıklığa ve şok dalgasına yol açar?
4. Esnek üstyapı tasarımında ağır vasıta yüklerinin neden araç sayısıyla değil dingil yükünün yaklaşık 4. kuvvetiyle ($P^4$) ilişkilendirildiğini yorumlayınız.
5. Demiryollarında karayollarına göre çok daha küçük maksimum boyuna eğim (rampa) ve çok daha büyük kurp yarıçapları kullanılmasının fiziksel sebepleri nelerdir?
